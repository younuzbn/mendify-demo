// 📖 Docs: obsidian/frontend/booking.md → "Sign in"

/**
 * ⚠️ Demo values. The WhatsApp code is always this, any email and password
 * pass, and Google is a stand-in sheet. See `src/hooks/use-session.ts`.
 */
export const DEMO_OTP = "123456";

export const COUNTRY_CODES = [
  { code: "+91", label: "India +91", digits: 10 },
  { code: "+971", label: "UAE +971", digits: 9 },
  { code: "+966", label: "Saudi Arabia +966", digits: 9 },
  { code: "+974", label: "Qatar +974", digits: 8 },
  { code: "+44", label: "UK +44", digits: 10 },
  { code: "+1", label: "US / Canada +1", digits: 10 },
] as const;

export const authData = {
  meta: {
    title: "Sign in",
    description: "Sign in to Mendify to book and manage your therapy sessions.",
  },
  panel: {
    image: "/assets/offline-hill/hill.webp",
    eyebrow: "Mendify",
    quote: "The first step is the hardest one. We will take the rest with you.",
    /** Three facts in columns under a hairline: the lead word, then the rest. */
    facts: [
      { lead: "RCI-licensed", rest: "therapists" },
      { lead: "Online", rest: "and in clinic" },
      { lead: "Private", rest: "by design" },
    ],
  },
  title: "Welcome back",
  lead: "Sign in to book and manage your sessions.",
  tabs: { label: "Sign in with", phone: "WhatsApp", email: "Email" },
  phone: {
    country: "Country",
    number: "WhatsApp number",
    placeholder: "98765 43210",
    send: "Send code on WhatsApp",
    invalid: (digits: number) => `Enter a ${digits}-digit number.`,
  },
  otp: {
    title: "Enter your code",
    sent: (to: string) => `We sent a 6-digit code to ${to} on WhatsApp.`,
    label: "6-digit code",
    verify: "Verify and continue",
    wrong: "That code doesn't match. Check WhatsApp and try again.",
    change: "Change number",
    resend: "Resend code",
    resent: "A new code is on its way.",
  },
  email: {
    email: "Email",
    emailPlaceholder: "you@example.com",
    password: "Password",
    show: "Show",
    hide: "Hide",
    submit: "Sign in",
    invalid: "Enter a valid email address.",
    empty: "Enter your password.",
    demo: "Demo: every email and password is accepted.",
  },
  or: "or",
  google: "Continue with Google",
  googleSheet: {
    title: "Choose an account",
    lead: "to continue to Mendify",
    email: "Google account email",
    placeholder: "name@gmail.com",
    go: "Continue",
    cancel: "Cancel",
    demo: "Demo sign-in: Google is not contacted.",
  },
  profile: {
    title: "Nice to meet you",
    lead: "Tell us your name and accept our policies to finish creating your account.",
    name: "Your name",
    placeholder: "How should we call you?",
    agree: "I agree to the",
    privacy: { label: "Privacy Policy", href: "/privacy-policy" },
    terms: { label: "Terms of Service", href: "https://www.mendify.in/terms" },
    updates: "Keep me updated with helpful tips and offers",
    optional: "(optional)",
    note: "Your video link and session updates go to WhatsApp. Email is optional.",
    save: "Save & continue",
    back: "Back to sign in",
    needName: "Tell us what to call you.",
    needAgree: "Please accept the Privacy Policy and Terms of Service.",
  },
  signedIn: {
    title: (name: string) => `You're signed in, ${name}`,
    go: "Continue",
    out: "Sign out",
  },
  newHere: "New to Mendify? Signing in creates your account.",
  /** Where to go after signing in when no `?redirect=` was given. */
  after: "/find-a-therapist",
};
