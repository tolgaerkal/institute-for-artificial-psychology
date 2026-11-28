"use client";

import { useRef, useState } from "react";
import { stages } from "@/content/framework";

const C = 260;
const R = 182;
const NR = 54;

function pos(i: number) {
  const a = (-90 + (360 / stages.length) * i) * (Math.PI / 180);
  return { x: C + R * Math.cos(a), y: C + R * Math.sin(a), a };
}

function arcPath(i: number) {
  const step = (2 * Math.PI) / stages.length;
  const pad = 0.33; // radians kept clear around each node
  const a0 = -Math.PI / 2 + step * i + pad;
  const a1 = -Math.PI / 2 + step * (i + 1) - pad;
  const p0 = { x: C + R * Math.cos(a0), y: C + R * Math.sin(a0) };
  const p1 = { x: C + R * Math.cos(a1), y: C + R * Math.sin(a1) };
  return `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A${R} ${R} 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
}

function StageDetail({ i }: { i: number }) {
  const s = stages[i];
  return (
    <dl className="dl">
      <div>
        <dt>Purpose</dt>
        <dd>{s.purpose}</dd>
      </div>
      <div>
        <dt>Methodology</dt>
        <dd>{s.methodology}</dd>
      </div>
      <div>
        <dt>Expected outputs</dt>
        <dd>{s.outputs}</dd>
      </div>
      <div>
        <dt>Validation requirements</dt>
        <dd>{s.validation}</dd>
      </div>
    </dl>
  );
}

export function DiscoveryCycle() {
  const [active, setActive] = useState(0);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const go = (n: number) => {
    setActive(n);
    nodeRefs.current[n]?.focus();
  };
  const last = pos(stages.length - 1);

  return (
    <figure className="figure">
      {/* Desktop / tablet: interactive diagram */}
      <div className="cycle cycle__desktop">
        <svg
          className="diagram cycle__svg"
          viewBox="0 0 520 520"
          role="group"
          aria-label="Scientific discovery cycle. Select a stage to see its details."
        >
          <defs>
            <marker id="dc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="#647D70" />
            </marker>
            <marker id="dc-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0 0 L10 5 L0 10 z" fill="#A58B62" />
            </marker>
          </defs>
          {stages.map((_, i) => (
            <path key={i} d={arcPath(i)} fill="none" stroke="#647D70" strokeWidth="1.25" markerEnd="url(#dc-arrow)" aria-hidden="true" />
          ))}
          {/* Gate into repository */}
          <path
            d={`M${(last.x + 58 * 0.866).toFixed(1)} ${(last.y + 58 * 0.5).toFixed(1)} L${(C - 98 * 0.866).toFixed(1)} ${(C - 98 * 0.5).toFixed(1)}`}
            stroke="#A58B62"
            strokeWidth="1.5"
            strokeDasharray="4 3"
            markerEnd="url(#dc-arrow-b)"
            aria-hidden="true"
          />
          <circle cx={C} cy={C} r="92" fill="#F0F1EB" stroke="#294C40" strokeWidth="1" aria-hidden="true" />
          <text className="serif" textAnchor="middle" fontSize="17" fill="#294C40" aria-hidden="true">
            <tspan x={C} y={C - 30}>Artificial</tspan>
            <tspan x={C} y={C - 9}>Psychology</tspan>
            <tspan x={C} y={C + 12}>Knowledge</tspan>
            <tspan x={C} y={C + 33}>Repository</tspan>
          </text>
          <text textAnchor="middle" fontSize="10" fill="#7A6340" aria-hidden="true" style={{ letterSpacing: "0.04em" }}>
            <tspan x={C} y={C + 56}>entry only after</tspan>
            <tspan x={C} y={C + 69}>human review</tspan>
          </text>
          {stages.map((s, i) => {
            const p = pos(i);
            return (
              <g
                key={s.id}
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                className="cycle__node"
                role="button"
                tabIndex={0}
                aria-pressed={active === i}
                aria-label={`Stage ${i + 1}: ${s.name}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(i);
                  } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                    e.preventDefault();
                    go((i + 1) % stages.length);
                  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                    e.preventDefault();
                    go((i - 1 + stages.length) % stages.length);
                  }
                }}
              >
                <circle cx={p.x} cy={p.y} r={NR} />
                <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize="11" style={{ letterSpacing: "0.1em" }} opacity="0.75">
                  {String(i + 1).padStart(2, "0")}
                </text>
                <text x={p.x} y={p.y + 14} textAnchor="middle">
                  {s.name}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="agent-panel" aria-live="polite">
          <span className="eyebrow">
            Stage {String(active + 1).padStart(2, "0")} of {String(stages.length).padStart(2, "0")}
          </span>
          <h3>{stages[active].name}</h3>
          <StageDetail i={active} />
          <p className="small muted mt-1 mb-0">Use Tab to reach a stage, then Enter, or the arrow keys to move between stages.</p>
        </div>
      </div>

      {/* Mobile and non-interactive alternative: the full cycle as readable text */}
      <ol className="plain-list cycle__mobile" aria-label="Scientific discovery cycle stages">
        {stages.map((s, i) => (
          <li key={s.id}>
            <details open={i === 0}>
              <summary style={{ cursor: "pointer", fontFamily: "var(--serif)", fontSize: "1.25rem" }}>
                <span style={{ color: "var(--bronze-ink)", marginRight: "0.5rem" }}>{String(i + 1).padStart(2, "0")}</span>
                {s.name}
              </summary>
              <StageDetail i={i} />
            </details>
          </li>
        ))}
        <li>
          <strong>Centre — Artificial Psychology Knowledge Repository.</strong>{" "}
          <span className="muted">Findings enter only after replication and human scientific review.</span>
        </li>
      </ol>

      <details className="text-alt cycle__desktop">
        <summary>Read the full cycle as text</summary>
        <ol>
          {stages.map((s) => (
            <li key={s.id}>
              <strong>{s.name}.</strong> {s.purpose} Outputs: {s.outputs} Validation: {s.validation}
            </li>
          ))}
        </ol>
      </details>

      <figcaption>
        <strong>Fig. — Scientific discovery cycle.</strong> Observe → Hypothesize → Experiment → Analyze → Challenge →
        Replicate. The cycle is iterative; findings enter the validated knowledge repository only after appropriate
        scientific review.
      </figcaption>
    </figure>
  );
}
