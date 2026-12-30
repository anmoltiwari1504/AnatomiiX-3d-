const mongoose = require("mongoose");

const anatomySystemSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
    description: {
      type: String,
      required: true,
    },
    clinicalFocus: {
      type: String,
      required: true,
    },
    regions: {
      type: [String],
      default: [],
    },
    assetConfig: {
      has3DModel: { type: Boolean, default: false },
      modelPath: { type: String, default: null },
      viewerRoute: { type: String, default: null },
      attribution: { type: String, default: null },
    },
    published: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.AnatomySystem ||
  mongoose.model("AnatomySystem", anatomySystemSchema);
