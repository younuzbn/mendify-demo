---
tags: [frontend, design-system, stable]
updated: 2026-12-19
---

# Design System — Tailwind v4

Styling uses **Tailwind CSS v4**, configured entirely in CSS. There is **no
`tailwind.config.js`**. ADR: [[decisions-log]] ADR-0004.


> **Section headings and buttons (2026-12-14):** home sections no longer pick their own heading size or button. Headings use the `SECTION_*` styles and buttons the `Cta` component — see [[common]] → “Cta and section styles”.

## Where config lives

`src/app/globals.css` is the single config file. Extra CSS layers can be split
into `src/style/index.css` and imported.

The import is scoped: `@import "tailwindcss" source("../")` limits class
detection to `src/`. Without it Tailwind v4 auto-scans the whole repo, so class
*patterns* written in documentation — `duration-[var(--duration-*)]` in the vault
and in `.claude/` — are parsed as real candidates and emit CSS build warnings.
Documentation is not a source of utilities.

## Token naming convention

> [!important] This convention is **strict and portable by design**
> It is intended to be identical in every project built from this starter, so an
> agent or developer moving between them can predict a token's name without
> reading the file. Deviating in one project defeats the point. ADR: [[decisions-log]] ADR-0015.

Tokens are organised in **three tiers**. Each tier may only reference the tier
below it, and **no tier may be skipped** — semantic tokens are what make a
re-theme or a rebrand a one-line change instead of a find-and-replace.

| Tier | Grammar | Lives in | Example | Usable in markup? |
|------|---------|----------|---------|-------------------|
| **1 — Primitive** | `--raw-<category>-<name>[-<shade>]` | `:root` | `--raw-color-neutral-950` | ❌ never |
| **2 — Semantic** | `--<role>[-<variant>][-<state>]` | `:root` | `--background`, `--action-primary-hover` | ❌ only via its Tier-2 binding |
| **3 — Component** | `--<tw-namespace>-<component>[-<property>]` | `@theme inline` | `--radius-button` | ✅ `rounded-button` |

Plus the **theme binding**, which is what actually creates the utilities:

```css
@theme inline {
  --color-background: var(--background);   /* --<tw-namespace>-<role>: var(--<role>) */
}
```

### The rules

1. **Only Tier 1 contains literals.** A hex, px, or ms value anywhere else is a bug.
2. **Tier 2 names describe purpose, never appearance.** `--action-primary`, not
   `--blue`. `--surface-raised`, not `--grey-light`. If renaming the colour would
   force renaming the token, the name is wrong.
3. **Tier 2 is the themeable layer.** Dark mode and any runtime theming override
   Tier 2 tokens — never Tier 1, never a `@theme` entry.
4. **Every `@theme inline` entry is exactly `--<namespace>-<role>: var(--<role>)`.**
   No literals, no `calc()`, no skipping to `var(--raw-*)`.
5. **kebab-case, singular, unabbreviated.** `--raw-color-neutral-950`, not
   `--raw-clr-neutrals-950`. State goes last: `--action-primary-hover`.
6. **Tier 3 is rare.** Per ADR-0012 a repeated pattern is a React component, not a
   token set. Reach for a component token only when the same value must be shared
   across components that cannot import each other.

### Why Tier 2 is separate from `@theme`

`@theme inline` **inlines** each `var()` into the generated utility. That is what
makes overriding the Tier 2 token in a `prefers-color-scheme` block cascade into
every `bg-background` on the page. Binding a literal — or a `var(--raw-*)` —
directly in `@theme` freezes the value at build time and silently breaks theming.
The indirection is load-bearing, not ceremony.

### Namespaces that generate utilities

A token only becomes a utility if its prefix is a Tailwind namespace. Verified
against `tailwindcss` v4.3.3 (the installed version):

| Namespace | Generated utilities |
|-----------|--------------------|
| `--color-*` | `bg-*`, `text-*`, `border-*`, … |
| `--spacing-*` | `p-*`, `m-*`, `gap-*`, … |
| `--radius-*` | `rounded-*` |
| `--leading-*` | `leading-*` |
| `--tracking-*` | `tracking-*` |
| `--text-*` | `text-*` (size) |
| `--font-*` | `font-*` |
| `--ease-*` | `ease-*` |
| `--shadow-*` / `--blur-*` / `--animate-*` | `shadow-*` / `blur-*` / `animate-*` |
| `--breakpoint-*` / `--container-*` | `sm:` … / `max-w-*` |

> [!warning] There is **no `--duration-*` namespace** in Tailwind v4
> `--duration-fast` in `@theme` generates nothing and is not even emitted — a
> `duration-fast` class silently does nothing. Durations therefore stay **Tier 2
> only** and are consumed as `duration-[var(--duration-fast)]`. (Guides that list
> `--duration-*` alongside `--ease-*` are wrong for v4; `--ease-*` *is* real.)

