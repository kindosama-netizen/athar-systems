import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-[var(--athar-teal)] !text-white hover:bg-[var(--athar-teal-soft)] hover:!text-[var(--athar-black)]",
  secondary:
    "border border-[var(--athar-gray-light)] bg-transparent text-[var(--athar-black)] hover:border-[var(--athar-black)]",
  ghost:
    "bg-transparent text-[var(--athar-black)] underline-offset-4 hover:underline",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-[var(--radius-sm)] px-5 py-3 font-[family-name:var(--font-manrope)] text-sm font-bold transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
