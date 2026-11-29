import Link from "next/link";

type LogoProps = {
  variant?: "full" | "mark";
  className?: string;
};

export function Logo({ variant = "full", className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 text-[var(--athar-black)] no-underline ${className}`}
      aria-label="Athar Systems home"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mark.svg" alt="" className="h-8 w-8" />
      {variant === "full" ? (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-manrope)] text-[15px] font-bold tracking-[0.08em]">
            ATHAR
          </span>
          <span className="mt-1 font-[family-name:var(--font-manrope)] text-[10px] font-semibold tracking-[0.28em] text-[var(--athar-gray)]">
            SYSTEMS
          </span>
        </span>
      ) : null}
    </Link>
  );
}
