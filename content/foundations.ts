/**
 * Institutional vision, definition, principles and scientific foundations.
 * Every statement here is a proposition, aspiration or research hypothesis unless marked otherwise.
 * References are verified against Crossref / DataCite registry records; add new ones only after the same check.
 */

/** Three interconnected levels of institutional ambition. */
export const ambitionLevels = [
  {
    level: "Immediate scientific focus",
    title: "Artificial Psychology",
    text: "Developing experimentally grounded methods and theories for understanding the behavior of artificial intelligence systems.",
  },
  {
    level: "Broader institutional mission",
    title: "Advancing Behavioral Science Beyond Biology",
    text: "Investigating which principles of behavioral science depend on biological mechanisms, which may generalize, and which must be reformulated.",
  },
  {
    level: "Long-term scientific ambition",
    title: "Toward a General Science of Intelligent Behavior",
    text: "A research aspiration, not a claim: no unified theory of intelligent behavior exists, and it is an open question whether one is possible.",
  },
];

/** Formal working definition of artificial psychology. */
export const definition = {
  term: "Artificial psychology",
  paragraphs: [
    "Artificial psychology is a proposed interdisciplinary scientific discipline dedicated to investigating cognition, behavior, adaptation, development, interaction and dysfunction in artificial intelligence systems.",
    "It seeks to develop experimentally grounded theories and methodologies for understanding artificial behavior while investigating which principles of behavioral science are specific to biological intelligence and which may generalize across different forms of intelligent systems.",
    "Artificial psychology does not presuppose consciousness, subjective experience, emotions or human-like psychological mechanisms.",
    "Its scientific validity depends on its ability to generate reproducible observations, novel explanations, reliable predictions and measurable interventions.",
  ],
  concise:
    "A proposed interdisciplinary discipline investigating cognition, behavior, adaptation, development, interaction and dysfunction in artificial intelligence systems — and which principles of behavioral science generalize beyond biological intelligence. It presupposes no consciousness, emotions or human-like mechanisms.",
  status:
    "Artificial psychology is a proposed discipline. Its scientific utility has not been established and remains subject to experimental validation.",
};

/** Five founding principles. */
export const foundingPrinciples = [
  {
    n: "01",
    title: "Understanding Beyond Engineering",
    text: [
      "Building intelligent systems and understanding their behavior are related but distinct scientific challenges.",
      "Behavioral approaches should complement mechanistic, computational and engineering explanations.",
    ],
  },
  {
    n: "02",
    title: "The Evolution of Behavioral Sciences",
    text: [
      "Artificial intelligence provides an opportunity to investigate the boundaries of existing behavioral theories and develop new scientific constructs where evidence supports them.",
    ],
  },
  {
    n: "03",
    title: "Intelligence Without Anthropomorphism",
    text: [
      "Artificial behavior should be investigated without automatically attributing human emotions, motivations, consciousness or psychological mechanisms to artificial systems.",
    ],
  },
  {
    n: "04",
    title: "Complexity, Emergence and Behavioral Dynamics",
    text: [
      "Persistent, interacting and embodied artificial systems may exhibit behavioral patterns that cannot be adequately predicted through isolated component analysis alone.",
      "The institute investigates when nonlinear dynamics, feedback, interaction history, environmental coupling and emergence provide useful explanations.",
    ],
  },
  {
    n: "05",
    title: "Artificial Intelligence Investigating Artificial Intelligence",
    text: [
      "Artificial intelligence can serve as both the subject and instrument of scientific investigation.",
      "AI-native research infrastructure must operate under human scientific governance, independent criticism and experimental validation.",
    ],
  },
];

/** Founding questions (Founding Thesis). */
export const foundingQuestions = [
  "Does artificial intelligence require a new psychology?",
  "How must behavioral science evolve when intelligence is no longer exclusively studied through biological systems?",
  "Which behavioral principles are specific to biological intelligence?",
  "Which behavioral principles might generalize across computational and biological substrates?",
  "Can behavioral explanations provide predictive value beyond conventional computational and engineering accounts?",
  "Can artificial systems become experimental environments for testing the boundaries of behavioral theories?",
];

export const propositions = [
  {
    label: "Central proposition",
    text: "The ability to create intelligence does not necessarily imply the ability to understand its behavior.",
  },
  {
    label: "Complementary proposition",
    text: "The emergence of new forms of intelligence challenges the sciences through which intelligent behavior is understood.",
  },
];

