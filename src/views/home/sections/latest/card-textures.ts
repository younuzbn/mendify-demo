// 📖 Docs: obsidian/frontend/sections/gutter-home.md → "05 Latest"

import type { CardFill, HelixCard } from "@/data/mocks/latest";
import type { Bp } from "@/lib/breakpoints";

/** Card geometry per frame (spec → Card kinds), design px. */
export interface CardLayout {
  /** Width of card k (1440 alternates 240 / 220 by slot). */
  width: (k: number) => number;
  height: number;
  tagPad: number;
  photo: number;
  labelPad: number;
  /** Where titles and the big letter start (20 / 16 / 12 / 12). */
  textX: number;
  titleWidth: (w: number) => number;
  titleSize: number;
  titleLine: number;
  bottomPad: number;
  letterSize: number;
  titles: boolean;
  /** 390: the label keeps its first word only («Type», «Gutter»). */
  shortLabels: boolean;
}

export const CARD_LAYOUT: Record<Bp, CardLayout> = {
  xl: {
    width: (k) => (k % 3 === 1 ? 220 : 240),
    height: 176,
    tagPad: 16,
    photo: 80,
    labelPad: 20,
    textX: 20,
    titleWidth: (w) => w - 40,
    titleSize: 28,
    titleLine: 31,
    bottomPad: 16,
    letterSize: 86,
    titles: true,
    shortLabels: false,
  },
  lg: {
    width: () => 200,
    height: 140,
    tagPad: 16,
    photo: 56,
    labelPad: 16,
    textX: 16,
    titleWidth: () => 168,
    titleSize: 22,
    titleLine: 26,
    bottomPad: 16,
    letterSize: 64,
    titles: true,
    shortLabels: false,
  },
  md: {
    width: () => 176,
    height: 128,
    tagPad: 12,
    photo: 50,
    labelPad: 12,
    textX: 12,
    titleWidth: () => 152,
    titleSize: 20,
    titleLine: 24,
    bottomPad: 12,
    letterSize: 56,
    titles: true,
    shortLabels: false,
  },
  base: {
    width: () => 130,
    height: 96,
    tagPad: 12,
    photo: 36,
    labelPad: 12,
    textX: 12,
    titleWidth: () => 0,
    titleSize: 22,
    titleLine: 25,
    bottomPad: 12,
    letterSize: 40,
    titles: false,
    shortLabels: true,
  },
};

/** Colours from the page's tokens, read once (the textures can't use CSS vars). */
const palette = () => {
  const s = getComputedStyle(document.documentElement);
  const v = (name: string) => s.getPropertyValue(name).trim();
  return {
    surface: v("--surface"),
    tomato: v("--tomato"),
    pink: v("--pink"),
    blue: v("--blue"),
    ink: v("--foreground"),
    paper: v("--background"),
  };
};

const fontFamily = (variable: string, fallback: string) => {
  const f = getComputedStyle(document.body).getPropertyValue(variable).trim();
  return f || fallback;
};

const TEXT_ON: Record<CardFill, "ink" | "paper"> = {
  surface: "ink",
  tomato: "paper", // white on coral everywhere (Diana)
  pink: "ink",
  blue: "paper",
  ink: "paper",
};

const wrap = (ctx: CanvasRenderingContext2D, text: string, width: number): string[] => {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
};

/**
 * Draw one line the way CSS lays it out: the font's ascent + descent centred
 * in the line box (`top` = the line box's top, `line` = its height).
 */
const cssLine = (ctx: CanvasRenderingContext2D, text: string, x: number, top: number, line: number) => {
  ctx.textBaseline = "alphabetic";
  const m = ctx.measureText("Hg");
  const ascent = m.fontBoundingBoxAscent;
  const descent = m.fontBoundingBoxDescent;
  ctx.fillText(text, x, top + (line - (ascent + descent)) / 2 + ascent);
};

/** Five filled points. The typeface has no star. */
const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, outer: number, inner: number) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
};

