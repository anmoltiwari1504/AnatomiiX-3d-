const mongoose = require("mongoose");

const studentProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    recentlyViewed: [
      {
        structureId: String,
        name: String,
        systemSlug: String,
        viewedAt: { type: Date, default: Date.now },
      },
    ],
    savedStructures: [
      {
        structureId: String,
        name: String,
        systemSlug: String,
        savedAt: { type: Date, default: Date.now },
      },
    ],
    completedTopics: [
      {
        topicId: String,
        title: String,
        systemSlug: String,
        completedAt: { type: Date, default: Date.now },
      },
    ],
    activityDates: {
      type: [String],
      default: [],
    },
    activityLog: [
      {
        type: { type: String },
        label: String,
        refId: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.StudentProgress ||
  mongoose.model("StudentProgress", studentProgressSchema);
