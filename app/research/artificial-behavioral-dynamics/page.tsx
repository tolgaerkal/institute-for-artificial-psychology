import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { abd, experiment001, missionQuestions } from "@/content/program";
import { EvidenceLadder } from "@/components/diagrams/EvidenceLadder";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Artificial Behavioral Dynamics",
  description:
    "The institute's proposed founding research program: can the behavioral history of an autonomous system predict its future behavior beyond isolated performance evaluations?",
  path: "/research/artificial-behavioral-dynamics",
  type: "article",
});

export default function ABDPage() {
  return (
    <>
      <PageHeader
        eyebrow="Founding research program"
        title={abd.title}
        lead={abd.question}
        crumbs={[
          { href: "/research", label: "Research" },
          { href: "/research/artificial-behavioral-dynamics", label: abd.title },
        ]}
      >
        <div className="status-row">
          <Status kind="proposed" label="Proposed program" />
          <Status kind="planned" label="No results yet" />
        </div>
      </PageHeader>

      <Section labelledBy="why">
        <div className="split">
          <h2 id="why" style={{ fontSize: "var(--step-3)" }}>
            Rationale
          </h2>
          <div className="prose">
            <p>
              Conventional evaluations frequently measure performance under specific conditions: a fixed set of tasks,
              administered once, to a system with no history. This is appropriate for stateless models answering
              independent queries.
            </p>
            <p>
              Persistent autonomous systems are different. They accumulate memory, operate over long horizons, receive
              feedback and adapt to their environments. Their behavior may develop context-dependent patterns across
              extended interaction histories — patterns that a single-point evaluation cannot observe.
            </p>
            <p className="notice">
              That behavioral history carries predictive information beyond isolated evaluation is a research
              hypothesis, not an established scientific conclusion. The program is designed so that it can fail.
            </p>
            <p>
              The program is also the institute&rsquo;s first test of its broader mission. Persistent agents are a case
              in which behavioral science&rsquo;s emphasis on history, feedback and consequences may matter — or may turn
              out to add nothing to a computational account.
            </p>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="comparison">
        <h2 id="comparison" style={{ fontSize: "var(--step-3)" }}>
          Two views of the same system
        </h2>
        <div className="cols cols--2 mt-2">
          <article className="col">
            <h3>Isolated evaluation</h3>
            <ul className="muted">
              <li>Single time point</li>
              <li>No interaction history</li>
              <li>Aggregate performance score</li>
              <li>Answers: what can this system do now?</li>
            </ul>
          </article>
          <article className="col">
            <h3>Behavioral dynamics (proposed)</h3>
            <ul className="muted">
              <li>Repeated measurement over time</li>
              <li>Controlled interaction and feedback histories</li>
              <li>Trajectories, persistence and recurrence</li>
              <li>Asks: does history predict what this system will do next?</li>
            </ul>
          </article>
        </div>
        <p className="small muted">
          The two are complementary. The program tests whether the second adds predictive value to the first.
        </p>
      </Section>

      <Section labelledBy="questions">
        <div className="split">
          <h2 id="questions" style={{ fontSize: "var(--step-3)" }}>
            Program questions
          </h2>
          <div className="prose">
            <ol>
              <li>Which behavioral measures can be reliably collected over long interaction histories?</li>
              <li>Do persistent agents show reproducible behavioral trajectories, and under which conditions?</li>
              <li>Do early behavioral measurements predict later consequential failures better than isolated evaluations?</li>
              <li>Which observed dynamics are fully explained by context, prompt design or memory implementation?</li>
              <li>Do findings generalize across model families and agent architectures?</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section alt labelledBy="mission">
        <div className="split">
          <div>
            <span className="eyebrow">Connection to the broader mission</span>
            <h2 id="mission" style={{ fontSize: "var(--step-3)" }}>
              What the founding experiment can investigate
            </h2>
          </div>
          <div>
            <dl className="dl">
              {missionQuestions.map((m) => (
                <div key={m.q}>
                  <dt>{m.q}</dt>
                  <dd>{m.why}</dd>
                </div>
              ))}
            </dl>
            <p className="small muted mt-1">
              These are questions the design could answer. No experimental results exist.
            </p>
          </div>
        </div>
      </Section>

      <Section labelledBy="evidence">
        <span className="eyebrow">Evidence status</span>
        <h2 id="evidence" style={{ fontSize: "var(--step-3)" }}>
          Where the program stands
        </h2>
        <EvidenceLadder current="planned" subject="Artificial Behavioral Dynamics" />
      </Section>

      <Section alt labelledBy="first">
        <div className="split">
          <div>
            <span className="eyebrow">First proposed study</span>
            <h2 id="first" style={{ fontSize: "var(--step-3)" }}>
              Experiment {experiment001.id}
            </h2>
          </div>
          <div className="prose">
            <h3>{experiment001.title}</h3>
            <p>{experiment001.objective}</p>
            <p>
              <Link className="btn" href="/research/experiments/001">
                View the experimental design
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
