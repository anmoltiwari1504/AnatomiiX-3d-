const adminService = require("../services/admin.service");

async function getOverview(_request, response, next) {
  try {
    const overview = await adminService.getAdminOverview();
    response.json(overview);
  } catch (error) {
    next(error);
  }
}

async function getStudents(_request, response, next) {
  try {
    const items = await adminService.listStudents();
    response.json({ items });
  } catch (error) {
    next(error);
  }
}

async function updateStudentStatus(request, response, next) {
  try {
    const { active } = request.body || {};
    if (typeof active !== "boolean") {
      return response.status(400).json({ error: "active boolean is required." });
    }
    const updated = await adminService.toggleStudentActive(
      request.user,
      request.params.userId,
      active
    );
    if (!updated) {
      return response.status(404).json({ error: "Student not found." });
    }
    return response.json({ student: updated });
  } catch (error) {
    return next(error);
  }
}

async function getSystems(_request, response, next) {
  try {
    const items = await adminService.listAllSystems();
    response.json({ items });
  } catch (error) {
    next(error);
  }
}

async function updateSystem(request, response, next) {
  try {
    const { published } = request.body || {};
    const updated = await adminService.updateSystemPublish(
      request.user,
      request.params.slug,
      published
    );
    if (!updated) {
      return response.status(404).json({ error: "System not found." });
    }
    return response.json({ system: updated });
  } catch (error) {
    return next(error);
  }
}

async function getStructures(_request, response, next) {
  try {
    const items = await adminService.listAllStructures();
    response.json({ items });
  } catch (error) {
    next(error);
  }
}

async function createStructure(request, response, next) {
  try {
    const created = await adminService.createStructure(request.user, request.body || {});
    return response.status(201).json({ structure: created });
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function updateStructure(request, response, next) {
  try {
    const updated = await adminService.updateStructure(
      request.user,
      request.params.structureId,
      request.body || {}
    );
    if (!updated) {
      return response.status(404).json({ error: "Structure not found." });
    }
    return response.json({ structure: updated });
  } catch (error) {
    return next(error);
  }
}

async function getContent(_request, response, next) {
  try {
    const [notes, flashcards, quizzes, resources] = await Promise.all([
      adminService.listAllNotes(),
      adminService.listAllFlashcards(),
      adminService.listAllQuizzes(),
      adminService.listResources(),
    ]);
    response.json({ notes, flashcards, quizzes, resources });
  } catch (error) {
    next(error);
  }
}

async function createQuizQuestion(request, response, next) {
  try {
    const created = await adminService.createQuizQuestion(request.user, request.body || {});
    return response.status(201).json({ question: created });
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function createFlashcard(request, response, next) {
  try {
    const created = await adminService.createFlashcard(request.user, request.body || {});
    return response.status(201).json({ flashcard: created });
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function uploadResource(request, response, next) {
  try {
    const created = await adminService.uploadLearningResource(
      request.user,
      request.body || {}
    );
    return response.status(201).json({ resource: created });
  } catch (error) {
    if (error.statusCode) {
      return response.status(error.statusCode).json({ error: error.message });
    }
    return next(error);
  }
}

async function getAuditLogs(_request, response, next) {
  try {
    const items = await adminService.listAuditLogs();
    response.json({ items });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getOverview,
  getStudents,
  updateStudentStatus,
  getSystems,
  updateSystem,
  getStructures,
  createStructure,
  updateStructure,
  getContent,
  createQuizQuestion,
  createFlashcard,
  uploadResource,
  getAuditLogs,
};