/** Keep at most `maxLines`, ending the last with an ellipsis when the rest is cut. */
const fitLines = (ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] => {
  const lines = wrap(ctx, text, width);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = `${kept[maxLines - 1].replace(/[.,;:!?—-]+$/, "")}…`;
  while (last.length > 1 && ctx.measureText(last).width > width) {
    last = `${last.slice(0, -2).replace(/\s+\S*$/, "").replace(/…$/, "")}…`;
  }
  kept[maxLines - 1] = last;
  return kept;
};

/** Card corner radius as a share of the card's height (owner: “each card should have rounded corners”). */
const CORNER = 0.09;

const roundRect = (ctx: CanvasRenderingContext2D, w: number, h: number, r: number) => {
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.arcTo(w, 0, w, h, r);
  ctx.arcTo(w, h, 0, h, r);
  ctx.arcTo(0, h, 0, 0, r);
  ctx.arcTo(0, 0, w, 0, r);
  ctx.closePath();
};

let placeholder: Promise<HTMLImageElement> | null = null;
const loadPlaceholder = () =>
  (placeholder ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(img);
    img.src = "/assets/ui/placeholder-photo.png";
  }));

/**
 * Each card drawn to its own canvas at `scale` × its design size — the
 * poster the WebGL card wears (Animations → «текстура — постер карточки»).
 */
