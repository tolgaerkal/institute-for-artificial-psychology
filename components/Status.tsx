export type StatusKind = "proposed" | "conceptual" | "in-development" | "external" | "planned";

const LABELS: Record<StatusKind, string> = {
  proposed: "Proposed",
  conceptual: "Conceptual architecture",
  "in-development": "In development",
  external: "External publication",
  planned: "Planned",
};

/** Research status label. Makes the maturity of every claim explicit. */
export function Status({ kind, label }: { kind: StatusKind; label?: string }) {
  return (
    <span className={kind === "external" ? "status status--external" : "status"}>
      {label ?? LABELS[kind]}
    </span>
  );
}
