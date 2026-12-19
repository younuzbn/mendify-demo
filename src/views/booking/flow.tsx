"use client";

// 📖 Docs: obsidian/frontend/booking.md

import { animated, useSpring } from "@react-spring/web";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useState, type ReactNode } from "react";

import { CtaArrow, ctaClass } from "@/components/ui/cta";
import {
  Check,
  Field,
  SelectChevron,
  insideInputClass,
  insideSelectClass,
} from "@/components/ui/form";
import { COUNTRY_CODES } from "@/data/mocks/auth";
import {
  BOOK_AHEAD_DAYS,
  GENDERS,
  HOLD_MINUTES,
  MODES,
  PACKS,
  PAY_METHODS,
  PROMO,
  SESSION_TYPES,
  STEPS,
  TIMEZONES,
  bookingData as B,
  type ModeId,
  type PackId,
  type PayMethodId,
  type SessionTypeId,
} from "@/data/mocks/booking";
import type { Therapist } from "@/data/mocks/therapists";
import { useSession, useSessionReady } from "@/hooks/use-session";

import {
  bookingRef,
  dayKey,
  formatDay,
  formatMonth,
  formatTime,
  formatWhen,
  inr,
  istNow,
  monthShape,
  priceOf,
  slotInstant,
  slotsFor,
} from "./slots";

import { BookingBar } from "./bar";

const EASE = "duration-[var(--duration-fast)] ease-entrance";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/**
 * Heights that follow the screen's height as well as its width (the root
 * font already follows the width): on a short laptop the calendar and the
 * photo give way first, so both steps fit without the page scrolling.
 */
const DAY_H = "h-[min(3rem,5.2dvh)] short:h-[min(3rem,4.4dvh)]";
const PHOTO_H = "h-[min(12rem,22dvh)]";
/** Matches `@custom-variant short` in globals.css — three times across on a short laptop. */
const SLOT_SHORT = "(width >= 48.0625rem) and (height < 43.75rem)";

interface Booking {
  type: SessionTypeId;
  mode: ModeId;
  tz: string;
  day: string | null;
  hour: number | null;
  heldUntil: number | null;
  name: string;
  email: string;
  cc: string;
  phone: string;
  yob: string;
  gender: string;
  privacy: boolean;
  terms: boolean;
  pack: PackId;
  promo: boolean;
  method: PayMethodId;
  ref: string | null;
}

const START: Booking = {
  type: "individual",
  mode: "online",
  tz: TIMEZONES[0].id,
  day: null,
  hour: null,
  heldUntil: null,
  name: "",
  email: "",
  cc: COUNTRY_CODES[0].code,
  phone: "",
  yob: "",
  gender: "",
  privacy: false,
  terms: false,
  pack: "single",
  promo: false,
  method: "india",
  ref: null,
};

type Errors = Partial<
  Record<"name" | "email" | "phone" | "yob" | "agree", string>
>;

/**
 * Booking in two steps beside a live ticket: **Choose a time** (session,
 * place, day, time) → **Confirm and pay** (details, sessions, promo, method)
 * → booked. The ticket is the review, so there is no review step. On desktop
 * the whole page is one screen. Signed-out visitors go to `/login?redirect=…`.
 * ⚠️ Demo: open times are made up, the hold is a timer, checkout takes no money.
 */
