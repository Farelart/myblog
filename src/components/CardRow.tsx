import Image from "next/image";
import { CardArt, type Art } from "@/components/CardArt";

// One row of the projects and writing lists: a thumbnail on the left (an image,
// or a drawn placeholder), then title, date, a mono line and a text line.
export type CardRowProps = {
  title: string;
  date: string;
  mono?: string[];
  text?: string;
  href?: string;
  image?: { src: string; alt: string };
  art?: Art;
  /** Open in a new tab (always true for external links). */
  newTab?: boolean;
};

export function CardRow({ title, date, mono, text, href, image, art, newTab }: CardRowProps) {
  const blank = newTab || href?.startsWith("http");
  const linkProps = href
    ? { href, target: blank ? "_blank" : undefined, rel: blank ? "noopener noreferrer" : undefined }
    : null;

  const thumb = (
    <div className="relative aspect-[16/9] overflow-hidden rounded-[3px] border border-(--border-strong) bg-(--surface-2)">
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : art ? (
        <CardArt art={art} />
      ) : null}
    </div>
  );

  return (
    <li className="group grid gap-4 border-b border-(--border) py-5 last:border-b-0 sm:grid-cols-[40%_1fr] sm:gap-6">
      {linkProps ? (
        <a {...linkProps} tabIndex={-1} aria-hidden="true">
          {thumb}
        </a>
      ) : (
        thumb
      )}
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-[17px] font-normal leading-snug text-foreground">
            {linkProps ? (
              <a {...linkProps} className="underline-offset-4 hover:underline">
                {title}
              </a>
            ) : (
              title
            )}
          </h2>
          <span className="shrink-0 font-(family-name:--font-plex-mono) text-[12px] text-(--muted)">
            {date}
          </span>
        </div>
        {mono && mono.length > 0 && (
          <p className="mt-2 font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.12em] text-(--muted)">
            {mono.join(" · ")}
          </p>
        )}
        {text && <p className="mt-1.5 text-[15px] leading-[1.6] text-(--muted)">{text}</p>}
      </div>
    </li>
  );
}
