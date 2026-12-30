const mongoose = require("mongoose");

const aiMessageSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["user", "assistant"],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    mode: {
      type: String,
      default: "beginner",
    },
    action: {
      type: String,
      default: "chat",
    },
    structureId: {
      type: String,
      default: null,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const aiConversationSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    lastStructureId: {
      type: String,
      default: null,
    },
    learningLevel: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "intermediate",
    },
    messages: {
      type: [aiMessageSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.AiConversation ||
  mongoose.model("AiConversation", aiConversationSchema);
