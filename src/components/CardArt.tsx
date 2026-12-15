// Drawn thumbnails for cards that have no screenshot yet. One stroke colour,
// one weight, a black background and a single pastel accent per drawing.

export type Art = "search" | "bars" | "map" | "graph" | "keywords" | "gpu" | "loop";

/**
 * `cover` is the large version for article pages: the drawing is centred in a
 * box of any shape (the box supplies the background) and strokes keep a fine,
 * fixed width instead of growing with the scale.
 */
// How far each drawing's own bounds sit from the frame's centre, measured
// with getBBox in the browser: shifting by this puts every drawing at the
// exact centre of its thumbnail and of its cover.
const CENTER: Record<Art, [number, number]> = {
  search: [0, -7],
  bars: [0, 1.3],
  map: [-5, 0],
  graph: [0, 0],
  keywords: [-3, -2],
  gpu: [-3, 1],
  loop: [-35.5, 0],
};

export function CardArt({ art, cover = false }: { art: Art; cover?: boolean }) {
  const stroke = cover
    ? { strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" as const }
    : { strokeWidth: 1.2 };
  const line = { stroke: "var(--art-ink)", ...stroke, fill: "none" };
  const faint = { stroke: "var(--art-faint)", ...stroke, fill: "none" };
  // Lines drawn on top of a pastel shape are dark.
  const onColour = { stroke: "var(--art-on-colour)", ...stroke, fill: "none" };
  return (
    <svg
      viewBox={cover ? "20 20 280 140" : "0 0 320 180"}
      className="block h-full w-full"
      aria-hidden="true"
    >
      {!cover && <rect width="320" height="180" fill="var(--art-paper)" />}
      <g transform={`translate(${CENTER[art][0]} ${CENTER[art][1]})`}>

      {art === "search" && (
        <g>
          <rect x="60" y="40" width="200" height="28" rx="14" {...line} fill="var(--art-card)" />
          <circle cx="80" cy="54" r="6" {...line} />
          <path d="M84.5 58.5 L89 63" {...line} />
          <path d="M100 54 H190" {...faint} />
          {[88, 112, 136].map((y, i) => (
            <g key={y}>
              <rect x="60" y={y} width="200" height="18" rx="3" {...line} fill={i === 0 ? "var(--art-yellow)" : "var(--art-card)"} />
              <path d={`M70 ${y + 9} H${200 - i * 30}`} {...(i === 0 ? onColour : faint)} />
            </g>
          ))}
        </g>
      )}

      {art === "bars" && (
        <g>
          <path d="M50 145 H270 M50 145 V35" {...line} />
          {[60, 95, 75, 120, 100, 135, 150].map((h, i) => (
            <rect key={i} x={62 + i * 29} y={145 - h * 0.75} width="18" height={h * 0.75} {...line} fill={i === 6 ? "var(--art-blue)" : "var(--art-stone)"} />
          ))}
        </g>
      )}

      {art === "map" && (
        <g>
          <path d="M40 120 C80 60 120 140 160 90 S240 60 280 100" {...line} />
          <path d="M40 70 C90 100 130 40 180 70 S250 130 290 60" {...faint} stroke="var(--art-rule)" />
          {[
            [90, 92],
            [150, 98],
            [205, 74],
            [250, 88],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" {...line} fill={i === 2 ? "var(--art-red)" : "var(--art-card)"} />
              {/* the red pin keeps a white centre in both themes */}
              <circle cx={x} cy={y} r="2.5" fill={i === 2 ? "#ffffff" : "var(--art-ink)"} />
            </g>
          ))}
        </g>
      )}

      {art === "graph" && (
        <g>
          {[
            [80, 60, 160, 90],
            [160, 90, 240, 55],
            [160, 90, 120, 140],
            [160, 90, 225, 135],
          ].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} {...line} />
          ))}
          {[
            [80, 60],
            [240, 55],
            [120, 140],
            [225, 135],
          ].map(([x, y], i) => (
            <rect key={i} x={x - 16} y={y - 11} width="32" height="22" rx="4" {...line} fill="var(--art-card)" />
          ))}
          <circle cx="160" cy="90" r="16" {...line} fill="var(--art-violet)" />
        </g>
      )}

      {/* Words on the left, matched to one meaning on the right. */}
      {art === "keywords" && (
        <g>
          {[
            [48, 50, 70],
            [48, 82, 92],
            [48, 114, 60],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height="20" rx="10" {...line} fill="var(--art-card)" />
              <path d={`M${x + w + 6} ${y + 10} C 190 ${y + 10} 190 90 214 90`} {...faint} />
            </g>
          ))}
          <rect x="214" y="72" width="64" height="36" rx="6" {...line} fill="var(--art-yellow)" />
          <path d="M226 86 H266 M226 95 H252" {...onColour} />
        </g>
      )}

      {/* Requests queued into one chip. */}
      {art === "gpu" && (
        <g>
          {[46, 70, 94, 118].map((y) => (
            <g key={y}>
              <rect x="44" y={y} width="70" height="14" rx="3" {...line} fill="var(--art-card)" />
              <path d={`M120 ${y + 7} H170`} {...faint} />
            </g>
          ))}
          <rect x="176" y="50" width="96" height="80" rx="6" {...line} fill="var(--art-card)" />
          <rect x="198" y="68" width="52" height="44" rx="3" {...line} fill="var(--art-blue)" />
          {[60, 76, 92, 108, 120].map((y) => (
            <path key={y} d={`M272 ${y} H282 M166 ${y} H176`} {...line} />
          ))}
        </g>
      )}

      {/* An agent loop: look, decide, retrieve, back again. */}
      {art === "loop" && (
        <g>
          <path d="M160 46 A44 44 0 1 1 116 90" {...line} />
          <path d="M116 90 l-5 -8 M116 90 l8 -5" {...line} />
          {[
            [160, 46],
            [204, 90],
            [160, 134],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="10" {...line} fill={i === 1 ? "var(--art-violet)" : "var(--art-card)"} />
          ))}
          <rect x="226" y="72" width="54" height="36" rx="4" {...line} fill="var(--art-card)" />
          <path d="M214 90 H226 M236 84 H270 M236 92 H262 M236 100 H266" {...faint} />
        </g>
      )}
      </g>
    </svg>
  );
}
