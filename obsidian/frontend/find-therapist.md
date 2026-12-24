---
tags: [frontend, page]
updated: 2026-12-19
---

# Find a therapist — `/find-a-therapist`

The therapist directory, in the home page's look. The structure follows
mendify.in/find-a-therapist (fetched 2026-12-19): role tabs, language and
experience filters, the "Not sure who to see?" nudge, how booking works and the
trust lines. The copy is our own and the design is new. Built 2026-12-19
(ADR-0044).

| Piece | File | What it does |
|-------|------|--------------|
| Route | `src/app/find-a-therapist/page.tsx` | Thin; `FindTherapistView` + `findTherapistMetadata` |
| Robot route | `src/app/robot-view/find-a-therapist/page.tsx` | `<FindTherapistView robot />`, same metadata (canonical `/find-a-therapist`) |
| View | `src/views/find-therapist/index.tsx` | `RobotProvider`, `IntroDone`, breadcrumb JSON-LD, then the sections below |
| Hero | `views/find-therapist/hero.tsx`, `hero-stack.tsx` | **No photo (owner, 2026-12-19).** The home closing wash, turned (pink top left, blue right, fading to surface at the foot so the directory follows with no seam). Left: a paper chip, the h1 “Find a **therapist**” (`text-h1`, last word purple), the lead, three figures over a hairline (`<dl>`: 48 therapists · 32 open today · ₹999 from · 60 min, all computed from the data), and “Not sure who to see?” as a purple band with Book an assessment (`Cta inverse`). Right: `HeroStack`, three real therapist cards (one counsellor, psychologist and psychiatrist with open slots) fanned like a hand, middle on top, `shadow-lift`. Desktop (lg up, the `Fan`): they rise in one after another (springs, 110 ms apart), open wider on mouse hover or keyboard focus, and the card under the pointer (or focus) comes to the front (`z-index` 30) and lifts (−18 px, a third of its tilt, ×1.04); with none chosen the middle card is on top. Motion off and the robot form, at rest. Below lg (the `Deck`, reworked 2026-12-22 at the owner's request): the **same card as desktop** (`CardFace`, shared with the fan; `compact` = `p-4`, a 3rem avatar), 15rem wide (16rem from md), in a **centre-snapped** native scroll row (`snap-x snap-mandatory`, `snap-center`, full-bleed; the side padding is set in JS from the row width so the first and last cards can centre). It **loops**: the row holds the three cards three times over (the outer two sets are `aria-hidden` copies whose links are `tabIndex={-1}`), and once it has been still for 140 ms on a copy it jumps one set back to the middle set (same picture, so the jump is invisible), so there is always a card on each side. It opens on the middle therapist; a dot centres the nearest copy of its card. The row leaves `pb-16` under the cards (the `shadow-lift` reaches ~48 px down, plus the side cards' 14 px drop; `overflow-x: auto` clips the y axis too) and the dots sit `-mt-10` into that space. A spring per card (`useSprings`, `d` = card-steps from the middle, tension 320 / friction 32) follows the scroll: the centred card is full size and in front (`z-index` from `d`); the neighbours shrink to 0.84, drop 14 px and tilt 4° away, tucked behind it by a −0.75rem margin. **No fade** on the side cards: an opacity fade failed axe contrast on their grey text. Three dots (24 px targets) track the front card and centre one when tapped. The column carries `min-w-0` so the row never widens the page; the hero's foot is `pb-8` below lg (`pb-section` on desktop), which removed the empty band under the cards. The copy is server-rendered at rest (the h1 is the LCP) |
| Directory | `views/find-therapist/directory.tsx` (`"use client"`) | Heading “Who would you like to talk to?” and a live count (`aria-live`); a filter panel (who you see: All / Psychologists / Counsellors / Psychiatrists; Language; Experience 3+/5+/10+; Available: any / today / by tomorrow; Sort: soonest / fee / experience; Clear all); then the grid of `TherapistCard`s, 1 column, 2 from 1024, twelve at a time behind “Show N more”. Empty state: a card with Book an assessment and Clear all. All filtering is in the browser. **The concern chips were removed (owner, 2026-12-19)** |
| Therapist card | `views/find-therapist/therapist-card.tsx` | **Its own design, not the home `ExpertCard` (owner, 2026-12-19).** A wide card: at the left the therapist's photo as a tall panel with the years in a paper pill (on a phone, a 14 rem band across the top); then the kind as a `Tag` (psychologists pink, counsellors blue, psychiatrists purple), the name, the qualification (2 lines max), languages as outline chips, and “Helps with” plus the first four focuses as one line (“+N more”); a foot over a hairline with the next slot and the fee at the left, Profile and Book a session (`Cta primary`, to the local booking flow — [[booking]]) at the right. No open times: grey dot, “No open times yet”, no Book. The border darkens on hover. Labels in `findTherapistData.card` |
| How it works | `views/find-therapist/how-it-works.tsx` | Three numbered steps (01–03 in purple `text-h2`), each under a `RevealRule` |
| Trust strip | home `Strip` (pink) | "RCI-licensed therapists · Online and in clinic · Private, secure booking" |
| Closing | home `ClosingGround` + `Footer` | The home's closing wash and footer |

