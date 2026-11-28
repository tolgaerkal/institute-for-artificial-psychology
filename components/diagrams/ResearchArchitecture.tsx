"use client";

import { useId, useRef, useState } from "react";
import { agents, layers } from "@/content/framework";

const between: Record<string, { down: string; up: string }> = {
  governance: { down: "directs and approves", up: "reports for review" },
  orchestrator: { down: "assigns and coordinates", up: "returns work products" },
  agents: { down: "configures and runs experiments in", up: "returns data and records" },
  infrastructure: { down: "isolates and instruments", up: "observed behavior" },
};

function FlowIndicator({ down, up }: { down: string; up: string }) {
  return (
    <div className="arch__flow" aria-hidden="true">
      <svg width="28" height="34" viewBox="0 0 28 34">
        <path d="M9 2 V30" stroke="#294C40" strokeWidth="1.25" />
        <path d="M5 26 L9 32 L13 26" fill="none" stroke="#294C40" strokeWidth="1.25" />
        <path d="M19 32 V4" stroke="#A58B62" strokeWidth="1.25" strokeDasharray="3 3" />
        <path d="M15 8 L19 2 L23 8" fill="none" stroke="#A58B62" strokeWidth="1.25" />
      </svg>
      <span>
        <span style={{ color: "#294C40" }}>↓ {down}</span>
        <span style={{ margin: "0 0.5rem", color: "#B9C0B4" }}>|</span>
        <span>↑ {up}</span>
      </span>
    </div>
  );
}

function AgentSelector() {
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // On narrow screens the panel sits below the list; bring it into view after a tap.
  const choose = (i: number) => {
    setSelected(i);
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 899px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }));
    }
  };
  const base = useId();
  const a = agents[selected];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % agents.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + agents.length) % agents.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = agents.length - 1;
    else return;
    e.preventDefault();
    setSelected(next);
    tabsRef.current[next]?.focus();
  };

  return (
    <div className="agents">
      <div role="tablist" aria-label="Proposed specialized research agents" aria-orientation="vertical" className="agents__list">
        {agents.map((ag, i) => (
          <button
            key={ag.id}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            id={`${base}-tab-${ag.id}`}
            role="tab"
            type="button"
            aria-selected={i === selected}
            aria-controls={`${base}-panel`}
            tabIndex={i === selected ? 0 : -1}
            className="agent-btn"
            onClick={() => choose(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="idx">{i + 1}</span>
            {ag.name}
          </button>
        ))}
      </div>
      <div
        ref={panelRef}
        className="agent-panel"
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-tab-${a.id}`}
        tabIndex={0}
      >
        <div className="status-row">
          <span className="status">Proposed architectural component</span>
        </div>
        <h3>{a.name}</h3>
        <p className="muted small">Not an operational research agent. Specification subject to revision.</p>
        <dl className="dl">
          <div>
            <dt>Scientific purpose</dt>
            <dd>{a.purpose}</dd>
          </div>
          <div>
            <dt>Inputs</dt>
            <dd>
              <ul>{a.inputs.map((x) => <li key={x}>{x}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt>Proposed responsibilities</dt>
            <dd>
              <ul>{a.responsibilities.map((x) => <li key={x}>{x}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt>Outputs</dt>
            <dd>
              <ul>{a.outputs.map((x) => <li key={x}>{x}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt>Dependencies</dt>
            <dd>{a.dependencies.join(" · ")}</dd>
          </div>
          <div>
            <dt>Methodological constraints</dt>
            <dd>
              <ul>{a.constraints.map((x) => <li key={x}>{x}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt>Human oversight</dt>
            <dd>{a.oversight}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/** Interactive five-layer research architecture. Conceptual only. */
export function ResearchArchitecture() {
  return (
    <figure className="figure">
      <div className="arch">
        {layers.map((layer) => (
          <div key={layer.id}>
            <section className={`arch__layer arch__layer--${layer.id}`} aria-labelledby={`layer-${layer.id}`}>
              <div className="arch__label">
                <small>Layer {layer.number}</small>
                <h3 id={`layer-${layer.id}`} style={{ fontSize: "inherit", margin: 0 }}>
                  {layer.title}
                </h3>
                <p>{layer.description}</p>
              </div>
              {layer.id === "agents" ? (
                <AgentSelector />
              ) : (
                <ul className="arch__items">
                  {layer.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              )}
            </section>
            {between[layer.id] && <FlowIndicator {...between[layer.id]} />}
          </div>
        ))}
      </div>
      <figcaption>
        <strong>Fig. — Proposed research architecture.</strong> Authority flows downward from human governance;
        evidence flows upward for review. Research subjects are reached only through controlled, instrumented
        infrastructure. No layer below governance can approve its own work.
      </figcaption>
    </figure>
  );
}