const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export const drawCards = async (
  cards: HelixCard[],
  photos: (string | null)[],
  layout: CardLayout,
  scale: number,
): Promise<HTMLCanvasElement[]> => {
  await document.fonts.ready;
  const img = await loadPlaceholder();
  const c = palette();
  const sans = fontFamily("--font-inter", "sans-serif");
  const mono = fontFamily("--font-red-hat-mono", "monospace");
  const fillOf = (f: CardFill) => c[f === "surface" ? "surface" : f];
  const shots = await Promise.all(photos.map((src) => (src ? loadImage(src) : Promise.resolve(null))));

  return cards.map((card, k) => {
    const w = layout.width(k);
    const h = layout.height;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return canvas;
    ctx.scale(scale, scale);
    // Corner radius scales with the card: ~16 on the 176-tall desktop cards, ~9 on the 96-tall phone ones.
    roundRect(ctx, w, h, Math.round(h * CORNER));
    ctx.clip();

    const label = (text: string, x: number, y: number, color: string) => {
      ctx.font = `500 14px ${mono}`;
      ctx.letterSpacing = "0.56px";
      ctx.fillStyle = color;
      cssLine(ctx, text.toUpperCase(), x, y, 21);
    };

    const shot = shots[k];
    if (card.kind === "photo") {
      if (shot) {
        ctx.drawImage(shot, 0, 0, w, h);
      } else {
        ctx.fillStyle = c.surface;
        ctx.fillRect(0, 0, w, h);
        const size = layout.photo;
        ctx.globalCompositeOperation = "multiply";
        if (img.naturalWidth) ctx.drawImage(img, (w - size) / 2, (h - size) / 2, size, size);
        ctx.globalCompositeOperation = "source-over";
      }
      ctx.font = `500 12px ${sans}`;
      ctx.letterSpacing = "0px";
      const caption = card.caption;
      const tw = Math.min(ctx.measureText(caption).width + 16, w - 16);
      ctx.fillStyle = c.paper;
      ctx.beginPath();
      ctx.roundRect(8, h - 32, tw, 22, 6);
      ctx.fill();
      ctx.fillStyle = c.ink;
      cssLine(ctx, caption, 16, h - 30, 18);
      return canvas;
    }

    if (card.kind === "quote") {
      ctx.fillStyle = fillOf(card.fill);
      ctx.fillRect(0, 0, w, h);
      const ink = c[TEXT_ON[card.fill]];
      const pad = layout.textX;
      const quoteSize = h >= 160 ? 13 : h >= 120 ? 12 : 11;
      const quoteLine = quoteSize + 3;
      const nameH = 30;
      ctx.font = `500 ${quoteSize}px ${sans}`;
      ctx.letterSpacing = "0px";
      ctx.fillStyle = ink;
      const maxLines = Math.max(2, Math.floor((h - pad - nameH - 6) / quoteLine));
      const lines = fitLines(ctx, `“${card.quote}”`, w - pad * 2, maxLines);
      lines.forEach((line, i) => cssLine(ctx, line, pad, pad + i * quoteLine, quoteLine));

      const cy = h - pad - 4;
      ctx.beginPath();
      ctx.arc(pad + 9, cy - 8, 9, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
      ctx.fillStyle = TEXT_ON[card.fill] === "ink" ? c.paper : c.ink;
      ctx.font = `600 8px ${sans}`;
      ctx.textAlign = "center";
      cssLine(ctx, card.initials, pad + 9, cy - 14, 12);
      ctx.textAlign = "left";
      ctx.fillStyle = ink;
      ctx.font = `500 12px ${sans}`;
      cssLine(ctx, card.name, pad + 24, cy - 18, 14);
      ctx.font = `500 10px ${mono}`;
      ctx.letterSpacing = "0.4px";
      const maxTopic = w - pad - 24 - pad;
      let topic = card.topic.toUpperCase();
      if (ctx.measureText(topic).width > maxTopic) {
        while (topic.length > 1 && ctx.measureText(`${topic}…`).width > maxTopic) topic = topic.slice(0, -1);
        topic = `${topic.trimEnd()}…`;
      }
      cssLine(ctx, topic, pad + 24, cy - 6, 12);
      return canvas;
    }

    if (card.kind === "stat") {
      ctx.fillStyle = fillOf(card.fill);
      ctx.fillRect(0, 0, w, h);
      const ink = c[TEXT_ON[card.fill]];
      const pad = layout.textX;
      ctx.font = `500 13px ${sans}`;
      ctx.letterSpacing = "0px";
      const captionLines = fitLines(ctx, card.label, w - pad * 2, 2);
      const captionH = captionLines.length * 16;
      const starH = card.stars ? 18 : 0;
      let size = Math.min(layout.letterSize, h - pad * 2 - captionH - starH - 8);
      const fontOf = (n: number) => `600 ${n}px ${sans}`;
      ctx.font = fontOf(size);
      ctx.letterSpacing = `${-0.04 * size}px`;
      while (size > 22 && ctx.measureText(card.value).width > w - pad * 2) {
        size -= 2;
        ctx.font = fontOf(size);
        ctx.letterSpacing = `${-0.04 * size}px`;
      }
      ctx.fillStyle = ink;
      cssLine(ctx, card.value, pad, pad, size);
      if (card.stars) {
        const r = 5;
        let x = pad + r;
        const y = pad + size + 10;
        ctx.fillStyle = ink;
        for (let i = 0; i < 5; i++) {
          drawStar(ctx, x, y, r, r * 0.42);
          x += r * 2.5;
        }
      }
      ctx.font = `500 13px ${sans}`;
      ctx.letterSpacing = "0px";
      ctx.fillStyle = ink;
      const top = h - layout.bottomPad - captionH;
      captionLines.forEach((line, i) => cssLine(ctx, line, pad, top + i * 16, 16));
      return canvas;
    }

    ctx.fillStyle = fillOf(card.fill);
    ctx.fillRect(0, 0, w, h);
    const ink = c[TEXT_ON[card.fill]];
    label(layout.shortLabels ? card.label.split(" ")[0] : card.label, layout.labelPad, layout.labelPad, ink);

    if (card.kind === "post") {
      if (!layout.titles) return canvas;
      ctx.font = `500 ${layout.titleSize}px ${sans}`;
      ctx.letterSpacing = `${-0.01 * layout.titleSize}px`;
      ctx.fillStyle = ink;

      const lines = wrap(ctx, card.title, layout.titleWidth(w));
      const top = h - layout.bottomPad - lines.length * layout.titleLine;
      lines.forEach((line, i) => cssLine(ctx, line, layout.textX, top + layout.titleLine * i, layout.titleLine));
      return canvas;
    }

    ctx.font = `600 ${layout.letterSize}px ${sans}`;
    ctx.letterSpacing = `${-0.05 * layout.letterSize}px`;
    ctx.fillStyle = ink;
    // H1 box (line = size) anchored to the bottom.
    cssLine(ctx, card.letter, layout.textX, h - layout.bottomPad - layout.letterSize, layout.letterSize);
    return canvas;
  });
};
