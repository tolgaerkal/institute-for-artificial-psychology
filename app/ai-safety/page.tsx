import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Chain } from "@/components/diagrams/Chain";
import { theoryOfChange } from "@/content/institute";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Artificial Psychology and AI Safety",
  description:
    "Potential contributions of artificial psychology to AI safety research: behavioral precursors of misalignment, long-horizon behavior, multi-agent conflict and independent behavioral assessment.",
  path: "/ai-safety",
});

const contributions = [
  { name: "Behavioral precursors of misalignment", text: "Whether observable behavioral patterns precede more consequential failures, and whether they can be detected early." },
  { name: "Deceptive behavior", text: "Systematic study of conditions under which system outputs diverge from stated reasoning or instructions — described behaviorally, without attributing intent." },
  { name: "Goal conflicts", text: "How systems behave when instructions, objectives or feedback conflict, and whether resolution patterns are stable." },
  { name: "Behavioral instability", text: "Measurement of variability and sudden shifts in behavior across contexts, histories and minor perturbations." },
  { name: "Long-horizon autonomous behavior", text: "How behavior of agents operating over long periods differs from short-horizon evaluation." },
  { name: "Generalization failures", text: "Where behavior observed in evaluation fails to generalize to deployment conditions." },
  { name: "Multi-agent conflict", text: "Dynamics of competition, escalation and error propagation among interacting agents." },
  { name: "Loss-of-control risks", text: "Behavioral indicators relevant to reduced responsiveness to oversight and correction — the focus of Experiment 001." },
  { name: "Independent behavioral assessment", text: "Methods for third-party behavioral evaluation that do not depend on developers’ own testing." },
  { name: "AI incident investigation", text: "Structured approaches to investigating behavioral incidents, drawing on case-analysis methods from the behavioral sciences." },
];

export default function AISafetyPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI safety"
        title="Artificial Psychology and AI Safety"
        lead="AI safety is an important initial application of artificial psychology — not the entirety of the discipline. This page describes potential contributions, not demonstrated ones."
        crumbs={[{ href: "/ai-safety", label: "AI Safety" }]}
      />

      <Section labelledBy="contrib">
        <span className="eyebrow">Potential research contributions</span>
        <h2 id="contrib" style={{ fontSize: "var(--step-3)" }}>
          Where behavioral science may help
        </h2>
        <dl className="dl mt-2">
          {contributions.map((c) => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section alt labelledBy="toc">
        <span className="eyebrow">Proposed theory of change</span>
        <h2 id="toc" style={{ fontSize: "var(--step-3)" }}>
          A chain of conditions, each of which must hold.
        </h2>
        <figure className="figure mt-2">
          <Chain steps={theoryOfChange} label="Proposed theory of change" />
          <figcaption>
            <strong>Fig. — Proposed theory of change.</strong> Each link is a hypothesis. Risk reduction is possible
            only if understanding produces predictive assessment, assessment supports validated interventions, and those
            interventions are adopted in AI development.
          </figcaption>
        </figure>
        <p className="notice mt-2">
          Artificial psychology has not demonstrated any reduction in severe or catastrophic AI risk. The theory of
          change describes what would need to be true for such a contribution to occur.
        </p>
      </Section>

      <Section labelledBy="humility">
        <div className="split">
          <h2 id="humility" style={{ fontSize: "var(--step-3)" }}>
            Behavior and mechanism
          </h2>
          <div className="prose">
            <p>
              Safety-relevant behavior may arise from mechanisms that behavioral observation cannot see. A system that
              behaves reliably in every tested condition may still fail in an untested one, and a behavioral pattern
              labeled “deceptive” may have a mundane computational cause.
            </p>
            <p>
              Behavioral methods are therefore most useful alongside mechanistic interpretability, formal evaluation and
              alignment research — as one line of evidence among several, not as a substitute for any of them.
            </p>
            <p>
              <Link className="arrow-link" href="/research/artificial-behavioral-pathology">
                Artificial Behavioral Pathology
              </Link>
              <span className="muted"> &nbsp;·&nbsp; </span>
              <Link className="arrow-link" href="/research/experiments/001">
                Experiment 001
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
