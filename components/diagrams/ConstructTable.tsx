import { constructOutcomes, constructTranslations } from "@/content/foundations";

/** Conceptual translations from established research areas to artificial research questions. */
export function ConstructTable() {
  return (
    <figure className="figure">
      <table className="table">
        <caption className="visually-hidden">
          Possible research translations from established behavioral research areas to artificial research questions.
          Each row is a research hypothesis, not an established equivalence.
        </caption>
        <thead>
          <tr>
            <th scope="col">Established research area</th>
            <th scope="col">Artificial research question</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {constructTranslations.map((r) => (
            <tr key={r.area}>
              <th scope="row">{r.area}</th>
              <td>{r.question}</td>
              <td>
                <span className="status">Hypothesis</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="outcomes">
        <p className="outcomes__title">Each translation may end in one of four outcomes</p>
        <dl className="cols cols--4">
          {constructOutcomes.map((o) => (
            <div key={o.name} className="col">
              <dt>{o.name}</dt>
              <dd>{o.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption>
        <strong>Fig. — Conceptual translations.</strong> Left column: established fields of behavioral research. Right
        column: questions that can be asked of artificial systems without assuming the same mechanisms. These are
        research hypotheses and conceptual translations, not psychological equivalences.
      </figcaption>
    </figure>
  );
}
