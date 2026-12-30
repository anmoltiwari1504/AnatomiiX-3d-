import { getStructureMetaById } from "./structureMapping";

/**
 * Curated osteology reference entries keyed by base anatomical key (laterality-stripped)
 * or exact meshName. Entries marked verified: true contain reviewed foundational anatomy.
 * Unlisted structures fall back to an explicitly marked "Needs verification" record.
 */
const CURATED_OSTEOLOGY = {
  "frontal-bone": {
    location: "Anterior superior cranium (forehead and superior orbital roofs).",
    description:
      "Unpaired flat bone forming the forehead, the anterior cranial fossa floor, and the roof of the orbits.",
    function:
      "Protects the frontal lobes of the brain, forms the upper orbital rim, and houses the frontal paranasal sinuses.",
    landmarks: [
      "Glabella",
      "Supraorbital margin & notch/foramen",
      "Superciliary arches",
      "Frontaleminence (tuberosity)",
      "Zygomatic process of frontal bone",
    ],
    articulations: [
      "Parietal bones (coronal suture)",
      "Sphenoid bone",
      "Ethmoid bone",
      "Nasal, lacrimal, zygomatic bones, and maxillae",
    ],
    clinicalRelevance:
      "Supraorbital notch is a key palpation landmark for the supraorbital nerve (V1); frontal bone fractures may involve the frontal sinus.",
    relatedStructures: ["skel-right-parietal-bone", "skel-left-parietal-bone", "skel-sphenoid-bone"],
    verified: true,
  },
  mandible: {
    location: "Inferior facial skeleton (lower jaw).",
    description:
      "The largest, strongest, and only mobile bone of the skull, consisting of a U-shaped body and paired vertical rami.",
    function:
      "Supports the lower dentition, provides attachment for muscles of mastication, and enables chewing and speech via the TMJ.",
    landmarks: [
      "Mandibular condyle & coronoid process",
      "Mandibular notch & angle",
      "Mental foramen & mental protuberance",
      "Mandibular foramen & lingula",
    ],
    articulations: ["Right and left temporal bones (temporomandibular joints)"],
    clinicalRelevance:
      "TMJ dysfunction commonly involves altered condylar translation; the mandibular foramen is the landmark for inferior alveolar nerve blocks.",
    relatedStructures: ["skel-right-temporal-bone", "skel-left-temporal-bone", "skel-hyoid-bone"],
    verified: true,
  },
  "atlas-c1": {
    location: "First cervical vertebra (craniovertebral junction).",
    description:
      "Ring-shaped atypical cervical vertebra lacking a vertebral body and spinous process, composed of anterior/posterior arches and lateral masses.",
    function:
      "Supports the cranium and permits nodding ('yes') flexion-extension at the atlanto-occipital joint.",
    landmarks: [
      "Anterior & posterior arches",
      "Lateral masses with superior/inferior articular facets",
      "Transverse processes with transverse foramina",
      "Fovea dentis for the odontoid process",
    ],
    articulations: ["Occipital condyles (atlanto-occipital joint)", "Axis C2 (atlanto-axial joint)"],
    clinicalRelevance:
      "Jefferson burst fracture occurs with axial loading; transverse ligament integrity is critical to prevent C1-C2 spinal cord compression.",
    relatedStructures: ["skel-occipital-bone", "skel-axis-c2"],
    verified: true,
  },
  "axis-c2": {
    location: "Second cervical vertebra (superior cervical spine).",
    description:
      "Atypical cervical vertebra characterized by the superiorly projecting dens (odontoid process).",
    function:
      "Acts as a vertical pivot for rotation of the atlas and head ('no' movement) at the median atlanto-axial joint.",
    landmarks: [
      "Dens (odontoid process)",
      "Bifid spinous process",
      "Superior articular facets",
      "Transverse foramina",
    ],
    articulations: ["Atlas C1 (atlanto-axial joints)", "C3 vertebra (zygapophyseal & intervertebral joints)"],
    clinicalRelevance:
      "Hangman's fracture (pars interarticularis) and odontoid fractures require careful cervical immobilization during assessment.",
    relatedStructures: ["skel-atlas-c1", "skel-third-cervical-vertebra-c3"],
    verified: true,
  },
  sacrum: {
    location: "Posterior pelvic girdle between the two hip bones.",
    description:
      "Large, triangular bone formed by the fusion of five sacral vertebrae (S1–S5).",
    function:
      "Transmits upper body weight through the sacroiliac joints to the pelvic girdle and protects sacral nerve roots.",
    landmarks: [
      "Sacral promontory",
      "Anterior & posterior sacral foramina",
      "Median sacral crest",
      "Auricular surface & sacral hiatus",
    ],
    articulations: [
      "L5 vertebra (lumbosacral joint)",
      "Right and left hip bones (sacroiliac joints)",
      "Coccyx (sacrococcygeal joint)",
    ],
    clinicalRelevance:
      "Sacroiliac joint dysfunction is a frequent contributor to low back and gluteal pain in physiotherapy practice.",
    relatedStructures: ["skel-fifth-lumbar-vertebra-l5", "skel-right-hip-bone", "skel-left-hip-bone"],
    verified: true,
  },
  "manubrium-of-sternum": {
    location: "Superior anterior thoracic wall.",
    description:
      "Broad, quadrangular superior segment of the sternum lying opposite T3–T4 vertebrae.",
    function:
      "Anchors the clavicles and first costal cartilages while protecting superior mediastinal vessels.",
    landmarks: [
      "Jugular (suprasternal) notch",
      "Clavicular notches",
      "Sternal angle (angle of Louis) at T4–T5",
    ],
    articulations: [
      "Right & left clavicles (sternoclavicular joints)",
      "First costal cartilages & superior 2nd costal cartilages",
      "Body of sternum (manubriosternal symphysis)",
    ],
    clinicalRelevance:
      "The sternal angle is a primary surface landmark for counting the 2nd rib and locating the tracheal bifurcation.",
    relatedStructures: ["skel-body-of-sternum", "skel-right-clavicle", "skel-left-clavicle"],
    verified: true,
  },
  clavicle: {
    location: "Anterior superior thorax, spanning from sternum to acromion.",
    description:
      "S-shaped long bone serving as the only bony strut connecting the upper limb to the axial skeleton.",
    function:
      "Transmits forces from the upper limb to the axial skeleton and holds the glenohumeral joint laterally for full range of motion.",
    landmarks: [
      "Sternal end & acromial end",
      "Conoid tubercle",
      "Trapezoid line",
      "Subclavian groove",
    ],
    articulations: [
      "Manubrium of sternum (sternoclavicular joint)",
      "Acromion of scapula (acromioclavicular joint)",
    ],
    clinicalRelevance:
      "Most commonly fractured bone in the body, typically at the junction of the middle and lateral thirds; AC joint separation is common in contact sports.",
    relatedStructures: ["skel-manubrium-of-sternum", "skel-right-scapula", "skel-left-scapula"],
    verified: true,
  },
  scapula: {
    location: "Posterolateral thoracic wall (ribs 2–7).",
    description:
      "Flat, triangular bone suspended in musculature, providing a mobile base for upper limb movement.",
    function:
      "Connects the humerus to the clavicle and enables scapulohumeral rhythm during shoulder elevation.",
    landmarks: [
      "Spine of scapula & acromion",
      "Coracoid process",
      "Glenoid cavity",
      "Supraspinous, infraspinous, and subscapular fossae",
      "Medial, lateral, and superior borders",
    ],
    articulations: [
      "Head of humerus (glenohumeral joint)",
      "Clavicle (acromioclavicular joint)",
    ],
    clinicalRelevance:
      "Scapular dyskinesis and winging (long thoracic nerve palsy) directly impair overhead shoulder biomechanics.",
    relatedStructures: ["skel-right-clavicle", "skel-right-humerus", "skel-left-clavicle", "skel-left-humerus"],
    verified: true,
  },
  humerus: {
    location: "Arm (brachium), extending from shoulder to elbow.",
    description:
      "Longest and largest bone of the upper limb, featuring a hemispherical proximal head and wide distal condyles.",
    function:
      "Forms the lever arm for shoulder and elbow movements and serves as attachment for rotator cuff and arm musculature.",
    landmarks: [
      "Head, anatomical neck, surgical neck",
      "Greater and lesser tubercles & intertubercular sulcus",
      "Deltoid tuberosity & radial groove",
      "Medial & lateral epicondyles, trochlea, capitulum, olecranon fossa",
    ],
    articulations: [
      "Glenoid cavity of scapula (glenohumeral joint)",
      "Ulna & radius (humeroulnar and humeroradial joints)",
    ],
    clinicalRelevance:
      "Fractures of the surgical neck risk axillary nerve injury; midshaft fractures risk radial nerve palsy; supracondylar fractures threaten the brachial artery.",
    relatedStructures: ["skel-right-scapula", "skel-right-ulna", "skel-right-radius"],
    verified: true,
  },
  radius: {
    location: "Lateral forearm (thumb side in anatomical position).",
    description:
      "Shorter of the two forearm bones, with a cylindrical proximal head and broad distal articular surface.",
    function:
      "Pivots around the ulna during pronation and supination and bears the majority of axial load at the wrist.",
    landmarks: [
      "Radial head & neck",
      "Radial tuberosity (biceps brachii insertion)",
      "Styloid process of radius & Lister's dorsal tubercle",
    ],
    articulations: [
      "Capitulum of humerus (humeroradial joint)",
      "Ulna (proximal & distal radioulnar joints)",
      "Scaphoid & lunate (radiocarpal joint)",
    ],
    clinicalRelevance:
      "Colles' fracture (distal radius with dorsal displacement) is classic after a fall on an outstretched hand (FOOSH).",
    relatedStructures: ["skel-right-ulna", "skel-right-humerus", "skel-right-scaphoid"],
    verified: true,
  },
  ulna: {
    location: "Medial forearm (little finger side in anatomical position).",
    description:
      "Stabilizing bone of the forearm with a prominent proximal hook-like olecranon and tapering distal head.",
    function:
      "Forms the primary hinge of the elbow joint with the humerus and serves as the fixed axis for forearm pronation/supination.",
    landmarks: [
      "Olecranon & coronoid process",
      "Trochlear notch & radial notch",
      "Ulnar tuberosity & styloid process",
    ],
    articulations: [
      "Trochlea of humerus (humeroulnar joint)",
      "Radius (proximal & distal radioulnar joints)",
    ],
    clinicalRelevance:
      "The olecranon is an accessible bony landmark for elbow assessment; nightstick fractures occur from direct trauma to the subcutaneous ulnar shaft.",
    relatedStructures: ["skel-right-radius", "skel-right-humerus"],
    verified: true,
  },
  "hip-bone": {
    location: "Lateral and anterior pelvic girdle.",
    description:
      "Large irregular bone formed by the fusion of three elements—ilium, ischium, and pubis—at the acetabulum.",
    function:
      "Transfers weight from the axial skeleton to the lower limbs, forms the hip socket, and protects pelvic viscera.",
    landmarks: [
      "Iliac crest, ASIS, PSIS, AIIS",
      "Acetabulum",
      "Ischial tuberosity & ischial spine",
      "Pubic symphysis surface & obturator foramen",
    ],
    articulations: [
      "Sacrum (sacroiliac joint)",
      "Contralateral hip bone (pubic symphysis)",
      "Head of femur (acetabulofemoral/hip joint)",
    ],
    clinicalRelevance:
      "ASIS and PSIS are fundamental physiotherapy landmarks for assessing pelvic tilt and leg-length discrepancy.",
    relatedStructures: ["skel-sacrum", "skel-right-femur", "skel-left-femur"],
    verified: true,
  },
  femur: {
    location: "Thigh, extending from hip to knee.",
    description:
      "Longest, strongest, and heaviest bone in the human body, angled medially from hip to knee to center the feet beneath the body.",
    function:
      "Supports body weight during standing and locomotion and provides leverage for hip and knee musculature.",
    landmarks: [
      "Femoral head & neck",
      "Greater & lesser trochanters",
      "Linea aspera & gluteal tuberosity",
      "Medial & lateral condyles, epicondyles, intercondylar fossa",
    ],
    articulations: [
      "Acetabulum of hip bone (hip joint)",
      "Tibia & patella (tibiofemoral & patellofemoral joints)",
    ],
    clinicalRelevance:
      "Femoral neck fractures in older adults threaten the retinacular blood supply to the femoral head (avascular necrosis risk).",
    relatedStructures: ["skel-right-hip-bone", "skel-right-patella", "skel-right-tibia"],
    verified: true,
  },
  patella: {
    location: "Anterior aspect of the knee joint.",
    description:
      "Largest sesamoid bone in the human body, embedded within the quadriceps femoris tendon.",
    function:
      "Increases the mechanical lever arm of the quadriceps muscle by up to 30% and protects the anterior knee joint.",
    landmarks: ["Base (superior)", "Apex (inferior)", "Medial and lateral articular facets"],
    articulations: ["Patellar surface of femur (patellofemoral joint)"],
    clinicalRelevance:
      "Patellofemoral pain syndrome and lateral patellar tracking are among the most common outpatient physiotherapy presentations.",
    relatedStructures: ["skel-right-femur", "skel-right-tibia"],
    verified: true,
  },
  tibia: {
    location: "Anteromedial leg (shinbone).",
    description:
      "Second longest bone in the body and the primary weight-bearing bone of the lower leg.",
    function:
      "Transmits weight from the femur to the talus at the ankle and provides attachment for leg muscles and the patellar ligament.",
    landmarks: [
      "Medial & lateral tibial plateaus",
      "Intercondylar eminence",
      "Tibial tuberosity",
      "Anterior border & medial malleolus",
    ],
    articulations: [
      "Femur (tibiofemoral joint)",
      "Fibula (proximal & distal tibiofibular joints)",
      "Talus (talocrural/ankle joint)",
    ],
    clinicalRelevance:
      "The tibial tuberosity is the site of Osgood-Schlatter traction apophysitis in adolescents; medial tibial stress syndrome ('shin splints') affects the distal posteromedial border.",
    relatedStructures: ["skel-right-femur", "skel-right-fibula", "skel-right-talus"],
    verified: true,
  },
  fibula: {
    location: "Posterolateral leg.",
    description:
      "Slender lateral leg bone that does not bear significant weight directly through the knee joint.",
    function:
      "Provides lateral stability to the ankle mortise and serves as a key attachment site for lateral and posterior leg muscles.",
    landmarks: ["Head & neck of fibula", "Interosseous border", "Lateral malleolus"],
    articulations: [
      "Tibia (proximal & distal tibiofibular joints)",
      "Talus (talocrural ankle mortise)",
    ],
    clinicalRelevance:
      "The common fibular (peroneal) nerve winds superficially around the fibular neck, making it vulnerable to compression and foot drop.",
    relatedStructures: ["skel-right-tibia", "skel-right-talus"],
    verified: true,
  },
  talus: {
    location: "Superior tarsus (ankle mortise).",
    description:
      "Second largest tarsal bone, uniquely devoid of muscular attachments, sitting between the tibia/fibula and calcaneus.",
    function:
      "Transmits entire body weight from the leg to the foot and enables dorsiflexion and plantarflexion at the talocrural joint.",
    landmarks: ["Trochlea of talus", "Neck & head of talus", "Posterior process"],
    articulations: [
      "Tibia & fibula (talocrural joint)",
      "Calcaneus (subtalar joint)",
      "Navicular (talonavicular joint)",
    ],
    clinicalRelevance:
      "Talar neck fractures carry a high risk of avascular necrosis due to retrograde blood supply.",
    relatedStructures: ["skel-right-tibia", "skel-right-fibula", "skel-right-calcaneus"],
    verified: true,
  },
  calcaneus: {
    location: "Inferior posterior tarsus (heel bone).",
    description:
      "Largest and strongest tarsal bone, forming the prominence of the heel.",
    function:
      "Transmits weight to the ground during heel strike and provides a lever arm for the Achilles tendon during plantarflexion.",
    landmarks: [
      "Calcaneal tuberosity",
      "Sustentaculum tali",
      "Fibular trochlea",
      "Posterior, middle, and anterior talar facets",
    ],
    articulations: [
      "Talus (subtalar joint)",
      "Cuboid (calcaneocuboid joint)",
    ],
    clinicalRelevance:
      "Sustentaculum tali supports the talus and flexor hallucis longus tendon; calcaneal fractures often result from high-energy axial falls.",
    relatedStructures: ["skel-right-talus", "skel-right-cuboid"],
    verified: true,
  },
};

export function getStructureDetails(structureId) {
  const meta = getStructureMetaById(structureId);
  if (!meta) return null;

  const curated = CURATED_OSTEOLOGY[meta.meshName] || CURATED_OSTEOLOGY[meta.baseKey];

  if (curated) {
    return {
      ...meta,
      ...curated,
    };
  }

  return {
    ...meta,
    location: `${meta.region} (${meta.laterality}).`,
    description: `Anatomical structure "${meta.sourceName}" mapped from BodyParts3D${
      meta.fmaId ? ` (${meta.fmaId})` : ""
    }. Detailed osteological text for this structure is queued for clinical review.`,
    function: "Contributes to structural integrity and regional biomechanics of the skeleton.",
    landmarks: ["Detailed landmark list pending clinical verification"],
    articulations: ["Adjacent regional skeletal elements (pending verification)"],
    clinicalRelevance: "Clinical notes pending academic review.",
    relatedStructures: [],
    verified: false,
  };
}
