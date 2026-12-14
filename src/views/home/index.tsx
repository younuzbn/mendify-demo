import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { heroData } from "@/data/mocks/hero";
import { offlineHillData } from "@/data/mocks/offline-hill";

import { Preloader } from "./intro/preloader";
import { Archive } from "./sections/archive";
import { Bento } from "./sections/bento";
import { Dashboard } from "./sections/dashboard";
import { Experts } from "./sections/experts";
import { Faq } from "./sections/faq";
import { ClosingGround, Footer } from "./sections/footer";
import { OfflineHill } from "./sections/offline-hill";
import { Latest } from "./sections/latest";
import { Puzzle } from "./sections/puzzle";
import { Start } from "./sections/start";
import { Stories } from "./sections/stories";
import { Strip } from "./sections/strip";
import { Topics } from "./sections/topics";
import { WarmMedia } from "./warm-media";

/**
 * Home — Mendify clinic. The hill is the hero, then a short wellness dashboard,
 * 02 Experts, 03 Stories, and the rest of the frame.
 *
 * `robot` is the robot form (obsidian/frontend/robot-form.md): same content at
 * rest, no preloader, no WebGL.
 * ⚠️ Every name, number and photo is a placeholder (handoff → Плейсхолдеры).
 */
export const HomeView = ({ robot = false }: { robot?: boolean }) => {
  return (
    <RobotProvider robot={robot}>
      {robot && <RobotView />}
      {!robot && (
        <Preloader label={heroData.preloader.loading} />
      )}
      <main>
        <OfflineHill data={offlineHillData} />
        <Dashboard />
        <Experts />
        <Stories />
        <Strip tone="pink" label="Clinic" text="Confidential · RCI licensed · Online or in clinic · Pattoor, Trivandrum · " />
        <Topics />
        <Latest />
        <Puzzle />
        <Bento />
        <Strip
          tone="tomato"
          label="Book"
          text="Book a session · Mon–Sat, 9–5 · support@mendify.in · "
          short="Book a session · Mon–Sat, 9–5 · "
        />
        <Archive />
      </main>
      {/* One wash from Start to the end of the page. */}
      <ClosingGround>
        <Start />
        <Faq />
        <Footer />
      </ClosingGround>
      <WarmMedia />
    </RobotProvider>
  );
};
