import Link from "next/link";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { products, projects, site, solutions } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="ripple-stage overflow-hidden border-b border-[var(--athar-gray-light)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.2fr_0.8fr] md:gap-12 md:px-8 md:pb-24 md:pt-20">
          <div className="relative z-10 min-w-0">
            <p className="rise font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.18em] text-[var(--athar-teal)] uppercase">
              Athar Systems
            </p>
            <h1 className="rise rise-delay-1 mt-5 font-[family-name:var(--font-manrope)] text-4xl font-bold tracking-[-0.04em] text-[var(--athar-black)] md:text-5xl md:leading-[1.08] lg:text-6xl">
              We build systems that leave an impact.
            </h1>
            <p className="rise rise-delay-2 mt-3 font-ar text-lg text-[var(--athar-black)]">
              نبني أنظمة ومنتجات رقمية تترك أثرًا في أعمالك.
            </p>
            <p className="rise rise-delay-2 mt-5 max-w-lg text-base leading-7 text-[var(--athar-gray)]">
              Websites, business systems, and software products designed to
              simplify operations and help businesses grow.
            </p>
            <div className="rise rise-delay-3 mt-8 flex flex-wrap gap-3">
              <Button href="/solutions">Explore Solutions</Button>
              <Button href="/products" variant="secondary">
                View Products
              </Button>
            </div>
          </div>

          <div className="rise rise-delay-2 relative z-10 flex min-h-[260px] items-center justify-center md:min-h-[340px]">
            <div className="absolute inset-0 border border-[var(--athar-gray-light)] bg-[var(--athar-off)]" />
            <div className="relative flex flex-col items-center gap-5 px-6 py-10 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mark.svg" alt="" className="h-28 w-28 md:h-36 md:w-36" />
              <div>
                <p className="font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[0.12em]">
                  ATHAR
                </p>
                <p className="mt-2 font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.34em] text-[var(--athar-gray)]">
                  SYSTEMS
                </p>
                <p className="mt-4 text-sm text-[var(--athar-gray)]">{site.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader
          eyebrow="Solutions"
          title="Four ways we move businesses forward."
          text="From public-facing websites to internal systems — built with the same precision."
        />
        <div className="grid gap-px overflow-hidden border border-[var(--athar-gray-light)] bg-[var(--athar-gray-light)] md:grid-cols-2">
          {solutions.map((item) => (
            <div key={item.title} className="bg-white p-7 md:p-8">
              <h3 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-[var(--athar-off)]">
        <SectionHeader
          eyebrow="Products"
          title="Ready offerings you can start with."
          text="Clear packages for companies that need results, not endless discovery workshops."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.slug}
              href="/products"
              className="group border border-[var(--athar-gray-light)] bg-white p-6 transition-colors hover:border-[var(--athar-black)] md:p-7"
            >
              <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold group-hover:text-[var(--athar-teal)]">
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">
                {product.summary}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/products" variant="secondary">
            Browse all products
          </Button>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Projects"
          title="Selected work."
          text="A sample of systems and digital products delivered for growing teams."
        />
        <div className="divide-y divide-[var(--athar-gray-light)] border-y border-[var(--athar-gray-light)]">
          {projects.slice(0, 3).map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="grid gap-3 py-6 transition-colors hover:bg-[var(--athar-off)] md:grid-cols-[180px_1fr_1.2fr] md:items-start"
            >
              <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[var(--athar-teal)] uppercase">
                {project.sector}
              </p>
              <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold">
                {project.name}
              </h3>
              <p className="text-sm leading-6 text-[var(--athar-gray)]">{project.result}</p>
            </a>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/portfolio" variant="secondary">
            See all projects
          </Button>
        </div>
      </Section>

      <Section className="border-t border-[var(--athar-gray-light)] bg-[var(--athar-black)] text-white">
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.16em] text-[var(--athar-teal-soft)] uppercase">
            Next step
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.03em] md:text-4xl">
            Ready to build what matters?
          </h2>
          <p className="mt-4 text-base leading-7 text-neutral-400">
            Tell us what you need — a website, an operations system, or a custom
            product. We will reply with a clear next step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Start a conversation</Button>
            <Button
              href={`https://wa.me/${site.whatsapp}`}
              variant="secondary"
              className="!border-neutral-700 !text-white hover:!border-white"
            >
              WhatsApp
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
