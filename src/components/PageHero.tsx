type PageHeroProps = {
  eyebrow: string;
  title: string;
  text?: string;
  arabic?: string;
};

export function PageHero({ eyebrow, title, text, arabic }: PageHeroProps) {
  return (
    <section className="page-hero border-b border-[var(--athar-gray-light)]">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <p className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.18em] text-[var(--athar-teal)] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-manrope)] text-4xl font-bold tracking-[-0.04em] text-[var(--athar-black)] md:text-5xl md:leading-[1.08]">
          {title}
        </h1>
        {arabic ? (
          <p className="font-ar mt-3 text-lg text-[var(--athar-black)]">{arabic}</p>
        ) : null}
        {text ? (
          <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--athar-gray)]">{text}</p>
        ) : null}
      </div>
    </section>
  );
}
