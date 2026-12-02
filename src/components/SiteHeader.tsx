import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function AvatarBadge({ size }: { size: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-end justify-center overflow-hidden rounded-full bg-(--surface-2) ring-1 ring-(--border)"
      style={{ width: size, height: size }}
    >
      <Image
        src="/farel-avatar.svg"
        alt=""
        width={264}
        height={326}
        unoptimized
        className="h-[92%] w-auto translate-y-[6%]"
      />
    </span>
  );
}

/**
 * Top bar shared by every page: name on the left, a page-specific action on
 * the right, then the light/dark switch. `narrow` lines it up with the site's
 * centred 1280px column.
 */
export function SiteHeader({ right, narrow = false }: { right?: ReactNode; narrow?: boolean }) {
  return (
    <header
      className={`mx-auto flex w-full items-center justify-between gap-4 px-6 pt-8 sm:pt-10 ${
        narrow ? "max-w-[1328px]" : "max-w-[1240px]"
      }`}
    >
      <Link href="/" className="group flex items-center gap-3 text-[15px] text-foreground">
        <AvatarBadge size={34} />
        <span className="group-hover:underline group-hover:underline-offset-4">Farel Ganlaky</span>
      </Link>
      <div className="flex items-center gap-2">
        {right}
        <ThemeToggle />
      </div>
    </header>
  );
}