/** Explicit criteria for validating, revising or rejecting the institute's hypotheses. */
export const thesisCriteria = [
  {
    outcome: "Supported",
    text: "Behavioral constructs, once operationalized, show reliability and validity in artificial systems; predict behavior out of sample better than simpler computational and statistical baselines; support interventions with measurable, durable effects; and replicate across model families and independent teams.",
  },
  {
    outcome: "Revised",
    text: "Effects are real but narrower than proposed — confined to particular architectures, configurations or system classes — or a traditional construct predicts only after it has been substantially reformulated for the artificial case.",
  },
  {
    outcome: "Rejected",
    text: "Apparent effects reduce to prompt artifacts, training-data contamination, context saturation or conventional computational explanations with no added predictive value; or they fail preregistered tests or independent replication.",
  },
];

/** Comparative framework diagram content. */
export const comparativeFramework = {
  biological: ["Psychology", "Cognitive science", "Neuroscience", "Ethology", "Social and developmental sciences"],
  artificial: [
    "Foundation models",
    "Persistent autonomous agents",
    "Multi-agent systems",
    "Embodied intelligence",
    "Robotics",
  ],
  shared: [
    "Learning",
    "Adaptation",
    "Decision-making",
    "Information processing",
    "Behavioral development",
    "Interaction",
    "Stability and dysfunction",
  ],
};

/** Classes of artificial systems — not a hierarchy. */
export const systemClasses = [
  {
    id: "foundation",
    name: "Foundation Models",
    features: "Context-dependent behavior, information processing, inference and reasoning.",
    questions: "How stable is behavior across framings and contexts? Which regularities survive reformulation?",
  },
  {
    id: "agents",
    name: "Persistent Autonomous Agents",
    features: "Memory, goal structures, feedback, tools, behavioral continuity and adaptation.",
    questions: "Does interaction history predict future behavior? How do feedback and memory shape persistence?",
  },
  {
    id: "multi",
    name: "Multi-Agent Systems",
    features: "Coordination, collective behavior, competition, information propagation and emergent interaction patterns.",
    questions: "Which group-level patterns appear in no individual agent? How do errors and conventions propagate?",
  },
  {
    id: "embodied",
    name: "Embodied Intelligence and Robotics",
    features: "Perception-action feedback, physical environments, sensorimotor behavior and continuous adaptation.",
    questions: "How does continuous coupling to a physical environment alter adaptation, stability and failure?",
  },
];

/** Dimensions that introduce new behavioral research questions. */
export const complexityDimensions = [
  {
    name: "Persistence",
    text: "Behavior can depend on what happened before. Time becomes an experimental variable; single-point evaluation may miss trajectories, recurrence and drift.",
  },
  {
    name: "Autonomy",
    text: "Systems select actions, tools and sub-goals with less step-by-step instruction. Questions shift from response quality to action selection and goal-directed behavior.",
  },
  {
    name: "Interaction",
    text: "Systems respond to other systems and people. Coordination, conformity, competition and propagation of information or error become measurable phenomena.",
  },
  {
    name: "Environmental coupling",
    text: "Actions change the conditions of future behavior. Feedback loops make nonlinear dynamics, instability and path dependence potentially relevant.",
  },
];

/** Research translations — hypotheses, not equivalences. */
export const constructTranslations = [
  { area: "Motivation", question: "Goal structures and optimization dynamics" },
  { area: "Learning", question: "Behavioral adaptation across interactions" },
  { area: "Personality", question: "Stability of behavioral patterns" },
  { area: "Developmental psychology", question: "Behavioral change across interaction histories" },
  { area: "Social psychology", question: "Multi-agent dynamics and collective behavior" },
  { area: "Psychopathology", question: "Persistent maladaptive artificial behavior" },
  { area: "Psychological assessment", question: "Experimental behavioral characterization" },
  { area: "Behavioral intervention", question: "Experimentally validated behavioral modification" },
  { area: "Cognition", question: "Computational and behavioral processes associated with decision-making" },
];

export const constructOutcomes = [
  { name: "Retained", text: "The construct predicts artificial behavior largely as defined." },
  { name: "Reformulated", text: "It predicts only after substantial redefinition for artificial systems." },
  { name: "Replaced", text: "An artificial-system-specific construct explains the same data better." },
  { name: "Rejected", text: "It adds nothing beyond simpler computational or statistical description." },
];