**Photos (2026-12-19):** each therapist's own photo, downloaded from
mendify.in (`/therapists/<slug>/photo`) into `public/assets/therapists/<slug>.webp`:
480 × 600, WebP q80. **Centred on the face (2026-12-19, owner):** OpenCV's
frontal-face detector finds the face in each original (48 of 48), and the 4:5
crop is centred on it horizontally, the face about a third down. The crop is
at most 5.6 face heights tall, and narrower where the face is near the photo's
edge, so every face sits on the centre line. Sharp's attention crop was
replaced because it often favoured the background (plants, lamps).
48 files, 1.1 MB in all, from 35 MB of originals. The card shows it as a full
photo panel (`object-[50%_22%]`, a 3% zoom on hover); the hero stack shows it
as a round avatar. The home Experts cards (2026-12-22) take their facts from this directory (`findTherapist`) but use their own white-background cutouts from `public/assets/therapist-in-home/` (see [[home-blocks]]).
A new or changed photo on mendify.in needs downloading again.

**Data:** `src/data/mocks/therapists.ts` has all 48 therapists from the reference
page, in its order (soonest slot first). `Therapist` extends `Expert` with
`kind`, `years`, `feeValue`, `languages` and `day` (0 today, 1 tomorrow,
2 later, 3 no open times). Copy is in `src/data/mocks/find-therapist.ts`.

> [!warning] Placeholders
> - `next` is the slot the reference page showed on 2026-12-19, not live
>   availability. Wire it to the booking API before launch.
> - The reference page also filters by mode (online / in clinic), therapy type
>   and service. The fetched cards don't say which therapist offers what, so
>   those filters are left out until the data exists.

**Phone (390):** the filter panel is a 2-column grid, the role tabs are 2 × 2,
the selects sit two to a row (tighter padding), and Clear all goes under them.
The page has no sideways overflow.

**Header on this page:** `IntroDone` marks the intro done on mount (there is
no preloader), so the header shows. A zero-height `<span id="top">` before
`<main>` is the header's marker: with nothing dark under it, the bar is paper
from the top (a page without `#top` would get a clear bar with white ink). The logo links to `/` (it is
`#top` only on the home page), and "Find a Therapist" is underlined with
`aria-current="page"`.

**Links in:** header nav, the home hero's Find a Therapist button, the
dashboard tile, Experts' "See all therapists", and the footer (CTA and
column). Registered in `ROUTES` (sitemap, `/llms.txt`, breadcrumb).

**Checked 2026-12-19 (production build):** both routes static. The robot form
serves all 48 cards at rest. `check-motion` PASS (after the redesign too). axe: 0 at rest
(transient contrast samples only while the stack fades in). `qa:seo`: 0 FAIL / 0 WARN. Not
yet opened on a real phone.

## Card designs (review)

> [!warning] Temporary (2026-12-24): remove once the owner picks a design.

