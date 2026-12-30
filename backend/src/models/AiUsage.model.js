const mongoose = require("mongoose");

const aiUsageSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
    structureId: {
      type: String,
      default: null,
    },
    mode: {
      type: String,
      required: true,
    },
    action: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    promptTokens: {
      type: Number,
      default: 0,
    },
    completionTokens: {
      type: Number,
      default: 0,
    },
    totalTokens: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["success", "error"],
      default: "success",
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.AiUsage || mongoose.model("AiUsage", aiUsageSchema);
