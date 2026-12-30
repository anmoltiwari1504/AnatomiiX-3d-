const OPENSTAX_REF = {
  title: "OpenStax Anatomy and Physiology 2e",
  reference: "Betts et al., OpenStax (Rice University)",
  license: "CC BY 4.0",
};

const STUDY_NOTES = [
  {
    noteId: "note-upper-limb-osteology",
    title: "Upper Limb Osteology & Nerve Vulnerability Zones",
    systemSlug: "skeletal",
    topic: "Upper Limb",
    difficulty: "intermediate",
    summary:
      "High-yield summary of the clavicle, scapula, humerus, radius, and ulna with clinically tested fracture-nerve relationships.",
    keyPoints: [
      "Clavicle: most frequently fractured bone, commonly at the middle-to-lateral third junction.",
      "Humerus surgical neck fracture threatens the axillary nerve (deltoid paralysis + regimental badge sensory loss).",
      "Humerus midshaft fracture threatens the radial nerve in the radial groove (wrist drop).",
      "Colles' fracture: distal radius fracture with dorsal ('dinner fork') displacement.",
    ],
    clinicalPearl:
      "Always test distal sensory and motor function (radial, median, ulnar) before and after upper limb fracture reduction.",
    sources: [OPENSTAX_REF],
  },
  {
    noteId: "note-rotator-cuff-biomechanics",
    title: "Rotator Cuff & Scapulohumeral Rhythm",
    systemSlug: "muscular",
    topic: "Shoulder Complex",
    difficulty: "intermediate",
    summary:
      "Functional overview of the SITS muscles (Supraspinatus, Infraspinatus, Teres minor, Subscapularis) and dynamic glenohumeral stabilization.",
    keyPoints: [
      "Supraspinatus initiates the first 0°–15° of abduction; middle deltoid dominates 15°–90°.",
      "Subscapularis is the sole anterior rotator cuff muscle and performs medial rotation.",
      "Infraspinatus and teres minor perform lateral (external) rotation.",
      "After 30° of abduction, glenohumeral and scapulothoracic motion follow an approximate 2:1 ratio.",
    ],
    clinicalPearl:
      "Subacromial impingement classically presents as a painful arc between 60° and 120° of active abduction.",
    sources: [OPENSTAX_REF],
  },
  {
    noteId: "note-brachial-plexus-overview",
    title: "Brachial Plexus Organization (Roots to Branches)",
    systemSlug: "nervous",
    topic: "Upper Limb Innervation",
    difficulty: "advanced",
    summary:
      "Systematic breakdown of C5–T1 roots, trunks, divisions, cords, and terminal branches for viva and written exams.",
    keyPoints: [
      "Mnemonic: 'Real Texans Drink Cold Beer' (Roots, Trunks, Divisions, Cords, Branches).",
      "Erb-Duchenne palsy (C5–C6 upper trunk): 'waiter's tip' posture (adducted, medially rotated arm, extended/pronated forearm).",
      "Klumpke's palsy (C8–T1 lower trunk): claw hand affecting intrinsic hand muscles.",
      "Carpal tunnel syndrome compresses the median nerve, sparing the palmar cutaneous branch.",
    ],
    clinicalPearl:
      "Distinguish radial nerve lesions at the axilla (triceps + wrist affected) from midshaft humerus lesions (triceps spared).",
    sources: [OPENSTAX_REF],
  },
  {
    noteId: "note-cardiac-valves-circulation",
    title: "Heart Chambers, Valves & Coronary Supply",
    systemSlug: "cardiovascular",
    topic: "Thoracic Viscera",
    difficulty: "beginner",
    summary:
      "Foundational guide to cardiac blood flow, auscultation valve landmarks, and coronary artery perfusion.",
    keyPoints: [
      "Right heart pumps deoxygenated blood through the pulmonary valve to the lungs.",
      "Left ventricle pumps oxygenated blood through the aortic valve into systemic circulation.",
      "Coronary arteries fill predominantly during ventricular diastole.",
      "Apex beat is normally palpated at the left 5th intercostal space, midclavicular line.",
    ],
    clinicalPearl:
      "Diastolic filling time shortens at very high heart rates, which is important in cardiac rehabilitation pacing.",
    sources: [OPENSTAX_REF],
  },
  {
    noteId: "note-diaphragm-respiration",
    title: "Diaphragm Apertures & Mechanics of Breathing",
    systemSlug: "respiratory",
    topic: "Thoracic Mechanics",
    difficulty: "beginner",
    summary:
      "Essential anatomy of the thoracic diaphragm, its vertebral levels, and phrenic nerve innervation.",
    keyPoints: [
      "Innervated by the phrenic nerve (C3, C4, C5 — 'C3, 4, 5 keeps the diaphragm alive').",
      "IVC passes through the caval opening at T8.",
      "Esophagus and vagal trunks pass through the esophageal hiatus at T10.",
      "Aorta, thoracic duct, and azygos vein pass through the aortic hiatus at T12.",
    ],
    clinicalPearl:
      "Diaphragmatic irritation can refer pain to the C4 dermatome over the ipsilateral shoulder tip.",
    sources: [OPENSTAX_REF],
  },
];

