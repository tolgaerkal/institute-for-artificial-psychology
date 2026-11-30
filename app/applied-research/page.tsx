import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { Lifecycle } from "@/components/diagrams/Lifecycle";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Applied Research",
  description:
    "IAP Behavioral Intelligence: a proposed applied research direction for integrating validated behavioral science into how AI systems are developed, evaluated and maintained. Not a commercial product.",
  path: "/applied-research",
});

const capabilities = [
  "Behavioral profiling",
  "Development-stage assessment",
  "Pre-deployment stress testing",
  "Longitudinal monitoring",
  "Behavioral anomaly detection",
  "Failure prediction",
  "Intervention testing",
  "Independent validation",
  "Behavioral regression testing",
];

export default function AppliedResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Applied research"
        title="IAP Behavioral Intelligence"
        lead="A proposed applied research and technology direction: integrating validated behavioral science into the way artificial intelligence systems are developed, evaluated and maintained."
        crumbs={[{ href: "/applied-research", label: "Applied Research" }]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Proposed research direction" />
          <Status kind="planned" label="Not an available product" />
        </div>
      </PageHeader>

      <Section labelledBy="lifecycle">
        <span className="eyebrow">The AI development lifecycle</span>
        <h2 id="lifecycle" style={{ fontSize: "var(--step-3)" }}>
          Behavior across the whole lifecycle
        </h2>
        <p className="prose muted mb-2">
          Behavioral assessment today is often concentrated in a pre-deployment evaluation phase. The proposal is a
          continuous layer running from design to improvement.
        </p>
        <Lifecycle />
      </Section>

      <Section alt labelledBy="capabilities">
        <div className="split">
          <div>
            <span className="eyebrow">Potential future capabilities</span>
            <h2 id="capabilities" style={{ fontSize: "var(--step-3)" }}>
              What could follow from validated science
            </h2>
            <p className="muted">
              Each capability depends on prior scientific validation. None is currently offered.
            </p>
          </div>
          <ul className="plain-list">
            {capabilities.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="diff">
        <div className="split">
          <h2 id="diff" style={{ fontSize: "var(--step-3)" }}>
            Not another observability tool
          </h2>
          <div className="prose">
            <p>
              Many tools already log, trace and evaluate AI agents. IAP does not propose to build another. Any
              distinctive value would have to come from the science underneath:
            </p>
            <ul>
              <li><strong>Scientifically validated constructs</strong> — measures shown to be reliable and valid.</li>
              <li><strong>Predictive measurements</strong> — demonstrated to forecast behavior out of sample.</li>
              <li><strong>Longitudinal behavioral data</strong> — collected under controlled, documented conditions.</li>
              <li><strong>Experimentally supported interventions</strong> — tested against comparison conditions.</li>
            </ul>
            <p>
              If the research does not produce these, there is no basis for an applied direction — and the institute
              will not pursue one.
            </p>
            <p>
              <Link className="arrow-link" href="/research/applied-artificial-psychology">
                Applied Artificial Psychology discipline
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
