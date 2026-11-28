import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-header">
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>This page could not be found.</h1>
        <p className="lead">The hypothesis that it existed has been falsified.</p>
        <div className="actions">
          <Link className="btn" href="/">
            Return home
          </Link>
          <Link className="btn btn--ghost" href="/research">
            Explore the research
          </Link>
        </div>
      </div>
    </section>
  );
}
