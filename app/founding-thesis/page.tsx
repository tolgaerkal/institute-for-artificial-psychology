import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { definition, foundingQuestions, propositions, thesisCriteria } from "@/content/foundations";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Founding Thesis",
  description:
    "The founding thesis of the Institute for Artificial Psychology: whether artificial intelligence requires a new psychology, how behavioral science must evolve beyond biology, and the criteria by which the thesis will be validated, revised or rejected.",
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
    title: "The relationship is reciprocal.",
    text: "Behavioral science offers methods for studying artificial systems; artificial systems offer new environments for testing behavioral theories. Results in either direction are informative — including results showing that a theory does not generalize beyond biology.",
  },
  {
    n: "7",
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
lead="The institute exists to investigate whether behavioral science can generate experimentally valid explanations, predictions and interventions for artificial behavior — and how behavioral science itself must evolve when intelligence is no longer studied only in biological systems."
        crumbs={[{ href: "/founding-thesis", label: "Founding Thesis" }]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Working thesis" />
        </div>
      </PageHeader>

      <Section labelledBy="propositions">
        <div className="split">
          <div>
            <span className="eyebrow">Foundations for investigation</span>
            <h2 id="propositions" style={{ fontSize: "var(--step-3)" }}>
              Two propositions
            </h2>
          </div>
          <div className="prose">
            {propositions.map((p) => (
              <div key={p.label} className="proposition">
                <span className="proposition__label">{p.label}</span>
                <blockquote className="principle">{p.text}</blockquote>
              </div>
            ))}
            <p className="notice">
              These propositions are starting points for investigation. They are not evidence that a new discipline is
              necessary; whether it is remains the question the institute was founded to test.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="questions">
        <div className="split">
          <div>
            <span className="eyebrow">Founding questions</span>
            <h2 id="questions" style={{ fontSize: "var(--step-3)" }}>
              Six questions the institute exists to answer
            </h2>
          </div>
          <ol className="qlist">
            {foundingQuestions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="definition">
        <div className="split">
          <div>
            <span className="eyebrow">Formal definition</span>
            <h2 id="definition" className="definition__term">
              Artificial psychology
            </h2>
            <p className="definition__pos">noun · a proposed scientific discipline</p>
            <Status kind="proposed" label="Proposed discipline" />
          </div>
          <div className="definition prose">
            <p className="lead">{definition.paragraphs[0]}</p>
            {definition.paragraphs.slice(1).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="notice">{definition.status}</p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="claims">
        <span className="eyebrow">The working thesis</span>
        <h2 id="claims" style={{ fontSize: "var(--step-3)" }}>
          Seven claims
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

      <Section labelledBy="not">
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
              <li>That artificial psychology is already a recognized, independent academic discipline.</li>
              <li>That biological and artificial intelligence share mechanisms, or that a unified theory of intelligent behavior exists.</li>
              <li>That behavioral similarity between artificial and biological systems implies mechanistic similarity.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="test">
        <span className="eyebrow">Explicit criteria</span>
        <h2 id="test" style={{ fontSize: "var(--step-3)" }}>
          How the thesis will be validated, revised or rejected
        </h2>
        <div className="cols cols--3 mt-2">
          {thesisCriteria.map((c) => (
            <article key={c.outcome} className="col">
              <h3 style={{ fontSize: "var(--step-1)" }}>{c.outcome}</h3>
              <p className="muted small">{c.text}</p>
            </article>
          ))}
        </div>
        <p className="prose">
          The same criteria apply to each construct, each research domain and the founding proposition as a whole. A
          rejection will be published with the same prominence as support.
        </p>
        <p>
          <Link className="arrow-link" href="/methodology">
            Scientific methodology
          </Link>
          <span className="muted"> &nbsp;·&nbsp; </span>
          <Link className="arrow-link" href="/scientific-foundations">
            Scientific foundations
          </Link>
          <span className="muted"> &nbsp;·&nbsp; </span>
          <Link className="arrow-link" href="/research/experiments/001">
            Experiment 001
          </Link>
        </p>
      </Section>
    </>
  );
}
