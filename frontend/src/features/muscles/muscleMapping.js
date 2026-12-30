import manifest from "../../../public/models/muscles/manifest.json";

const CUSTOM_STRUCTURE_IDS = {
  diaphragm: "resp-diaphragm",
};

function formatTitle(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function inferRegion(meshName) {
  if (
    /frontalis|occipitalis|epicranial|temporoparietalis|oculi|supercilii|procerus|nasalis|nasi|labii|zygomaticus|anguli|risorius|oris|buccinator|mentalis|masseter|temporalis|pterygoid|platysma|sternocleidomastoid|digastric|stylohyoid|mylohyoid|geniohyoid|sternohyoid|omohyoid|sternothyroid|thyrohyoid|scalenus|longus|rectus-capitis|splenius|obliquus-capitis/.test(
      meshName
    )
  ) {
    return "Head & Neck";
  }
  if (
    /trapezius|latissimus|levator-scapulae|rhomboid|serratus|iliocostalis|longissimus|spinalis|semispinalis|multifidus|rotatores|interspinales|intertransversarii|levatores-costarum|pectoralis|subclavius|intercostals|transversus-thoracis|diaphragm|abdominis|linea-alba|oblique|quadratus-lumborum|pyramidalis/.test(
      meshName
    )
  ) {
    return "Thorax & Trunk";
  }
  if (/pubococcygeus|puborectalis|iliococcygeus|coccygeus|anal-sphincter/.test(meshName)) {
    return "Pelvic Floor";
  }
  if (
    /deltoid|supraspinatus|infraspinatus|teres|subscapularis|biceps-brachii|brachialis|coracobrachialis|triceps-brachii|anconeus|brachioradialis|pronator|flexor-carpi|palmaris|flexor-digitorum-superficialis|flexor-digitorum-profundus|flexor-pollicis|supinator|extensor-carpi|extensor-digitorum$|extensor-digiti|abductor-pollicis|extensor-pollicis|extensor-indicis|opponens-pollicis|adductor-pollicis|hand/.test(
      meshName
    )
  ) {
    return "Upper Limb";
  }
  return "Lower Limb";
}

const structuresList = Array.isArray(manifest?.structures) ? manifest.structures : [];

export const MUSCLE_MESH_TO_STRUCTURE = Object.freeze(
  structuresList.reduce((acc, item) => {
    const meshName = item.id;
    const structureId = CUSTOM_STRUCTURE_IDS[meshName] || `musc-${meshName}`;
    acc[meshName] = {
      structureId,
      meshName,
      fmaId: item.fma || null,
      displayName: formatTitle(meshName),
      sourceName: item.sourceName || formatTitle(meshName),
      region: inferRegion(meshName),
      systemSlug: CUSTOM_STRUCTURE_IDS[meshName] ? "respiratory" : "muscular",
    };
    return acc;
  }, {})
);

export const MUSCLE_ID_TO_META = Object.freeze(
  Object.values(MUSCLE_MESH_TO_STRUCTURE).reduce((acc, entry) => {
    acc[entry.structureId] = entry;
    return acc;
  }, {})
);

export const ALL_MUSCLE_META = Object.freeze(Object.values(MUSCLE_MESH_TO_STRUCTURE));

export function getMuscleMetaByMeshName(meshName) {
  if (!meshName) return null;
  return MUSCLE_MESH_TO_STRUCTURE[meshName] || null;
}

export function getMuscleMetaById(structureId) {
  if (!structureId) return null;
  return MUSCLE_ID_TO_META[structureId] || null;
}
