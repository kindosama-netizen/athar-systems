import Link from "next/link";
import { Button } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { Section, SectionHeader } from "@/components/Section";
import { highlights, products, projects, site, solutions } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="ripple-stage overflow-hidden border-b border-[var(--athar-gray-light)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:px-8 md:pb-24 md:pt-20">
          <div className="relative z-10 min-w-0">
            <div className="rise inline-flex items-center gap-2 border border-[var(--athar-gray-light)] bg-white px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--athar-teal)]" />
              <p className="font-[family-name:var(--font-manrope)] text-[11px] font-bold tracking-[0.16em] text-[var(--athar-black)] uppercase">
                Athar Systems · Jordan
              </p>
            </div>
            <h1 className="rise rise-delay-1 mt-6 font-[family-name:var(--font-manrope)] text-4xl font-bold tracking-[-0.045em] text-[var(--athar-black)] md:text-5xl md:leading-[1.05] lg:text-[3.5rem]">
              We build systems that leave an impact.
            </h1>
            <p className="rise rise-delay-2 mt-4 font-ar text-xl text-[var(--athar-black)]">
              نبني أنظمة ومنتجات رقمية تترك أثرًا في أعمالك.
            </p>
            <p className="rise rise-delay-2 mt-5 max-w-lg text-base leading-7 text-[var(--athar-gray)]">
              Websites, business systems, and software products designed to
              simplify operations and help businesses grow.
            </p>
            <div className="rise rise-delay-3 mt-8 flex flex-wrap gap-3">
              <Button href="/solutions">Explore Solutions</Button>
              <Button href="/portfolio" variant="secondary">
                See Projects
              </Button>
            </div>
          </div>

          <div className="rise rise-delay-2 relative z-10">
            <div className="hero-panel flex flex-col justify-between p-7 md:min-h-[360px] md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-teal)] uppercase">
                    Brand Mark
                  </p>
                  <p className="mt-2 text-sm text-[var(--athar-gray)]">
                    Impact Ripple · Precision Mono
                  </p>
                </div>
                <span className="border border-[var(--athar-gray-light)] px-2.5 py-1 font-[family-name:var(--font-manrope)] text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--athar-gray)]">
                  Live
                </span>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center py-8">
                <div className="mark-orbit">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/mark.svg" alt="" className="relative z-10 h-16 w-16" />
                </div>
                <p className="mt-6 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[0.14em]">
                  ATHAR
                </p>
                <p className="mt-2 font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.36em] text-[var(--athar-gray)]">
                  SYSTEMS
                </p>
                <p className="mt-4 text-sm text-[var(--athar-gray)]">{site.tagline}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-[var(--athar-gray-light)] pt-5">
                <div>
                  <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.1em] text-[var(--athar-gray)] uppercase">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-semibold">Products & Systems</p>
                </div>
                <div>
                  <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.1em] text-[var(--athar-gray)] uppercase">
                    Model
                  </p>
                  <p className="mt-1 text-sm font-semibold">Online · Jordan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--athar-gray-light)] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-[var(--athar-gray-light)] md:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.value} className="bg-white px-5 py-6 md:px-6">
              <p className="font-[family-name:var(--font-manrope)] text-lg font-bold tracking-[-0.02em]">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-[var(--athar-gray)]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section>
        <SectionHeader
          eyebrow="Solutions"
          title="Four ways we move businesses forward."
          text="From public-facing websites to internal systems — built with the same precision."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((item, index) => (
            <Link
              key={item.title}
              href="/solutions"
              className="solution-tile border border-[var(--athar-gray-light)] bg-[var(--athar-off)] p-6 md:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-[var(--athar-gray-light)] bg-white font-[family-name:var(--font-manrope)] text-sm font-bold text-[var(--athar-teal)]">
                  {item.icon}
                </span>
                <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[var(--athar-gray)]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[var(--athar-gray)]">{item.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section className="bg-[var(--athar-off)]">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Products"
            title="Ready offerings you can start with."
            text="Clear packages for companies that need results, not endless discovery workshops."
          />
          <Button href="/products" variant="secondary" className="shrink-0 self-start md:mb-10">
            Browse products
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {products.map((product, index) => (
            <Link
              key={product.slug}
              href={`/products#${product.slug}`}
              className="group relative overflow-hidden border border-[var(--athar-gray-light)] bg-white p-6 transition-colors hover:border-[var(--athar-black)] md:p-7"
            >
              <div
                className="absolute inset-y-0 left-0 w-1"
                style={{ background: product.accent }}
              />
              <div className="flex items-start justify-between gap-4 pl-2">
                <div>
                  <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.12em] text-[var(--athar-gray)] uppercase">
                    Package 0{index + 1}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-manrope)] text-lg font-bold group-hover:text-[var(--athar-teal)]">
                    {product.name}
                  </h3>
                </div>
                <span className="mt-1 text-[var(--athar-gray)] transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </div>
              <p className="mt-3 pl-2 text-sm leading-6 text-[var(--athar-gray)]">
                {product.summary}
              </p>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Projects"
            title="Selected work with live links."
            text="Real websites and business systems delivered for growing teams."
          />
          <Button href="/portfolio" variant="secondary" className="shrink-0 self-start md:mb-10">
            All projects
          </Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((project, index) => (
            <ProjectCard key={project.name} {...project} index={index} />
          ))}
        </div>
      </Section>

      <Section className="border-t border-[var(--athar-gray-light)] bg-[var(--athar-black)] text-white">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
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
          <div className="border border-neutral-800 bg-neutral-950 p-6">
            <p className="font-ar text-lg text-white">{site.taglineAr}</p>
            <p className="mt-4 text-sm text-neutral-400">{site.locationDetail}</p>
            <p className="mt-2 text-sm text-neutral-300">{site.phoneDisplay}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
