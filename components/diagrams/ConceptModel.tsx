/**
 * Conceptual model: relationships between cognition, behavior, memory,
 * environment, interaction and adaptation. Static, accessible SVG.
 */

const W = 140;
const H = 46;
const nodes = {
  environment: { x: 50, y: 30, label: "Environment" },
  interaction: { x: 310, y: 30, label: "Interaction" },
  cognition: { x: 50, y: 180, label: "Cognition" },
  memory: { x: 310, y: 180, label: "Memory" },
  behavior: { x: 50, y: 330, label: "Behavior" },
  adaptation: { x: 310, y: 330, label: "Adaptation" },
} as const;

type Edge = { d: string; label: string; lx: number; ly: number; anchor?: "start" | "middle" | "end"; dashed?: boolean };

const edges: Edge[] = [
  { d: "M190 53 H306", label: "context", lx: 248, ly: 46 },
  { d: "M120 76 V176", label: "perception", lx: 128, ly: 130, anchor: "start" },
  { d: "M380 76 V176", label: "history", lx: 388, ly: 130, anchor: "start" },
  { d: "M190 196 H306", label: "store", lx: 248, ly: 189 },
  { d: "M306 212 H194", label: "retrieve", lx: 248, ly: 228 },
  { d: "M120 226 V326", label: "action selection", lx: 128, ly: 280, anchor: "start" },
  { d: "M190 353 H306", label: "outcome", lx: 248, ly: 346 },
  { d: "M380 326 V230", label: "update", lx: 388, ly: 280, anchor: "start" },
  { d: "M50 360 C 10 360, 10 50, 46 50", label: "acts on", lx: 14, ly: 205, anchor: "middle" },
  { d: "M318 326 L 186 230", label: "revises", lx: 246, ly: 262, anchor: "start", dashed: true },
];

export function ConceptModel() {
  return (
    <figure className="figure">
      <svg
        className="diagram"
        viewBox="0 0 500 400"
        role="img"
        aria-labelledby="cm-title cm-desc"
        style={{ width: "100%", maxWidth: 520, marginInline: "auto" }}
      >
        <title id="cm-title">Conceptual model of artificial behavior</title>
        <desc id="cm-desc">
          Environment provides context to interaction and is perceived by cognition. Interaction contributes history
          to memory. Cognition stores to and retrieves from memory, and selects behavior. Behavior acts on the
          environment and produces outcomes that drive adaptation. Adaptation updates memory and may revise cognition.
        </desc>
        <defs>
          <marker id="cm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="#647D70" />
          </marker>
        </defs>
        {edges.map((e, i) => (
          <g key={i}>
            <path
              d={e.d}
              fill="none"
              stroke="#647D70"
              strokeWidth="1.25"
              strokeDasharray={e.dashed ? "4 4" : undefined}
              markerEnd="url(#cm-arrow)"
            />
            <text
              x={e.lx}
              y={e.ly}
              fontSize="13"
              fill="#4A5650"
              textAnchor={e.anchor ?? "middle"}
              transform={e.label === "acts on" ? `rotate(-90 ${e.lx} ${e.ly})` : undefined}
              style={{ letterSpacing: "0.02em" }}
            >
              {e.label}
            </text>
          </g>
        ))}
        {Object.entries(nodes).map(([key, n]) => (
          <g key={key}>
            <rect
              x={n.x}
              y={n.y}
              width={W}
              height={H}
              rx="2"
              fill={key === "behavior" ? "#294C40" : "#FAF9F5"}
              stroke={key === "behavior" ? "#294C40" : "#252B28"}
              strokeWidth="1"
            />
            <text
              className="serif"
              x={n.x + W / 2}
              y={n.y + H / 2 + 6}
              textAnchor="middle"
              fontSize="18"
              fill={key === "behavior" ? "#FAF9F5" : "#252B28"}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <strong>Fig. 1 — A working conceptual model.</strong> Observable behavior is the object of study; the other
        constructs are hypothesized contributors whose explanatory value must be demonstrated experimentally. Dashed
        line: hypothesized relationship.
      </figcaption>
    </figure>
  );
}
