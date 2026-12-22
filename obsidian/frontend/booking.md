---
tags: [frontend, page]
updated: 2026-12-19
---

# Sign in and booking — `/login`, `/therapists/[slug]/book`

A demo of mendify.in's booking flow in the home page's look (owner,
2026-12-19, from screenshots of the live flow). Both pages are **not
indexed** (`noIndex`) and have no robot pair: they sit behind sign-in, and a
crawler has nothing to read there. Decision: [[decisions-log]] ADR-0045.

> [!warning] Demo, not authentication
> Nothing is checked by a server. The WhatsApp code is always **123456**
> (`DEMO_OTP`, `src/data/mocks/auth.ts`); every email and password is accepted;
> "Continue with Google" opens a stand-in sheet and never contacts Google. The
> "account" lives in this browser's localStorage (`mendify-demo-session`).
> Open times are made up, the hold is a timer in the tab, and checkout takes no
> money. Before launch: real auth (`supabase-auth` skill), the booking API's
> slots and holds, and the real Razorpay / Stripe checkout on the server.

## Demo session — `src/hooks/use-session.ts`

| Export | What it does |
|---|---|
| `useSession` | zustand store, persisted to localStorage: `user` (name, method, contact, phone or email, updates opt-in), `known` (names by contact, so a returning visitor skips the name step), `signIn`, `signOut`. `skipHydration`, so server HTML and first render agree |
| `useSessionReady()` | rehydrates after mount; `true` once `user` is known |
| `safeRedirect(raw, fallback)` | `?redirect=` only when it is a same-site path (no `//host`, no scheme) |

## Sign in — `views/auth/`

- **Layout:** the hill photo at dusk on the left with the line "The first step
  is the hardest one…" and, under a hairline, three facts in ruled columns
  (bold lead word over a softer rest: RCI-licensed / therapists, Online / and
  in clinic, Private / by design — `authData.panel.facts`); the form on paper
  on the right. On a phone the hill is a short band above the form and now
  carries the line too (`text-title-m`). **2026-12-22 (owner: the blurred
  pills "look very AI"):** the glass pills were replaced by these columns.
- **WhatsApp:** country code (India, UAE, Saudi, Qatar, UK, US/Canada, each with
  its digit count) and number → "Send code on WhatsApp" → six boxes drawn over
  one real input (`autocomplete="one-time-code"`, paste works). A wrong code
  shakes the boxes (a spring), clears them and keeps the cursor there. Change
  number, Resend code. The code is **not shown on the page** (owner,
  2026-12-19) — tell testers it is 123456.
- **Email:** email and password (Show/Hide). Errors under each field.
- **Google:** a native `<dialog>` "Choose an account"; the name is guessed from
  the address (`priya.nair92@…` → "Priya Nair").
- **Name step** (first visit per contact): name, Privacy Policy and Terms of
  Service (both required), tips and offers (optional) → Save & continue.
- **Tabs:** WhatsApp / Email, a paper pill that springs under the chosen one.
- Already signed in: "You're signed in, {name}" with Continue / Sign out.
- After sign-in: `?redirect=` or `/find-a-therapist`.

## Booking — `views/booking/`

`/therapists/[slug]/book`, one static page per therapist
(`generateStaticParams`, `dynamicParams = false`; unknown slug → 404).
Signed out → `/login?redirect=…`; signing out mid-booking does the same.

The site header is not shown here. The booking bar holds **All therapists**,
the step title (`Choose a time` / `Confirm and pay`), and the step labels
(**1 Time**, **2 Details & pay**). The bar and the columns share the same
column as the rest of the site: `px-page` around `max-w-7xl`. The content
wrapper under `main` is `w-full` — without that, `main > div` gets
`margin-inline: auto` from the 1920 ceiling rule and the flex column shrinks
the block to its content, which opened large side gaps. On desktop the
columns sit in the leftover height under the bar, and that leftover is split
equally above and below (`lg:my-auto`). A phone keeps `py-4` and scrolls.
Two columns below: a
**ticket** on the left (on top on a phone) and the step card.
The ticket is the review — there is no review step: photo, name and role,
Session, When and Sessions as they are chosen, a perforation, the Total. While
a time is held it shows "Held for m:ss"; after paying, "Booked".

**Two steps** (owner, 2026-12-19 — was five: Session, Date, Details, Review, Pay):

