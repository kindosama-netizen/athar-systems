import type { Metadata } from "next";
import { Button } from "@/components/Button";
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
      <Section className="border-b border-[var(--athar-gray-light)] !pb-12">
        <SectionHeader
          eyebrow="About"
          title="A systems company built around impact."
          text="Athar Systems is an online company based in Jordan. We help businesses turn digital presence and operations into reliable growth infrastructure."
        />
        <p className="font-ar max-w-2xl text-lg text-[var(--athar-black)]">
          {site.nameAr} — {site.taglineAr}
        </p>
      </Section>

      <Section className="!pt-12">
        <div className="grid gap-10 md:grid-cols-3">
          {principles.map((item) => (
            <article key={item.title} className="border-t border-[var(--athar-black)] pt-5">
              <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold">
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
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.03em]">
            Online from Jordan. Built for businesses that want clarity.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[var(--athar-gray)]">
            We work remotely with founders and operators who need digital systems that
            are practical, maintainable, and ready to scale — from first website to full
            operational stack.
          </p>
          <div className="mt-8">
            <Button href="/contact">Work with Athar Systems</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