If a value's prefix is not in that table, it is not a utility — either pick the
right namespace or use it via `var()` in an arbitrary value.

> [!important] The token rule
> **Never** hardcode hex values, pixel spacing, or named colours in `className` or
> inline styles. If a value doesn't exist as a token, **add it to `globals.css`
> first** — as a Tier 1 primitive plus the Tier 2 semantic token that names its
> purpose — with a comment noting where it came from (e.g. a Figma frame).

## CSS layers

Every custom style goes inside a layer — never outside one:

```css
@layer base {        /* element resets & defaults: h1, p, a … */ }
@layer components {  /* pseudo-elements & 3rd-party overrides only — see below */ }
@layer utilities {   /* single-purpose helpers: .scrollbar-none … */ }
```

## Where a style goes (ADR-0012)

`globals.css` is **not** a place to park component styles — it holds tokens and
base resets and stays a few hundred lines forever. Follow this order; the first
match wins:

| Situation | Goes where |
|-----------|-----------|
| One-off styling | Tailwind utilities in `className` — nothing in CSS |
| Repeated pattern with markup / structure / props | a **React component** in `components/ui/` |
| Repeated *pure-utility* combo, no structure | a Tailwind v4 `@utility` |
| Pseudo-elements, 3rd-party DOM overrides, complex selectors | `@layer components` — the genuine exceptions |
| A new colour / spacing / radius value | a **token** in `:root` + `@theme` |

> [!important] The default answer to "this looks repeated" is a **React
> component**, not a CSS class. An eyebrow label with a `::before` dot is an
> `<Eyebrow>` component — not a `.label-eyebrow` global class. `@layer
> components` is for what utilities and components genuinely *cannot* express.

There are **no CSS Modules** in this project — utilities + components cover
every case (motion is spring-based, so there are no keyframes to co-locate).

## Current theme state

The starter ships a **minimal** theme on purpose — the convention is the
deliverable, not a palette. It defines:

- **Tier 1:** a small neutral ramp (`--raw-color-white`, `--raw-color-neutral-100/900/950`)
  and two durations (`--raw-duration-fast/normal`).
- **Tier 2:** `--background`, `--foreground`, `--duration-fast`, `--duration-normal`,
  with a dark-mode override via `@media (prefers-color-scheme: dark)`.
- **Consent roles:** `--consent-surface`, `--consent-text`, `--consent-action`,
  `--consent-action-text`, `--consent-radius`, `--consent-radius-control`
  (bound as `consent-*` colours and radii) — the cookie banner and modal use only
  these. They default to the neutral theme; **re-point them at the brand when the
  project gets its palette** ([[components/common|common]] → *Brand the consent UI*).
- **Bindings:** `--color-background`, `--color-foreground`, `--font-sans`,
  plus `--leading-display` (1.1 — the clip floor for [[text-engine]]) and
  `--ease-entrance`.

There is deliberately **no brand palette**. Add one per project as
`--raw-color-brand-*` primitives plus the semantic roles that name their purpose.
The `@layer base/components/utilities` blocks are empty — fill them per project.

## Motion: springs first, CSS for trivial state

Hard rule #1 stands — **all real motion is spring-based** ([[animation-system]]).
There is one narrow exception, added because wiring a spring for a colour fade on
hover costs a client component and a hook for no benefit. ADR: [[decisions-log]] ADR-0014.

**CSS transitions are allowed only for simple, discrete state changes:**

| Allowed (CSS) | Not allowed (use a spring) |
|---------------|---------------------------|
| `hover:` / `focus-visible:` / `active:` colour, `opacity`, `border-color`, underline | anything scroll-driven |
| Small decorative nudges (an arrow shifting a few px on hover) | enter/reveal animations → `<Inview>` |
| | text animation → [[text-engine]] |
| | layout/size changes, orchestrated or staggered sequences |
| | anything that must be interruptible or physical |

Conditions — all three, or it is a spring:

1. **Token-backed timing.** Duration and easing come from tokens — never raw
   values: `transition-colors duration-[var(--duration-fast)] ease-entrance`.
2. **`transition-*` only.** `@keyframes` remain **banned** outright — an
   animation long enough to need keyframes is long enough to deserve a spring.
3. **Utilities only.** The transition lives in `className`, not in a CSS file.

```tsx
<a className="text-foreground/70 transition-colors duration-[var(--duration-fast)]
              ease-entrance hover:text-foreground">
  Contact
</a>
```

If you are reaching past this list, you want `<Hover>` — see
[[components/animation-springs]].

## Calder Venn — brand, type and ranges

