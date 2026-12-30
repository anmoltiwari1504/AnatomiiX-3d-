import { getMuscleMetaById } from "./muscleMapping";

const CURATED_MYOLOGY = {
  deltoid: {
    origin: "Lateral third of clavicle, acromion, and spine of scapula.",
    insertion: "Deltoid tuberosity of the humerus.",
    action:
      "Abducts arm (middle fibers, 15°–90°); flexes & medially rotates (anterior); extends & laterally rotates (posterior).",
    innervation: "Axillary nerve (C5, C6).",
    bloodSupply: "Posterior circumflex humeral artery and deltoid branch of thoracoacromial artery.",
    clinicalRelevance:
      "Axillary nerve injury (surgical neck fracture or shoulder dislocation) causes deltoid atrophy and flattened shoulder contour.",
    relatedStructures: ["musc-supraspinatus", "musc-pectoralis-major", "musc-trapezius"],
    verified: true,
  },
  supraspinatus: {
    origin: "Supraspinous fossa of scapula.",
    insertion: "Superior facet of greater tubercle of humerus.",
    action: "Initiates arm abduction (0°–15°) and stabilizes humeral head in glenoid cavity.",
    innervation: "Suprascapular nerve (C5, C6).",
    bloodSupply: "Suprascapular artery.",
    clinicalRelevance:
      "Most commonly torn rotator cuff tendon; subacromial impingement presents with a painful arc (60°–120°).",
    relatedStructures: ["musc-deltoid", "musc-infraspinatus", "musc-subscapularis"],
    verified: true,
  },
  infraspinatus: {
    origin: "Infraspinous fossa of scapula.",
    insertion: "Middle facet of greater tubercle of humerus.",
    action: "Lateral (external) rotation of the arm and posterior glenohumeral stabilization.",
    innervation: "Suprascapular nerve (C5, C6).",
    bloodSupply: "Suprascapular and circumflex scapular arteries.",
    clinicalRelevance:
      "Weakness in resisted external rotation at 0° abduction suggests infraspinatus pathology.",
    relatedStructures: ["musc-supraspinatus", "musc-teres-minor"],
    verified: true,
  },
  "teres-minor": {
    origin: "Superior two-thirds of lateral border of scapula.",
    insertion: "Inferior facet of greater tubercle of humerus.",
    action: "Lateral rotation and weak adduction of the arm.",
    innervation: "Axillary nerve (C5, C6).",
    bloodSupply: "Circumflex scapular and posterior circumflex humeral arteries.",
    clinicalRelevance:
      "Forms the superior border of the quadrangular space; part of the SITS rotator cuff.",
    relatedStructures: ["musc-infraspinatus", "musc-deltoid"],
    verified: true,
  },
  subscapularis: {
    origin: "Subscapular fossa (anterior surface of scapula).",
    insertion: "Lesser tubercle of humerus.",
    action: "Medial (internal) rotation of the arm and anterior humeral head stabilization.",
    innervation: "Upper and lower subscapular nerves (C5, C6).",
    bloodSupply: "Subscapular artery.",
    clinicalRelevance:
      "Evaluated clinically via Gerber's lift-off test and belly-press test.",
    relatedStructures: ["musc-supraspinatus", "musc-pectoralis-major"],
    verified: true,
  },
  "pectoralis-major": {
    origin: "Medial half of clavicle (clavicular head); sternum and 1st–6th costal cartilages (sternocostal head).",
    insertion: "Lateral lip of intertubercular sulcus of humerus.",
    action: "Adducts and medially rotates humerus; clavicular head flexes shoulder.",
    innervation: "Lateral and medial pectoral nerves (C5–T1).",
    bloodSupply: "Pectoral branch of thoracoacromial trunk.",
    clinicalRelevance:
      "Forms the anterior axillary fold; tight pectoralis major contributes to rounded-shoulder posture.",
    relatedStructures: ["musc-deltoid", "musc-pectoralis-minor"],
    verified: true,
  },
  trapezius: {
    origin: "External occipital protuberance, ligamentum nuchae, and spinous processes C7–T12.",
    insertion: "Lateral third of clavicle, acromion, and spine of scapula.",
    action:
      "Upper fibers elevate scapula; middle fibers retract; lower fibers depress; upper + lower rotate glenoid upward.",
    innervation: "Spinal accessory nerve (CN XI) for motor; C3–C4 for proprioception.",
    bloodSupply: "Transverse cervical artery.",
    clinicalRelevance:
      "CN XI injury causes shoulder droop and lateral scapular winging.",
    relatedStructures: ["musc-deltoid", "musc-latissimus-dorsi", "musc-sternocleidomastoid"],
    verified: true,
  },
  "latissimus-dorsi": {
    origin: "Spinous processes T7–L5, thoracolumbar fascia, iliac crest, and inferior ribs 9–12.",
    insertion: "Floor of intertubercular sulcus of humerus.",
    action: "Extends, adducts, and medially rotates the humerus; climbs trunk when arms are fixed.",
    innervation: "Thoracodorsal nerve (C6, C7, C8).",
    bloodSupply: "Thoracodorsal artery.",
    clinicalRelevance:
      "Key crutch-walking muscle in lower-limb rehabilitation.",
    relatedStructures: ["musc-trapezius", "musc-teres-major"],
    verified: true,
  },
  "biceps-brachii": {
    origin: "Long head: supraglenoid tubercle; Short head: coracoid process of scapula.",
    insertion: "Radial tuberosity and bicipital aponeurosis.",
    action: "Supinates forearm, flexes elbow (especially when supinated), weak shoulder flexor.",
    innervation: "Musculocutaneous nerve (C5, C6).",
    bloodSupply: "Muscular branches of brachial artery.",
    clinicalRelevance:
      "Mediates the biceps tendon reflex (C5–C6); Speed's and Yergason's tests assess long head tendonitis.",
    relatedStructures: ["musc-brachialis", "musc-triceps-brachii"],
    verified: true,
  },
  "triceps-brachii": {
    origin: "Long head: infraglenoid tubercle; Lateral head: superior radial groove; Medial head: inferior radial groove.",
    insertion: "Olecranon of ulna.",
    action: "Primary extensor of the elbow; long head also assists shoulder extension/adduction.",
    innervation: "Radial nerve (C6, C7, C8).",
    bloodSupply: "Profunda brachii artery.",
    clinicalRelevance:
      "Mediates the triceps reflex (C7); spared in midshaft humeral radial nerve injuries.",
    relatedStructures: ["musc-biceps-brachii", "musc-anconeus"],
    verified: true,
  },
  "rectus-abdominis": {
    origin: "Pubic crest and pubic symphysis.",
    insertion: "Xiphoid process and 5th–7th costal cartilages.",
    action: "Flexes lumbar spine, compresses abdominal viscera, and posteriorly tilts pelvis.",
    innervation: "Thoracoabdominal nerves (T7–T11) and subcostal nerve (T12).",
    bloodSupply: "Superior and inferior epigastric arteries.",
    clinicalRelevance:
      "Core stabilizer in low-back rehabilitation; diastasis recti occurs along the linea alba.",
    relatedStructures: ["musc-external-oblique", "musc-internal-oblique"],
    verified: true,
  },
  diaphragm: {
    origin: "Xiphoid process, lower six costal cartilages, and L1–L3 lumbar vertebrae (crura).",
    insertion: "Central tendon of diaphragm.",
    action: "Primary muscle of inspiration; flattens on contraction to increase thoracic volume.",
    innervation: "Phrenic nerve (C3, C4, C5).",
    bloodSupply: "Superior/inferior phrenic and musculophrenic arteries.",
    clinicalRelevance:
      "C3–C5 spinal cord injury above C3 compromises spontaneous ventilation.",
    relatedStructures: ["musc-rectus-abdominis"],
    verified: true,
  },
  "gluteus-maximus": {
    origin: "Posterior gluteal line of ilium, dorsal sacrum/coccyx, and sacrotuberous ligament.",
    insertion: "Iliotibial tract (75%) and gluteal tuberosity of femur (25%).",
    action: "Powerful hip extensor (rising from sitting, stair climbing) and lateral rotator.",
    innervation: "Inferior gluteal nerve (L5, S1, S2).",
    bloodSupply: "Inferior and superior gluteal arteries.",
    clinicalRelevance:
      "Weakness produces a 'gluteus maximus lurch' (posterior trunk lean at heel strike).",
    relatedStructures: ["musc-gluteus-medius", "musc-biceps-femoris"],
    verified: true,
  },
  "gluteus-medius": {
    origin: "External surface of ilium between anterior and posterior gluteal lines.",
    insertion: "Lateral surface of greater trochanter of femur.",
    action: "Abducts hip and stabilizes pelvis during single-leg stance; anterior fibers medially rotate.",
    innervation: "Superior gluteal nerve (L4, L5, S1).",
    bloodSupply: "Superior gluteal artery.",
    clinicalRelevance:
      "Weakness causes a positive Trendelenburg sign (contralateral pelvic drop during stance).",
    relatedStructures: ["musc-gluteus-maximus", "musc-gluteus-minimus"],
    verified: true,
  },
  "rectus-femoris": {
    origin: "Anterior inferior iliac spine (AIIS) and superior acetabular rim.",
    insertion: "Base of patella and tibial tuberosity via patellar ligament.",
    action: "Extends knee and flexes hip (two-joint muscle).",
    innervation: "Femoral nerve (L2, L3, L4).",
    bloodSupply: "Lateral femoral circumflex artery.",
    clinicalRelevance:
      "Tested for tightness via Ely's test; part of the quadriceps femoris group.",
    relatedStructures: ["musc-vastus-lateralis", "musc-vastus-medialis", "musc-sartorius"],
    verified: true,
  },
  "vastus-lateralis": {
    origin: "Greater trochanter and lateral lip of linea aspera of femur.",
    insertion: "Lateral border of patella and tibial tuberosity.",
    action: "Extends the knee joint.",
    innervation: "Femoral nerve (L2, L3, L4).",
    bloodSupply: "Lateral femoral circumflex artery.",
    clinicalRelevance:
      "Largest component of quadriceps femoris; common site for intramuscular injections in the lateral thigh.",
    relatedStructures: ["musc-rectus-femoris", "musc-vastus-medialis"],
    verified: true,
  },
  "vastus-medialis": {
    origin: "Intertrochanteric line and medial lip of linea aspera.",
    insertion: "Medial border of patella and tibial tuberosity.",
    action: "Extends knee; oblique fibers (VMO) stabilize patella medially during terminal extension.",
    innervation: "Femoral nerve (L2, L3, L4).",
    bloodSupply: "Femoral and deep femoral arteries.",
    clinicalRelevance:
      "VMO atrophy/delayed activation is associated with patellofemoral pain syndrome.",
    relatedStructures: ["musc-rectus-femoris", "musc-vastus-lateralis"],
    verified: true,
  },
  "biceps-femoris": {
    origin: "Long head: ischial tuberosity; Short head: linea aspera & lateral supracondylar line.",
    insertion: "Head of fibula.",
    action: "Flexes knee, extends hip (long head), and laterally rotates flexed knee.",
    innervation: "Long head: tibial division; Short head: common fibular division of sciatic nerve (L5–S2).",
    bloodSupply: "Perforating branches of profunda femoris artery.",
    clinicalRelevance:
      "Lateral hamstring tendon forms the superolateral boundary of the popliteal fossa.",
    relatedStructures: ["musc-semitendinosus", "musc-semimembranosus"],
    verified: true,
  },
  gastrocnemius: {
    origin: "Medial and lateral femoral condyles.",
    insertion: "Posterior calcaneus via calcaneal (Achilles) tendon.",
    action: "Plantarflexes ankle when knee is extended; assists knee flexion.",
    innervation: "Tibial nerve (S1, S2).",
    bloodSupply: "Sural branches of popliteal artery.",
    clinicalRelevance:
      "Tested with knee extended to isolate gastrocnemius from soleus (Silfverskiöld test).",
    relatedStructures: ["musc-soleus", "musc-calcaneal-tendon", "musc-tibialis-anterior"],
    verified: true,
  },
  soleus: {
    origin: "Soleal line of tibia and posterior head/proximal shaft of fibula.",
    insertion: "Posterior calcaneus via calcaneal (Achilles) tendon.",
    action: "Plantarflexes ankle regardless of knee angle; key postural muscle during standing.",
    innervation: "Tibial nerve (S1, S2).",
    bloodSupply: "Posterior tibial and fibular arteries.",
    clinicalRelevance:
      "Acts as a peripheral venous pump ('second heart') during walking and standing.",
    relatedStructures: ["musc-gastrocnemius", "musc-calcaneal-tendon"],
    verified: true,
  },
  "tibialis-anterior": {
    origin: "Lateral condyle and proximal lateral shaft of tibia + interosseous membrane.",
    insertion: "Medial cuneiform and base of 1st metatarsal.",
    action: "Dorsiflexes ankle and inverts foot.",
    innervation: "Deep fibular (peroneal) nerve (L4, L5).",
    bloodSupply: "Anterior tibial artery.",
    clinicalRelevance:
      "Weakness produces foot drop and steppage gait; involved in anterior shin splints.",
    relatedStructures: ["musc-gastrocnemius", "musc-extensor-hallucis-longus"],
    verified: true,
  },
  sternocleidomastoid: {
    origin: "Manubrium of sternum (sternal head) and medial third of clavicle (clavicular head).",
    insertion: "Mastoid process of temporal bone and lateral superior nuchal line.",
    action: "Unilateral: ipsilateral lateral flexion + contralateral rotation; Bilateral: flexes lower neck.",
    innervation: "Spinal accessory nerve (CN XI); C2–C3 proprioception.",
    bloodSupply: "Occipital and superior thyroid arteries.",
    clinicalRelevance:
      "Shortening/spasm causes congenital or acquired torticollis.",
    relatedStructures: ["musc-trapezius", "musc-scalenus-anterior"],
    verified: true,
  },
};

export function getMuscleDetails(structureId) {
  const meta = getMuscleMetaById(structureId);
  if (!meta) return null;

  const curated = CURATED_MYOLOGY[meta.meshName];
  if (curated) {
    return {
      ...meta,
      ...curated,
    };
  }

  return {
    ...meta,
    origin: "Detailed origin attachment pending clinical verification.",
    insertion: "Detailed insertion attachment pending clinical verification.",
    action: `Regional muscular action in ${meta.region} (pending verification).`,
    innervation: "Peripheral nerve supply pending verification.",
    bloodSupply: "Regional arterial supply pending verification.",
    clinicalRelevance: "Clinical notes pending academic review.",
    relatedStructures: [],
    verified: false,
  };
}
