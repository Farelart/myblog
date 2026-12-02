"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "experience" },
  { href: "/projects", label: "projects" },
  { href: "/writing", label: "writing" },
  { href: "/hobbies", label: "hobbies" },
  { href: "/contact", label: "contact" },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Sections" className="flex flex-wrap gap-x-7 gap-y-2 text-[15px]">
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "text-foreground underline decoration-1 underline-offset-[7px]"
                : "text-(--muted) transition-colors hover:text-foreground"
            }
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
