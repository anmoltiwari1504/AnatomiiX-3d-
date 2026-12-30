const mongoose = require("mongoose");

const studyNoteSchema = new mongoose.Schema(
  {
    noteId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    systemSlug: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    difficulty: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
    summary: { type: String, required: true },
    keyPoints: { type: [String], default: [] },
    clinicalPearl: { type: String, default: "" },
    sources: [{ title: String, reference: String, license: String }],
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.StudyNote || mongoose.model("StudyNote", studyNoteSchema);