export const BookingFlow = ({ therapist }: { therapist: Therapist }) => {
  const router = useRouter();
  const ready = useSessionReady();
  const user = useSession((s) => s.user);

  const [step, setStep] = useState(0);
  const [b, setB] = useState<Booking>(START);
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [now, setNow] = useState(0);
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState(false);
  const patch = (p: Partial<Booking>) => setB((s) => ({ ...s, ...p }));

  useEffect(() => {
    if (ready && !user)
      router.replace(
        `/login?redirect=${encodeURIComponent(therapist.bookHref)}`,
      );
  }, [ready, user, router, therapist.bookHref]);

  // The hold: tick each second while a time is held; when it runs out, release it.
  useEffect(() => {
    if (b.heldUntil === null || done) return;
    const until = b.heldUntil;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= until) {
        setB((s) => ({ ...s, hour: null, heldUntil: null }));
        setNotice(B.hold.expired);
        setPaying(false);
        setStep(0);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [b.heldUntil, done]);

  const left = b.heldUntil === null ? null : Math.max(0, b.heldUntil - now);
  const price = priceOf(therapist.feeValue, b.type, b.pack, b.promo);

  if (!ready || !user) {
    return (
      <Frame
        title={B.titles.Time}
        step={0}
        onGo={() => undefined}
        ticket={
          <Ticket
            therapist={therapist}
            b={b}
            left={null}
            done={false}
            total={price.total}
          />
        }
      >
        <p
          role="status"
          className="py-16 text-center font-sans text-body-m text-muted"
        >
          {ready ? B.gate : B.loading}
        </p>
      </Frame>
    );
  }

  const digits = COUNTRY_CODES.find((c) => c.code === b.cc)?.digits ?? 10;
  const ticket = (
    <Ticket
      therapist={therapist}
      b={b}
      left={left}
      done={done}
      total={price.total}
    />
  );

  if (done) {
    return (
      <Frame
        title={B.done.title}
        step={2}
        onGo={() => undefined}
        ticket={ticket}
      >
        <Done therapist={therapist} b={b} />
      </Frame>
    );
  }

  const hold = () => {
    if (!b.day || b.hour === null) return;
    const t = Date.now();
    setNow(t);
    setNotice(null);
    setErrors({});
    // First time on step 2: fill in what sign-in already knows (both policies were accepted then).
    patch({
      heldUntil: t + HOLD_MINUTES * 60_000,
      ...(b.name
        ? {}
        : {
            name: user.name,
            email: user.email ?? "",
            cc: user.phone?.code ?? COUNTRY_CODES[0].code,
            phone: user.phone?.number ?? "",
            privacy: true,
            terms: true,
          }),
    });
    setStep(1);
  };

  const pay = () => {
    const year = istNow().y;
    const yob = Number(b.yob);
    const e: Errors = {
      name: b.name.trim() ? undefined : B.details.errors.name,
      email:
        !b.email.trim() || EMAIL.test(b.email.trim())
          ? undefined
          : B.details.errors.email,
      phone:
        b.phone.replace(/\D/g, "").length === digits
          ? undefined
          : B.details.errors.phone(digits),
      yob:
        !b.yob || (Number.isInteger(yob) && yob >= 1925 && yob <= year)
          ? undefined
          : B.details.errors.yob,
      agree: b.privacy && b.terms ? undefined : B.details.errors.agree,
    };
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;
    setPaying(true);
    window.setTimeout(() => {
      patch({ ref: b.ref ?? bookingRef() });
      setPaying(false);
      setDone(true);
    }, 1400);
  };

  const name = STEPS[step];
  const invalid = Object.values(errors).some(Boolean);

  return (
    <Frame
      title={B.titles[name]}
      step={step}
      onGo={(n) => setStep(n)}
      ticket={ticket}
    >
      <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-1">
        <StepIn key={step}>
          {step === 0 ? (
            <TimeStep
              therapist={therapist}
              b={b}
              notice={notice}
              patch={patch}
            />
          ) : (
            <PayStep
              therapist={therapist}
              b={b}
              patch={patch}
              errors={errors}
            />
          )}
        </StepIn>
      </div>

      <footer className="mt-6 flex flex-col-reverse gap-3 border-t border-line pt-4 md:flex-row md:items-center short:mt-3 short:pt-3">
        {step === 0 ? (
          <p className="font-sans text-label text-muted md:mr-auto">
            {B.hold.note}
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setStep(0)}
              className={ctaClass("secondary")}
              disabled={paying}
            >
              {B.backStep}
            </button>
            <p className="font-sans text-label text-muted md:mr-auto">
              {invalid ? (
                <span role="alert" className="font-medium text-alert">
                  {errors.agree &&
                  Object.values({ ...errors, agree: undefined }).every(
                    (e) => !e,
                  )
                    ? errors.agree
                    : B.payment.fix}
                </span>
              ) : null}
            </p>
          </>
        )}
        {step === 0 ? (
          <button
            type="button"
            onClick={hold}
            disabled={b.day === null || b.hour === null}
            className={`${ctaClass("primary")} disabled:cursor-not-allowed disabled:opacity-40`}
          >
            {b.day && b.hour !== null ? B.time.cta : B.time.choose}
            <CtaArrow />
          </button>
        ) : (
          <button
            type="button"
            onClick={pay}
            disabled={paying}
            aria-busy={paying}
            className={`${ctaClass("primary")} disabled:opacity-70`}
          >
            <LockGlyph />
            {paying ? B.payment.working : B.payment.cta(inr(price.total))}
          </button>
        )}
      </footer>
    </Frame>
  );
};

