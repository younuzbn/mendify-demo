/**
 * Jigsaw outlines for the puzzle wall. The knob is the source piece
 * (46 px deep, neck 69 px, centred on the edge). A socket is the same
 * curve pulled inward.
 */

export type KnobTpl = "A" | "B";

export type Feat = {
  tpl: KnobTpl;
  /** 0–1 along the side. */
  at: number;
  /** 1 knob, −1 socket. */
  sg: number;
  /** Scale of the curve (the wall's scale, usually). */
  k: number;
  df: number;
  wf: number;
};

const KNOB = [
  [-16.1, 0, -13.8, 6.9, -20.7, 18.4],
  [-29.9, 34.5, -16.1, 46, 0, 46],
  [16.1, 46, 29.9, 34.5, 20.7, 18.4],
  [13.8, 6.9, 16.1, 0, 34.5, 0],
];

/** Stacked-column knob (768 / 390): neck 36, head 74, 35.9 deep. */
const KNOB_B_HALF: ReadonlyArray<readonly [number, number]> = [
  [18, 0], [18.27, 2.69], [19.05, 5.11], [20.26, 7.27], [21.8, 9.25], [23.6, 11.05],
  [25.55, 12.75], [27.6, 14.38], [29.64, 15.99], [31.6, 17.61], [33.39, 19.27],
  [34.92, 21.04], [36.14, 22.95], [36.92, 25.04], [37.2, 27.35], [36.11, 29.63],
  [33.07, 31.54], [28.42, 33.11], [22.45, 34.33], [15.5, 35.2], [7.91, 35.73], [0, 35.91],
];

const KNOB_B = KNOB_B_HALF.map(([u, d]) => [-u, d] as const).concat(KNOB_B_HALF.slice().reverse().slice(1));

export const TPL: Record<KnobTpl, { depth: number }> = {
  A: { depth: 46 },
  B: { depth: 35.91 },
};

const f = (n: number) => (Math.round(n * 100) / 100).toString();

/**
 * A rectangle with optional corner radius and one feature list per edge
 * (top, right, bottom, left).
 */
export const shapePath = (w: number, h: number, edges: Feat[][], r = 0, ox = 0, oy = 0): string => {
  const K = 0.5523;
  const sides = [
    { a: [r, 0], b: [w - r, 0], t: [1, 0], n: [0, -1], at: (q: number) => [q * w, 0], dir: 1 },
    { a: [w, r], b: [w, h - r], t: [0, 1], n: [1, 0], at: (q: number) => [w, q * h], dir: 1 },
    { a: [w - r, h], b: [r, h], t: [-1, 0], n: [0, 1], at: (q: number) => [q * w, h], dir: -1 },
    { a: [0, h - r], b: [0, r], t: [0, -1], n: [-1, 0], at: (q: number) => [0, q * h], dir: -1 },
  ];
  let d = `M${f(ox + r)} ${f(oy)}`;
  sides.forEach((S, i) => {
    const feats = (edges[i] ?? []).filter((e) => e.sg).sort((x, y) => (x.at - y.at) * S.dir);
    for (const e of feats) {
      const [mx, my] = S.at(e.at);
      const P = (u: number, dd: number) => {
        const uu = u * e.wf * e.k;
        const d2 = dd * e.sg * e.df * e.k;
        return `${f(ox + mx + S.t[0] * uu + S.n[0] * d2)} ${f(oy + my + S.t[1] * uu + S.n[1] * d2)}`;
      };
      if (e.tpl === "A") {
        d += ` L${P(-34.5, 0)}`;
        for (const c of KNOB) d += ` C${P(c[0], c[1])} ${P(c[2], c[3])} ${P(c[4], c[5])}`;
      } else {
        for (const [u, dd] of KNOB_B) d += ` L${P(u, dd)}`;
      }
    }
    d += ` L${f(ox + S.b[0])} ${f(oy + S.b[1])}`;
    if (r > 0.01) {
      const N = sides[(i + 1) % 4];
      d += ` C${f(ox + S.b[0] + S.t[0] * r * K)} ${f(oy + S.b[1] + S.t[1] * r * K)} ${f(ox + N.a[0] - N.t[0] * r * K)} ${f(oy + N.a[1] - N.t[1] * r * K)} ${f(ox + N.a[0])} ${f(oy + N.a[1])}`;
    }
  });
  return `${d} Z`;
};

/** The right-hand tab on “Read all stories”: the wall knob at 0.44, facing out. */
export const ctaTabPath = (): string => {
  const k = 0.44;
  const P = (u: number, d: number) => `${(4 + d * k).toFixed(2)} ${(15 + u * k).toFixed(2)}`;
  let d = `M0 ${(15 - 34.5 * k).toFixed(2)} L${P(-34.5, 0)}`;
  for (const c of KNOB) d += ` C${P(c[0], c[1])} ${P(c[2], c[3])} ${P(c[4], c[5])}`;
  return `${d} L0 ${(15 + 34.5 * k).toFixed(2)} Z`;
};