const FLASHCARDS = [
  {
    cardId: "fc-atlas-c1-motion",
    systemSlug: "skeletal",
    topic: "Cervical Spine",
    difficulty: "easy",
    question: "Which primary head movement occurs at the atlanto-occipital joint (Occiput–C1)?",
    answer: "Nodding flexion and extension ('yes' movement).",
    hint: "Contrast with C1–C2 ('no' rotation).",
  },
  {
    cardId: "fc-radial-nerve-humerus",
    systemSlug: "nervous",
    topic: "Upper Limb Nerves",
    difficulty: "medium",
    question: "A midshaft humeral fracture most directly endangers which nerve, and what is the classic motor deficit?",
    answer: "Radial nerve in the radial groove — causing wrist drop (loss of wrist and MCP extension).",
    hint: "Travels posteriorly around the humeral shaft.",
  },
  {
    cardId: "fc-supraspinatus-arc",
    systemSlug: "muscular",
    topic: "Shoulder Complex",
    difficulty: "medium",
    question: "Which muscle initiates the first 15° of glenohumeral abduction and is innervated by the suprascapular nerve?",
    answer: "Supraspinatus muscle (C5–C6).",
    hint: "Sits in the supraspinous fossa.",
  },
  {
    cardId: "fc-patella-biomechanics",
    systemSlug: "skeletal",
    topic: "Lower Limb",
    difficulty: "easy",
    question: "What is the primary biomechanical function of the patella?",
    answer: "Increases the mechanical lever arm (moment arm) of the quadriceps femoris tendon by up to ~30% and protects the anterior knee.",
    hint: "Largest sesamoid bone.",
  },
  {
    cardId: "fc-common-fibular-nerve",
    systemSlug: "nervous",
    topic: "Lower Limb Nerves",
    difficulty: "hard",
    question: "Where is the common fibular (peroneal) nerve most vulnerable to external compression, and what gait deficit results?",
    answer: "Winding superficially around the neck of the fibula — resulting in foot drop (loss of dorsiflexion and eversion).",
    hint: "Lateral knee landmark.",
  },
  {
    cardId: "fc-diaphragm-levels",
    systemSlug: "respiratory",
    topic: "Thorax",
    difficulty: "medium",
    question: "At which vertebral levels do the IVC, esophagus, and aorta traverse the diaphragm?",
    answer: "IVC at T8, Esophagus at T10, Aorta at T12.",
    hint: "8, 10, 12 rule.",
  },
];

