"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const siteLinks = [
  { href: "/", label: "Inici" },
  { href: "/sobre", label: "Sobre" },
  { href: "/serveis", label: "Serveis" },
  { href: "/contacte", label: "Contacte" },
  { href: "/blog", label: "Blog" },
  { href: "/api-demo", label: "API Demo" },
  { href: "/dashboard", label: "Dashboard" },
];

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegacion principal" className="flex flex-wrap gap-2">
      {siteLinks.map((item) => {
        const active = isActive(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`rounded px-2 py-1 underline-offset-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              active ? "bg-blue-100 font-semibold text-blue-900 underline" : "hover:bg-slate-100 hover:underline"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}