export const MOVEMENT_CATEGORIES = [
  {
    id: "flexion",
    name: "Flexion",
    plane: "Sagittal Plane",
    axis: "Mediolateral (Coronal) Axis",
    definition:
      "Decreasing the angle between two articulating bones, typically moving a limb anteriorly (except at the knee, where flexion moves the leg posteriorly).",
    example: "Elbow flexion (biceps brachii) or hip flexion (iliopsoas, rectus femoris).",
    romExample: "Elbow: 0°–145° | Knee: 0°–135°",
  },
  {
    id: "extension",
    name: "Extension",
    plane: "Sagittal Plane",
    axis: "Mediolateral (Coronal) Axis",
    definition:
      "Increasing the angle between two articulating bones, returning a flexed segment toward or past anatomical position (hyperextension).",
    example: "Knee extension (quadriceps femoris) or shoulder extension (latissimus dorsi).",
    romExample: "Hip extension: 0°–30° | Shoulder extension: 0°–60°",
  },
  {
    id: "abduction",
    name: "Abduction",
    plane: "Coronal (Frontal) Plane",
    axis: "Anteroposterior (Sagittal) Axis",
    definition:
      "Moving a limb or segment laterally away from the midline of the body (or away from the axial line of the hand/foot).",
    example: "Shoulder abduction (supraspinatus 0°–15°, middle deltoid 15°–90°).",
    romExample: "Shoulder: 0°–180° | Hip: 0°–45°",
  },
  {
    id: "adduction",
    name: "Adduction",
    plane: "Coronal (Frontal) Plane",
    axis: "Anteroposterior (Sagittal) Axis",
    definition:
      "Moving a limb or segment medially toward or across the midline of the body.",
    example: "Hip adduction (adductor longus, brevis, magnus) or shoulder adduction (pectoralis major).",
    romExample: "Hip adduction: 0°–30°",
  },
  {
    id: "rotation",
    name: "Rotation",
    plane: "Transverse (Horizontal) Plane",
    axis: "Longitudinal (Vertical) Axis",
    definition:
      "Pivoting of a bone around its own longitudinal axis: medial (internal) rotation turns the anterior surface medially; lateral (external) rotation turns it laterally.",
    example: "Atlanto-axial C1–C2 cervical rotation or glenohumeral external rotation (infraspinatus).",
    romExample: "Shoulder IR/ER: 70° / 90° | Hip IR/ER: 35° / 45°",
  },
  {
    id: "circumduction",
    name: "Circumduction",
    plane: "Multi-planar (Sagittal + Coronal)",
    axis: "Biaxial / Polyaxial",
    definition:
      "Sequential combination of flexion, abduction, extension, and adduction so the distal end traces a cone while the proximal joint remains relatively fixed.",
    example: "Glenohumeral joint arm circles or metacarpophalangeal joint motion.",
    romExample: "360° conical path at ball-and-socket joints",
  },
  {
    id: "pronation",
    name: "Pronation",
    plane: "Transverse Plane (Forearm)",
    axis: "Longitudinal Axis (Radial Head to Ulnar Head)",
    definition:
      "Medial rotation of the radius over the ulna so the palm faces posteriorly (or inferiorly when the elbow is flexed).",
    example: "Pronator teres and pronator quadratus crossing the radius over the ulna.",
    romExample: "Forearm pronation: 0°–80°/90°",
  },
  {
    id: "supination",
    name: "Supination",
    plane: "Transverse Plane (Forearm)",
    axis: "Longitudinal Axis (Radial Head to Ulnar Head)",
    definition:
      "Lateral rotation of the radius so the radius and ulna lie parallel and the palm faces anteriorly (anatomical position).",
    example: "Biceps brachii (powerful supinator when elbow is flexed) and supinator muscle.",
    romExample: "Forearm supination: 0°–85°/90°",
  },
];

