import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Section, SectionHeader } from "@/components/Section";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Digital products from Athar Systems — websites, ops systems, custom apps, and automation.",
};

export default function ProductsPage() {
  return (
    <>
      <Section className="border-b border-[var(--athar-gray-light)] !pb-12">
        <SectionHeader
          eyebrow="Products"
          title="Productized offerings for growing companies."
          text="Start with a clear package. Expand into systems, applications, and automation as your needs grow."
        />
      </Section>

      <Section className="!pt-10">
        <div className="space-y-4">
          {products.map((product, index) => (
            <article
              key={product.slug}
              id={product.slug}
              className="grid gap-6 border border-[var(--athar-gray-light)] bg-white p-6 md:grid-cols-[80px_1.2fr_1fr] md:p-8"
            >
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
                    className="border-l-2 border-[var(--athar-teal)] pl-3 text-sm text-[var(--athar-black)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 border border-[var(--athar-gray-light)] bg-[var(--athar-off)] p-8">
          <h3 className="font-[family-name:var(--font-manrope)] text-xl font-bold">
            Need something more specific?
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--athar-gray)]">
            We also design custom software products when your process does not fit a
            ready package.
          </p>
          <div className="mt-6">
            <Button href="/contact">Request a proposal</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
