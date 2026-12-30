const mongoose = require("mongoose");
const StudyNote = require("../models/StudyNote.model");
const Flashcard = require("../models/Flashcard.model");
const QuizQuestion = require("../models/QuizQuestion.model");
const QuizAttempt = require("../models/QuizAttempt.model");
const {
  STUDY_NOTES,
  FLASHCARDS,
  QUIZ_QUESTIONS,
} = require("../data/studyCatalog");

const memoryStudyState = new Map();
const memoryQuizAttempts = [];

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

function getOrInitSessionState(sessionId) {
  if (!memoryStudyState.has(sessionId)) {
    memoryStudyState.set(sessionId, {
      bookmarkedNotes: [],
      bookmarkedFlashcards: [],
      flashcardDifficulty: {},
      reviewedFlashcards: {},
    });
  }
  return memoryStudyState.get(sessionId);
}

async function listNotes({ q = "", system = "", difficulty = "" } = {}) {
  const queryText = String(q).trim().toLowerCase();
  const sysFilter = String(system).trim().toLowerCase();
  const diffFilter = String(difficulty).trim().toLowerCase();

  let notes = STUDY_NOTES;
  if (isMongoReady()) {
    const count = await StudyNote.estimatedDocumentCount();
    if (count > 0) {
      notes = await StudyNote.find({ published: true }).lean();
    }
  }

  const filtered = notes.filter((n) => {
    if (sysFilter && n.systemSlug !== sysFilter) return false;
    if (diffFilter && n.difficulty !== diffFilter) return false;
    if (queryText) {
      const hay = `${n.title} ${n.topic} ${n.summary} ${(n.keyPoints || []).join(" ")}`.toLowerCase();
      if (!hay.includes(queryText)) return false;
    }
    return true;
  });

  return { items: filtered, total: filtered.length };
}

async function listFlashcards({ q = "", system = "", difficulty = "" } = {}) {
  const queryText = String(q).trim().toLowerCase();
  const sysFilter = String(system).trim().toLowerCase();
  const diffFilter = String(difficulty).trim().toLowerCase();

  let cards = FLASHCARDS;
  if (isMongoReady()) {
    const count = await Flashcard.estimatedDocumentCount();
    if (count > 0) {
      cards = await Flashcard.find({ published: true }).lean();
    }
  }

  const filtered = cards.filter((c) => {
    if (sysFilter && c.systemSlug !== sysFilter) return false;
    if (diffFilter && c.difficulty !== diffFilter) return false;
    if (queryText) {
      const hay = `${c.topic} ${c.question} ${c.answer}`.toLowerCase();
      if (!hay.includes(queryText)) return false;
    }
    return true;
  });

  return { items: filtered, total: filtered.length };
}

function getStudyState(sessionId) {
  return getOrInitSessionState(sessionId);
}

function toggleBookmark({ sessionId, itemType, itemId }) {
  const state = getOrInitSessionState(sessionId);
  const targetList =
    itemType === "note" ? state.bookmarkedNotes : state.bookmarkedFlashcards;

  const exists = targetList.includes(itemId);
  const updated = exists
    ? targetList.filter((id) => id !== itemId)
    : [...targetList, itemId];

  if (itemType === "note") {
    state.bookmarkedNotes = updated;
  } else {
    state.bookmarkedFlashcards = updated;
  }
  return state;
}

function recordFlashcardReview({ sessionId, cardId, markedDifficulty, reviewed }) {
  const state = getOrInitSessionState(sessionId);
  if (markedDifficulty && ["easy", "medium", "hard"].includes(markedDifficulty)) {
    state.flashcardDifficulty[cardId] = markedDifficulty;
  }
  if (reviewed) {
    state.reviewedFlashcards[cardId] = (state.reviewedFlashcards[cardId] || 0) + 1;
  }
  return state;
}

