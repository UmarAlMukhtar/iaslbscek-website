"use client";

import { useRef } from "react";
import Image from "next/image";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Committee", href: "#execom" },
  { label: "Reports", href: "#reports" },
];

const membershipUrl = "https://www.ieee.org/membership-catalog/productdetail/showProductDetailPage.html?product=MEMIA034&searchResults=Y";

export default function Navbar() {
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-background">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <a href="#hero" className="flex min-h-11 min-w-0 shrink items-center">
          <Image src="/ias-logo.svg" alt="IEEE IAS LBSCEK home" width={130} height={36} className="h-auto w-25 sm:w-32" />
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <a
            href={membershipUrl}
            className="inline-flex min-h-11 items-center rounded-full bg-charcoal px-3 text-sm font-semibold text-white hover:bg-accent-ink sm:px-5"
          >
            Join IEEE IAS
          </a>
          <details
            ref={menu}
            className="relative lg:hidden"
            onKeyDown={(event) => {
              if (event.key === "Escape" && menu.current?.open) {
                event.preventDefault();
                closeMenu();
                summary.current?.focus();
              }
            }}
          >
            <summary ref={summary} className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-lg border border-charcoal/20 px-2 text-sm font-semibold [&::-webkit-details-marker]:hidden sm:px-3">
              Menu <span aria-hidden="true">▾</span>
            </summary>
            <ul className="absolute top-full right-0 mt-2 w-48 rounded-xl border border-charcoal/15 bg-white p-2 shadow-lg">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} onClick={closeMenu} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold hover:bg-charcoal/5">{label}</a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
