// 📖 Docs: obsidian/frontend/booking.md → "Slots and prices"

import { BOOK_AHEAD_DAYS, PACKS, PROMO, SESSION_TYPES, SLOT_HOURS, type PackId, type SessionTypeId } from "@/data/mocks/booking";

/**
 * ⚠️ Demo availability: open times are made up from the therapist, the day
 * and the hour (a stable hash), in clinic hours, IST. Swap `slotsFor` for the
 * booking API when it exists. Days are `YYYY-MM-DD` in IST.
 */
const IST_MS = 330 * 60_000;
const DAY_MS = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");

export interface Ymd {
  y: number;
  /** 0-based month. */
  m: number;
  d: number;
}

export const dayKey = ({ y, m, d }: Ymd) => `${y}-${pad(m + 1)}-${pad(d)}`;
export const parseDay = (key: string): Ymd => {
  const [y, m, d] = key.split("-").map(Number);
  return { y, m: m - 1, d };
};
const dayNumber = (key: string) => {
  const { y, m, d } = parseDay(key);
  return Date.UTC(y, m, d) / DAY_MS;
};

/** Today and the hour, in India. */
export const istNow = () => {
  const t = new Date(Date.now() + IST_MS);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate(), h: t.getUTCHours(), min: t.getUTCMinutes() };
};

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

/** Open hours (IST) for a therapist on a day: about three in four, none in the past or past the window. */
export const slotsFor = (slug: string, key: string): number[] => {
  const now = istNow();
  const today = dayNumber(dayKey(now));
  const day = dayNumber(key);
  if (day < today || day > today + BOOK_AHEAD_DAYS) return [];
  const after = now.h + (now.min > 0 ? 1 : 0);
  return SLOT_HOURS.filter((h) => hash(`${slug}:${key}:${h}`) % 4 !== 0 && (day > today || h > after));
};

/** The real instant of an IST day and hour. */
export const slotInstant = (key: string, hour: number) => {
  const { y, m, d } = parseDay(key);
  return new Date(Date.UTC(y, m, d, hour) - IST_MS);
};

export const formatTime = (at: Date, tz: string) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(at);

export const formatWhen = (at: Date, tz: string) =>
  new Intl.DateTimeFormat("en-IN", {
    timeZone: tz,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(at);

export const formatDay = (key: string) => {
  const { y, m, d } = parseDay(key);
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(
    new Date(Date.UTC(y, m, d)),
  );
};

export const formatMonth = (y: number, m: number) =>
  new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(Date.UTC(y, m, 1)));

/** Weekday of the 1st (0 = Sunday) and the number of days, for a month grid. */
export const monthShape = (y: number, m: number) => ({
  first: new Date(Date.UTC(y, m, 1)).getUTCDay(),
  days: new Date(Date.UTC(y, m + 1, 0)).getUTCDate(),
});

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Per-session price, pack total and saving, promo, total. Rounded to whole rupees. */
export const priceOf = (fee: number, type: SessionTypeId, pack: PackId, promo: boolean) => {
  const factor = SESSION_TYPES.find((t) => t.id === type)?.factor ?? 1;
  const each = Math.round((fee * factor) / 10) * 10;
  const p = PACKS.find((x) => x.id === pack) ?? PACKS[0];
  const full = each * p.sessions;
  const packSave = Math.round(full * p.off);
  const afterPack = full - packSave;
  const promoSave = promo ? Math.round(afterPack * PROMO.off) : 0;
  return { each, full, packSave, promoSave, total: afterPack - promoSave };
};

/** `MEN-20261219-6A128A2CD3`: the day it was made and ten random hex digits. */
export const bookingRef = () => {
  const n = istNow();
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => b.toString(16).padStart(2, "0")).join("");
  return `MEN-${n.y}${pad(n.m + 1)}${pad(n.d)}-${rand.toUpperCase()}`;
};