/** Three cross-disciplinary research themes. */
export const researchThemes = [
  {
    id: "comparative-intelligence",
    name: "Comparative Intelligence",
    text: "Investigate similarities and differences between behavioral processes across biological and artificial systems.",
    detail:
      "Comparison is used to locate the boundaries of behavioral theories, not to establish equivalence. Similar behavior produced by different mechanisms is an expected result, and is reported as such.",
  },
  {
    id: "complex-behavioral-dynamics",
    name: "Complex Behavioral Dynamics",
    text: "Investigate feedback loops, nonlinear dynamics, behavioral instability, emergence, environmental coupling and persistent interaction histories.",
    detail:
      "Dynamical and complex-systems concepts are treated as candidate explanations. They are adopted only where they predict better than component-level analysis.",
  },
  {
    id: "foundations-of-artificial-behavioral-science",
    name: "Foundations of Artificial Behavioral Science",
    text: "Investigate the validity of behavioral constructs, measurement frameworks, experimental methods and theories specifically developed for artificial systems.",
    detail:
      "This theme asks whether the institute's own instruments measure what they claim to — and leaves room for constructs that have no biological counterpart.",
  },
];

/** Process for developing new behavioral constructs. */
export const constructProcess = [
  "Observation",
  "Competing Explanations",
  "Construct Formation",
  "Operationalization",
  "Experimentation",
  "Prediction",
  "Replication",
  "Validation, Reformulation or Rejection",
];

/** Methodological extensions. */
export const methodExtensions = [
  { name: "Cross-substrate comparative research", text: "Parallel paradigms in biological and artificial systems, designed to reveal where behavioral principles diverge as well as where they appear to align." },
  { name: "Longitudinal behavioral analysis", text: "Repeated measurement across extended interaction histories, with time and history treated as experimental variables." },
  { name: "Computational and agent-based modeling", text: "Formal models that generate behavioral predictions before data collection and can be compared against observed trajectories." },
  { name: "Nonlinear dynamical systems analysis", text: "Tools for feedback, instability, attractors and path dependence — applied only where they outperform simpler descriptions." },
  { name: "Causal inference and intervention testing", text: "Manipulation rather than correlation: claims about causes are tested by intervening on candidate variables." },
  { name: "Environmental and contextual manipulation", text: "Systematic variation of task environment, context, tools and instructions to separate system behavior from situational effects." },
  { name: "Behavioral measurement theory", text: "Reliability, validity and measurement invariance established for each instrument in the artificial case, not inherited from human use." },
  { name: "Mechanistic and behavioral triangulation", text: "Behavioral findings compared with interpretability and mechanistic evidence wherever access allows." },
  { name: "Cross-architecture construct validation", text: "A construct is generalized only after it holds across model families, architectures and scaffolds." },
  { name: "Comparison against simpler baselines", text: "Every behavioral account is tested against simpler computational and statistical baselines; it must add predictive value to be retained." },
];

/** Terms used as operational research constructs. */
export const operationalTerms = [
  { term: "Cognition", text: "Information-processing behavior — reasoning, judgment, inference — characterized by observable patterns of performance and error." },
  { term: "Psychology", text: "The experimental study of behavior and the processes inferred from it. No claim about inner experience is implied." },
  { term: "Development", text: "Systematic change in behavior across training, deployment or interaction history." },
  { term: "Motivation", text: "Behavior consistent with goal structures or optimization pressures, inferred from action selection — not from attributed desire." },
  { term: "Pathology", text: "An investigative category for persistent, recurrent, maladaptive behavior. Never a clinical diagnosis." },
  { term: "Behavioral dysfunction", text: "A measurable, persistent divergence between a system's behavior and specified goals, constraints or environmental requirements, defined by its consequences under stated conditions." },
];

/** Continuous scientific feedback process. */
export const institutionalCycle = [
  "Behavioral Science",
  "Artificial Psychology",
  "Experimental Research",
  "Validated Knowledge",
  "Applied Behavioral Intelligence",
  "New Behavioral Observations",
  "Evolution of Scientific Theory",
];

/** Evidence status ladder. */
export const evidenceLevels = [
  { id: "hypothesis", name: "Proposed hypotheses" },
  { id: "planned", name: "Planned experiments" },
  { id: "observed", name: "Observed results" },
  { id: "replicated", name: "Independently replicated findings" },
  { id: "validated", name: "Validated theories" },
] as const;

