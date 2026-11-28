import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Founding Thesis",
  description:
    "The founding thesis of the Institute for Artificial Psychology: whether psychological and behavioral science methods can yield valid explanations, predictions and interventions for artificial behavior.",
  path: "/founding-thesis",
  type: "article",
});

const claims = [
  {
    n: "1",
    title: "Artificial behavior is a legitimate scientific object.",
    text: "Regardless of what underlies it, the observable behavior of artificial systems is reproducible, measurable and consequential. It can be studied with the same discipline applied to any other complex system.",
  },
  {
    n: "2",
    title: "Behavioral explanation may add something.",
    text: "Engineering and mechanistic accounts explain much of what models do. The thesis is that a behavioral level of description may capture regularities — across contexts, histories and model families — that are useful for prediction and intervention even when mechanisms remain incompletely understood. This is a hypothesis to be tested.",
  },
  {
    n: "3",
    title: "Psychology offers methods, not answers.",
    text: "Psychology’s value lies in its methods — experimental control, measurement validity, longitudinal design, competing hypotheses — not in the assumption that human constructs transfer. Every psychological term must earn its place by explaining or predicting something that simpler descriptions do not.",
  },
  {
    n: "4",
    title: "Time and interaction matter.",
    text: "Systems that persist, remember and interact may develop behavioral patterns invisible to single-point evaluation. Longitudinal and multi-agent study is therefore central rather than peripheral.",
  },
  {
    n: "5",
    title: "AI can help — under governance.",
    text: "Multi-agent research infrastructure may extend the scale and rigor of the investigation, provided humans direct it, validate it and remain accountable — and provided its own behavior is studied.",
  },
  {
    n: "6",
    title: "The thesis may be wrong.",
    text: "If behavioral constructs add no explanatory or predictive value, the correct conclusion is that artificial psychology is not a useful discipline. The institute commits to reporting that outcome if the evidence supports it.",
  },
];

export default function FoundingThesisPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Founding Thesis",
          about: "Artificial psychology",
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          url: `${SITE_URL}/founding-thesis`,
        }}
      />
      <PageHeader
        eyebrow="Founding thesis"
        title="Does artificial intelligence require a new psychology?"
        lead="The institute exists to investigate whether psychological and behavioral science methodologies can generate experimentally valid explanations, predictions and interventions for artificial behavior."
        crumbs={[{ href: "/founding-thesis", label: "Founding Thesis" }]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Working thesis" />
        </div>
      </PageHeader>

      <Section labelledBy="claims">
        <h2 id="claims" className="visually-hidden">
          Six claims
        </h2>
        <div className="cols cols--3">
          {claims.map((c) => (
            <article key={c.n} className="col">
              <span className="num">{c.n}.</span>
              <h3>{c.title}</h3>
              <p className="muted">{c.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section alt labelledBy="not">
        <div className="split">
          <h2 id="not" style={{ fontSize: "var(--step-3)" }}>
            What the thesis does not claim
          </h2>
          <div className="prose">
            <ul>
              <li>That artificial systems are conscious, sentient or have subjective experiences.</li>
              <li>That artificial systems have emotions or human psychological mechanisms.</li>
              <li>That human psychological constructs transfer directly to artificial systems.</li>
              <li>That artificial psychology should replace machine learning, interpretability, alignment or any other discipline.</li>
              <li>That a new psychology is necessarily required. That is the question, not the premise.</li>
              <li>That the institute is the first or only group to pursue psychological approaches to AI. It builds on an existing and growing literature.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="test">
        <div className="split">
          <h2 id="test" style={{ fontSize: "var(--step-3)" }}>
            How the thesis will be tested
          </h2>
          <div className="prose">
            <p>
              The thesis is supported to the extent that behavioral constructs, operationalized and measured in
              artificial systems, (a) show reliability and validity, (b) predict behavior out of sample better than
              simpler baselines, and (c) support interventions with measurable, durable effects. It is weakened to the
              extent that apparent effects reduce to prompt artifacts, contamination or conventional computational
              explanations with no added predictive value.
            </p>
            <p>
              <Link className="arrow-link" href="/methodology">
                Scientific methodology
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
