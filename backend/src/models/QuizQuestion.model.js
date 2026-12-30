const mongoose = require("mongoose");

const quizQuestionSchema = new mongoose.Schema(
  {
    questionId: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    questionType: {
      type: String,
      enum: ["mcq", "short_answer"],
      default: "mcq",
    },
    prompt: { type: String, required: true },
    options: { type: [String], default: [] },
    correctOptionIndex: { type: Number, default: null },
    acceptedKeywords: { type: [String], default: [] },
    modelAnswer: { type: String, default: "" },
    explanation: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.QuizQuestion ||
  mongoose.model("QuizQuestion", quizQuestionSchema);
