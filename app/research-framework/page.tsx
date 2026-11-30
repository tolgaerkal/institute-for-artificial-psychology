import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { ResearchArchitecture } from "@/components/diagrams/ResearchArchitecture";
import { DiscoveryCycle } from "@/components/diagrams/DiscoveryCycle";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Research Framework",
  description:
    "The IAP Research Framework: a proposed multi-agent scientific infrastructure combining autonomous research capabilities with human scientific governance, controlled experimentation and independent validation.",
  path: "/research-framework",
});

const supports = [
  "Scientific literature investigation",
  "Hypothesis generation",
  "Competing hypothesis development",
  "Experimental design",
  "Behavioral observation",
  "Computational simulation",
  "Statistical analysis",
  "Independent scientific criticism",
  "Replication",
  "Theory development",
  "Knowledge synthesis",
];

const agentRisks = [
  {
    name: "Correlated errors",
    text: "Agents built on similar models tend to fail in similar ways. Agreement among them can reflect a shared blind spot rather than a correct answer.",
  },
  {
    name: "Shared training data",
    text: "Agents trained on overlapping corpora may reproduce the same published claims, including incorrect ones, and may recognize benchmark material rather than reason about it.",
  },
  {
    name: "Excessive agreement",
    text: "Multi-agent discussion can converge on consensus too quickly. Critic roles are measured on whether they actually change conclusions.",
  },
  {
    name: "Circular validation",
    text: "An agent cannot validate work it, or a near-identical agent, produced. Validation requires independent data, different methods or human review.",
  },
  {
    name: "Confirmation bias",
    text: "Agents may favor evidence for the working hypothesis. Competing hypotheses are specified before analysis, and disconfirming analyses are required.",
  },
];

const recursiveQuestions = [
  "Do research agents exhibit confirmation bias?",
  "Do multi-agent research systems reinforce incorrect hypotheses?",
  "Does excessive agreement reduce scientific quality?",
  "Can research agents become resistant to contradictory evidence?",
  "Does persistent memory influence scientific judgment?",
  "Can research quality deteriorate through repeated interactions?",
  "Can scientific criticism and independent replication improve reliability?",
];