const QUIZ_QUESTIONS = [
  {
    questionId: "q-skel-1",
    category: "skeletal",
    topic: "Cervical Spine",
    difficulty: "easy",
    questionType: "mcq",
    prompt: "Which vertebra features the odontoid process (dens) that acts as a pivot for head rotation?",
    options: ["Atlas (C1)", "Axis (C2)", "Vertebra prominens (C7)", "Sacrum (S1)"],
    correctOptionIndex: 1,
    explanation:
      "The axis (C2) possesses the superiorly projecting dens, which articulates with the anterior arch of C1 (atlas) to allow axial rotation.",
  },
  {
    questionId: "q-skel-2",
    category: "skeletal",
    topic: "Upper Limb",
    difficulty: "medium",
    questionType: "mcq",
    prompt: "A fracture at the surgical neck of the humerus most directly places which nerve at risk?",
    options: ["Ulnar nerve", "Axillary nerve", "Median nerve", "Musculocutaneous nerve"],
    correctOptionIndex: 1,
    explanation:
      "The axillary nerve and posterior circumflex humeral artery wrap around the surgical neck of the humerus, supplying the deltoid and teres minor.",
  },
  {
    questionId: "q-musc-1",
    category: "muscular",
    topic: "Shoulder Complex",
    difficulty: "medium",
    questionType: "mcq",
    prompt: "Which rotator cuff muscle is primarily responsible for initiating the first 0°–15° of shoulder abduction?",
    options: ["Infraspinatus", "Subscapularis", "Supraspinatus", "Teres minor"],
    correctOptionIndex: 2,
    explanation:
      "Supraspinatus initiates glenohumeral abduction (0°–15°) before the middle deltoid takes over as the primary abductor up to 90°.",
  },
  {
    questionId: "q-musc-2",
    category: "muscular",
    topic: "Lower Limb",
    difficulty: "easy",
    questionType: "mcq",
    prompt: "Which peripheral nerve innervates all four heads of the quadriceps femoris?",
    options: ["Obturator nerve", "Sciatic nerve", "Femoral nerve", "Tibial nerve"],
    correctOptionIndex: 2,
    explanation:
      "The femoral nerve (L2–L4) supplies the anterior thigh compartment, including rectus femoris and the three vasti muscles.",
  },
  {
    questionId: "q-nerv-1",
    category: "nervous",
    topic: "Upper Limb Nerves",
    difficulty: "medium",
    questionType: "mcq",
    prompt: "Compression of which nerve within the carpal tunnel causes paresthesia of the lateral 3.5 digits?",
    options: ["Ulnar nerve", "Radial nerve", "Median nerve", "Axillary nerve"],
    correctOptionIndex: 2,
    explanation:
      "The median nerve passes beneath the flexor retinaculum inside the carpal tunnel, supplying the palmar lateral 3.5 digits and thenar muscles.",
  },
  {
    questionId: "q-resp-1",
    category: "respiratory",
    topic: "Thorax",
    difficulty: "easy",
    questionType: "short_answer",
    prompt: "Name the nerve (and its spinal root values) that provides motor innervation to the thoracic diaphragm.",
    acceptedKeywords: ["phrenic", "c3", "c4", "c5"],
    modelAnswer: "Phrenic nerve (spinal roots C3, C4, C5).",
    explanation:
      "The phrenic nerve arises from C3–C5 ('C3, 4, 5 keeps the diaphragm alive') and provides sole motor supply to the diaphragm.",
  },
  {
    questionId: "q-skel-3",
    category: "skeletal",
    topic: "Lower Limb",
    difficulty: "hard",
    questionType: "short_answer",
    prompt: "Which bony landmark on the posterolateral knee is the common compression site causing foot drop?",
    acceptedKeywords: ["fibula", "neck"],
    modelAnswer: "Neck of the fibula (where the common fibular/peroneal nerve winds superficially).",
    explanation:
      "The common fibular nerve wraps directly around the neck of the fibula, making it susceptible to compression and resulting in foot drop.",
  },
];

module.exports = {
  STUDY_NOTES,
  FLASHCARDS,
  QUIZ_QUESTIONS,
};
