const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const User = require("../models/User.model");
const AnatomySystem = require("../models/AnatomySystem.model");
const AnatomyStructure = require("../models/AnatomyStructure.model");
const StudyNote = require("../models/StudyNote.model");
const Flashcard = require("../models/Flashcard.model");
const QuizQuestion = require("../models/QuizQuestion.model");
const LearningResource = require("../models/LearningResource.model");
const AuditLog = require("../models/AuditLog.model");
const { ANATOMY_SYSTEMS, ANATOMY_STRUCTURES } = require("../data/anatomyCatalog");
const { STUDY_NOTES, FLASHCARDS, QUIZ_QUESTIONS } = require("../data/studyCatalog");
const { getAllMemoryUsers, memoryUsersById } = require("./auth.service");

const memoryAuditLogs = [];
const memoryResources = [];

const UPLOAD_DIR = path.resolve(__dirname, "../../uploads/resources");
const ALLOWED_EXTENSIONS = new Set([".pdf", ".txt", ".md", ".json"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "text/plain",
  "text/markdown",
  "application/json",
]);
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

async function recordAuditLog(actor, { action, resourceType, resourceId, summary }) {
  const entry = {
    actorId: actor.userId,
    actorEmail: actor.email,
    action,
    resourceType,
    resourceId,
    summary,
    createdAt: new Date(),
  };

  if (isMongoReady()) {
    await AuditLog.create(entry);
    return;
  }
  memoryAuditLogs.unshift(entry);
  if (memoryAuditLogs.length > 100) memoryAuditLogs.pop();
}

async function getAdminOverview() {
  const [students, systems, structures, notes, flashcards, quizzes, resources, auditLogs] =
    await Promise.all([
      listStudents(),
      listAllSystems(),
      listAllStructures(),
      listAllNotes(),
      listAllFlashcards(),
      listAllQuizzes(),
      listResources(),
      listAuditLogs(),
    ]);

  return {
    counts: {
      students: students.length,
      systems: systems.length,
      structures: structures.length,
      notes: notes.length,
      flashcards: flashcards.length,
      quizzes: quizzes.length,
      resources: resources.length,
    },
    auditLogs: auditLogs.slice(0, 15),
  };
}

async function listStudents() {
  if (isMongoReady()) {
    const users = await User.find({ role: "student" })
      .select("-passwordHash")
      .sort({ createdAt: -1 })
      .lean();
    return users.map((u) => ({
      userId: String(u._id),
      name: u.name,
      email: u.email,
      role: u.role,
      program: u.program,
      yearOfStudy: u.yearOfStudy,
      active: u.active !== false,
      createdAt: u.createdAt,
    }));
  }
  return getAllMemoryUsers().filter((u) => u.role === "student");
}

async function toggleStudentActive(actor, userId, active) {
  if (isMongoReady()) {
    const updated = await User.findByIdAndUpdate(
      userId,
      { $set: { active: Boolean(active) } },
      { new: true }
    )
      .select("-passwordHash")
      .lean();
    if (!updated) return null;
    await recordAuditLog(actor, {
      action: active ? "activate_student" : "deactivate_student",
      resourceType: "user",
      resourceId: userId,
      summary: `${active ? "Activated" : "Deactivated"} student ${updated.email}`,
    });
    return { ...updated, userId: String(updated._id) };
  }

  const existing = memoryUsersById.get(userId);
  if (!existing) return null;
  existing.active = Boolean(active);
  await recordAuditLog(actor, {
    action: active ? "activate_student" : "deactivate_student",
    resourceType: "user",
    resourceId: userId,
    summary: `${active ? "Activated" : "Deactivated"} student ${existing.email}`,
  });
  return {
    userId: existing.userId,
    name: existing.name,
    email: existing.email,
    role: existing.role,
    program: existing.program,
    yearOfStudy: existing.yearOfStudy,
    active: existing.active,
  };
}

async function listAllSystems() {
  if (isMongoReady() && (await AnatomySystem.estimatedDocumentCount()) > 0) {
    return AnatomySystem.find().sort({ order: 1 }).lean();
  }
  return ANATOMY_SYSTEMS;
}

async function updateSystemPublish(actor, slug, published) {
  if (isMongoReady() && (await AnatomySystem.estimatedDocumentCount()) > 0) {
    const updated = await AnatomySystem.findOneAndUpdate(
      { slug },
      { $set: { published: Boolean(published) } },
      { new: true }
    ).lean();
    if (!updated) return null;
    await recordAuditLog(actor, {
      action: published ? "publish_system" : "unpublish_system",
      resourceType: "system",
      resourceId: slug,
      summary: `${published ? "Published" : "Unpublished"} system ${slug}`,
    });
    return updated;
  }

  const sys = ANATOMY_SYSTEMS.find((s) => s.slug === slug);
  if (!sys) return null;
  sys.published = Boolean(published);
  await recordAuditLog(actor, {
    action: published ? "publish_system" : "unpublish_system",
    resourceType: "system",
    resourceId: slug,
    summary: `${published ? "Published" : "Unpublished"} system ${slug}`,
  });
  return sys;
}

