const mongoose = require("mongoose");

const anatomyStructureSchema = new mongoose.Schema(
  {
    structureId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    systemSlug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    region: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    structureType: {
      type: String,
      required: true,
      enum: [
        "bone",
        "muscle",
        "nerve",
        "organ",
        "vessel",
        "joint",
        "cartilage",
        "gland",
        "lymphoid",
      ],
      index: true,
    },
    summary: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    clinicalRelevance: {
      type: String,
      default: "",
    },
    boneDetails: {
      location: String,
      landmarks: [String],
      articulations: [String],
      function: String,
    },
    muscleDetails: {
      origin: String,
      insertion: String,
      action: String,
      innervation: String,
      bloodSupply: String,
    },
    nerveDetails: {
      rootValues: String,
      pathway: String,
      branches: [String],
      motorFunction: String,
      sensoryDistribution: String,
    },
    organDetails: {
      location: String,
      parts: [String],
      functions: [String],
      bloodSupply: String,
    },
    parentStructureId: {
      type: String,
      default: null,
    },
    childStructureIds: {
      type: [String],
      default: [],
    },
    relatedStructureIds: {
      type: [String],
      default: [],
    },
    assetMapping: {
      has3DAsset: { type: Boolean, default: false },
      modelPath: { type: String, default: null },
      meshName: { type: String, default: null },
      fmaId: { type: String, default: null },
    },
    sources: [
      {
        title: { type: String, required: true },
        reference: { type: String, required: true },
        license: { type: String, default: "Educational Reference" },
      },
    ],
    verificationStatus: {
      type: String,
      enum: ["reviewed", "needs_review"],
      default: "reviewed",
    },
    published: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

anatomyStructureSchema.index({ name: "text", summary: "text", description: "text" });

module.exports =
  mongoose.models.AnatomyStructure ||
  mongoose.model("AnatomyStructure", anatomyStructureSchema);
