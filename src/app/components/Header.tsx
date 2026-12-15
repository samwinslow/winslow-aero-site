"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import MenuIcon from "./icons/MenuIcon";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[var(--background)]/80 backdrop-blur">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start text-lg font-semibold"
        >
          <Image
            src="/stamp/stamp-72.png"
            alt=""
            width={24}
            height={24}
            unoptimized
          />
          winslow.aero
        </Link>

        <nav className="col-start-2 hidden gap-1 sm:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-md px-3 py-1.5 text-sm font-medium hover:bg-black/[0.06]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="col-start-3 justify-self-end rounded-md p-1.5 hover:bg-black/[0.06] sm:hidden"
        >
          <MenuIcon open={menuOpen} className="h-5 w-5" />
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-black/10 px-6 py-4 sm:hidden"
        >
          <nav className="flex flex-col gap-1">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-black/[0.06]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
