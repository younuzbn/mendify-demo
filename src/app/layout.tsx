import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, Kaushan_Script, Red_Hat_Mono } from "next/font/google";

import {
  generateMetadata,
  generateViewport,
} from "@/utils/seo/generate-page-metadata";
import { getSiteStructuredData } from "@/utils/seo/structured-data";

import { LazyCookie } from "@/components/common/Cookie";
import { CONSENT_FLAG_SCRIPT } from "@/components/common/Cookie/consent-flag";
import { CursorPill } from "@/components/common/cursor-pill";
import { JsonLd } from "@/components/common/json-ld";
import { originSyncScript } from "@/components/common/origin-sync";
import { ReducedMotion } from "@/components/common/reduced-motion";
import { Header, Menu, TabBar } from "@/components/shell";
import { shellData } from "@/data/mocks/shell";
import { ScrollLayout } from "@/layouts/scroll-layout";
import { SCROLL_TOP_SCRIPT, VIEWPORT_WIDTH_SCRIPT } from "@/lib/breakpoints";
import { siteConfig } from "@/lib/site";

import "@/app/globals.css";

// Inter stands in for San Francisco: one neutral grotesque for the home page.
// Red Hat Mono stays for labels, meta and the footer.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// The Mimo story (brand book 2026): Fraunces stands in for Recoleta on its
// headlines, Kaushan Script for the hand-written lines.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT"],
  display: "swap",
});

const kaushan = Kaushan_Script({
  variable: "--font-kaushan",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = generateMetadata();
export const viewport: Viewport = generateViewport();

/**
 * The root layout. Keep it static: nothing here (or in any page) may read
 * `headers()` / `cookies()` — that renders every route per request. Robots are
 * told apart in `src/proxy.ts` instead (obsidian/frontend/robot-form.md).
 *
 * There is deliberately no `app/loading.tsx`: even one that returns `null`
 * wraps the page in a Suspense boundary, and the server then streams the whole
 * page inside `<div hidden>` — crawlers that don't run JS (most AI crawlers)
 * read a page whose content is hidden.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fonts = [inter.variable, redHatMono.variable, fraunces.variable, kaushan.variable].join(" ");

  return (
    // `data-consent` is set on <html> by CONSENT_FLAG_SCRIPT before hydration.
    <html lang={siteConfig.locale.split("_")[0]} suppressHydrationWarning>
      <body className={`${fonts} font-sans antialiased`}>
        {/* Before anything is parsed: marks a returning visitor's choice so the
            server-rendered consent banner is hidden before its first paint. */}
        <script dangerouslySetInnerHTML={{ __html: CONSENT_FLAG_SCRIPT }} />
        {/* Canonical + share URLs follow the origin serving the page. */}
        <script
          dangerouslySetInnerHTML={{ __html: originSyncScript(siteConfig.url) }}
        />
        {/* --vw = the layout viewport (clientWidth, capped at 1920): the root
            font-size and the grid in globals.css are computed from it. */}
        <script dangerouslySetInnerHTML={{ __html: VIEWPORT_WIDTH_SCRIPT }} />
        {/* Reloads start at the first screen, not a remembered position. */}
        <script dangerouslySetInnerHTML={{ __html: SCROLL_TOP_SCRIPT }} />
        <JsonLd data={getSiteStructuredData({ type: "MedicalClinic", logo: "/icon-512.png" })} />
        <ScrollLayout>
          <ReducedMotion />
          <LazyCookie />
          <Header shell={shellData} />
          <Menu shell={shellData} />
          <CursorPill />
          {children}
          <TabBar shell={shellData} />
        </ScrollLayout>
      </body>
    </html>
  );
}
