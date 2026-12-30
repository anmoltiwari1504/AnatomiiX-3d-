require("dotenv").config();

const mongoose = require("mongoose");
const { connectDatabase } = require("../config/database");
const AnatomySystem = require("../models/AnatomySystem.model");
const AnatomyStructure = require("../models/AnatomyStructure.model");
const { ANATOMY_SYSTEMS, ANATOMY_STRUCTURES } = require("../data/anatomyCatalog");

async function seed() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is required to run the anatomy seed script.");
    process.exit(1);
  }

  await connectDatabase();

  for (const system of ANATOMY_SYSTEMS) {
    await AnatomySystem.findOneAndUpdate(
      { slug: system.slug },
      { $set: system },
      { upsert: true, new: true }
    );
  }

  for (const structure of ANATOMY_STRUCTURES) {
    await AnatomyStructure.findOneAndUpdate(
      { structureId: structure.structureId },
      { $set: structure },
      { upsert: true, new: true }
    );
  }

  console.log(
    `Seeded ${ANATOMY_SYSTEMS.length} systems and ${ANATOMY_STRUCTURES.length} structures.`
  );
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error("Seed failed:", error.message);
  process.exit(1);
});
