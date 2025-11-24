"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Start" },
  { href: "/projecten", label: "Projecten" },
  { href: "/documenten", label: "Documenten" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  const activePath = usePathname() ?? "/";

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-zand/95 backdrop-blur supports-[backdrop-filter]:bg-zand/70">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-base font-semibold text-inkt">
          Allexanderb
        </Link>
        <nav className="flex gap-2 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? activePath === "/"
                : activePath.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1 transition ${
                  isActive
                    ? "bg-inkt text-white"
                    : "text-neutral-600 hover:text-inkt"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

