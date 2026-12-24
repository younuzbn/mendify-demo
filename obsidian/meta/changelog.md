---
tags: [meta, changelog]
updated: 2026-12-24
---

# Changelog

Chronological log of notable changes to **this project**. Newest first.
Human-curated — not a mirror of `git log`.

Log a change here when it would surprise someone returning in six months: a new
dependency, a new route or section, a convention bent, a bug whose cause is worth
remembering. Routine commits do not need an entry.

For *why* the conventions are what they are, see [[decisions-log]].

---

## 2026-12-24
**Find a therapist cards rebuilt on mendify.in's card.** All 12 designs now carry the live card's points (qualification and languages, a sliding "helps with" marquee) plus a voice intro whose bars bounce and fill while it plays, and every button dips on press. Bar colours are classes, not animated values, which fixed a hydration mismatch. `check-motion` PASS. [[find-therapist]]

**Find a therapist cards: alignment and finish pass.** All 12 designs are rebuilt from one set of blocks (name + domain · experience, a ruled next-slot / per-session table, the voice intro, two equal 40 px buttons) with one padding and gap. Rows stretch and the lower block is pinned to the foot, so tables and buttons line up across each row. Coloured tags, mono caps labels and the Polaroid tilt are gone, and the designs are reordered so cards of a like height share a row (Glass stays 02). [[find-therapist]]

**Find a therapist card 02 redesigned as “Glass”.** The dark wash over the photo is gone: the photo stays clear and the facts and buttons sit on frosted paper glass in dark text (side panel and bottom bar on phones, one panel at the foot on wider screens). [[find-therapist]]

**Find a therapist cards: same facts on every design, no number labels.** All 12 candidate designs now show name, domain, experience, the voice intro, View profile, the fee per session, the next slot and Book a session. The design number labels are gone (the review select still names them). On phones the voice intro is a round play button beside the two buttons, keeping each card 143–216 px so three show at once. [[find-therapist]]

**Find a therapist: 12 candidate card designs (review).** The directory grid is now 1 / 2 / 3 columns (md 561, xl 1025), each card keeps its natural height, and the first twelve cards each show a different design (01 Classic … 12 Slot band, in `views/find-therapist/cards/`) with a numbered label. A “Card design (review)” select above the grid shows any one design on every card. Every design is a short row on a phone (115–189 px at 375 px), so three or more show at once. The old `therapist-card.tsx` is unused until a design is chosen; then delete the picker, the labels and the losing designs. Home page untouched. [[find-therapist]]

## 2026-12-22
**Sign in: facts restyled.** The three blurred pill tags over the photo are now ruled columns under a hairline (bold lead word, softer rest), with the reassuring line shown on phones too. [[booking]]

**Home experts on phones:** the years label reads “years” in full, not “yrs”. [[home-blocks]]

**Home experts: photo and years in one capsule.** Each card's photo (left) and years of practice (right) now sit together in one white pill. [[home-blocks]]

**Home experts: real photos on white.** The eight home cards are now mendify.in's home-page therapists (Aleeda, Amala Mary, Anu Alex, Dr. Anjana Santhosh, George Edwin, Krishnapriya, Nivedita, Suneera) with their own photos, background removed and set on white. [[home-blocks]]

**Home experts on phones.** The “Real people, genuine care” cards are two-up and compact on phones, so four fit on one screen; tablet and desktop unchanged. [[home-blocks]]

**Therapist photos for the home.** The 19 therapist photos on mendify.in's home page were downloaded as-is into `therapist-in-home/` (project root, not served; 6.6 MB; Sunitha has no photo there). Not yet wired into the cards.

**Phones: liquid-glass tab bar.** The bottom bar is now a floating glass capsule (blurred, saturated, with a bright rim and sheen); the highlight stretches like a drop between tabs and moves on tap; icons lift and squeeze. [[shell]] · ADR-0046

**Phones: bottom tab bar.** Phones and tablets now have an app-style tab bar at the bottom of every page: Home, Therapists, Assessment, Blog and Sign in (Account once signed in), with a sliding highlight on the current tab. Page content and the cookie banner stay clear of it; it hides while the menu is open. [[shell]] · ADR-0046

**Home hero: copy centred in the sky.** The kicker, headline, lead and buttons now sit centred between the header and the top of the hill on every screen. On desktop the buttons no longer sit on the grass; on phones the copy no longer hugs the header with an empty band of sky under it. [[home-blocks]]

**Find a therapist: phone cards loop.** The swipe row now always has a card on both sides (it wraps round from the last therapist to the first and back), and the card shadows are no longer cut off above the dots. [[find-therapist]]

**Find a therapist: phone cards like desktop.** Below desktop the hero cards are now the desktop card, smaller, in a centre-snapped swipe row: the middle card is biggest and in front, the neighbours shrink, drop and tilt behind it, following the finger on a spring. Opens on the middle card; dots track it. [[find-therapist]]

**Find a therapist: hero cards.** Desktop: hovering (or tabbing to) a card in the fanned stack brings it to the front and lifts it. Phones and tablets: the three cards are now swipeable profile cards (scroll snap, the next one peeking, dots), and the empty band under them is gone (no fixed-height box; `pb-8` below lg). [[find-therapist]]

**Hero: new hill photo.** `public/assets/offline-hill/hill.webp` is now the owner's retouched "Golden-Hour Grassy Hillscape" (same 1536 × 1024 framing, a smooth clean crest where the TV and the mimosa were). The wind mask still lines up (sky ends just above the crest, grass starts just below), so it is unchanged. The sign-in page's photo panel uses the same file. [[home-blocks]]

**Hero: mimosa pudica removed.** The owner asked to remove the swaying mimosa clump on the crest. Gone: `public/assets/offline-hill/mimosa.webp`, the shader's sprite branch and `uFlo*` uniforms, `mimosaCut()` in `frame.ts`, `hillBridge.mimosaCut`, the still's `<img>` and its clip-path observer, and `media.mimosa` in the mock. The drifting dandelion seeds, grass wind, gusts, stars and sky change are unchanged. (A first pass that removed the seeds by mistake was reverted before this.) [[home-blocks]]

## 2026-12-19
**Booking: demo checkout line removed.** The pay footer no longer says “Demo checkout: no money is taken.” Field errors still appear there. [[booking]]

**Booking: no blue box on the detail fields.** Clicking an underlined field drew the blue keyboard focus ring around it. Focus now only turns the underline tomato. [[booking]] · [[common]]

**Booking: leftover height split equally.** On desktop the ticket and step no longer sit against the bar with empty space underneath. The leftover height under the bar is shared equally above and below. [[booking]]

**Booking: content column restored.** Moving the chrome into the booking bar had left the ticket and step card narrower, with unequal top and bottom gaps. The content is `max-w-7xl` again, the bar lines up with it, and the space under the bar matches the space at the foot. [[booking]]

**Booking: own header.** The site nav is gone on the booking page. The bar holds All therapists, the step title, and the Time / Details & pay labels. [[booking]] · [[shell]]

**Booking: open times in ruled rows.** The time list is rows of times separated by `|`, with a hairline between rows; the chosen time turns purple. Two across by default, three on a short laptop. [[booking]]

**Booking: open, ruled layout.** The boxed cards are gone — the page is divided by hairlines: underline fields and tabs, a ruled ticket, packs split by rules, calendar days as circles. Still one screen from 1024×600 to 1440×900, with every error showing. [[booking]]

**Booking: labels inside the fields; fits short laptops.** Field names sit inside the boxes and errors take their place, so nothing is cropped and the card never scrolls — measured down to 1024×600, with every error showing. New `short:` variant (desktop under 700 px tall). [[booking]]

