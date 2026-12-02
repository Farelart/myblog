import type { ReactNode } from "react";

/** A numbered figure: a drawing on warm paper, with a short caption under it. */
export function Figure({ n, caption, children }: { n: number; caption: ReactNode; children: ReactNode }) {
  return (
    <figure className="article-figure">
      {/* On phones the drawing keeps a legible size and scrolls sideways
          inside its frame, instead of shrinking until the labels can't be read. */}
      <div className="overflow-x-auto rounded-2xl border border-(--border) bg-(--surface) px-3 py-4 [scrollbar-width:none] sm:px-6 sm:py-6">
        <div className="min-w-[520px]">{children}</div>
      </div>
      <figcaption className="mt-3 flex gap-3 text-[14px] leading-[1.55] text-(--muted)">
        <span className="shrink-0 pt-[2px] font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.14em]">
          Fig. {n}
        </span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
