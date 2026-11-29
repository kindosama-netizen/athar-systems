import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeader } from "@/components/Section";
import { principles, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "About Athar Systems — how we design digital products and business systems.",
};

const steps = [
  {
    title: "Understand",
    text: "We map the real workflow, constraints, and outcome you need — before proposing tools.",
  },
  {
    title: "Design",
    text: "We define structure, scope, and interfaces with precision so delivery stays focused.",
  },
  {
    title: "Build",
    text: "We implement websites, systems, or applications with clean foundations you can extend.",
  },
  {
    title: "Handover",
    text: "You receive a working product, documentation, and a clear path for support and growth.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A systems company built around impact."
        arabic={`${site.nameAr} — ${site.taglineAr}`}
        text="Athar Systems is an online company based in Jordan. We help businesses turn digital presence and operations into reliable growth infrastructure."
      />

      <Section className="!pt-12">
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.title}
              className="border border-[var(--athar-gray-light)] bg-[var(--athar-off)] p-6"
            >
              <div className="h-1 w-10 bg-[var(--athar-teal)]" />
              <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-xl font-bold">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-[var(--athar-off)]">
        <SectionHeader
          eyebrow="How we work"
          title="A clear process from first conversation to handover."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="border border-[var(--athar-gray-light)] bg-white p-6"
            >
              <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-teal)] uppercase">
                Step 0{index + 1}
              </p>
              <h3 className="mt-3 font-[family-name:var(--font-manrope)] text-lg font-bold">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 border border-[var(--athar-gray-light)] p-8 md:grid-cols-[1.3fr_auto] md:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.03em]">
              Online from Jordan. Built for businesses that want clarity.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--athar-gray)]">
              We work remotely with founders and operators who need digital systems that
              are practical, maintainable, and ready to scale — from first website to full
              operational stack.
            </p>
          </div>
          <Button href="/contact">Work with Athar Systems</Button>
        </div>
      </Section>
    </>
  );
}
