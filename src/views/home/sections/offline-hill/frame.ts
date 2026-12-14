// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

/** The hill photograph, in its own pixels. The plate cover-fits this frame. */
export const HILL_FRAME = { w: 1536, h: 1024 } as const;

/** The television glass, in the same pixels as the photograph. */
export const HILL_SCREEN = { x: 745, y: 607.5, halfW: 60.5, halfH: 53, radius: 13 } as const;

export interface HillScreenBox {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
}

/** Where the glass sits once the photograph is cover-fitted into a box. */
export const hillScreenBox = (width: number, height: number): HillScreenBox => {
  const scale = Math.max(width / HILL_FRAME.w, height / HILL_FRAME.h);
  const offsetX = (width - HILL_FRAME.w * scale) / 2;
  const offsetY = (height - HILL_FRAME.h * scale) / 2;
  return {
    left: offsetX + (HILL_SCREEN.x - HILL_SCREEN.halfW) * scale,
    top: offsetY + (HILL_SCREEN.y - HILL_SCREEN.halfH) * scale,
    width: HILL_SCREEN.halfW * 2 * scale,
    height: HILL_SCREEN.halfH * 2 * scale,
    radius: HILL_SCREEN.radius * scale,
  };
};
