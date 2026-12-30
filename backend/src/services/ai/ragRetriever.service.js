const fs = require("fs");
const path = require("path");
const anatomyService = require("../anatomy.service");
const { ANATOMY_STRUCTURES } = require("../../data/anatomyCatalog");

let skeletonManifestIds = null;

function loadSkeletonManifestIds() {
  if (skeletonManifestIds) return skeletonManifestIds;
  try {
    const manifestPath = path.resolve(
      __dirname,
      "../../../../frontend/public/models/skeleton/manifest.json"
    );
    if (fs.existsSync(manifestPath)) {
      const raw = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      const parts = Array.isArray(raw.parts) ? raw.parts : [];
      skeletonManifestIds = new Map(
        parts.map((part) => [`skel-${part.id}`, part])
      );
      return skeletonManifestIds;
    }
  } catch {
    // Manifest lookup is optional; catalog validation still applies.
  }
  skeletonManifestIds = new Map();
  return skeletonManifestIds;
}

/**
 * Validates structureId against the educational database and 3D skeleton manifest,
 * and retrieves reviewed educational context for RAG prompting.
 */
async function retrieveStructureContext(structureId) {
  if (!structureId) {
    return { valid: true, context: null };
  }

  const normalizedId = String(structureId).trim();
  const dbRecord = await anatomyService.getStructureById(normalizedId);

  if (dbRecord && dbRecord.structure) {
    return {
      valid: true,
      context: {
        source: dbRecord.source,
        structure: dbRecord.structure,
        relationships: dbRecord.relationships,
      },
    };
  }

  const manifestMap = loadSkeletonManifestIds();
  const manifestPart = manifestMap.get(normalizedId);
  if (manifestPart) {
    return {
      valid: true,
      context: {
        source: "skeleton-manifest",
        structure: {
          structureId: normalizedId,
          name: manifestPart.sourceName || manifestPart.id.replace(/-/g, " "),
          systemSlug: "skeletal",
          region: "Skeletal System",
          structureType: "bone",
          summary: `3D skeletal mesh structure (${manifestPart.fma || "FMA unmapped"}) from BodyParts3D.`,
          description:
            "This skeletal structure is present in the 3D skeleton viewer; detailed database notes are pending clinical review.",
          sources: [
            {
              title: "BodyParts3D / Foundational Model of Anatomy (FMA)",
              reference: "Mitsuhashi et al., Nucleic Acids Research 37 (2009)",
              license: "CC BY-SA 2.1 Japan",
            },
          ],
          verificationStatus: "needs_review",
        },
        relationships: { parent: null, children: [], related: [] },
      },
    };
  }

  return { valid: false, context: null };
}

function searchReviewedSnippets(queryText) {
  const q = String(queryText || "").trim().toLowerCase();
  if (!q) return [];

  const tokens = q.split(/\s+/).filter((t) => t.length > 2);
  if (tokens.length === 0) return [];

  return ANATOMY_STRUCTURES.filter((item) => {
    const hay = `${item.name} ${item.summary} ${item.clinicalRelevance}`.toLowerCase();
    return tokens.some((tok) => hay.includes(tok));
  })
    .slice(0, 3)
    .map((item) => ({
      structureId: item.structureId,
      name: item.name,
      systemSlug: item.systemSlug,
      summary: item.summary,
      clinicalRelevance: item.clinicalRelevance,
    }));
}

module.exports = {
  retrieveStructureContext,
  searchReviewedSnippets,
};
