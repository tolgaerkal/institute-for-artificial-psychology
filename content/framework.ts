/**
 * IAP Research Framework — proposed architecture.
 * Every element below is a proposed architectural component, not an operational system.
 */

export type Layer = {
  id: string;
  number: number;
  title: string;
  description: string;
  items: string[];
};

export const layers: Layer[] = [
  {
    id: "governance",
    number: 1,
    title: "Human Scientific Governance",
    description:
      "Human researchers set direction, approve experiments, validate findings and remain accountable for everything the institute publishes.",
    items: [
      "Research direction",
      "Ethical oversight",
      "Experimental approval",
      "Scientific validation",
      "Resource governance",
      "Publication review",
    ],
  },
  {
    id: "orchestrator",
    number: 2,
    title: "Research Orchestrator",
    description:
      "Coordinates work among agents within the bounds set by governance, and routes work to human review at defined checkpoints.",
    items: [
      "Research objectives",
      "Experimental workflows",
      "Agent assignments",
      "Research priorities",
      "Dependencies",
      "Resource allocation",
      "Scientific review checkpoints",
    ],
  },
  {
    id: "agents",
    number: 3,
    title: "Specialized Research Agents",
    description:
      "Proposed agents with narrow scientific roles. Select an agent below to see its proposed specification.",
    items: [],
  },
  {
    id: "infrastructure",
    number: 4,
    title: "Experimental Infrastructure",
    description:
      "The controlled environments, data systems and records that make experiments reproducible and auditable.",
    items: [
      "Controlled experimental environments",
      "Cross-model testing",
      "Behavioral data collection",
      "Longitudinal experiments",
      "Statistical analysis",
      "Experimental configuration management",
      "Reproducibility infrastructure",
      "Structured scientific knowledge repository",
    ],
  },
  {
    id: "subjects",
    number: 5,
    title: "Research Subjects",
    description:
      "The artificial systems under investigation — accessed only through the controlled infrastructure above.",
    items: [
      "Foundation models",
      "Autonomous agents",
      "Multi-agent systems",
      "Embodied intelligent systems",
      "Robotics",
    ],
  },
];

export type Agent = {
  id: string;
  name: string;
  purpose: string;
  inputs: string[];
  responsibilities: string[];
  outputs: string[];
  dependencies: string[];
  constraints: string[];
  oversight: string;
};

