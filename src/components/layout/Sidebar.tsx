"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/camera", label: "Camera" },
  { href: "/incidents", label: "Incidents" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden w-56 flex-col gap-1 border-r border-hairline bg-surface/80 p-4 backdrop-blur-sm md:flex">
      <div className="mb-6 flex items-center gap-2.5 px-2">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white"
          style={{ background: "linear-gradient(135deg, var(--color-accent-1), var(--color-accent-2))" }}
        >
          IX
        </span>
        <span className="font-mono text-sm font-semibold tracking-wide text-ink">
          IntruX
        </span>
      </div>
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
              isActive
                ? "bg-surface-raised text-ink"
                : "text-ink-dim hover:bg-surface-raised/60 hover:text-ink"
            }`}
          >
            {isActive && (
              <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-watch" />
            )}
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}