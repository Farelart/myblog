"use client";

import Image from "next/image";
import { useEffect } from "react";

/**
 * First-visit intro. Hidden unless <html> has `show-intro` (set by the inline
 * script in the root layout before first paint). The whole timeline is CSS
 * (see "Intro" in globals.css); this component only remembers that the visit
 * happened and lets a click or key press skip to the end.
 */
export function IntroOverlay() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("show-intro")) return;

    try {
      localStorage.setItem("intro-seen-v1", "1");
    } catch {
      // Storage can be blocked; the intro then simply plays again next time.
    }

    const skip = () => root.classList.add("intro-skip");
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  return (
    <div className="intro-overlay" aria-hidden="true">
      <div className="intro-stage">
        <span className="intro-avatar">
          <Image src="/farel-face-96.png" alt="" width={192} height={192} unoptimized priority className="pixelated" />
        </span>
        <p className="intro-hello">
          <span className="intro-name">Welcome</span>
        </p>
      </div>
    </div>
  );
}
