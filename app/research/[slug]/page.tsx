import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { disciplines, getDiscipline } from "@/content/disciplines";
import { pageMetadata } from "@/lib/metadata";
import { researchThemes } from "@/content/foundations";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return disciplines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDiscipline(slug);
  if (!d) return {};
  return pageMetadata({ title: d.title, description: d.summary, path: `/research/${d.slug}`, type: "article" });
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  );
}

export default async function DisciplinePage({ params }: { params: Params }) {
  const { slug } = await params;
  const d = getDiscipline(slug);
  if (!d) notFound();
  const idx = disciplines.findIndex((x) => x.slug === d.slug);
  const next = disciplines[(idx + 1) % disciplines.length];

  return (
    <>
      <PageHeader
        eyebrow="Proposed research discipline"
        title={d.title}
        lead={d.summary}
        crumbs={[
          { href: "/research", label: "Research" },
          { href: `/research/${d.slug}`, label: d.title },
        ]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Proposed research domain" />
        </div>
      </PageHeader>

      <Section labelledBy="definition">
        <div className="split">
          <h2 id="definition" style={{ fontSize: "var(--step-3)" }}>
            Definition
          </h2>
          <div className="prose">
            <p className="lead">{d.definition}</p>
            {d.clarification && <p className="notice">{d.clarification}</p>}
            <p className="small muted mt-1">
              This is a proposed research domain, not an established academic classification.
            </p>
            <h3 className="mt-2" style={{ fontSize: "var(--step-1)" }}>
              Areas of investigation
            </h3>
            <ul className="tag-list">
              {d.investigates.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="rationale">
        <div className="split">
          <h2 id="rationale" style={{ fontSize: "var(--step-3)" }}>
            Scientific rationale
          </h2>
          <div className="prose">
            {d.rationale.map((p) => (
              <p key={p.slice(0, 30)}>{p}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="contribution">
        <div className="split">
          <div>
            <span className="eyebrow">Beyond biology</span>
            <h2 id="contribution" style={{ fontSize: "var(--step-3)" }}>
              Contribution to behavioral science
            </h2>
          </div>
          <div className="prose">
            <p>{d.contribution}</p>
            <h3 className="mt-2" style={{ fontSize: "var(--step-1)" }}>
              Cross-disciplinary themes
            </h3>
            <ul className="tag-list">
              {researchThemes
                .filter((t) => d.themes.includes(t.id))
                .map((t) => (
                  <li key={t.id}>
                    <Link href={`/research#${t.id}`}>{t.name}</Link>
                  </li>
                ))}
            </ul>
            <p className="small muted mt-1 mb-0">
              The domain name borrows from an established field as a starting point. Constructs specific to artificial
              systems may replace borrowed ones where evidence supports them.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="details">
        <h2 id="details" className="visually-hidden">
          Research design
        </h2>
        <dl className="dl">
          <div>
            <dt>Research questions</dt>
            <dd>
              <ol style={{ paddingLeft: "1.2em", margin: 0 }}>
                {d.questions.map((q) => (
                  <li key={q} style={{ marginBottom: "0.5rem" }}>
                    {q}
                  </li>
                ))}
              </ol>
            </dd>
          </div>
          <div>
            <dt>Proposed experimental methodologies</dt>
            <dd>
              <List items={d.methods} />
            </dd>
          </div>
          <div>
            <dt>Potential applications</dt>
            <dd>
              <List items={d.applications} />
            </dd>
          </div>
          <div>
            <dt>Methodological limitations</dt>
            <dd>
              <List items={d.limitations} />
            </dd>
          </div>
          <div>
            <dt>Related research</dt>
            <dd>
              <ul className="tag-list" style={{ gap: "0.4rem 1.5rem" }}>
                {d.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href}>{r.label}</Link>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Section>

      <Section>
        <p className="mb-0">
          <span className="muted small">Next discipline</span>
          <br />
          <Link href={`/research/${next.slug}`} style={{ fontFamily: "var(--serif)", fontSize: "var(--step-2)" }}>
            {next.title} →
          </Link>
        </p>
      </Section>
    </>
  );
}
