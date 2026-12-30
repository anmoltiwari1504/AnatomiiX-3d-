const mongoose = require("mongoose");

const flashcardSchema = new mongoose.Schema(
  {
    cardId: { type: String, required: true, unique: true, index: true },
    systemSlug: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "medium",
    },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    hint: { type: String, default: "" },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Flashcard || mongoose.model("Flashcard", flashcardSchema);
