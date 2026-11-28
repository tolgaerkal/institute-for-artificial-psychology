/** Linear chain of concepts (e.g. methodology, theory of change). */
export function Chain({ steps, label, lastEmphasis = true }: { steps: string[]; label: string; lastEmphasis?: boolean }) {
  return (
    <ol className="chain" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s} className={lastEmphasis && i === steps.length - 1 ? "chain__end" : undefined}>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}
