/**
 * Header and menu. Links match the live Mendify nav (mendify.in).
 * The logo is the light wordmark, so the bar is paper.
 */
const SITE = "https://www.mendify.in";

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
    { label: "Find a Therapist", href: `${SITE}/find-a-therapist` },
    { label: "Services", href: `${SITE}/services` },
    { label: "Conditions", href: `${SITE}/conditions` },
    { label: "Clinics", href: `${SITE}/locations` },
    { label: "Blog", href: `${SITE}/blog` },
  ] as ShellLink[],
  signIn: { label: "Sign in", href: `${SITE}/login` } as ShellLink,
  assessment: { label: "Take Assessment", href: `${SITE}/find-a-counsellor` } as ShellLink,
  menuLabel: "Menu",
  closeLabel: "Close",
  issue: ["Clinic", "Pattoor"],
  issueLine: "Pattoor · Online & clinic",
};
export type ShellData = typeof shellData;
