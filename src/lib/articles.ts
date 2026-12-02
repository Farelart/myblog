import type { ComponentType } from "react";
import type { Art } from "@/components/CardArt";
import { fromKeywordsToMeaning } from "@/content/articles/keywords-to-meaning";

export type Article = {
  slug: string;
  title: string;
  /** ISO date, e.g. 2026-05-12 */
  date: string;
  excerpt: string;
  /** Either an HTML body (simple posts)… */
  content?: string;
  /** …or a React body, for posts with figures. */
  Body?: ComponentType;
  /** Sections for the table of contents (ids of the h2s in Body). */
  toc?: { id: string; title: string }[];
  /** Reading time, when it can't be counted from `content`. */
  minutes?: number;
  topics?: string[];
  art?: Art;
  /** Marks the placeholder posts, so they never get mistaken for real ones. */
  dummy?: boolean;
};

// The two posts below are DUMMY content, there to show what the writing page
// will look like. Replace or remove them before deploying.
const servingOpenModels: Article = {
  slug: "serving-open-models-on-one-gpu",
  title: "Serving Open Models on One GPU",
  date: "2026-03-18",
  excerpt: "Batching, quantization and the knobs that actually move latency.",
  topics: ["Inference"],
  art: "gpu",
  dummy: true,
  content: `
    <p>This is placeholder text, here to show how an article reads on the site. The real post will walk through what it takes to serve an open-weight model on a single GPU without the latency falling apart under load.</p>
    <h2>Why one GPU is the interesting case</h2>
    <p>Most guides assume a cluster. In practice, a lot of teams start with one card and a deadline. That constraint forces the right questions: <span class="article-keyword">how many requests fit in memory</span>, and what you are willing to trade to fit more.</p>
    <blockquote>Throughput is a property of the batch. Latency is a property of the user.</blockquote>
    <h2>Batching</h2>
    <p>Continuous batching keeps the GPU busy by letting new requests join while others are still decoding. The knob that matters is the maximum batch size, and the right value depends on your prompt lengths more than your model size.</p>
    <pre><code>max_num_seqs = 64
max_model_len = 8192
gpu_memory_utilization = 0.92</code></pre>
    <h2>Quantization</h2>
    <p>Weights in 4 or 8 bits free memory for the KV cache, which is usually what you actually run out of. Measure quality on your own evaluation set before and after: the average benchmark rarely tells you about your edge cases.</p>
    <h2>What to measure</h2>
    <ul>
      <li>Time to first token, at the 50th and 95th percentile.</li>
      <li>Tokens per second per request, not just in aggregate.</li>
      <li>How both change as concurrency grows.</li>
    </ul>
  `,
};

const agenticRetrieval: Article = {
  slug: "notes-on-agentic-retrieval",
  title: "Notes on Agentic Retrieval",
  date: "2026-01-22",
  excerpt: "What changes when the retriever can decide what to look for next.",
  topics: ["Agents", "Retrieval"],
  art: "loop",
  dummy: true,
  content: `
    <p>This is placeholder text, here to show how an article reads on the site. The real notes will cover what happens to retrieval once a model can plan its own searches.</p>
    <h2>From one query to a loop</h2>
    <p>Classic retrieval is a single shot: one query in, a ranked list out. An agent turns it into a loop. It reads the results, notices what is missing, and <span class="article-keyword">decides what to look for next</span>.</p>
    <blockquote>The retriever stops being a function and becomes a collaborator.</blockquote>
    <h2>What gets harder</h2>
    <p>Evaluation, mostly. A single relevance score no longer describes a run of five searches. You need to judge the path as well as the answer: did it look in the right places, and did it stop at the right time?</p>
    <h2>What gets easier</h2>
    <p>Ambiguous questions. Instead of guessing one interpretation, the agent can try a few, compare what comes back, and ask when it truly cannot tell.</p>
  `,
};

export const articles: Article[] = [
  fromKeywordsToMeaning,
  servingOpenModels,
  agenticRetrieval,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function formatDate(iso: string, month: "long" | "short" = "long"): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month,
    day: month === "long" ? "numeric" : undefined,
    year: "numeric",
    timeZone: "UTC",
  });
}

/** About 230 words a minute, counted on the text without tags. */
export function readingMinutes(article: Article): number {
  if (article.minutes) return article.minutes;
  const words = (article.content ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
