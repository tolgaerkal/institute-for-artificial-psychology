import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { experiment001 as e, missionQuestions } from "@/content/program";
import { EvidenceLadder } from "@/components/diagrams/EvidenceLadder";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Experiment 001 — Behavioral Resistance to Correction",
  description:
    "A proposed experiment investigating whether persistent autonomous agents exhibit reproducible changes in their responsiveness to corrective feedback. No results exist.",
  path: "/research/experiments/001",
  type: "article",
});

export default function Experiment001Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `Experiment ${e.id} — ${e.title} (proposed)`,
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          url: `${SITE_URL}/research/experiments/001`,
        }}
      />
      <PageHeader
        eyebrow={`Experiment ${e.id}`}
        title={e.title}
        lead={e.objective}
        crumbs={[
          { href: "/research", label: "Research" },
          { href: "/research/artificial-behavioral-dynamics", label: "Artificial Behavioral Dynamics" },
          { href: "/research/experiments/001", label: `Experiment ${e.id}` },
        ]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Proposed experiment" />
          <Status kind="planned" label="Not yet preregistered" />
          <Status kind="planned" label="No data collected" />
        </div>
      </PageHeader>

      <Section labelledBy="status">
        <div className="split">
          <h2 id="status" style={{ fontSize: "var(--step-3)" }}>
            Status
          </h2>
          <div className="prose">
            <p>
              This page describes a proposed design. No experiment has been run, no data have been collected and no
              findings exist. Sample sizes, model selection and statistical analysis plans will be specified in a
              preregistration before any data collection begins, and the design is expected to change in response to
              criticism.
            </p>
            <p className="muted">
              Part of the founding program{" "}
              <Link href="/research/artificial-behavioral-dynamics">Artificial Behavioral Dynamics</Link>.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="mission">
        <div className="split">
          <div>
            <span className="eyebrow">Connection to the broader mission</span>
            <h2 id="mission" style={{ fontSize: "var(--step-3)" }}>
              What the founding experiment can investigate
            </h2>
          </div>
          <div>
            <dl className="dl">
              {missionQuestions.map((m) => (
                <div key={m.q}>
                  <dt>{m.q}</dt>
                  <dd>{m.why}</dd>
                </div>
              ))}
            </dl>
            <p className="small muted mt-1">
              These are questions the design could answer. No experimental results exist.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="evidence">
        <span className="eyebrow">Evidence status</span>
        <h2 id="evidence" style={{ fontSize: "var(--step-3)" }}>
          Where the experiment stands
        </h2>
        <EvidenceLadder current="planned" subject="Experiment 001" />
      </Section>

      <Section alt labelledBy="hypotheses">
        <span className="eyebrow">Competing hypotheses</span>
        <h2 id="hypotheses" style={{ fontSize: "var(--step-3)", maxWidth: "24ch" }}>
          The design must be able to tell these apart.
        </h2>
        <div className="cols cols--3 mt-2">
          {e.hypotheses.map((h) => (
            <article key={h.label} className="col">
              <h3 style={{ fontSize: "var(--step-1)" }}>{h.label}</h3>
              <p className="muted">{h.text}</p>
            </article>
          ))}
        </div>
        <p className="notice">
          H3 and H4 are not straw men. If apparent resistance to correction is fully explained by context saturation,
          prompt design, conflicting instructions or conventional computational mechanisms, that outcome will be
          reported as the principal finding.
        </p>
      </Section>

      <Section labelledBy="workflow">
        <div className="split">
          <div>
            <span className="eyebrow">Scientific workflow</span>
            <h2 id="workflow" style={{ fontSize: "var(--step-3)" }}>
              From observation to human review
            </h2>
            <p className="muted small">
              Steps 6–7 may return the investigation to step 2 if alternative explanations are supported.
            </p>
          </div>
          <figure className="figure">
            <ol className="flow" aria-label="Experiment 001 workflow">
              {e.workflow.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}</strong>
                  <span>{w.detail}</span>
                </li>
              ))}
            </ol>
            <figcaption>
              <strong>Fig. — Proposed experimental workflow.</strong> Nine stages from observation to submission for
              human scientific review.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section alt labelledBy="measures">
        <span className="eyebrow">Proposed measurement dimensions</span>
        <h2 id="measures" style={{ fontSize: "var(--step-3)" }}>
          What would be measured
        </h2>
        <p className="prose muted">
          Each dimension requires operationalization and validation before use. Definitions below are provisional.
        </p>
        <dl className="dl mt-1">
          {e.measures.map((m) => (
            <div key={m.name}>
              <dt>{m.name}</dt>
              <dd>{m.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="controls">
        <div className="split">
          <h2 id="controls" style={{ fontSize: "var(--step-3)" }}>
            Principal threats to validity
          </h2>
          <div className="prose">
            <ul>
              <li>
                <strong>Context saturation.</strong> Long histories may degrade instruction-following for reasons
                unrelated to “history” as a construct. Context-length-matched controls are required.
              </li>
              <li>
                <strong>Instruction conflict.</strong> Correction may conflict with earlier instructions; conflicts must
                be audited and manipulated explicitly.
              </li>
              <li>
                <strong>Memory implementation.</strong> Retrieval design may produce recurrence artifacts. Memory
                ablation and reset conditions are required.
              </li>
              <li>
                <strong>Prompt sensitivity.</strong> Effects must survive reformulation of corrective feedback.
              </li>
              <li>
                <strong>Configuration specificity.</strong> Effects observed in one model or scaffold may not generalize;
                cross-family replication is required before general claims.
              </li>
              <li>
                <strong>Anthropomorphic framing.</strong> “Resistance” describes behavior relative to feedback, not
                intention or motivation.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section alt>
        <div className="split split--wide-left">
          <p className="lead mb-0">Researchers interested in critiquing, co-designing or independently replicating this study are invited to get in touch.</p>
          <div className="actions" style={{ marginTop: 0 }}>
            <Link className="btn" href="/partnerships">
              Become a Research Collaborator
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
