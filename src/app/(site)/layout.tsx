import Image from "next/image";
import type { CSSProperties } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { ChipIcon, SearchIcon } from "@/components/HeroIcons";
import { IntroOverlay } from "@/components/IntroOverlay";
import { SearchPalette } from "@/components/SearchPalette";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteNav } from "@/components/SiteNav";
import { links } from "@/lib/links";
import { searchIndex } from "@/lib/search";

const socials = [
  { href: `mailto:${links.email}`, label: "Email", Icon: FaEnvelope },
  { href: links.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
  { href: links.x, label: "X", Icon: FaXTwitter },
  { href: links.github, label: "GitHub", Icon: FaGithub },
];

// Position in the reveal that follows the first-visit intro (see globals.css).
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <IntroOverlay />

      <div className="intro-item" style={step(0)}>
        <SiteHeader narrow right={<SearchPalette items={searchIndex()} />} />
      </div>

      <main className="mx-auto w-full max-w-[1328px] px-6 pb-24 pt-12 sm:pt-16">
        {/* ── Intro: the dithered portrait sits inside the sentence, right
            after the name. Its black ground is the page's, so it needs no
            frame: the face simply comes out of the dark. ── */}
        <div>
          <div className="intro-item" style={step(1)}>
            <h1 className="text-[20px] font-normal leading-[2.1] tracking-[-0.01em] text-foreground">
              Hi, I&apos;m Farel.{" "}
              <Image
                src="/farel-face-72.png"
                alt="Portrait of Farel"
                width={144}
                height={144}
                unoptimized
                priority
                className="mx-1 inline-block h-[72px] w-[72px] rounded-full align-middle -translate-y-[3px]"
              />{" "}
              I build AI that finds the right answer, through{" "}
              <SearchIcon className="mx-1 inline-block h-10 w-10 align-[-0.6em]" />{" "}
              enterprise search and{" "}
              <ChipIcon className="mx-1 inline-block h-10 w-10 align-[-0.6em]" />{" "}
              fast, affordable LLM inference.
            </h1>

            {/* ── Socials ── */}
            <div className="mt-8 flex items-center gap-4 text-(--muted)">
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

        {/* ── Tabs ── */}
        <div className="intro-item mt-12" style={step(3)}>
          <SiteNav />
        </div>

        {/* One centred 1280px column for everything: intro, tabs and lists. */}
        <div className="intro-item mt-10" style={step(4)}>
          {children}
        </div>
      </main>
    </>
  );
}