/** Booking bar, then the ticket and the step. Desktop fills the screen under the bar. */
const Frame = ({
  title,
  step,
  onGo,
  ticket,
  children,
}: {
  title: string;
  step: number;
  onGo: (n: number) => void;
  ticket: ReactNode;
  children: ReactNode;
}) => (
  <>
    <BookingBar title={title} step={step} onGo={onGo} />
    <div className="w-full px-page py-4 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:py-0 short:py-2">
      <div className="mx-auto w-full max-w-7xl lg:my-auto lg:flex lg:max-h-full lg:min-h-0 lg:flex-col">
        <Layout ticket={ticket}>{children}</Layout>
      </div>
    </div>
  </>
);

/** Ticket left, step card right; on desktop both fill the screen's height and the card scrolls inside if it must. */
const Layout = ({
  ticket,
  children,
}: {
  ticket: ReactNode;
  children: ReactNode;
}) => (
  <div className="grid gap-6 lg:min-h-0 lg:flex-1 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-0 xl:grid-cols-[17rem_minmax(0,1fr)]">
    <div className="flex min-w-0 flex-col lg:pr-8 xl:pr-10">{ticket}</div>
    <div className="flex min-w-0 flex-col border-t border-line pt-6 lg:min-h-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 xl:pl-10">
      {children}
    </div>
  </div>
);

/** Each step rises in when it mounts. */
const StepIn = ({ children }: { children: ReactNode }) => {
  const style = useSpring({
    from: { opacity: 0, y: 14 },
    to: { opacity: 1, y: 0 },
    config: { tension: 240, friction: 26 },
  });
  return <animated.div style={style}>{children}</animated.div>;
};