export const agents: Agent[] = [
  {
    id: "observer",
    name: "Behavioral Observer",
    purpose:
      "Systematically record and describe behavior of research subjects without premature interpretation, surfacing candidate patterns for study.",
    inputs: ["Interaction logs from controlled environments", "Observation protocols", "Behavioral coding schemes"],
    responsibilities: [
      "Apply predefined coding schemes to behavioral records",
      "Flag recurring or anomalous patterns",
      "Separate description from interpretation in all records",
    ],
    outputs: ["Structured behavioral observations", "Candidate patterns with supporting examples"],
    dependencies: ["Experimental Infrastructure", "Theorist", "Scientific Critic"],
    constraints: [
      "Coding reliability must be checked against human coders",
      "Must not infer intent or internal states from behavior",
    ],
    oversight: "Coding schemes approved by human researchers; samples audited for coding reliability.",
  },
  {
    id: "theorist",
    name: "Theorist",
    purpose:
      "Translate observed patterns into explicit, falsifiable hypotheses — always alongside competing explanations, including purely computational ones.",
    inputs: ["Structured observations", "Literature summaries", "Prior validated findings"],
    responsibilities: [
      "Formulate hypotheses with explicit predictions",
      "Generate competing and null explanations",
      "Propose operational definitions of constructs",
    ],
    outputs: ["Hypothesis specifications", "Competing-explanation sets", "Draft construct definitions"],
    dependencies: ["Behavioral Observer", "Literature Research Agent", "Scientific Critic"],
    constraints: [
      "Every hypothesis must state what result would falsify it",
      "Psychological framing must be justified, not assumed",
    ],
    oversight: "Hypotheses enter experimentation only after human review and approval.",
  },
  {
    id: "cognitive",
    name: "Cognitive Research Agent",
    purpose:
      "Design and adapt paradigms for studying reasoning, decision-making, calibration and metacognition in artificial systems.",
    inputs: ["Approved hypotheses", "Cognitive paradigm library", "Contamination analyses"],
    responsibilities: [
      "Adapt paradigms with novel stimuli",
      "Specify manipulations and control conditions",
      "Document prompt and configuration variants",
    ],
    outputs: ["Experimental designs", "Stimulus sets", "Robustness-check plans"],
    dependencies: ["Theorist", "Experimentalist"],
    constraints: ["Stimuli must be screened for training-data contamination", "Designs must include prompt-variation checks"],
    oversight: "Designs reviewed by researchers with cognitive-science expertise.",
  },
  {
    id: "developmental",
    name: "Developmental Research Agent",
    purpose:
      "Design longitudinal studies of how persistent systems change with memory, interaction history and feedback.",
    inputs: ["Approved hypotheses", "Agent memory configurations", "Interaction-history protocols"],
    responsibilities: [
      "Specify controlled exposure histories",
      "Define probe schedules and reset conditions",
      "Track model and environment versions across study duration",
    ],
    outputs: ["Longitudinal study designs", "Probe schedules", "Version-control plans"],
    dependencies: ["Theorist", "Experimentalist", "Experimental Infrastructure"],
    constraints: ["Must separate stored state from model behavior via ablation", "Must plan for mid-study model changes"],
    oversight: "Long-running studies require human approval and periodic review.",
  },
  {
    id: "social",
    name: "Social Behavior Research Agent",
    purpose:
      "Design studies of multi-agent interaction: cooperation, conflict, conformity and information propagation.",
    inputs: ["Approved hypotheses", "Multi-agent environment specifications"],
    responsibilities: [
      "Specify group composition, roles and communication topology",
      "Design seeded-error and independence conditions",
      "Define group-level outcome measures",
    ],
    outputs: ["Multi-agent study designs", "Group-level measurement plans"],
    dependencies: ["Theorist", "Experimentalist"],
    constraints: ["Must control for shared base-model effects", "Must document orchestration details fully"],
    oversight: "Designs reviewed by human researchers before execution.",
  },
  {
    id: "experimentalist",
    name: "Experimentalist",
    purpose:
      "Execute approved experiments exactly as specified, with complete logging of configuration, randomization and data.",
    inputs: ["Approved and preregistered designs", "Experimental environments", "Subject configurations"],
    responsibilities: [
      "Run experiments under controlled conditions",
      "Record full configuration and sampling parameters",
      "Report deviations from protocol",
    ],
    outputs: ["Raw behavioral datasets", "Configuration records", "Deviation reports"],
    dependencies: ["Domain research agents", "Experimental Infrastructure"],
    constraints: ["Cannot modify a design after approval without new review", "No analysis during data collection"],
    oversight: "Execution only after human approval; deviations escalated to researchers.",
  },
  {
    id: "assessment",
    name: "Behavioral Assessment Agent",
    purpose:
      "Develop and evaluate behavioral measures, checking their reliability and validity before they are used to support claims.",
    inputs: ["Datasets", "Candidate measures", "Validation criteria"],
    responsibilities: [
      "Compute reliability estimates",
      "Test convergent and discriminant validity",
      "Flag measures that fail validation",
    ],
    outputs: ["Measurement validation reports", "Validated instruments"],
    dependencies: ["Experimentalist", "Scientific Critic"],
    constraints: ["Measures cannot be used for claims until validated", "Must report failed validations"],
    oversight: "Validation reports reviewed by human methodologists.",
  },
  {
    id: "intervention",
    name: "Intervention Agent",
    purpose:
      "Propose and test interventions intended to improve behavioral reliability, with comparison conditions and follow-up.",
    inputs: ["Validated findings", "Validated measures", "Intervention hypotheses"],
    responsibilities: [
      "Design interventions with control conditions",
      "Specify durability and generalization tests",
      "Report null and adverse effects",
    ],
    outputs: ["Intervention trial designs", "Intervention effect reports"],
    dependencies: ["Behavioral Assessment Agent", "Experimentalist", "Replication Agent"],
    constraints: ["Interventions tested only in controlled environments", "Must test for side effects"],
    oversight: "Every intervention trial requires explicit human approval.",
  },
  {
    id: "critic",
    name: "Scientific Critic",
    purpose:
      "Challenge hypotheses, designs, analyses and conclusions — independently of the agents that produced them.",
    inputs: ["Hypotheses", "Designs", "Analyses", "Draft findings"],
    responsibilities: [
      "Identify confounds and alternative explanations",
      "Check statistical and inferential validity",
      "Test whether psychological framing adds value over simpler explanations",
    ],
    outputs: ["Critical reviews", "Required-revision lists", "Unresolved-objection records"],
    dependencies: ["All research agents"],
    constraints: [
      "Must operate with independent configuration to limit shared bias",
      "Cannot be overruled by other agents — only by human reviewers",
    ],
    oversight: "Unresolved objections are escalated to human researchers.",
  },
  {
    id: "replication",
    name: "Replication Agent",
    purpose:
      "Independently re-run experiments from documentation alone, across models and configurations, to test whether findings hold.",
    inputs: ["Published protocols", "Configuration records", "Original datasets"],
    responsibilities: [
      "Reproduce analyses from raw data",
      "Replicate experiments in new configurations and model families",
      "Report replication failures with equal prominence",
    ],
    outputs: ["Replication reports", "Generalization assessments"],
    dependencies: ["Experimental Infrastructure", "Experimentalist records"],
    constraints: ["Must not share state with the original experiment's agents", "Cannot replace external human replication"],
    oversight: "Replication outcomes reviewed by humans; external replication sought for key findings.",
  },
  {
    id: "literature",
    name: "Literature Research Agent",
    purpose:
      "Map relevant literature across psychology, machine learning, interpretability and safety, with verifiable citations.",
    inputs: ["Research questions", "Bibliographic databases"],
    responsibilities: [
      "Identify prior work and competing findings",
      "Summarize methods and limitations",
      "Detect when a hypothesis is already tested or refuted",
    ],
    outputs: ["Literature maps", "Verified citation sets", "Prior-evidence summaries"],
    dependencies: ["Theorist", "Scientific Critic"],
    constraints: ["Every citation must be verified against its source", "Must not fabricate or paraphrase as quotation"],
    oversight: "Citations spot-checked by human researchers before use in publications.",
  },
];

