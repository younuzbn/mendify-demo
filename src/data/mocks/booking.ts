// 📖 Docs: obsidian/frontend/booking.md

/**
 * Copy and demo rules for `/therapists/[slug]/book`. ⚠️ Slots, packs, the
 * promo code and checkout are demo values: nothing is reserved or charged.
 */
export const STEPS = ["Time", "Pay"] as const;
export type StepName = (typeof STEPS)[number];

/** Minutes a chosen time is held before the visitor must pick again. */
export const HOLD_MINUTES = 5;
/** How far ahead the calendar opens, in days. */
export const BOOK_AHEAD_DAYS = 60;
/** Clinic hours, IST, on the hour. */
export const SLOT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
/** A demo promo code: 10% off. Not shown on the page — share it with testers. */
export const PROMO = { code: "WELCOME10", off: 0.1 };

export const SESSION_TYPES = [
  {
    id: "individual",
    label: "Individual",
    minutes: 60,
    factor: 1,
    note: "One-to-one with your therapist",
  },
  {
    id: "couples",
    label: "Couples",
    minutes: 90,
    factor: 1.5,
    note: "You and your partner, together",
  },
] as const;
export type SessionTypeId = (typeof SESSION_TYPES)[number]["id"];

export const MODES = [
  { id: "online", label: "Online", note: "Video call" },
  { id: "clinic", label: "In clinic", note: "Pattoor" },
] as const;
export type ModeId = (typeof MODES)[number]["id"];

export const PACKS = [
  {
    id: "single",
    sessions: 1,
    off: 0,
    label: "1 session",
    note: "Pay once",
    days: 0,
  },
  {
    id: "pack4",
    sessions: 4,
    off: 0.05,
    label: "4 sessions",
    note: "Pack",
    days: 180,
  },
  {
    id: "pack8",
    sessions: 8,
    off: 0.1,
    label: "8 sessions",
    note: "Pack",
    days: 365,
  },
] as const;
export type PackId = (typeof PACKS)[number]["id"];

export const TIMEZONES = [
  { id: "Asia/Kolkata", label: "India (IST)", short: "IST" },
  { id: "Asia/Dubai", label: "Dubai (GST)", short: "GST" },
  { id: "Asia/Riyadh", label: "Riyadh (AST)", short: "AST" },
  { id: "Asia/Singapore", label: "Singapore (SGT)", short: "SGT" },
  { id: "Europe/London", label: "London (UK time)", short: "UK" },
  { id: "America/New_York", label: "New York (ET)", short: "ET" },
] as const;

export const GENDERS = [
  "Woman",
  "Man",
  "Non-binary",
  "Prefer not to say",
] as const;

export const PAY_METHODS = [
  {
    id: "india",
    label: "From India",
    note: "UPI and cards",
    via: "Razorpay",
  },
  {
    id: "intl",
    label: "From abroad",
    note: "Global cards",
    via: "Stripe",
  },
] as const;
export type PayMethodId = (typeof PAY_METHODS)[number]["id"];

export const bookingData = {
  meta: {
    title: (name: string) => `Book a session with ${name}`,
    description: (name: string) =>
      `Choose a time and book an online or in-clinic session with ${name} at Mendify.`,
  },
  back: { label: "All therapists", href: "/find-a-therapist" },
  titles: { Time: "Choose a time", Pay: "Confirm and pay" } satisfies Record<
    StepName,
    string
  >,
  steps: {
    label: "Booking steps",
    names: { Time: "Time", Pay: "Details & pay" } satisfies Record<
      StepName,
      string
    >,
  },
  time: {
    type: "Session",
    mode: "Where",
    prev: "Previous month",
    next: "Next month",
    tz: "Time zone",
    times: "Open times",
    pick: "Pick a day to see open times.",
    none: "No open times this day. Try another.",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    cta: "Hold this time",
    choose: "Choose a day and time",
  },
  hold: {
    label: "Held for",
    note: `We hold your time for ${HOLD_MINUTES} minutes. It's confirmed once you pay.`,
    expired:
      "Your hold ran out, so the time was released. Please pick a time again.",
  },
  details: {
    title: "Your details",
    name: "Full name",
    email: "Email (optional)",
    country: "Country",
    phone: "WhatsApp number",
    phoneNote: "Your video link and reminders come here.",
    yob: "Year of birth",
    yobPlaceholder: "e.g. 1993",
    gender: "Gender",
    genderPlaceholder: "Select",
    privacy: {
      lead: "I accept the",
      label: "privacy policy",
      href: "/privacy-policy",
    },
    terms: {
      lead: "I accept the",
      label: "terms of service",
      href: "https://www.mendify.in/terms",
    },
    errors: {
      name: "Enter your name.",
      email: "Check the email, or leave it empty.",
      phone: (digits: number) => `Enter all ${digits} digits.`,
      yob: "From 1925 on",
      agree: "Please accept both to continue.",
    },
  },
  payment: {
    title: "Payment",
    packs: "Sessions",
    save: (amount: string) => `Save ${amount}`,
    valid: (days: number) => `valid ${days} days`,
    promo: "Promo code",
    promoPlaceholder: "CODE",
    apply: "Apply",
    remove: "Remove",
    promoOk: (code: string) => `${code} applied: 10% off.`,
    promoBad: "That code isn't valid.",
    method: "Pay with",
    via: (name: string) =>
      `Processed securely by ${name}. Mendify never stores card details.`,
    cta: (amount: string) => `Pay ${amount} securely`,
    working: "Confirming your payment…",
    fix: "Please check the fields marked above.",
  },
  done: {
    title: "You're booked",
    lead: (name: string) => `Your session with ${name} is confirmed.`,
    whatsapp: (to: string) =>
      `Your video link and reminders will come on WhatsApp to ${to}.`,
    clinic:
      "We'll see you at the Mendify clinic in Pattoor. Please arrive 10 minutes early.",
    ref: "Booking reference",
    more: "Find another therapist",
    home: "Back to home",
    demo: "Demo booking: nothing was charged or reserved.",
  },
  gate: "Taking you to sign in…",
  loading: "Loading your booking…",
  backStep: "Back",
  ticket: {
    label: "Your booking",
    session: "Session",
    when: "When",
    pack: "Sessions",
    total: "Total",
    empty: "Not chosen yet",
    booked: "Booked",
  },
};
