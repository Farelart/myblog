// Small line drawings that sit inline in the intro, next to the two things
// Farel works on. Hand-written SVG, drawn for this site.

type IconProps = { className?: string };

const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

/** A document with a magnifying glass over it: enterprise search. */
export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      {/* back sheet */}
      <path d="M12 6 L30 6 L30 34 L12 34 Z" fill="var(--background)" {...stroke} transform="rotate(-8 21 20)" />
      {/* front sheet with text lines */}
      <path d="M9 9 L27 9 L27 37 L9 37 Z" fill="var(--background)" {...stroke} />
      <path d="M13 15 H23 M13 19 H23 M13 23 H19" {...stroke} />
      {/* magnifier */}
      <circle cx="27" cy="27" r="7" fill="var(--background)" {...stroke} />
      <path d="M32 32 L38 38" {...stroke} strokeWidth={2.2} />
    </svg>
  );
}

/** An isometric chip: LLM inference on real hardware. */
export function ChipIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      {/* pins on the two front edges */}
      <path
        d="M9 27.5 L9 31 M14 30 L14 33.5 M19 32.5 L19 36 M25 32.5 L25 36 M30 30 L30 33.5 M35 27.5 L35 31"
        {...stroke}
      />
      {/* slab: top face and thickness */}
      <path d="M22 10 L40 19 L22 28 L4 19 Z" fill="var(--background)" {...stroke} />
      <path d="M4 19 L4 23 L22 32 L40 23 L40 19" fill="var(--background)" {...stroke} />
      <path d="M22 28 L22 32" {...stroke} />
      {/* die on top */}
      <path d="M22 14.5 L31 19 L22 23.5 L13 19 Z" {...stroke} />
    </svg>
  );
}
