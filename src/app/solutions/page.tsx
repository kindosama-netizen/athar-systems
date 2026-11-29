import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { solutions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Athar Systems solutions for websites, business systems, applications, and automation.",
};

const details = [
  {
    title: "Websites",
    body: "We design and build websites that communicate trust quickly — clean structure, strong messaging, and clear calls to action.",
    outcomes: ["Brand-aligned presence", "Lead capture flows", "Mobile-first performance"],
  },
  {
    title: "Business Systems",
    body: "We implement and customize operational systems so sales, inventory, accounting, and teams work from one source of truth.",
    outcomes: ["ERP setup & customization", "Process documentation", "Handover & training"],
  },
  {
    title: "Applications",
    body: "When off-the-shelf tools fall short, we build applications shaped around your real workflows and constraints.",
    outcomes: ["Custom web apps", "Internal dashboards", "Integrations & APIs"],
  },
  {
    title: "Automation",
    body: "We connect the tools you already use and remove repetitive steps that slow teams down every week.",
    outcomes: ["Workflow automation", "Data synchronization", "Operational alerts"],
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Systems for every stage of growth."
        arabic="حلول عملية لكل مرحلة من نمو عملك."
        text="Whether you need presence, operations, or custom software — we design for impact, not complexity."
      />

      <section className="border-b border-[var(--athar-gray-light)] bg-[var(--athar-off)]">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-5 md:px-8">
          {solutions.map((item) => (
            <span
              key={item.title}
              className="border border-[var(--athar-gray-light)] bg-white px-3 py-1.5 font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.08em] uppercase text-[var(--athar-gray)]"
            >
              {item.title}
            </span>
          ))}
        </div>
      </section>

      <Section className="!pt-12">
        <div className="space-y-6">
          {details.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-6 border border-[var(--athar-gray-light)] bg-white p-6 md:grid-cols-[1fr_1fr] md:p-8"
            >
              <div>
                <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-teal)] uppercase">
                  Solution 0{index + 1}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.03em]">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-7 text-[var(--athar-gray)]">
                  {item.body}
                </p>
              </div>
              <ul className="space-y-3 self-center">
                {item.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 border border-[var(--athar-gray-light)] bg-[var(--athar-off)] px-4 py-3 text-sm"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--athar-teal)]" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/contact">Discuss your solution</Button>
        </div>
      </Section>
    </>
  );
}
