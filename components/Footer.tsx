import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { disciplines } from "@/content/disciplines";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p className="wordmark wordmark--stacked" style={{ display: "block" }}>
              {SITE_NAME}
            </p>
            <p className="muted small mt-1" style={{ maxWidth: "34ch" }}>
              An independent, interdisciplinary, AI-native research initiative investigating artificial behavior and
              advancing the scientific foundations of behavioral science under human scientific governance.
            </p>
          </div>
          <nav aria-label="Institute">
            <h2>Institute</h2>
            <ul>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/founding-thesis">Founding Thesis</Link></li>
              <li><Link href="/scientific-foundations">Scientific Foundations</Link></li>
              <li><Link href="/methodology">Methodology</Link></li>
              <li><Link href="/partnerships">Partnerships</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Research">
            <h2>Research</h2>
            <ul>
              <li><Link href="/research">Overview</Link></li>
              <li><Link href="/research#themes">Cross-disciplinary themes</Link></li>
              {disciplines.map((d) => (
                <li key={d.slug}>
                  <Link href={`/research/${d.slug}`}>{d.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Programs">
            <h2>Programs</h2>
            <ul>
              <li><Link href="/research-framework">Research Framework</Link></li>
              <li><Link href="/research/experiments/001">Experiment 001</Link></li>
              <li><Link href="/ai-safety">AI Safety</Link></li>
              <li><Link href="/applied-research">Applied Research</Link></li>
              <li><Link href="/publications">Publications</Link></li>
            </ul>
          </nav>
        </div>
        <div className="site-footer__base">
          <p className="mb-0">
            All research programs, agents and technologies described on this site are proposed unless explicitly
            stated otherwise.
          </p>
          <p className="mb-0">
            <Link href="/privacy">Privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