The owner asked for twelve card designs side by side, to choose one. They live in
`views/find-therapist/cards/`: `shared.tsx` (the building blocks) and `designs.tsx`
(`CARD_DESIGNS`). The directory shows design `i % 12` for card `i`, with no number on
the cards; the **Card design (review)** select (copy in `findTherapistData.review`)
names them and shows one design on every card.

**Order** (grouped so a row of three holds designs of a like height): 01 Classic,
02 Glass, 03 Print (big photos) · 04 Ink, 05 Portrait, 06 Side panel (stretch to fill)
· 07 Ticket, 08 Colour band, 09 Ruled, 10 Big number, 11 Topics, 12 Slot band (compact).

**What every card carries (owner, 2026-12-24, after mendify.in/find-a-therapist):**
name · domain · experience ("5 yrs exp.") · qualification and languages · a **sliding
list of what they help with** · voice intro · **View profile** · price per session with
length ("₹1,200 · 60 min") · next open slot · **Book a session**. These are the points
the live mendify.in card shows, plus the voice intro and slot the owner asked for.

**Blocks** (`cards/shared.tsx`, client): `Identity` (three lines: name link · tomato
"Domain · N yrs exp." · muted qualification · languages; each truncates) → `Services` →
`Footer` (row 1: `Voice` + `ViewProfile`, equal halves; row 2 under a hairline: `Price`
left, `Book` right). `Footer stack` stacks both rows for narrow columns (Side panel).
Phone template for every design: a 96 px photo beside `Identity` + `Services`, then the
`Footer`, so phone cards are 225–239 px at 375 × 812 and three show between the header
and the tab bar.

**Motion** (`cards/motion.tsx`, all springs):
- `Services`: a marquee. Two copies of the list on a `w-max` track, a looping linear
  `x` spring (≈2.6 s per item), `loop: !motionOff`, paused off screen
  (IntersectionObserver) and while hovered or held. Edges fade with `mask-x-from-85%`.
  The second copy is `aria-hidden`; under reduced motion it hides and the row scrolls
  by hand.
- `Voice`: play button + 28 vertical bars + a countdown from 0:30. While playing the
  bars bounce (a looping `scaleY` wave, `loop: playing && !motionOff`) and fill from the
  left as a 30 s progress spring runs; pausing keeps the place, the end resets. One
  player at a time (a module-level stop). There is no audio file yet, on mendify.in
  either, so it is a demo like the home's `VoiceLine`.
- Press: every button and link dips to 0.95 on pointer-down and springs back
  (`usePress`, tension 520 / friction 24). Hover stays a CSS transition (lift, border,
  arrow nudge) on `duration-[var(--duration-fast)] ease-entrance`.

> [!bug] Hydration: no animated colours, no float percents
> The first voice build animated each bar's `backgroundColor` from `var(--muted)`.
> react-spring resolves the variable to `rgba(…)` on the client while the server wrote
> `var(--muted)`, so React flagged a mismatch on every bar. Bars now switch a class
> (`bg-tomato` / `bg-muted`) from a `played` count kept in state. Heights are rounded
> (`0.56 * 100` printed `56.00000000000001%` on the client).

**Grid:** 1 column, 2 from lg (769 px), 3 from xl (1025 px). Rows stretch and the
`Footer` sits on `mt-auto`, so voice rows and Book buttons line up across a row. At
1440 × 900 the rows measure 612 / 607 / 331 / 406 px.

**Checked (2026-12-24):** desktop 1440 × 900 and phone 375 × 812 in the dev browser
(marquee moving, bars moving and filling, countdown, one player at a time); no console
errors on a fresh load; `check-motion` against `next start` PASS for reduced motion,
Googlebot and GPTBot (0 ms long tasks). Not yet opened on a real phone.

**After the choice:** move the winner into `therapist-card.tsx` (or point the grid at
it), delete `CARD_DESIGNS`, the picker and `findTherapistData.review`, keep
`shared.tsx`, and update the "Therapist card" row above.

## Related

[[home-blocks]] · [[robot-form]] · [[routing]] · [[seo-metadata]] · [[components/common|common]]