export default function ResearchFrameworkPage() {
  return (
    <>
      <PageHeader
        eyebrow="IAP Research Framework"
        title="Artificial Intelligence Investigating Artificial Intelligence."
        lead="The IAP Research Framework is a proposed multi-agent scientific infrastructure that combines autonomous research capabilities with human scientific governance, controlled experimentation and independent validation."
        crumbs={[{ href: "/research-framework", label: "Research Framework" }]}
      >
        <div className="status-row">
          <Status kind="conceptual" />
          <Status kind="proposed" label="Not operational" />
        </div>
      </PageHeader>

      <Section labelledBy="architecture">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Interactive research architecture</span>
            <h2 id="architecture" style={{ fontSize: "var(--step-3)" }}>
              Five layers, one direction of authority.
            </h2>
          </div>
          <div className="prose">
            <p>
              The framework is organized so that every action taken by an agent is traceable to a human decision, and
              every finding is traceable to raw data. Research subjects are only ever reached through controlled,
              instrumented environments.
            </p>
            <p className="notice">
              The agents described below are proposed architectural components. None is currently operational, and this
              page is not an interface to a functioning research platform.
            </p>
          </div>
        </div>
        <ResearchArchitecture />
      </Section>

      <Section alt labelledBy="cycle">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Scientific discovery cycle</span>
            <h2 id="cycle" style={{ fontSize: "var(--step-3)" }}>
              Knowledge is earned, not generated.
            </h2>
          </div>
          <div className="prose">
            <p>
              Agents can propose patterns and hypotheses quickly. The framework deliberately slows the path to
              acceptance: a finding enters the Artificial Psychology Knowledge Repository only after it has been
              challenged, replicated and reviewed by human scientists. Rejected hypotheses and failed replications are
              recorded too.
            </p>
          </div>
        </div>
        <DiscoveryCycle />
      </Section>

      <Section labelledBy="recursive">
        <div className="split">
          <div>
            <span className="eyebrow">Recursive scientific investigation</span>
            <h2 id="recursive" style={{ fontSize: "var(--step-3)" }}>
              The Researcher as a Research Subject
            </h2>
          </div>
          <div className="prose">
            <p className="lead">
              The institute’s own research agents may become subjects of artificial psychology research.
            </p>
            <p>
              A multi-agent research system is itself a persistent, interacting, adaptive artificial system — exactly
              the kind of system the institute proposes to study. This creates an unusual opportunity to test whether
              artificial psychology produces useful insights about the systems that practice it. Potential questions
              include:
            </p>
            <ul className="plain-list">
              {recursiveQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
            <p className="notice mt-2">
              Recursive self-evaluation cannot replace independent external validation. A research system that studies
              itself is subject to the very biases it seeks to detect; external replication and human review remain the
              final arbiters.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="operating-model">
        <div className="split">
          <div>
            <span className="eyebrow">A proposed scientific operating model</span>
            <h2 id="operating-model" style={{ fontSize: "var(--step-3)" }}>
              More than a productivity tool
            </h2>
          </div>
          <div className="prose">
            <p className="lead">
              AI-native research is proposed here as a way of organizing science — who generates hypotheses, who
              criticizes them, who replicates — not merely as a way of doing existing work faster.
            </p>
            <p>The proposed infrastructure would support:</p>
            <ul className="tag-list">
              {supports.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-2">
              Human scientific authority is retained throughout: humans set research direction, conduct ethical review,
              approve experiments and publication, and remain accountable for every published claim. Whether this
              operating model produces better science than conventional practice is itself an open, testable question.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="independence">
        <div className="split">
          <div>
            <span className="eyebrow">Limits of agent-based research</span>
            <h2 id="independence" style={{ fontSize: "var(--step-3)" }}>
              Many agents are not many independent scientists.
            </h2>
          </div>
          <div>
            <dl className="dl">
              {agentRisks.map((x) => (
                <div key={x.name}>
                  <dt>{x.name}</dt>
                  <dd>{x.text}</dd>
                </div>
              ))}
            </dl>
            <p className="notice mt-2">
              Multiple agents agreeing does not constitute independent scientific replication. Replication requires
              independence of data, method and — for key findings — of the research team, which is why external
              replication by researchers outside the institute remains the standard.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="status">
        <span className="eyebrow">Framework status</span>
        <h2 id="status" style={{ fontSize: "var(--step-3)" }}>
          Where the framework stands
        </h2>
        <div className="cols cols--4 mt-2">
          <article className="col">
            <h3 style={{ fontSize: "var(--step-1)" }}>Conceptual architecture</h3>
            <p className="small muted">
              The layers, roles and governance relationships on this page are a design proposal, published to invite
              criticism.
            </p>
          </article>
          <article className="col">
            <h3 style={{ fontSize: "var(--step-1)" }}>Proposed research infrastructure</h3>
            <p className="small muted">
              No agents, environments or repository are currently operational. Construction is planned for months 4–6
              of the proposed founding program, subject to funding.
            </p>
          </article>
          <article className="col">
            <h3 style={{ fontSize: "var(--step-1)" }}>Development objectives</h3>
            <p className="small muted">
              Build a minimal orchestrator, a small set of agents for Experiment 001, controlled environments and
              reproducibility infrastructure — then study their reliability.
            </p>
          </article>
          <article className="col">
            <h3 style={{ fontSize: "var(--step-1)" }}>Scientific validation requirements</h3>
            <p className="small muted">
              Agent outputs must be shown to match human expert work on audited samples before any agent role is
              trusted with less oversight.
            </p>
          </article>
        </div>
        <p className="mt-1">
          <Link className="arrow-link" href="/partnerships">
            See the proposed 18-month program
          </Link>
        </p>
      </Section>
    </>
  );
}
