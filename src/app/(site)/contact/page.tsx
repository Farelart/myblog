import type { Metadata } from "next";
import { links } from "@/lib/links";

export const metadata: Metadata = { title: "Contact · Farel Ganlaky" };

const rows = [
  { label: "Email", value: links.email, href: `mailto:${links.email}` },
  { label: "LinkedIn", value: "farel-ganlaky", href: links.linkedin },
  { label: "X", value: "@farelmanifold", href: links.x },
  { label: "GitHub", value: "Farelart", href: links.github },
];

export default function Contact() {
  return (
    <div className="text-[16px] leading-[1.75] text-(--muted)">
      <p>The best way to reach me is email. I read everything.</p>
      <dl className="mt-6 grid grid-cols-[96px_1fr] gap-y-3">
        {rows.map((row) => (
          <div key={row.label} className="contents">
            <dt className="font-(family-name:--font-plex-mono) text-[11px] uppercase leading-[2.2] tracking-[0.12em]">
              {row.label}
            </dt>
            <dd>
              <a
                href={row.href}
                target={row.href.startsWith("http") ? "_blank" : undefined}
                rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                className="text-foreground underline decoration-(--border) decoration-1 underline-offset-4 transition-colors hover:decoration-current"
              >
                {row.value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
