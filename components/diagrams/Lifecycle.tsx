import { lifecycle } from "@/content/institute";

export function Lifecycle() {
  return (
    <figure className="figure">
      <div className="lifecycle">
        <ol className="lifecycle__stages" aria-label="AI development lifecycle">
          {lifecycle.map((s, i) => (
            <li key={s}>
              <span className="lifecycle__n">{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="lifecycle__band">
          <span className="status">Proposed</span>
          <span>
            <strong>IAP Behavioral Intelligence</strong> — a continuous behavioral layer: profiling, assessment,
            monitoring, prediction and intervention testing at every stage
          </span>
        </div>
        <p className="lifecycle__loop small muted">↺ Improve feeds back into Design</p>
      </div>
      <figcaption>
        <strong>Fig. — Behavioral science across the AI development lifecycle.</strong> The proposed layer runs
        alongside every stage rather than as a single gate before deployment.
      </figcaption>
    </figure>
  );
}
