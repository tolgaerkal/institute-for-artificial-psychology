import Link from "next/link";
import { dimensions } from "@/content/institute";

const links: Record<string, string> = {
  science: "/founding-thesis",
  institution: "/about",
  engine: "/research-framework",
  application: "/applied-research",
};

const flows = ["generates questions for", "is investigated through", "produces validated knowledge for"];

/** Four interconnected dimensions of one institution — not four companies. */
export function InstitutionalArchitecture() {
  return (
    <figure className="figure">
      <ol className="inst" aria-label="Four interconnected dimensions of the institute">
        {dimensions.map((d, i) => (
          <li key={d.id} className="inst__item">
            <div className="inst__card">
              <span className="inst__role">{d.role}</span>
              <h3 className="inst__name">
                <Link href={links[d.id]}>{d.name}</Link>
              </h3>
              <p>{d.text}</p>
              <span className="status">{d.status}</span>
            </div>
            {i < flows.length && (
              <p className="inst__flow" aria-hidden="true">
                <span>{flows[i]}</span>
              </p>
            )}
          </li>
        ))}
      </ol>
      <p className="inst__return">
        <span aria-hidden="true">↺ </span>Applied findings return to the science as new behavioral observations — and as
        tests of whether its constructs predict anything useful.
      </p>
      <figcaption>
        <strong>Fig. — Institutional architecture.</strong> One institution with a continuous path from theory, through
        controlled experimentation and validated knowledge, to practical application. These are dimensions of a single
        research initiative, not separate organizations. Scientific programs and any applicable technology are kept
        distinct: the institute is research-driven, and nothing here is offered as a product.
      </figcaption>
    </figure>
  );
}
