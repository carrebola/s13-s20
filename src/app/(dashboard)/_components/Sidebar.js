"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const dashboardLinks = [
  { href: "/dashboard", label: "Resum" },
  { href: "/dashboard/settings", label: "Configuracio" },
  { href: "/dashboard/estadistiques", label: "Estadistiques" },
];

function isActive(pathname, href) {
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="rounded-lg border bg-white p-4 shadow-sm" aria-label="Menu del dashboard">
      <p className="mb-3 text-sm font-semibold text-slate-500">Tauler</p>
      <nav className="flex flex-col gap-2">
        {dashboardLinks.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded px-2 py-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                active ? "bg-blue-100 font-semibold text-blue-900" : "hover:bg-slate-100 hover:text-blue-600"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}