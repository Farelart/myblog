"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiCornerDownLeft, FiSearch } from "react-icons/fi";

export type SearchItem = {
  group: "Pages" | "Writing" | "Projects" | "Experience";
  title: string;
  subtitle?: string;
  /** Extra words that should match but aren't shown (tags, topics…). */
  keywords?: string;
  href: string;
  newTab?: boolean;
};

const GROUPS: SearchItem["group"][] = ["Pages", "Writing", "Projects", "Experience"];

const noopSubscribe = () => () => {};

function matches(item: SearchItem, query: string) {
  const hay = `${item.title} ${item.subtitle ?? ""} ${item.keywords ?? ""}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

/** A "Search" button in the top bar that opens a ⌘K palette over the whole site. */
export function SearchPalette({ items }: { items: SearchItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // "⌘K" on Apple devices, "Ctrl K" elsewhere; the server renders "⌘K".
  const isMac = useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform),
    () => true,
  );

  const results = useMemo(() => {
    const found = items.filter((i) => matches(i, query));
    // Keep the group order stable so the arrow keys move top to bottom.
    return GROUPS.flatMap((g) => found.filter((i) => i.group === g));
  }, [items, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (item: SearchItem) => {
      close();
      if (item.newTab) window.open(item.href, "_blank", "noopener,noreferrer");
      else router.push(item.href);
    },
    [close, router],
  );

  // ⌘K / Ctrl+K anywhere, and "/" when not typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing && !open)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    }
  };

  let index = -1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 items-center gap-2 rounded-full border border-(--border) bg-(--card) pl-3 pr-2 text-[14px] text-(--muted) transition-colors hover:border-(--border-strong) hover:text-foreground"
        aria-label="Search the site"
      >
        <FiSearch className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="ml-2 hidden rounded-md border border-(--border) bg-(--surface) px-1.5 py-0.5 font-(family-name:--font-plex-mono) text-[11px] text-(--muted) sm:inline">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      {/* Rendered into <body>, not inside the top bar: the bar is animated on
          first visit, and an animated ancestor would trap this fixed overlay
          inside the bar and under the page content. */}
      {open && createPortal(
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-(--overlay) px-4 pt-[12vh] backdrop-blur-[2px]"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-(--border-strong) bg-(--card) shadow-(--shadow-pop)"
          >
            <div className="flex items-center gap-3 border-b border-(--border) px-4">
              <FiSearch className="h-[18px] w-[18px] shrink-0 text-(--muted)" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Search the site…"
                className="h-14 w-full bg-transparent text-[16px] text-foreground outline-none placeholder:text-(--muted)"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `search-item-${active}` : undefined}
              />
              <button
                type="button"
                onClick={close}
                className="rounded-md border border-(--border) px-1.5 py-0.5 font-(family-name:--font-plex-mono) text-[11px] text-(--muted) hover:text-foreground"
              >
                esc
              </button>
            </div>

            <div ref={listRef} id="search-results" role="listbox" className="max-h-[56vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="px-3 py-10 text-center text-[14px] text-(--muted)">
                  Nothing found for “{query}”.
                </p>
              ) : (
                GROUPS.map((group) => {
                  const inGroup = results.filter((r) => r.group === group);
                  if (inGroup.length === 0) return null;
                  return (
                    <div key={group} className="mb-1 last:mb-0">
                      <p className="px-3 pb-1.5 pt-3 font-(family-name:--font-plex-mono) text-[10.5px] uppercase tracking-[0.16em] text-(--muted)">
                        {group}
                      </p>
                      {inGroup.map((item) => {
                        index += 1;
                        const i = index;
                        const on = i === active;
                        return (
                          <button
                            key={`${item.group}-${item.href}-${item.title}`}
                            id={`search-item-${i}`}
                            data-index={i}
                            type="button"
                            role="option"
                            aria-selected={on}
                            onMouseMove={() => setActive(i)}
                            onClick={() => go(item)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              on ? "bg-(--surface-2)" : ""
                            }`}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] text-foreground">{item.title}</span>
                              {item.subtitle && (
                                <span className="mt-0.5 block truncate text-[13px] text-(--muted)">{item.subtitle}</span>
                              )}
                            </span>
                            {on &&
                              (item.newTab ? (
                                <FiArrowUpRight className="h-4 w-4 shrink-0 text-(--muted)" aria-hidden="true" />
                              ) : (
                                <FiCornerDownLeft className="h-4 w-4 shrink-0 text-(--muted)" aria-hidden="true" />
                              ))}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-(--border) bg-(--surface-3) px-4 py-2.5 font-(family-name:--font-plex-mono) text-[11px] text-(--muted)">
              <span>↑↓ move</span>
              <span>↵ open</span>
              <span>esc close</span>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
