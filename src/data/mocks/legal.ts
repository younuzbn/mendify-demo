/**
 * Copy for the privacy policy the cookie banner and its preferences modal link
 * to (`/privacy-policy`).
 *
 * Describes what this site actually does. Have counsel review it before launch.
 */
import type { LegalSection } from "@/views/legal/legal-document";

export const LEGAL_UPDATED = "Last updated 10 December 2026";

export const privacyPolicy: {
  title: string;
  intro: string;
  sections: readonly LegalSection[];
} = {
  title: "Privacy Policy",
  intro:
    "This policy explains what Mendify collects when you use this website, why we collect it, and the choices you have. It covers the website, not a therapy session.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "If you type an email into the note on this page, that address stays in your browser for the visit. This page does not send it to a server.",
        "Like most websites, our hosting provider records standard technical information with each request — IP address, browser and device type, and the pages requested. This is used to keep the site running and secure.",
      ],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "The site sets only the cookies needed to remember your cookie choices. Any analytics or marketing cookies are off until you accept them, and you can change your decision at any time through the cookie preferences on this site.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "We use a message you send us — by email, phone, or WhatsApp at the contacts on this site — to answer you about booking, online sessions, or where to begin. We do not sell your information.",
        "What you say in a therapy or psychiatry session is separate from this website and is handled under professional confidentiality. Session details are not shared with employers, managers, or family without your consent, except in rare situations required by law, for example a serious risk of harm.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep what you send us for as long as we need it to answer you and to meet our legal obligations, then delete it.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask us for a copy of what we hold about you, ask us to correct it, or ask us to delete it. Write to support@mendify.in or call +91 81292 82604 and we will respond.",
        "This website is not an emergency service. If you or someone else is in immediate danger, contact local emergency services on 112, or the Tele-MANAS mental health helpline on 14416.",
      ],
    },
  ],
};
