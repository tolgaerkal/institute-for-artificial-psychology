import { complexityDimensions, systemClasses } from "@/content/foundations";

/** Small feedback-structure glyphs, one per class. Decorative: the card text carries the meaning. */
function Glyph({ id }: { id: string }) {
  const stroke = "#647D70";
  const common = { fill: "none", stroke, strokeWidth: 1.25 } as const;
  const node = (cx: number, cy: number, r = 11, filled = false) => (
    <circle cx={cx} cy={cy} r={r} fill={filled ? "#294C40" : "#FAF9F5"} stroke="#294C40" strokeWidth="1.1" />
  );
  return (
    <svg className="sys__glyph" viewBox="0 0 160 84" aria-hidden="true">
      <defs>
        <marker id={`sg-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={stroke} />
        </marker>
      </defs>
      {id === "foundation" && (
        <>
          <rect x="8" y="32" width="34" height="20" rx="2" fill="none" stroke="#B9C0B4" />
          <path d="M44 42 H66" {...common} markerEnd={`url(#sg-${id})`} />
          {node(80, 42, 12, true)}
          <path d="M94 42 H116" {...common} markerEnd={`url(#sg-${id})`} />
          <rect x="118" y="32" width="34" height="20" rx="2" fill="none" stroke="#B9C0B4" />
          <path d="M135 30 C 130 6, 30 6, 25 30" {...common} strokeDasharray="3 3" markerEnd={`url(#sg-${id})`} />
        </>
      )}
      {id === "agents" && (
        <>
          {node(52, 42, 12, true)}
          <rect x="100" y="30" width="44" height="24" rx="2" fill="none" stroke="#B9C0B4" />
          <path d="M66 36 C 80 22, 92 22, 100 34" {...common} markerEnd={`url(#sg-${id})`} />
          <path d="M100 50 C 92 62, 80 62, 66 48" {...common} markerEnd={`url(#sg-${id})`} />
          <path d="M40 42 C 8 42, 8 10, 52 12 C 70 12, 72 22, 64 30" {...common} strokeDasharray="3 3" markerEnd={`url(#sg-${id})`} />
        </>
      )}
      {id === "multi" && (
        <>
          <path d="M72 22 L46 58" {...common} markerStart={`url(#sg-${id})`} markerEnd={`url(#sg-${id})`} />
          <path d="M88 22 L114 58" {...common} markerStart={`url(#sg-${id})`} markerEnd={`url(#sg-${id})`} />
          <path d="M54 66 H106" {...common} markerStart={`url(#sg-${id})`} markerEnd={`url(#sg-${id})`} />
          {node(80, 16, 10, true)}
          {node(40, 66, 10, true)}
          {node(120, 66, 10, true)}
        </>
      )}
      {id === "embodied" && (
        <>
          {node(80, 20, 12, true)}
          <path d="M14 70 Q 40 58, 66 70 T 118 70 T 150 66" fill="none" stroke="#B9C0B4" strokeWidth="1.25" />
          <path d="M92 26 C 120 30, 128 46, 116 60" {...common} markerEnd={`url(#sg-${id})`} />
          <path d="M44 60 C 32 46, 42 30, 68 26" {...common} markerEnd={`url(#sg-${id})`} />
        </>
      )}
    </svg>
  );
}

const glyphCaption: Record<string, string> = {
  foundation: "context → model → response",
  agents: "action ⇄ memory, with feedback",
  multi: "mutual influence among agents",
  embodied: "perception–action loop with an environment",
};

export function SystemClasses() {
  return (
    <figure className="figure">
      <ul className="sys" aria-label="Classes of artificial intelligence systems">
        {systemClasses.map((c) => (
          <li key={c.id} className="sys__card">
            <Glyph id={c.id} />
            <p className="sys__gcap">{glyphCaption[c.id]}</p>
            <h3>{c.name}</h3>
            <p>{c.features}</p>
            <p className="sys__q">
              <span className="visually-hidden">Example research questions: </span>
              {c.questions}
            </p>
          </li>
        ))}
      </ul>
      <div className="sys__dims">
        <p className="sys__dims-title">Dimensions that introduce new behavioral research questions</p>
        <dl className="cols cols--4">
          {complexityDimensions.map((d) => (
            <div key={d.name} className="col">
              <dt>{d.name}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption>
        <strong>Fig. — Classes of artificial systems.</strong> Not a technological hierarchy: the dimensions combine
        independently — an embodied robot may act alone, and a multi-agent system may have no body. Loops mark feedback
        through which past behavior shapes future behavior, the condition under which nonlinear systems science may
        become relevant. Greater complexity is not presumed to produce consciousness or any inner experience.
      </figcaption>
    </figure>
  );
}