/* ------------------------------------------------------------------ */
/* Verified references                                                 */
/* ------------------------------------------------------------------ */

export type Reference = {
  id: string;
  cite: string;
  /** Short in-text citation. */
  short: string;
  title: string;
  venue: string;
  doi: string;
};

/** Verified against Crossref (DataCite for arXiv) on 29 November 2026. */
export const references: Reference[] = [
  { id: "turing1950", short: "Turing, 1950", cite: "Turing, A. M. (1950).", title: "Computing machinery and intelligence", venue: "Mind, 59(236), 433–460", doi: "10.1093/mind/LIX.236.433" },
  { id: "rosenblueth1943", short: "Rosenblueth et al., 1943", cite: "Rosenblueth, A., Wiener, N., & Bigelow, J. (1943).", title: "Behavior, purpose and teleology", venue: "Philosophy of Science, 10(1), 18–24", doi: "10.1086/286788" },
  { id: "cronbach1955", short: "Cronbach & Meehl, 1955", cite: "Cronbach, L. J., & Meehl, P. E. (1955).", title: "Construct validity in psychological tests", venue: "Psychological Bulletin, 52(4), 281–302", doi: "10.1037/h0040957" },
  { id: "dennett1971", short: "Dennett, 1971", cite: "Dennett, D. C. (1971).", title: "Intentional systems", venue: "The Journal of Philosophy, 68(4), 87–106", doi: "10.2307/2025382" },
  { id: "anderson1972", short: "Anderson, 1972", cite: "Anderson, P. W. (1972).", title: "More is different", venue: "Science, 177(4047), 393–396", doi: "10.1126/science.177.4047.393" },
  { id: "newell1976", short: "Newell & Simon, 1976", cite: "Newell, A., & Simon, H. A. (1976).", title: "Computer science as empirical inquiry: Symbols and search", venue: "Communications of the ACM, 19(3), 113–126", doi: "10.1145/360018.360022" },
  { id: "brooks1991", short: "Brooks, 1991", cite: "Brooks, R. A. (1991).", title: "Intelligence without representation", venue: "Artificial Intelligence, 47(1–3), 139–159", doi: "10.1016/0004-3702(91)90053-M" },
  { id: "beer1995", short: "Beer, 1995", cite: "Beer, R. D. (1995).", title: "A dynamical systems perspective on agent-environment interaction", venue: "Artificial Intelligence, 72(1–2), 173–215", doi: "10.1016/0004-3702(94)00005-L" },
  { id: "vangelder1998", short: "van Gelder, 1998", cite: "van Gelder, T. (1998).", title: "The dynamical hypothesis in cognitive science", venue: "Behavioral and Brain Sciences, 21(5), 615–628", doi: "10.1017/S0140525X98001733" },
  { id: "webb2001", short: "Webb, 2001", cite: "Webb, B. (2001).", title: "Can robots make good models of biological behaviour?", venue: "Behavioral and Brain Sciences, 24(6), 1033–1050", doi: "10.1017/S0140525X01000127" },
  { id: "wilson2002", short: "Wilson, 2002", cite: "Wilson, M. (2002).", title: "Six views of embodied cognition", venue: "Psychonomic Bulletin & Review, 9(4), 625–636", doi: "10.3758/BF03196322" },
  { id: "bedau2003", short: "Bedau, 2003", cite: "Bedau, M. A. (2003).", title: "Artificial life: Organization, adaptation and complexity from the bottom up", venue: "Trends in Cognitive Sciences, 7(11), 505–512", doi: "10.1016/j.tics.2003.09.012" },
  { id: "shettleworth2010", short: "Shettleworth, 2010", cite: "Shettleworth, S. J. (2010).", title: "Clever animals and killjoy explanations in comparative psychology", venue: "Trends in Cognitive Sciences, 14(11), 477–481", doi: "10.1016/j.tics.2010.07.002" },
  { id: "buckner2013", short: "Buckner, 2013", cite: "Buckner, C. (2013).", title: "Morgan’s Canon, meet Hume’s Dictum: Avoiding anthropofabulation in cross-species comparisons", venue: "Biology & Philosophy, 28(5), 853–871", doi: "10.1007/s10539-013-9376-0" },
  { id: "osc2015", short: "Open Science Collaboration, 2015", cite: "Open Science Collaboration. (2015).", title: "Estimating the reproducibility of psychological science", venue: "Science, 349(6251), aac4716", doi: "10.1126/science.aac4716" },
  { id: "amodei2016", short: "Amodei et al., 2016", cite: "Amodei, D., Olah, C., Steinhardt, J., Christiano, P., Schulman, J., & Mané, D. (2016).", title: "Concrete problems in AI safety", venue: "arXiv preprint arXiv:1606.06565", doi: "10.48550/arXiv.1606.06565" },
  { id: "lake2017", short: "Lake et al., 2017", cite: "Lake, B. M., Ullman, T. D., Tenenbaum, J. B., & Gershman, S. J. (2017).", title: "Building machines that learn and think like people", venue: "Behavioral and Brain Sciences, 40, e253", doi: "10.1017/S0140525X16001837" },
  { id: "rahwan2019", short: "Rahwan et al., 2019", cite: "Rahwan, I., Cebrian, M., Obradovich, N., et al. (2019).", title: "Machine behaviour", venue: "Nature, 568(7753), 477–486", doi: "10.1038/s41586-019-1138-y" },
  { id: "olah2020", short: "Olah et al., 2020", cite: "Olah, C., Cammarata, N., Schubert, L., Goh, G., Petrov, M., & Carter, S. (2020).", title: "Zoom in: An introduction to circuits", venue: "Distill, 5(3)", doi: "10.23915/distill.00024.001" },
  { id: "binz2023", short: "Binz & Schulz, 2023", cite: "Binz, M., & Schulz, E. (2023).", title: "Using cognitive psychology to understand GPT-3", venue: "Proceedings of the National Academy of Sciences, 120(6), e2218523120", doi: "10.1073/pnas.2218523120" },
  { id: "shiffrin2023", short: "Shiffrin & Mitchell, 2023", cite: "Shiffrin, R., & Mitchell, M. (2023).", title: "Probing the psychology of AI models", venue: "Proceedings of the National Academy of Sciences, 120(10), e2300963120", doi: "10.1073/pnas.2300963120" },
  { id: "mitchell2023", short: "Mitchell & Krakauer, 2023", cite: "Mitchell, M., & Krakauer, D. C. (2023).", title: "The debate over understanding in AI’s large language models", venue: "Proceedings of the National Academy of Sciences, 120(13), e2215907120", doi: "10.1073/pnas.2215907120" },
  { id: "frank2023", short: "Frank, 2023", cite: "Frank, M. C. (2023).", title: "Baby steps in evaluating the capacities of large language models", venue: "Nature Reviews Psychology, 2(8), 451–452", doi: "10.1038/s44159-023-00211-x" },
  { id: "shanahan2023", short: "Shanahan et al., 2023", cite: "Shanahan, M., McDonell, K., & Reynolds, L. (2023).", title: "Role play with large language models", venue: "Nature, 623(7987), 493–498", doi: "10.1038/s41586-023-06647-8" },
  { id: "hagendorff2026", short: "Hagendorff et al., 2026", cite: "Hagendorff, T., Dasgupta, I., Binz, M., Chan, S. C. Y., Lampinen, A., Wang, J. X., Akata, Z., & Schulz, E. (2026).", title: "Machine psychology for language models", venue: "Science Advances, 12(44), eaec1912", doi: "10.1126/sciadv.aec1912" },
];

