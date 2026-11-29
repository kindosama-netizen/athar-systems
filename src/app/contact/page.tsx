import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Athar Systems — request a website, ERP system, or custom software project.",
};

export default function ContactPage() {
  return (
    <>
      <Section className="border-b border-[var(--athar-gray-light)] !pb-12">
        <SectionHeader
          eyebrow="Contact"
          title="Tell us what you want to build."
          text="Share a short brief. We will reply with the next practical step — no long pitch decks."
        />
      </Section>

      <Section className="!pt-10">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <aside className="space-y-6">
            <div className="border border-[var(--athar-gray-light)] p-6">
              <h2 className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-gray)] uppercase">
                Direct
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <span className="block text-[var(--athar-gray)]">Email</span>
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold hover:text-[var(--athar-teal)]"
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
                    className="font-semibold hover:text-[var(--athar-teal)]"
                  >
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="block text-[var(--athar-gray)]">Location</span>
                  <span className="font-semibold">{site.locationDetail}</span>
                </li>
              </ul>
            </div>

            <div className="border border-[var(--athar-gray-light)] bg-[var(--athar-off)] p-6">
              <p className="font-ar text-base text-[var(--athar-black)]">
                تواصل معنا وأخبرنا بما تحتاجه — موقع، نظام، أو منتج رقمي.
              </p>
            </div>
          </aside>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
