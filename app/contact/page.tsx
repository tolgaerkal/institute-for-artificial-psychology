import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact the Institute for Artificial Psychology about research collaboration, scientific advising or philanthropic support.",
  path: "/contact",
});

const topics = [
  { id: "collaboration", title: "Research collaboration", text: "Co-designing protocols, critiquing proposed experiments, independent replication, or contributing disciplinary expertise." },
  { id: "advising", title: "Scientific advising", text: "Governance, ethical oversight and methodological standards." },
  { id: "support", title: "Supporting foundational research", text: "Philanthropic and foundation support for independent research." },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact the Institute"
        lead="The institute welcomes enquiries from researchers, critics, foundations and research laboratories."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <Section labelledBy="channel">
        <div className="split">
          <h2 id="channel" style={{ fontSize: "var(--step-3)" }}>
            How to reach us
          </h2>
          <div className="prose">
            {CONTACT_EMAIL ? (
              <>
                <p className="lead">
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
                <p className="muted">Please indicate the topic of your enquiry in the subject line.</p>
              </>
            ) : (
              <p className="notice">
                A public contact channel has not yet been configured for this website. The institute will publish an
                official address here once it is established. This site does not use a contact form and does not
                collect messages through any other channel in the meantime.
              </p>
            )}
          </div>
        </div>
      </Section>
      <Section alt labelledBy="topics">
        <h2 id="topics" style={{ fontSize: "var(--step-3)" }}>
          Enquiry topics
        </h2>
        <div className="cols cols--3 mt-2">
          {topics.map((t) => (
            <article key={t.id} id={t.id} className="col">
              <h3 style={{ fontSize: "var(--step-1)" }}>{t.title}</h3>
              <p className="muted small">{t.text}</p>
              {CONTACT_EMAIL && (
                <a
                  className="arrow-link small"
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.title)}`}
                >
                  Email about {t.title.toLowerCase()}
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="mt-1">
          <Link className="arrow-link" href="/partnerships">
            About partnerships and the proposed founding program
          </Link>
        </p>
      </Section>
    </>
  );
}
