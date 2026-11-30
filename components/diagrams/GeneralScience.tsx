import { comparativeFramework as f } from "@/content/foundations";

/**
 * Conceptual framework: biological and artificial intelligence connected through shared scientific questions.
 * Visual conventions: solid = established field or class of system; dashed = proposed construct / possible shared
 * principle; dotted arrow = hypothesized relationship; solid arrow = existing research practice.
 * Static SVG at ≥720px; an equivalent HTML version is shown on narrow screens.
 */

const PW = 250; // panel width
const LX = 20;
const CX = 375;
const RX = 730;
const TOP = 70;
const PH = 420;
const ITEM_W = 210;

function Panel({ x, title, sub, items }: { x: number; title: string; sub: string; items: string[] }) {
  return (
    <g>
      <rect x={x} y={TOP} width={PW} height={PH} rx="2" fill="#FAF9F5" stroke="#252B28" strokeWidth="1" />
      <text className="serif" x={x + PW / 2} y={TOP + 34} textAnchor="middle" fontSize="20" fill="#252B28">
        {title}
      </text>
      <text x={x + PW / 2} y={TOP + 54} textAnchor="middle" fontSize="10.5" fill="#4A5650" style={{ letterSpacing: "0.12em" }}>
        {sub.toUpperCase()}
      </text>
      {items.map((it, i) => (
        <g key={it}>
          <rect x={x + 20} y={TOP + 78 + i * 64} width={ITEM_W} height={46} rx="2" fill="#FAF9F5" stroke="#B9C0B4" strokeWidth="1" />
          <text x={x + PW / 2} y={TOP + 106 + i * 64} textAnchor="middle" fontSize={it.length > 26 ? 12 : 14} fill="#252B28">
            {it}
          </text>
        </g>
      ))}
    </g>
  );
}

