// 📖 Docs: obsidian/frontend/components/common.md → "Cta and section styles"

/*
  Every section's heading uses these three styles, so the sizes and rhythm are
  the same down the page:

  - eyebrow — small purple semibold line above the title (`text-body-s`).
  - title   — the `h2`: `text-h3` (44 on desktop, 28 on a phone), semibold,
              tight tracking, at most ~20 characters a line.
  - lead    — `text-body-m`, muted, at most 36 rem wide.

  Spacing: title `mt-2` under the eyebrow, lead `mt-4` under the title,
  buttons `mt-6` under the lead. Buttons are `Cta` (`./cta.tsx`).
*/
export const SECTION_EYEBROW = "m-0 font-sans text-body-s font-semibold text-tomato";
export const SECTION_TITLE = "m-0 max-w-[20ch] font-sans text-h3 font-semibold tracking-tight text-balance";
export const SECTION_LEAD = "m-0 max-w-[36rem] text-pretty font-sans text-body-m text-muted";
