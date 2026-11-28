import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { disciplines } from "@/content/disciplines";
import { abd, experiment001 } from "@/content/program";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Research",
  description:
    "Six proposed research disciplines of artificial psychology — cognitive, developmental, social, behavioral pathology, embodied and applied — and the founding program in Artificial Behavioral Dynamics.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Research disciplines and programs"
        lead="Six proposed research domains organize the institute’s agenda. They are working divisions for investigation — not established academic classifications — and will be revised as evidence accumulates."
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

      <Section alt labelledBy="disciplines">
        <span className="eyebrow">Proposed research disciplines</span>
        <h2 id="disciplines" style={{ fontSize: "var(--step-3)" }}>
          Six domains of investigation
        </h2>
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

      <Section labelledBy="cross">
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
