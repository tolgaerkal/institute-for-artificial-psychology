import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { GeneralScience } from "@/components/diagrams/GeneralScience";
import { fields, references } from "@/content/foundations";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Foundations of Artificial Psychology",
  description:
    "How artificial psychology relates to experimental psychology, cognitive science, comparative cognition, machine behavior, machine psychology, cybernetics, artificial life, complex systems, embodied cognition, robotics, philosophy of mind and AI interpretability — with verified references.",
  path: "/scientific-foundations",
  type: "article",
});

const byId = new Map(references.map((r) => [r.id, r]));
const cited = references.filter((r) => fields.some((f) => f.refs.includes(r.id)) || r.id === "hagendorff2026");

function shortCite(id: string) {
  return byId.get(id)?.short ?? id;
}

export default function ScientificFoundationsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Foundations of Artificial Psychology",
          about: ["Artificial psychology", "Behavioral science", "Machine behavior", "Machine psychology"],
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          url: `${SITE_URL}/scientific-foundations`,
          citation: cited.map((r) => ({
            "@type": "ScholarlyArticle",
            name: r.title,
            sameAs: `https://doi.org/${r.doi}`,
          })),
        }}
      />
      <PageHeader
        eyebrow="Scientific foundations"
        title="Foundations of Artificial Psychology"
        lead="Artificial psychology is proposed at the meeting point of many established fields. This page sets out what it inherits from each, where it proposes new questions, and the prior work it builds on."
        crumbs={[{ href: "/scientific-foundations", label: "Scientific Foundations" }]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Proposed discipline" />
        </div>
      </PageHeader>

      <Section labelledBy="precedent">
        <div className="split">
          <div>
            <span className="eyebrow">Acknowledging precedent</span>
            <h2 id="precedent" style={{ fontSize: "var(--step-3)" }}>
              Not the first, and not yet a discipline.
            </h2>
          </div>
          <div className="prose">
            <p className="lead">
              The question of whether behavior can be studied across machines and organisms is as old as the
              digital computer. Cybernetics asked it in the 1940s; machine behavior and machine psychology ask it today.
            </p>
            <p>
              The Institute for Artificial Psychology is not the first institution to investigate artificial behavior,
              and artificial psychology is not a recognized independent academic discipline. It is a proposal: that a
              focused program — combining behavioral methods, longitudinal and multi-agent study, and an explicit
              question about what artificial systems imply for behavioral science itself — may be scientifically
              useful. Whether it is will be determined by evidence.
            </p>
            <p className="notice">
              References on this page are external literature. Their inclusion implies no endorsement of, collaboration
              with or affiliation to the institute by their authors or institutions.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="framework">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Conceptual framework</span>
            <h2 id="framework" style={{ fontSize: "var(--step-3)" }}>
              Toward a General Science of Intelligent Behavior
            </h2>
          </div>
          <p className="prose">
            The long-term aspiration is a science that can ask the same questions of biological and artificial
            intelligence while keeping their differences in view. It is an aspiration, not an existing theory.
          </p>
        </div>
        <GeneralScience />
      </Section>

      <Section labelledBy="fields">
        <span className="eyebrow">Relationships to other fields</span>
        <h2 id="fields" style={{ fontSize: "var(--step-3)" }}>
          Sixteen fields, and where artificial psychology proposes new questions
        </h2>
        <ul className="fields mt-2">
          {fields.map((f) => (
            <li key={f.name} className="field">
              <h3>{f.name}</h3>
              <div>
                <h4>Overlap</h4>
                <p>{f.overlap}</p>
              </div>
              <div>
                <h4>New questions proposed</h4>
                <p>{f.proposes}</p>
                {f.refs.length > 0 && (
                  <p className="field__refs mb-0">
                    See:{" "}
                    {f.refs.map((id, i) => (
                      <span key={id}>
                        {i > 0 && "; "}
                        <a href={`#ref-${id}`}>{shortCite(id)}</a>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section alt labelledBy="refs">
        <div className="split">
          <div>
            <span className="eyebrow">References</span>
            <h2 id="refs" style={{ fontSize: "var(--step-3)" }}>
              Intellectual precedents
            </h2>
            <p className="small muted">
              Every reference was checked against its DOI registry record (Crossref, or DataCite for arXiv). A
              selection, not a complete bibliography.
            </p>
          </div>
          <ol className="reflist">
            {cited.map((r) => (
              <li key={r.id} id={`ref-${r.id}`}>
                {r.cite} {r.title}. <em>{r.venue}</em>.{" "}
                <a href={`https://doi.org/${r.doi}`} rel="noopener noreferrer" target="_blank">
                  https://doi.org/{r.doi}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section labelledBy="next">
        <div className="split split--wide-left">
          <p className="lead mb-0" id="next">
            Researchers in any of these fields who see overlap the institute has missed — or precedent it has not
            acknowledged — are invited to say so.
          </p>
          <div className="actions" style={{ marginTop: 0 }}>
            <Link className="btn" href="/partnerships">
              Become a Research Collaborator
            </Link>
            <Link className="btn btn--ghost" href="/publications">
              Research library
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
