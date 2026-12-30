import manifest from "../../../public/models/skeleton/manifest.json";

function formatTitle(slug) {
  return slug
    .split("-")
    .map((word) => {
      if (/^[ctl]\d+$/i.test(word) || /^s\d+$/i.test(word)) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function inferRegion(meshName) {
  if (
    /frontal|parietal|occipital|temporal|sphenoid|ethmoid|nasal|lacrimal|zygomatic|maxilla|palatine|concha|vomer|mandible|hyoid/.test(
      meshName
    )
  ) {
    return "Cranium & Face";
  }
  if (/vertebra|atlas|axis|sacrum|intervertebral-disc/.test(meshName)) {
    return "Vertebral Column & Discs";
  }
  if (/sternum|xiphoid|rib|costal-cartilage/.test(meshName)) {
    return "Thoracic Cage";
  }
  if (
    /clavicle|scapula|humerus|radius|ulna|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate|metacarpal|finger|thumb/.test(
      meshName
    )
  ) {
    return "Upper Limb & Pectoral Girdle";
  }
  if (/hip-bone/.test(meshName)) {
    return "Pelvic Girdle";
  }
  return "Lower Limb";
}

function inferLaterality(meshName) {
  if (meshName.startsWith("right-")) return "Right";
  if (meshName.startsWith("left-")) return "Left";
  return "Midline";
}

function inferBaseKey(meshName) {
  return meshName.replace(/^(right|left)-/, "");
}

const partsList = Array.isArray(manifest?.parts) ? manifest.parts : [];

export const MESH_TO_STRUCTURE = Object.freeze(
  partsList.reduce((acc, part) => {
    const meshName = part.id;
    const structureId = `skel-${meshName}`;
    acc[meshName] = {
      structureId,
      meshName,
      fmaId: part.fma || null,
      displayName: formatTitle(meshName),
      sourceName: part.sourceName || formatTitle(meshName),
      region: inferRegion(meshName),
      laterality: inferLaterality(meshName),
      baseKey: inferBaseKey(meshName),
    };
    return acc;
  }, {})
);

export const STRUCTURE_ID_TO_META = Object.freeze(
  Object.values(MESH_TO_STRUCTURE).reduce((acc, entry) => {
    acc[entry.structureId] = entry;
    return acc;
  }, {})
);

export const ALL_STRUCTURE_META = Object.freeze(Object.values(MESH_TO_STRUCTURE));

export function getStructureMetaByMeshName(meshName) {
  if (!meshName) return null;
  return MESH_TO_STRUCTURE[meshName] || null;
}

export function getStructureMetaById(structureId) {
  if (!structureId) return null;
  return STRUCTURE_ID_TO_META[structureId] || null;
}
