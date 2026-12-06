"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", exact: true },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex gap-1 overflow-x-auto rounded-full border border-[#e7e1d6] bg-[#fffdf9] p-1.5 hide-scrollbar"
      aria-label="Admin sections"
    >
      {links.map((link) => {
        const active = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${
              active
                ? "bg-[#0b1220] text-white"
                : "text-slate-500 hover:bg-[#f3eee4] hover:text-[#0b1220]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
