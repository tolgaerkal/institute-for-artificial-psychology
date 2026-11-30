/**
 * Publication library.
 * - kind "external": literature by other authors. Never implies endorsement or affiliation.
 * - All other kinds are IAP-authored. Add entries only when the document actually exists.
 * Do not list planned research as published research.
 */

export type PublicationKind =
  | "external"
  | "working-paper"
  | "research-proposal"
  | "experimental-protocol"
  | "preregistration"
  | "replication-report"
  | "negative-result"
  | "peer-reviewed";

export const publicationKinds: { kind: PublicationKind; label: string; description: string }[] = [
  { kind: "external", label: "External scientific literature", description: "Work by other researchers that informs the institute's agenda. Inclusion implies no endorsement or affiliation." },
  { kind: "working-paper", label: "Institutional working papers", description: "Pre-publication papers setting out IAP's conceptual and methodological positions." },
  { kind: "research-proposal", label: "Research proposals", description: "Proposed research programs, published to invite criticism before work begins." },
  { kind: "experimental-protocol", label: "Experimental protocols", description: "Detailed procedures sufficient for independent replication." },
  { kind: "preregistration", label: "Preregistered studies", description: "Hypotheses, designs and analysis plans registered before data collection." },
  { kind: "replication-report", label: "Replication reports", description: "Attempts to reproduce IAP and external findings, whatever the outcome." },
  { kind: "negative-result", label: "Negative results", description: "Hypotheses that failed, effects that did not replicate, methods that did not work." },
  { kind: "peer-reviewed", label: "Peer-reviewed publications", description: "IAP-authored work that has completed external peer review." },
];

export type Publication = {
  id: string;
  kind: PublicationKind;
  authors: string;
  year: number;
  title: string;
  venue: string;
  details?: string;
  doi?: string;
  url: string;
  date?: string;
  summary: string[];
  relevance: string[];
};

export const publications: Publication[] = [
  {
    id: "hagendorff-2026-machine-psychology",
    kind: "external",
    authors: "Hagendorff, T., Dasgupta, I., Binz, M., Chan, S. C. Y., Lampinen, A., Wang, J. X., Akata, Z., & Schulz, E.",
    year: 2026,
    title: "Machine psychology for language models",
    venue: "Science Advances",
    details: "12(44), eaec1912",
    doi: "10.1126/sciadv.aec1912",
    url: "https://doi.org/10.1126/sciadv.aec1912",
    date: "2026-10-28",
    summary: [
      "This open-access review argues that behavioral experiments inspired by psychology are a productive way to understand large language models. It characterizes machine psychology as studying model behavior at the input–output level through controlled experiments, drawing on psychological theories, paradigms or methods, with the aim of understanding behavior rather than ranking or optimizing performance.",
      "The authors stress that the approach adopts psychology's methodological logic — designing experiments that test hypotheses about computational regularities — rather than presupposing human psychological constructs in models.",
      "The review sets out methodological concerns that bear directly on this institute's work: training-data contamination, prompt sensitivity, the need to report the full model configuration, the gap between competence and observed performance, construct validity of human-designed tasks, and the unreliability of models' self-reports. It also discusses limitations, including the risk of anthropomorphism, the possibility that similar behavior arises from different mechanisms, replication difficulties with closed and rapidly changing models, and the complementary role of mechanistic interpretability.",
    ],
    relevance: [
      "Controlled behavioral experimentation as a primary method",
      "Psychological methodologies as sources of experimental design",
      "Construct validity as a central methodological requirement",
      "Experimental investigation of cognitive-like processes in language models",
      "Reporting standards for configuration and prompt sensitivity",
    ],
  },
];

/** Directions in which IAP seeks to contribute to and extend this research landscape. */
export const extensions = [
  { title: "Autonomous agents", text: "Moving from single-turn language model behavior to agents that plan, act and use tools over extended tasks." },
  { title: "Longitudinal behavior", text: "Studying how persistent systems change across long interaction histories rather than at a single point." },
  { title: "Multi-agent systems", text: "Investigating group-level dynamics that do not appear in any agent alone." },
  { title: "Embodied intelligence", text: "Extending behavioral study to systems that perceive and act in physical or simulated environments." },
  { title: "Recursive scientific investigation", text: "Treating IAP's own research agents as subjects of study." },
  { title: "Behavioral science beyond biology", text: "Asking what artificial systems reveal about which behavioral principles are specific to biological intelligence." },
  { title: "Validated interventions", text: "Testing whether behavioral findings can support interventions that demonstrably improve reliability." },
];
