import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { disciplines } from "@/content/disciplines";
import { abd, experiment001 } from "@/content/program";
import { pageMetadata } from "@/lib/metadata";
import { researchThemes } from "@/content/foundations";
import { SystemClasses } from "@/components/diagrams/SystemClasses";
import { ConstructTable } from "@/components/diagrams/ConstructTable";

export const metadata = pageMetadata({
  title: "Research",
  description:
    "Six proposed research domains, three cross-disciplinary themes and the founding program of the Institute for Artificial Psychology — and how each contributes to the evolution of behavioral science beyond biology.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research disciplines and programs"
        lead="Six proposed research domains and three cross-disciplinary themes organize the institute’s agenda. They are working divisions for investigation — not established academic classifications — and will be revised as evidence accumulates."
        crumbs={[{ href: "/research", label: "Research" }]}
      />

      <Section labelledBy="program">
        <div className="split">
          <div>
            <span className="eyebrow">Founding program</span>
            <h2 id="program" style={{ fontSize: "var(--step-3)" }}>
              <Link href="/research/artificial-behavioral-dynamics" style={{ color: "inherit" }}>
                {abd.title}
              </Link>
            </h2>
            <Status kind="proposed" />
          </div>
          <div className="prose">
            <p className="lead">{abd.question}</p>
            <p>
              The founding program draws on several disciplines at once — developmental (history and memory),
              pathology (persistent patterns), cognitive (context sensitivity) and applied (prediction). Its first
              proposed study is{" "}
              <Link href="/research/experiments/001">
                Experiment {experiment001.id} — {experiment001.title}
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="systems">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">The objects of study</span>
            <h2 id="systems" style={{ fontSize: "var(--step-3)" }}>
              The increasing complexity of artificial systems
            </h2>
          </div>
          <div className="prose">
            <p>
              Artificial systems now differ not only in scale but in kind of behavior. Persistence, autonomy,
              interaction and coupling to an environment each introduce questions that a single evaluation of a single
              model cannot ask — and create feedback loops through which past behavior shapes what comes next.
            </p>
          </div>
        </div>
        <SystemClasses />
      </Section>

      <Section labelledBy="disciplines">
        <span className="eyebrow">Proposed research disciplines</span>
        <h2 id="disciplines" style={{ fontSize: "var(--step-3)" }}>
          Six domains of investigation
        </h2>
        <p className="prose muted">
          Domain names borrow from established fields as starting points for hypotheses, not as a commitment to human
          psychological categories. Each domain is reviewed for what it contributes to behavioral science as a whole, and
          constructs specific to artificial systems are permitted to emerge from experimental evidence.
        </p>
        <div className="mt-2">
          {disciplines.map((d, i) => (
            <article key={d.slug} className="arch__layer" style={{ paddingBlock: "1.75rem" }}>
              <div>
                <span className="num" style={{ fontFamily: "var(--serif)", color: "var(--bronze-ink)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 style={{ marginTop: "0.35rem" }}>
                  <Link href={`/research/${d.slug}`} style={{ color: "var(--ink)" }}>
                    {d.title}
                  </Link>
                </h3>
              </div>
              <div>
                <p>{d.summary}</p>
                <p className="small muted">
                  <strong style={{ color: "var(--ink)", fontWeight: 600 }}>Contribution to behavioral science.</strong>{" "}
                  {d.contribution}
                </p>
                <ul className="tag-list">
                  {d.investigates.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="mt-1 mb-0">
                  <Link className="arrow-link" href={`/research/${d.slug}`}>
                    <span className="visually-hidden">{d.title}: </span>Definition, questions and methods
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section alt id="themes" labelledBy="themes-title">
        <span className="eyebrow">Cross-disciplinary research themes</span>
        <h2 id="themes-title" style={{ fontSize: "var(--step-3)", maxWidth: "26ch" }}>
          Three themes that run through every domain
        </h2>
        <p className="prose muted">
          Rather than adding departments, three themes cut across all six domains. They carry the institute&rsquo;s
          broader mission: investigating where behavioral science holds, where it must change, and where artificial
          systems require constructs of their own.
        </p>
        <div className="cols cols--3 mt-2">
          {researchThemes.map((t, i) => (
            <article key={t.id} id={t.id} className="col">
              <span className="theme-num">Theme {["i", "ii", "iii"][i]}.</span>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              <p className="small muted mb-0">{t.detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="translations">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Evolving behavioral science concepts</span>
            <h2 id="translations" style={{ fontSize: "var(--step-3)" }}>
              From Biological Constructs to Artificial Behavioral Science
            </h2>
          </div>
          <div className="prose">
            <p>
              Established research areas suggest questions that can be asked of artificial systems. The translations
              below are research hypotheses and conceptual translations — not established psychological equivalences. A
              goal structure is not a motive; a stable behavioral pattern is not a personality.
            </p>
            <p>
              For each, the research question is whether the traditional construct should be retained, reformulated,
              replaced or rejected.
            </p>
          </div>
        </div>
        <ConstructTable />
      </Section>

      <Section alt labelledBy="cross">
        <div className="split">
          <h2 id="cross" style={{ fontSize: "var(--step-3)" }}>
            Cross-cutting commitments
          </h2>
          <div className="prose">
            <p>
              Each discipline shares the same methodological standards — preregistration, contamination controls,
              prompt-sensitivity checks, configuration transparency and competing explanations — and the same
              commitment to distinguishing behavioral observation from mechanistic explanation.
            </p>
            <p>
              <Link className="arrow-link" href="/methodology">
                Methodology
              </Link>
              <span className="muted"> &nbsp;·&nbsp; </span>
              <Link className="arrow-link" href="/ai-safety">
                Artificial psychology and AI safety
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
