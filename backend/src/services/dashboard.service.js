const mongoose = require("mongoose");
const StudentProgress = require("../models/StudentProgress.model");
const studyService = require("./study.service");

const memoryProgress = new Map();

const CORE_TOPICS = [
  { topicId: "topic-axial-skeleton", title: "Axial Skeleton & Vertebral Column", systemSlug: "skeletal" },
  { topicId: "topic-upper-limb-osteology", title: "Upper Limb Osteology & Joints", systemSlug: "skeletal" },
  { topicId: "topic-lower-limb-osteology", title: "Lower Limb Osteology & Pelvis", systemSlug: "skeletal" },
  { topicId: "topic-shoulder-biomechanics", title: "Shoulder & Rotator Cuff Biomechanics", systemSlug: "muscular" },
  { topicId: "topic-brachial-plexus", title: "Brachial Plexus & Peripheral Nerves", systemSlug: "nervous" },
  { topicId: "topic-cardiopulmonary", title: "Cardiopulmonary & Diaphragm Mechanics", systemSlug: "respiratory" },
];

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function calculateStreak(activityDates = []) {
  if (!activityDates.length) return 0;
  const dateSet = new Set(activityDates);
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < 365; i += 1) {
    const d = new Date(today);
    d.setUTCDate(today.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    if (dateSet.has(key)) {
      streak += 1;
    } else if (i === 0) {
      // Allow streak if user studied yesterday even if not yet today
      continue;
    } else {
      break;
    }
  }
  return streak;
}

async function getOrCreateProgress(userId) {
  if (isMongoReady()) {
    let doc = await StudentProgress.findOne({ userId }).lean();
    if (!doc) {
      doc = await StudentProgress.create({ userId });
      doc = doc.toObject();
    }
    return doc;
  }

  if (!memoryProgress.has(userId)) {
    memoryProgress.set(userId, {
      userId,
      recentlyViewed: [],
      savedStructures: [],
      completedTopics: [],
      activityDates: [],
      activityLog: [],
    });
  }
  return memoryProgress.get(userId);
}

async function saveProgress(userId, progress) {
  if (isMongoReady()) {
    await StudentProgress.findOneAndUpdate(
      { userId },
      { $set: progress },
      { upsert: true }
    );
    return;
  }
  memoryProgress.set(userId, progress);
}

async function recordStructureView(userId, { structureId, name, systemSlug = "skeletal" }) {
  const progress = await getOrCreateProgress(userId);
  const today = getTodayKey();

  const filtered = (progress.recentlyViewed || []).filter(
    (item) => item.structureId !== structureId
  );
  progress.recentlyViewed = [
    { structureId, name, systemSlug, viewedAt: new Date() },
    ...filtered,
  ].slice(0, 12);

  if (!progress.activityDates.includes(today)) {
    progress.activityDates = [...progress.activityDates, today];
  }

  progress.activityLog = [
    {
      type: "view",
      label: `Inspected ${name}`,
      refId: structureId,
      createdAt: new Date(),
    },
    ...(progress.activityLog || []),
  ].slice(0, 20);

  await saveProgress(userId, progress);
  return progress;
}

async function toggleSavedStructure(userId, { structureId, name, systemSlug = "skeletal" }) {
  const progress = await getOrCreateProgress(userId);
  const exists = (progress.savedStructures || []).some(
    (item) => item.structureId === structureId
  );

  if (exists) {
    progress.savedStructures = progress.savedStructures.filter(
      (item) => item.structureId !== structureId
    );
  } else {
    progress.savedStructures = [
      { structureId, name, systemSlug, savedAt: new Date() },
      ...(progress.savedStructures || []),
    ];
    progress.activityLog = [
      {
        type: "bookmark",
        label: `Saved ${name}`,
        refId: structureId,
        createdAt: new Date(),
      },
      ...(progress.activityLog || []),
    ].slice(0, 20);
  }

  await saveProgress(userId, progress);
  return { saved: !exists, savedStructures: progress.savedStructures };
}

async function toggleTopicCompletion(userId, { topicId }) {
  const topicMeta = CORE_TOPICS.find((t) => t.topicId === topicId);
  if (!topicMeta) {
    const err = new Error("Unknown topicId.");
    err.statusCode = 400;
    throw err;
  }

  const progress = await getOrCreateProgress(userId);
  const today = getTodayKey();
  const exists = (progress.completedTopics || []).some((t) => t.topicId === topicId);

  if (exists) {
    progress.completedTopics = progress.completedTopics.filter(
      (t) => t.topicId !== topicId
    );
  } else {
    progress.completedTopics = [
      ...progress.completedTopics,
      { ...topicMeta, completedAt: new Date() },
    ];
    if (!progress.activityDates.includes(today)) {
      progress.activityDates = [...progress.activityDates, today];
    }
    progress.activityLog = [
      {
        type: "topic",
        label: `Completed ${topicMeta.title}`,
        refId: topicId,
        createdAt: new Date(),
      },
      ...(progress.activityLog || []),
    ].slice(0, 20);
  }

  await saveProgress(userId, progress);
  return progress.completedTopics;
}

async function getOverview(userId) {
  const [progress, quizHistory] = await Promise.all([
    getOrCreateProgress(userId),
    studyService.getQuizHistory(userId),
  ]);

  const completedIds = new Set(
    (progress.completedTopics || []).map((t) => t.topicId)
  );
  const totalTopics = CORE_TOPICS.length;
  const completedCount = completedIds.size;
  const completionPercentage = Math.round((completedCount / totalTopics) * 100);

  const attempts = quizHistory.attempts || [];
  const averageQuizScore = attempts.length
    ? Math.round(
        attempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / attempts.length
      )
    : null;

  const recommendedRevision = [];
  for (const tp of quizHistory.topicPerformance || []) {
    if (tp.accuracy < 75) {
      recommendedRevision.push({
        type: "quiz_review",
        title: `Revise ${tp.topic}`,
        reason: `Recent quiz accuracy is ${tp.accuracy}% (${tp.correct}/${tp.total}).`,
        href: "/study",
      });
    }
  }
  for (const topic of CORE_TOPICS) {
    if (!completedIds.has(topic.topicId) && recommendedRevision.length < 4) {
      recommendedRevision.push({
        type: "topic",
        title: topic.title,
        reason: "Pending curriculum topic",
        href: `/systems/${topic.systemSlug}`,
      });
    }
  }

  return {
    summary: {
      studyStreakDays: calculateStreak(progress.activityDates),
      structuresViewedCount: (progress.recentlyViewed || []).length,
      savedStructuresCount: (progress.savedStructures || []).length,
      completedTopicsCount: completedCount,
      totalTopicsCount: totalTopics,
      completionPercentage,
      quizAttemptsCount: attempts.length,
      averageQuizScore,
    },
    recentlyViewed: progress.recentlyViewed || [],
    savedStructures: progress.savedStructures || [],
    completedTopics: progress.completedTopics || [],
    curriculumTopics: CORE_TOPICS.map((t) => ({
      ...t,
      completed: completedIds.has(t.topicId),
    })),
    quizPerformance: quizHistory.topicPerformance || [],
    recentQuizAttempts: attempts.slice(0, 5),
    activityLog: progress.activityLog || [],
    recommendedRevision,
  };
}

module.exports = {
  getOverview,
  recordStructureView,
  toggleSavedStructure,
  toggleTopicCompletion,
};
