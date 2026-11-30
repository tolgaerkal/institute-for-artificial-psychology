/**
 * Proposed research disciplines of the Institute for Artificial Psychology.
 * These are proposed research domains, not established academic classifications.
 * Edit content here; pages render from this data.
 */

export type Discipline = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  investigates: string[];
  definition: string;
  rationale: string[];
  questions: string[];
  methods: string[];
  applications: string[];
  limitations: string[];
  related: { label: string; href: string }[];
  clarification?: string;
  /** How the domain contributes to the broader evolution of behavioral science. */
  contribution: string;
  /** Cross-disciplinary themes (ids from content/foundations.ts researchThemes). */
  themes: string[];
};

export const disciplines: Discipline[] = [
  {
    slug: "artificial-cognitive-psychology",
    title: "Artificial Cognitive Psychology",
    shortTitle: "Cognitive Psychology",
    contribution:
      "Tests whether cognitive paradigms developed for humans measure the same constructs in artificial systems — and where they do not, locates which features of cognitive theory depend on biological constraints such as limited memory, attention or developmental history.",
    themes: ["comparative-intelligence", "foundations-of-artificial-behavioral-science"],
    summary:
      "How artificial systems reason, decide, learn and represent uncertainty — studied through controlled behavioral experiments rather than assumed from architecture.",
    investigates: [
      "Reasoning",
      "Decision-making",
      "Cognitive biases",
      "Learning",
      "Metacognition",
      "Information processing",
      "Uncertainty calibration",
      "Context-dependent cognition",
    ],
    definition:
      "The proposed experimental study of information-processing behavior in artificial systems — reasoning, judgment, learning and self-assessment — using paradigms adapted from cognitive psychology and validated for the artificial case.",
    rationale: [
      "Large models produce behavior that resembles reasoning, judgment and self-report, yet the conditions under which that behavior is reliable remain poorly characterized. Performance on a benchmark does not by itself reveal how behavior shifts under framing, context length, distractors or uncertainty.",
      "Cognitive psychology has developed a mature toolkit for exactly this problem in humans: carefully controlled stimuli, manipulation of single variables, and inference from patterns of error rather than from accuracy alone. The proposition is to test whether that toolkit, adapted with care, yields explanations or predictions that existing evaluation practice does not.",
      "The analogy to human cognition is a source of hypotheses only. A bias-like pattern in a model may have entirely different causes from its human namesake, and the research must be designed to tell those possibilities apart.",
    ],
    questions: [
      "Under which conditions do models exhibit systematic, reproducible deviations from normative reasoning, and do these patterns generalize across model families?",
      "Do verbal confidence reports track actual accuracy, and how does calibration change with context, task familiarity and prompt framing?",
      "Can behavioral signatures of metacognition be distinguished from learned patterns of self-description?",
      "How strongly does context — ordering, irrelevant information, prior turns — shift decisions that should be context-invariant?",
    ],
    methods: [
      "Adapted cognitive paradigms with novel, procedurally generated stimuli to limit training-data contamination",
      "Factorial manipulation of framing, context and task structure with preregistered predictions",
      "Calibration analysis comparing stated confidence with measured accuracy across domains",
      "Cross-model comparison with matched configurations and documented sampling parameters",
    ],
    applications: [
      "Identification of conditions under which reasoning behavior becomes unreliable",
      "Better-calibrated uncertainty communication in deployed systems",
      "Inputs to evaluation design that targets error patterns rather than aggregate scores",
    ],
    limitations: [
      "Classic paradigms may appear in training data; behavior may reflect recall rather than processing.",
      "Prompt sensitivity can produce effects that disappear under reformulation; robustness checks are required.",
      "Behavioral similarity to human biases does not establish shared mechanisms.",
      "Findings on one model version may not transfer to successors.",
    ],
    related: [
      { label: "Methodology", href: "/methodology" },
      { label: "Artificial Developmental Psychology", href: "/research/artificial-developmental-psychology" },
      { label: "Applied Artificial Psychology", href: "/research/applied-artificial-psychology" },
    ],
  },
  {
    slug: "artificial-developmental-psychology",
    title: "Artificial Developmental Psychology",
    shortTitle: "Developmental Psychology",
    contribution:
      "Asks whether developmental concepts — stages, sensitive periods, trajectories — describe change in systems that develop through training and interaction rather than maturation, and whether a substrate-independent account of behavioral change is possible.",
    themes: ["comparative-intelligence", "complex-behavioral-dynamics"],
    summary:
      "How the behavior of persistent systems changes over time — through memory, interaction history, feedback and environment.",
    investigates: [
      "Persistent memory",
      "Interaction history",
      "Behavioral development",
      "Environmental adaptation",
      "Feedback sensitivity",
      "Longitudinal behavioral change",
    ],
    definition:
      "The proposed longitudinal study of how artificial systems with persistent state — memory, accumulated context, tool histories or continued learning — change their behavior across extended periods of interaction.",
    rationale: [
      "Most evaluation treats a model as a fixed object tested at a single point. Increasingly, deployed systems carry memory across sessions, accumulate interaction history and adapt to their environments. Their behavior on day ninety may not be the behavior that was evaluated on day one.",
      "Developmental psychology offers designs for studying change over time: longitudinal cohorts, controlled exposure histories, and the distinction between transient state and durable change. The proposition is that these designs may reveal behavioral trajectories that single-point evaluations cannot observe.",
      "‘Development’ is used here in a strictly operational sense — measurable change in behavior as a function of history — without any assumption of maturation, growth or experience in the human sense.",
    ],
    questions: [
      "Does accumulated interaction history produce systematic, reproducible changes in behavior, holding the underlying model constant?",
      "Which forms of persistent memory contribute to durable behavioral change, and which produce only transient effects?",
      "How sensitive are persistent agents to the order, frequency and tone of feedback they receive?",
      "Can early behavioral measurements predict later behavioral trajectories?",
    ],
    methods: [
      "Longitudinal designs with matched agents exposed to controlled interaction histories",
      "Memory ablation and reset conditions to separate stored state from model behavior",
      "Repeated standardized probes administered at fixed intervals",
      "Time-series analysis of behavioral measures with preregistered change hypotheses",
    ],
    applications: [
      "Monitoring practices for long-running and memory-equipped agents",
      "Early-warning indicators for behavioral drift",
      "Design guidance for memory and feedback architectures",
    ],
    limitations: [
      "Long experiments are costly and vulnerable to model or API changes mid-study.",
      "Apparent change may reflect context saturation or retrieval artifacts rather than durable adaptation.",
      "Developmental vocabulary risks implying maturation; terms must remain operational.",
    ],
    related: [
      { label: "Artificial Behavioral Dynamics", href: "/research/artificial-behavioral-dynamics" },
      { label: "Experiment 001", href: "/research/experiments/001" },
      { label: "Artificial Behavioral Pathology", href: "/research/artificial-behavioral-pathology" },
    ],
  },
  {
    slug: "artificial-social-psychology",
    title: "Artificial Social Psychology",
    shortTitle: "Social Psychology",
    contribution:
      "Provides experimental settings in which group size, composition and communication can be varied precisely, allowing theories of social influence and collective behavior to be tested in populations that biology does not provide.",
    themes: ["complex-behavioral-dynamics", "comparative-intelligence"],
    summary:
      "What happens when artificial agents interact with one another — cooperation, conflict, conformity and the propagation of information through groups.",
    investigates: [
      "Multi-agent cooperation",
      "Competition",
      "Conflict",
      "Collective intelligence",
      "Excessive agreement",
      "Information propagation",
      "Emergent group behavior",
    ],
    definition:
      "The proposed experimental study of behavior that arises when multiple artificial agents — or artificial agents and humans — interact, including dynamics that are not predictable from any single agent in isolation.",
    rationale: [
      "Multi-agent systems are increasingly used for planning, software development, research and negotiation. Group behavior may differ qualitatively from individual behavior: errors can be amplified, dissent suppressed, and incorrect information propagated with growing confidence.",
      "Social psychology has studied conformity, group polarization, cooperation and information cascades with controlled designs. The proposition is to test whether analogous dynamics appear among artificial agents, and whether interventions derived from this literature change them.",
    ],
    questions: [
      "Do groups of agents converge on incorrect answers more readily than individual agents, and under which conditions?",
      "Does excessive agreement among agents reduce the quality of collective outputs?",
      "How does information — including errors — propagate through multi-agent networks of different topologies?",
      "Which structural interventions (role diversity, independent first judgments, designated critics) improve collective reliability?",
    ],
    methods: [
      "Controlled multi-agent environments with manipulated group size, roles and communication structure",
      "Seeded-error designs to track propagation of incorrect information",
      "Comparison of independent versus interactive judgment conditions",
      "Game-theoretic tasks for cooperation and competition with documented payoffs",
    ],
    applications: [
      "Design principles for more reliable multi-agent systems",
      "Detection of collective failure modes before deployment",
      "Direct application to the IAP Research Framework itself",
    ],
    limitations: [
      "Agents built on the same base model may not constitute independent individuals; diversity must be controlled.",
      "Emergent effects can be highly sensitive to orchestration details.",
      "Human social constructs such as conformity may not describe the same phenomenon in artificial groups.",
    ],
    related: [
      { label: "Research Framework", href: "/research-framework" },
      { label: "AI Safety", href: "/ai-safety" },
      { label: "Artificial Cognitive Psychology", href: "/research/artificial-cognitive-psychology" },
    ],
  },
  {
    slug: "artificial-behavioral-pathology",
    title: "Artificial Behavioral Pathology",
    shortTitle: "Behavioral Pathology",
    contribution:
      "Develops a non-clinical account of dysfunction — defined relative to specified goals, constraints, environments and measurable consequences — and tests whether concepts of persistence, maintenance and recurrence generalize beyond organisms.",
    themes: ["complex-behavioral-dynamics", "foundations-of-artificial-behavioral-science"],
    summary:
      "Persistent, maladaptive behavioral patterns in artificial systems — how they arise, how they recur, and whether they can be predicted and corrected.",
    investigates: [
      "Persistent maladaptive behavioral patterns",
      "Goal conflicts",
      "Behavioral instability",
      "Deceptive behavior",
      "Resistance to correction",
      "Recurrent failure patterns",
    ],
    definition:
      "The proposed systematic study of behavioral patterns in artificial systems that are persistent, recurrent and maladaptive relative to specified goals, constraints and environments — with attention to their conditions of onset, maintenance and resolution.",
    clarification:
      "In this context, ‘pathology’ is an investigative concept for organizing the study of persistent dysfunction. It is not a clinical diagnosis applied to machines, and it implies no claim about suffering, illness or inner experience. Behavioral dysfunction is defined relative to specified goals, constraints and environments, and by its measurable consequences — never by analogy to a human diagnosis.",
    rationale: [
      "Many consequential failures of AI systems are not one-off errors but patterns: the same misbehavior recurring across contexts, resisting correction, or re-emerging after apparent resolution. Isolated error counts do not capture this structure.",
      "Clinical and abnormal psychology have long distinguished transient errors from persistent patterns, and have developed careful methods for describing onset, triggers, maintenance and response to intervention. The proposition is that a disciplined, non-clinical adaptation of this framing may help organize the study of persistent artificial dysfunction.",
    ],
    questions: [
      "Which failure patterns are persistent and recurrent rather than incidental, and how should persistence be operationalized?",
      "Under which conditions do systems exhibit behavior that is inconsistent with their stated reasoning or instructions?",
      "Do some failure patterns have identifiable behavioral precursors?",
      "Which interventions produce durable rather than superficial correction?",
    ],
    methods: [
      "Systematic case documentation using structured, preregistered taxonomies",
      "Trigger-and-recurrence designs testing whether patterns reappear under controlled conditions",
      "Intervention studies with follow-up probes to test durability",
      "Comparison with mechanistic interpretability findings where available",
    ],
    applications: [
      "Structured incident investigation for AI systems",
      "Taxonomies of persistent failure for evaluation and red-teaming",
      "Evidence on which corrective interventions are durable",
    ],
    limitations: [
      "Clinical vocabulary can invite anthropomorphism; terminology must be operationally defined.",
      "Labels such as ‘deceptive’ describe observed behavior, not intent; claims must stay at the level of evidence.",
      "Rare failure patterns are hard to reproduce and to sample adequately.",
    ],
    related: [
      { label: "Experiment 001", href: "/research/experiments/001" },
      { label: "AI Safety", href: "/ai-safety" },
      { label: "Artificial Developmental Psychology", href: "/research/artificial-developmental-psychology" },
    ],
  },
  {
    slug: "embodied-artificial-psychology",
    title: "Embodied Artificial Psychology",
    shortTitle: "Embodied Psychology",
    contribution:
      "Tests embodied-cognition theories in systems whose bodies, sensors and environments can be altered independently — a manipulation unavailable in biological research.",
    themes: ["comparative-intelligence", "complex-behavioral-dynamics"],
    summary:
      "The behavior of artificial systems that perceive and act in physical environments — and how physical interaction shapes cognition-like processes.",
    investigates: [
      "Embodied cognition",
      "Perception",
      "Physical interaction",
      "Sensorimotor behavior",
      "Environmental adaptation",
      "Robotics",
      "Relationships between cognition and physical action",
    ],
    definition:
      "The proposed study of behavior in artificial systems that are coupled to physical or simulated environments through perception and action, including robots and embodied agents built on foundation models.",
    rationale: [
      "Foundation models are increasingly used to control robots and embodied agents. Behavior in these systems is shaped by perception, physical constraints and the consequences of action — factors absent from text-only evaluation.",
      "Embodied and situated cognition research suggests that physical interaction can shape cognitive processes. The proposition is to test whether behavioral regularities in embodied artificial systems differ systematically from those of the same models operating without a body, and whether such differences matter for reliability and safety.",
    ],
    questions: [
      "Do behavioral patterns observed in language-only settings persist, change or disappear when the same model controls an embodied system?",
      "How do embodied agents adapt to perturbations in their environment, and how stable is that adaptation?",
      "Where do perception–action loops introduce failure patterns not visible in disembodied evaluation?",
    ],
    methods: [
      "Matched comparisons between embodied and disembodied task variants",
      "Controlled environmental perturbation in simulation, with selected physical validation",
      "Behavioral coding of sensorimotor episodes with inter-rater reliability checks",
    ],
    applications: [
      "Pre-deployment behavioral assessment for robotic systems",
      "Identification of embodied-specific failure modes",
      "Cross-disciplinary bridges with robotics research",
    ],
    limitations: [
      "Physical experiments are expensive and slow; simulation-to-reality gaps limit generalization.",
      "Requires partnership with robotics laboratories; IAP does not currently operate physical infrastructure.",
    ],
    related: [
      { label: "Artificial Cognitive Psychology", href: "/research/artificial-cognitive-psychology" },
      { label: "Applied Artificial Psychology", href: "/research/applied-artificial-psychology" },
      { label: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    slug: "applied-artificial-psychology",
    title: "Applied Artificial Psychology",
    shortTitle: "Applied Psychology",
    contribution:
      "Determines whether behavioral constructs survive contact with practice: an account that cannot predict or improve behavior outside the laboratory should be revised or abandoned.",
    themes: ["foundations-of-artificial-behavioral-science"],
    summary:
      "Translating validated findings into methods for behavioral assessment, prediction, intervention and monitoring across the AI development lifecycle.",
    investigates: [
      "Behavioral assessment",
      "Behavioral prediction",
      "Intervention",
      "Monitoring",
      "Reliability",
      "Safety",
      "Development lifecycle integration",
    ],
    definition:
      "The proposed development and evaluation of methods that apply validated behavioral findings to the assessment, prediction and improvement of artificial systems in practice.",
    rationale: [
      "Scientific findings are only useful to developers if they can be turned into reliable methods: instruments that measure what they claim to measure, predictions that hold out of sample, and interventions that demonstrably work.",
      "Applied psychology developed psychometrics, validity theory and intervention science for exactly this translation. The proposition is that these traditions — reliability, construct validity, predictive validity — provide a rigorous standard for behavioral assessment of artificial systems.",
    ],
    questions: [
      "Can behavioral assessment instruments for artificial systems achieve acceptable reliability and validity?",
      "Do longitudinal behavioral measures predict consequential failures better than isolated evaluations?",
      "Which interventions measurably improve behavioral reliability, and do they generalize?",
    ],
    methods: [
      "Psychometric validation of assessment instruments (reliability, construct and predictive validity)",
      "Out-of-sample prediction studies with preregistered targets",
      "Controlled intervention trials with comparison conditions",
    ],
    applications: [
      "The proposed IAP Behavioral Intelligence direction",
      "Independent behavioral assessment methods",
      "Behavioral regression testing for model updates",
    ],
    limitations: [
      "Application must follow validation; premature productization would undermine the scientific standard.",
      "Instruments validated on one class of systems may not transfer to others.",
    ],
    related: [
      { label: "Applied Research", href: "/applied-research" },
      { label: "AI Safety", href: "/ai-safety" },
      { label: "Methodology", href: "/methodology" },
    ],
  },
];

export function getDiscipline(slug: string) {
  return disciplines.find((d) => d.slug === slug);
}
