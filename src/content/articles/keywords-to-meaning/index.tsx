import type { Article } from "@/lib/articles";
import { Figure } from "@/components/article/Figure";
import {
  FunnelFigure,
  HybridFigure,
  InvertedIndexFigure,
  MeaningFigure,
  MismatchFigure,
  PipelineFigure,
  RankingFigure,
} from "./figures";

const toc = [
  { id: "words", title: "Start with words" },
  { id: "ranking", title: "Rank, don’t just match" },
  { id: "meaning", title: "Search for meaning" },
  { id: "hybrid", title: "Use both" },
  { id: "reranking", title: "Spend effort on the top" },
  { id: "conversation", title: "Let people just ask" },
  { id: "picture", title: "The whole picture" },
];

const K = ({ children }: { children: React.ReactNode }) => <span className="article-keyword">{children}</span>;

function Body() {
  return (
    <>
      <p>
        Someone types <K>shoes for rainy days</K> into your store’s search bar. You sell exactly what they want. Your
        catalog calls it <K>waterproof sneakers</K> and <K>water-resistant trainers</K>. The search engine looks for the
        words the person typed, finds almost none of them, and proudly returns a pair of trail shoes.
      </p>
      <p>
        That gap, between the words someone uses and the words your data uses, is the whole problem of search. Everything
        below is a way of closing it, one layer at a time.
      </p>

      <Figure n={1} caption="The best products share no words with the query. The only match is the word “shoes”, and it points at the wrong product.">
        <MismatchFigure />
      </Figure>

      <h2 id="words">Start with words</h2>
      <p>
        The first search engine anyone writes reads every document and checks whether it contains the query. It works for
        a hundred products. It falls over at a million, because it reads the whole catalog for every single keystroke.
      </p>
      <p>
        The fix is decades old and still at the heart of every serious engine: the <K>inverted index</K>. Instead of
        storing which words each document contains, you store, for each word, which documents contain it. A query no
        longer scans the catalog. It reads a handful of short lists and intersects them.
      </p>

      <Figure n={2} caption="An inverted index turns “which documents mention trail and shoes?” into reading two rows.">
        <InvertedIndexFigure />
      </Figure>

      <p>
        Before words go into the index, they get cleaned up: lowercased, split on punctuation, and often reduced to a
        root, so <em>running</em> and <em>runs</em> land on the same row. This step is boring and it decides more of your
        quality than any model you will add later.
      </p>

      <h2 id="ranking">Rank, don’t just match</h2>
      <p>
        Matching tells you which documents qualify. It says nothing about which one should come first, and people rarely
        look past the first few results. So every match gets a score.
      </p>
      <p>
        The standard score, BM25, encodes two intuitions that are worth remembering even if you never write the formula.
        A word mentioned several times is a better sign than a word mentioned once, but the tenth mention adds almost
        nothing. And a rare word tells you far more than a common one: half your catalog says <em>shoes</em>, very little
        of it says <em>waterproof</em>.
      </p>

      <Figure n={3} caption="Two ideas behind keyword ranking: repetition helps with diminishing returns, and rare words carry the signal.">
        <RankingFigure />
      </Figure>

      <blockquote>Keyword search is precise, fast and easy to debug. It just has no idea what anything means.</blockquote>

      <h2 id="meaning">Search for meaning</h2>
      <p>
        To get from <em>rainy days</em> to <em>waterproof</em>, you need a representation of meaning rather than
        spelling. That is what an embedding model gives you: it turns any piece of text into a list of numbers, a point
        in space, placed so that texts with similar meaning end up close together.
      </p>
      <p>
        Search becomes geometry. You embed every product once, embed the query when it arrives, and return the nearest
        points. Rain boots and waterproof sneakers sit right next to the query, even though they share none of its words.
        Sandals sit far away.
      </p>

      <Figure n={4} caption="In an embedding space, closeness means similar meaning. The query lands among the products it was really asking for.">
        <MeaningFigure />
      </Figure>

      <p>
        Comparing a query against millions of points one by one would be slow, so vector databases use approximate
        nearest-neighbour indexes that check a small, well-chosen fraction of them and are right nearly all the time.
      </p>
      <p>
        Semantic search has its own blind spots, though. It is fuzzy where you need it to be exact: a product code like{" "}
        <K>SKU-4471</K>, a model number, a person’s name. Ask it for <em>size 44</em> and it will happily return size 43,
        because the two mean almost the same thing.
      </p>

      <h2 id="hybrid">Use both</h2>
      <p>
        Keyword search is strong exactly where semantic search is weak, and the other way around. So in practice you run
        both, side by side, and merge the two rankings. This is <K>hybrid search</K>, and for most products it is the
        right default.
      </p>
      <p>
        The simplest merge that works well is reciprocal rank fusion. It ignores the raw scores, which are not comparable
        between the two systems, and looks only at positions. A product near the top of both lists collects points from
        both and rises to the top of the merged one.
      </p>

      <Figure n={5} caption="Hybrid search merges two rankings by position. Products that both systems like, here in yellow, come out on top.">
        <HybridFigure />
      </Figure>

      <h2 id="reranking">Spend effort on the top</h2>
      <p>
        Retrieval has to be fast because it looks at everything. That forces it to compare the query and each document
        separately, without ever reading them together. A <K>reranker</K> can afford to be slower and smarter, because it
        only looks at the couple of hundred candidates that retrieval kept.
      </p>
      <p>
        It reads the query and each candidate as a pair and asks one question: how well does this answer that? It is the
        single most effective upgrade once hybrid search is in place, and it costs you only a few dozen milliseconds.
      </p>

      <Figure n={6} caption="Retrieve broadly and cheaply, then rerank a small set carefully.">
        <FunnelFigure />
      </Figure>

      <h2 id="conversation">Let people just ask</h2>
      <p>
        Once search is good, a language model can sit on top of it. Instead of returning ten links, the system retrieves
        the most relevant passages and lets the model write an answer grounded in them. That is retrieval-augmented
        generation, and its quality is capped by the quality of the retrieval underneath.
      </p>
      <p>
        Agents take it one step further: the model decides what to search for, reads the results, notices what is
        missing, and searches again. Search stops being a page and becomes a tool. Everything in the sections above still
        applies, the model is simply the one typing the queries.
      </p>

      <h2 id="picture">The whole picture</h2>
      <p>Put together, a modern search system is a short pipeline, and every stage is something you can test on its own.</p>

      <Figure n={7} caption="Keyword and vector search run in parallel, their results are fused and reranked, then shown as a list or handed to a model.">
        <PipelineFigure />
      </Figure>

      <p>If you are starting from nothing, build it in this order, and measure at every step:</p>
      <ol>
        <li>
          Write down fifty real queries and the results they should return. Without this, you are tuning by feel.
        </li>
        <li>Ship keyword search with BM25 and good text cleanup. It is a stronger baseline than it sounds.</li>
        <li>Add filters for the constraints people state outright, like size, price and brand.</li>
        <li>Add embeddings and merge both rankings into hybrid search.</li>
        <li>Add a reranker on the top results.</li>
        <li>Only then put a conversational layer on top.</li>
      </ol>
      <p>
        Each step closes a little more of the gap between what people say and what your data says. That gap never closes
        completely. Good search is the craft of making it small enough that nobody notices.
      </p>
    </>
  );
}

export const fromKeywordsToMeaning: Article = {
  slug: "from-keywords-to-meaning-text-search",
  title: "From Keywords to Meaning: A Complete Guide to Text Search",
  date: "2026-05-12",
  excerpt:
    "A practical map for engineers who want to build text search, from exact matching to semantic, hybrid, and conversational systems.",
  topics: ["Search", "Guide"],
  art: "keywords",
  minutes: 7,
  toc,
  Body,
};
