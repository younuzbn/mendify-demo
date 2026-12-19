// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

export interface OfflineHillData {
  media: {
    hill: string;
    mask: string;
    width: number;
    height: number;
    /**
     * The mimosa pudica clump on the crest: a transparent sprite at 4× the
     * photo's detail, placed in photo px. `root` is the row the stems grow
     * from (they sway about it). `gaps` are the columns between the left-hand
     * plants: where the clump is trimmed to keep it off the copy, so a flower
     * is shown whole or not at all.
     */
    mimosa: { src: string; x: number; y: number; w: number; h: number; root: number; gaps: readonly number[] };
  };
}

/** The hill photograph, its grass mask and the mimosa on the crest. The words live in the hero mock. */
export const offlineHillData: OfflineHillData = {
  media: {
    hill: "/assets/offline-hill/hill.webp",
    mask: "/assets/offline-hill/wind-mask.png",
    width: 1536,
    height: 1024,
    mimosa: { src: "/assets/offline-hill/mimosa.webp", x: 530, y: 560, w: 544, h: 160, root: 704, gaps: [597, 648] },
  },
};
