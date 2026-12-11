import type { Art } from "@/components/CardArt";

export type Project = {
  title: string;
  year: number;
  role?: string;
  tags?: string[];
  org?: string;
  summary?: string;
  href?: string;
  image?: { src: string; alt: string };
  art?: Art;
};

// Tework is real. Everything after it is DUMMY DATA, to see the layout:
// replace before deploying.
export const projects: Project[] = [
  {
    title: "Tework",
    year: 2026,
    role: "Technical lead",
    summary:
      "The sovereign workspace: mail, calendar, video calls, shared documents and an assistant that prepares and waits for your approval.",
    href: "https://tework.ai/en/",
    image: {
      src: "/projects/tework-en-dither.png",
      alt: "Tework: a blue sky with a cloud shaped like the Tework face, the word tework, and “The sovereign workspace.”",
    },
  },
  {
    title: "Enterprise Search Platform",
    year: 2026,
    tags: ["Python", "Vespa", "Rust"],
    org: "Tamebi AI",
    art: "search",
  },
  {
    title: "LLM Inference Gateway",
    year: 2026,
    tags: ["vLLM", "CUDA", "Go"],
    org: "Tamebi AI",
    art: "bars",
  },
  {
    title: "Location Search Map",
    year: 2025,
    tags: ["Next.js", "MapLibre", "Postgres"],
    org: "Personal",
    art: "map",
  },
];
