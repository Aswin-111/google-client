"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/marketing/features", label: "Features" },
  { href: "/marketing/pricing", label: "Pricing" },
  { href: "/marketing/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/marketing" className="font-bold tracking-tight">
          Review SaaS
        </Link>
        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm ${
                pathname === l.href ? "text-black" : "text-neutral-600 hover:text-black"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/auth/login"
            className="rounded-lg px-3 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100"
          >
            Log in
          </Link>
          <Link
            href="/auth/register"
            className="rounded-lg bg-neutral-900 px-3 py-1.5 text-sm text-white hover:bg-neutral-800"
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