**Booking: two steps, one screen.** Five steps became two — Choose a time; Confirm and pay — and the live ticket replaces the review step. On desktop the page is one screen, with the calendar and photo heights following the screen; no scrolling measured at 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080. [[booking]]

**Booking: one screen per step; no visible demo codes.** Each booking step now fits a 1366×768 laptop screen without scrolling (smaller stepper and fields, details four across, review in columns). The WhatsApp code (123456) and the promo code (WELCOME10) still work but are no longer printed on the page. Fixed: the new pages used `sm:`, which this project switches off.

**Sign-in and booking (demo).** `/login` (WhatsApp code 123456, any email and password, a stand-in Google sheet, name step) and `/therapists/[slug]/book` (Session → Date → Details → Review → Pay → booked, beside a live ticket with a 5-minute hold). Book links and the header Sign in now point here; the header shows "Hello, name" with Sign out. New: `use-session.ts`, `components/ui/form.tsx`, `alert`/`ok` colour tokens. ADR-0045.

**Therapist photos centred on the face.** All 48 re-cropped from the originals with face detection, so each person sits in the horizontal centre of their card (the automatic crop before had often favoured the background). 1.1 MB in all.

**Find a therapist: real photos.** All 48 therapist photos downloaded from mendify.in into `public/assets/therapists/` (480 × 600 WebP, 1.2 MB in all) and shown on the directory cards (a full photo panel) and the hero stack (round avatars). The home Experts cards keep the placeholder.

**Find a therapist: own cards, no concern chips (owner).** The concern filter row is gone (the other filters stay). The directory now uses its own `TherapistCard`: wide, with a portrait panel, a colour tag per kind, qualification, languages, focuses as one line, and the slot, fee and Book a session at the foot. Two columns from 1024. The home Experts cards are unchanged; `ExpertCard` lost the `lead` prop it had only for the chips.

**Find a therapist hero redesigned (owner: no background image).** The home wash on paper; “Find a **therapist**” with the last word purple; three figures over a hairline; “Not sure who to see?” as a purple band; and at the right a fanned hand of three real therapist cards that rise in and open on hover or focus (springs). The header is paper from the top here (a `#top` marker). New token `--shadow-lift` (`--raw-shadow-lift` → `--card-lift`).

**New page: Find a therapist (`/find-a-therapist`).** A directory in the home page's style, based on mendify.in's page: the hill at dusk as the hero (h1, three facts in glass chips, "Not sure who to see?"), concern chips, a filter panel (who you see, language, experience, availability, sort), a live count, the home expert cards twelve at a time, how it works in three steps, the trust strip, and the home footer. 48 therapists in `data/mocks/therapists.ts`. Has its own robot route (`/robot-view/find-a-therapist`, proxy `ANIMATED`) and a `ROUTES` entry. The header nav, the home hero button, the dashboard tile, Experts' See all and the footer now link to it. The header logo goes to `/` on pages other than home. New `IntroDone` (common). `ExpertCard` gained `next: null` (no open times) and `lead`. See [[find-therapist]], ADR-0044.

**Experts: next slot on each card.** Each therapist card shows “Next: today 8:00 am” under the role and fee (`next` on `Expert`, label `card.next`). It is a fixed demo value for now, not live availability.

**No television on the hill.** The owner didn't like the TV in the hero. It is painted out of `public/assets/offline-hill/hill.webp`: the sky is filled row by row from either side, and the grass with crest-matched grass from beside it. The new file is 131 KB (was 178). The WebGL plate no longer draws the tube: the sunset video, poster, screen uniforms and collapse springs are gone from `scene.ts` / `shaders.ts`. `screen-mark.tsx` (the Mendify mark on the glass) is deleted. Also gone: `tv-vivid-sunset.mp4`, `tv-poster.webp`, `offline-hill/mark.png`, and the `hill-tube` / `hill-spill` / `hill-mark` tokens. The night-to-golden sky, wind, gusts and seeds are unchanged. The old photo is in git history and on `version-bee`.

**Mimosa colour toned down.** The pink heads are 25% less saturated and 3% less bright, a dustier, natural lilac-pink. Only pixels well above green in red are graded, so leaves and stems are untouched. `mimosa.webp` 141 KB.

**More mimosa, airier heads.** Five more flowers, two left and three right of the clump, rooted along the measured crest (it slopes from y≈640 on the left to ≈667 on the right). Each head has 20% fewer filaments. The sprite is now 544 × 160 photo px (2176 × 640, 142 KB). Where the copy column would touch the left-hand flowers (1024 × 768, squarer screens), they are hidden whole; the trim is measured from the text lines, not fixed to a breakpoint.

**Mimosa sharper, and swaying.** The owner found the flowers low quality, since they were baked into the 1536 px photo and stretched on retina screens. They are now a separate 4× sprite (`mimosa.webp`, 84 KB), rendered at 8× and averaged down. The WebGL plate draws it over the photo and sways it from the root in a small wind; the still shows it unmoving. `hill.webp` is back to the flower-free 131 KB, and the wind mask no longer holds the flowers still. ADR-0043.

**Mimosa pudica on the crest.** Where the TV was, the fill looked smudged. One cause was the TV's black box still left in `wind-mask.png`, which kept that rectangle frozen while the sky and grass moved around it. The mask is rebuilt from its surroundings, and a low clump of mimosa pudica (the brand flower) is painted into `hill.webp`: seven fluffy lilac-pink heads, stems and leaves, drawn procedurally at 4× and graded to the golden light. The photo is now 146 KB. The flowers hold still in the wind mask, with a soft margin.

**Background music.** A looping piano track (`public/assets/audio/the-mountain-piano.mp3`, 2.3 MB, loaded only once it starts) plays across the site. Browsers block audio until a gesture, so it starts on the visitor's answer to the cookie banner (Accept all, Reject all, or Save/Accept/Reject in the preferences modal); a returning visitor, who sees no banner, starts it with their first tap or key press. The header has a music toggle (`shell/sound-toggle.tsx`) before Sign in / Menu: a speaker, crossed out when muted, and four sound bars that bounce on springs while it plays. Muting is kept between visits (`useSound`, `src/hooks/use-sound.ts`); a background tab pauses it. See [[shell]] → Background music.

## 2026-12-14

**FAQ and footer restyled, questions open on a spring.** The purple care card and the frosted question and footer panels are gone, replaced by hairline-ruled blocks like the clinic section. Questions are a new `faq/accordion.tsx`: each answer's height and opacity animate on a spring (one open at a time, instant with reduced motion, all open for robots). The footer's Send button is purple.

**Clinic map credit line removed** on the owner's request; Google's own (faded) logo and credits stay inside the map.

**Clinic map drifts with the cursor.** A spring moves the map and pin up to 28 px as the mouse moves over the map area (off for reduced motion, touch and robots). The left fade is wider; the pin moved to 74 %.

**Clinic lists on the map.** Specialties and We treat now sit on the map's long faded left side (under the map on phones); the pin moved right to 70 %.

**Clinic info as one ruled block.** The two cards are gone: name, description and buttons on the left; address, hours and phone as label/value rows and the specialties lists on the right, separated by hairlines. The map's top and bottom fade is wider.

**Clinic section: no photo, boxless map.** The hallway photo is removed; the visit card and the specialties card share the row. The map loses its card and its box: it fades into the page on every side, with Get directions / Open in Google Maps and a “Map data © Google” line under it.

