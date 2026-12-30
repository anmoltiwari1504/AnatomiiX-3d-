const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    category: { type: String, default: "all" },
    difficulty: { type: String, default: "all" },
    mode: { type: String, enum: ["practice", "exam"], default: "practice" },
    durationSeconds: { type: Number, default: 0 },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    percentage: { type: Number, required: true },
    results: [
      {
        questionId: String,
        category: String,
        topic: String,
        correct: Boolean,
      },
    ],
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.QuizAttempt ||
  mongoose.model("QuizAttempt", quizAttemptSchema);