| Step | What it holds |
|---|---|
| 1 · Choose a time | Session (Individual · 60 min; Couples · 90 min at 1.5× only for therapists who list couples therapy) and Where (Online / In clinic) as two segmented pills side by side; month calendar (today to 60 days ahead; days with no open time disabled) beside a panel with the time zone (IST, Dubai, Riyadh, Singapore, London, New York) and the open times. "Hold this time" starts a 5-minute hold; when it runs out the time is released and the visitor is sent back here with a notice |
| 2 · Confirm and pay | Left: your details (name; country + WhatsApp, prefilled from sign-in; email, year of birth, gender — all optional; both policies, ticked since sign-up accepted them). Right: sessions (single, 4 at 5% off for 180 days, 8 at 10% off for 365 days), promo code `WELCOME10` (10% off; not shown on the page — tell testers), pay with (India → Razorpay / abroad → Stripe). Footer: Back, then "Pay ₹X securely" → validation → 1.4 s → booked. The footer shows a field error when pay fails; it does not show a demo-checkout line. |

The booking reference (`MEN-YYYYMMDD-` + 10 hex) is made at payment and shown
on the booked screen. The step pills sit in the booking bar; a rail between them
springs full when step 2 opens; step 1 stays clickable. Each step rises in (a
spring). Copy and demo rules: `src/data/mocks/booking.ts`; slots, dates and
prices: `views/booking/slots.ts`.

## One screen on desktop (owner, 2026-12-19)

On desktop (`lg`, ≥ 769 px) the page is exactly one screen: `main` is
`h-dvh` flex, the flow fills what the booking bar leaves, and the ticket and
step sit in the middle of that space so the gap under the bar matches the
gap at the foot. The step card is a
column (body · footer with the button) and only its body may scroll inside if
a screen is very short. Sizes follow the screen: the root font already scales
with width (ADR-0036); the calendar days (`min(3rem, 5.2dvh)`) and the ticket
photo (`min(12rem, 22dvh)`) also follow its height, so short laptops shrink
them first. The ticket column is 15 rem at `lg`, 17 rem at `xl`.

**Compact fields** (owner, 2026-12-19 — the policies were cropped and the card
scrolled): every field on step 2 (and the time zone) has its name inside the
box (`<Field inside>`, [[common]] → Form fields); an error replaces that name in
the box, so errors add no height. The two policy boxes share a row; when one
is not ticked its text turns red and the footer says why. Errors are short
("Enter all 10 digits.", "From 1925 on").

**Open, ruled layout** (owner, 2026-12-19 — "remove the boxy cards, more
premium, line separation"): no card boxes. The ticket column and the step
column are split by one vertical hairline; the ticket is the photo (rounded)
then rows divided by hairlines and a dark rule above the total (the punched
perforation went with the box). The step header is ruled off; Session, Where
and Pay with are underline tabs; calendar days are plain numbers with a purple
circle when chosen (a ring for today); the time-zone/times column is split off
by a hairline; open times (`OpenTimes` in `flow.tsx`) sit in ruled rows
(a hairline between rows), two across by default (`useSlotCols`), with a `|`
between the times on a row, and the chosen time is purple text; session
packs are three columns divided by hairlines with a purple top rule on the
chosen one; fields are underlined (no box) and focus turns that underline
tomato, with no blue focus box; the promo Apply is a text link.
The button bar follows the content rather than sitting at the screen's foot.

**Short screens** (`short:` — desktop under 700 px tall): smaller title and
card padding, calendar days `min(3rem, 4.4dvh)`, open times three across
(`useSlotCols`, same `short:` query), the session prices and the payment
notes hidden (the ticket shows the total).
Step 2's columns are 1 : 1.1 at `lg` so the session packs read at 1024 wide.

Measured in the production build — page scroll and the card's inner scroll on
step 1, step 2, and step 2 with **every** error showing: **none** at 1024×600,
1280×600, 1366×657, 1440×760 and 1920×969 (and earlier at 1024×768, 1280×720,
1366×768, 1440×900, 1920×1080). A phone scrolls as usual (no sideways scroll
at 375). Re-run the measurement after adding a field.

> [!warning] `sm:` does nothing in this project
> `--breakpoint-sm: initial` — the smallest breakpoint is `md` (561 px), then
> `lg` (769), `xl` (1025). These pages first used `sm:` and stayed one column
> on desktop. Use `md:` / `lg:`.

## Links in

Every Book a session on the find page and the home Experts cards, and the
header's Sign in, now point here (were mendify.in). The header shows the
signed-in visitor's initial and first name ("Hello, Younus") with a Sign out
menu — [[shell]].

## Checked (2026-12-19, production build)

Phone sign-in (wrong code, 123456), name step, redirect back; email errors and
sign-in; Google; returning visitor skips the name; every step to "You're
booked"; promo and pack totals; sign-out mid-booking. After the two-step
redesign: hold → confirm → 4 sessions + WELCOME10 → "Pay ₹6,156 securely" →
booked. Desktop and phone (no
sideways scroll). `check-motion` and axe pass on both pages (axe checked the
signed-out state only). Not tried on a real phone.

## Related

[[find-therapist]] · [[shell]] · [[hooks]] · [[design-system]]
