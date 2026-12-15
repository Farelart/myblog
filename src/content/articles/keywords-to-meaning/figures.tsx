// Figures for "From Keywords to Meaning". Hand-written SVG, one family:
// a single ink colour, 1.5px strokes, black cards, and one pastel accent
// doing the explaining in each drawing.

import type { ReactNode, SVGProps } from "react";

const ink = "var(--art-ink)";
const faint = "var(--art-faint)";
const muted = "var(--art-muted)";
const text = "var(--art-text)";
const yellow = "var(--art-yellow)";
const yellowSoft = "var(--art-yellow-soft)";
const blue = "var(--art-blue)";
const stone = "var(--art-stone)";
// Text that sits on a pastel shape is dark, without the black outline the
// page gives figure text (that outline keeps white text clear of lines).
const onColour = "var(--art-on-colour)";
const plain = { stroke: "none" };

const line = { stroke: ink, strokeWidth: 1.5, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Svg({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} role="img" aria-label={label} className="block h-auto w-full">
      {children}
    </svg>
  );
}

function Label({ children, ...p }: SVGProps<SVGTextElement>) {
  return (
    <text fontSize={10.5} letterSpacing="0.12em" fill={muted} {...p} style={{ fontFamily: "var(--font-plex-mono)", ...(p.fill === onColour ? plain : {}) }}>
      {children}
    </text>
  );
}

function Txt({ children, ...p }: SVGProps<SVGTextElement>) {
  return (
    <text fontSize={14} fill={text} {...p} style={{ fontFamily: "var(--font-dm-sans)", ...(p.fill === onColour ? plain : {}) }}>
      {children}
    </text>
  );
}

function Arrow({ x, y, stroke = ink }: { x: number; y: number; stroke?: string }) {
  return <path d={`M${x - 6} ${y - 4} L${x} ${y} L${x - 6} ${y + 4}`} {...line} stroke={stroke} />;
}

function Cross({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill="var(--art-card)" stroke={faint} strokeWidth={1.5} />
      <path d={`M${x - 3.5} ${y - 3.5} L${x + 3.5} ${y + 3.5} M${x + 3.5} ${y - 3.5} L${x - 3.5} ${y + 3.5}`} stroke={faint} strokeWidth={1.5} strokeLinecap="round" />
    </g>
  );
}

/* ── Fig. 1: the mismatch ── */
export function MismatchFigure() {
  const cards = [
    { y: 64, t: "Waterproof sneakers" },
    { y: 127, t: "Water-resistant trainers" },
    { y: 190, t: "Trail shoes", match: true },
  ];
  return (
    <Svg viewBox="0 0 640 270" label="The query 'shoes for rainy days' shares no words with 'Waterproof sneakers' or 'Water-resistant trainers', and only the word 'shoes' with 'Trail shoes'.">
      <Label x={40} y={92}>QUERY</Label>
      <rect x={40} y={104} width={222} height={44} rx={22} {...line} fill="var(--art-card)" />
      <circle cx={64} cy={125} r={6.5} {...line} />
      <path d="M68.5 129.5 L73 134" {...line} />
      <Txt x={84} y={131} fontSize={15}>shoes for rainy days</Txt>

      <Label x={380} y={50}>CATALOG</Label>
      {cards.map((c) => {
        const cy = c.y + 23;
        const d = `M262 126 C 322 126, 322 ${cy}, 380 ${cy}`;
        return (
          <g key={c.t}>
            <path d={d} {...line} stroke={c.match ? ink : faint} strokeDasharray={c.match ? undefined : "4 6"} />
            <rect x={380} y={c.y} width={220} height={46} rx={10} {...line} fill={c.match ? yellowSoft : "var(--art-card)"} />
            <Txt x={398} y={c.y + 28} fontSize={15} fill={c.match ? onColour : text}>{c.t}</Txt>
          </g>
        );
      })}
      <Cross x={321} y={108} />
      <Cross x={321} y={138} />
      <rect x={292} y={160} width={58} height={20} rx={10} fill={yellow} stroke={ink} strokeWidth={1.2} />
      <Label x={321} y={174} textAnchor="middle" fill={onColour} letterSpacing="0.04em">shoes</Label>
    </Svg>
  );
}

