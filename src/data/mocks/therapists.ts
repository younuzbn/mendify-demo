// 📖 Docs: obsidian/frontend/find-therapist.md

import type { Expert } from "./experts";

/**
 * The full therapist list for `/find-a-therapist`: the 48 cards on
 * mendify.in/find-a-therapist (fetched 2026-12-19), in that page's order,
 * which is soonest open slot first. Facts are that page's own lines.
 *
 * ⚠️ `next` is the slot the page showed when it was fetched — a demo value,
 * not live availability. Swap it for the booking API's slot when that is
 * wired in; `null` = no open times yet (the card hides Book a session).
 */
const SITE = "https://www.mendify.in";
/** Each therapist's own photo, from mendify.in (480 × 600 WebP, cropped to the person). */
const photo = (slug: string) => `/assets/therapists/${slug}.webp`;
const FEE_MIN = "60 min";

/** The three kinds of clinician the page filters by. */
export type TherapistKind = "psychologist" | "counsellor" | "psychiatrist";

export interface Therapist extends Expert {
  /** mendify.in's id: the photo's file name and the booking path. */
  slug: string;
  kind: TherapistKind;
  years: number;
  /** Rupees, for the fee sort and the range line. */
  feeValue: number;
  languages: string[];
  /** 0 = today, 1 = tomorrow, 2 = later, 3 = no open times. */
  day: 0 | 1 | 2 | 3;
}

/** Focus areas, short keys → the label shown on the card and in the filter. */
const FOCUS = {
  A: "Anxiety",
  D: "Depression",
  R: "Relationships",
  S: "Stress & Burnout",
  T: "Trauma",
  G: "Grief & Loss",
  SE: "Self-esteem",
  F: "Family issues",
  W: "Work stress",
  L: "Life transitions",
  Sl: "Sleep concerns",
  CBT: "CBT",
  M: "Mindfulness",
  C: "Couples therapy",
  Y: "Young adults",
} as const;
type FocusKey = keyof typeof FOCUS;

const kindOf = (title: string): TherapistKind =>
  /psychiatr/i.test(title) ? "psychiatrist" : /counsellor/i.test(title) ? "counsellor" : "psychologist";

const dayOf = (next: string | null): Therapist["day"] =>
  next === null ? 3 : next.startsWith("today") ? 0 : next.startsWith("tomorrow") ? 1 : 2;

const t = (
  slug: string,
  name: string,
  title: string,
  years: number,
  qualification: string,
  languages: string[],
  fee: number,
  next: string | null,
  focus: string,
): Therapist => ({
  slug,
  name,
  role: `${title} · ${years} yrs exp.`,
  fact: [qualification, languages.join(", ")].filter(Boolean).join(" · "),
  fee: `₹${fee.toLocaleString("en-IN")} · ${FEE_MIN}`,
  next,
  src: photo(slug),
  focuses: focus.split(",").map((k) => FOCUS[k as FocusKey]),
  profileHref: `${SITE}/therapists/${slug}`,
  bookHref: `/therapists/${slug}/book`,
  kind: kindOf(title),
  years,
  feeValue: fee,
  languages,
  day: dayOf(next),
});

const ML = ["Malayalam", "English"];
const EM = ["English", "Malayalam"];
const ALL = "A,D,R,S,T,G,SE,F,W,L,Sl,CBT,M,C,Y";

