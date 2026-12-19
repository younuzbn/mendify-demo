// 📖 Docs: obsidian/frontend/find-therapist.md

import type { Metadata } from "next";

import { IntroDone } from "@/components/common/intro-done";
import { JsonLd } from "@/components/common/json-ld";
import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { findTherapistData } from "@/data/mocks/find-therapist";
import { generateMetadata } from "@/utils/seo/generate-page-metadata";
import { getBreadcrumbStructuredData, jsonLdGraph } from "@/utils/seo/structured-data";
import { ClosingGround, Footer } from "@/views/home/sections/footer";
import { Strip } from "@/views/home/sections/strip";

import { Directory } from "./directory";
import { FindHero } from "./hero";
import { HowItWorks } from "./how-it-works";

const PATH = "/find-a-therapist";
const breadcrumb = getBreadcrumbStructuredData(PATH);

export const findTherapistMetadata: Metadata = generateMetadata({
  title: findTherapistData.meta.title,
  description: findTherapistData.meta.description,
  url: PATH,
});

/**
 * Find a therapist — the home page's language on a directory: the hill at
 * dusk as the first screen, the filterable list of every therapist on the
 * home's surface, how booking works, the trust strip, and the home's closing
 * wash and footer. `robot` is the robot form (`/robot-view/find-a-therapist`,
 * routed by `src/proxy.ts`): same content, every card shown, at rest.
 */
export const FindTherapistView = ({ robot = false }: { robot?: boolean }) => (
  <RobotProvider robot={robot}>
    {robot && <RobotView />}
    <IntroDone />
    {breadcrumb && <JsonLd data={jsonLdGraph(breadcrumb)} />}
    {/* The header's marker: no dark first screen here, so the bar is paper from the top. */}
    <span id="top" aria-hidden className="block" />
    <main>
      <FindHero />
      <Directory />
      <HowItWorks />
      <Strip tone="pink" label="Trust" text={findTherapistData.strip} short={findTherapistData.stripShort} />
    </main>
    <ClosingGround>
      <Footer />
    </ClosingGround>
  </RobotProvider>
);