/* ── Fig. 2: the inverted index ── */
export function InvertedIndexFigure() {
  const docs = [
    { id: "D1", t: "Waterproof trail shoes" },
    { id: "D2", t: "Rain jacket" },
    { id: "D3", t: "Trail running shoes" },
  ];
  const terms: { term: string; ids: string[]; hit?: boolean }[] = [
    { term: "jacket", ids: ["D2"] },
    { term: "rain", ids: ["D2"] },
    { term: "running", ids: ["D3"] },
    { term: "shoes", ids: ["D1", "D3"], hit: true },
    { term: "trail", ids: ["D1", "D3"], hit: true },
    { term: "waterproof", ids: ["D1"] },
  ];
  return (
    <Svg viewBox="0 0 640 336" label="Three documents on the left; on the right, an index that maps each word to the documents containing it. The query 'trail shoes' reads two rows and finds D1 and D3.">
      <Label x={40} y={44}>DOCUMENTS</Label>
      {docs.map((d, i) => {
        const y = 58 + i * 72;
        return (
          <g key={d.id}>
            <rect x={40} y={y} width={220} height={56} rx={10} {...line} fill="var(--art-card)" />
            <Label x={56} y={y + 21}>{d.id}</Label>
            <Txt x={56} y={y + 41}>{d.t}</Txt>
          </g>
        );
      })}

      <Label x={340} y={44}>INDEX</Label>
      {terms.map((r, i) => {
        const y = 54 + i * 44;
        return (
          <g key={r.term}>
            {r.hit && <rect x={328} y={y} width={276} height={34} rx={8} fill={yellow} />}
            <text x={340} y={y + 22} fontSize={13} fill={r.hit ? onColour : text} style={{ fontFamily: "var(--font-plex-mono)", ...(r.hit ? plain : {}) }}>
              {r.term}
            </text>
            <path d={`M432 ${y + 17} H452`} {...line} stroke={r.hit ? onColour : faint} />
            <Arrow x={452} y={y + 17} stroke={r.hit ? onColour : ink} />
            {r.ids.map((id, j) => (
              <g key={id}>
                <rect x={466 + j * 46} y={y + 5} width={38} height={24} rx={6} {...line} fill="var(--art-card)" />
                <Label x={485 + j * 46} y={y + 21} textAnchor="middle" letterSpacing="0.04em" fill={text}>
                  {id}
                </Label>
              </g>
            ))}
          </g>
        );
      })}

      <Label x={40} y={300}>QUERY</Label>
      <Txt x={40} y={322} fontSize={15}>
        trail shoes <tspan fill={muted}>→ read 2 rows →</tspan> D1, D3
      </Txt>
    </Svg>
  );
}

/* ── Fig. 3: what ranking rewards ── */
export function RankingFigure() {
  const bars = [
    { t: "shoes", h: 38, x: 380 },
    { t: "trail", h: 78, x: 460 },
    { t: "waterproof", h: 132, x: 540 },
  ];
  return (
    <Svg viewBox="0 0 640 270" label="Left: the score grows with the number of mentions, then flattens. Right: a rare word like 'waterproof' weighs much more than a common word like 'shoes'.">
      <Label x={40} y={38}>MORE MENTIONS HELP, THEN STOP</Label>
      <path d="M62 214 H292 M62 214 V66" {...line} />
      <path d="M62 82 H292" stroke={faint} strokeWidth={1.2} strokeDasharray="4 6" />
      <path d="M62 214 C 104 124, 160 96, 290 88" {...line} stroke={ink} strokeWidth={2} />
      {[
        [84, 168],
        [118, 128],
        [170, 104],
        [240, 92],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={4.5} fill={blue} stroke={ink} strokeWidth={1.5} />
      ))}
      <Label x={177} y={240} textAnchor="middle">mentions in the document</Label>

      <Label x={360} y={38}>RARE WORDS COUNT MORE</Label>
      <path d="M360 214 H604" {...line} />
      {bars.map((b, i) => (
        <g key={b.t}>
          <rect x={b.x} y={214 - b.h} width={52} height={b.h} rx={4} {...line} fill={i === 2 ? blue : stone} />
          <Label x={b.x + 26} y={240} textAnchor="middle" letterSpacing="0.04em">
            {b.t}
          </Label>
        </g>
      ))}
    </Svg>
  );
}

