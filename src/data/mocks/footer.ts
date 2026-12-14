/**
 * Closing block — a soft wash, two actions, then a frosted panel.
 * Links and the note are Mendify's. The email field only checks the
 * address; nothing is sent.
 */

const SITE = "https://www.mendify.in";

export type FooterLink = { label: string; href: string };

export type FooterColumn = { title: string; links: readonly FooterLink[] };

export const footerData = {
  cta: {
    title: ["Ready for support", "that fits?"] as const,
    lead: "Licensed therapists, online or in our Pattoor clinic. Book a time when you feel ready.",
    primary: { label: "Find a therapist", href: `${SITE}/find-a-therapist` },
    secondary: { label: "Contact us", href: "https://wa.me/918129282604" },
  },
  brand: { name: "Mendify", logo: "/logo-wordmark.png", href: "#top" },
  newsletter: {
    label: "A note to the care team.",
    placeholder: "Your email",
    submit: "Send",
    consent: "Nothing is stored. We only check that the address looks right.",
    invalid: "Please enter a valid email address.",
    thanks: "Thanks — that address looks right.",
  },
  columns: [
    {
      title: "Care",
      links: [
        { label: "Adult therapy", href: `${SITE}/services/individual-talk-therapy` },
        { label: "Couples therapy", href: `${SITE}/services/couples-marriage-therapy` },
        { label: "Child mental health", href: `${SITE}/services/child-youth-counselling` },
        { label: "Psychiatry", href: `${SITE}/services/psychiatry-medication` },
      ],
    },
    {
      title: "Learn",
      links: [
        { label: "Conditions", href: `${SITE}/conditions` },
        { label: "Blog", href: `${SITE}/blog` },
        { label: "About", href: `${SITE}/about` },
      ],
    },
    {
      title: "Clinic",
      links: [
        { label: "Find a therapist", href: `${SITE}/find-a-therapist` },
        { label: "Pattoor", href: `${SITE}/locations` },
        { label: "Take assessment", href: `${SITE}/find-a-counsellor` },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "WhatsApp", href: "https://wa.me/918129282604" },
        { label: "support@mendify.in", href: "mailto:support@mendify.in" },
        { label: "+91 81292 82604", href: "tel:+918129282604" },
      ],
    },
    {
      title: "Legal",
      links: [{ label: "Privacy policy", href: "/privacy-policy" }],
    },
  ] as const satisfies readonly FooterColumn[],
  copyright: "© 2026 Mendify Wellness Pvt Ltd",
};
