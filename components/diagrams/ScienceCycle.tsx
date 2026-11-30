import { institutionalCycle } from "@/content/foundations";

/** Continuous scientific feedback process linking the four institutional dimensions. */
export function ScienceCycle() {
  return (
    <figure className="figure">
      <ol className="chain chain--loop" aria-label="Continuous scientific feedback process">
        {institutionalCycle.map((s, i) => (
          <li key={s} className={i === institutionalCycle.length - 1 ? "chain__end" : undefined}>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <p className="inst__return">
        <span aria-hidden="true">↺ </span>Revised theory returns to behavioral science — the loop is continuous, and any
        stage may send work back for revision.
      </p>
      <figcaption>
        <strong>Fig. — Continuous scientific feedback.</strong> Applied Behavioral Intelligence is downstream of validated
        knowledge and remains a proposed research direction, not an available technology. Its role in the loop is to
        generate new behavioral observations that test whether the science predicts anything useful.
      </figcaption>
    </figure>
  );
}