/* ── Fig. 4: meaning as distance ── */
export function MeaningFigure() {
  const near = [
    { x: 236, y: 118, t: "Rain boots", side: "end" as const },
    { x: 364, y: 116, t: "Waterproof sneakers", side: "start" as const },
    { x: 246, y: 212, t: "Water-resistant trainers", side: "end" as const },
    { x: 368, y: 206, t: "Trail shoes", side: "start" as const },
  ];
  const far = [
    { x: 92, y: 62, t: "Sandals", side: "start" as const },
    { x: 494, y: 58, t: "Beach towel", side: "start" as const },
    { x: 560, y: 262, t: "Sunglasses", side: "end" as const },
    { x: 96, y: 278, t: "Running socks", side: "start" as const },
  ];
  const label = (p: { x: number; y: number; t: string; side: "start" | "end" }, color: string) => (
    <Txt x={p.side === "start" ? p.x + 13 : p.x - 13} y={p.y + 5} textAnchor={p.side} fill={color}>
      {p.t}
    </Txt>
  );
  return (
    <Svg viewBox="0 0 640 310" label="Products drawn as points: those that mean something close to the query sit near it, unrelated ones sit far away.">
      <Label x={24} y={26}>MEANING, SKETCHED IN 2D</Label>
      <circle cx={302} cy={162} r={96} fill={yellow} fillOpacity={0.12} stroke={yellow} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="4 6" />
      {far.map((p) => (
        <g key={p.t}>
          <circle cx={p.x} cy={p.y} r={6} fill={stone} stroke={faint} strokeWidth={1.5} />
          {label(p, muted)}
        </g>
      ))}
      {near.map((p) => (
        <g key={p.t}>
          <path d={`M302 162 L${p.x} ${p.y}`} stroke={faint} strokeWidth={1.2} />
          <circle cx={p.x} cy={p.y} r={6} {...line} fill="var(--art-card)" />
          {label(p, text)}
        </g>
      ))}
      <circle cx={302} cy={162} r={10} {...line} fill={yellow} strokeWidth={2} />
      {/* a small pill so the label sits above the connecting lines */}
      <rect x={260} y={180} width={84} height={18} rx={9} fill="var(--art-yellow-pill)" />
      <Label x={302} y={193} textAnchor="middle" fill={onColour}>your query</Label>
    </Svg>
  );
}

/* ── Fig. 5: hybrid fusion ── */
export function HybridFigure() {
  const kw = ["Trail shoes", "Waterproof sneakers", "Shoe cleaner", "Rain jacket"];
  const vec = ["Rain boots", "Waterproof sneakers", "Water-resistant trainers", "Trail shoes"];
  const hyb = ["Waterproof sneakers", "Trail shoes", "Rain boots", "Water-resistant trainers"];
  const both = new Set(["Waterproof sneakers", "Trail shoes"]);
  const y = (i: number) => 60 + i * 46;
  // three columns of width W, 36 apart: keyword | hybrid | vector
  const W = 180;
  const [KX, HX, VX] = [14, 230, 446];
  const card = (x: number, i: number, t: string, opts: { dim?: boolean; fill?: string }) => (
    <g key={`${x}-${t}`}>
      <rect x={x} y={y(i)} width={W} height={36} rx={8} {...line} fill={opts.fill ?? "var(--art-card)"} stroke={opts.dim ? faint : ink} />
      <Label x={x + 12} y={y(i) + 23} letterSpacing="0.02em" fill={opts.fill ? onColour : muted}>{i + 1}</Label>
      <Txt x={x + 27} y={y(i) + 23} fontSize={12.5} fill={opts.fill ? onColour : opts.dim ? faint : text}>
        {t}
      </Txt>
    </g>
  );
  const link = (x1: number, i1: number, x2: number, i2: number) => {
    const a = y(i1) + 18;
    const b = y(i2) + 18;
    const mx = (x1 + x2) / 2;
    return <path key={`${x1}-${i1}-${i2}`} d={`M${x1} ${a} C ${mx} ${a}, ${mx} ${b}, ${x2} ${b}`} stroke={faint} strokeWidth={1.4} fill="none" />;
  };
  return (
    <Svg viewBox="0 0 640 300" label="A keyword ranking on the left and a vector ranking on the right merge into one hybrid ranking in the middle. Products found by both rise to the top.">
      <Label x={KX} y={44}>KEYWORD</Label>
      <Label x={HX} y={44}>HYBRID</Label>
      <Label x={VX} y={44}>VECTOR</Label>

      {link(KX + W, 0, HX, 1)}
      {link(KX + W, 1, HX, 0)}
      {link(VX, 0, HX + W, 2)}
      {link(VX, 1, HX + W, 0)}
      {link(VX, 2, HX + W, 3)}
      {link(VX, 3, HX + W, 1)}

      {kw.map((t, i) => card(KX, i, t, { dim: !hyb.includes(t) }))}
      {hyb.map((t, i) => card(HX, i, t, { fill: both.has(t) ? yellow : undefined }))}
      {vec.map((t, i) => card(VX, i, t, {}))}

      <text x={320} y={270} textAnchor="middle" fontSize={12.5} fill={muted} style={{ fontFamily: "var(--font-plex-mono)" }}>
        score(d) = Σ 1 / (60 + rank(d))
      </text>
    </Svg>
  );
}