async function listAllStructures() {
  if (isMongoReady() && (await AnatomyStructure.estimatedDocumentCount()) > 0) {
    return AnatomyStructure.find().sort({ name: 1 }).lean();
  }
  return ANATOMY_STRUCTURES;
}

async function createStructure(actor, payload) {
  const structureId = String(payload.structureId || "")
    .trim()
    .toLowerCase();
  if (!structureId || !/^[a-z0-9-]+$/.test(structureId)) {
    const err = new Error("structureId must contain only lowercase letters, numbers, and hyphens.");
    err.statusCode = 400;
    throw err;
  }

  const doc = {
    structureId,
    name: String(payload.name || "").trim(),
    systemSlug: String(payload.systemSlug || "").trim().toLowerCase(),
    region: String(payload.region || "General").trim(),
    structureType: String(payload.structureType || "bone").trim().toLowerCase(),
    summary: String(payload.summary || "").trim(),
    description: String(payload.description || payload.summary || "").trim(),
    clinicalRelevance: String(payload.clinicalRelevance || "").trim(),
    assetMapping: {
      has3DAsset: Boolean(payload.meshName),
      modelPath: payload.modelPath || null,
      meshName: payload.meshName || null,
      fmaId: payload.fmaId || null,
    },
    verificationStatus: payload.verificationStatus === "reviewed" ? "reviewed" : "needs_review",
    published: payload.published !== false,
    sources: payload.sources || [
      {
        title: "AnatomiX Editorial Entry",
        reference: `Created by ${actor.email}`,
        license: "Educational Reference",
      },
    ],
  };

  if (isMongoReady()) {
    const existing = await AnatomyStructure.findOne({ structureId }).lean();
    if (existing) {
      const err = new Error("A structure with this structureId already exists.");
      err.statusCode = 409;
      throw err;
    }
    const created = await AnatomyStructure.create(doc);
    await recordAuditLog(actor, {
      action: "create_structure",
      resourceType: "structure",
      resourceId: structureId,
      summary: `Created structure ${doc.name}`,
    });
    return created.toObject();
  }

  if (ANATOMY_STRUCTURES.some((s) => s.structureId === structureId)) {
    const err = new Error("A structure with this structureId already exists.");
    err.statusCode = 409;
    throw err;
  }
  ANATOMY_STRUCTURES.push(doc);
  await recordAuditLog(actor, {
    action: "create_structure",
    resourceType: "structure",
    resourceId: structureId,
    summary: `Created structure ${doc.name}`,
  });
  return doc;
}

async function updateStructure(actor, structureId, updates) {
  const allowed = {};
  if (typeof updates.name === "string" && updates.name.trim()) allowed.name = updates.name.trim();
  if (typeof updates.summary === "string") allowed.summary = updates.summary.trim();
  if (typeof updates.description === "string") allowed.description = updates.description.trim();
  if (typeof updates.clinicalRelevance === "string") {
    allowed.clinicalRelevance = updates.clinicalRelevance.trim();
  }
  if (typeof updates.published === "boolean") allowed.published = updates.published;
  if (["reviewed", "needs_review"].includes(updates.verificationStatus)) {
    allowed.verificationStatus = updates.verificationStatus;
  }
  if (updates.meshName !== undefined || updates.modelPath !== undefined || updates.fmaId !== undefined) {
    allowed.assetMapping = {
      has3DAsset: Boolean(updates.meshName),
      meshName: updates.meshName || null,
      modelPath: updates.modelPath || null,
      fmaId: updates.fmaId || null,
    };
  }

  if (isMongoReady() && (await AnatomyStructure.estimatedDocumentCount()) > 0) {
    const updated = await AnatomyStructure.findOneAndUpdate(
      { structureId },
      { $set: allowed },
      { new: true }
    ).lean();
    if (!updated) return null;
    await recordAuditLog(actor, {
      action: "update_structure",
      resourceType: "structure",
      resourceId: structureId,
      summary: `Updated structure ${structureId}`,
    });
    return updated;
  }

  const target = ANATOMY_STRUCTURES.find((s) => s.structureId === structureId);
  if (!target) return null;
  Object.assign(target, allowed);
  await recordAuditLog(actor, {
    action: "update_structure",
    resourceType: "structure",
    resourceId: structureId,
    summary: `Updated structure ${structureId}`,
  });
  return target;
}

async function listAllNotes() {
  if (isMongoReady() && (await StudyNote.estimatedDocumentCount()) > 0) {
    return StudyNote.find().lean();
  }
  return STUDY_NOTES;
}

async function listAllFlashcards() {
  if (isMongoReady() && (await Flashcard.estimatedDocumentCount()) > 0) {
    return Flashcard.find().lean();
  }
  return FLASHCARDS;
}

async function listAllQuizzes() {
  if (isMongoReady() && (await QuizQuestion.estimatedDocumentCount()) > 0) {
    return QuizQuestion.find().lean();
  }
  return QUIZ_QUESTIONS;
}

