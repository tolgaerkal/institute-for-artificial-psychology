import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { InstitutionalArchitecture } from "@/components/diagrams/InstitutionalArchitecture";
import { ScienceCycle } from "@/components/diagrams/ScienceCycle";
import { governancePrinciples } from "@/content/institute";
import { ambitionLevels, definition, foundingPrinciples } from "@/content/foundations";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About the Institute",
  description:
    "The Institute for Artificial Psychology: its definition of artificial psychology, its mission of advancing behavioral science beyond biology, five founding principles, and why it is independent, AI-native and governed by human scientists.",
  path: "/about",
});

const reasons = [
  {
    q: "Why investigate artificial psychology?",
    a: [
      "Artificial systems now act autonomously, persist across sessions and interact with one another. Their behavior is increasingly consequential and increasingly difficult to anticipate from architecture or benchmark scores alone.",
      "Psychology and the behavioral sciences have spent more than a century developing methods for studying complex systems from the outside: controlled experiments, validated measurement, longitudinal designs and careful inference about unobserved processes. Whether those methods can generate valid explanations, predictions and interventions for artificial behavior is an open, testable question.",
      "The question also runs the other way. Behavioral theories were developed almost entirely on biological organisms. Artificial systems offer new experimental environments — systems that can be copied, reset and varied one factor at a time — in which those theories can be tested, extended or shown not to generalize.",
    ],
  },
  {
    q: "Why an independent, interdisciplinary initiative?",
    a: [
      "The relevant expertise is distributed: machine learning, experimental and clinical psychology, cognitive science, neuroscience, interpretability, alignment, robotics and philosophy of mind. Few existing institutions bring these together around artificial behavior as a primary object of study.",
      "Independence matters because behavioral assessment of AI systems is most useful when it is not shaped by the commercial interests of those who build or sell them. The institute intends to complement — not replace — existing disciplines.",
    ],
  },
  {
    q: "Why AI-native scientific infrastructure?",
    a: [
      "The scale of the research problem — many models, many configurations, long interaction histories, many competing hypotheses — exceeds what small human teams can study by hand. A proposed multi-agent research infrastructure could help with observation, hypothesis formation, experimentation, criticism and replication.",
      "It also creates an unusual opportunity: the research agents themselves can be studied, providing a recursive test of whether artificial psychology yields useful insights about the systems that practice it.",
    ],
  },
  {
    q: "Why human scientific governance?",
    a: [
      "Agents can assist with science; they cannot be accountable for it. Humans set research direction, approve experiments, conduct ethical review, validate findings and take responsibility for publication.",
      "Automated systems are also subject to exactly the failure modes the institute studies — confirmation bias, excessive agreement, drift. Human governance and external replication are the safeguards against a research system that merely confirms itself.",
    ],
  },
  {
    q: "How will the institute challenge its own assumptions?",
    a: [
      "Every hypothesis is paired with competing explanations, including purely computational ones. Studies are preregistered. A dedicated critic role and independent replication are built into the research process, and negative results are published with the same prominence as positive ones.",
      "Most fundamentally, the institute treats its founding proposition — that a psychology of artificial systems is scientifically useful — as falsifiable. If the evidence does not support it, the institute should say so.",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An independent institution for a question that may define a discipline."
        lead="The Institute for Artificial Psychology is an independent, interdisciplinary, AI-native research institution dedicated to understanding artificial behavior and investigating how the foundations of behavioral science can evolve beyond biological intelligence."
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <Section id="definition" labelledBy="definition-title">
        <div className="split">
          <div>
            <span className="eyebrow">Formal definition</span>
            <h2 id="definition-title" className="definition__term">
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

      <Section alt labelledBy="levels">
        <span className="eyebrow">Three levels of institutional ambition</span>
        <h2 id="levels" style={{ fontSize: "var(--step-3)", maxWidth: "24ch" }}>
          A focused science within a broader mission.
        </h2>
        <div className="cols cols--3 levels mt-2">
          {ambitionLevels.map((l) => (
            <article key={l.title} className="col">
              <span className="levels__level">{l.level}</span>
              <h3>{l.title}</h3>
              <p className="muted small mb-0">{l.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="principles">
        <span className="eyebrow">Founding principles</span>
        <h2 id="principles" style={{ fontSize: "var(--step-3)" }}>
          Five principles
        </h2>
        <div className="cols cols--3 mt-2">
          {foundingPrinciples.map((p) => (
            <article key={p.n} className="col">
              <span className="num">Principle {p.n}</span>
              <h3 style={{ fontSize: "var(--step-1)" }}>{p.title}</h3>
              {p.text.map((t) => (
                <p key={t.slice(0, 24)} className="small muted">
                  {t}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>

      <Section alt labelledBy="proposition">
        <div className="split">
          <div>
            <span className="eyebrow">Founding proposition</span>
            <h2 id="proposition" style={{ fontSize: "var(--step-3)" }}>
              The institutional proposition
            </h2>
          </div>
          <div className="prose">
            <blockquote className="principle">
              An AI-native scientific institution dedicated to understanding artificial intelligence through artificial
              intelligence, under human scientific governance.
            </blockquote>
            <p className="mt-2">Its research scope includes:</p>
            <ul className="tag-list">
              {[
                "Large language models",
                "Foundation models",
                "Autonomous AI agents",
                "Persistent artificial systems",
                "Multi-agent systems",
                "Embodied intelligence",
                "Robotics",
                "Adaptive computational systems",
              ].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {reasons.map((r, i) => (
        <Section key={r.q} alt={i % 2 === 1} labelledBy={`reason-${i}`}>
          <div className="split">
            <h2 id={`reason-${i}`} style={{ fontSize: "var(--step-3)" }}>
              {r.q}
            </h2>
            <div className="prose">
              {r.a.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </Section>
      ))}

      <Section alt labelledBy="complement">
        <div className="split">
          <div>
            <span className="eyebrow">Relationship to other fields</span>
            <h2 id="complement" style={{ fontSize: "var(--step-3)" }}>
              A complement, not a replacement.
            </h2>
          </div>
          <div className="prose">
            <p>
              Artificial psychology is proposed as one perspective among many. It depends on, and should be tested
              against, the explanations offered by:
            </p>
            <ul className="tag-list">
              {[
                "Artificial intelligence",
                "Machine learning",
                "Cognitive science",
                "Computational neuroscience",
                "AI alignment",
                "Mechanistic interpretability",
                "Behavioral science",
                "AI evaluation",
                "Robotics",
                "Philosophy of mind",
              ].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="mt-2">
              Where mechanistic interpretability asks what computations inside a model produce a behavior, a behavioral
              approach asks which regularities in behavior are reliable, predictive and modifiable. The two are most
              useful when their findings can be compared.
            </p>
            <p>
              <Link className="arrow-link" href="/scientific-foundations">
                Foundations of Artificial Psychology: relationships and precedents
              </Link>
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="governance">
        <span className="eyebrow">Proposed governance principles</span>
        <h2 id="governance" style={{ maxWidth: "20ch" }}>
          Principles the institute intends to be held to.
        </h2>
        <div className="cols cols--4 mt-2">
          {governancePrinciples.map((g) => (
            <article key={g.name} className="col">
              <h3 style={{ fontSize: "var(--step-1)" }}>{g.name}</h3>
              <p className="small muted">{g.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section alt labelledBy="structure">
        <span className="eyebrow">Structure</span>
        <h2 id="structure" style={{ fontSize: "var(--step-3)" }}>
          One institution, four dimensions.
        </h2>
        <InstitutionalArchitecture />
        <div className="mt-3">
          <ScienceCycle />
        </div>
      </Section>

      <Section labelledBy="people">
        <div className="split">
          <div>
            <span className="eyebrow">People</span>
            <h2 id="people" style={{ fontSize: "var(--step-3)" }}>
              Leadership and advisors
            </h2>
          </div>
          <div className="prose">
            <p>
              The institute is in its founding stage. Information about its founders, scientific advisors and governance
              bodies will be published here once confirmed. The institute does not list individuals or affiliations that
              have not been formally confirmed.
            </p>
            <p>
              <Link className="arrow-link" href="/partnerships">
                Interested in advising or collaborating?
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
