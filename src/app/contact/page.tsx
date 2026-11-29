import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Athar Systems — request a website, ERP system, or custom software project.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you want to build."
        arabic="تواصل معنا وأخبرنا بما تحتاجه."
        text="Share a short brief. We will reply with the next practical step — no long pitch decks."
      />

      <Section className="!pt-12">
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-5">
            <div className="border border-[var(--athar-gray-light)] bg-white p-6">
              <h2 className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-gray)] uppercase">
                Direct
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li>
                  <span className="block text-[var(--athar-gray)]">Email</span>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 inline-block font-semibold hover:text-[var(--athar-teal)]"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <span className="block text-[var(--athar-gray)]">Phone / WhatsApp</span>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block font-semibold hover:text-[var(--athar-teal)]"
                  >
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="block text-[var(--athar-gray)]">Location</span>
                  <span className="mt-1 block font-semibold">{site.locationDetail}</span>
                </li>
              </ul>
            </div>

            <div className="border border-[var(--athar-gray-light)] bg-[var(--athar-black)] p-6 text-white">
              <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-teal-soft)] uppercase">
                Response
              </p>
              <p className="mt-3 text-sm leading-6 text-neutral-300">
                Usually we reply within the same day with a clear next step for your
                website, ERP, or product request.
              </p>
            </div>
          </aside>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
