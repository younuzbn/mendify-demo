"use client";

// 📖 Docs: obsidian/frontend/find-therapist.md → "Directory"

import { useId, useMemo, useState } from "react";

import { RevealGroup, RevealItem } from "@/components/common/reveal";
import { useRobot } from "@/components/common/robot-view";
import { Cta } from "@/components/ui/cta";
import { SECTION_TITLE } from "@/components/ui/section-header";
import { findTherapistData } from "@/data/mocks/find-therapist";
import {
  LANGUAGES,
  therapists,
  type TherapistKind,
} from "@/data/mocks/therapists";

import { CARD_DESIGNS } from "./cards/designs";

const { filters: F, hero, review: R } = findTherapistData;
const PAGE = 12;
const STAGGER = 70;
const EASE = "duration-[var(--duration-fast)] ease-entrance";

type Role = "all" | TherapistKind;
type When = "any" | "today" | "soon";
type Sort = "soonest" | "fee" | "experience";

interface State {
  role: Role;
  language: string;
  years: number;
  when: When;
  sort: Sort;
}
const START: State = {
  role: "all",
  language: "",
  years: 0,
  when: "any",
  sort: "soonest",
};

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    focusable="false"
    className="pointer-events-none absolute top-1/2 right-3 size-4 md:right-4 -translate-y-1/2"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

interface PickProps<V extends string | number> {
  label: string;
  value: V;
  options: readonly { value: V; label: string }[];
  onChange: (value: V) => void;
}

/** A labelled native select in the site's pill style. */
const Pick = <V extends string | number>({
  label,
  value,
  options,
  onChange,
}: PickProps<V>) => {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="font-mono text-label text-muted uppercase">
        {label}
      </label>
      <span className="relative">
        <select
          id={id}
          value={String(value)}
          onChange={(e) => {
            const hit = options.find((o) => String(o.value) === e.target.value);
            if (hit) onChange(hit.value);
          }}
          className={`focus-ring w-full appearance-none rounded-full border border-line bg-background py-2.5 pr-8 pl-3 font-sans md:pr-10 md:pl-4 text-body-s text-foreground transition-colors ${EASE} hover:border-foreground`}
        >
          {options.map((o) => (
            <option key={String(o.value)} value={String(o.value)}>
              {o.label}
            </option>
          ))}
        </select>
        <Chevron />
      </span>
    </div>
  );
};

/**
 * The directory: who-you-see tabs, four selects (language,
 * experience, availability, sort), a live count, and the card grid — twelve
 * at a time behind "Show N more". All filtering is in the browser; the robot
 * form renders every card at rest.
 */
