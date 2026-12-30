const mongoose = require("mongoose");
const AnatomySystem = require("../models/AnatomySystem.model");
const AnatomyStructure = require("../models/AnatomyStructure.model");
const { ANATOMY_SYSTEMS, ANATOMY_STRUCTURES } = require("../data/anatomyCatalog");

async function isDatabasePopulated() {
  if (mongoose.connection.readyState !== 1) return false;
  const count = await AnatomySystem.estimatedDocumentCount();
  return count > 0;
}

function summarizeStructure(doc) {
  return {
    structureId: doc.structureId,
    name: doc.name,
    systemSlug: doc.systemSlug,
    region: doc.region,
    structureType: doc.structureType,
    summary: doc.summary,
    assetMapping: doc.assetMapping || { has3DAsset: false },
    verificationStatus: doc.verificationStatus || "reviewed",
  };
}

async function listSystems() {
  const useDb = await isDatabasePopulated();

  if (useDb) {
    const [systems, counts] = await Promise.all([
      AnatomySystem.find({ published: true }).sort({ order: 1 }).lean(),
      AnatomyStructure.aggregate([
        { $match: { published: true } },
        { $group: { _id: "$systemSlug", count: { $sum: 1 } } },
      ]),
    ]);

    const countMap = new Map(counts.map((c) => [c._id, c.count]));
    return {
      source: "mongodb",
      items: systems.map((sys) => ({
        ...sys,
        structureCount: countMap.get(sys.slug) || 0,
      })),
    };
  }

  return {
    source: "catalog",
    items: ANATOMY_SYSTEMS.map((sys) => ({
      ...sys,
      structureCount: ANATOMY_STRUCTURES.filter((s) => s.systemSlug === sys.slug).length,
    })),
  };
}

async function getSystemBySlug(slug) {
  const normalizedSlug = String(slug || "").toLowerCase().trim();
  const useDb = await isDatabasePopulated();

  if (useDb) {
    const system = await AnatomySystem.findOne({
      slug: normalizedSlug,
      published: true,
    }).lean();
    if (!system) return null;

    const structures = await AnatomyStructure.find({
      systemSlug: normalizedSlug,
      published: true,
    })
      .sort({ name: 1 })
      .lean();

    return {
      source: "mongodb",
      system,
      structures: structures.map(summarizeStructure),
    };
  }

  const system = ANATOMY_SYSTEMS.find((s) => s.slug === normalizedSlug);
  if (!system) return null;

  const structures = ANATOMY_STRUCTURES.filter(
    (s) => s.systemSlug === normalizedSlug
  );

  return {
    source: "catalog",
    system,
    structures: structures.map(summarizeStructure),
  };
}

async function listStructures({ q = "", system = "", region = "", type = "" } = {}) {
  const useDb = await isDatabasePopulated();
  const queryText = String(q).trim().toLowerCase();
  const systemFilter = String(system).trim().toLowerCase();
  const regionFilter = String(region).trim();
  const typeFilter = String(type).trim().toLowerCase();

  if (useDb) {
    const mongoFilter = { published: true };
    if (systemFilter) mongoFilter.systemSlug = systemFilter;
    if (regionFilter) mongoFilter.region = regionFilter;
    if (typeFilter) mongoFilter.structureType = typeFilter;
    if (queryText) {
      const escaped = queryText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      mongoFilter.$or = [{ name: regex }, { summary: regex }, { description: regex }];
    }

    const [items, allRegions, allTypes] = await Promise.all([
      AnatomyStructure.find(mongoFilter).sort({ name: 1 }).lean(),
      AnatomyStructure.distinct("region", { published: true }),
      AnatomyStructure.distinct("structureType", { published: true }),
    ]);

    return {
      source: "mongodb",
      total: items.length,
      items: items.map(summarizeStructure),
      availableFilters: {
        regions: allRegions.sort(),
        types: allTypes.sort(),
      },
    };
  }

  const filtered = ANATOMY_STRUCTURES.filter((item) => {
    if (systemFilter && item.systemSlug !== systemFilter) return false;
    if (regionFilter && item.region !== regionFilter) return false;
    if (typeFilter && item.structureType !== typeFilter) return false;
    if (queryText) {
      const haystack = `${item.name} ${item.summary} ${item.description}`.toLowerCase();
      if (!haystack.includes(queryText)) return false;
    }
    return true;
  });

  const regions = Array.from(new Set(ANATOMY_STRUCTURES.map((s) => s.region))).sort();
  const types = Array.from(new Set(ANATOMY_STRUCTURES.map((s) => s.structureType))).sort();

  return {
    source: "catalog",
    total: filtered.length,
    items: filtered.map(summarizeStructure),
    availableFilters: { regions, types },
  };
}

async function getStructureById(structureId) {
  const id = String(structureId || "").trim();
  const useDb = await isDatabasePopulated();

  if (useDb) {
    const structure = await AnatomyStructure.findOne({
      structureId: id,
      published: true,
    }).lean();
    if (!structure) return null;

    const lookupIds = [
      ...(structure.parentStructureId ? [structure.parentStructureId] : []),
      ...(structure.childStructureIds || []),
      ...(structure.relatedStructureIds || []),
    ];

    const linkedDocs = lookupIds.length
      ? await AnatomyStructure.find({
          structureId: { $in: lookupIds },
          published: true,
        }).lean()
      : [];

    const byId = new Map(linkedDocs.map((d) => [d.structureId, summarizeStructure(d)]));

    return {
      source: "mongodb",
      structure,
      relationships: {
        parent: structure.parentStructureId ? byId.get(structure.parentStructureId) || null : null,
        children: (structure.childStructureIds || []).map((cid) => byId.get(cid)).filter(Boolean),
        related: (structure.relatedStructureIds || []).map((rid) => byId.get(rid)).filter(Boolean),
      },
    };
  }

  const structure = ANATOMY_STRUCTURES.find((s) => s.structureId === id);
  if (!structure) return null;

  const findSummary = (targetId) => {
    const found = ANATOMY_STRUCTURES.find((s) => s.structureId === targetId);
    return found ? summarizeStructure(found) : null;
  };

  return {
    source: "catalog",
    structure,
    relationships: {
      parent: structure.parentStructureId ? findSummary(structure.parentStructureId) : null,
      children: (structure.childStructureIds || []).map(findSummary).filter(Boolean),
      related: (structure.relatedStructureIds || []).map(findSummary).filter(Boolean),
    },
  };
}

module.exports = {
  listSystems,
  getSystemBySlug,
  listStructures,
  getStructureById,
};
