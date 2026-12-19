// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

/** The hill photograph, in its own pixels. The plate cover-fits this frame. */
export const HILL_FRAME = { w: 1536, h: 1024 } as const;

/** Rows of the photo the mimosa heads and leaves occupy, and the gap kept from the copy (css px). */
const MIMOSA_ROWS = { top: 606, bottom: 690 } as const;
const MIMOSA_GAP = 14;

/**
 * Photo px left of which the mimosa would touch the hero copy: the right end of
 * any text line that crosses the flower rows, plus a gap, mapped back through
 * the photo's cover fit. 0 when no line reaches those rows (phones: the copy
 * sits high in the sky). Layout reads only — call it on resize, not per frame.
 */
export const mimosaCut = (plate: HTMLElement, column: HTMLElement | null): number => {
  if (!column) return 0;
  const box = plate.getBoundingClientRect();
  const s = Math.max(box.width / HILL_FRAME.w, box.height / HILL_FRAME.h);
  const ox = box.left + (box.width - HILL_FRAME.w * s) / 2;
  const oy = box.top + (box.height - HILL_FRAME.h * s) / 2;
  const top = oy + MIMOSA_ROWS.top * s;
  const bottom = oy + MIMOSA_ROWS.bottom * s;
  let right = -Infinity;
  const walker = document.createTreeWalker(column, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue;
    range.selectNodeContents(node);
    for (const line of range.getClientRects()) {
      if (line.bottom > top && line.top < bottom) right = Math.max(right, line.right);
    }
  }
  // The buttons are boxes, not just their words.
  for (const el of column.querySelectorAll("a, button")) {
    const r = el.getBoundingClientRect();
    if (r.bottom > top && r.top < bottom) right = Math.max(right, r.right);
  }
  if (!Number.isFinite(right)) return 0;
  return Math.max(0, (right + MIMOSA_GAP - ox) / s);
};
