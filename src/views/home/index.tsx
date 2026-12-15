import { RobotProvider, RobotView } from "@/components/common/robot-view";
import { heroData } from "@/data/mocks/hero";

import { Preloader } from "./intro/preloader";
import { Archive } from "./sections/archive";
import { Bento } from "./sections/bento";
import { Dashboard } from "./sections/dashboard";
import { Experts } from "./sections/experts";
import { Faq } from "./sections/faq";
import { ClosingGround, Footer } from "./sections/footer";
import { Latest } from "./sections/latest";
import { MimoHero, MimoMeet, MimoMission, MimoName } from "./sections/mimo";
import { Start } from "./sections/start";
import { Stories } from "./sections/stories";
import { Strip } from "./sections/strip";
import { Topics } from "./sections/topics";
import { WarmMedia } from "./warm-media";

/**
 * Home — Mendify clinic. The Mimo story opens it (hero, the name and Meet Mimo —
 * brand book 2026), then the wellness dashboard,
 * Experts, Stories and the rest of the frame; the Mimo mission sits before the
 * Book strip. The hill (`sections/offline-hill/`) is kept but not mounted.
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
        <MimoHero />
        <MimoName />
        <MimoMeet />
        {/* Meet Mimo's lavender wash carries on behind every block down to the map (Archive). */}
        <div className="bg-mimo-mist">
          <Dashboard />
          <Experts />
          <Stories />
          <Strip tone="pink" label="Clinic" text="Confidential · RCI licensed · Online or in clinic · Pattoor, Trivandrum · " />
          <Topics />
          <Latest />
          <Bento />
          <MimoMission />
          <Strip
            tone="tomato"
            label="Book"
            text="Book a session · Mon–Sat, 9–5 · support@mendify.in · "
            short="Book a session · Mon–Sat, 9–5 · "
          />
          <Archive />
        </div>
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
