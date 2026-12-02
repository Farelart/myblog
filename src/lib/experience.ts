// Professional experience.
// Tamebi AI is real; its dates and the two roles below it are DUMMY entries
// to see the layout. Replace before deploying.
export type Role = {
  role: string;
  company: string;
  href?: string;
  dates: string;
  summary: string;
  tags: string[];
};

export const roles: Role[] = [
  {
    role: "AI Engineer",
    company: "Tamebi AI",
    href: "https://tamebi.ai/",
    dates: "2025 — now",
    summary:
      "Enterprise search, getting AI to find the right answer in everything a company knows, and LLM inference, making open-source models run fast, reliably and affordably on real hardware.",
    tags: ["Search", "RAG", "LLM inference"],
  },
  {
    role: "Machine Learning Engineer",
    company: "Previous Company",
    dates: "2023 — 2025",
    summary: "Built and shipped retrieval and ranking models in production.",
    tags: ["Python", "PyTorch", "Ranking"],
  },
  {
    role: "Software Engineer Intern",
    company: "Earlier Company",
    dates: "2022 — 2023",
    summary: "Backend services and data pipelines for an internal analytics product.",
    tags: ["TypeScript", "Postgres"],
  },
];
