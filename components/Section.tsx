export function Section({
  id,
  alt = false,
  flush = false,
  labelledBy,
  children,
}: {
  id?: string;
  alt?: boolean;
  flush?: boolean;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  const cls = ["section", alt && "section--alt", flush && "section--flush"].filter(Boolean).join(" ");
  return (
    <section id={id} className={cls} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}
