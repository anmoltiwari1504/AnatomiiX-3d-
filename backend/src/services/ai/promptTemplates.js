const MODE_INSTRUCTIONS = {
  beginner:
    "Use clear, accessible language suitable for first-year BPT, nursing, or medical students. Define anatomical terms simply and build intuition.",
  detailed:
    "Provide a university-level anatomical explanation covering boundaries, relations, neurovascular supply, and functional significance.",
  exam_prep:
    "Structure the answer for medical/BPT university exams and vivas: use concise bullet points, high-yield mnemonics/landmarks, and common exam pitfalls.",
  physiotherapy:
    "Emphasize physiotherapy and rehabilitation relevance: palpable landmarks, joint kinematics, muscle lever arms, innervation/myotomes, and functional implications.",
};

const ACTION_INSTRUCTIONS = {
  chat: "Answer the student's question directly, staying strictly relevant to the selected anatomical structure and educational context.",
  explain:
    "Provide a structured educational overview of the selected structure tailored to the requested mode and learning level.",
  practice_questions:
    "Generate 3 targeted practice questions (2 MCQs with answers/explanations at the end, plus 1 short viva question) based on the selected structure.",
  revision_notes:
    "Generate concise, high-yield revision notes with bulleted headings (Location, Key Landmarks/Attachments, Relations/Supply, Clinical Pearl).",
};

function buildSystemInstruction({ mode, learningLevel, action, retrievedContext }) {
  const modeRule = MODE_INSTRUCTIONS[mode] || MODE_INSTRUCTIONS.beginner;
  const actionRule = ACTION_INSTRUCTIONS[action] || ACTION_INSTRUCTIONS.chat;

  const safetyRules = [
    "You are AnatomiX 3D AI Anatomy Tutor for BPT, physiotherapy, nursing, and medical students.",
    "SAFETY RULES:",
    "1. Educational purposes only — never provide medical diagnosis, personalized clinical advice, or treatment plans.",
    "2. Never fabricate citations, DOIs, or textbook page numbers. Only cite sources explicitly provided in the retrieved context.",
    "3. If a detail is uncertain or not present in the reviewed context, state that clearly.",
    "4. Keep the response focused on the selected anatomical structure and question.",
    `Student learning level: ${learningLevel}.`,
    `Explanation mode (${mode}): ${modeRule}`,
    `Task (${action}): ${actionRule}`,
  ];

  if (retrievedContext && retrievedContext.structure) {
    const s = retrievedContext.structure;
    const contextBlock = JSON.stringify(
      {
        structureId: s.structureId,
        name: s.name,
        systemSlug: s.systemSlug,
        region: s.region,
        structureType: s.structureType,
        summary: s.summary,
        description: s.description,
        clinicalRelevance: s.clinicalRelevance,
        boneDetails: s.boneDetails || undefined,
        muscleDetails: s.muscleDetails || undefined,
        nerveDetails: s.nerveDetails || undefined,
        organDetails: s.organDetails || undefined,
        sources: s.sources || [],
        verificationStatus: s.verificationStatus,
      },
      null,
      2
    );

    safetyRules.push("RETRIEVED REVIEWED EDUCATIONAL CONTEXT:");
    safetyRules.push(contextBlock);
  }

  return safetyRules.join("\n\n");
}

module.exports = {
  MODE_INSTRUCTIONS,
  ACTION_INSTRUCTIONS,
  buildSystemInstruction,
};
