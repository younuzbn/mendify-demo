// 📖 Docs: obsidian/frontend/find-therapist.md → "Hero"

import type { CSSProperties } from "react";

import { Cta } from "@/components/ui/cta";
import { findTherapistData } from "@/data/mocks/find-therapist";
import { therapists, type Therapist } from "@/data/mocks/therapists";

import { HeroStack } from "./hero-stack";

/** The home's closing wash, turned: pink at the top left, blue at the right; it fades to plain surface at the foot, so the directory follows with no seam. */
const WASH: CSSProperties = {
  background: [
    "radial-gradient(60% 70% at 0% 0%, color-mix(in srgb, var(--pink) 46%, transparent), transparent 62%)",
    "radial-gradient(46% 52% at 100% 28%, color-mix(in srgb, var(--blue) 14%, transparent), transparent 64%)",
    "radial-gradient(40% 40% at 72% 52%, color-mix(in srgb, var(--tomato) 10%, transparent), transparent 66%)",
    "linear-gradient(180deg, var(--background) 0%, var(--surface) 100%)",
  ].join(","),
};

/** One of each kind, for the stack: a counsellor, a psychologist, a psychiatrist. */
const pickStack = (): Therapist[] =>
  (["counsellor", "psychologist", "psychiatrist"] as const)
    .map((k) => therapists.find((x) => x.kind === k && x.next))
    .filter((x): x is Therapist => Boolean(x));

/**
 * The first screen, without a photo: the home's soft wash on paper. Left: a
 * paper chip, the h1 (its last word in purple), the lead, three figures over
 * hairlines, and "Not sure who to see?" as a purple band. Right: three real
 * therapist cards fanned like a hand (`hero-stack.tsx`). The copy is
 * server-rendered at rest (the h1 is the LCP); only the stack has motion.
 */
export const FindHero = () => {
  const { hero } = findTherapistData;
  const today = therapists.filter((x) => x.day === 0).length;
  const from = Math.min(...therapists.map((x) => x.feeValue)).toLocaleString("en-IN");
  const facts = [
    { value: String(therapists.length), label: hero.stats.therapists },
    { value: String(today), label: hero.stats.today },
    { value: `₹${from}`, label: `${hero.stats.from.toLowerCase()} · ${hero.stats.session}` },
  ];
  const words = hero.title.split(" ");
  const last = words.pop() ?? "";

  return (
    <section aria-labelledby="find-title" style={WASH} className="relative overflow-hidden px-page pt-[calc(var(--header-height)+3.5rem)] pb-8 lg:pb-section">
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-gutter">
        <div className="lg:col-span-6">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-line bg-background px-3.5 py-1.5 font-sans text-body-s font-semibold">
            <span aria-hidden className="size-1.5 rounded-full bg-tomato" />
            {hero.eyebrow}
          </p>
          <h1 id="find-title" className="m-0 mt-6 font-sans text-h1 font-semibold tracking-tight text-balance">
            {words.join(" ")} <span className="text-tomato">{last}</span>
          </h1>
          <p className="m-0 mt-5 max-w-[32rem] text-pretty font-sans text-body-l text-muted">{hero.lead}</p>

          <dl className="m-0 mt-10 grid max-w-[34rem] grid-cols-3 border-t border-foreground">
            {facts.map((f, i) => (
              <div key={f.label} className={`flex flex-col-reverse gap-1 pt-4 ${i > 0 ? "border-l border-line pl-4" : "pr-4"}`}>
                <dt className="font-sans text-body-s text-muted">{f.label}</dt>
                <dd className="m-0 font-sans text-h3 font-semibold tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>

          <aside aria-labelledby="find-unsure" className="mt-10 flex max-w-[34rem] flex-col items-start gap-4 rounded-card bg-tomato p-5 text-inverse md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="find-unsure" className="m-0 font-sans text-title-m font-semibold">
                {hero.unsure.title}
              </h2>
              <p className="m-0 mt-1 font-sans text-body-s">{hero.unsure.body}</p>
            </div>
            <Cta href={hero.unsure.cta.href} variant="inverse" arrow className="shrink-0">
              {hero.unsure.cta.label}
            </Cta>
          </aside>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <HeroStack people={pickStack()} />
        </div>
      </div>
    </section>
  );
};