/* ── Fig. 6: retrieve broadly, rerank carefully ── */
export function FunnelFigure() {
  const grid = (x0: number, y0: number, cols: number, rows: number, gap: number, r: number, fill: string) =>
    Array.from({ length: cols * rows }, (_, k) => (
      <circle key={k} cx={x0 + (k % cols) * gap} cy={y0 + Math.floor(k / cols) * gap} r={r} fill={fill} />
    ));
  return (
    <Svg viewBox="0 0 640 250" label="Millions of products go into a fast first pass that keeps about 200; a slower, smarter reranker orders the best 10.">
      <Label x={40} y={34}>ALL PRODUCTS</Label>
      <rect x={40} y={48} width={196} height={150} rx={12} {...line} fill="var(--art-card)" />
      {grid(58, 64, 14, 9, 13, 1.7, faint)}
      <Txt x={40} y={226} fontSize={15}>10,000,000</Txt>

      <path d="M244 123 H282" {...line} />
      <Arrow x={282} y={123} />

      <Label x={292} y={56}>RETRIEVE</Label>
      <rect x={292} y={70} width={134} height={106} rx={12} {...line} fill="var(--art-card)" />
      {grid(312, 88, 7, 5, 16, 2.8, "var(--art-rule)")}
      <Txt x={292} y={204} fontSize={15}>200 candidates</Txt>

      <path d="M434 123 H472" {...line} />
      <Arrow x={472} y={123} />

      <Label x={482} y={70}>RERANK</Label>
      <rect x={482} y={84} width={120} height={78} rx={12} {...line} fill="var(--art-card)" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={496} y={96 + i * 15} width={92 - i * 12} height={9} rx={3} fill={i === 0 ? yellow : stone} stroke={i === 0 ? ink : "none"} strokeWidth={1.2} />
      ))}
      <Txt x={482} y={190} fontSize={15}>top 10</Txt>
    </Svg>
  );
}

/* ── Fig. 7: the whole system ── */
export function PipelineFigure() {
  const box = (x: number, y: number, w: number, t: string, fill = "var(--art-card)") => (
    <g key={t}>
      <rect x={x} y={y} width={w} height={40} rx={10} {...line} fill={fill} />
      <Txt x={x + w / 2} y={y + 25} textAnchor="middle" fontSize={13.5} fill={fill === "var(--art-card)" ? text : onColour}>
        {t}
      </Txt>
    </g>
  );
  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2;
    return (
      <g key={`${x1}-${y1}-${y2}`}>
        <path d={`M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2 - 2} ${y2}`} {...line} />
        <Arrow x={x2} y={y2} />
      </g>
    );
  };
  return (
    <Svg viewBox="0 0 640 220" label="The query goes to keyword search and vector search in parallel; their results are fused, reranked, and returned as a list or used by a language model to write an answer.">
      {curve(112, 110, 150, 66)}
      {curve(112, 110, 150, 154)}
      {curve(262, 66, 296, 110)}
      {curve(262, 154, 296, 110)}
      {curve(374, 110, 410, 110)}
      {curve(500, 110, 536, 110)}
      {box(24, 90, 88, "Query")}
      {box(152, 46, 110, "Keyword")}
      {box(152, 134, 110, "Vector")}
      {box(298, 90, 76, "Fuse")}
      {box(412, 90, 88, "Rerank")}
      {box(538, 90, 80, "Answer", yellow)}
      <Label x={578} y={158} textAnchor="middle" letterSpacing="0.04em">list or LLM</Label>
    </Svg>
  );
}
