const OPENSTAX_SOURCE = {
  title: "OpenStax Anatomy and Physiology 2e",
  reference: "Betts et al., OpenStax (Rice University)",
  license: "CC BY 4.0",
};

const BODYPARTS3D_SOURCE = {
  title: "BodyParts3D / Foundational Model of Anatomy (FMA)",
  reference: "Mitsuhashi et al., Nucleic Acids Research 37 (2009)",
  license: "CC BY-SA 2.1 Japan",
};

const ANATOMY_SYSTEMS = [
  {
    slug: "skeletal",
    name: "Skeletal System",
    order: 1,
    description:
      "Axial and appendicular bones, cartilages, and joints providing structural framework, organ protection, mineral storage, and mechanical lever arms.",
    clinicalFocus: "Osteology, fracture mechanics, palpable bony landmarks, and arthrokinematics.",
    regions: ["Head & Neck", "Thorax", "Spine & Pelvis", "Upper Limb", "Lower Limb"],
    assetConfig: {
      has3DModel: true,
      modelPath: "/models/skeleton/skeleton.glb",
      viewerRoute: "/viewer",
      attribution: "BodyParts3D, © DBCLS (CC BY-SA 2.1 Japan), adapted by OrganUI",
    },
  },
  {
    slug: "muscular",
    name: "Muscular System",
    order: 2,
    description:
      "Skeletal muscles organized by functional compartments, generating force across joints via origin-to-insertion attachments.",
    clinicalFocus: "Muscle testing (MMT), agonist-antagonist balance, and myofascial trigger zones.",
    regions: ["Head & Neck", "Thorax & Trunk", "Upper Limb", "Lower Limb"],
    assetConfig: {
      has3DModel: true,
      modelPath: "/models/muscles/muscles.glb",
      viewerRoute: "/muscles",
      attribution: "BodyParts3D, © DBCLS (CC BY-SA 2.1 Japan), adapted by OrganUI",
    },
  },
  {
    slug: "nervous",
    name: "Nervous System",
    order: 3,
    description:
      "Central and peripheral neural pathways coordinating sensation, motor control, reflexes, and autonomic regulation.",
    clinicalFocus: "Myotomes, dermatomes, peripheral nerve entrapment, and upper vs. lower motor neuron signs.",
    regions: ["Head & Neck", "Spine & Pelvis", "Upper Limb", "Lower Limb"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "cardiovascular",
    name: "Cardiovascular System",
    order: 4,
    description:
      "The heart and systemic/pulmonary vascular networks delivering oxygen, nutrients, and immune cells to tissues.",
    clinicalFocus: "Cardiac chambers, coronary perfusion, peripheral pulses, and exercise hemodynamics.",
    regions: ["Thorax", "Upper Limb", "Lower Limb", "Abdomen"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "respiratory",
    name: "Respiratory System",
    order: 5,
    description:
      "Upper and lower airways, lungs, and pleura facilitating alveolar gas exchange and acid-base balance.",
    clinicalFocus: "Bronchopulmonary segments, chest physiotherapy, and diaphragmatic mechanics.",
    regions: ["Head & Neck", "Thorax"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "digestive",
    name: "Digestive System",
    order: 6,
    description:
      "Alimentary canal and accessory digestive organs responsible for ingestion, enzymatic breakdown, absorption, and elimination.",
    clinicalFocus: "Peritoneal relations, abdominal quadrant landmarks, and referred visceral pain.",
    regions: ["Head & Neck", "Abdomen", "Pelvis"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "urinary",
    name: "Urinary System",
    order: 7,
    description:
      "Kidneys, ureters, urinary bladder, and urethra maintaining fluid-electrolyte homeostasis and metabolic waste excretion.",
    clinicalFocus: "Retroperitoneal renal anatomy, ureteric constrictions, and pelvic floor continence.",
    regions: ["Abdomen", "Pelvis"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "reproductive",
    name: "Reproductive System",
    order: 8,
    description:
      "Pelvic reproductive organs, supporting ligaments, and neurovascular structures across male and female anatomy.",
    clinicalFocus: "Pelvic floor physiotherapy, peritoneal pouches, and pudendal innervation.",
    regions: ["Pelvis"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "endocrine",
    name: "Endocrine System",
    order: 9,
    description:
      "Ductless glands secreting hormones directly into the bloodstream to regulate metabolism, growth, and stress responses.",
    clinicalFocus: "Pituitary-hypothalamic axis, thyroid surgical relations, and adrenal vascularity.",
    regions: ["Head & Neck", "Abdomen"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
  {
    slug: "lymphatic",
    name: "Lymphatic System",
    order: 10,
    description:
      "Lymphatic vessels, lymph nodes, spleen, and thymus returning interstitial fluid and mounting adaptive immune responses.",
    clinicalFocus: "Lymphedema drainage pathways, thoracic duct anatomy, and palpable nodal groups.",
    regions: ["Head & Neck", "Thorax", "Abdomen", "Upper Limb", "Lower Limb"],
    assetConfig: { has3DModel: false, modelPath: null, viewerRoute: null, attribution: null },
  },
];

const ANATOMY_STRUCTURES = [
  // SKELETAL SYSTEM
  {
    structureId: "skel-right-femur",
    name: "Right Femur",
    systemSlug: "skeletal",
    region: "Lower Limb",
    structureType: "bone",
    summary: "Longest and strongest bone of the human body, forming the thigh skeleton.",
    description:
      "The femur extends from the acetabulum of the hip bone to the tibial plateaus, angled medially to bring the knee and foot beneath the body's center of gravity.",
    clinicalRelevance:
      "Femoral neck fractures risk avascular necrosis of the femoral head due to disruption of retinacular vessels.",
    boneDetails: {
      location: "Thigh (femoral region), between hip and knee.",
      landmarks: [
        "Femoral head & fovea capitis",
        "Femoral neck",
        "Greater & lesser trochanters",
        "Linea aspera",
        "Medial & lateral condyles",
      ],
      articulations: [
        "Acetabulum of right hip bone (hip joint)",
        "Right tibia & patella (knee joint)",
      ],
      function: "Weight-bearing locomotion and muscular leverage for hip and knee motion.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-hip-bone", "skel-right-tibia", "musc-quadriceps-femoris", "nerv-sciatic-nerve"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "right-femur",
      fmaId: "FMA16585",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "skel-right-hip-bone",
    name: "Right Hip Bone (Os Coxae)",
    systemSlug: "skeletal",
    region: "Spine & Pelvis",
    structureType: "bone",
    summary: "Irregular pelvic bone formed by fusion of ilium, ischium, and pubis.",
    description:
      "Forms the lateral and anterior walls of the pelvic girdle and houses the acetabular socket for the femoral head.",
    clinicalRelevance:
      "ASIS and PSIS are primary physiotherapy landmarks for assessing pelvic obliquity and sacroiliac alignment.",
    boneDetails: {
      location: "Lateral pelvic girdle.",
      landmarks: ["Iliac crest", "ASIS & PSIS", "Acetabulum", "Ischial tuberosity", "Pubic tubercle"],
      articulations: ["Sacrum (sacroiliac joint)", "Left hip bone (pubic symphysis)", "Right femur (hip joint)"],
      function: "Weight transfer between axial skeleton and lower limb; protection of pelvic viscera.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-sacrum", "skel-right-femur"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "right-hip-bone",
      fmaId: "FMA16586",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "skel-right-tibia",
    name: "Right Tibia",
    systemSlug: "skeletal",
    region: "Lower Limb",
    structureType: "bone",
    summary: "Primary weight-bearing bone of the lower leg (shinbone).",
    description:
      "Situated anteromedially in the leg, expanding proximally into medial and lateral plateaus and distally into the medial malleolus.",
    clinicalRelevance:
      "Tibial tuberosity is the site of Osgood-Schlatter traction apophysitis; the subcutaneous anteromedial shaft is prone to stress fractures.",
    boneDetails: {
      location: "Anteromedial leg.",
      landmarks: ["Medial & lateral plateaus", "Tibial tuberosity", "Anterior crest", "Medial malleolus"],
      articulations: ["Right femur", "Right fibula", "Right talus"],
      function: "Transmits body weight from knee to ankle.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-femur", "skel-right-scapula"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "right-tibia",
      fmaId: "FMA24476",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "skel-right-scapula",
    name: "Right Scapula",
    systemSlug: "skeletal",
    region: "Upper Limb",
    structureType: "bone",
    summary: "Flat triangular bone of the pectoral girdle providing a mobile base for the shoulder.",
    description:
      "Lies over the posterolateral thoracic wall (ribs 2–7), featuring the glenoid cavity, spine, acromion, and coracoid process.",
    clinicalRelevance:
      "Scapular winging from long thoracic nerve injury or scapular dyskinesis impairs overhead shoulder elevation.",
    boneDetails: {
      location: "Posterolateral thorax.",
      landmarks: ["Spine of scapula", "Acromion", "Coracoid process", "Glenoid cavity"],
      articulations: ["Right humerus (glenohumeral joint)", "Right clavicle (acromioclavicular joint)"],
      function: "Facilitates scapulohumeral rhythm and shoulder mobility.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-humerus", "musc-deltoid", "musc-supraspinatus"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "right-scapula",
      fmaId: "FMA23269",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "skel-right-humerus",
    name: "Right Humerus",
    systemSlug: "skeletal",
    region: "Upper Limb",
    structureType: "bone",
    summary: "Long bone of the arm connecting the glenohumeral joint to the elbow.",
    description:
      "Features a rounded proximal head, greater/lesser tubercles, deltoid tuberosity, radial groove, and distal trochlea/capitulum.",
    clinicalRelevance:
      "Surgical neck fractures endanger the axillary nerve; midshaft fractures endanger the radial nerve.",
    boneDetails: {
      location: "Upper arm (brachium).",
      landmarks: ["Head & surgical neck", "Greater & lesser tubercles", "Deltoid tuberosity", "Medial & lateral epicondyles"],
      articulations: ["Right scapula", "Right radius & ulna"],
      function: "Forms the primary bony lever for shoulder and elbow motion.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-scapula", "musc-biceps-brachii", "musc-deltoid", "nerv-radial-nerve"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "right-humerus",
      fmaId: "FMA23143",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "skel-sacrum",
    name: "Sacrum",
    systemSlug: "skeletal",
    region: "Spine & Pelvis",
    structureType: "bone",
    summary: "Triangular bone formed by the fusion of five sacral vertebrae (S1–S5).",
    description:
      "Forms the posterior wall of the pelvic cavity and articulates laterally with both hip bones at the sacroiliac joints.",
    clinicalRelevance:
      "Sacroiliac joint dysfunction is a common cause of mechanical low back and posterior pelvic pain.",
    boneDetails: {
      location: "Posterior pelvis, inferior to L5.",
      landmarks: ["Sacral promontory", "Sacral foramina", "Median sacral crest", "Sacral hiatus"],
      articulations: ["L5 vertebra", "Right & left hip bones", "Coccyx"],
      function: "Transfers axial loads into the pelvic ring and protects sacral nerve roots.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-hip-bone", "nerv-sciatic-nerve"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/skeleton/skeleton.glb",
      meshName: "sacrum",
      fmaId: "FMA16202",
    },
    sources: [OPENSTAX_SOURCE, BODYPARTS3D_SOURCE],
    verificationStatus: "reviewed",
  },

  // MUSCULAR SYSTEM
  {
    structureId: "musc-deltoid",
    name: "Deltoid Muscle",
    systemSlug: "muscular",
    region: "Upper Limb",
    structureType: "muscle",
    summary: "Multipennate triangular muscle forming the rounded contour of the shoulder.",
    description:
      "Divided into anterior (clavicular), middle (acromial), and posterior (spinal) fibers that collectively abduct, flex, and extend the arm.",
    clinicalRelevance:
      "Axillary nerve injury following shoulder dislocation or surgical neck fracture leads to deltoid atrophy and loss of abduction beyond 15°.",
    muscleDetails: {
      origin: "Lateral third of clavicle, acromion, and spine of scapula.",
      insertion: "Deltoid tuberosity of humerus.",
      action: "Abduction of arm (middle fibers); flexion/medial rotation (anterior); extension/lateral rotation (posterior).",
      innervation: "Axillary nerve (C5, C6).",
      bloodSupply: "Posterior circumflex humeral artery and thoracoacromial artery (deltoid branch).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-scapula", "skel-right-humerus", "musc-supraspinatus"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/muscles/muscles.glb",
      meshName: "deltoid",
      fmaId: "FMA32521",
    },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "musc-supraspinatus",
    name: "Supraspinatus Muscle",
    systemSlug: "muscular",
    region: "Upper Limb",
    structureType: "muscle",
    summary: "Superior rotator cuff muscle initiating glenohumeral abduction.",
    description:
      "Occupies the supraspinous fossa of the scapula and passes beneath the acromion to insert on the greater tubercle of the humerus.",
    clinicalRelevance:
      "Most frequently injured rotator cuff tendon in subacromial impingement syndrome ('painful arc' between 60° and 120°).",
    muscleDetails: {
      origin: "Supraspinous fossa of scapula.",
      insertion: "Superior facet of greater tubercle of humerus.",
      action: "Initiates arm abduction (first 15°) and stabilizes humeral head in glenoid cavity.",
      innervation: "Suprascapular nerve (C5, C6).",
      bloodSupply: "Suprascapular artery.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-scapula", "skel-right-humerus", "musc-deltoid"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/muscles/muscles.glb",
      meshName: "supraspinatus",
      fmaId: "FMA32545",
    },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "musc-biceps-brachii",
    name: "Biceps Brachii",
    systemSlug: "muscular",
    region: "Upper Limb",
    structureType: "muscle",
    summary: "Two-headed anterior arm muscle acting as a powerful forearm supinator and elbow flexor.",
    description:
      "Consists of a long head (supraglenoid tubercle) and short head (coracoid process) uniting to insert on the radial tuberosity and bicipital aponeurosis.",
    clinicalRelevance:
      "Tests the C5–C6 myotome and biceps tendon reflex; long head tendonitis presents as anterior shoulder pain in the bicipital groove.",
    muscleDetails: {
      origin: "Long head: supraglenoid tubercle of scapula; Short head: apex of coracoid process.",
      insertion: "Radial tuberosity and deep fascia of forearm via bicipital aponeurosis.",
      action: "Supinates forearm; flexes elbow when supinated; weak shoulder flexor.",
      innervation: "Musculocutaneous nerve (C5, C6).",
      bloodSupply: "Muscular branches of brachial artery.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-humerus", "skel-right-scapula"],
    assetMapping: {
      has3DAsset: true,
      modelPath: "/models/muscles/muscles.glb",
      meshName: "biceps-brachii",
      fmaId: "FMA37670",
    },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "musc-quadriceps-femoris",
    name: "Quadriceps Femoris",
    systemSlug: "muscular",
    region: "Lower Limb",
    structureType: "muscle",
    summary: "Four-headed anterior thigh muscle group serving as the primary knee extensor.",
    description:
      "Comprises rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius converging into the quadriceps tendon and patellar ligament.",
    clinicalRelevance:
      "Vastus medialis obliquus (VMO) strengthening and patellar tracking assessment are central to knee rehabilitation.",
    muscleDetails: {
      origin: "Rectus femoris: AIIS; Vasti: proximal/anterior/posterior femoral shaft.",
      insertion: "Base of patella and tibial tuberosity via patellar ligament.",
      action: "Extends knee joint; rectus femoris also flexes hip joint.",
      innervation: "Femoral nerve (L2, L3, L4).",
      bloodSupply: "Lateral femoral circumflex and femoral arteries.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-right-femur", "skel-right-tibia"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA22428" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // NERVOUS SYSTEM
  {
    structureId: "nerv-brachial-plexus",
    name: "Brachial Plexus",
    systemSlug: "nervous",
    region: "Head & Neck",
    structureType: "nerve",
    summary: "Somatic nerve network (C5–T1) supplying motor and sensory innervation to the upper limb.",
    description:
      "Organized sequentially into roots, trunks, divisions, cords, and terminal branches passing through the interscalene triangle and axilla.",
    clinicalRelevance:
      "Upper trunk lesions (C5–C6) cause Erb-Duchenne palsy ('waiter's tip'); lower trunk lesions (C8–T1) cause Klumpke's palsy.",
    nerveDetails: {
      rootValues: "C5, C6, C7, C8, T1 (anterior rami).",
      pathway: "Interscalene triangle → posterior triangle of neck → cervicoaxillary canal → axilla.",
      branches: ["Musculocutaneous nerve", "Axillary nerve", "Median nerve", "Radial nerve", "Ulnar nerve"],
      motorFunction: "Innervates muscles of the pectoral girdle and entire upper limb.",
      sensoryDistribution: "Cutaneous sensation of the upper limb (except superior shoulder C4 and medial arm T2).",
    },
    parentStructureId: null,
    childStructureIds: ["nerv-median-nerve", "nerv-radial-nerve"],
    relatedStructureIds: ["skel-right-scapula", "musc-deltoid"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA5906" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "nerv-median-nerve",
    name: "Median Nerve",
    systemSlug: "nervous",
    region: "Upper Limb",
    structureType: "nerve",
    summary: "Terminal branch of the brachial plexus supplying most anterior forearm flexors and thenar muscles.",
    description:
      "Formed by lateral and medial cords; descends medially with the brachial artery, traverses the cubital fossa, and enters the hand via the carpal tunnel.",
    clinicalRelevance:
      "Compression in the carpal tunnel produces paresthesia in the lateral 3.5 digits and thenar muscle wasting.",
    nerveDetails: {
      rootValues: "C5–T1 (predominantly C6–T1).",
      pathway: "Medial arm → cubital fossa → between FDS and FDP → carpal tunnel → hand.",
      branches: ["Anterior interosseous nerve", "Palmar cutaneous branch", "Recurrent thenar branch", "Palmar digital branches"],
      motorFunction: "Forearm pronation, wrist/finger flexion (except FCU & medial FDP), and thenar opposition.",
      sensoryDistribution: "Palmar aspect of thumb, index, middle, and lateral half of ring finger.",
    },
    parentStructureId: "nerv-brachial-plexus",
    childStructureIds: [],
    relatedStructureIds: ["nerv-radial-nerve", "musc-biceps-brachii"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA14385" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "nerv-radial-nerve",
    name: "Radial Nerve",
    systemSlug: "nervous",
    region: "Upper Limb",
    structureType: "nerve",
    summary: "Largest terminal branch of the posterior cord supplying posterior arm and forearm extensors.",
    description:
      "Winds around the radial groove of the humerus before dividing into superficial sensory and deep posterior interosseous branches.",
    clinicalRelevance:
      "Midshaft humeral fractures or Saturday night palsy cause wrist drop due to paralysis of wrist and finger extensors.",
    nerveDetails: {
      rootValues: "C5, C6, C7, C8, T1.",
      pathway: "Posterior cord → radial groove of humerus → lateral epicondyle → supinator.",
      branches: ["Muscular branches to triceps", "Superficial radial nerve", "Posterior interosseous nerve"],
      motorFunction: "Extension of elbow, wrist, and metacarpophalangeal joints; supination.",
      sensoryDistribution: "Posterior arm/forearm and dorsolateral hand.",
    },
    parentStructureId: "nerv-brachial-plexus",
    childStructureIds: [],
    relatedStructureIds: ["skel-right-humerus", "nerv-median-nerve"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA37063" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "nerv-sciatic-nerve",
    name: "Sciatic Nerve",
    systemSlug: "nervous",
    region: "Lower Limb",
    structureType: "nerve",
    summary: "Largest nerve in the human body, supplying the posterior thigh and all compartments below the knee.",
    description:
      "Originates from the lumbosacral plexus (L4–S3), exits the pelvis through the greater sciatic foramen inferior to piriformis, and divides into tibial and common fibular nerves.",
    clinicalRelevance:
      "Irritation by lumbar disc herniation or piriformis syndrome produces radiating sciatica; tested clinically with the Straight Leg Raise (SLR).",
    nerveDetails: {
      rootValues: "L4, L5, S1, S2, S3.",
      pathway: "Greater sciatic foramen (inferior to piriformis) → posterior thigh → popliteal fossa bifurcation.",
      branches: ["Tibial nerve", "Common fibular (peroneal) nerve", "Articular branches to hip"],
      motorFunction: "Knee flexion (hamstrings) and all movements of leg and foot via terminal branches.",
      sensoryDistribution: "Lateral/posterior leg and entire foot (except medial saphenous strip).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["skel-sacrum", "skel-right-femur", "musc-quadriceps-femoris"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA19034" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // CARDIOVASCULAR SYSTEM
  {
    structureId: "card-heart",
    name: "Human Heart",
    systemSlug: "cardiovascular",
    region: "Thorax",
    structureType: "organ",
    summary: "Four-chambered muscular pump in the middle mediastinum driving pulmonary and systemic circulation.",
    description:
      "Enclosed within the pericardial sac, containing right/left atria and ventricles separated by valves ensuring unidirectional blood flow.",
    clinicalRelevance:
      "Understanding cardiac output, heart rate reserve, and coronary perfusion is essential for cardiopulmonary physiotherapy.",
    organDetails: {
      location: "Middle mediastinum, posterior to sternum (left-shifted apex at 5th intercostal space).",
      parts: ["Right atrium & ventricle", "Left atrium & ventricle", "Tricuspid, pulmonary, mitral, and aortic valves", "Coronary vessels"],
      functions: ["Pumps deoxygenated blood to lungs (pulmonary circuit)", "Pumps oxygenated blood to body (systemic circuit)"],
      bloodSupply: "Right and left coronary arteries arising from the ascending aorta.",
    },
    parentStructureId: null,
    childStructureIds: ["card-aorta"],
    relatedStructureIds: ["card-aorta", "resp-lungs"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7088" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "card-aorta",
    name: "Aorta",
    systemSlug: "cardiovascular",
    region: "Thorax",
    structureType: "vessel",
    summary: "Largest elastic artery in the body, distributing oxygenated blood from the left ventricle.",
    description:
      "Consists of the ascending aorta, aortic arch, descending thoracic aorta, and abdominal aorta terminating at L4.",
    clinicalRelevance:
      "Aortic arch gives rise to brachiocephalic, left common carotid, and left subclavian arteries supplying head and upper limbs.",
    organDetails: {
      location: "Mediastinum and posterior abdominal wall (anterior to vertebral column).",
      parts: ["Ascending aorta", "Aortic arch", "Thoracic descending aorta", "Abdominal aorta"],
      functions: ["Conducts oxygenated blood under high pressure to systemic arterial branches"],
      bloodSupply: "Vasa vasorum of the tunica adventitia.",
    },
    parentStructureId: "card-heart",
    childStructureIds: [],
    relatedStructureIds: ["card-heart"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA3734" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // RESPIRATORY SYSTEM
  {
    structureId: "resp-lungs",
    name: "Lungs (Right & Left)",
    systemSlug: "respiratory",
    region: "Thorax",
    structureType: "organ",
    summary: "Paired spongy thoracic organs responsible for external respiration and gas exchange.",
    description:
      "The right lung has three lobes (superior, middle, inferior) separated by horizontal and oblique fissures; the left lung has two lobes and the cardiac notch.",
    clinicalRelevance:
      "Bronchopulmonary segment orientation guides postural drainage and airway clearance techniques in respiratory physiotherapy.",
    organDetails: {
      location: "Pleural cavities on either side of the mediastinum.",
      parts: ["Apex & base", "Right: 3 lobes / 10 segments", "Left: 2 lobes / 8–10 segments", "Hilum & bronchial tree"],
      functions: ["Alveolar-capillary O2/CO2 exchange", "Acid-base regulation"],
      bloodSupply: "Pulmonary arteries/veins (gas exchange) and bronchial arteries (parenchymal nutrition).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["resp-diaphragm", "card-heart"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7195" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "resp-diaphragm",
    name: "Thoracic Diaphragm",
    systemSlug: "respiratory",
    region: "Thorax",
    structureType: "muscle",
    summary: "Dome-shaped musculotendinous partition separating thoracic and abdominal cavities; primary muscle of inspiration.",
    description:
      "Peripheral muscular fibers converge into a central tendon, pierced by the IVC (T8), esophagus (T10), and aorta (T12).",
    clinicalRelevance:
      "Phrenic nerve (C3–C5) injury causes hemidiaphragmatic paralysis; diaphragmatic breathing training reduces work of breathing in COPD.",
    muscleDetails: {
      origin: "Xiphoid process, lower six costal cartilages, and L1–L3 vertebral bodies (crura).",
      insertion: "Central tendon of diaphragm.",
      action: "Flattens on contraction, increasing vertical thoracic volume for inspiration.",
      innervation: "Phrenic nerve (C3, C4, C5 — 'C3, 4, 5 keeps the diaphragm alive').",
      bloodSupply: "Superior/inferior phrenic and musculophrenic arteries.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["resp-lungs"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA13295" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // DIGESTIVE SYSTEM
  {
    structureId: "dig-stomach",
    name: "Stomach",
    systemSlug: "digestive",
    region: "Abdomen",
    structureType: "organ",
    summary: "J-shaped muscular dilatation of the GI tract performing mechanical churning and acid-enzymatic digestion.",
    description:
      "Located in the left upper quadrant (epigastric/umbilical regions), divided into cardia, fundus, body, and pylorus.",
    clinicalRelevance:
      "Gastric ulceration and gastroesophageal reflux can refer pain to the epigastrium or posterior thoracic region.",
    organDetails: {
      location: "Left upper abdominal quadrant, inferior to left hemidiaphragm.",
      parts: ["Cardia", "Fundus", "Body", "Pyloric antrum & canal"],
      functions: ["Temporary food reservoir", "Secretes HCl, pepsinogen, and intrinsic factor", "Forms chyme"],
      bloodSupply: "Branches of the celiac trunk (left/right gastric, gastroepiploic, and short gastric arteries).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["dig-liver"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7148" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "dig-liver",
    name: "Liver",
    systemSlug: "digestive",
    region: "Abdomen",
    structureType: "organ",
    summary: "Largest internal organ and metabolic gland, producing bile and processing portal venous blood.",
    description:
      "Occupies the right upper quadrant beneath the diaphragm, divided anatomically into right, left, caudate, and quadrate lobes.",
    clinicalRelevance:
      "Hepatic enlargement may be palpated below the right costal margin during inspiration.",
    organDetails: {
      location: "Right hypochondriac and epigastric regions.",
      parts: ["Right & left lobes", "Porta hepatis", "Hepatic lobules", "Biliary tree"],
      functions: ["Bile synthesis", "Carbohydrate/lipid/protein metabolism", "Detoxification", "Plasma protein synthesis"],
      bloodSupply: "Dual supply: hepatic portal vein (~75%) and proper hepatic artery (~25%).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["dig-stomach"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7197" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // URINARY SYSTEM
  {
    structureId: "urin-kidney",
    name: "Kidney (Ren)",
    systemSlug: "urinary",
    region: "Abdomen",
    structureType: "organ",
    summary: "Paired retroperitoneal bean-shaped organs filtering blood plasma to produce urine.",
    description:
      "Each kidney contains an outer cortex, inner medulla with renal pyramids, and renal pelvis draining into the ureter.",
    clinicalRelevance:
      "Costovertebral angle (12th rib and erector spinae) tenderness is a classic clinical sign of renal inflammation.",
    organDetails: {
      location: "Retroperitoneal, T12–L3 (right kidney slightly lower due to liver).",
      parts: ["Renal cortex", "Renal medulla & pyramids", "Minor & major calyces", "Renal pelvis"],
      functions: ["Glomerular filtration", "Fluid, electrolyte, and acid-base balance", "Erythropoietin & renin secretion"],
      bloodSupply: "Renal arteries arising directly from abdominal aorta.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["urin-bladder", "endo-adrenal-gland"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7203" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "urin-bladder",
    name: "Urinary Bladder",
    systemSlug: "urinary",
    region: "Pelvis",
    structureType: "organ",
    summary: "Hollow distensible muscular reservoir storing urine prior to micturition.",
    description:
      "Lies subperitoneally posterior to the pubic symphysis; its wall consists of the detrusor smooth muscle and internal trigone.",
    clinicalRelevance:
      "Pelvic floor muscle training and detrusor coordination are key areas in pelvic health physiotherapy.",
    organDetails: {
      location: "Anterior pelvic cavity, posterior to pubic symphysis.",
      parts: ["Apex", "Body", "Fundus", "Trigone & neck"],
      functions: ["Low-pressure urine storage", "Coordinated micturition via detrusor contraction"],
      bloodSupply: "Superior and inferior vesical arteries (from internal iliac artery).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["urin-kidney", "skel-right-hip-bone"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA15900" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // REPRODUCTIVE SYSTEM
  {
    structureId: "repr-pelvic-floor",
    name: "Pelvic Diaphragm (Levator Ani & Coccygeus)",
    systemSlug: "reproductive",
    region: "Pelvis",
    structureType: "muscle",
    summary: "Funnel-shaped muscular sling supporting pelvic viscera and assisting continence.",
    description:
      "Formed by puborectalis, pubococcygeus, iliococcygeus, and coccygeus spanning between the pubis, ischial spines, and sacrum/coccyx.",
    clinicalRelevance:
      "Core target in obstetrics, urogynecology, and pelvic floor rehabilitation for stress incontinence and prolapse.",
    muscleDetails: {
      origin: "Posterior body of pubis, tendinous arch of obturator fascia, and ischial spine.",
      insertion: "Perineal body, anococcygeal ligament, and coccyx/lower sacrum.",
      action: "Supports pelvic viscera, resists intra-abdominal pressure, and maintains urinary/fecal continence.",
      innervation: "Nerve to levator ani (S3–S4) and pudendal nerve branches.",
      bloodSupply: "Internal pudendal and inferior gluteal arteries.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["urin-bladder", "skel-sacrum", "skel-right-hip-bone"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA19087" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // ENDOCRINE SYSTEM
  {
    structureId: "endo-thyroid-gland",
    name: "Thyroid Gland",
    systemSlug: "endocrine",
    region: "Head & Neck",
    structureType: "gland",
    summary: "Butterfly-shaped endocrine gland in the anterior neck regulating basal metabolic rate.",
    description:
      "Consists of right and left lobes joined by an isthmus anterior to the 2nd–4th tracheal rings, closely related to the recurrent laryngeal nerves.",
    clinicalRelevance:
      "Important anterior neck palpation landmark; parathyroid glands lie on its posterior surface.",
    organDetails: {
      location: "Anterior neck (C5–T1), wrapping anterolaterally around trachea.",
      parts: ["Right & left lobes", "Isthmus", "Pyramidal lobe (variable)"],
      functions: ["Secretes T3, T4 (metabolic regulation)", "Secretes calcitonin (calcium homeostasis)"],
      bloodSupply: "Superior thyroid artery (external carotid) and inferior thyroid artery (thyrocervical trunk).",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["endo-adrenal-gland"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA9603" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "endo-adrenal-gland",
    name: "Adrenal (Suprarenal) Gland",
    systemSlug: "endocrine",
    region: "Abdomen",
    structureType: "gland",
    summary: "Paired retroperitoneal endocrine glands sitting atop the kidneys, mediating stress and electrolyte balance.",
    description:
      "Composed of an outer mesoderm-derived cortex (aldosterone, cortisol, androgens) and an inner neural-crest medulla (epinephrine, norepinephrine).",
    clinicalRelevance:
      "Cortisol dysregulation affects bone density, muscle catabolism, and connective tissue healing in rehabilitation.",
    organDetails: {
      location: "Superomedial poles of the kidneys within renal fascia.",
      parts: ["Adrenal cortex (zona glomerulosa, fasciculata, reticularis)", "Adrenal medulla"],
      functions: ["Mineralocorticoid, glucocorticoid, and catecholamine secretion"],
      bloodSupply: "Superior, middle, and inferior suprarenal arteries.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["urin-kidney", "endo-thyroid-gland"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA9604" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },

  // LYMPHATIC SYSTEM
  {
    structureId: "lymp-spleen",
    name: "Spleen",
    systemSlug: "lymphatic",
    region: "Abdomen",
    structureType: "lymphoid",
    summary: "Largest secondary lymphoid organ, filtering blood-borne pathogens and senescent erythrocytes.",
    description:
      "Located intraperitoneally in the left upper quadrant beneath ribs 9–11, containing white pulp (immune) and red pulp (blood filtration).",
    clinicalRelevance:
      "Left lower rib fractures (ribs 9–11) carry a high risk of splenic laceration and referred left shoulder pain (Kehr's sign).",
    organDetails: {
      location: "Left hypochondriac region, deep to ribs 9–11.",
      parts: ["Diaphragmatic & visceral surfaces", "Hilum", "White pulp & red pulp"],
      functions: ["Immune surveillance of blood", "Clearance of aged RBCs", "Platelet reservoir"],
      bloodSupply: "Splenic artery (largest branch of celiac trunk) and splenic vein.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["lymp-thoracic-duct", "dig-stomach"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA7196" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
  {
    structureId: "lymp-thoracic-duct",
    name: "Thoracic Duct",
    systemSlug: "lymphatic",
    region: "Thorax",
    structureType: "lymphoid",
    summary: "Primary lymphatic trunk draining lymph from the lower body and left upper body into the venous angle.",
    description:
      "Originates at the cisterna chyli (L1–L2), ascends through the aortic hiatus in the posterior mediastinum, and empties into the left venous angle.",
    clinicalRelevance:
      "Key anatomical reference for manual lymphatic drainage (MLD) and lymphedema management.",
    organDetails: {
      location: "Posterior mediastinum between thoracic aorta and azygos vein.",
      parts: ["Cisterna chyli", "Thoracic course", "Cervical arch"],
      functions: ["Returns ~75% of body lymph and dietary chyle to systemic venous circulation"],
      bloodSupply: "Small mediastinal arterial twigs.",
    },
    parentStructureId: null,
    childStructureIds: [],
    relatedStructureIds: ["lymp-spleen"],
    assetMapping: { has3DAsset: false, modelPath: null, meshName: null, fmaId: "FMA5031" },
    sources: [OPENSTAX_SOURCE],
    verificationStatus: "reviewed",
  },
];

module.exports = {
  ANATOMY_SYSTEMS,
  ANATOMY_STRUCTURES,
};
