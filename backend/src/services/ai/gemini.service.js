const mongoose = require("mongoose");
const AiConversation = require("../../models/AiConversation.model");
const AiUsage = require("../../models/AiUsage.model");
const { buildSystemInstruction } = require("./promptTemplates");
const {
  retrieveStructureContext,
  searchReviewedSnippets,
} = require("./ragRetriever.service");

const memoryConversations = new Map();
const memoryUsage = [];

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

async function getConversation(sessionId) {
  if (isMongoReady()) {
    const doc = await AiConversation.findOne({ sessionId }).lean();
    return doc || { sessionId, messages: [], lastStructureId: null, learningLevel: "intermediate" };
  }
  return (
    memoryConversations.get(sessionId) || {
      sessionId,
      messages: [],
      lastStructureId: null,
      learningLevel: "intermediate",
    }
  );
}

async function saveConversationTurn({
  sessionId,
  structureId,
  learningLevel,
  mode,
  action,
  userMessage,
  assistantMessage,
}) {
  const userEntry = {
    role: "user",
    content: userMessage,
    mode,
    action,
    structureId: structureId || null,
    createdAt: new Date(),
  };
  const assistantEntry = {
    role: "assistant",
    content: assistantMessage,
    mode,
    action,
    structureId: structureId || null,
    createdAt: new Date(),
  };

  if (isMongoReady()) {
    await AiConversation.findOneAndUpdate(
      { sessionId },
      {
        $set: {
          lastStructureId: structureId || null,
          learningLevel,
        },
        $push: {
          messages: {
            $each: [userEntry, assistantEntry],
            $slice: -40,
          },
        },
      },
      { upsert: true, new: true }
    );
    return;
  }

  const existing = memoryConversations.get(sessionId) || {
    sessionId,
    lastStructureId: null,
    learningLevel,
    messages: [],
  };
  existing.lastStructureId = structureId || null;
  existing.learningLevel = learningLevel;
  existing.messages = [...existing.messages, userEntry, assistantEntry].slice(-40);
  memoryConversations.set(sessionId, existing);
}

async function recordUsage(entry) {
  if (isMongoReady()) {
    await AiUsage.create(entry);
    return;
  }
  memoryUsage.push({ ...entry, createdAt: new Date() });
}

async function getUsageSummary(sessionId) {
  if (isMongoReady()) {
    const [agg] = await AiUsage.aggregate([
      { $match: { sessionId } },
      {
        $group: {
          _id: "$sessionId",
          requests: { $sum: 1 },
          totalTokens: { $sum: "$totalTokens" },
        },
      },
    ]);
    return {
      sessionId,
      requests: agg?.requests || 0,
      totalTokens: agg?.totalTokens || 0,
    };
  }

  const matching = memoryUsage.filter((u) => u.sessionId === sessionId);
  return {
    sessionId,
    requests: matching.length,
    totalTokens: matching.reduce((sum, u) => sum + (u.totalTokens || 0), 0),
  };
}

async function callGeminiApi({ systemInstruction, history, userPrompt }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error(
      "Gemini API key is not configured on the backend server (GEMINI_API_KEY)."
    );
    err.statusCode = 503;
    throw err;
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.slice(-8).map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
    {
      role: "user",
      parts: [{ text: userPrompt }],
    },
  ];

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 1024,
      },
    }),
    signal: AbortSignal.timeout(25_000),
  });

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    const upstreamMsg =
      errBody?.error?.message || `Gemini API request failed (${response.status})`;
    const error = new Error(upstreamMsg);
    error.statusCode = response.status === 429 ? 429 : 502;
    throw error;
  }

  const payload = await response.json();
  const text =
    payload?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text)
      .filter(Boolean)
      .join("\n") || "";

  if (!text) {
    const err = new Error("Gemini API returned an empty response.");
    err.statusCode = 502;
    throw err;
  }

  return {
    model,
    text,
    usage: {
      promptTokens: payload?.usageMetadata?.promptTokenCount || 0,
      completionTokens: payload?.usageMetadata?.candidatesTokenCount || 0,
      totalTokens: payload?.usageMetadata?.totalTokenCount || 0,
    },
  };
}

async function generateTutorResponse({
  sessionId,
  message,
  structureId,
  mode,
  learningLevel,
  action,
}) {
  const { valid, context } = await retrieveStructureContext(structureId);
  if (!valid) {
    const err = new Error(`Invalid or unknown structureId: "${structureId}"`);
    err.statusCode = 400;
    throw err;
  }

  const conversation = await getConversation(sessionId);
  const snippets = !context ? searchReviewedSnippets(message) : [];

  let systemInstruction = buildSystemInstruction({
    mode,
    learningLevel,
    action,
    retrievedContext: context,
  });

  if (snippets.length > 0) {
    systemInstruction += `\n\nRELEVANT CATALOG SNIPPETS:\n${JSON.stringify(snippets, null, 2)}`;
  }

  const modelName = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  try {
    const aiResult = await callGeminiApi({
      systemInstruction,
      history: conversation.messages || [],
      userPrompt: message,
    });

    await saveConversationTurn({
      sessionId,
      structureId,
      learningLevel,
      mode,
      action,
      userMessage: message,
      assistantMessage: aiResult.text,
    });

    await recordUsage({
      sessionId,
      structureId: structureId || null,
      mode,
      action,
      model: aiResult.model,
      ...aiResult.usage,
      status: "success",
    });

    return {
      reply: aiResult.text,
      structureContext: context
        ? {
            structureId: context.structure.structureId,
            name: context.structure.name,
            systemSlug: context.structure.systemSlug,
            region: context.structure.region,
            verificationStatus: context.structure.verificationStatus,
            sources: context.structure.sources || [],
          }
        : null,
      usage: aiResult.usage,
      disclaimer:
        "Educational reference only. Not a substitute for clinical judgment or medical diagnosis.",
    };
  } catch (error) {
    await recordUsage({
      sessionId,
      structureId: structureId || null,
      mode,
      action,
      model: modelName,
      status: "error",
    }).catch(() => {});
    throw error;
  }
}

module.exports = {
  generateTutorResponse,
  getConversation,
  getUsageSummary,
};
