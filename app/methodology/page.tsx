import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Chain } from "@/components/diagrams/Chain";
import { methodChain, methodologyPrinciples } from "@/content/institute";
import { pageMetadata } from "@/lib/metadata";
import { constructProcess, methodExtensions, operationalTerms } from "@/content/foundations";

export const metadata = pageMetadata({
  title: "Scientific Methodology",
  description:
    "How the Institute for Artificial Psychology intends to do science: construct validity, preregistration, replication and contamination controls, extended with cross-substrate comparison, longitudinal and dynamical analysis, causal intervention and an explicit process for developing new behavioral constructs.",
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Methodology"
        title="Rigor before vocabulary."
        lead="Psychological terminology must demonstrate explanatory or predictive value beyond relabeling computational behavior. The methodology is designed to test that — and to reject it where it fails."
        crumbs={[{ href: "/methodology", label: "Methodology" }]}
      />

      <Section alt labelledBy="principle">
        <h2 id="principle" className="visually-hidden">
          Guiding principle
        </h2>
        <blockquote className="principle" style={{ maxWidth: "26ch" }}>
          Psychology should be a source of hypotheses, not a predetermined explanation.
        </blockquote>
        <div className="prose mt-2">
          <p>
            Calling a model behavior “bias”, “resistance” or “development” explains nothing by itself. A psychological
            construct earns its place only if, once operationalized and measured, it predicts behavior in new
            conditions or supports interventions better than a simpler computational description. Where it does not,
            the construct should be abandoned.
          </p>
          <p>
            The institute must remain willing to invalidate its own foundational hypotheses — including the hypothesis
            that a psychology of artificial systems is useful at all.
          </p>
        </div>
      </Section>

      <Section labelledBy="chain">
        <span className="eyebrow">The methodological sequence</span>
        <h2 id="chain" style={{ fontSize: "var(--step-3)" }}>
          From observation to validation — or rejection.
        </h2>
        <figure className="figure mt-2">
          <Chain steps={methodChain} label="Methodological sequence" />
          <figcaption>
            <strong>Fig. — Methodological sequence.</strong> Observation → Construct → Hypothesis → Operationalization
            → Experiment → Evidence → Criticism → Replication → Validation or Rejection. Rejection is a valid terminal
            state, and criticism or failed replication can return work to any earlier step.
          </figcaption>
        </figure>
      </Section>

      <Section alt labelledBy="construct-process">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Developing new constructs</span>
            <h2 id="construct-process" style={{ fontSize: "var(--step-3)" }}>
              Terminology follows evidence.
            </h2>
          </div>
          <div className="prose">
            <p>
              Where existing constructs fail, artificial systems may require new ones. The institute applies an explicit
              process before any new behavioral construct is named, used in publications or built into instruments. A
              construct that cannot be operationalized, does not predict, or fails replication is reformulated or
              rejected.
            </p>
          </div>
        </div>
        <figure className="figure">
          <Chain steps={constructProcess} label="Process for developing new behavioral constructs" />
          <figcaption>
            <strong>Fig. — Construct development.</strong> Observation → Competing Explanations → Construct Formation →
            Operationalization → Experimentation → Prediction → Replication → Validation, Reformulation or Rejection.
            Scientific terminology follows experimental evidence rather than preceding it.
          </figcaption>
        </figure>
      </Section>

      <Section labelledBy="standards">
        <span className="eyebrow">Methodological standards</span>
        <h2 id="standards" style={{ fontSize: "var(--step-3)" }}>
          Sixteen commitments
        </h2>
        <dl className="dl mt-2">
          {methodologyPrinciples.map((p) => (
            <div key={p.name}>
              <dt>{p.name}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section alt labelledBy="extensions">
        <span className="eyebrow">Extended methodology</span>
        <h2 id="extensions" style={{ fontSize: "var(--step-3)" }}>
          Ten methods for a science beyond biology
        </h2>
        <p className="prose muted">
          The sixteen commitments above remain the foundation. Studying behavior across substrates, over time and in
          interacting systems requires these additional methods.
        </p>
        <dl className="dl mt-1">
          {methodExtensions.map((p) => (
            <div key={p.name}>
              <dt>{p.name}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section labelledBy="terms">
        <div className="split">
          <div>
            <span className="eyebrow">Operational constructs</span>
            <h2 id="terms" style={{ fontSize: "var(--step-3)" }}>
              How psychological terms are used
            </h2>
            <p className="muted small">
              Each term names a measurable research construct. None implies consciousness, feeling or a clinical
              condition.
            </p>
          </div>
          <dl className="dl">
            {operationalTerms.map((t) => (
              <div key={t.term}>
                <dt>{t.term}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section alt labelledBy="obs-mech">
        <div className="split">
          <h2 id="obs-mech" style={{ fontSize: "var(--step-3)" }}>
            Observation is not mechanism
          </h2>
          <div className="prose">
            <p>
              Behavioral experiments establish what a system does under specified conditions. They do not, by
              themselves, establish why at the level of internal computation. Two systems can produce identical behavior
              by different mechanisms; a human-like behavioral pattern does not imply human-like processing. Behavioral
              similarity is never treated as evidence of mechanistic similarity.
            </p>
            <p>
              The institute therefore reports behavioral findings as behavioral findings, and seeks comparison with
              mechanistic interpretability research wherever possible.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="negative">
        <div className="split">
          <h2 id="negative" style={{ fontSize: "var(--step-3)" }}>
            Negative results are results
          </h2>
          <div className="prose">
            <p>
              A hypothesis that fails under preregistered conditions is informative. So is a celebrated effect that does
              not replicate in a new model family, or a construct that turns out to measure prompt formatting. The
              institute’s publication structure includes dedicated categories for negative results and replication
              reports, and they will be published with the same prominence as positive findings.
            </p>
            <p>
              <Link className="arrow-link" href="/publications">
                Publication structure
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
