const anatomyService = require("../services/anatomy.service");

async function getSystems(_request, response, next) {
  try {
    const result = await anatomyService.listSystems();
    response.json(result);
  } catch (error) {
    next(error);
  }
}

async function getSystemBySlug(request, response, next) {
  try {
    const result = await anatomyService.getSystemBySlug(request.params.slug);
    if (!result) {
      return response.status(404).json({ error: "Anatomy system not found" });
    }
    return response.json(result);
  } catch (error) {
    return next(error);
  }
}

async function getStructures(request, response, next) {
  try {
    const { q, system, region, type } = request.query;
    const result = await anatomyService.listStructures({ q, system, region, type });
    response.json(result);
  } catch (error) {
    next(error);
  }
}

async function getStructureById(request, response, next) {
  try {
    const result = await anatomyService.getStructureById(request.params.structureId);
    if (!result) {
      return response.status(404).json({ error: "Anatomy structure not found" });
    }
    return response.json(result);
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getSystems,
  getSystemBySlug,
  getStructures,
  getStructureById,
};
