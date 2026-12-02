import type { Metadata } from "next";
import { CardRow } from "@/components/CardRow";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects · Farel Ganlaky" };

export default function Projects() {
  return (
    <ul className="-mt-4">
      {projects.map((p) => (
        <CardRow
          key={p.title}
          title={p.title}
          date={String(p.year)}
          mono={[...(p.role ? [p.role] : []), ...(p.tags ?? [])]}
          text={p.summary ?? p.org}
          href={p.href}
          image={p.image}
          art={p.art}
        />
      ))}
    </ul>
  );
}
