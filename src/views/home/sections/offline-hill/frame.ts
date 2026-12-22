// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

/** The hill photograph, in its own pixels. The plate cover-fits this frame. */
export const HILL_FRAME = { w: 1536, h: 1024 } as const;

/**
 * The top of the hill in photo rows, every 64 photo px across (from the wind
 * mask's grass edge, lifted to the blades' tips). The far hills on the left
 * count as horizon.
 */
const CREST = [
  701, 699, 704, 712, 720, 713, 704, 695, 684, 676, 672, 671, 670, 669, 669,
  669, 675, 678, 691, 700, 704, 715, 726, 730,
] as const;
const STEP = 64;

/**
 * The highest the hill reaches between two photo columns — so copy placed
 * above it clears the grass everywhere under it.
 */
export const crestRow = (fromX: number, toX: number): number => {
  const a = Math.max(0, Math.floor(Math.min(fromX, toX) / STEP));
  const b = Math.min(CREST.length - 1, Math.ceil(Math.max(fromX, toX) / STEP));
  let top = Infinity;
  for (let i = a; i <= b; i++) top = Math.min(top, CREST[i]);
  return Number.isFinite(top) ? top : HILL_FRAME.h;
};
