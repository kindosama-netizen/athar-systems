import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export function Section({ children, className = "", id }: SectionProps) {
  return (
    <section id={id} className={`px-5 py-16 md:px-8 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  text,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`mb-10 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? (
        <p className="mb-3 font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.16em] text-[var(--athar-teal)] uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-[-0.03em] text-[var(--athar-black)] md:text-4xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-7 text-[var(--athar-gray)]">{text}</p>
      ) : null}
    </div>
  );
}