**Palette** («Calder Venn · Tokens», UI kit 9250:7253): ink-900 ground, ink-800
/ ink-600 light, cream text; paper, manila and stone for documents and the
folder, graphite text on paper; stamp red only for the court seal; petrol is
the second colourway, defined but unused. Roles: `background`, `foreground`,
`surface`, `surface-raised`, `paper*`, `folder*`, `paper-foreground` /
`-muted` / `-subtle` / `-line`, `seal`, `glow`, `glow-soft`, `menu-surface*`, `tab-bar-surface` (paper), `tab-bar-glass` / `tab-bar-rim` (the phone tab bar's liquid glass; its filter, sheen and shadows are `--tab-bar-filter`, `--tab-bar-sheen`, `shadow-tab-bar`, `shadow-tab-lens`, from `--raw-glass-*`).
Header logo panel: `--header-logo-surface` (paper) and `--header-logo-radius`
(`--raw-radius-lg`, 16), bound as `bg-header-logo` / `rounded-br-header-logo`.
Cards and tiles: `--card-radius` (`--raw-radius-lg`, 16), bound as `rounded-card`.
Floating cards: `--card-lift` (`--raw-shadow-lift`, a soft long shadow), bound as `shadow-lift` — the find-a-therapist hero stack ([[find-therapist]]).
Tailwind's default palette is switched off (`--color-*: initial`). No dark
theme — the brand is dark navy at every OS setting.

**Fonts** (`next/font/google`, SIL OFL 1.1, `src/app/layout.tsx`):
Inter 400/500/600 → `font-sans` (the home page, standing in for San Francisco),
Red Hat Mono 400/500 → `font-mono` (labels, meta, the footer).

**Type** («Calder Venn · Responsive»): `text-display` (168/150 · 120/108 ·
96/86 · 56/50, −1%), `text-h1`, `text-h2`, `text-h3`, `text-title-l`,
`text-title-m`, `text-body-l`, `text-body-m`, `text-button` (Title M size, −1%),
`text-body-s`, `text-label` (+8%; `<Label>` adds Medium + caps). `text-tab` (`--raw-font-size-tab`, 0.75rem, line-height 1, no tracking): the phone tab bar's captions only. Each is the
frame's exact value at 1440 / 1024 / 768 / 390.

**Ranges & scaling** ([[decisions-log]] ADR-0031, skill `kelder-scaling`):
≤560 → 390 frame, 561–768 → 768, 769–1024 → 1024, 1025–1920 → 1440, held past
1920. `html { font-size: --vw × 16 / --frame }`, so one rem = Figma px / 16 at
each frame and the page scales as a whole between them. Prefixes: base = 390,
`md:` 768, `lg:` 1024, `xl:` 1440. Per-frame tokens are
`v390·w390 + v768·w768 + v1024·w1024 + v1440·w1440` (`--raw-w*` = 1/16 rem on
the active range); in JS `fl(xl, lg, md, base)` from `src/lib/breakpoints.ts`.
Spacing roles: `page`, `gutter`, `header`, `section`, `label`, `text`,
`stack`, `row`, `open`, `footer-*`, `frame` (100svh), `frame-design`.
Past 1920 `main > section` and `main > div` are capped at 1920 and centred
(`data-bleed` opts out). A direct `div` child of `main` also needs `w-full`:
the auto side margins otherwise stop a flex column from stretching it, and
the block shrinks to its content. Hovers follow the device: `hover:` / `group-hover:` fire only on
`(hover: hover) and (pointer: fine)`. One-screen blocks arrange with
`split:` (≥1025, or ≥769 and landscape), not `lg:` — a portrait 1024 takes the
768 arrangement at the 1024 sizes (ADR-0038). Spacing `tab-bar` (`--raw-space-tab-bar` 66 × the 390 unit): the phone tab bar's height; `tab-bar-gap` (10) its float above the edge; `tab-bar-space` = both, what the body pads by below `lg`. `short:` is a desktop screen
under 700 px tall (≥769 wide and height < 43.75 rem): blocks that must fit one
screen tighten under it — the booking page uses it ([[booking]]). Block tokens: `src/style/sections/`
(ADR-0033). The ground: [[ground]].

## Styling rules

- Use utilities in JSX `className`; keep class strings short and readable.
- Extract a repeated pattern to a **React component** — not a `@layer
  components` class. See *Where a style goes* above (ADR-0012).
- Mobile-first responsive: `md:` (561 px) / `lg:` (769) / `xl:` (1025). `sm` and `2xl` are switched off (`--breakpoint-sm: initial`), so an `sm:` class does nothing.
- Dark mode: `dark:` prefix or token overrides in a `prefers-color-scheme` block.
- No inline `style` except for dynamic values (e.g. spring-animated values).
- Motion is spring-based; CSS `transition-*` only for the narrow hover/focus case
  above — never `@keyframes`.

## Related

[[component-conventions]] · [[animation-system]] · [[new-page]]

## Form feedback colours (2026-12-19)

`--raw-color-alert` (#b42318) → `--alert` → `text-alert` / `border-alert`:
field errors, a wrong code. `--raw-color-ok` (#1f7a4d) → `--ok` → `bg-ok` /
`text-ok`: the booked check and badge, "a new code is on its way". Used by
[[booking]].