/** A row of pills as one radio group: session type, place, payment method. */
const Segment = <V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: V;
  options: readonly { id: V; label: string; note?: string }[];
  onChange: (v: V) => void;
}) => (
  <div className="flex min-w-0 flex-col gap-1.5">
    <span className="font-sans text-body-s font-medium text-foreground">
      {label}
    </span>
    <div
      role="radiogroup"
      aria-label={label}
      className="flex gap-6 border-b border-line"
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={`focus-ring -mb-px flex min-w-0 flex-col items-start rounded-sm border-b-2 pt-1 pb-2 text-left font-sans text-body-s transition-colors ${EASE} ${
              on
                ? "border-tomato font-semibold text-foreground"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            <span className="max-w-full truncate">{o.label}</span>
            {o.note && (
              <span className="max-w-full truncate text-label font-normal text-muted short:hidden">
                {o.note}
              </span>
            )}
          </button>
        );
      })}
    </div>
  </div>
);

/** Two times a row (three on a short laptop), `|` between them, a hairline between rows. */
const useSlotCols = (): number => {
  const [cols, setCols] = useState(2);
  useEffect(() => {
    const mq = window.matchMedia(SLOT_SHORT);
    const sync = () => setCols(mq.matches ? 3 : 2);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return cols;
};

const OpenTimes = ({
  hours,
  day,
  tz,
  hour,
  label,
  onPick,
}: {
  hours: number[];
  day: string;
  tz: string;
  hour: number | null;
  label: string;
  onPick: (h: number) => void;
}) => {
  const cols = useSlotCols();
  const rows: number[][] = [];
  for (let i = 0; i < hours.length; i += cols) rows.push(hours.slice(i, i + cols));

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="mt-2 border-y border-line"
    >
      {rows.map((row, ri) => (
        <div
          key={row[0]}
          className={`flex items-stretch ${ri > 0 ? "border-t border-line" : ""}`}
        >
          {row.map((h, i) => {
            const on = hour === h;
            return (
              <Fragment key={h}>
                {i > 0 && (
                  <span
                    aria-hidden
                    className="flex shrink-0 items-center px-1 font-sans text-body-s text-muted"
                  >
                    |
                  </span>
                )}
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => onPick(h)}
                  className={`focus-ring min-h-11 min-w-0 flex-1 rounded-sm py-2 text-center font-sans text-body-s whitespace-nowrap transition-colors short:min-h-9 short:py-1.5 ${EASE} ${
                    on
                      ? "font-semibold text-tomato"
                      : "font-medium text-foreground hover:text-tomato"
                  }`}
                >
                  {formatTime(slotInstant(day, h), tz)}
                </button>
              </Fragment>
            );
          })}
          {row.length < cols &&
            Array.from({ length: cols - row.length }, (_, i) => (
              <Fragment key={`pad-${row[0]}-${i}`}>
                <span
                  aria-hidden
                  className="flex shrink-0 items-center px-1 font-sans text-body-s text-transparent"
                >
                  |
                </span>
                <span className="min-w-0 flex-1" aria-hidden />
              </Fragment>
            ))}
        </div>
      ))}
    </div>
  );
};

const TimeStep = ({
  therapist,
  b,
  notice,
  patch,
}: {
  therapist: Therapist;
  b: Booking;
  notice: string | null;
  patch: (p: Partial<Booking>) => void;
}) => {
  const T = B.time;
  const today = istNow();
  const [view, setView] = useState(() =>
    b.day
      ? { y: Number(b.day.slice(0, 4)), m: Number(b.day.slice(5, 7)) - 1 }
      : { y: today.y, m: today.m },
  );
  const { first, days } = monthShape(view.y, view.m);
  const todayKey = dayKey(today);
  const shift = (n: number) =>
    setView(({ y, m }) => ({
      y: y + Math.floor((m + n) / 12),
      m: (((m + n) % 12) + 12) % 12,
    }));
  const atStart = view.y === today.y && view.m === today.m;
  const atEnd =
    Date.UTC(view.y, view.m + 1, 1) >
    Date.UTC(today.y, today.m, today.d) + BOOK_AHEAD_DAYS * 86_400_000;
  const hours = b.day ? slotsFor(therapist.slug, b.day) : [];
  const couples = therapist.focuses.includes("Couples therapy");
  const types = SESSION_TYPES.filter(
    (t) => t.id === "individual" || couples,
  ).map((t) => ({
    id: t.id,
    label: `${t.label} · ${t.minutes} min`,
    note: inr(priceOf(therapist.feeValue, t.id, "single", false).each),
  }));
  const navBtn = `focus-ring grid size-8 place-items-center rounded-full text-foreground transition-colors ${EASE} hover:bg-pink/30 disabled:opacity-30 disabled:hover:bg-transparent`;

  return (
    <div className="flex flex-col gap-4 short:gap-3">
      {notice && (
        <p
          role="alert"
          className="border-l-2 border-tomato py-1 pl-3 font-sans text-body-s font-medium text-foreground"
        >
          {notice}
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-2 short:gap-3">
        <Segment
          label={T.type}
          value={b.type}
          options={types}
          onChange={(type) => patch({ type })}
        />
        <Segment
          label={T.mode}
          value={b.mode}
          options={MODES}
          onChange={(mode) => patch({ mode })}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_14rem] lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0">
          <div className="mb-2 flex items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="font-sans text-body-m font-semibold text-foreground"
            >
              {formatMonth(view.y, view.m)}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={T.prev}
                disabled={atStart}
                onClick={() => shift(-1)}
                className={navBtn}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={T.next}
                disabled={atEnd}
                onClick={() => shift(1)}
                className={navBtn}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                >
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {T.weekdays.map((w) => (
              <span
                key={w}
                aria-hidden
                className="pb-1 text-center font-mono text-label text-muted uppercase"
              >
                {w}
              </span>
            ))}
            {Array.from({ length: first }, (_, i) => (
              <span key={`blank-${i}`} aria-hidden />
            ))}
            {Array.from({ length: days }, (_, i) => {
              const key = dayKey({ y: view.y, m: view.m, d: i + 1 });
              const open = slotsFor(therapist.slug, key).length > 0;
              const chosen = b.day === key;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={!open}
                  aria-pressed={chosen}
                  aria-label={formatDay(key)}
                  onClick={() => patch({ day: key, hour: null })}
                  className={`focus-ring mx-auto aspect-square ${DAY_H} rounded-full font-sans text-body-s transition-colors ${EASE} ${
                    chosen
                      ? "bg-tomato font-semibold text-inverse"
                      : open
                        ? `font-medium text-foreground hover:bg-pink/30 ${key === todayKey ? "ring-1 ring-tomato ring-inset" : ""}`
                        : "text-muted/40"
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-5">
          <Field inside label={T.tz}>
            {(id) => (
              <span className="relative block">
                <select
                  id={id}
                  value={b.tz}
                  onChange={(e) => patch({ tz: e.target.value })}
                  className={insideSelectClass}
                >
                  {TIMEZONES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <SelectChevron edge />
              </span>
            )}
          </Field>
          <div>
            <p className="font-sans text-body-s font-medium text-foreground">
              {T.times}
              {b.day && (
                <span className="font-normal text-muted">
                  {" "}
                  · {formatDay(b.day)}
                </span>
              )}
            </p>
            {!b.day ? (
              <p className="mt-2 font-sans text-body-s text-muted">{T.pick}</p>
            ) : hours.length === 0 ? (
              <p className="mt-2 font-sans text-body-s text-muted">{T.none}</p>
            ) : (
              <OpenTimes
                hours={hours}
                day={b.day}
                tz={b.tz}
                hour={b.hour}
                label={T.times}
                onPick={(hour) => patch({ hour })}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const PayStep = ({
  therapist,
  b,
  patch,
  errors,
}: {
  therapist: Therapist;
  b: Booking;
  patch: (p: Partial<Booking>) => void;
  errors: Errors;
}) => {
  const D = B.details;
  const P = B.payment;
  const [code, setCode] = useState("");
  const [bad, setBad] = useState(false);
  const method = PAY_METHODS.find((m) => m.id === b.method) ?? PAY_METHODS[0];
  const policy = (l: { lead: string; label: string; href: string }) => (
    <>
      {l.lead}{" "}
      <a
        href={l.href}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring rounded-sm font-semibold text-tomato underline underline-offset-2"
      >
        {l.label}
      </a>
    </>
  );
  const heading = "mb-2 font-mono text-label text-muted uppercase";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6 xl:grid-cols-2 xl:gap-7">
      <section aria-label={D.title} className="min-w-0">
        <h2 className={heading}>{D.title}</h2>
        <div className="grid grid-cols-2 gap-2.5">
          <Field
            inside
            label={D.name}
            error={errors.name}
            className="col-span-2"
          >
            {(id, d) => (
              <input
                id={id}
                autoComplete="name"
                value={b.name}
                aria-invalid={!!errors.name}
                aria-describedby={d}
                onChange={(e) => patch({ name: e.target.value })}
                className={insideInputClass}
              />
            )}
          </Field>
          <div className="col-span-2 grid grid-cols-[7.5rem_minmax(0,1fr)] gap-2.5">
            <Field inside label={D.country}>
              {(id) => (
                <span className="relative block">
                  <select
                    id={id}
                    value={b.cc}
                    onChange={(e) => patch({ cc: e.target.value })}
                    className={insideSelectClass}
                    autoComplete="tel-country-code"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <SelectChevron edge />
                </span>
              )}
            </Field>
            <Field inside label={D.phone} error={errors.phone}>
              {(id, d) => (
                <input
                  id={id}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={b.phone}
                  aria-invalid={!!errors.phone}
                  aria-describedby={d}
                  onChange={(e) => patch({ phone: e.target.value })}
                  className={insideInputClass}
                />
              )}
            </Field>
          </div>
          <Field
            inside
            label={D.email}
            error={errors.email}
            className="col-span-2"
          >
            {(id, d) => (
              <input
                id={id}
                type="email"
                autoComplete="email"
                value={b.email}
                aria-invalid={!!errors.email}
                aria-describedby={d}
                onChange={(e) => patch({ email: e.target.value })}
                className={insideInputClass}
              />
            )}
          </Field>
          <Field inside label={D.yob} error={errors.yob}>
            {(id, d) => (
              <input
                id={id}
                inputMode="numeric"
                maxLength={4}
                placeholder={D.yobPlaceholder}
                value={b.yob}
                aria-invalid={!!errors.yob}
                aria-describedby={d}
                onChange={(e) =>
                  patch({ yob: e.target.value.replace(/\D/g, "") })
                }
                className={insideInputClass}
              />
            )}
          </Field>
          <Field inside label={D.gender}>
            {(id) => (
              <span className="relative block">
                <select
                  id={id}
                  value={b.gender}
                  onChange={(e) => patch({ gender: e.target.value })}
                  className={insideSelectClass}
                >
                  <option value="">{D.genderPlaceholder}</option>
                  {GENDERS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
                <SelectChevron edge />
              </span>
            )}
          </Field>
          <div className="col-span-2 flex flex-wrap gap-x-5 gap-y-1.5 pt-0.5">
            <Check
              checked={b.privacy}
              onChange={(v) => patch({ privacy: v })}
              invalid={!!errors.agree && !b.privacy}
            >
              {policy(D.privacy)}
            </Check>
            <Check
              checked={b.terms}
              onChange={(v) => patch({ terms: v })}
              invalid={!!errors.agree && !b.terms}
            >
              {policy(D.terms)}
            </Check>
          </div>
        </div>
      </section>

      <section aria-label={P.title} className="flex min-w-0 flex-col gap-3">
        <div>
          <h2 className={heading}>{P.packs}</h2>
          <div
            role="radiogroup"
            aria-label={P.packs}
            className="grid grid-cols-3 divide-x divide-line border-y border-line"
          >
            {PACKS.map((p) => {
              const pp = priceOf(therapist.feeValue, b.type, p.id, false);
              const on = b.pack === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => patch({ pack: p.id })}
                  className={`focus-ring -mt-px flex min-w-0 flex-col items-start rounded-none border-t-2 px-3 py-2 text-left transition-colors first:pl-0 ${EASE} ${
                    on
                      ? "border-tomato"
                      : "border-transparent hover:border-line"
                  }`}
                >
                  <span
                    className={`font-sans text-label font-medium whitespace-nowrap ${on ? "text-tomato" : "text-muted"}`}
                  >
                    {p.label}
                  </span>
                  <span className="font-sans text-body-s font-semibold text-foreground">
                    {inr(pp.total)}
                  </span>
                  <span
                    className={`max-w-full truncate font-sans text-label ${p.sessions > 1 ? "font-medium text-tomato" : "text-muted"}`}
                  >
                    {p.sessions > 1 ? P.save(inr(pp.packSave)) : p.note}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {b.promo ? (
          <div className="flex min-h-[3.125rem] flex-wrap items-center justify-between gap-3 border-b border-line">
            <p
              role="status"
              className="font-sans text-body-s font-medium text-foreground"
            >
              {P.promoOk(PROMO.code)}
            </p>
            <button
              type="button"
              onClick={() => patch({ promo: false })}
              className={ctaClass("link")}
            >
              {P.remove}
            </button>
          </div>
        ) : (
          <div className="flex items-start gap-2">
            <Field
              inside
              label={P.promo}
              error={bad ? P.promoBad : null}
              className="flex-1"
            >
              {(id, d) => (
                <input
                  id={id}
                  value={code}
                  placeholder={P.promoPlaceholder}
                  aria-invalid={bad}
                  aria-describedby={d}
                  onChange={(e) => {
                    setCode(e.target.value.toUpperCase());
                    setBad(false);
                  }}
                  className={`${insideInputClass} font-mono uppercase`}
                />
              )}
            </Field>
            <button
              type="button"
              onClick={() =>
                code.trim() === PROMO.code
                  ? patch({ promo: true })
                  : setBad(true)
              }
              className={`${ctaClass("link")} self-end pb-2`}
            >
              {P.apply}
            </button>
          </div>
        )}

        <div>
          <Segment
            label={P.method}
            value={b.method}
            options={PAY_METHODS}
            onChange={(m) => patch({ method: m })}
          />
          <p className="mt-1.5 font-sans text-label text-muted short:hidden">
            {P.via(method.via)}
          </p>
        </div>
      </section>
    </div>
  );
};

const typeLabel = (b: Booking) => {
  const t = SESSION_TYPES.find((x) => x.id === b.type) ?? SESSION_TYPES[0];
  return `${t.label} · ${t.minutes} min`;
};
const modeLabel = (b: Booking) =>
  MODES.find((m) => m.id === b.mode)?.label ?? "";
const tzShort = (tz: string) => TIMEZONES.find((t) => t.id === tz)?.short ?? tz;
const whenLabel = (b: Booking) =>
  b.day && b.hour !== null
    ? `${formatWhen(slotInstant(b.day, b.hour), b.tz)} (${tzShort(b.tz)})`
    : null;
const phoneLabel = (b: Booking) => `${b.cc} ${b.phone.replace(/\D/g, "")}`;

const Done = ({ therapist, b }: { therapist: Therapist; b: Booking }) => {
  const D = B.done;
  const pop = useSpring({
    from: { scale: 0.4, opacity: 0 },
    to: { scale: 1, opacity: 1 },
    config: { tension: 320, friction: 14 },
  });
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
      <animated.span
        style={pop}
        className="grid size-16 place-items-center rounded-full bg-ok text-inverse"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-8"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </animated.span>
      <p className="mt-5 font-sans text-h3 font-semibold tracking-tight text-foreground">
        {D.title}
      </p>
      <p className="mt-2 font-sans text-body-m text-muted">
        {D.lead(therapist.name)}
      </p>
      <p className="mt-5 rounded-full bg-surface px-5 py-2 font-sans text-body-m font-semibold text-foreground">
        {whenLabel(b)}
      </p>
      <p className="mt-5 max-w-md font-sans text-body-s text-foreground">
        {b.mode === "online" ? D.whatsapp(phoneLabel(b)) : D.clinic}
      </p>
      <p className="mt-4 font-sans text-body-s text-muted">
        {D.ref} <span className="font-mono text-foreground">{b.ref}</span>
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/find-a-therapist" className={ctaClass("primary")}>
          {D.more}
          <CtaArrow />
        </Link>
        <Link href="/" className={ctaClass("secondary")}>
          {D.home}
        </Link>
      </div>
      <p className="mt-5 font-sans text-label text-muted">{D.demo}</p>
    </div>
  );
};

/** The booking as a ticket — it is also the review: photo and name, each choice as it is made, a perforation, the total. */
const Ticket = ({
  therapist,
  b,
  left,
  done,
  total,
}: {
  therapist: Therapist;
  b: Booking;
  left: number | null;
  done: boolean;
  total: number;
}) => {
  const T = B.ticket;
  const pack = PACKS.find((p) => p.id === b.pack) ?? PACKS[0];
  const mmss =
    left === null
      ? null
      : `${Math.floor(left / 60_000)}:${String(Math.floor((left % 60_000) / 1000)).padStart(2, "0")}`;
  const row = (k: string, v: string | null) => (
    <div className="flex flex-col py-2.5 short:py-2">
      <dt className="font-mono text-label text-muted uppercase">{k}</dt>
      <dd
        className={`font-sans text-body-s ${v ? "font-medium text-foreground" : "text-muted"}`}
      >
        {v ?? T.empty}
      </dd>
    </div>
  );
  return (
    <aside aria-label={T.label} className="flex flex-col">
      <div
        className={`relative ${PHOTO_H} overflow-hidden rounded-card bg-surface`}
      >
        <Image
          src={therapist.src}
          alt=""
          fill
          sizes="(min-width: 1025px) 17rem, (min-width: 769px) 15rem, 100vw"
          className="object-cover object-[50%_25%]"
          priority
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-foreground/10 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 text-inverse">
          <h2 className="font-sans text-body-l font-semibold">
            {therapist.name}
          </h2>
          <p className="font-sans text-label opacity-85">{therapist.role}</p>
        </div>
        {(done || mmss) && (
          <span
            role="status"
            className={`absolute top-3 right-3 rounded-full px-3 py-1 font-mono text-label ${done ? "bg-ok text-inverse" : "bg-background text-foreground"}`}
          >
            {done ? T.booked : `${B.hold.label} ${mmss}`}
          </span>
        )}
      </div>
      <dl className="mt-1 divide-y divide-line">
        {row(T.session, `${typeLabel(b)} · ${modeLabel(b)}`)}
        {row(T.when, whenLabel(b))}
        {row(T.pack, pack.label)}
      </dl>
      <div className="flex items-baseline justify-between gap-4 border-t border-foreground pt-3">
        <span className="font-mono text-label text-muted uppercase">
          {T.total}
        </span>
        <span className="font-sans text-h3 font-semibold text-foreground">
          {inr(total)}
        </span>
      </div>
    </aside>
  );
};

const LockGlyph = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden
    className="size-4 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
