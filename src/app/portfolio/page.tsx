import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected Athar Systems projects across websites, ERP, and custom software.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Work that moved operations forward."
        arabic="مشاريع حقيقية بروابط مباشرة."
        text="Live websites and business systems delivered for companies in Jordan and beyond."
      />

      <Section className="!pt-12">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} {...project} index={index} />
          ))}
        </div>

        <div className="mt-14 grid gap-6 border border-[var(--athar-gray-light)] bg-[var(--athar-off)] p-8 md:grid-cols-[1.2fr_auto] md:items-center">
          <div>
            <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold">
              Want similar clarity for your business?
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--athar-gray)]">
              Share your current challenge and we will map a practical path — website,
              system, or product.
            </p>
          </div>
          <Button href="/contact">Book an intro call</Button>
        </div>
      </Section>
    </>
  );
}
