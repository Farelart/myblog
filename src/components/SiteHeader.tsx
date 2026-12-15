import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AvatarBadge({ size }: { size: number }) {
  return (
    <span
      className="inline-flex shrink-0 overflow-hidden rounded-full ring-1 ring-(--border)"
      style={{ width: size, height: size }}
    >
      <Image
        src="/farel-face-44.png"
        alt=""
        width={88}
        height={88}
        unoptimized
        className="pixelated h-full w-full object-cover"
      />
    </span>
  );
}

/**
 * Top bar shared by every page: name on the left, a page-specific action on
 * the right. `narrow` lines it up with the site's
 * centred 1280px column; otherwise it matches the article block (960px).
 */
export function SiteHeader({ right, narrow = false }: { right?: ReactNode; narrow?: boolean }) {
  return (
    <header
      className={`mx-auto flex w-full items-center justify-between gap-4 px-6 pt-8 sm:pt-10 ${
        narrow ? "max-w-[1328px]" : "max-w-[760px] lg:max-w-[1008px]"
      }`}
    >
      <Link href="/" className="text-[15px] text-foreground hover:underline hover:underline-offset-4">
        Farel Ganlaky
      </Link>
      <div className="flex items-center gap-2">
        {right}
        <ThemeToggle />
      </div>
    </header>
  );
}