async function createQuizQuestion(actor, payload) {
  const questionId = `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const doc = {
    questionId,
    category: String(payload.category || "skeletal").trim().toLowerCase(),
    topic: String(payload.topic || "General").trim(),
    difficulty: ["easy", "medium", "hard"].includes(payload.difficulty)
      ? payload.difficulty
      : "medium",
    questionType: "mcq",
    prompt: String(payload.prompt || "").trim(),
    options: Array.isArray(payload.options) ? payload.options.map((o) => String(o).trim()) : [],
    correctOptionIndex: Number(payload.correctOptionIndex) || 0,
    explanation: String(payload.explanation || "").trim(),
    published: true,
  };

  if (!doc.prompt || doc.options.length < 2 || !doc.explanation) {
    const err = new Error("Prompt, at least 2 options, and explanation are required.");
    err.statusCode = 400;
    throw err;
  }

  if (isMongoReady()) {
    const created = await QuizQuestion.create(doc);
    await recordAuditLog(actor, {
      action: "create_quiz_question",
      resourceType: "quiz",
      resourceId: questionId,
      summary: `Created quiz question in ${doc.category}`,
    });
    return created.toObject();
  }

  QUIZ_QUESTIONS.push(doc);
  await recordAuditLog(actor, {
    action: "create_quiz_question",
    resourceType: "quiz",
    resourceId: questionId,
    summary: `Created quiz question in ${doc.category}`,
  });
  return doc;
}

async function createFlashcard(actor, payload) {
  const cardId = `fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const doc = {
    cardId,
    systemSlug: String(payload.systemSlug || "skeletal").trim().toLowerCase(),
    topic: String(payload.topic || "General").trim(),
    difficulty: ["easy", "medium", "hard"].includes(payload.difficulty)
      ? payload.difficulty
      : "medium",
    question: String(payload.question || "").trim(),
    answer: String(payload.answer || "").trim(),
    hint: String(payload.hint || "").trim(),
    published: true,
  };

  if (!doc.question || !doc.answer) {
    const err = new Error("Flashcard question and answer are required.");
    err.statusCode = 400;
    throw err;
  }

  if (isMongoReady()) {
    const created = await Flashcard.create(doc);
    await recordAuditLog(actor, {
      action: "create_flashcard",
      resourceType: "flashcard",
      resourceId: cardId,
      summary: `Created flashcard in ${doc.systemSlug}`,
    });
    return created.toObject();
  }

  FLASHCARDS.push(doc);
  await recordAuditLog(actor, {
    action: "create_flashcard",
    resourceType: "flashcard",
    resourceId: cardId,
    summary: `Created flashcard in ${doc.systemSlug}`,
  });
  return doc;
}

async function uploadLearningResource(actor, { title, systemSlug, fileName, mimeType, contentBase64 }) {
  if (!title || !fileName || !mimeType || !contentBase64) {
    const err = new Error("title, fileName, mimeType, and contentBase64 are required.");
    err.statusCode = 400;
    throw err;
  }

  const baseName = path.basename(String(fileName));
  const ext = path.extname(baseName).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext) || !ALLOWED_MIME_TYPES.has(mimeType)) {
    const err = new Error("Unsupported file type. Allowed: .pdf, .txt, .md, .json");
    err.statusCode = 400;
    throw err;
  }

  const buffer = Buffer.from(String(contentBase64), "base64");
  if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
    const err = new Error("File must be between 1 byte and 2 MB.");
    err.statusCode = 400;
    throw err;
  }

  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const safeBase = baseName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const resourceId = `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const diskFileName = `${resourceId}-${safeBase}`;
  const fullPath = path.join(UPLOAD_DIR, diskFileName);
  fs.writeFileSync(fullPath, buffer);

  const record = {
    resourceId,
    title: String(title).trim(),
    systemSlug: String(systemSlug || "skeletal").trim().toLowerCase(),
    fileName: safeBase,
    mimeType,
    sizeBytes: buffer.length,
    storagePath: diskFileName,
    uploadedBy: actor.email,
    published: true,
    createdAt: new Date(),
  };

  if (isMongoReady()) {
    await LearningResource.create(record);
  } else {
    memoryResources.unshift(record);
  }

  await recordAuditLog(actor, {
    action: "upload_resource",
    resourceType: "resource",
    resourceId,
    summary: `Uploaded ${safeBase} (${buffer.length} bytes)`,
  });

  return record;
}

async function listResources() {
  if (isMongoReady()) {
    return LearningResource.find().sort({ createdAt: -1 }).lean();
  }
  return memoryResources;
}

async function listAuditLogs() {
  if (isMongoReady()) {
    return AuditLog.find().sort({ createdAt: -1 }).limit(50).lean();
  }
  return memoryAuditLogs;
}

module.exports = {
  getAdminOverview,
  listStudents,
  toggleStudentActive,
  listAllSystems,
  updateSystemPublish,
  listAllStructures,
  createStructure,
  updateStructure,
  listAllNotes,
  listAllFlashcards,
  listAllQuizzes,
  createQuizQuestion,
  createFlashcard,
  uploadLearningResource,
  listResources,
  listAuditLogs,
};
