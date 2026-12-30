export const BODY_SYSTEMS = [
  {
    id: "skeletal",
    name: "Skeletal System",
    focus: "206 bones, bony landmarks, articulations, and axial/appendicular mechanics.",
    tag: "Phase 2 Core",
  },
  {
    id: "muscular",
    name: "Muscular System",
    focus: "Origin, insertion, primary actions, innervation, and functional muscle groups.",
    tag: "Biomechanics",
  },
  {
    id: "nervous",
    name: "Nervous System",
    focus: "Root values, peripheral pathways, plexuses, motor control, and dermatomes.",
    tag: "Neuroanatomy",
  },
  {
    id: "cardiovascular",
    name: "Cardiovascular System",
    focus: "Cardiac chambers, major arterial trunks, venous return, and tissue perfusion.",
    tag: "Visceral",
  },
  {
    id: "respiratory",
    name: "Respiratory System",
    focus: "Airway anatomy, bronchial tree, pleural mechanics, and diaphragmatic motion.",
    tag: "Thoracic",
  },
  {
    id: "digestive",
    name: "Digestive System",
    focus: "GI tract regions, peritoneal relationships, and hepatobiliary blood supply.",
    tag: "Abdominal",
  },
  {
    id: "urinary",
    name: "Urinary System",
    focus: "Renal anatomy, ureteric course, bladder relations, and pelvic floor support.",
    tag: "Retroperitoneal",
  },
  {
    id: "reproductive",
    name: "Reproductive System",
    focus: "Pelvic viscera, neurovascular supply, and regional anatomical landmarks.",
    tag: "Pelvic",
  },
  {
    id: "endocrine",
    name: "Endocrine System",
    focus: "Pituitary, thyroid, adrenal, and pancreatic anatomical relationships.",
    tag: "Regulatory",
  },
  {
    id: "lymphatic",
    name: "Lymphatic System",
    focus: "Lymphoid organs, thoracic duct drainage, and regional nodal pathways.",
    tag: "Immune",
  },
];

export const AI_TUTOR_MODES = [
  {
    title: "Beginner-Friendly",
    description: "Clear foundational explanations that connect spatial landmarks to core concepts.",
  },
  {
    title: "Detailed Medical",
    description: "University-grade anatomical relationships, blood supply, and innervation.",
  },
  {
    title: "Physiotherapy Focus",
    description: "Joint kinematics, muscle lever arms, palpation landmarks, and clinical relevance.",
  },
  {
    title: "Exam Preparation",
    description: "High-yield revision notes, viva prompts, and targeted practice questions.",
  },
];

export const LEARNING_FEATURES = [
  {
    title: "Interactive 3D Inspection",
    description:
      "Orbit, zoom, isolate, and inspect individual anatomical structures with structured reference panels.",
    badge: "3D Workspace",
  },
  {
    title: "Physiotherapy Biomechanics Lab",
    description:
      "Study flexion, extension, abduction, rotation, planes of motion, and agonist-antagonist mechanics.",
    badge: "BPT & Rehab",
  },
  {
    title: "Quizzes & Spaced Flashcards",
    description:
      "Timed MCQs, short-answer practice, flip flashcards, and topic-wise revision tracking.",
    badge: "Exam Prep",
  },
  {
    title: "Student Progress Tracking",
    description:
      "Monitor recently viewed structures, saved bookmarks, quiz accuracy, and study streaks.",
    badge: "Personalization",
  },
];

export const STUDENT_BENEFITS = [
  {
    cohort: "BPT & Physiotherapy",
    points: [
      "Origin, insertion, and joint-plane mechanics in one view",
      "Palpable bony landmarks and clinical case scenarios",
      "Range of motion and muscle action breakdowns",
    ],
  },
  {
    cohort: "Medical & MBBS",
    points: [
      "Structured osteology, neurovascular supply, and relations",
      "Viva-ready summaries and exam-focused AI explanations",
      "Parent-child anatomical hierarchy across 10 systems",
    ],
  },
  {
    cohort: "Nursing & Allied Health",
    points: [
      "Clear regional orientation and surface-to-deep context",
      "Beginner-friendly mode for rapid concept reinforcement",
      "Bookmarkable structures and quick-revision flashcards",
    ],
  },
];

export const CURRICULUM_MODULES = [
  { phase: "Phase 1", name: "Design System & Application Shell", status: "Active" },
  { phase: "Phase 2", name: "Interactive 3D Skeleton Viewer", status: "Upcoming" },
  { phase: "Phase 3", name: "10 Body Systems & Anatomy Database", status: "Upcoming" },
  { phase: "Phase 4", name: "Physiotherapy & Biomechanics Lab", status: "Upcoming" },
  { phase: "Phase 5", name: "Context-Aware Gemini AI Tutor", status: "Upcoming" },
  { phase: "Phase 6–7", name: "Study Library, Quizzes & Student Dashboard", status: "Upcoming" },
];
