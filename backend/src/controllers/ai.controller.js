const {
  MODE_INSTRUCTIONS,
  ACTION_INSTRUCTIONS,
} = require("../services/ai/promptTemplates");
const geminiService = require("../services/ai/gemini.service");

const VALID_LEVELS = new Set(["beginner", "intermediate", "advanced"]);

async function chat(request, response, next) {
  try {
    const {
      sessionId = "default-session",
      message,
      structureId = null,
      mode = "beginner",
      learningLevel = "intermediate",
      action = "chat",
    } = request.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return response.status(400).json({ error: "A non-empty message is required." });
    }
    if (message.length > 1500) {
      return response
        .status(400)
        .json({ error: "Message exceeds maximum length of 1500 characters." });
    }
    if (!MODE_INSTRUCTIONS[mode]) {
      return response.status(400).json({ error: `Unsupported mode: ${mode}` });
    }
    if (!ACTION_INSTRUCTIONS[action]) {
      return response.status(400).json({ error: `Unsupported action: ${action}` });
    }
    if (!VALID_LEVELS.has(learningLevel)) {
      return response
        .status(400)
        .json({ error: `Unsupported learningLevel: ${learningLevel}` });
    }

    const result = await geminiService.generateTutorResponse({
      sessionId: String(sessionId).trim().slice(0, 80) || "default-session",
      message: message.trim(),
      structureId: structureId ? String(structureId).trim() : null,
      mode,
      learningLevel,
      action,
    });

    return response.json(result);
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function getConversation(request, response, next) {
  try {
    const sessionId = String(request.params.sessionId || "").trim().slice(0, 80);
    if (!sessionId) {
      return response.status(400).json({ error: "sessionId is required." });
    }
    const conversation = await geminiService.getConversation(sessionId);
    return response.json(conversation);
  } catch (error) {
    return next(error);
  }
}

async function getUsage(request, response, next) {
  try {
    const sessionId = String(request.params.sessionId || "").trim().slice(0, 80);
    if (!sessionId) {
      return response.status(400).json({ error: "sessionId is required." });
    }
    const summary = await geminiService.getUsageSummary(sessionId);
    return response.json(summary);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  chat,
  getConversation,
  getUsage,
};
