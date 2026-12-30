const studyService = require("../services/study.service");

async function getNotes(request, response, next) {
  try {
    const { q, system, difficulty } = request.query;
    const result = await studyService.listNotes({ q, system, difficulty });
    response.json(result);
  } catch (error) {
    next(error);
  }
}

async function getFlashcards(request, response, next) {
  try {
    const { q, system, difficulty } = request.query;
    const result = await studyService.listFlashcards({ q, system, difficulty });
    response.json(result);
  } catch (error) {
    next(error);
  }
}

function getState(request, response) {
  const sessionId = String(request.params.sessionId || "default-session").trim();
  const state = studyService.getStudyState(sessionId);
  response.json(state);
}

function toggleBookmark(request, response) {
  const { sessionId = "default-session", itemType, itemId } = request.body || {};
  if (!["note", "flashcard"].includes(itemType) || !itemId) {
    return response
      .status(400)
      .json({ error: "itemType ('note' | 'flashcard') and itemId are required." });
  }
  const state = studyService.toggleBookmark({
    sessionId: String(sessionId).trim(),
    itemType,
    itemId: String(itemId).trim(),
  });
  return response.json(state);
}

function reviewFlashcard(request, response) {
  const cardId = String(request.params.cardId || "").trim();
  const {
    sessionId = "default-session",
    markedDifficulty,
    reviewed = true,
  } = request.body || {};

  if (!cardId) {
    return response.status(400).json({ error: "cardId is required." });
  }

  const state = studyService.recordFlashcardReview({
    sessionId: String(sessionId).trim(),
    cardId,
    markedDifficulty,
    reviewed: Boolean(reviewed),
  });
  return response.json(state);
}

async function getQuizQuestions(request, response, next) {
  try {
    const { category, difficulty, type, limit } = request.query;
    const result = await studyService.getQuizQuestions({
      category,
      difficulty,
      type,
      limit,
    });
    response.json(result);
  } catch (error) {
    next(error);
  }
}

async function submitQuiz(request, response, next) {
  try {
    const {
      sessionId = "default-session",
      answers,
      category,
      difficulty,
      mode,
      durationSeconds,
    } = request.body || {};

    if (!answers || typeof answers !== "object") {
      return response.status(400).json({ error: "answers object is required." });
    }

    const result = await studyService.submitQuiz({
      sessionId: String(sessionId).trim(),
      answers,
      category,
      difficulty,
      mode,
      durationSeconds,
    });
    return response.json(result);
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function getQuizHistory(request, response, next) {
  try {
    const sessionId = String(request.params.sessionId || "default-session").trim();
    const history = await studyService.getQuizHistory(sessionId);
    response.json(history);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getNotes,
  getFlashcards,
  getState,
  toggleBookmark,
  reviewFlashcard,
  getQuizQuestions,
  submitQuiz,
  getQuizHistory,
};
