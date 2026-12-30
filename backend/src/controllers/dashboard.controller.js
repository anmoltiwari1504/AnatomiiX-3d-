const dashboardService = require("../services/dashboard.service");

async function getOverview(request, response, next) {
  try {
    const overview = await dashboardService.getOverview(request.user.userId);
    response.json(overview);
  } catch (error) {
    next(error);
  }
}

async function trackStructureView(request, response, next) {
  try {
    const { structureId, name, systemSlug } = request.body || {};
    if (!structureId || !name) {
      return response
        .status(400)
        .json({ error: "structureId and name are required." });
    }
    const progress = await dashboardService.recordStructureView(
      request.user.userId,
      { structureId, name, systemSlug }
    );
    return response.json({ recentlyViewed: progress.recentlyViewed });
  } catch (error) {
    return next(error);
  }
}

async function toggleSavedStructure(request, response, next) {
  try {
    const { structureId, name, systemSlug } = request.body || {};
    if (!structureId || !name) {
      return response
        .status(400)
        .json({ error: "structureId and name are required." });
    }
    const result = await dashboardService.toggleSavedStructure(
      request.user.userId,
      { structureId, name, systemSlug }
    );
    return response.json(result);
  } catch (error) {
    return next(error);
  }
}

async function toggleTopicCompletion(request, response, next) {
  try {
    const { topicId } = request.body || {};
    if (!topicId) {
      return response.status(400).json({ error: "topicId is required." });
    }
    const completedTopics = await dashboardService.toggleTopicCompletion(
      request.user.userId,
      { topicId }
    );
    return response.json({ completedTopics });
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

module.exports = {
  getOverview,
  trackStructureView,
  toggleSavedStructure,
  toggleTopicCompletion,
};
