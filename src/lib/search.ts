import type { SearchItem } from "@/components/SearchPalette";
import { articles, formatDate } from "@/lib/articles";
import { roles } from "@/lib/experience";
import { projects } from "@/lib/projects";

/** Everything the ⌘K palette can find, built at render time from the site's data. */
export function searchIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    { group: "Pages", title: "Experience", subtitle: "Where I’ve worked", href: "/" },
    { group: "Pages", title: "Projects", subtitle: "Things I’ve built", href: "/projects" },
    { group: "Pages", title: "Writing", subtitle: "Articles and notes", href: "/writing" },
    { group: "Pages", title: "Hobbies", subtitle: "Reading papers, piano", href: "/hobbies" },
    { group: "Pages", title: "Contact", subtitle: "Email and links", href: "/contact" },
  ];

  const writing: SearchItem[] = articles.map((a) => ({
    group: "Writing",
    title: a.title,
    subtitle: `${formatDate(a.date, "short")} · ${a.excerpt}`,
    keywords: (a.topics ?? []).join(" "),
    href: `/writing/${a.slug}`,
    newTab: true,
  }));

  const work: SearchItem[] = projects.map((p) => ({
    group: "Projects",
    title: p.title,
    subtitle: [p.role, p.summary ?? p.org].filter(Boolean).join(" · "),
    keywords: [...(p.tags ?? []), p.org ?? "", String(p.year)].join(" "),
    href: p.href ?? "/projects",
    newTab: Boolean(p.href?.startsWith("http")),
  }));

  const experience: SearchItem[] = roles.map((r) => ({
    group: "Experience",
    title: `${r.role}, ${r.company}`,
    subtitle: `${r.dates} · ${r.summary}`,
    keywords: r.tags.join(" "),
    href: "/",
  }));

  return [...pages, ...writing, ...work, ...experience];
}
