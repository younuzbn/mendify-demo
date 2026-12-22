// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

export interface OfflineHillData {
  media: {
    hill: string;
    mask: string;
    width: number;
    height: number;
  };
}

/** The hill photograph, and its grass mask. The words live in the hero mock. */
export const offlineHillData: OfflineHillData = {
  media: {
    hill: "/assets/offline-hill/hill.webp",
    mask: "/assets/offline-hill/wind-mask.png",
    width: 1536,
    height: 1024,
  },
};
