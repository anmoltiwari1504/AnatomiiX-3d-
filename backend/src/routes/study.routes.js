const express = require("express");
const studyController = require("../controllers/study.controller");

const router = express.Router();

router.get("/notes", studyController.getNotes);
router.get("/flashcards", studyController.getFlashcards);
router.get("/state/:sessionId", studyController.getState);
router.post("/bookmarks/toggle", studyController.toggleBookmark);
router.post("/flashcards/:cardId/review", studyController.reviewFlashcard);

router.get("/quiz/questions", studyController.getQuizQuestions);
router.post("/quiz/submit", studyController.submitQuiz);
router.get("/quiz/history/:sessionId", studyController.getQuizHistory);

module.exports = router;
