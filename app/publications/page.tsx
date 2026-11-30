import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { JsonLd } from "@/components/JsonLd";
import { extensions, publicationKinds, publications } from "@/content/publications";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Publications",
  description:
    "The research library of the Institute for Artificial Psychology: external scientific literature and the structure for institutional working papers, protocols, preregistrations, replications and negative results.",
  path: "/publications",
});

export default function PublicationsPage() {
  const external = publications.filter((p) => p.kind === "external");
  const internal = publications.filter((p) => p.kind !== "external");

  return (
    <>
      <JsonLd
        data={external.map((p) => ({
          "@context": "https://schema.org",
          "@type": "ScholarlyArticle",
          headline: p.title,
          author: p.authors,
          datePublished: p.date,
          isPartOf: { "@type": "Periodical", name: p.venue },
          sameAs: p.url,
        }))}
      />
      <PageHeader
        eyebrow="Publications"
        title="Scientific foundations and research library"
        lead="External literature that informs the institute’s work, clearly separated from materials authored by the institute."
        crumbs={[{ href: "/publications", label: "Publications" }]}
      />

      <Section labelledBy="external">
        <span className="eyebrow">External scientific literature</span>
        <h2 id="external" style={{ fontSize: "var(--step-3)" }}>
          Featured reference
        </h2>
        {external.map((p) => (
          <article key={p.id} className="feature-ref mt-2" aria-labelledby={`ref-${p.id}`}>
            <div className="status-row">
              <Status kind="external" />
              <span className="status status--external">Open access review</span>
            </div>
            <p className="ref__cite" id={`ref-${p.id}`}>
              {p.authors} ({p.year}). <em>{p.title}</em>. {p.venue}, {p.details}.
            </p>
            <p className="ref__doi">
              <a href={p.url} rel="noopener noreferrer" target="_blank">
                https://doi.org/{p.doi}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
            <div className="split mt-2">
              <div>
                <h3 style={{ fontSize: "var(--step-1)" }}>Summary</h3>
                <p className="small muted">Summary written by the institute; consult the original for authoritative content.</p>
              </div>
              <div className="prose">
                {p.summary.map((s) => (
                  <p key={s.slice(0, 30)}>{s}</p>
                ))}
              </div>
            </div>
            <div className="split mt-1">
              <h3 style={{ fontSize: "var(--step-1)" }}>Relevance to the institute</h3>
              <ul className="plain-list">
                {p.relevance.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <p className="notice mt-2">
              Cited as external literature. Its inclusion implies no endorsement of, collaboration with or affiliation to
              the Institute for Artificial Psychology by its authors or their institutions.
            </p>
          </article>
        ))}
      </Section>

      <Section alt labelledBy="extend">
        <div className="split">
          <div>
            <span className="eyebrow">Contribution</span>
            <h2 id="extend" style={{ fontSize: "var(--step-3)" }}>
              Where the institute seeks to contribute
            </h2>
            <p className="muted">
              IAP aims to contribute to and extend this emerging research landscape, particularly in directions beyond
              single-model language behavior.
            </p>
            <p>
              <Link className="arrow-link" href="/scientific-foundations">
                Intellectual precedents across sixteen fields
              </Link>
            </p>
          </div>
          <dl className="dl">
            {extensions.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section labelledBy="iap">
        <span className="eyebrow">Institutional publications</span>
        <h2 id="iap" style={{ fontSize: "var(--step-3)" }}>
          IAP-authored materials
        </h2>
        {internal.length === 0 && (
          <p className="notice mb-2">
            The institute has not yet published any working papers, protocols or studies. Planned research is described
            on the research pages and is not listed here until a document exists.
          </p>
        )}
        <div className="cols cols--4">
          {publicationKinds
            .filter((k) => k.kind !== "external")
            .map((k) => {
              const items = internal.filter((p) => p.kind === k.kind);
              return (
                <article key={k.kind} className="col">
                  <h3 style={{ fontSize: "var(--step-1)" }}>{k.label}</h3>
                  <p className="small muted">{k.description}</p>
                  <p className="small mb-0">
                    {items.length === 0 ? <span className="muted">None published yet.</span> : `${items.length} item(s)`}
                  </p>
                </article>
              );
            })}
        </div>
      </Section>
    </>
  );
}
