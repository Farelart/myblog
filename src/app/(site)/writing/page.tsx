import type { Metadata } from "next";
import { CardRow } from "@/components/CardRow";
import { articles, formatDate } from "@/lib/articles";

export const metadata: Metadata = { title: "Writing · Farel Ganlaky" };

export default function Writing() {
  return (
    <ul className="-mt-4">
      {articles.map((a) => (
        <CardRow
          key={a.slug}
          title={a.title}
          date={formatDate(a.date, "short")}
          mono={a.topics}
          text={a.excerpt}
          art={a.art}
          href={`/writing/${a.slug}`}
          newTab
        />
      ))}
    </ul>
  );
}
