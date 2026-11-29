import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Digital products from Athar Systems — websites, ops systems, custom apps, and automation.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Productized offerings for growing companies."
        arabic="باقات واضحة تبدأ منها وتنمو معها."
        text="Start with a clear package. Expand into systems, applications, and automation as your needs grow."
      />

      <Section className="!pt-12">
        <div className="space-y-5">
          {products.map((product, index) => (
            <article
              key={product.slug}
              id={product.slug}
              className="group relative overflow-hidden border border-[var(--athar-gray-light)] bg-white transition-colors hover:border-[var(--athar-black)]"
            >
              <div
                className="absolute inset-y-0 left-0 w-1.5"
                style={{ background: product.accent }}
              />
              <div className="grid gap-6 p-6 pl-7 md:grid-cols-[90px_1.2fr_1fr] md:p-8 md:pl-9">
                <p className="font-[family-name:var(--font-manrope)] text-sm font-bold text-[var(--athar-teal)]">
                  0{index + 1}
                </p>
                <div>
                  <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em]">
                    {product.name}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--athar-gray)]">
                    {product.summary}
                  </p>
                </div>
                <ul className="space-y-2 self-center">
                  {product.points.map((point) => (
                    <li
                      key={point}
                      className="border border-[var(--athar-gray-light)] bg-[var(--athar-off)] px-3 py-2.5 text-sm text-[var(--athar-black)]"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 border border-[var(--athar-gray-light)] bg-[var(--athar-black)] p-8 text-white md:grid-cols-[1.3fr_auto] md:items-center">
          <div>
            <h3 className="font-[family-name:var(--font-manrope)] text-xl font-bold">
              Need something more specific?
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-neutral-400">
              We also design custom software products when your process does not fit a
              ready package.
            </p>
          </div>
          <Button href="/contact">Request a proposal</Button>
        </div>
      </Section>
    </>
  );
}