function Label({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="11" fill="#4A5650">
      {lines.map((l, i) => (
        <tspan key={l} x={x} dy={i === 0 ? 0 : 13}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

export function GeneralScience({ figNumber }: { figNumber?: string }) {
  const gapL = { a: LX + PW + 4, b: CX - 4 };
  const gapR = { a: CX + PW + 4, b: RX - 4 };
  const midL = (LX + PW + CX) / 2;
  const midR = (CX + PW + RX) / 2;
  return (
    <figure className="figure">
      <div className="gsib__desktop">
        <svg className="diagram" viewBox="0 0 1000 540" role="img" aria-labelledby="gs-title gs-desc">
          <title id="gs-title">Toward a General Science of Intelligent Behavior — conceptual framework</title>
          <desc id="gs-desc">
            Left: biological intelligence, studied by psychology, cognitive science, neuroscience, ethology and the social
            and developmental sciences. Right: artificial intelligence, including foundation models, persistent autonomous
            agents, multi-agent systems, embodied intelligence and robotics. Centre, drawn with a dashed outline because it
            is proposed: shared scientific questions — learning, adaptation, decision-making, information processing,
            behavioral development, interaction, and stability and dysfunction — representing possible shared principles
            that require experimental investigation. Solid arrows show existing practice: behavioral science contributes
            methods and theories; artificial systems supply observed behavior. Dotted arrows show hypothesized
            relationships: findings may test, extend or invalidate behavioral theories, and may require new constructs
            for artificial systems. Shared questions do not imply shared mechanisms.
          </desc>
          <defs>
            <marker id="gs-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#294C40" />
            </marker>
            <marker id="gs-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" fill="#A58B62" />
            </marker>
          </defs>

          <text x="500" y="26" textAnchor="middle" fontSize="10.5" fill="#7A6340" style={{ letterSpacing: "0.14em" }}>
            LONG-TERM RESEARCH ASPIRATION — NOT AN ESTABLISHED THEORY
          </text>

          <Panel x={LX} title="Biological intelligence" sub="Established sciences" items={f.biological} />
          <Panel x={RX} title="Artificial intelligence" sub="Classes of artificial systems" items={f.artificial} />

          {/* Centre: proposed intersection */}
          <rect x={CX} y={TOP} width={PW} height={PH} rx="2" fill="#F0F1EB" stroke="#294C40" strokeWidth="1.25" strokeDasharray="6 4" />
          <text className="serif" x={CX + PW / 2} y={TOP + 34} textAnchor="middle" fontSize="20" fill="#294C40">
            Shared scientific questions
          </text>
          <text x={CX + PW / 2} y={TOP + 54} textAnchor="middle" fontSize="10.5" fill="#4A5650" style={{ letterSpacing: "0.12em" }}>
            POSSIBLE SHARED PRINCIPLES?
          </text>
          {f.shared.map((s, i) => (
            <g key={s}>
              <circle cx={CX + 34} cy={TOP + 96 + i * 44} r="4" fill="none" stroke="#294C40" strokeDasharray="2 2" />
              <text x={CX + 48} y={TOP + 101 + i * 44} fontSize="14" fill="#252B28">
                {s}
              </text>
            </g>
          ))}
          <text x={CX + PW / 2} y={TOP + PH - 18} textAnchor="middle" fontSize="11" fill="#4A5650">
            each requires experimental investigation
          </text>

          {/* Left gap: existing practice → ; hypothesized ← */}
          <path d={`M${gapL.a} 210 H${gapL.b}`} stroke="#294C40" strokeWidth="1.25" markerEnd="url(#gs-a)" />
          <Label x={midL} y={184} lines={["methods and", "theories"]} />
          <path d={`M${gapL.b} 350 H${gapL.a}`} stroke="#A58B62" strokeWidth="1.5" strokeDasharray="2 4" markerEnd="url(#gs-b)" />
          <Label x={midL} y={374} lines={["may test, extend", "or invalidate"]} />

          {/* Right gap */}
          <path d={`M${gapR.b} 210 H${gapR.a}`} stroke="#294C40" strokeWidth="1.25" markerEnd="url(#gs-a)" />
          <Label x={midR} y={184} lines={["observed", "behavior"]} />
          <path d={`M${gapR.a} 350 H${gapR.b}`} stroke="#A58B62" strokeWidth="1.5" strokeDasharray="2 4" markerEnd="url(#gs-b)" />
          <Label x={midR} y={374} lines={["may require", "new constructs"]} />

          <text className="serif" x="500" y="524" textAnchor="middle" fontSize="16" fontStyle="italic" fill="#294C40">
            Shared questions do not imply shared mechanisms.
          </text>
        </svg>
      </div>

      {/* Narrow screens: same content as structured text */}
      <div className="gsib__mobile">
        <p className="gsib__aspiration">Long-term research aspiration — not an established theory</p>
        <section className="gsib__group" aria-label="Biological intelligence">
          <h3>Biological intelligence</h3>
          <p className="gsib__sub">Established sciences</p>
          <ul>
            {f.biological.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <p className="gsib__link">
          <span className="gsib__solid">↓ methods and theories</span>
          <span className="gsib__dotted">↑ may test, extend or invalidate</span>
        </p>
        <section className="gsib__group gsib__group--proposed" aria-label="Shared scientific questions">
          <h3>Shared scientific questions</h3>
          <p className="gsib__sub">Possible shared principles — each requires experimental investigation</p>
          <ul>
            {f.shared.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <p className="gsib__link">
          <span className="gsib__solid">↑ observed behavior</span>
          <span className="gsib__dotted">↓ may require new constructs</span>
        </p>
        <section className="gsib__group" aria-label="Artificial intelligence">
          <h3>Artificial intelligence</h3>
          <p className="gsib__sub">Classes of artificial systems</p>
          <ul>
            {f.artificial.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <p className="gsib__note">Shared questions do not imply shared mechanisms.</p>
      </div>

      <ul className="legend" aria-label="Diagram conventions">
        <li>
          <svg width="28" height="16" aria-hidden="true">
            <rect x="1" y="2" width="26" height="12" fill="none" stroke="#252B28" />
          </svg>
          Established field or class of system
        </li>
        <li>
          <svg width="28" height="16" aria-hidden="true">
            <rect x="1" y="2" width="26" height="12" fill="#F0F1EB" stroke="#294C40" strokeDasharray="4 3" />
          </svg>
          Proposed construct or possible shared principle
        </li>
        <li>
          <svg width="28" height="16" aria-hidden="true">
            <path d="M1 8 H24 M19 4 L25 8 L19 12" fill="none" stroke="#294C40" strokeWidth="1.25" />
          </svg>
          Existing research practice
        </li>
        <li>
          <svg width="28" height="16" aria-hidden="true">
            <path d="M1 8 H24" stroke="#A58B62" strokeWidth="1.5" strokeDasharray="2 3" />
            <path d="M19 4 L25 8 L19 12" fill="none" stroke="#A58B62" strokeWidth="1.25" />
          </svg>
          Hypothesized relationship
        </li>
      </ul>
      <figcaption>
        <strong>Fig.{figNumber ? ` ${figNumber}` : ""} — Toward a General Science of Intelligent Behavior.</strong> The
        intersection marks questions both traditions can ask, not mechanisms they share. Whether any behavioral principle
        holds across biological and artificial systems is the hypothesis to be tested.
      </figcaption>
    </figure>
  );
}
