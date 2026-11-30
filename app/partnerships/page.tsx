import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { timeline } from "@/content/program";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "An invitation to behavioral and technological scientists to investigate how behavioral science evolves in the presence of artificial intelligence: research collaboration, scientific advising and philanthropic support for IAP's proposed founding program.",
  path: "/partnerships",
});

const audiences = [
  "Experimental psychologists",
  "Clinical psychologists",
  "Behavioral scientists",
  "Cognitive scientists",
  "Neuroscientists",
  "Computational researchers",
  "AI researchers",
  "Robotics researchers",
  "Complex systems scientists",
  "Statisticians",
  "Philosophers",
  "Research universities",
  "Scientific foundations",
  "Philanthropic organizations",
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnerships"
        title="Building a New Scientific Discipline Together."
lead="An invitation to investigate how behavioral science evolves in the presence of artificial intelligence. IAP is seeking founding research partnerships, scientific advisors and philanthropic support from both the behavioral and the technological sciences."
        crumbs={[{ href: "/partnerships", label: "Partnerships" }]}
      />

      <Section labelledBy="invitation">
        <div className="split">
          <div>
            <span className="eyebrow">The invitation</span>
            <h2 id="invitation" style={{ fontSize: "var(--step-3)" }}>
              Two communities, one set of questions
            </h2>
          </div>
          <div className="prose">
            <p className="lead">
              For behavioral scientists, artificial systems are a new kind of subject and a new kind of experimental
              environment. For AI researchers, behavioral science offers methods for systems that are increasingly
              difficult to understand from their construction alone.
            </p>
            <p>
              The institute&rsquo;s questions — which behavioral principles are specific to biology, which may
              generalize, and which must be rebuilt — cannot be answered from either side alone. A field built by a
              single perspective would not deserve the name.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="who">
        <div className="split">
          <h2 id="who" style={{ fontSize: "var(--step-3)" }}>
            Who we hope to work with
          </h2>
          <div>
            <ul className="cols cols--2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {audiences.map((a) => (
                <li key={a} style={{ borderTop: "1px solid var(--rule)", padding: "0.7rem 1rem 0.7rem 0" }}>
                  {a}
                </li>
              ))}
            </ul>
            <p className="muted mt-2">
              Critics are as valuable as collaborators. Researchers who challenge the institute&rsquo;s founding
              propositions — including those who doubt that behavioral methods add anything to the study of AI, or that
              artificial systems can inform behavioral theory — are especially welcome to help design the tests.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="forms">
        <span className="eyebrow">Forms of participation</span>
        <h2 id="forms" style={{ fontSize: "var(--step-3)" }}>
          Three ways to participate
        </h2>
        <div className="cols cols--3 mt-2">
          <article className="col">
            <h3>Research collaboration</h3>
            <p className="muted">
              Co-design constructs and protocols, critique proposed experiments, run independent replications or bring
              expertise in embodied systems and multi-agent environments.
            </p>
          </article>
          <article className="col">
            <h3>Scientific advising</h3>
            <p className="muted">
              Help shape research governance, ethical oversight and methodological standards for a field that does not
              yet have them.
            </p>
          </article>
          <article className="col">
            <h3>Philanthropic support</h3>
            <p className="muted">
              Support foundational research that is independent of commercial interests, with transparent reporting of
              methods and outcomes — including negative ones.
            </p>
          </article>
        </div>
      </Section>

      <Section alt labelledBy="program">
        <div className="split mb-2">
          <div>
            <span className="eyebrow">Proposed founding research program</span>
            <h2 id="program" style={{ fontSize: "var(--step-3)" }}>
              Eighteen months
            </h2>
            <Status kind="proposed" label="Proposed — subject to funding" />
          </div>
          <p className="prose muted">
            This timeline is a proposal. Its scope and sequencing are subject to funding, scientific review and
            feasibility, and will change in response to what is learned along the way.
          </p>
        </div>
        <figure className="figure">
          <ol className="timeline" aria-label="Proposed 18-month founding research program">
            {timeline.map((t) => (
              <li key={t.months}>
                <span className="months">{t.months}</span>
                <h3>{t.title}</h3>
                <ul>
                  {t.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <figcaption>
            <strong>Fig. — Proposed founding program.</strong> Four phases: scientific foundations, research
            infrastructure, experimental investigation, and validation and dissemination.
          </figcaption>
        </figure>
      </Section>

      <Section labelledBy="independence">
        <div className="split">
          <div>
            <span className="eyebrow">Scientific independence</span>
            <h2 id="independence" style={{ fontSize: "var(--step-3)" }}>
              Independence and conflicts of interest
            </h2>
          </div>
          <div className="prose">
            <ul>
              <li>Funders and partners do not determine research questions, methods or conclusions.</li>
              <li>Results are published whatever their direction, including results unfavorable to a partner or to the institute&rsquo;s own propositions.</li>
              <li>Funding sources, partner relationships and any financial or professional interest relevant to a study will be disclosed alongside the work they concern.</li>
              <li>Researchers involved in building or selling a system under study will be identified, and the institute will seek independent replication of findings concerning that system.</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="act">
        <h2 id="act" style={{ fontSize: "var(--step-3)", maxWidth: "24ch" }}>
          Start a conversation with the institute.
        </h2>
        <div className="actions">
          <Link className="btn" href="/contact#collaboration">
            Become a Research Collaborator
          </Link>
          <Link className="btn btn--ghost" href="/contact#support">
            Support Foundational Research
          </Link>
          <Link className="arrow-link" href="/contact">
            Contact the Institute
          </Link>
        </div>
        <p className="small muted mt-2 prose">
          The institute does not currently list any organization as a funder, partner or supporter. Relationships will be
          published only once formally confirmed.
        </p>
      </Section>
    </>
  );
}
