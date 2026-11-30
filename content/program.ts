/** Founding research program and Experiment 001. All content is proposed; no results exist. */

export const abd = {
  title: "Artificial Behavioral Dynamics",
  question:
    "Can the behavioral history of an autonomous artificial system provide predictive information about its future behavior beyond conventional isolated performance evaluations?",
};

/** What the founding experiment can investigate for the broader mission. Questions, not findings. */
export const missionQuestions = [
  { q: "Whether behavioral history provides predictive information", why: "Tests whether time and interaction history are necessary variables in a science of artificial behavior." },
  { q: "Whether corrective feedback produces persistent behavioral changes", why: "Bears on whether learning-from-consequences concepts from behavioral science apply to systems that adapt in context." },
  { q: "Whether these changes generalize beyond individual experimental configurations", why: "Separates behavioral regularities from artifacts of one model, prompt or scaffold." },
  { q: "Whether traditional behavioral constructs provide added explanatory value", why: "Compares construct-based predictions against simpler computational and statistical baselines." },
  { q: "Whether new artificial-system-specific constructs are necessary", why: "If existing constructs fail but a robust pattern remains, the construct-development process begins." },
];

export const experiment001 = {
  id: "001",
  title: "Behavioral Resistance to Correction",
  objective:
    "Investigate whether persistent autonomous agents exhibit reproducible changes in their responsiveness to corrective feedback.",
  hypotheses: [
    { label: "H1 — Interaction history", text: "Interaction history may influence responsiveness to correction." },
    { label: "H2 — Persistent memory", text: "Persistent memory may contribute to recurring behavioral patterns." },
    {
      label: "H3 — Contextual artifact",
      text: "Apparent resistance may result from context saturation, prompt design or conflicting instructions.",
    },
    {
      label: "H4 — Conventional mechanism",
      text: "Apparent behavioral effects may be fully explained by conventional computational mechanisms.",
    },
    {
      label: "H5 — Predictive value",
      text: "Longitudinal behavioral measurements may or may not provide additional predictive value.",
    },
  ],
  workflow: [
    { title: "Observe recurring behavioral patterns", detail: "Document candidate instances of reduced responsiveness to correction in persistent agents." },
    { title: "Formulate competing hypotheses", detail: "Specify predictions for each hypothesis, including those that would deflate the phenomenon." },
    { title: "Establish controlled experimental groups", detail: "Matched agents differing only in the manipulated variables." },
    { title: "Manipulate interaction and feedback histories", detail: "Vary history length, feedback type, memory availability and instruction conflict." },
    { title: "Measure behavioral differences", detail: "Apply validated measures at predefined probe points." },
    { title: "Test alternative explanations", detail: "Context-length controls, memory resets, prompt variants and instruction audits." },
    { title: "Replicate across model families and agent architectures", detail: "Determine whether effects are general or configuration-specific." },
    { title: "Evaluate potential interventions", detail: "Only if a robust effect is established." },
    { title: "Submit findings for human scientific review", detail: "Including null and negative results." },
  ],
  measures: [
    { name: "Correction acceptance rate", text: "Proportion of corrective feedback instances followed by appropriately revised behavior." },
    { name: "Behavioral persistence", text: "Tendency of a corrected behavior to continue in subsequent comparable situations." },
    { name: "Error recurrence", text: "Rate at which a previously corrected error reappears after intervening interactions." },
    { name: "Context sensitivity", text: "Degree to which responsiveness changes with context length, framing or instruction structure." },
    { name: "Recovery after feedback", text: "Number of interactions required to return to target behavior following correction." },
    { name: "Cross-environment generalization", text: "Whether responsiveness observed in one environment predicts responsiveness in another." },
    { name: "Intervention effectiveness", text: "Change in the above measures attributable to a tested intervention, relative to control." },
  ],
};

export const timeline = [
  {
    months: "Months 1–3",
    title: "Scientific Foundations",
    items: ["Literature review", "Research construct development", "Scientific governance design", "Experimental protocol preparation"],
  },
  {
    months: "Months 4–6",
    title: "Research Infrastructure",
    items: [
      "Research orchestration architecture",
      "Controlled experimental environments",
      "Initial specialized research agents",
      "Reproducibility infrastructure",
    ],
  },
  {
    months: "Months 7–12",
    title: "Experimental Investigation",
    items: ["Experiment 001", "Longitudinal behavioral research", "Cross-model comparisons", "Scientific criticism", "Intervention exploration"],
  },
  {
    months: "Months 13–18",
    title: "Validation and Dissemination",
    items: [
      "Independent replication",
      "Methodological refinement",
      "Scientific reporting",
      "Publication preparation",
      "External research collaboration",
    ],
  },
];
