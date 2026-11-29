import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected Athar Systems projects across websites, ERP, and custom software.",
};

export default function PortfolioPage() {
  return (
    <>
      <Section className="border-b border-[var(--athar-gray-light)] !pb-12">
        <SectionHeader
          eyebrow="Projects"
          title="Work that moved operations forward."
          text="Live websites and business systems delivered for companies in Jordan and beyond."
        />
      </Section>

      <Section className="!pt-8">
        <div className="grid gap-4">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="grid gap-4 border border-[var(--athar-gray-light)] p-6 transition-colors hover:border-[var(--athar-black)] md:grid-cols-[80px_1fr_1.3fr_auto] md:items-center md:p-8"
            >
              <p className="font-[family-name:var(--font-manrope)] text-sm font-bold text-[var(--athar-gray)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[var(--athar-teal)] uppercase">
                  {project.sector}
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-manrope)] text-xl font-bold">
                  {project.name}
                </h2>
              </div>
              <p className="text-sm leading-6 text-[var(--athar-gray)] md:text-base">
                {project.result}
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center self-start rounded-[var(--radius-sm)] border border-[var(--athar-gray-light)] px-4 py-2.5 font-[family-name:var(--font-manrope)] text-sm font-semibold text-[var(--athar-black)] transition-colors hover:border-[var(--athar-black)] md:self-center"
              >
                View live
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 max-w-xl">
          <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold">
            Want similar clarity for your business?
          </h3>
          <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">
            Share your current challenge and we will map a practical path — website,
            system, or product.
          </p>
          <div className="mt-6">
            <Button href="/contact">Book an intro call</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