export const therapists: Therapist[] = [
  t("tintu", "Anu Alex", "Counsellor", 9, "MSW Medical and Psychiatry", [], 1800, "today 8:00 am", ALL),
  t("george", "George Edwin", "Psychologist", 5, "MSC Applied Psychology", [], 1200, "today 8:00 am", "A,D,S,G,SE,W,Sl,M,Y"),
  t("hamna", "Hamna", "Psychologist", 2, "MPhil in Clinical Psychology", ML, 999, "today 9:00 am", "A,S,SE,CBT,M"),
  t("krishna", "Krishnapriya", "Psychologist", 3, "MSC Psychology", ML, 1200, "today 9:00 am", ALL),
  t("dr-jithin-babu", "Dr Jithin Babu", "Consultant Counselling Psychologist", 12, "MSc Applied Psychology, PGDPC, PhD", ["English", "Malayalam", "Tamil"], 1600, "today 9:30 am", "A,D,R,S,F,CBT"),
  t("aleeda", "Aleeda", "Psychologist", 1, "MSC Clinical Psychology", ML, 999, "today 10:00 am", "A,D,S,SE,W,CBT,M"),
  t("himamh", "Hima M H", "Psychologist", 1, "MSc Psychology, PGDCP", ML, 999, "today 10:00 am", "A,SE,Sl"),
  t("suneera-p-sulaiman", "Suneera", "Psychologist", 4, "Msc Counseling psychology", ML, 1200, "today 10:00 am", "A,D,R,S,F,M"),
  t("amala-mary", "Amala Mary", "Counsellor", 1, "MSW", ML, 999, "today 10:30 am", "A,D,S,SE,F,W,M"),
  t("niveditha", "Nivedita", "Psychologist", 3, "MSc Psychology", ML, 999, "today 11:00 am", "A,D,R,S,T,W,M"),
  t("jasna-rc", "Jasna", "Psychologist", 4, "MSC Psychology", ML, 1200, "today 12:00 pm", "A,D,R,S,T,SE,F,W,M"),
  t("rakhi", "Rakhi R", "Psychologist", 14, "MA Applied Psychology", ML, 1800, "today 12:30 pm", "A,D,R,S,G,F,W,Sl,CBT,M"),
  t("fathimasahla", "Fathima Sahla", "Psychologist", 3, "Msc. Applied Psychology", ML, 999, "today 1:00 pm", "A,D,S,T,SE,F,M"),
  t("mufeeda-mp", "Mufeeda", "Psychologist", 3, "MSC Psychology", ML, 999, "today 2:00 pm", "A,D,R,S,T,SE,F,W,L"),
  t("destina", "Destina V", "Psychologist", 5, "MSc. Psychology (Specialized in Clinical Psychology)", EM, 1200, "today 4:00 pm", "A,D,R,S,T,G,SE,F,W,Sl"),
  t("haritha", "Haritha Vinay", "Counsellor", 5, "MSC Clinical Psychology", [], 1800, "today 5:00 pm", "A,D,R,S,T,G,SE,F,W,L,Sl,CBT,M,C"),
  t("sreelekshmi", "Sreelekshmi A M", "Psychologist", 4, "MSC Clinical Psychology", ML, 1200, "today 5:00 pm", ALL),
  t("selvaraj", "Dr. Selvaraj S", "Counselling Psychologist", 13, "Post doctoral fellowship in Psychology (PDF), Ph.D in Psychology", EM, 2000, "today 6:00 pm", "A,D,R,S,T,G,SE,F,W,L,Sl,CBT,C,Y"),
  t("kessiya", "Kessiya Biju", "Counsellor", 3, "MPhil Psychiatric Social Work", [], 999, "today 6:00 pm", ALL),
  t("safna-raffee", "Safna", "Psychologist", 1, "MSC Psychology", ML, 999, "today 6:00 pm", "A,D,R,S,T,CBT"),
  t("vishnu", "Vishnu V S", "Psychologist", 1, "MSC Clinical Psychology", ML, 999, "today 6:00 pm", ALL),
  t("asla", "Asla", "Psychologist", 2, "MSC Psychology", ML, 999, "today 6:30 pm", "A,R,F,CBT,M,C"),
  t("angelsha", "Angelsha", "Psychologist", 1, "Masters of Science in Applied Psychology", ML, 999, "today 7:00 pm", "A,D,SE,Y"),
  t("jinsha", "Jinsha", "Psychologist", 2, "Msc & Bsc Psychology, Adv Diploma in clinical sex therapy and infertility counselling", ML, 999, "today 7:00 pm", "A,D,S,G,SE,W,L,M"),
  t("malavika", "Malavika", "Psychologist", 2, "MSC Clinical Psychology", ML, 999, "today 7:00 pm", "A,D,S,T,G,SE,W,M"),
  t("ranjini", "Ranjini", "Psychologist", 5, "Diploma in Vocational Rehabilitation (mental Retardation)-2025", ML, 999, "today 7:00 pm", "A,D,R,T,G,SE,F,W,Sl,CBT,C"),
  t("shuaiba", "Shuaiba", "Psychologist", 3, "MSC Applied Psychology", EM, 999, "today 7:00 pm", "A,D,R,S,T,G,SE,F,W,Sl,C"),
  t("shyshna", "Shyshna P", "Psychologist", 3, "MSc Psychology", ML, 999, "today 7:00 pm", "A,D,SE"),
  t("nisha-sk", "Nisha", "Psychologist", 5, "MSC Applied Psychology", ML, 1200, "today 8:30 pm", "A,D,R,S,T,G,SE"),
  t("aadila", "Aadila", "Psychologist", 3, "MSc Psychology", ML, 999, "today 9:00 pm", "A,S,T,G,SE"),
  t("sharon-ephraims", "Sharon", "Psychologist", 4, "MSc Psychology", ML, 1200, "today 9:00 pm", "A,D,R,S,T,SE,F,W"),
  t("stephy", "Stephy", "Counsellor", 7, "MSW Medical and Psychiatry", ML, 1800, "today 9:00 pm", "A,D,SE,Y"),
  t("angel-peter", "Angel", "Counsellor", 3, "MSW Medical & Psychiatry", ML, 999, "tomorrow 12:00 am", "A,D,R,S,T,SE,M"),
  t("febi-antony", "Febi Antony", "Psychologist", 2, "MA Psychology", ML, 999, "tomorrow 9:00 am", "A,D,R,S,T,SE,W"),
  t("sandraas", "Sandra A S", "Psychologist", 2, "MSc Clinical psychology", ML, 999, "tomorrow 9:00 am", "A,D,S,SE,W,L"),
  t("thara", "Thara Sunil", "Psychologist", 2, "MSc Clinical and Counselling Psychology", ML, 999, "tomorrow 11:00 am", "A,D,R,S,T,G,SE,F,W,Sl,CBT"),
  t("likhil", "Dr.Likhil S", "Psychiatrist", 3, "MD Psychiatry", EM, 1800, "tomorrow 12:00 pm", "A,D,R,S,T,G,SE,F,W,L,Sl,M,C"),
  t("bicha", "Bicha", "Psychologist", 2, "MSC Clinical Psychology", ML, 999, "tomorrow 1:00 pm", "A,S,T,G,SE,W,M"),
  t("devikababu", "Devika Babu", "Psychologist", 3, "MSc Psychology", EM, 1500, "tomorrow 8:00 pm", "A,D"),
  t("anjanasanthosh", "Dr. Anjana Santhosh", "Psychiatrist", 4, "MD Psychiatry", EM, 1500, "21 Dec, 10:00 am", "A,D,R,G,SE,F,Sl,CBT"),
  t("fathimathul", "Fathimathul", "Psychologist", 3, "MSc Psychology", ML, 1200, "21 Dec, 5:00 pm", "A,D,F,CBT,M"),
  t("sunitha-pramod", "Sunitha", "Psychologist", 16, "MA Psychology", ML, 1800, "21 Dec, 5:30 pm", "A,D,R,F,W,M"),
  t("athira-variyath", "Athira", "Psychologist", 1, "Msc Clinical psychology", ML, 999, "21 Dec, 8:00 pm", "A,D,S,T,SE,CBT,M"),
  t("shreyas", "Dr Shreyas Susan Varghese", "Consultant Psychiatrist", 4, "MBBS, MD Psychiatry", ["English", "Malayalam", "Hindi"], 1800, "22 Dec, 1:30 pm", "A,D,R,S,F,W,C"),
  t("fathima", "Fathima Fairoosa", "Psychologist", 3, "MSc Psychology", ML, 999, "22 Dec, 3:00 pm", "A,D,S,T,G,SE,W,Sl"),
  t("muhammed-rafi", "Muhammed Rafi", "Counsellor", 15, "MSW Medical & Psychiatry", ML, 999, "1 Jan, 2:00 pm", "A,D,R,S,T,SE,W,M"),
  t("aparnavinod", "Aparna Vinod", "Psychologist", 2, "MSc Psychology", ML, 1500, null, "A,D,R,S,T,G,SE"),
  t("sivakami", "Sivakami", "Psychologist", 1, "MSc Psychology", ML, 999, null, "A,D"),
];

/** Languages anyone on the list speaks, for the language filter. */
export const LANGUAGES = ["English", "Malayalam", "Hindi", "Tamil"];

/** One therapist by slug (the booking page), or undefined. */
export const findTherapist = (slug: string): Therapist | undefined => therapists.find((x) => x.slug === slug);