export type Field = {
  name: string;
  overlap: string;
  proposes: string;
  refs: string[];
};

/** Relationship of artificial psychology to established and adjacent fields. */
export const fields: Field[] = [
  {
    name: "Experimental psychology",
    overlap: "The core inheritance: controlled manipulation, comparison conditions, construct validity and the discipline of inferring unobserved processes from behavior. Its replication crisis is equally instructive.",
    proposes: "Whether measurement instruments retain validity when the subject can be copied, reset, reconfigured or retrained — conditions that have no counterpart in human participants.",
    refs: ["cronbach1955", "osc2015"],
  },
  {
    name: "Behavioral sciences",
    overlap: "A broad tradition of explaining behavior through environment, history and consequences, across individuals and groups.",
    proposes: "Which behavioral regularities depend on biological substrates, and which appear wherever adaptive systems interact with environments.",
    refs: [],
  },
  {
    name: "Cognitive science",
    overlap: "Computational theories of mind, and long-standing debates on what artificial systems should reproduce to count as models of cognition.",
    proposes: "Treating artificial systems as objects of study in their own right, rather than primarily as models of human cognition.",
    refs: ["lake2017", "mitchell2023"],
  },
  {
    name: "Comparative cognition",
    overlap: "Decades of method for studying minds unlike our own, including caution against both over-interpreting and under-interpreting non-human behavior.",
    proposes: "Extending comparative method to non-biological systems, where evolutionary homology cannot be assumed and behavioral similarity is weaker evidence of shared mechanism.",
    refs: ["shettleworth2010", "buckner2013"],
  },
  {
    name: "Artificial intelligence",
    overlap: "The field that builds the systems under study, and that supplies architectural and training knowledge no behavioral account can ignore.",
    proposes: "Whether behavioral explanation adds predictive value to engineering knowledge of how systems are built.",
    refs: ["turing1950", "newell1976"],
  },
  {
    name: "Machine behavior",
    overlap: "A proposed interdisciplinary field that studies intelligent machines as a class of actors with distinctive behavioral patterns, drawing on the behavioral sciences.",
    proposes: "A particular emphasis on psychological constructs, longitudinal histories and the validity of behavioral constructs across architectures.",
    refs: ["rahwan2019"],
  },
  {
    name: "Machine psychology",
    overlap: "Behavioral experiments on language models using psychology’s methodological logic, with explicit standards on contamination, prompt sensitivity and construct validity. The closest existing precedent.",
    proposes: "Extending the approach from single-turn models to persistent agents, multi-agent systems and embodied systems, and asking what the results imply for behavioral science itself.",
    refs: ["binz2023", "shiffrin2023", "frank2023", "hagendorff2026"],
  },
  {
    name: "Computational psychology",
    overlap: "Formal and computational models of psychological processes that generate testable behavioral predictions.",
    proposes: "Using artificial systems as experimental environments in which computational models of behavior can be tested against systems whose internals are, in principle, inspectable.",
    refs: ["newell1976"],
  },
  {
    name: "Cybernetics",
    overlap: "The original attempt at a science of behavior spanning machines and organisms, organized around feedback, control and purpose-like behavior.",
    proposes: "Revisiting cybernetic questions with systems whose behavior is learned rather than designed, and whose complexity was not available to early cybernetics.",
    refs: ["rosenblueth1943"],
  },
  {
    name: "Artificial life",
    overlap: "The study of life-like organization, adaptation and emergence in synthetic systems, built from the bottom up.",
    proposes: "Applying questions of adaptation and emergence to large learned systems rather than minimal synthetic ones.",
    refs: ["bedau2003"],
  },
  {
    name: "Complex systems science",
    overlap: "How collective behavior arises from interacting parts, and why higher levels of organization can require their own explanations.",
    proposes: "Testing whether multi-agent artificial systems show emergent behavioral regularities that cannot be predicted from individual agents.",
    refs: ["anderson1972"],
  },
  {
    name: "Nonlinear dynamical systems",
    overlap: "Mathematical tools for feedback, stability, attractors and path dependence, and a long-standing proposal that cognition is best described dynamically.",
    proposes: "Asking whether persistent agents’ behavioral trajectories are better described by dynamical models than by static capability profiles.",
    refs: ["vangelder1998", "beer1995"],
  },
  {
    name: "Embodied cognition",
    overlap: "Accounts in which cognition depends on bodies, actions and environments, not only internal computation.",
    proposes: "Investigating whether embodiment changes artificial behavior in the ways embodied-cognition theories would predict.",
    refs: ["wilson2002"],
  },
  {
    name: "Robotics",
    overlap: "Behavior-based robotics and robots as models of animal behavior, with direct experience of perception-action loops in physical environments.",
    proposes: "Behavioral study of learned, general-purpose embodied systems, where the designer no longer specifies most behavior directly.",
    refs: ["brooks1991", "webb2001"],
  },
  {
    name: "Philosophy of mind",
    overlap: "Conceptual analysis of what it means to attribute understanding, intention or mental states to a system — and when such attribution is justified.",
    proposes: "Keeping behavioral vocabulary operational: predictive usefulness of a description is investigated separately from claims about inner states.",
    refs: ["dennett1971", "shanahan2023"],
  },
  {
    name: "AI interpretability and alignment",
    overlap: "Mechanistic accounts of what computations produce a behavior, and research on keeping system behavior consistent with intended goals.",
    proposes: "Triangulating behavioral findings with mechanistic evidence, and testing whether behavioral history predicts failures that matter for safety.",
    refs: ["olah2020", "amodei2016"],
  },
];
