"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--athar-gray-light)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 font-[family-name:var(--font-manrope)] text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--athar-off)] text-[var(--athar-teal)]"
                    : "text-[var(--athar-gray)] hover:bg-[var(--athar-off)] hover:text-[var(--athar-black)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" className="!py-2.5 !px-4">
            Talk to us
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--athar-gray-light)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1.5">
            <span className="h-px w-full bg-[var(--athar-black)]" />
            <span className="h-px w-full bg-[var(--athar-black)]" />
            <span className="h-px w-full bg-[var(--athar-black)]" />
          </span>
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--athar-gray-light)] bg-white px-5 py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--athar-black)]"
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="mt-2 w-full" >
              Talk to us
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
