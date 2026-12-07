import { EmailLink } from "./email-link";
import { Suspense } from "react";
import { PageHeading } from "@/components/page-heading";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "./contact-form";
import { faqs } from "./faq";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const { email, instagram, youtube } = siteConfig.social;
  return (
    <div className="wrap page">
      <PageHeading title="Contact us" />
      <div className="grid gap-10 pb-16 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg">
            Want to join the team, arrange a scrimmage or help fund our next season? Send us a message or
            email us directly.
          </p>
          <EmailLink email={email} />
          <div className="mt-8 flex gap-5 underline underline-offset-4">
            <a href={instagram}>Instagram</a>
            <a href={youtube}>YouTube</a>
          </div>
        </div>
        <Suspense fallback={<p>Loading form…</p>}>
          <ContactForm />
        </Suspense>
      </div>
      <section>
        <h2 className="mb-6">Common questions</h2>
        {faqs.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
