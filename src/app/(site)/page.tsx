import { roles } from "@/lib/experience";

export default function Experience() {
  return (
    <ul className="-mt-4">
      {roles.map((r) => (
        <li
          key={`${r.company}-${r.role}`}
          className="grid gap-1 border-b border-(--border) py-5 last:border-b-0 sm:grid-cols-[180px_1fr] sm:gap-8"
        >
          <span className="pt-[3px] font-(family-name:--font-plex-mono) text-[12px] text-(--muted)">
            {r.dates}
          </span>
          <div className="min-w-0">
            <h2 className="text-[17px] font-normal leading-snug text-foreground">
              {r.role},{" "}
              {r.href ? (
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-(--accent) underline decoration-(--accent-decoration) decoration-1 underline-offset-4 hover:text-(--accent-hover)"
                >
                  {r.company}
                </a>
              ) : (
                r.company
              )}
            </h2>
            <p className="mt-2 max-w-[640px] text-[15px] leading-[1.65] text-(--muted)">{r.summary}</p>
            <p className="mt-2 font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.12em] text-(--muted)">
              {r.tags.join(" · ")}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
