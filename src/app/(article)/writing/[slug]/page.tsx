import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaEnvelope, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { ArticleToc } from "@/components/article/ArticleToc";
import { CardArt } from "@/components/CardArt";
import { CardRow } from "@/components/CardRow";
import { ReadingProgress } from "@/components/ReadingProgress";
import { AvatarBadge as Avatar, SiteHeader } from "@/components/SiteHeader";
import { articles, formatDate, getArticle, readingMinutes } from "@/lib/articles";
import { links } from "@/lib/links";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: `${article.title} · Farel Ganlaky`,
    description: article.excerpt,
    openGraph: { title: article.title, description: article.excerpt, type: "article", publishedTime: article.date },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt },
  };
}

const socials = [
  { href: `mailto:${links.email}`, label: "Email", Icon: FaEnvelope },
  { href: links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: links.x, label: "X", Icon: FaXTwitter },
  { href: links.github, label: "GitHub", Icon: FaGithub },
];

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const minutes = readingMinutes(article);
  const { Body, toc } = article;
  const more = articles.filter((a) => a.slug !== slug);

  return (
    <>
      <ReadingProgress />

      <SiteHeader
        right={
          <Link
            href="/writing"
            className="inline-flex items-center gap-2 text-[14px] text-(--muted) transition-colors hover:text-foreground"
          >
            <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
            All writing
          </Link>
        }
      />

      <article className="pb-24">
        {/* ── Title block ── */}
        <div className="mx-auto mt-16 max-w-[760px] px-6 sm:mt-24">
          <p className="font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.16em] text-(--muted)">
            {(article.topics ?? []).join(" · ")}
            {article.topics?.length ? <span className="mx-2 text-(--accent)">•</span> : null}
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span className="mx-2 text-(--accent)">•</span>
            {minutes} min read
          </p>
          <h1 className="mt-5 text-balance text-[36px] font-medium leading-[1.12] tracking-[-0.025em] text-foreground sm:text-[50px]">
            {article.title}
          </h1>
          <p className="mt-6 text-pretty text-[19px] leading-[1.6] text-(--muted) sm:text-[21px]">{article.excerpt}</p>

          <div className="mt-9 flex items-center gap-3">
            <Avatar size={44} />
            <div className="leading-tight">
              <p className="text-[15px] text-foreground">Farel Ganlaky</p>
              <p className="mt-1 text-[13px] text-(--muted)">AI engineer at Tamebi AI</p>
            </div>
          </div>
        </div>

        {/* ── Cover ── */}
        {article.art && (
          <div className="mx-auto mt-14 max-w-[1080px] px-6">
            <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-(--border) bg-(--surface-2) px-[8%] py-[5%] sm:aspect-[21/9]">
              <CardArt art={article.art} cover />
            </div>
          </div>
        )}

        {/* ── Body ── */}
        {/* On wide screens the contents sit in a sticky column to the left of
            the text; the text column stays centred under the title. */}
        <div className="relative mx-auto mt-16 max-w-[760px] px-6">
          {toc && toc.length > 0 && (
            <aside className="absolute right-full top-0 mr-10 hidden h-full w-[200px] xl:block">
              <ArticleToc items={toc} />
            </aside>
          )}
          {Body ? (
            <div className="article-prose">
              <Body />
            </div>
          ) : (
            <div className="article-prose" dangerouslySetInnerHTML={{ __html: article.content ?? "" }} />
          )}
        </div>

        {/* ── Author ── */}
        <div className="mx-auto mt-24 max-w-[760px] px-6">
          <div className="flex flex-col gap-5 rounded-2xl bg-(--surface) p-6 sm:flex-row sm:items-center sm:p-8">
            <Avatar size={64} />
            <div className="min-w-0 flex-1">
              <p className="font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.16em] text-(--muted)">
                Written by
              </p>
              <p className="mt-1.5 text-[18px] text-foreground">Farel Ganlaky</p>
              <p className="mt-1 text-[15px] leading-[1.6] text-(--muted)">
                AI engineer at Tamebi AI, working on enterprise search and LLM inference.
              </p>
            </div>
            <div className="flex items-center gap-4 text-(--muted)">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="transition-colors hover:text-foreground"
                >
                  <Icon className="h-[17px] w-[17px]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Keep reading ── */}
        {more.length > 0 && (
          <div className="mx-auto mt-20 max-w-[760px] px-6">
            <h2 className="font-(family-name:--font-plex-mono) text-[11px] uppercase tracking-[0.16em] text-(--muted)">
              Keep reading
            </h2>
            <ul className="mt-2">
              {more.map((a) => (
                <CardRow
                  key={a.slug}
                  title={a.title}
                  date={formatDate(a.date, "short")}
                  mono={a.topics}
                  text={a.excerpt}
                  art={a.art}
                  href={`/writing/${a.slug}`}
                />
              ))}
            </ul>
          </div>
        )}
      </article>
    </>
  );
}
