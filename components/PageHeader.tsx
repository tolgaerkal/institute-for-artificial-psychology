import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { SITE_URL } from "@/lib/site";

export type Crumb = { href: string; label: string };

export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs = [],
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const all: Crumb[] = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <header className="page-header">
      <div className="container">
        {crumbs.length > 0 && (
          <>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                {all.map((c, i) => (
                  <li key={c.href}>
                    {i === all.length - 1 ? (
                      <span aria-current="page">{c.label}</span>
                    ) : (
                      <Link href={c.href}>{c.label}</Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: all.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: c.label,
                  item: `${SITE_URL}${c.href === "/" ? "" : c.href}`,
                })),
              }}
            />
          </>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {children}
        <h1>{title}</h1>
        {lead && <div className="lead">{lead}</div>}
      </div>
    </header>
  );
}