export const JOINT_MODULES = [
  {
    id: "shoulder-abduction",
    jointName: "Glenohumeral (Shoulder) Joint",
    movementCategory: "abduction",
    movementLabel: "Shoulder Abduction",
    plane: "Coronal (Frontal)",
    axis: "Anteroposterior",
    articulation: "Head of humerus articulating with the glenoid cavity of the scapula (ball-and-socket synovial joint).",
    normalRom: "0° to 180° (with 2:1 glenohumeral-to-scapulothoracic rhythm after 30°)",
    minAngleDeg: 5,
    maxAngleDeg: 150,
    planeColor: "#38bdf8",
    axisVector: [0, 0, 1],
    originPoint: [-0.22, 0.35, 0],
    insertionOffset: [0, -0.48, 0],
    agonist: "Supraspinatus (0°–15°), Middle Deltoid (15°–90°), Upper/Lower Trapezius & Serratus Anterior (>90° upward scapular rotation)",
    antagonist: "Latissimus dorsi, Pectoralis major (sternal head), Teres major",
    stabilizers: "Rotator cuff (subscapularis, infraspinatus, teres minor) providing inferior humeral head glide",
    linkedStructures: ["skel-right-scapula", "skel-right-humerus", "musc-deltoid", "musc-supraspinatus"],
  },
  {
    id: "elbow-flexion",
    jointName: "Humeroulnar (Elbow) Joint",
    movementCategory: "flexion",
    movementLabel: "Elbow Flexion / Extension",
    plane: "Sagittal",
    axis: "Mediolateral",
    articulation: "Trochlea of humerus with trochlear notch of ulna (hinge synovial joint), plus capitulum with radial head.",
    normalRom: "0° (full extension) to ~145° (flexion)",
    minAngleDeg: 0,
    maxAngleDeg: 140,
    planeColor: "#818cf8",
    axisVector: [1, 0, 0],
    originPoint: [0, 0.55, 0.14],
    insertionOffset: [0, -0.34, 0.08],
    agonist: "Brachialis (pure flexor), Biceps brachii (especially when supinated), Brachioradialis (neutral forearm)",
    antagonist: "Triceps brachii, Anconeus",
    stabilizers: "Ulnar (medial) and radial (lateral) collateral ligaments",
    linkedStructures: ["skel-right-humerus", "musc-biceps-brachii"],
  },
  {
    id: "knee-extension",
    jointName: "Tibiofemoral (Knee) Joint",
    movementCategory: "extension",
    movementLabel: "Knee Flexion / Extension",
    plane: "Sagittal",
    axis: "Mediolateral",
    articulation: "Medial and lateral femoral condyles articulating with tibial plateaus and menisci (modified hinge joint).",
    normalRom: "0° (extension) to ~135° (flexion)",
    minAngleDeg: 0,
    maxAngleDeg: 130,
    planeColor: "#34d399",
    axisVector: [1, 0, 0],
    originPoint: [0, 0.6, 0.16],
    insertionOffset: [0, -0.28, 0.1],
    agonist: "Quadriceps femoris (rectus femoris, vastus lateralis, medialis, intermedius) for extension",
    antagonist: "Hamstrings (biceps femoris, semitendinosus, semimembranosus) and gastrocnemius",
    stabilizers: "ACL, PCL, MCL, LCL, and medial/lateral menisci",
    linkedStructures: ["skel-right-femur", "skel-right-tibia", "musc-quadriceps-femoris"],
  },
  {
    id: "hip-flexion",
    jointName: "Acetabulofemoral (Hip) Joint",
    movementCategory: "flexion",
    movementLabel: "Hip Flexion",
    plane: "Sagittal",
    axis: "Mediolateral",
    articulation: "Deep ball-and-socket joint between femoral head and lunate surface of the acetabulum.",
    normalRom: "0° to 120° (with knee flexed); 0° to 90° (with knee extended due to hamstring tension)",
    minAngleDeg: 0,
    maxAngleDeg: 120,
    planeColor: "#fbbf24",
    axisVector: [1, 0, 0],
    originPoint: [0, 0.48, 0.18],
    insertionOffset: [0, -0.36, 0.06],
    agonist: "Iliopsoas (primary), Rectus femoris, Sartorius, Tensor fasciae latae",
    antagonist: "Gluteus maximus, Hamstrings",
    stabilizers: "Iliofemoral (Y-ligament of Bigelow), pubofemoral, and ischiofemoral ligaments; acetabular labrum",
    linkedStructures: ["skel-right-hip-bone", "skel-right-femur", "musc-quadriceps-femoris"],
  },
];

