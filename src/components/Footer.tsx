import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--athar-gray-light)] bg-[var(--athar-off)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-[var(--athar-gray)]">
            {site.description}
          </p>
          <p className="mt-3 font-[family-name:var(--font-alexandria)] text-sm text-[var(--athar-black)]">
            {site.nameAr} — {site.taglineAr}
          </p>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-gray)] uppercase">
            Navigate
          </h2>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-[var(--athar-black)] hover:text-[var(--athar-teal)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-[0.14em] text-[var(--athar-gray)] uppercase">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-[var(--athar-black)]">
            <li>{site.locationDetail}</li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="hover:text-[var(--athar-teal)]"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone}`}
                className="hover:text-[var(--athar-teal)]"
              >
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="hover:text-[var(--athar-teal)]"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--athar-gray-light)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-[var(--athar-gray)] md:flex-row md:items-center md:justify-between md:px-8">
          <span>© 2026 Athar Systems. All rights reserved.</span>
          <span className="font-[family-name:var(--font-manrope)] tracking-[0.08em]">
            PRECISION · IMPACT · SYSTEMS
          </span>
        </div>
      </div>
    </footer>
  );
}
