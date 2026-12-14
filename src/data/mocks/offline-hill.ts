// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill"

export interface OfflineHillData {
  media: {
    hill: string;
    mask: string;
    video: string;
    poster: string;
    width: number;
    height: number;
  };
  /** The mark on the television glass. */
  mark: { src: string; label: string };
}

/** The hill photograph and the mark on its television. The words live in the hero mock. */
export const offlineHillData: OfflineHillData = {
  media: {
    hill: "/assets/offline-hill/hill.webp",
    mask: "/assets/offline-hill/wind-mask.png",
    video: "/assets/offline-hill/tv-vivid-sunset.mp4",
    poster: "/assets/offline-hill/tv-poster.webp",
    width: 1536,
    height: 1024,
  },
  mark: { src: "/assets/offline-hill/mark.png", label: "Mendify" },
};