export const ANATOMICAL_PLANES = [
  {
    name: "Sagittal Plane",
    divides: "Left and right portions (midsagittal divides into equal halves).",
    axis: "Mediolateral (side-to-side) axis",
    movements: "Flexion, extension, dorsiflexion, plantarflexion.",
  },
  {
    name: "Coronal (Frontal) Plane",
    divides: "Anterior (front) and posterior (back) portions.",
    axis: "Anteroposterior (front-to-back) axis",
    movements: "Abduction, adduction, lateral flexion, inversion/eversion.",
  },
  {
    name: "Transverse (Horizontal) Plane",
    divides: "Superior (upper) and inferior (lower) portions.",
    axis: "Longitudinal (vertical) axis",
    movements: "Medial/lateral rotation, pronation, supination, horizontal abduction/adduction.",
  },
];

export const POSTURE_CHECKLIST = [
  "Standing upright, facing forward (head level, eyes directed anteriorly)",
  "Upper limbs at sides with palms facing anteriorly (forearms supinated)",
  "Thumbs pointing laterally away from the trunk",
  "Lower limbs parallel with feet flat and toes pointing anteriorly",
];

export const BIOMECHANICS_CONCEPTS = [
  {
    title: "Concentric vs. Eccentric vs. Isometric",
    summary:
      "Concentric: muscle shortens while generating torque greater than external resistance (e.g., lifting a weight in elbow flexion). Eccentric: muscle lengthens under tension to control deceleration (e.g., lowering the weight). Isometric: tension develops with no net joint angle change.",
  },
  {
    title: "Class I, II, and III Anatomical Levers",
    summary:
      "Class I (Fulcrum between effort & load): atlanto-occipital joint nodding. Class II (Load between fulcrum & effort): ankle plantarflexion on tiptoes (high mechanical advantage). Class III (Effort between fulcrum & load): biceps brachii at the elbow (most common; favors speed and ROM).",
  },
  {
    title: "Open vs. Closed Kinetic Chain",
    summary:
      "Open chain: distal segment moves freely in space (e.g., seated knee extension). Closed chain: distal segment is fixed on a surface, producing coordinated multi-joint motion and joint compression (e.g., squat or push-up).",
  },
];

export const CLINICAL_CASES = [
  {
    id: "case-painful-arc",
    title: "Case 1: Overhead Athlete with Painful Arc (60°–120°)",
    presentation:
      "A 24-year-old swimmer reports sharp anterolateral shoulder pain during mid-range abduction (60°–120°), with relief above 120° and below 60°.",
    question: "Which anatomical structure is most commonly compressed beneath the coracoacromial arch during this arc?",
    options: [
      "Supraspinatus tendon and subacromial bursa",
      "Radial nerve in the radial groove",
      "Distal biceps tendon at the radial tuberosity",
    ],
    correctIndex: 0,
    explanation:
      "Between 60° and 120° of abduction, the greater tubercle and supraspinatus tendon pass directly beneath the acromion and coracoacromial ligament. Weakness of rotator cuff depressors or scapular dyskinesis narrows the subacromial space.",
  },
  {
    id: "case-wrist-drop",
    title: "Case 2: Midshaft Humeral Fracture & Wrist Drop",
    presentation:
      "Following a midshaft humeral fracture, a student notes inability to actively extend the wrist and MCP joints, plus diminished sensation on the dorsal first web space.",
    question: "Which nerve and compartment are primarily affected?",
    options: [
      "Median nerve — anterior forearm flexors",
      "Radial nerve — posterior arm and forearm extensors",
      "Ulnar nerve — intrinsic hand interossei",
    ],
    correctIndex: 1,
    explanation:
      "The radial nerve travels directly in the radial (spiral) groove on the posterior humerus. Midshaft fractures commonly injure it, causing paralysis of wrist/finger extensors (wrist drop).",
  },
  {
    id: "case-ankle-dorsiflexion",
    title: "Case 3: Lateral Knee Compression & Foot Drop",
    presentation:
      "A patient with prolonged lateral knee compression presents with high-stepping gait (slapping foot) and weakness in ankle dorsiflexion and eversion.",
    question: "Which bony landmark is the key site of nerve vulnerability?",
    options: [
      "Medial malleolus of the tibia",
      "Neck of the fibula (common fibular nerve)",
      "Sustentaculum tali of the calcaneus",
    ],
    correctIndex: 1,
    explanation:
      "The common fibular (peroneal) nerve winds superficially around the neck of the fibula before dividing into superficial (evertors) and deep (dorsiflexors) branches.",
  },
];
