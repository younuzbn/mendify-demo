// 📖 Docs: obsidian/frontend/home-blocks.md → "Dashboard"

import { SECTION_EYEBROW, SECTION_LEAD, SECTION_TITLE } from "@/components/ui/section-header";
import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { heroData } from "@/data/mocks/hero";

import { DoorArrow, DoorIcon } from "./icons";

const TILE =
  "focus-ring group flex h-full items-center gap-4 rounded-card border p-4 no-underline transition-colors duration-[var(--duration-fast)] ease-entrance md:p-5";

/**
 * The wellness dashboard, directly under the hill. The welcome on the left,
 * centred against four compact doors on the right: each a row of icon, label
 * over one line on what is behind it, and an arrow. Find a therapist is the
 * featured door, in brand purple. Phone: one column. 768: the welcome above a
 * 2 × 2 grid. 1024+: side by side. No bottom padding — Experts follows on the
 * same surface and brings its own.
 */
export const Dashboard = () => {
  const { dashboard } = heroData;

  return (
    <section aria-labelledby="dashboard-title" className="bg-surface pt-section">
      <RevealGroup className="grid gap-8 px-page lg:grid-cols-12 lg:items-center lg:gap-gutter">
        <div className="flex flex-col items-start lg:col-span-5 lg:pr-6">
          <RevealItem>
            <p className={SECTION_EYEBROW}>
              {dashboard.badge} · {dashboard.label}
            </p>
          </RevealItem>
          <RevealItem delay={60} className="mt-2">
            <h2 id="dashboard-title" className={SECTION_TITLE}>
              {dashboard.title}
            </h2>
          </RevealItem>
          <RevealItem delay={120} className="mt-4">
            <p className={SECTION_LEAD}>{dashboard.body}</p>
          </RevealItem>
        </div>

        <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:col-span-7">
          {dashboard.actions.map((action, index) => {
            const featured = "featured" in action && action.featured === true;
            const external = "external" in action && action.external === true;
            return (
              <RevealItem as="li" key={action.label} delay={180 + index * 60} className="min-w-0">
                <a
                  href={action.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${TILE} ${
                    featured
                      ? "border-tomato bg-tomato text-inverse hover:border-foreground hover:bg-foreground"
                      : "border-line bg-background text-foreground hover:border-foreground"
                  }`}
                >
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-[var(--duration-fast)] ease-entrance ${
                      featured
                        ? "bg-background text-tomato group-hover:text-foreground"
                        : "bg-surface text-tomato group-hover:bg-tomato group-hover:text-inverse"
                    }`}
                  >
                    <DoorIcon name={action.icon} className="size-5" />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="font-sans text-body-m font-semibold tracking-tight">
                      {action.label}
                      {external && <span className="sr-only"> {dashboard.newTab}</span>}
                    </span>
                    <span className={`font-sans text-body-s leading-snug ${featured ? "text-inverse/80" : "text-muted"}`}>
                      {action.note}
                    </span>
                  </span>
                  <DoorArrow
                    external={external}
                    className={`size-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-entrance ${
                      external ? "group-hover:translate-x-0.5 group-hover:-translate-y-0.5" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </a>
              </RevealItem>
            );
          })}
        </ul>
      </RevealGroup>
    </section>
  );
};