async function getQuizQuestions({
  category = "",
  difficulty = "",
  type = "",
  limit = 10,
} = {}) {
  const catFilter = String(category).trim().toLowerCase();
  const diffFilter = String(difficulty).trim().toLowerCase();
  const typeFilter = String(type).trim().toLowerCase();

  let pool = QUIZ_QUESTIONS;
  if (isMongoReady()) {
    const count = await QuizQuestion.estimatedDocumentCount();
    if (count > 0) {
      pool = await QuizQuestion.find({ published: true }).lean();
    }
  }

  const filtered = pool
    .filter((q) => {
      if (catFilter && catFilter !== "all" && q.category !== catFilter) return false;
      if (diffFilter && diffFilter !== "all" && q.difficulty !== diffFilter) return false;
      if (typeFilter && typeFilter !== "all" && q.questionType !== typeFilter) return false;
      return true;
    })
    .slice(0, Math.max(1, Math.min(25, Number(limit) || 10)));

  // Strictly omit correctOptionIndex, acceptedKeywords, modelAnswer, and explanation
  const sanitized = filtered.map((q) => ({
    questionId: q.questionId,
    category: q.category,
    topic: q.topic,
    difficulty: q.difficulty,
    questionType: q.questionType,
    prompt: q.prompt,
    options: q.questionType === "mcq" ? q.options : [],
  }));

  return {
    total: sanitized.length,
    questions: sanitized,
  };
}

async function submitQuiz({
  sessionId,
  answers = {},
  category = "all",
  difficulty = "all",
  mode = "practice",
  durationSeconds = 0,
}) {
  let pool = QUIZ_QUESTIONS;
  if (isMongoReady()) {
    const count = await QuizQuestion.estimatedDocumentCount();
    if (count > 0) {
      pool = await QuizQuestion.find({ published: true }).lean();
    }
  }

  const questionMap = new Map(pool.map((q) => [q.questionId, q]));
  const submittedIds = Object.keys(answers);

  if (submittedIds.length === 0) {
    const err = new Error("At least one question answer is required.");
    err.statusCode = 400;
    throw err;
  }

  const results = [];
  let score = 0;

  for (const questionId of submittedIds) {
    const q = questionMap.get(questionId);
    if (!q) {
      const err = new Error(`Unknown questionId: ${questionId}`);
      err.statusCode = 400;
      throw err;
    }

    const userAnswer = answers[questionId];
    let correct = false;

    if (q.questionType === "mcq") {
      correct = Number(userAnswer) === q.correctOptionIndex;
    } else {
      const text = String(userAnswer || "").trim().toLowerCase();
      const keywords = q.acceptedKeywords || [];
      const matched = keywords.filter((kw) => text.includes(kw.toLowerCase()));
      correct = text.length > 0 && matched.length >= Math.min(2, keywords.length);
    }

    if (correct) score += 1;

    results.push({
      questionId: q.questionId,
      category: q.category,
      topic: q.topic,
      questionType: q.questionType,
      correct,
      correctAnswer:
        q.questionType === "mcq" ? q.options[q.correctOptionIndex] : q.modelAnswer,
      explanation: q.explanation,
    });
  }

  const totalQuestions = results.length;
  const percentage = Math.round((score / totalQuestions) * 100);

  const attemptRecord = {
    sessionId,
    category,
    difficulty,
    mode,
    durationSeconds: Number(durationSeconds) || 0,
    score,
    totalQuestions,
    percentage,
    results: results.map((r) => ({
      questionId: r.questionId,
      category: r.category,
      topic: r.topic,
      correct: r.correct,
    })),
    createdAt: new Date(),
  };

  if (isMongoReady()) {
    await QuizAttempt.create(attemptRecord);
  } else {
    memoryQuizAttempts.push(attemptRecord);
  }

  return {
    score,
    totalQuestions,
    percentage,
    durationSeconds: attemptRecord.durationSeconds,
    results,
  };
}

async function getQuizHistory(sessionId) {
  let attempts;
  if (isMongoReady()) {
    attempts = await QuizAttempt.find({ sessionId })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
  } else {
    attempts = memoryQuizAttempts
      .filter((a) => a.sessionId === sessionId)
      .slice()
      .reverse()
      .slice(0, 20);
  }

  const topicStats = {};
  for (const attempt of attempts) {
    for (const res of attempt.results || []) {
      const key = res.topic || res.category || "General";
      if (!topicStats[key]) {
        topicStats[key] = { topic: key, total: 0, correct: 0 };
      }
      topicStats[key].total += 1;
      if (res.correct) topicStats[key].correct += 1;
    }
  }

  const topicPerformance = Object.values(topicStats).map((item) => ({
    ...item,
    accuracy: Math.round((item.correct / item.total) * 100),
  }));

  return {
    attempts,
    topicPerformance,
  };
}

module.exports = {
  listNotes,
  listFlashcards,
  getStudyState,
  toggleBookmark,
  recordFlashcardReview,
  getQuizQuestions,
  submitQuiz,
  getQuizHistory,
};
