"use client";

import { useEffect, useState } from "react";

/** Sticky contents list; the section you're reading is highlighted. */
export function ArticleToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const update = () => {
      // The last heading that has scrolled past a line a third of the way down.
      const line = window.innerHeight / 3;
      let current: string | null = null;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= line) current = h.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="Contents" className="sticky top-12">
      <p className="font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.16em] text-(--muted)">
        Contents
      </p>
      <ol className="mt-4 space-y-2.5 border-l border-(--border)">
        {items.map((item, i) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`-ml-px flex gap-2.5 border-l py-0.5 pl-4 text-[13.5px] leading-snug transition-colors ${
                  on
                    ? "border-foreground text-foreground"
                    : "border-transparent text-(--muted) hover:text-foreground"
                }`}
              >
                <span className="font-(family-name:--font-plex-mono) text-[11px] leading-[1.6] opacity-70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