export const Directory = () => {
  const robot = useRobot();
  const [s, setS] = useState<State>(START);
  const [limit, setLimit] = useState(PAGE);
  /** Review only: 0 = one of each design in turn, 1–12 = that design on every card. */
  const [design, setDesign] = useState(0);
  const set = (patch: Partial<State>) => {
    setS((prev) => ({ ...prev, ...patch }));
    setLimit(PAGE);
  };
  const dirty = JSON.stringify(s) !== JSON.stringify(START);

  const list = useMemo(() => {
    const hits = therapists.filter(
      (x) =>
        (s.role === "all" || x.kind === s.role) &&
        (!s.language || x.languages.includes(s.language)) &&
        x.years >= s.years &&
        (s.when === "any" || (s.when === "today" ? x.day === 0 : x.day <= 1)),
    );
    if (s.sort === "fee")
      return [...hits].sort((a, b) => a.feeValue - b.feeValue || a.day - b.day);
    if (s.sort === "experience")
      return [...hits].sort((a, b) => b.years - a.years);
    return hits;
  }, [s]);

  const shown = robot ? list : list.slice(0, limit);
  const left = list.length - shown.length;

  return (
    <section
      id="therapists"
      aria-labelledby="therapists-title"
      className="bg-surface px-page py-section"
    >
      <div className="flex flex-col gap-3 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <h2 id="therapists-title" className={SECTION_TITLE}>
          {F.title}
        </h2>
        <p aria-live="polite" className="m-0 font-sans text-body-m text-muted">
          {F.count(list.length)}
        </p>
      </div>

      <form
        role="search"
        aria-label={F.label}
        onSubmit={(e) => e.preventDefault()}
        className="mt-6"
      >
        <div className="grid grid-cols-2 gap-4 rounded-card border border-line bg-background p-4 lg:grid-cols-[auto_repeat(4,minmax(0,1fr))_auto] lg:items-end md:p-5">
          <div
            role="group"
            aria-label={F.role}
            className="col-span-2 flex flex-col gap-1.5 lg:col-span-1"
          >
            <span className="font-mono text-label text-muted uppercase">
              {F.role}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-card bg-surface p-1 md:flex md:rounded-full">
              {F.roles.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  aria-pressed={s.role === r.value}
                  onClick={() => set({ role: r.value as Role })}
                  className={`focus-ring rounded-full px-3.5 py-1.5 font-sans text-body-s transition-colors ${EASE} ${s.role === r.value ? "bg-tomato text-inverse" : "text-foreground hover:bg-background"}`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>
          <Pick
            label={F.language}
            value={s.language}
            options={[
              { value: "", label: F.anyLanguage },
              ...LANGUAGES.map((l) => ({ value: l, label: l })),
            ]}
            onChange={(language) => set({ language })}
          />
          <Pick
            label={F.experience}
            value={s.years}
            options={F.experiences}
            onChange={(years) => set({ years })}
          />
          <Pick
            label={F.when}
            value={s.when}
            options={F.whens as readonly { value: When; label: string }[]}
            onChange={(when) => set({ when })}
          />
          <Pick
            label={F.sort}
            value={s.sort}
            options={F.sorts as readonly { value: Sort; label: string }[]}
            onChange={(sort) => set({ sort })}
          />
          <button
            type="button"
            onClick={() => set(START)}
            disabled={!dirty}
            className={`focus-ring col-span-2 justify-self-start rounded-full px-2 lg:col-span-1 py-2.5 font-sans text-body-s font-semibold text-tomato underline underline-offset-4 transition-opacity ${EASE} disabled:no-underline disabled:opacity-40`}
          >
            {F.clear}
          </button>
        </div>
      </form>

      {/* ⚠️ Review only — remove with the losing designs once one is chosen. */}
      <div className="mt-6 flex max-w-xs">
        <Pick
          label={R.label}
          value={design}
          options={[
            { value: 0, label: R.mixed },
            ...CARD_DESIGNS.map((d) => ({ value: d.id, label: R.design(d.id, d.name) })),
          ]}
          onChange={setDesign}
        />
      </div>

      {list.length === 0 ? (
        <div className="mt-stack flex flex-col items-start gap-4 rounded-card border border-line bg-background p-8">
          <h3 className="m-0 font-sans text-title-m font-semibold">
            {F.empty.title}
          </h3>
          <p className="m-0 max-w-[36rem] font-sans text-body-m text-muted">
            {F.empty.body}
          </p>
          <div className="flex flex-wrap gap-3">
            <Cta href={hero.unsure.cta.href}>{hero.unsure.cta.label}</Cta>
            <button
              type="button"
              onClick={() => set(START)}
              className={`focus-ring rounded-full border border-line bg-background px-5 py-3 font-sans text-body-s font-semibold transition-colors ${EASE} hover:border-foreground`}
            >
              {F.clear}
            </button>
          </div>
        </div>
      ) : (
        <RevealGroup
          as="ul"
          threshold={0.02}
          className="mt-stack grid list-none grid-cols-1 gap-gutter p-0 lg:grid-cols-2 xl:grid-cols-3"
        >
          {shown.map((x, i) => {
            const d = CARD_DESIGNS[design ? design - 1 : i % CARD_DESIGNS.length];
            return (
              <RevealItem
                key={x.profileHref}
                as="li"
                delay={(i % 3) * STAGGER}
                className="min-w-0"
              >
                <d.Card therapist={x} />
              </RevealItem>
            );
          })}
        </RevealGroup>
      )}

      {left > 0 && (
        <div className="mt-stack flex justify-center">
          <button
            type="button"
            onClick={() => setLimit((n) => n + PAGE)}
            className={`focus-ring rounded-full border border-line bg-background px-6 py-3 font-sans text-body-s font-semibold transition-colors ${EASE} hover:border-foreground`}
          >
            {F.more(Math.min(PAGE, left))}
          </button>
        </div>
      )}
    </section>
  );
};
