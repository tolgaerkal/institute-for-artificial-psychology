import { evidenceLevels } from "@/content/foundations";

type LevelId = (typeof evidenceLevels)[number]["id"];

/**
 * Evidence maturity scale. `current` marks the furthest stage the subject has actually reached.
 * Stages beyond it are shown as not yet reached.
 */
export function EvidenceLadder({ current, subject }: { current: LevelId; subject: string }) {
  const idx = evidenceLevels.findIndex((l) => l.id === current);
  return (
    <figure className="figure">
      <ol className="ladder" aria-label={`Evidence status of ${subject}`}>
        {evidenceLevels.map((l, i) => {
          const state = i < idx ? "done" : i === idx ? "current" : "future";
          return (
            <li key={l.id} className={`ladder__step ladder__step--${state}`} aria-current={state === "current" ? "step" : undefined}>
              <span className="ladder__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ladder__name">{l.name}</span>
              <span className="ladder__state">
                {state === "current" ? "Current stage" : state === "done" ? "Reached" : "Not reached"}
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption>
        <strong>Fig. — Evidence status.</strong> {subject} is at the stage marked. The institute reports each stage
        separately: a planned experiment is not a result, a result is not a replicated finding, and a replicated finding
        is not a validated theory.
      </figcaption>
    </figure>
  );
}
