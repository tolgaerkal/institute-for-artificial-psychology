import Link from "next/link";
import type { Metadata } from "next";
import { ConceptModel } from "@/components/diagrams/ConceptModel";
import { InstitutionalArchitecture } from "@/components/diagrams/InstitutionalArchitecture";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { publications } from "@/content/publications";
import { abd, experiment001 } from "@/content/program";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Understanding Artificial Intelligence on Its Own Terms",
    description:
      "The Institute for Artificial Psychology investigates the cognitive and behavioral dynamics of artificial intelligent systems through experimental science, agent-driven research and evidence-based interventions.",
    path: "/",
  }),
  title: { absolute: `${SITE_NAME} — Understanding Artificial Intelligence on Its Own Terms` },
};

const featured = publications[0];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">An AI-native research institution</span>
            <h1 id="hero-title">Understanding Artificial Intelligence on Its Own Terms.</h1>
            <p className="lead">
              As artificial intelligence evolves into autonomous, adaptive and interconnected systems, understanding its
              behavior becomes a scientific challenge in its own right.
            </p>
            <p className="muted" style={{ maxWidth: "38rem" }}>
              The Institute for Artificial Psychology investigates the cognitive and behavioral dynamics of artificial
              intelligent systems through experimental science, agent-driven research and evidence-based interventions.
            </p>
            <div className="actions">
              <Link href="/research" className="btn">
                Explore Our Research
              </Link>
              <Link href="/research-framework" className="btn btn--ghost">
                Discover the Research Framework
              </Link>
            </div>
          </div>
          <ConceptModel />
        </div>
      </section>

      {/* Foundational question */}
      <Section alt labelledBy="question">
        <span className="eyebrow">The foundational question</span>
        <h2 id="question" className="big-question">
          Does the emergence of artificial intelligence require the emergence of an entirely new psychology?
        </h2>
        <div className="split split--even">
          <div className="prose">
            <p>
              Artificial systems increasingly exhibit complex, context-dependent and adaptive patterns of behavior. The
              same model may reason carefully in one framing and fail in another; an agent with memory may behave
              differently after a hundred interactions than after one; groups of agents may converge on conclusions none
              would reach alone.
            </p>
            <p>
              Engineering and computational accounts explain a great deal of this. The open question is whether they
              could benefit from an additional, behavioral layer of explanation — one that identifies reproducible
              regularities, predicts behavior under new conditions and supports interventions that demonstrably work.
            </p>
          </div>
          <div className="prose">
            <p>
              The institute does not assume that the answer is yes. It treats the question as an empirical one. If
              behavioral constructs fail to add explanatory or predictive value beyond existing accounts, that is a
              legitimate and important result.
            </p>
            <p className="notice">
              Artificial psychology, as investigated here, makes no assumption that artificial systems possess
              consciousness, emotions, subjective experience or human psychological mechanisms.
            </p>
            <p className="mt-1">
              <Link className="arrow-link" href="/founding-thesis">
                Read the founding thesis
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Objectives */}
      <Section labelledBy="objectives">
        <span className="eyebrow">Three scientific objectives</span>
        <h2 id="objectives" className="visually-hidden">
          Three scientific objectives
        </h2>
        <div className="cols cols--3">
          <article className="col">
            <span className="num">i.</span>
            <h3>Explain</h3>
            <p>Investigate the mechanisms and conditions underlying artificial behavior.</p>
          </article>
          <article className="col">
            <span className="num">ii.</span>
            <h3>Predict</h3>
            <p>Identify reproducible behavioral patterns and potential precursors of consequential failures.</p>
          </article>
          <article className="col">
            <span className="num">iii.</span>
            <h3>Intervene</h3>
            <p>Develop and experimentally validate methods for improving behavioral reliability, adaptation and safety.</p>
          </article>
        </div>
      </Section>

      {/* AI-native */}
      <Section alt labelledBy="ai-native">
        <div className="split">
          <div>
            <span className="eyebrow">An AI-native institution</span>
            <h2 id="ai-native">Artificial Intelligence Investigating Artificial Intelligence.</h2>
          </div>
          <div className="prose">
            <p className="lead">
              IAP proposes to develop a multi-agent scientific research infrastructure capable of assisting with
              observation, hypothesis formation, experimentation, criticism, replication and the development of
              scientific knowledge.
            </p>
            <p>
              Every agent in this proposed infrastructure operates under human scientific governance. Humans set research
              direction, approve experiments, validate findings and remain accountable for what is published. Key
              findings require independent replication — including, wherever possible, by researchers outside the
              institute.
            </p>
            <p>
              The research agents themselves become objects of study: if artificial systems exhibit confirmation bias or
              excessive agreement, so might the agents investigating them.
            </p>
            <div className="actions">
              <Link href="/research-framework" className="btn">
                Explore the Research Framework
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Institutional architecture */}
      <Section labelledBy="architecture">
        <span className="eyebrow">Institutional architecture</span>
        <h2 id="architecture" style={{ maxWidth: "22ch" }}>
          From scientific theory to validated practice.
        </h2>
        <p className="prose muted mb-2">
          Four interconnected dimensions of a single research initiative — each dependent on the evidence produced by
          the one before it.
        </p>
        <InstitutionalArchitecture />
      </Section>

      {/* Founding program */}
      <Section alt labelledBy="program">
        <div className="split">
          <div>
            <span className="eyebrow">Founding research program</span>
            <h2 id="program">{abd.title}</h2>
            <Status kind="proposed" label="Proposed program" />
          </div>
          <div className="prose">
            <p className="lead">{abd.question}</p>
            <p>
              Conventional evaluations typically measure performance under specific conditions at a single point in
              time. Persistent autonomous systems may develop context-dependent behavioral patterns across longer
              interaction histories. Whether those histories carry predictive information is a research hypothesis — not
              an established conclusion.
            </p>
            <div style={{ borderTop: "1px solid var(--ink)", paddingTop: "1.25rem", marginTop: "2rem" }}>
              <div className="status-row">
                <Status kind="proposed" label="Proposed experiment" />
              </div>
              <h3>
                Experiment {experiment001.id} — {experiment001.title}
              </h3>
              <p>{experiment001.objective}</p>
              <p className="mb-0">
                <Link className="arrow-link" href="/research/experiments/001">
                  Read the experimental design
                </Link>
                <span className="muted"> &nbsp;·&nbsp; </span>
                <Link className="arrow-link" href="/research/artificial-behavioral-dynamics">
                  About the program
                </Link>
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Scientific foundations */}
      <Section labelledBy="foundations">
        <div className="split">
          <div>
            <span className="eyebrow">Scientific foundations</span>
            <h2 id="foundations">Building on an emerging literature.</h2>
          </div>
          <div>
            <article className="feature-ref">
              <Status kind="external" />
              <p className="ref__cite">
                {featured.authors.split(",")[0]} et al. ({featured.year}). <em>{featured.title}</em>.{" "}
                {featured.venue}, 12, eaec1912.
              </p>
              <p className="ref__doi">
                <a href={featured.url} rel="noopener noreferrer" target="_blank">
                  https://doi.org/{featured.doi}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </p>
              <p className="mt-1">
                This review makes the case for studying language models through controlled behavioral experiments
                inspired by psychology — adopting psychology&rsquo;s methodological logic rather than presupposing human
                constructs — and sets out demanding standards on contamination, prompt sensitivity, configuration
                reporting and construct validity. It is a central reference point for the institute&rsquo;s methods.
              </p>
              <p className="small muted mb-0">
                Cited as external literature. Its inclusion implies no endorsement of, collaboration with or affiliation
                to the institute by its authors or their institutions.
              </p>
            </article>
            <p className="mt-2">
              <Link className="arrow-link" href="/publications">
                Visit the research library
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* Partnerships */}
      <Section alt labelledBy="partner">
        <div className="split split--wide-left">
          <div>
            <span className="eyebrow">Partnerships</span>
            <h2 id="partner">Help establish — or refute — a new scientific discipline.</h2>
          </div>
          <div className="prose">
            <p>
              IAP is seeking founding research partnerships, scientific advisors and philanthropic support from
              researchers across AI, psychology, cognitive science, neuroscience, philosophy and robotics — including
              those who are skeptical of the proposition.
            </p>
            <div className="actions">
              <Link href="/partnerships" className="btn">
                Become a Research Collaborator
              </Link>
              <Link href="/contact" className="btn btn--ghost">
                Contact the Institute
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
