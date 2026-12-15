import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

// Served from the site itself. A Google Fonts @import at the top of
// globals.css is dropped by the CSS pipeline, which is how an earlier font
// never loaded.
// Text face: DM Sans, the geometric sans of the anomalie.space letter that
// goes with the dithered portrait.
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Project tags (REACT · PYTHON · …).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Farel Ganlaky",
  description: "Farel Ganlaky, AI engineer working on enterprise search and LLM inference at Tamebi AI.",
};

// Black page by default; the white one if the visitor picked it. Set before
// first paint so the page never flashes the wrong colour.
const themeScript = `(function(){try{
if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light';
}catch(e){}})();`;

const introScript = `(function(){try{
var force=/[?&]intro\\b/.test(location.search);
if(!force){
if(location.pathname.indexOf('/writing/')===0)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(localStorage.getItem('intro-seen-v1'))return;
}
document.documentElement.classList.add('show-intro');
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The intro script below adds a class to <html> before React hydrates.
    <html
      lang="en"
      className={`${dmSans.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint, so first-time visitors never see the page
            flash before the intro. Skipped for returning visitors, for
            reduced motion, and on article pages. `?intro` forces it. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="min-h-full">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
