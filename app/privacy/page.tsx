import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "Privacy information for the Institute for Artificial Psychology website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy"
        lead="This website is designed to collect as little information as possible."
        crumbs={[{ href: "/privacy", label: "Privacy" }]}
      />
      <Section>
        <div className="prose">
          <h2 style={{ fontSize: "var(--step-2)" }}>What this website does not do</h2>
          <ul>
            <li>It does not set cookies.</li>
            <li>It does not use analytics, advertising or tracking scripts.</li>
            <li>It does not contain forms and does not collect personal information through the site.</li>
            <li>Fonts are served from this website; no third-party font or content services are contacted when you browse.</li>
          </ul>
          <h2 className="mt-2" style={{ fontSize: "var(--step-2)" }}>Hosting</h2>
          <p>
            Like any website, the hosting provider may process technical information — such as IP addresses and request
            logs — to deliver pages and protect against abuse. This processing is governed by the hosting provider’s own
            privacy terms.
          </p>
          <h2 className="mt-2" style={{ fontSize: "var(--step-2)" }}>Correspondence</h2>
          <p>
            If you contact the institute by email, your message and address are used only to respond to your enquiry.
            {CONTACT_EMAIL ? (
              <>
                {" "}
                Questions about privacy can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </>
            ) : null}
          </p>
          <p className="notice mt-2">
            This notice reflects the website as currently built. It should be reviewed, and the responsible legal entity
            and jurisdiction added, before public launch or before adding any analytics, forms or embedded services.
          </p>
        </div>
      </Section>
    </>
  );
}