export type Stage = {
  id: string;
  name: string;
  purpose: string;
  methodology: string;
  outputs: string;
  validation: string;
};

export const stages: Stage[] = [
  {
    id: "observe",
    name: "Observe",
    purpose: "Describe behavior systematically before explaining it.",
    methodology: "Structured observation in controlled environments using predefined coding schemes.",
    outputs: "Documented behavioral patterns with representative examples.",
    validation: "Inter-rater reliability between agent and human coding on sampled records.",
  },
  {
    id: "hypothesize",
    name: "Hypothesize",
    purpose: "Turn patterns into testable claims, alongside competing explanations.",
    methodology: "Explicit predictions, operational definitions and falsification criteria; computational null explanations included.",
    outputs: "Preregistrable hypothesis specifications.",
    validation: "Human review of hypotheses and their falsifiability before approval.",
  },
  {
    id: "experiment",
    name: "Experiment",
    purpose: "Test hypotheses under controlled conditions.",
    methodology: "Preregistered designs with control conditions, randomization and full configuration logging.",
    outputs: "Raw datasets, configuration records and deviation reports.",
    validation: "Protocol adherence audit; human approval before execution.",
  },
  {
    id: "analyze",
    name: "Analyze",
    purpose: "Determine what the data support — and what they do not.",
    methodology: "Preregistered analyses first; exploratory analyses labeled as such.",
    outputs: "Statistical reports with effect sizes, uncertainty and robustness checks.",
    validation: "Independent reproduction of analyses from raw data.",
  },
  {
    id: "challenge",
    name: "Challenge",
    purpose: "Attempt to defeat the finding before accepting it.",
    methodology: "Structured criticism of confounds, alternative explanations and construct validity.",
    outputs: "Critical review and record of resolved and unresolved objections.",
    validation: "Unresolved objections escalated to human researchers.",
  },
  {
    id: "replicate",
    name: "Replicate",
    purpose: "Establish whether a finding holds beyond its original conditions.",
    methodology: "Independent re-runs across model families, configurations and, for key findings, external teams.",
    outputs: "Replication and generalization reports, including failures.",
    validation: "Findings enter the repository only after replication and human scientific review.",
  },
];