**Clinic map redesigned.** A quiet greyscale Google map (Embed API `view` mode, no place card) with our own purple pin and a frosted “Find us” card with Get directions / Open in Google Maps; card under a short map on phones. The Maps JavaScript API was tried for full styling but needs billing on the Google Cloud project.

**Rounded helix cards.** The rotating client cards in “Hear what our clients say” now have rounded corners that scale with the card (was a 4 px hint), and the photo captions are rounded too. Canvas-texture change only; the WebGL scene is untouched.

**Topics light, with plain cards; Experts header trimmed; button outlines fixed.** Topics is back on the light ground and three of its nine cards are plain colour (no photo), as in the Reverie reference — `topicsData` cards take `photo` or `tone`. Experts loses its eyebrow and privacy line. `Cta`: the secondary and glass outlines were hidden by a base `border-transparent`; it now lives on primary and inverse only.

**Topics redesigned as a dark photo bento** (Reverie reference): nine photo cards with a kind label, arrow, name and one line, on a dark section. New asset `public/assets/topics/trauma-light.jpg` (from Reverie); the other eight photos reuse the clinic-room set. Data reshaped (`topicsData.cards`, with `kind`, `note`, `shape`, `photo`).

**Dashboard tightened.** Tiles are compact rows instead of tall boxes, the welcome is centred against them, the block lines up with Experts, and the doubled padding between the two is gone.

**One heading size and one button family across the home page.** New `components/ui/cta.tsx` (`Cta`, five variants) and `section-header.tsx` (`SECTION_EYEBROW` / `SECTION_TITLE` / `SECTION_LEAD`). Every section `h2` (Dashboard, Experts, Stories, Topics, Latest, Puzzle, Bento, Clinic, Start, FAQ, Footer call to action) is now `text-h3` semibold — was a mix of `text-h2` 60 px, `title-l` 28 px, medium/normal/semibold weights; every section button is a 56 px `Cta` — was ArrowLink, a spring pill, blue and purple pills of three sizes. The footer's primary button is purple now, not blue.

**Clinic address corrected (owner).** The clinic is at Moolavilakam junction, near saraswathy enterprises, Ayyankali Nagar, Pattoor, Thiruvananthapuram 695035 — copied from the Google Business Profile, with its pin (8.501936, 76.9390149) as `siteConfig.organization.geo`. The old Annas Arcade / Spencer Junction / Palayam address is gone, and every “Palayam” in the copy (footer, strip, bento, puzzle, shell, clinic card) now reads “Pattoor”.

