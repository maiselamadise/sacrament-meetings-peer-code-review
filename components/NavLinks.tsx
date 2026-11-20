"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

const baseLinks = [
  { href: "/", label: "Home" },
  { href: "/meetings", label: "Meetings" },
  { href: "/hymns", label: "Hymns" },
];

const memberLinks = [
  { href: "/meetings/new", label: "Create Form" },
  { href: "/reminders", label: "Reminders" },
];

const guestLinks = [
  { href: "/login", label: "Log In" },
  { href: "/signup", label: "Sign Up" },
];

export default function NavLinks() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const links = [...baseLinks, ...(session?.user ? memberLinks : guestLinks)];

  return (
    <nav aria-label="Main navigation" className="flex flex-wrap gap-1">
      {links.map((link) => {
        const isActive =
          link.href === "/" ? pathname === link.href : pathname.startsWith(link.href);

        return (
          <Link
            aria-current={isActive ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-sky-800 text-white"
                : "text-slate-700 hover:bg-slate-100"
            }`}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
