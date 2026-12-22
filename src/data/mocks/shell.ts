/**
 * Header and menu. Links match the live Mendify nav (mendify.in).
 * The logo is the light wordmark, so the bar is paper.
 */
const SITE = "https://www.mendify.in";

export type TabId = "home" | "therapists" | "assessment" | "blog" | "account";

export interface ShellLink {
  label: string;
  href: string;
  note?: string;
}

export const shellData = {
  brand: "Mendify",
  logo: "/logo-wordmark.png",
  homeHref: "#top",
  nav: [
    { label: "Find a Therapist", href: "/find-a-therapist" },
    { label: "Services", href: `${SITE}/services` },
    { label: "Conditions", href: `${SITE}/conditions` },
    { label: "Clinics", href: `${SITE}/locations` },
    { label: "Blog", href: `${SITE}/blog` },
  ] as ShellLink[],
  signIn: { label: "Sign in", href: "/login" } as ShellLink,
  /** The header chip once signed in (demo session, `use-session.ts`). */
  account: { hello: "Hello,", signOut: "Sign out", menu: "Account" },
  assessment: {
    label: "Take Assessment",
    href: `${SITE}/find-a-counsellor`,
  } as ShellLink,
  sound: {
    src: "/assets/audio/the-mountain-piano.mp3",
    muteLabel: "Mute music",
    playLabel: "Play music",
  },
  /** Phones and tablets: the bottom tab bar. `match` marks the tab active for these paths. */
  tabs: {
    label: "Main",
    items: [
      { id: "home", label: "Home", href: "/", match: ["/"] },
      {
        id: "therapists",
        label: "Therapists",
        href: "/find-a-therapist",
        match: ["/find-a-therapist", "/therapists"],
      },
      {
        id: "assessment",
        label: "Assessment",
        href: `${SITE}/find-a-counsellor`,
        match: [],
      },
      { id: "blog", label: "Blog", href: `${SITE}/blog`, match: [] },
      { id: "account", label: "Sign in", href: "/login", match: ["/login"] },
    ] as { id: TabId; label: string; href: string; match: string[] }[],
    /** The last tab once signed in (demo session). */
    signedIn: "Account",
  },
  menuLabel: "Menu",
  closeLabel: "Close",
  issue: ["Clinic", "Pattoor"],
  issueLine: "Pattoor · Online & clinic",
};
export type ShellData = typeof shellData;