**Clinic map uses the Maps Embed API.** New public env `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` (set in `.env.local`, copied from the LUMA Android app). With it the clinic map is the real Google map with the place card, as a lazy iframe; without it, the old click-to-load drawing. `.gitignore` now covers `.env*.local`. Checked in the browser: the key is accepted; our own Open in Maps pill is hidden over the keyed map (Google's place card has one). Google's pin is the Moolavilakam junction listing, not the `siteConfig` address — to confirm.

**Clinic section redesign.** “Visit us” is now a tile layout: the Palayam hallway photo, a visit card with icons and two pills, the specialties and conditions as checkmark lists, and the map as a wide strip.

**Start blends into its neighbours.** Start moved into `ClosingGround` with the FAQ and footer (ADR-0040). Its top starts on `surface` like Archive, and the roses are masked away at both edges, so the wash shows through into the FAQ with no seam.

**Start on frosted roses.** The Start section is redesigned on the owner's frosted orange roses background (a still plus a lazy 4K loop) with centred, quieter type, a purple and a frosted pill, and the three steps as frosted glass cards. New assets `public/assets/start/roses.jpg` and `roses.mp4`; new `start/rose-loop.tsx`. The old `leaves.webp` is deleted.

**Care quote card removed.** The “Care / Clients” heading and the quote card with its four facts are gone from Stories; the section opens on the film, whose title is now its `h2`. `storiesData` lost `label`, `title`, `quote`, `byline` and `stats`.

**FAQ on the footer's wash.** The footer's pink/blue background moved to `ClosingGround`, which holds the FAQ and the footer, so one wash runs from the questions to the end of the page. The FAQ cards are frosted like the footer panel. The FAQ is now outside `<main>` (ADR-0039).

**FAQ type, quieter.** The FAQ heading dropped from `text-h2` to `text-title-l` semibold, questions to `text-body-m` semibold, answers to `text-body-s`; the mono eyebrows and question numbers are gone, the cards lost their borders, and the open mark is a small disc.

**FAQ moved above the footer and redesigned.** The six questions and the care-team note left the Stories block for a new `faq/` section after Start: sticky heading and a purple care-team card on the left, numbered question cards on the right. The four figures stay under the film (`stories/figures.tsx`); `stories/starting.tsx` is gone.

**Stories redesign.** The Care block is now a calm quote card with four facts (rating, licensed care, the Palayam clinic, online) and a film block: title, lead and four numbered rows with notes beside the short in a rounded frame on a pink backing. `storiesData.stats` is now a list of facts; the links gained `note`; new `filmLabel`.

**Expert card: smaller years.** The years moved from a Display number to a small paper tag (`text-title-m`) at the top right; the portrait moved to the left and grew to 80 px.

**Expert card chosen.** All eight therapists now use the “Stat” card (`experts/expert-card.tsx`) with a voice-intro row: a play button and an animated sound wave (`experts/voice-line.tsx`, no audio file yet). The eight trial designs and the old card's `card-actions.tsx` / `focus-strip.tsx` are removed.

**Experts header and four card designs on trial.** The experts heading now sits left with the lead and a purple See all therapists pill on the right, over a hairline. All eight cards now show a different design (Arch, Ticket, Spotlight, Index, Polaroid, Badge, Voice, Stat — `experts/variant-cards.tsx`), each at its natural height, until the owner picks one. The old shared purple card is removed.

**Dashboard redesign.** The band under the hill is now a two-column block: the welcome on the left, four door tiles on the right, each with an icon, an arrow and one line of description. Find a therapist is the featured purple tile. New token `--card-radius`; tile copy (`note`, `icon`, `featured`) lives in `data/mocks/hero.ts`.

**Header logo panel.** The header logo now sits on a white panel on the left only, with its bottom-right corner rounded and its top-right edge flaring out to the right in a concave curve (tokens `--header-logo-surface`, `--header-logo-radius`), so the purple wordmark reads over the night sky.

**The hill always reaches the day.** It sometimes stayed in night after the load for two reasons. The preloader had no time limit: its bar only moves on animation frames, which a background tab pauses, and it also waited on the window `load` event. And the still's night veil only lifted under reduced motion, so a page without the WebGL plate stayed dark. The intro now always ends (0.9 s after everything has loaded, 6 s at most), and `--hill-dawn` rises to 1 at the end of the count with motion on too.

**Home type is Inter.** Schibsted Grotesk is replaced by Inter (400/500/600), the neutral grotesque that stands in for San Francisco, on the home page including the header. Red Hat Mono stays for labels.

**Dashboard.** “Mendify · Your wellness dashboard”, “Welcome to Mendify”, and the four doors (Find a therapist, My sessions, Get mobile app, Self help resources) sit in a short band under the hill, not on it. The hero is the kicker, the headline, the lead, and Find a Therapist / Take Assessment, left of the television.

## 2026-12-13

**Start.** Just above the footer: “Start with one conversation.”, Find a therapist, Get the app, and Book an assessment, then the three steps from choosing a therapist to meeting them. The leaves illustration (`public/assets/start/leaves.webp`) is the background under the heading.

**Clinic card.** Visit us is one Palayam card: “Safe spaces for in-person healing”, Accepting Appointments, the clinic description, specialties, and what it treats. Address, Mon–Sat 9 AM–5 PM and the phone come from the site config. View Clinic Details opens the locations page. Call the clinic dials. A map box stays a drawing until Show the map. The pinned issue rail is gone.

**Footer.** The tile grid is a closing screen: a pink and blue wash, “Ready for support that fits?”, Find a therapist, and Contact us on WhatsApp. A frosted panel holds the wordmark, an email check, and Care, Learn, Clinic, Support, and Privacy policy. The photo tiles and Back to top are gone.

**Hero mark.** The sliced G over the clinic photo is the Mendify burst (`public/assets/hero/mark.png`). It drops in once, in the same slot, and shrinks to fit between the frame tabs.

**Hero mark is white.** The burst’s pixels are white. The shape and the soft alpha edges are unchanged.

**Care by need is nine cells.** A third row sits under the six. Every width is three columns. On a phone the corner is 24 and the name uses Title M, so a long title wraps inside the box.

**We help with.** The nine boxes are Adult Therapy, Psychiatry, Anxiety, Couples Therapy, Child Mental Health, Sleep Disorders, Holistic Care, Burnout Recovery, and Trauma & PTSD. The line under the heading is “Pick whatever is closest to what you are going through.” See all conditions links to mendify.in/conditions. Each box links to the closest live service or condition page.

**Feature story is the Mendify look.** The first card no longer says “Tools for hard days” or Anjana’s note. It is “See how Mendify is redefining mental care across India”, then the 3-minute description. The 01 · 60 min line, the Anxiety tag and the credit are gone from that card. It links to mendify.in/about. Rows 02 and 03 are unchanged.

**Feature film.** The still on the right of that card is the YouTube short `g1PXsrpjkRA`. It keeps a 9:16 frame and loads from youtube-nocookie when the card is near the screen.

**Getting started.** Story rows 02 and 03 (the baker’s stairwell and the choir hall) are gone. Under the film: “Everything you need to feel confident getting started”, six questions with their answers open, and “Still unsure?” with the care-team WhatsApp, support@mendify.in, Mon–Sat 9am–8pm IST, Thiruvananthapuram · Online, a reply under 30 minutes, and online plus in-person care.

**Care figures.** Above those questions: 2k+ sessions completed, 50+ licensed therapists, 1+ cities and growing, and 4.8 stars for client satisfaction. The star is drawn, because the typeface does not include one.

**Family beside the film.** On the left of the short: “Welcome to the Mendify Family”, then Introduction, Meet a Therapist, Client Story, and Our Team.

**Three equal film columns.** From 1024 the card is the look, the family buttons, and the short, each a third of the row. Below that they stack in the same order. The short stays 9:16, so its width sets its height.

**Film row lines up.** The short no longer hangs below the title and the family buttons. From 1024 it is only as tall as that text, and the buttons sit on the same bottom edge. Below 1024 the short is a 3/4 frame.

**Family title on the film.** “Welcome to the Mendify Family” sits above the short. The four buttons are one column and share that column’s height, so the gap between them is gone.

**One question at a time.** The getting-started answers start with confidentiality open. Opening another question closes the one that was open.

**Figures centred.** The four care figures — sessions, therapists, cities, and the 4.8 stars — are centred in their columns.

**Expert cards, smaller.** Each therapist card is four fifths of its column and centred, so a gap sits between the cards. The portrait sits a gutter in from the card’s sides and above the name.

**Expert cards, a little wider.** The card is nine tenths of its column, still centred, so the gap between cards stays and the portrait inset is unchanged.

**Shorter condition boxes.** The nine “We help with” cells are 84 / 112 / 140 tall (390 / 768 / 1440) instead of 120 / 160 / 200, so the title is not sitting in a tall empty box.

**Client stories on the spiral.** The spinning block is “Hear what our clients say”, with Book a Session. The cards are eight reviews, the 4.8 / 2,500+ / 96% figures, and calm photographs of care in `public/assets/latest/stories/`. The old frame stills are no longer on the cards.

**Puzzle wall.** Under the spiral, six interlocking pieces: Anjana, a couple, and Meera, with two care photographs and an empty socket. Read all stories returns to the spiral. Share yours opens WhatsApp. The wall assembles on a spring; with motion off it is already placed.

**Proof grid.** Under the puzzle, nine tiles on paper: 96% would recommend, 2,500+ rated sessions, 50+ therapists, and the care lines. The light tiles are surface so they stay off the paper ground. Two tiles step through the care-room photographs. Book a session opens find-a-therapist. The figures count up once; with motion off they are already finished.

## 2026-12-12

**Expert cards.** The eight therapist cards use the Take Assessment purple (`#5c4476`) with paper text. Bottoms are square; one top corner is round. Book a session is white, with one rounded top corner and square bottom corners. The play mark is pinned to the row's right edge, outside the columns, so opening the line does not shift it. Hovering it slides a voice-message line out to the left of the white icon, and Book and Profile shrink to icons. The focus line is paper words divided by pipes, held on one horizontal by a subgrid so a longer training line does not shift it. The headroom is a row of its own, and the frame is a 4/5 spacer, so the cutout does not stretch the card or cover the name. Rows after the first sit lower so the popped heads clear the cards above.

**Experts grid.** The collage is gone. The block is now the mendify.in therapist section as eight cards: “Real people, genuine care”, the privacy line, and one therapist per cell (photo, role, training, focuses, fee, Book a session, Profile). The grid is one column on a phone, two from 561 px, four from 769 px. Live “Next:” times are left off. The focuses sit in one sliding row (it pauses on hover and rests when motion is off) so the card stays short. Every card currently uses the same cutout, with the top 20% standing above the frame.

## 2026-12-10

**Hero dashboard.** The “Start here” contents list is now the welcome block from mendify.in: Mendify · Your wellness dashboard, “Welcome to Mendify”, and four square buttons — Find a therapist, My sessions, Get mobile app (Play Store), Self help resources (the blog).

**Hero photo is the Palayam clinic.** The frame shows `public/assets/hero/featured-image.jpeg` (the hallway wall, “A safe space to heal”). The magazine clip no longer plays over it. The clip reveal, zoom, pink frame, and sliced G stay.

**Square actions.** Find a Therapist and Take Assessment (hero and header) have square corners.

**Hero introduction.** The first screen now says “Expert guidance, delivered with compassion”, “You deserve support that truly understands you.”, and the confidential-therapy lead, with Find a Therapist and Take Assessment. The frame, photo, and entrance motion stay.

**Header is the Mendify wordmark on white.** `public/logo-light.png` sits on a paper bar. Desktop nav is Find a Therapist, Services, Conditions, Clinics, Blog, Sign in, and Take Assessment (links to mendify.in). The phone menu lists the same seven. Scroll-hide is unchanged.

**Brand colour `#5c4476`.** The accent role (`--tomato`) now points at `--raw-color-brand`. Tags, the tomato strip, the Take Assessment button, and the consent action use it with paper text (the purple is too dark for ink). The header bar itself is paper, for the wordmark. Pink frame, blue, type, scroll, and motion are unchanged.

**Copy is Mendify Clinic.** Visible names, navigation, stories, care areas, clinic facts, contact, and privacy text now follow [mendify.in](https://www.mendify.in/). The frame, tokens, scroll, and motion are unchanged. Archive covers still load `issue-13/12/11`; topic colours keep their old slots under new names (anxiety, clinic, child, couples, trauma, sleep). JSON-LD type is `MedicalClinic` with the Palayam address, Mon–Sat 09:00–17:00, and `support@mendify.in`.

## 2026-11-16

**Concept 24 · Gutter.** The project was re-cut from Concept 23's starter state
into the Gutter blog home: new tokens and fonts (Schibsted Grotesk, Red Hat
Mono), the stepped/fluid ranges (ADR-0035), header + menu + preloader, eight
blocks ([[home-blocks]]), a raw-WebGL helix, the hero video
(`public/assets/hero/gutter-hero.mp4`, poster cut from the Figma photo). Calder
Venn's ground, sections and monogram were removed.

**Scaling as on Kelder; screw helix (ADR-0036).** Ranges 560/768/1024/1920, root = width × 16 / frame, all lengths in rem. The helix's cards now crawl along a fixed spiral and are flat like the Figma frame; text in the card textures is placed by CSS line-box rules. 1440 pink frame follows Figma (20 from the edges, 25 at the bottom, stroke 25, square tabs, 40 round the labels). New favicon mark: the sliced G on Ink (`src/assets/brand/mark.svg`).

**Published to `textura-agency/incarni-gutter` (main).** `claude/figma/` (99 MB of working Figma exports — the sources the photos in `public/assets` were cut from) is git-ignored: regenerate it from Figma when a photo needs recutting.

**Smoothness and cross-browser pass (Diana).** Scroll: `qa:scroll` ideal on PC and phone, cold, warm and first scroll after the preloader (max frame 16.6 ms, 0 dropped). Motion off / robots responsive; helix 119 of 120 fps on a 4× CPU phone; 7 resize paths match a fresh load; touch drags move the page; no horizontal overflow at 26 widths 320–3440; Archive swipe snaps to a card, a vertical swipe over the helix scrolls the page, a horizontal one doesn't. WebKit (Safari 1440, iPhone 13, iPad 820): every block renders, console clean, menu works; `qa:webkit` 27/27. Android (Chrome emulation, Galaxy S9+ 320 wide, Galaxy Tab S4, 4× CPU): console clean, menu and scroll lock right. No Xcode on this Mac — no iOS Simulator; real iPhone/Android not checked. Fixed: (1) the helix stayed blank after the browser restored a lost WebGL context (`qa:context` FAIL → PASS); (2) in-page links jumped instantly — now a 1.2 s glide via `scrollToHash()`, landing under the header when going up. Footer «About» and «RSS» are concept placeholders (Diana): a click on them now does nothing (was: RSS jumped to the top).

**Portrait tablets (Diana, iPad 820 × 1180) — ADR-0038.** In 769–1024 and portrait the hero takes the 768 arrangement (text centred, the photo's 768 crop under it to the screen's bottom), Archive and the footer run their natural height (615 / 461 at 820 × 1180, were 1582 / 1180). Sizes stay the 1024 frame's; landscape 1024 and 1440 unchanged. New `split:` variant + `SPLIT` / `STACKED_TABLET`. Rotation checked live both ways; no horizontal overflow.

**Latest cards keep clear of the «Next issue» strip (Diana).** A card crawling low on the screw came within ~25 px of the coral strip. A fade mask was tried and dropped (Diana: no gradients) — the 1440 block is now 40 taller (1216 + 40, `LATEST_H`), so the strip sits lower; the spiral itself is unchanged (its perspective origin is pinned to the frame's centre, not the canvas's). Also: the helix perspective (Figma 2000) now scales with the page — at 1920 it had stayed 2000 CSS px, so the spiral looked deeper than 1440 ×1.333 and its cards came lower. Measured over 70 frames of travel: nearest card 64 design px off the strip at 1440×900, 1366×768 and 1920×1080; 118 at 1024.

**Header hairline (Diana).** Scrolled down, the coral header slid to exactly −100%; its scaled height is fractional (84 × 0.949 = 79.7 px), so its last row stayed on screen as a thin coral line (seen over the footer). It now hides at −100% − 4 px; measured on 2× screens at 1366 and 1280: the line is gone.

**Hero photo past 1920 no longer stretches (Diana).** It used to run to the screen's right edge (`--edge`), turning the portrait frame into a wide one at 2560/3440; it now ends at the 1920 content edge like everything else.

**Spiral choice (Diana, 2026-11-17): the current screw helix (A) stays on the home page.** The lab variants were for comparison only; `/lab/spirals` and its renderer were removed afterwards (contact sheet kept in `claude/spiral-variants.png`).

**Spiral lab.** `/lab/spirals` (noindex, in `ROUTES` as non-indexable) shows the Latest spiral's alternatives on the same cards: A current, B Spiral Flux (Diana's reference), C Ribbon, D Tunnel, E Galaxy, F Spiral staircase. New raw-WebGL `card-field` renderer for free card placement with paper curl and flag ripple.

**States checked against Figma 9637:7805; white on coral (Diana).** Header item hover line now 33 below the text top (was 31), links `inline-block` so the box is the line height. Topics: keyboard focus is a plain r 8 rectangle 4 outside the cell (not the cell's shape); active keeps the fill, dot back to 10. Archive card hover: the letter's three slices move apart ±6 (`archive/letter-slices.tsx` finds the slices from the SVG's empty rows and draws three clipped copies). Every Tomato fill carries white text: tags (Places/Food/Objects), the «Next issue» strip, the coral helix cards and their tags, Topics hover.

**Menu and preloader checked against Figma (9615:7933, 9614:8767, 9650:7815/7824/7833/7842).** Header text (logo, nav, Menu/Close, Subscribe) now sits at Figma's floored tops 26 / 27 / 22 / 19 instead of centred (was 1 px low); the preloader's logo and issue line the same (31 / 31 / 25 / 21), its counter without the −0.04em nudge (was 5 px left of the frame), «Loading the issue» at 21 in the band. Menus match within 1 px.

**Short-window check (1440×780, 1366×768, 1280×720, 1024×640, 768×800, 375×667).** Stories, Topics, Latest and the strips don't depend on the window height — measured in design units they equal the frames everywhere. Hero (column zoom) and Archive (block zoom) keep the design's proportions; footer keeps every element at design size, only its empty gap gives way (a footer zoom was tried and dropped: its fr-based tile grid widens under zoom); preloader and the 768/390 menu fit; on phones/tablets the hero photo takes the leftover height (handoff: «верх к верху, низ к низу»).

**Archive cards keep the design height (Diana, fifth time asked).** The card height used to give way to the screen (`min(design, screen − …)`), so on any window shorter than the frame Nº 11–13 came out lower and wider than in Figma. Now the card is always 473 / 394 / 424 / 360 (× the page scale) and on 1440/1024 the whole pinned block zooms down to the screen (`rail.tsx`), so card proportions are the design's at every size (670:473, 482:394, 600:424, 300:360). The rail's travel is measured from the rendered width and divided by the zoom.

**Full-page check against the four Figma frames (9533:7580 · 9602:8159 · 9604:7799 · 9605:7819).** Hero 768 photo recut: Figma uses a CROP fill there (lower part of the source), the copied-paint export had come out wrong — now cut locally from a full-source export (`claude/figma/export2x/hero-source.png`) with Figma's transform; the other frames are centred FILL. Footer 390: tiles 27 under the bottom row (Figma 583), 48 elsewhere. Latest 1024/768/390 rebuilt to the current frames (`claude/specs/helix.json`): R 320/280/140, cards 200×140 / 176×128 / 130×96, step 18/16/18; 390 carries 24 cards at 60° with first-word labels; text insets 16/12/12. Card photos for all four frames cut locally from the 16 source photos (rendered once with their filters) with each card's Figma crop. Hero photo bug: the 8 s zoom rested at ×1.06 wherever it doesn't run (touch, ≤1024) — now rests at 1. After the fixes the page differs from each frame by under ~3% per 100 px band, except the People cell (Figma shows its hover).

**Hero contents table on short screens (Diana: «часть контента отсутствует», «оно должно помещаться»).** The fixed «hide under 800 px tall» rule hid «In this issue» in most laptop browser windows. Now the 1440/1024 text column zooms to the screen height as a whole, so the column is always the frame, smaller; the table drops only below ×0.6.

**Photos from Figma, all blocks, 2× (Diana's go-ahead).** A temporary page in the Figma file held flat 2× copies of every photo fill (crop + image adjustments kept), rendered and then deleted; cut into `public/assets/{hero,stories,latest,archive,footer}/<frame>/<name>.webp|.jpg` (118 photos). Hero shows its photo under the video (`ArtImage`), Archive covers carry the photo under the moving bands, Latest photo cards draw the photo and our own tag. `hero-photo.jpg` removed. Superseding the 1× part below.

**Photos from Figma (part 1), brand kit.** Stories (feature + rows) and Footer tiles now use per-frame renders of their Figma layers (crop and colour as designed) via `ArtPhoto` / `<Photo art>` — `public/assets/{stories,footer}/<frame>/<name>.webp|.jpg`, a range without its own export uses the next larger. They are 1× (the Figma MCP renders at layer size). Latest, Archive and the hero photo still wait (see home-blocks). Favicon set + share image regenerated by `tools/qa/brand-kit.mjs` from `src/assets/brand/mark.svg`.

**Hero video re-graded (Diana).** `gutter-hero.mp4` replaced with the new colour grade; `gutter-hero-poster.jpg` is now cut from its first frame (1080 × 1440) so the start doesn't jump in colour. The Figma photo stays as the fallback.

**Topics hover text on Tomato is Paper (Diana).** Places, Objects, Food: white title, count and dot on the coral fill, like Music on Blue.

**Topics hover follows the dot (Diana).** A topic cell fills with its own
dot colour on hover (Pink / Tomato / Riso Blue), not Pink for all; the dot turns
Ink, and on Blue the text turns Paper.

## 2026-10-14

**Lint is a real check again (ADR-0030).** Eight rules switched off in
`eslint.config.mjs` hid 63 problems (14 `any`, unused code, unexplained
`@ts-expect-error`, a `@ts-nocheck`, setState in effects). All fixed — the
animation engine with sign-off, types only (plus `Handle` honouring `tag`) —
and the rules restored; `yarn lint --max-warnings 0` passes on the starter
and on every Payload kit. `verify.sh` flags the engine diff until committed.

**SEO, part 2: content at scale, local, languages, and growth after launch.**

- **Payload kits `blog` and `collection`** (`scaffold.sh blog|collection`, both
  bringing `templates/cms-shared`). Blog: posts / topics / authors,
  `/blog/{,<slug>,topic/<slug>,author/<slug>,feed.xml}`, `BlogPosting` +
  `Person` + breadcrumb, `revisedAt` as the only `lastmod`, old slugs → 308,
  thin topics `noindex`. Collection: one template for many pages (locations,
  services…), a quality bar (own words + facts) deciding indexing with the
  reason in the admin, `Service` / `LocalBusiness` / `FAQPage` by kind,
  group links. Verified against a seeded Postgres (Payload 3.89, Next 16.3.7):
  types / lint / build clean, every route ● SSG, Lighthouse A11y / BP / SEO
  100. References: `payload-cms/references/{blog,collection-pages}.md`;
  decision D17; `/cms` phases 4b / 4c.
- **Local SEO** — skill `local-seo`; `siteConfig.organization` gains
  `openingHours`, `geo`, `areaServed`, `priceRange`, `hasMap`;
  `getLocalBusinessStructuredData()` per location. Bare-starter output unchanged.
- **hreflang (opt-in)** — skill `i18n-seo`; `ROUTES[].alternates`,
  `src/utils/seo/hreflang.ts` (an invalid code fails the build),
  `generateMetadata({ languages, alternateLocales })`, sitemap alternates;
  `qa:seo` FAILs non-reciprocal / invalid / relative hreflang and WARNs on a
  missing self-reference or x-default, `<html lang>` mismatch, a
  cross-language canonical.
- **`/seo-grow`** — skill + command + `yarn seo:grow`
  (`tools/qa/gsc-grow.mjs`): a Search Console export → the site's own CTR
  curve, striking distance, low CTR, zero-click, decliners, cannibalisation.
- `qa:seo`: `/llms.txt` must list every *registry* page; CMS collection pages
  may be a curated subset (it is a map, not a dump).


**SEO: one route registry, `/llms.txt`, explicit AI-crawler policy, page
schema, and a crawler that checks values.** After a gap analysis against
coreyhaines31/marketingskills (its `seo-audit`, `ai-seo`, `schema` skills):

- `src/lib/routes.ts` (`ROUTES`) lists every public page; `sitemap.xml`,
  the new `/llms.txt` (`src/app/llms.txt/route.ts`, prerendered) and the
  breadcrumb JSON-LD read it. `verify.sh` FAILs on a `page.tsx` without an
  entry. The sitemap no longer stamps `lastModified: new Date()` — `<lastmod>`
  only from a route's real `updated` date (new WARN in `verify.sh`).
- `robots.ts` writes a named group per AI crawler, grouped by purpose
  (`search` / `userFetch` / `training`) and switched by
  `siteConfig.aiCrawlers` (defaults: all allowed — same behaviour as before,
  now stated).
- `siteConfig.organization` (founding date, contact, address, `sameAs`) feeds
  the Organization JSON-LD and `/llms.txt`; `siteConfig.verification` from the
  new env vars `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`.
- `structured-data.ts` gained typed builders (Breadcrumb, Article/BlogPosting,
  Service, FAQPage, Person, LocalBusiness via `type`) and `jsonLdGraph()`;
  `<JsonLd>` (`src/components/common/json-ld.tsx`) renders them with `<`
  escaped. `/privacy-policy` carries a breadcrumb.
- `yarn qa:seo` (`tools/qa/seo-crawl.mjs`) crawls the served HTML as people and
  as Googlebot: titles, descriptions, canonicals, h1, JSON-LD, broken links,
  orphans, depth, sitemap/llms.txt agreement, robot-form parity. In `/ship`.
- Skills corrected: `schema-markup` no longer sells FAQ rich results (Google
  stopped showing them 7 May 2026; HowTo 2023; sitelinks search box 2024);
  `aeo-visibility` covers user-triggered fetchers, CDN/WAF blocks, measuring
  citation *rates* over repeated runs and Google's own AI-features stance;
  `seo-audit` adds the new-page findability checklist and the post-launch
  striking-distance / CTR pass; the auditor treats fetched pages as untrusted.

## 2026-10-10

**Consent UI is branded per project.** The cookie banner and preferences modal
now style only through `--consent-*` tokens (surface, text, action, action text,
two radii) that default to the neutral theme; every project re-points them at
its palette and matches its type and buttons as part of the first build
([[components/common|common]] → *Brand the consent UI*, step in [[new-page]],
check in `qa-verify`). The banner copy is cut to two lines: "We use cookies to
keep the site working. See our cookie policy."

## 2026-10-07

**CMS admin flow — `/cms`, three skills, copy-ready kits.** The Payload admin
built for a production site (every string editable, SEO per page with a link
preview, the site's look, consented analytics, an editor's guide with
screenshots) is now the starter's default way to add a CMS. New:
`obsidian/workflows/cms-admin.md`; skills `payload-admin` and
`payload-analytics`; `payload-cms` rewritten around decisions D1–D16 with
`references/` (content model, Supabase wiring, SEO global, legal rich text) and
`templates/` kits (`core`, `admin`, `analytics`, `guide`, `legal`) copied by
`scaffold.sh`; `tools/qa/admin-shots.mjs` (`yarn qa:shots`). Changed:
`generateMetadata` gains `absoluteTitle` / `ogImageSize` / `noIndex` / `locale`
and `getSiteStructuredData` takes overrides (both default to `siteConfig`);
`verify.sh` skips Payload's generated types and admin routes; rule `payload.md`
and [[cms-payload]] rewritten. Reasoning: [[decisions-log]] ADR-0027.

## Baseline — built from `next16-claude-starter` v0.1.0

What the starter ships, so the first project entry has something to diff against:

| Area | What is there |
|------|---------------|
| Framework | Next.js 16 App Router · React 19 · TypeScript · Yarn · Node ≥ 20.19 |
| Styling | Tailwind v4, CSS-only config, three-tier design tokens ([[design-system]]) |
| Motion | Vendored spring engine + `spring-text-engine`, shared rAF ticker, reduced-motion ([[animation-system]]) |
| Layout | Adaptive scaling grid — root font-size tracks the viewport ([[design-system]]) |
| Scroll | Lenis smooth scroll + Zustand scroll store ([[smooth-scroll]]) |
| Server | `app/api` route handlers, zod-validated env, `{ data }`/`{ error }` envelope ([[api-architecture]]) |
| SEO | Metadata generator, `robots.ts`, `sitemap.ts`, JSON-LD ([[seo-metadata]]) |
| Agent harness | 8 commands, 7 path-scoped rules, 11 skills, 4 subagents, `verify.sh` ([[agent-harness]]) |
| Not included | CMS, database, auth, payments, i18n, tests — added per project ([[backend/README]]) |

The home view (`src/views/home.tsx`, route `/`) ships empty on purpose — start
there ([[new-page]]).

<!-- Log this project's changes below, newest first, under a `## YYYY-MM-DD` heading. -->

## 2026-11-16 — Glow lab (temporary)

**Follow-up 2:** no more spotlights — the light's outline is bent by a slow
warp, each light is a wide low pool with a flat top. [[ground]]

**Follow-up:** the light is softer and less spotty — 3 larger blobs (2 lite),
a flat falloff and a halo with no rim. [[ground]]

Six switchable improvements of the lava light for Diana to compare on the
live page: `/?glowlab` (`&glow=123…` to preset). Depth layer, viscous trail,
light follows the active element, cursor everywhere, backlight behind photos,
warm core. New: `components/ground/glow-variants.ts`, `glow-lab.tsx`;
`data-glow-focus` / `data-glow-back` markers in Matters, rows, People, Clients,
Practice. All off = unchanged look. To be baked in / removed after her pick.
[[ground]]


## 2026-11-16 — Brand kit and metadata

Favicon set and share image generated from the logo: `src/assets/brand/mark.svg`
(the monogram outlined to paths on navy) → `tools/qa/brand-kit.mjs` → every
icon in `public/` + `open-graph.png` (the first screen, 1200 × 630). Manifest
lists the 512 and maskable icons; share-image alt from the hero copy; author
«Calder Venn LLP»; JSON-LD is a `LegalService` with hours and area served.
`.env`'s placeholder `NEXT_PUBLIC_SITE_URL` (example.com) cleared. `qa:seo`:
0 FAIL / 0 WARN. [[seo-metadata]]


## 2026-11-16 — Lava light, Matters blur by field, menu fit

**Follow-up:** the light is brighter (up to 94% towards ink-600, stronger
blobs) and flows on its own — the blobs move between their block's light
places every 7 s and drift on figure-eights, so it gathers and parts with no
scrolling. Scroll test (prod, 3 runs): desktop ideal, mobile ideal. [[ground]]

- **Ground → lava lamp** (ADR-0034): a WebGL pass of soft light blobs that
  drift, merge and flow with the scroll from block to block; the gradient
  ground stays as the fallback / robot still. `lava-ground.tsx`,
  `lava-scene.ts`, `lava-attractors.ts`, shared `ground-blocks.ts`.
  Scroll test (prod): mobile ideal, desktop ideal; context-loss probe PASS.
  [[ground]]
- **Matters**: blur moved from the two edge cards to the side fields outside
  the grid — sharp inside the grid, blurred only where a card passes a field.
  [[home-blocks]]
- **Menu**: the button no longer overlaps the list on short screens. [[shell]]
- **Matters**: the right edge card shows a still life (glasses, pen, coffee,
  lamp) cropped from the Contact photo instead of an empty table crop.


## 2026-11-16 — Intro: the monogram flies into the logo

Diana found the first screen arrived too bluntly after the preloader and asked
for motion inside the logo's square. Now: the preloader monogram draws its
frame, raises its letters and counts the year to «2009» with the loading; at
100 the row slides away and the monogram flies into the header logo's place;
the page appears under it as the light rises from dim (2 s), the title rises
softer and later, the quiet parts drift in after it. The header logo rolls its
letters on hover. New: `AnimatedMonogram` (`components/ui/monogram-animated.tsx`),
`HeaderLogo`, `useIntro.logoLanded`, `hero/hero-timing.ts`. [[intro]] · [[shell]]


## 2026-11-16 — Calder Venn (Concept 23) built from the starter

The one-page site for Calder Venn (a disputes law firm), from Diana's handoff
(`calder-venn-handoff.md` at the root, Figma `WINXFW2nTM7zYwd5dGgm1T`).

- **Brand**: «Calder Venn · Tokens» palette (navy ground, cream type, paper /
  manila / graphite for documents, stamp red for the seal only), four OFL
  fonts (Instrument Serif, Hanken Grotesk, Libre Caslon Text, La Belle Aurore)
  replacing Onest, the «Responsive» type scale, the default Tailwind palette
  switched off. `siteConfig` filled with the (placeholder) brand facts. The
  consent UI is dressed as paper. [[design-system]]
- **Scaling** (ADR-0031): proportional, as on Kelder / Fieldmark — the
  starter's `<AdaptiveGrid>` / `useAdaptiveGrid` removed; `src/lib/breakpoints.ts`.
- **Ground** (ADR-0032): one fixed cloth + light layer generated from the
  Figma backgrounds (`tools/figma/ground-data.py`); block lights cross-fade and
  rise as you scroll, the first screen and footer breathe. [[ground]]
- **Shell**: fixed header (hides on scroll down), right drawer / full-screen
  menu. [[shell]]
- **Intro**: preloader tied to fonts + load (≥ 1.2 s), first screen entrance.
  [[intro]]
- **UI**: `Label`, `SectionLabel`, `Mark`, `LinkArrow`, `TurnArrow`,
  `Monogram` / `Logo` in `src/components/ui/`. [[components/common]]
- **Blocks**: Practice, Matters, People, How it runs, Clients, Questions,
  Contact (video from Diana: `public/assets/contact/letter-loop.mp4`), Footer —
  `src/views/home/sections/`, copy in `src/data/mocks/`, block tokens in
  `src/style/sections/` (ADR-0033). Catalogue and open placeholders:
  [[home-blocks]].
- **Hooks**: `useIntro`, `useMenu`. [[hooks]]


## 2026-10-06 — The starter inherits lessons from many production sites

What 50+ production sites built from this starter taught — measured, optimised
and reviewed on real phones — is now part of the starter. Reasoning:
[[decisions-log]] ADR-0026.

- **New `knowledge/` section.** [[fix-catalog]] — every fix that moved a measured
  number, by area (LCP/load, hydration/TBT, CLS, scroll, 3D/WebGL, fonts/media,
  accessibility, SEO/robots/metadata, phones/iOS), each with symptom, cause, fix,
  before → after and *rule* (≥ 3 sites) or *observed* (1–2) status; it ends with
  the starter defaults that must not be undone. [[pitfalls]] — measurement,
  tooling, code and design-to-code traps. [[knowledge/README]] — how to use them
  and the evidence rules for adding to them; [[templates/fix-entry]].
- **New workflows.** [[testing-pipeline]] — build → `next start` → Lighthouse ×3
  PC + mobile (people + robot form) → scroll test PC + mobile (cold + warm) →
  mobile/iOS probes → axe sweep → real host → real device, with the bars:
  Performance ≥ 90 on PC and mobile, A11y/BP/SEO 100, scroll ideal (no frame
  > 50 ms). [[mobile-device-qa]] — the companion to the new `mobile-device-qa`
  skill (`/mobile`): Safari's toolbar resize, 120 Hz and dt, no phone frame caps,
  WebGL context loss, menus (dvh + safe area + dark mode), touch, gyroscope,
  loader and first scroll, stills, WebKit, the device walk.
- **Workflows updated** to the evolved practice and linked to the knowledge:
  [[optimize-load]] (the bars, the levers in the order they pay),
  [[optimize-performance]] (the scroll test's cause column → fix table),
  [[optimize-3d-scene]] (§3 prewarm against real targets; §5 **no fixed phone
  cap** + desktop 60 fps draw cap — replaces the 30/45 fps budgets; §13 never stop
  a visible canvas, context recovery; the starter's new scene helpers),
  [[qa-verification]] (layers 3 and 4: the `tools/qa/` checks and a real phone),
  [[seo-aeo]] (robot form, origin, empty `loading.tsx`, SEO 100 hiding real
  defects), [[ship]] (the new budget and post-deploy checks), [[new-page]]
  (build-it-fast defaults), [[ai-agent-guide]] and [[agent-harness]] (the new
  skill, command and `tools/qa/` scripts).

## 2026-09-30 — Dependency refresh: Next 16.3.7, React 19.3

Bumped to pick up upstream Turbopack fixes in the 16.3.x patch line.

- `next` + `eslint-config-next` 16.3.1 → 16.3.7
- `react` / `react-dom` 19.2.8 → 19.3.0 (and `@types/react*` → 19.3.0)
- `zod` 4.4.3 → 4.6.5 · `@types/node` → 24.19.0
- Still held back (see [[tech-stack]] § Deliberately held back): ESLint 10,
  TypeScript 7, `@types/node` 26.
- Installs must run on the `.nvmrc` Node (24.16.0); Yarn rejects Node < 20.19
  via `engines`.

## 2026-09-18 — `optimize-load`: Lighthouse as a measured workflow

- **New skill `optimize-load`** + `/load` command + [[optimize-load]]. Audits all
  four Lighthouse categories across **laptop, tablet and mobile**, medians of 3+
  runs, then fixes what the audit blames and re-measures. Hard rule 13 now routes
  by *which half* is slow — load → `optimize-load`, scroll jank after load →
  `optimize-performance` — because Lighthouse never scrolls and cannot see the
  second.
- **`references/runner.md`** carries the Lighthouse Node-API runner (three form
  factors, medians, per-audit failures by weight), a `PerformanceObserver` CLS
  probe — Lighthouse routinely reports shifts with **no node attached** — and the
  WCAG contrast arithmetic.
- **`references/fixes.md`** carries the fixes by weight (TBT 30 · LCP 25 · CLS 25),
  the LCP phase-breakdown table that names which fix applies, the measured
  contrast floors (**0.55 black on light, 0.46 white on black**), and the
  width-reservation pattern for figures that count up.
- **Findings worth carrying between projects**, all recorded: a single run is an
  anecdote (LCP swung 2.7→4.6s on an unchanged build); axe samples animated pages
  mid-reveal and reports artifacts; CLS sums distance, not frames, so speeding an
  animation up does nothing; and a CLS of 0 may just mean the trace ended early.
- **Ownership tidied so the skills cannot drift** — `seo-audit` §5 and
  [[seo-aeo]] now delegate Core Web Vitals to `optimize-load` instead of
  restating them (they were still advising a single Lighthouse run on one
  profile).
- **The ship gate now routes through it** — [[ship]] and the `ship-check` skill
  ask for all four categories ≥ 90 on all three profiles, medians of 3+, and name
  `optimize-performance` as the second pass Lighthouse cannot do.
- **No new dependency** — both scripts install into a scratch directory.
- See [[decisions-log]] ADR-0025 for why this is a second skill rather than an
  extension of the first.


## 2026-09-17 — performance becomes a measured workflow

- **New skill `optimize-performance`** + `/perf` command + [[optimize-performance]].
  Performance work now runs a loop — build, measure in real Chrome, attribute,
  fix one thing, re-measure — instead of applying a checklist. Hard rule 13 in
  `AGENTS.md` routes any "it's slow / janky / stutters" request into it; the old
  3D rule moved to 14.
- **The diagnostic it adds:** scroll the whole page twice and compare cold
  against warm. A page that stutters on the *first* pass and is smooth after is
  not slow — it is fetching and decoding lazy media inside the frames a reveal
  animation is running in. Lighthouse cannot see this (it never scrolls), and
  neither can you by hand, because you have already warmed the page.
- **References:** `references/measuring.md` carries the scroll bench (real wheel
  events over CDP, `requestAnimationFrame` deltas, long tasks, resource timing)
  and how to read it; `references/fixes.md` carries the fixes, most-likely first,
  including a `warmMedia` implementation with the four traps that make a naive
  version silently do nothing.
- **No new dependency** — the bench uses `playwright-core` installed in a scratch
  directory, not in the project.
- See [[decisions-log]] ADR-0024 for why this is a loop rather than a checklist.


## 2026-09-08

**`optimize-3d-scene` skill — resize no longer switched off on touch.** §13 of
the skill (and `patterns.md` §5 / §14) told agents to attach *no* `resize`
listener on the mobile tier, to dodge the iOS URL bar. That also removed the
only path that could react to a breakpoint drag, a rotation or DevTools
emulation being turned off, so a scene loaded as a phone kept its phone
framebuffer, frame budget, parked pointer and hidden desktop passes on a desktop
viewport and rendered skewed. The skill now listens on every tier, ignores
height-only changes on a coarse pointer, and re-reads the tier on a width
change or a pointer-media-query flip, with a `retune()` that re-applies DPR,
budget, visibility, draw range and pointer binding without compiling a program.
§2 and §11 of `SKILL.md` and the [[optimize-3d-scene]] workflow note were
updated to match; §14 gained a tier-switch round-trip check. Reasoning in
[[decisions-log]] ADR-0023. Measured on the project that surfaced it: phone
390×844 / 3 draws ↔ desktop 2160×1350 / 4 draws, program count unchanged.

## 2026-11-24 — optimization pass 1 (pipeline)
Hero photo paints at rest under the preloader (mobile 75 → 93–96, LCP 5.5 → ~2.0 s), lazy images warmed after load (Safari ideal), the hero clip after load and paused off screen, the hero column filled before its fit (PSI CLS 0.035 → 0), Ink on Tomato + footer lists at 24 px + Instagram tile name (A11y 96 → 100, owner-approved visible changes). Details and invariants: `optimization-history.md`.
