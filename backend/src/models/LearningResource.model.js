const mongoose = require("mongoose");

const learningResourceSchema = new mongoose.Schema(
  {
    resourceId: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    systemSlug: { type: String, required: true },
    fileName: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    storagePath: { type: String, required: true },
    uploadedBy: { type: String, required: true },
    published: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.LearningResource ||
  mongoose.model("LearningResource", learningResourceSchema);
