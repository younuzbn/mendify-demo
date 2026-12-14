"use client";

// 📖 Docs: obsidian/frontend/home-blocks.md → "Puzzle"

import { animated, useSpring } from "@react-spring/web";
import { useEffect, useRef } from "react";

import { isPhoto, type PuzzlePiece, type puzzleData } from "@/data/mocks/puzzle";
import { useMotionOff } from "@/hooks/use-motion-off";
import { subscribeToTicker } from "@/lib/animation/ticker";

import { shapePath, TPL, ctaTabPath, type Feat } from "./geometry";

type Content = typeof puzzleData;

const SVGNS = "http://www.w3.org/2000/svg";
const svgEl = (tag: string, attrs: Record<string, string> = {}) => {
  const el = document.createElementNS(SVGNS, tag);
  for (const key of Object.keys(attrs)) el.setAttribute(key, attrs[key]);
  return el;
};

type Chan = { x: number; v: number; t: number; k: number; c: number };
const Ch = (x: number, k = 170, c = 26): Chan => ({ x, v: 0, t: x, k, c });

const stepCh = (q: Chan, dt: number) => {
  const n = Math.max(1, Math.ceil(dt * 240));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    q.v += (-q.k * (q.x - q.t) - q.c * q.v) * h;
    q.x += q.v * h;
  }
  if (Math.abs(q.v) < 1e-3 && Math.abs(q.x - q.t) < 1e-3) {
    q.x = q.t;
    q.v = 0;
    return false;
  }
  return true;
};

const aim = (q: Chan, t: number, kc?: [number, number]) => {
  q.t = t;
  if (kc) {
    q.k = kc[0];
    q.c = kc[1];
  }
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const FLY_Y = 80;
const FLY_TILT = 8;
const FLY_SCALE = 1.04;
const KNOB_FLEX = 3;
const HOVER_LIFT = 6;
const HOVER_TILT = 1.5;
const LOOP_MS = 4000;
const LOOP_LIFT = 9;
const ORBIT_MS = 7000;
const ORBIT_X = 26;
const ORBIT_Y = 16;
const STAGGER = 170;

type Spec = { tpl: "A" | "B"; at: number; sg: number; k: number }[];

const featsOf = (spec: Spec[], flex: number): Feat[][] =>
  spec.map((side) =>
    side.map((e) => ({
      ...e,
      df: 1 + (flex * KNOB_FLEX) / TPL[e.tpl].depth,
      wf: 1 + flex * 0.06,
    })),
  );

const FILL = { tomato: "var(--tomato)", blue: "var(--blue)", pink: "var(--pink)" } as const;

const TEXT: Record<"tomato" | "blue" | "pink", string> = {
  tomato: "var(--inverse)",
  blue: "var(--inverse)",
  pink: "var(--foreground)",
};

/**
 * The jigsaw, mounted into `host`. Springs, the share piece and the cover
 * loop live here; reduced motion and the robot form get the wall already
 * assembled and nothing moving.
 */
const mountWall = (host: HTMLElement, progress: HTMLElement, content: Content, motionOff: boolean) => {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const colsMq = window.matchMedia("(max-width: 1023px)");
  const oneMq = window.matchMedia("(max-width: 767px)");

  host.replaceChildren();
  host.className = "relative mx-auto w-full max-w-[78.75rem]";
  host.setAttribute("role", "list");
  host.setAttribute("aria-label", content.wallLabel);

  const ghostSvg = svgEl("svg", { class: "pointer-events-none absolute left-0 top-0 overflow-visible", "aria-hidden": "true" });
  const hint = document.createElement("p");
  hint.className = "pointer-events-none absolute z-0 m-0 flex items-center justify-center text-center font-sans text-title-m font-medium opacity-55";
  hint.textContent = content.hint;
  host.append(ghostSvg, hint);

  type Body = {
    i: number;
    def: PuzzlePiece;
    el: HTMLElement;
    svg: SVGSVGElement;
    fill: SVGPathElement;
    edge: SVGPathElement;
    img: SVGImageElement | null;
    clip: SVGPathElement | null;
    ghost: SVGPathElement;
    quote: HTMLElement | null;
    chip: HTMLElement | null;
    state: "waiting" | "queued" | "flying" | "placed";
    hover: boolean;
    nudging: boolean;
    sign: number;
    inView: boolean;
    c: { tx: Chan; ty: Chan; rot: Chan; sc: Chan; lift: Chan; flex: Chan; op: Chan };
    g: { x: number; y: number; w: number; h: number; spec: Spec[] };
    lastF: number;
    lastL: number;
    z: number;
    paint: () => void;
    timers: number[];
  };

  const pieces: Body[] = content.pieces.map((def, i) => {
    const el = document.createElement(isPhoto(def) ? "div" : "figure");
    el.className = "absolute z-[1] m-0";
    el.style.pointerEvents = "none";
    el.setAttribute("role", "listitem");
    const svg = svgEl("svg", { class: "absolute block overflow-visible", "aria-hidden": "true" }) as SVGSVGElement;
    const fill = svgEl("path") as SVGPathElement;
    const edge = svgEl("path", { fill: "none", stroke: "var(--foreground)", "stroke-width": "1" }) as SVGPathElement;
    fill.style.pointerEvents = "visiblePainted";
    edge.style.pointerEvents = "none";
    let img: SVGImageElement | null = null;
    let clip: SVGPathElement | null = null;
    let quote: HTMLElement | null = null;
    let chip: HTMLElement | null = null;
    if (isPhoto(def)) {
      fill.setAttribute("fill", `var(--${def.under})`);
      const id = `pw-clip-${def.key}`;
      const defs = svgEl("defs");
      clip = svgEl("path") as SVGPathElement;
      const cp = svgEl("clipPath", { id });
      cp.appendChild(clip);
      defs.appendChild(cp);
      img = svgEl("image", { href: def.photo, preserveAspectRatio: "xMidYMid slice" }) as SVGImageElement;
      img.setAttribute("clip-path", `url(#${id})`);
      svg.append(defs, fill, img, edge);
      el.setAttribute("aria-label", def.alt);
      chip = document.createElement("span");
      chip.className = "pointer-events-auto absolute rounded-full bg-background px-3 py-1 font-sans text-body-s font-medium text-foreground";
      chip.textContent = def.chip;
      el.append(svg, chip);
    } else {
      fill.setAttribute("fill", FILL[def.fill]);
      svg.append(fill, edge);
      el.style.color = TEXT[def.fill];
      quote = document.createElement("div");
      quote.className = "pointer-events-auto absolute flex flex-col gap-3 font-sans text-body-s leading-normal";
      const quoteText = document.createElement("p");
      quoteText.className = "m-0";
      quoteText.textContent = def.quote;
      const name = document.createElement("span");
      name.className = "font-medium";
      name.textContent = def.name;
      const role = document.createElement("span");
      role.className = "opacity-75";
      role.textContent = def.role;
      const cap = document.createElement("span");
      cap.className = "flex flex-col";
      cap.append(name, role);
      quote.append(quoteText, cap);
      el.setAttribute("aria-label", `${def.quote} — ${def.name}, ${def.role}`);
      el.append(svg, quote);
    }
    host.appendChild(el);
    const ghost = svgEl("path", { fill: "none", stroke: "var(--foreground)", "stroke-opacity": "0.35", "stroke-width": "2" }) as SVGPathElement;
    ghostSvg.appendChild(ghost);
    const body: Body = {
      i,
      def,
      el,
      svg,
      fill,
      edge,
      img,
      clip,
      ghost,
      quote,
      chip,
      state: motionOff ? "placed" : "waiting",
      hover: false,
      nudging: false,
      sign: i % 2 ? 1 : -1,
      inView: false,
      c: { tx: Ch(0), ty: Ch(0), rot: Ch(0), sc: Ch(1), lift: Ch(0), flex: Ch(0), op: Ch(1, 400, 40) },
      g: { x: 0, y: 0, w: 0, h: 0, spec: [] },
      lastF: Number.NaN,
      lastL: Number.NaN,
      z: 1,
      paint: () => undefined,
      timers: [],
    };
    return body;
  });

  const slotGhost = svgEl("path", { fill: "none", stroke: "var(--foreground)", "stroke-opacity": "0.35", "stroke-width": "2" }) as SVGPathElement;
  ghostSvg.appendChild(slotGhost);

  const share = document.createElement("a");
  share.className = "absolute left-0 top-0 z-[6] text-foreground no-underline outline-none";
  share.href = content.share.href;
  share.style.width = "0";
  share.style.height = "0";
  share.style.pointerEvents = "none";
  share.setAttribute("role", "listitem");
  share.setAttribute("aria-label", `${content.share.label} — ${content.share.sub}`);
  const shareSvg = svgEl("svg", { class: "absolute block overflow-visible", "aria-hidden": "true" }) as SVGSVGElement;
  const shareRing = svgEl("path", { fill: "none", stroke: "var(--foreground)", "stroke-width": "0" }) as SVGPathElement;
  const shareBody = svgEl("path", { fill: "var(--pink)" }) as SVGPathElement;
  shareBody.style.pointerEvents = "visiblePainted";
  shareBody.style.cursor = "pointer";
  const shareEdge = svgEl("path", { fill: "none", stroke: "var(--foreground)", "stroke-width": "1", "stroke-opacity": "0" }) as SVGPathElement;
  shareSvg.append(shareRing, shareBody, shareEdge);
  const shareLbl = document.createElement("span");
  shareLbl.className = "pointer-events-auto absolute left-0 top-0 flex cursor-pointer flex-col whitespace-nowrap font-sans";
  const sl = document.createElement("span");
  sl.className = "text-body-m font-medium";
  sl.textContent = content.share.label;
  const ss = document.createElement("span");
  ss.className = "text-body-s opacity-70";
  ss.textContent = content.share.sub;
  shareLbl.append(sl, ss);
  share.append(shareSvg, shareLbl);
  host.appendChild(share);

  const byKey = Object.fromEntries(pieces.map((b) => [b.def.key, b]));
  let s = 1;
  const G: {
    mode: "grid" | "column";
    slot: { x: number; y: number; w: number; h: number; spec: Spec[]; knob: number | null; hintTop: number | null };
    share: { k: number; rot: number; rest: { x: number; y: number }; lblX: number };
  } = {
    mode: "grid",
    slot: { x: 0, y: 0, w: 0, h: 0, spec: [], knob: null, hintTop: null },
    share: { k: 1, rot: -4, rest: { x: 0, y: 0 }, lblX: 0 },
  };

  const shadow = (L: number) => {
    const y = (2 + 22 * L) * s;
    const blur = (4 + 36 * L) * s;
    const a = 0.08 + 0.14 * L;
    return `drop-shadow(0 ${y.toFixed(2)}px ${blur.toFixed(2)}px rgba(17, 17, 17, ${a.toFixed(3)}))`;
  };

  const piecePath = (b: Body) => {
    const d = shapePath(b.g.w, b.g.h, featsOf(b.g.spec, b.c.flex.x));
    b.fill.setAttribute("d", d);
    b.edge.setAttribute("d", d);
    b.clip?.setAttribute("d", d);
  };

  const paintPiece = (b: Body) => {
    const c = b.c;
    b.el.style.transform = `translate3d(${c.tx.x.toFixed(2)}px, ${c.ty.x.toFixed(2)}px, 0) rotate(${c.rot.x.toFixed(3)}deg) scale(${c.sc.x.toFixed(4)})`;
    b.el.style.opacity = clamp(c.op.x, 0, 1).toFixed(3);
    const L = Math.max(0, c.lift.x);
    if (Math.abs(L - b.lastL) > 0.002 || Number.isNaN(b.lastL)) {
      b.svg.style.filter = shadow(L);
      b.lastL = L;
    }
    if (Math.abs(c.flex.x - b.lastF) > 0.002 || Number.isNaN(b.lastF)) {
      piecePath(b);
      b.lastF = c.flex.x;
    }
    const z = b.state === "flying" || b.hover || b.nudging || L > 0.01 ? 3 : 1;
    if (z !== b.z) {
      b.el.style.zIndex = String(z);
      b.z = z;
    }
  };
  pieces.forEach((b) => {
    b.paint = () => paintPiece(b);
  });

  const active = new Set<{ paint: () => void; pre?: (dt: number) => void; keep?: () => boolean; moving?: boolean; c: Record<string, Chan> }>();
  let subscribed = false;
  let unsub = () => undefined as void;
  let dash = 0;
  let tickLast = 0;
  let visible = false;
  let hidden = document.hidden;

  const SH = {
    c: { cx: Ch(0), cy: Ch(0), rot: Ch(-4), m: Ch(0) },
    mode: "rest" as "rest" | "orbit" | "follow" | "snap",
    phase: 0,
    px: 0,
    py: 0,
    lastM: Number.NaN,
    paint: () => undefined as void,
    pre: (_dt: number) => undefined as void,
    keep: () => false,
    moving: false,
  };

  const needDash = () => visible && !hidden && !motionOff && SH.c.m.x < 0.98;

  const ensure = () => {
    if (subscribed || motionOff) return;
    subscribed = true;
    unsub = subscribeToTicker((now) => {
      const dt = Math.min((now - (tickLast || now)) / 1000 || 1 / 60, 1 / 20);
      tickLast = now;
      for (const b of active) {
        b.pre?.(dt);
        let moving = false;
        for (const key of Object.keys(b.c)) if (stepCh(b.c[key], dt)) moving = true;
        b.moving = moving;
        b.paint();
        if (!moving && !b.keep?.()) active.delete(b);
      }
      if (needDash()) {
        const period = 16 * Math.max(1, s);
        dash = (dash + (period * dt) / 1.6) % period;
        slotGhost.setAttribute("stroke-dashoffset", String(-dash));
      }
      if (active.size === 0 && !needDash()) {
        unsub();
        subscribed = false;
      }
    }, () => 0);
  };

  const wake = (b: { paint: () => void; c: Record<string, Chan> }) => {
    if (motionOff) {
      for (const key of Object.keys(b.c)) {
        b.c[key].x = b.c[key].t;
        b.c[key].v = 0;
      }
      b.paint();
      return;
    }
    active.add(b);
    ensure();
  };

  let rest = { x: 0, y: 0 };
  let slotC = { x: 0, y: 0 };

  SH.paint = () => {
    const c = SH.c;
    const m = c.m.x;
    const mm = clamp(m, 0, 1);
    const k = G.share.k;
    const sl = G.slot;
    const w = lerp(220 * k, sl.w, m);
    const h = lerp(96 * k, sl.h, m);
    if (Math.abs(m - SH.lastM) > 0.0005 || Number.isNaN(SH.lastM)) {
      let top: Feat[];
      let left: Feat[];
      if (G.mode === "grid") {
        top = [{ tpl: "A", at: 0.5, sg: -1, k, df: lerp(12, 46, mm) / 46, wf: lerp(52 / 69, 1, mm) }];
        left = [{ tpl: "A", at: 0.5, sg: -1, k, df: mm, wf: 1 }];
      } else {
        top = [
          { tpl: "A", at: 0.5, sg: -1, k, df: ((1 - mm) * 12) / 46, wf: 52 / 69 },
          { tpl: "B", at: sl.knob ?? 0.5, sg: -1, k: 1, df: mm, wf: 1 },
        ];
        left = [];
      }
      const d = shapePath(w, h, [top, [], [], left], lerp(16, 0, mm) * k);
      shareBody.setAttribute("d", d);
      shareRing.setAttribute("d", d);
      shareEdge.setAttribute("d", d);
      shareSvg.setAttribute("width", (w + 8).toFixed(2));
      shareSvg.setAttribute("height", (h + 8).toFixed(2));
      shareSvg.setAttribute("viewBox", `-4 -4 ${(w + 8).toFixed(2)} ${(h + 8).toFixed(2)}`);
      shareEdge.style.strokeOpacity = mm.toFixed(3);
      slotGhost.style.opacity = (1 - mm).toFixed(3);
      const L = 1 - mm;
      shareSvg.style.filter = `drop-shadow(0 ${((2 + 14 * L) * k).toFixed(2)}px ${((4 + 24 * L) * k).toFixed(2)}px rgba(17, 17, 17, ${(0.08 + 0.12 * L).toFixed(3)}))`;
      shareLbl.style.transform = `translate(${lerp(24 * k, G.share.lblX, mm).toFixed(2)}px, ${lerp(29 * k, (h - shareLbl.offsetHeight) / 2, mm).toFixed(2)}px)`;
      SH.lastM = m;
    }
    share.style.transformOrigin = `${(w / 2).toFixed(2)}px ${(h / 2).toFixed(2)}px`;
    share.style.transform = `translate3d(${(c.cx.x - w / 2).toFixed(2)}px, ${(c.cy.x - h / 2).toFixed(2)}px, 0) rotate(${c.rot.x.toFixed(3)}deg)`;
  };
  SH.pre = (dt) => {
    const c = SH.c;
    if (SH.mode === "orbit") {
      SH.phase += (dt * 2 * Math.PI) / (ORBIT_MS / 1000);
      c.cx.t = rest.x + Math.cos(SH.phase) * ORBIT_X * s;
      c.cy.t = rest.y + Math.sin(SH.phase) * ORBIT_Y * s;
      c.rot.t = G.share.rot + 2 * Math.sin(SH.phase);
    } else if (SH.mode === "follow") {
      c.rot.t = G.share.rot + clamp(c.cx.v / (100 * s), -6, 6);
    }
  };
  SH.keep = () => SH.mode === "orbit";

  const setShareMode = (mode: typeof SH.mode, force = false) => {
    if (mode === SH.mode && !force && mode !== "follow") return;
    const prev = SH.mode;
    SH.mode = mode;
    const c = SH.c;
    if (mode === "snap") {
      aim(c.cx, slotC.x, [210, 22]);
      aim(c.cy, slotC.y, [210, 22]);
      aim(c.rot, 0, [210, 22]);
      aim(c.m, 1, [210, 22]);
    } else if (mode === "follow") {
      aim(c.cx, SH.px, [280, 60]);
      aim(c.cy, SH.py, [280, 60]);
      aim(c.m, 0, [210, 26]);
      c.cx.k = c.cy.k = 280;
      c.cx.c = c.cy.c = 60;
    } else if (mode === "orbit") {
      if (prev !== "orbit") SH.phase = Math.atan2((c.cy.x - rest.y) / ORBIT_Y, (c.cx.x - rest.x) / ORBIT_X) || 0;
      for (const key of ["cx", "cy", "rot"] as const) {
        c[key].k = 120;
        c[key].c = 26;
      }
      aim(c.m, 0, [210, 26]);
    } else {
      aim(c.cx, rest.x, [120, 20]);
      aim(c.cy, rest.y, [120, 20]);
      aim(c.rot, G.share.rot, [120, 20]);
      aim(c.m, 0, [210, 26]);
    }
    wake(SH);
  };

  const specOf = (edges: number[]) => edges.map((sg) => (sg ? [{ tpl: "A" as const, at: 0.5, sg, k: s }] : []));

  const placeQuote = (b: Body) => {
    if (!b.quote) return;
    if (G.mode !== "grid") {
      b.quote.style.left = "1.5rem";
      b.quote.style.top = "3.25rem";
      b.quote.style.width = "calc(100% - 3rem)";
      return;
    }
    const box =
      s >= 0.9
        ? { left: 64 * s, top: 40 * s, width: 292 * s }
        : (
            {
              anjana: { left: 38, top: 16, width: 254 },
              couple: { left: 36, top: 44, width: 256 },
              meera: { left: 49, top: 23, width: 252 },
            } as Record<string, { left: number; top: number; width: number }>
          )[b.def.key] ?? { left: 38, top: 16, width: 254 };
    b.quote.style.left = `${box.left}px`;
    b.quote.style.top = `${box.top}px`;
    b.quote.style.width = `${box.width}px`;
  };

  const layout = () => {
    G.mode = colsMq.matches ? "column" : "grid";
    if (G.mode === "grid") {
      s = host.clientWidth / 1260;
      const cw = 420 * s;
      const ch = 250 * s;
      pieces.forEach((b) => {
        b.g = { x: b.def.col * cw, y: b.def.row * ch, w: cw, h: ch, spec: specOf(b.def.edges) };
      });
      G.slot = {
        x: content.slot.col * cw,
        y: content.slot.row * ch,
        w: cw,
        h: ch,
        spec: specOf(content.slot.edges),
        knob: null,
        hintTop: null,
      };
      const a = (4 * Math.PI) / 180;
      G.share = {
        k: s,
        rot: -4,
        rest: {
          x: (1058 + 110 * Math.cos(a) + 48 * Math.sin(a)) * s,
          y: (388 - 110 * Math.sin(a) + 48 * Math.cos(a)) * s,
        },
        lblX: 64 * s,
      };
      host.style.height = `${500 * s}px`;
    } else {
      s = 0.78;
      const one = oneMq.matches;
      const gap = 20;
      const W = host.clientWidth;
      const colW = one ? W : (W - gap) / 2;
      const cols = one ? [content.columns.one] : content.columns.two;
      const photoH = one ? 236 : 260;
      const slotH = one ? 200 : 210;
      let bottom = 0;
      cols.forEach((col, ci) => {
        let y = 0;
        let prev: number | null = null;
        col.keys.forEach((key, i) => {
          const last = i === col.keys.length - 1;
          const knob = last ? null : col.knobs[i];
          const spec: Spec[] = [
            prev == null ? [] : [{ tpl: "B", at: prev, sg: -1, k: 1 }],
            [],
            knob == null ? [] : [{ tpl: "B", at: knob, sg: 1, k: 1 }],
            [],
          ];
          const x = ci * (colW + gap);
          if (key === "slot") {
            G.slot = { x, y, w: colW, h: slotH, spec, knob: prev, hintTop: one ? 56 : 60 };
            y += slotH;
          } else {
            const b = byKey[key];
            b.el.style.width = `${colW}px`;
            const h = b.img ? photoH : Math.round((52 + (b.quote?.offsetHeight ?? 80) + 32) * 2) / 2;
            b.g = { x, y, w: colW, h, spec };
            y += h;
          }
          prev = knob;
        });
        bottom = Math.max(bottom, y);
      });
      const oneCol = oneMq.matches;
      const p0 = oneCol ? [154.4, 101.1] : [158.4, 111.1];
      const a = (4 * Math.PI) / 180;
      const hw = 85.8;
      const hh = 37.45;
      G.share = {
        k: 0.78,
        rot: 4,
        rest: {
          x: G.slot.x + p0[0] + hw * Math.cos(a) - hh * Math.sin(a),
          y: G.slot.y + p0[1] + hw * Math.sin(a) + hh * Math.cos(a),
        },
        lblX: 24,
      };
      host.style.height = `${bottom + (oneCol ? 38 : 0)}px`;
    }

    ghostSvg.setAttribute("width", String(host.clientWidth));
    ghostSvg.setAttribute("height", String(host.clientHeight));
    ghostSvg.setAttribute("viewBox", `0 0 ${host.clientWidth} ${host.clientHeight}`);
    const k = Math.max(1, s);
    const pads = (spec: Spec[]) => spec.map((side) => Math.max(4, ...side.filter((e) => e.sg > 0).map((e) => (TPL[e.tpl].depth + 6) * e.k), 0));

    pieces.forEach((b) => {
      const g = b.g;
      Object.assign(b.el.style, { left: `${g.x}px`, top: `${g.y}px`, width: `${g.w}px`, height: `${g.h}px` });
      const [pt, pr, pb, pl] = pads(g.spec);
      const W = g.w + pl + pr;
      const H = g.h + pt + pb;
      Object.assign(b.svg.style, { left: `${-pl}px`, top: `${-pt}px` });
      b.svg.setAttribute("width", String(W));
      b.svg.setAttribute("height", String(H));
      b.svg.setAttribute("viewBox", `${-pl} ${-pt} ${W} ${H}`);
      if (b.img && isPhoto(b.def)) {
        if (G.mode === "grid") {
          b.img.setAttribute("x", String(b.def.img.x * s));
          b.img.setAttribute("y", String(b.def.img.y * s));
          b.img.setAttribute("width", String(b.def.img.size * s));
          b.img.setAttribute("height", String(b.def.img.size * s));
        } else {
          b.img.setAttribute("x", "0");
          b.img.setAttribute("y", String(-g.w * (oneMq.matches ? 0.12 : 0.08)));
          b.img.setAttribute("width", String(g.w));
          b.img.setAttribute("height", String(g.w));
        }
      }
      if (b.chip) {
        if (G.mode === "grid") {
          b.chip.style.left = `${64 * s}px`;
          b.chip.style.top = `${181 * s}px`;
          b.chip.style.bottom = "auto";
        } else {
          b.chip.style.left = "1rem";
          b.chip.style.top = "auto";
          b.chip.style.bottom = "1rem";
        }
      }
      placeQuote(b);
      b.ghost.setAttribute("d", shapePath(g.w, g.h, featsOf(g.spec, 0), 0, g.x, g.y));
      b.ghost.setAttribute("stroke-dasharray", `${8 * k} ${8 * k}`);
      b.lastF = Number.NaN;
      b.lastL = Number.NaN;
      if (b.state === "waiting") b.c.ty.x = b.c.ty.t = FLY_Y * s;
      b.paint();
    });

    const sl = G.slot;
    slotGhost.setAttribute("d", shapePath(sl.w, sl.h, featsOf(sl.spec, 0), 0, sl.x, sl.y));
    slotGhost.setAttribute("stroke-dasharray", `${8 * k} ${8 * k}`);
    if (sl.hintTop == null) {
      Object.assign(hint.style, { left: `${sl.x}px`, top: `${sl.y}px`, width: `${sl.w}px`, height: `${sl.h}px` });
    } else {
      Object.assign(hint.style, { left: `${sl.x}px`, top: `${sl.y + sl.hintTop}px`, width: `${sl.w}px`, height: "auto" });
    }
    rest = G.share.rest;
    slotC = { x: sl.x + sl.w / 2, y: sl.y + sl.h / 2 };
    Object.assign(shareSvg.style, { left: "-4px", top: "-4px" });
    SH.lastM = Number.NaN;
    if (SH.mode === "rest" || SH.mode === "orbit") {
      const c = SH.c;
      c.cx.x = c.cx.t = rest.x;
      c.cy.x = c.cy.t = rest.y;
      c.cx.v = c.cy.v = 0;
      c.rot.x = c.rot.t = G.share.rot;
      if (SH.mode === "orbit" && G.mode !== "grid") SH.mode = "rest";
    }
    if (SH.mode === "snap") {
      SH.c.cx.x = SH.c.cx.t = slotC.x;
      SH.c.cy.x = SH.c.cy.t = slotC.y;
    }
    setShareMode(SH.mode, true);
    SH.paint();
    ensure();
  };

  let placed = motionOff ? pieces.length : 0;
  const setProgress = (n: number) => {
    progress.textContent = content.progress.replace("{n}", String(n));
  };
  setProgress(placed);

  const queue: Body[] = [];
  let qTimer = 0;
  let lastLaunch = -1e9;
  let loopT = 0;
  let nudgeIx = 0;
  let touched = false;
  let hoverWall = false;
  let focusWall = false;
  let focusShare = false;
  let tapSnap = false;
  let lastPointer = "mouse";

  const later = (b: Body, fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    b.timers.push(id);
    return id;
  };

  const pulse = (b: Body, amt = 1) => {
    aim(b.c.flex, amt, [180, 12]);
    wake(b);
    later(b, () => {
      aim(b.c.flex, 0, [180, 12]);
      wake(b);
    }, 140);
  };

  const canLoop = () => !motionOff && !touched && visible && !hidden && !hoverWall && !focusWall && pieces.some((b) => b.state === "placed");

  const stopLoop = () => {
    window.clearTimeout(loopT);
    loopT = 0;
    if (SH.mode === "orbit") setShareMode("rest");
  };

  const runLoop = () => {
    window.clearTimeout(loopT);
    loopT = 0;
    if (!canLoop()) {
      if (SH.mode === "orbit") setShareMode("rest");
      return;
    }
    if (SH.mode === "rest" && G.mode === "grid") setShareMode("orbit");
    loopT = window.setTimeout(() => {
      loopT = 0;
      if (!canLoop()) return;
      const order = [4, 1, 3, 0, 2];
      const ok = pieces.filter((b) => b.state === "placed" && b.inView && !b.hover);
      for (let n = 0; n < order.length && ok.length; n++) {
        const b = pieces[order[nudgeIx++ % order.length]];
        if (ok.includes(b)) {
          nudge(b);
          break;
        }
      }
      runLoop();
    }, LOOP_MS);
  };

  const nudge = (b: Body) => {
    b.nudging = true;
    aim(b.c.ty, -LOOP_LIFT * s, [120, 14]);
    aim(b.c.rot, b.sign * 2, [120, 14]);
    aim(b.c.lift, 0.6, [120, 18]);
    pulse(b);
    wake(b);
    later(b, () => {
      pulse(b, 0.8);
      later(b, () => {
        aim(b.c.ty, 0, [180, 14]);
        aim(b.c.rot, 0, [180, 14]);
        aim(b.c.lift, 0, [160, 22]);
        wake(b);
        later(b, () => {
          b.nudging = false;
          pulse(b, 0.7);
        }, 220);
      }, 520);
    }, 520);
  };

  const endNudge = (b: Body) => {
    if (!b.nudging) return;
    b.nudging = false;
  };

  const land = (b: Body) => {
    b.state = "placed";
    b.ghost.style.opacity = "0";
    pulse(b);
    placed += 1;
    setProgress(placed);
    if (!loopT) runLoop();
  };

  const launch = (b: Body) => {
    b.state = "flying";
    aim(b.c.op, 1, [400, 40]);
    aim(b.c.ty, 0, [180, 20]);
    aim(b.c.rot, 0, [180, 12]);
    aim(b.c.sc, 1, [210, 22]);
    aim(b.c.lift, 0, [120, 20]);
    wake(b);
    later(b, () => land(b), 300);
  };

  const pump = () => {
    if (qTimer || !queue.length) return;
    const wait = Math.max(0, lastLaunch + STAGGER - performance.now());
    qTimer = window.setTimeout(() => {
      qTimer = 0;
      const b = queue.shift();
      if (b) {
        launch(b);
        lastLaunch = performance.now();
      }
      pump();
    }, wait);
  };

  const request = (b: Body) => {
    if (b.state !== "waiting") return;
    b.state = "queued";
    queue.push(b);
    queue.sort((x, y) => x.i - y.i);
    pump();
  };

  const lift = (b: Body, on: boolean) => {
    if (b.state !== "placed") return;
    if (on) {
      aim(b.c.ty, -HOVER_LIFT * s, [120, 14]);
      aim(b.c.rot, b.sign * HOVER_TILT, [120, 14]);
      aim(b.c.lift, 0.5, [120, 18]);
      pulse(b);
    } else {
      aim(b.c.ty, 0, [180, 16]);
      aim(b.c.rot, 0, [180, 16]);
      aim(b.c.lift, 0, [160, 22]);
    }
    wake(b);
  };

  pieces.forEach((b) => {
    b.el.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || !fine.matches || motionOff) return;
      b.hover = true;
      endNudge(b);
      lift(b, true);
    });
    b.el.addEventListener("pointerleave", () => {
      if (!b.hover) return;
      b.hover = false;
      lift(b, false);
    });
    b.el.addEventListener("click", () => {
      if (lastPointer === "mouse" || motionOff) return;
      touched = true;
      stopLoop();
      endNudge(b);
      lift(b, true);
      later(b, () => lift(b, false), 1200);
    });
  });

  const section = host.parentElement ?? host;
  const onPointerDown = (e: PointerEvent) => {
    lastPointer = e.pointerType;
  };
  const onPointerMove = (e: PointerEvent) => {
    lastPointer = e.pointerType;
    if (e.pointerType !== "mouse" || !fine.matches || !G.slot.w) return;
    const r = host.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const was = hoverWall;
    hoverWall = x > -40 && y > -40 && x < r.width + 40 && y < r.height + 40;
    if (was !== hoverWall) (hoverWall ? stopLoop : runLoop)();
    if (focusShare || tapSnap) return;
    const { x: sx, y: sy, w: sw, h: sh } = G.slot;
    const k = G.share.k;
    const inSlot = x > sx + 8 * k && x < sx + sw - 8 * k && y > sy + 8 * k && y < sy + sh - 8 * k;
    const near = x > sx - 0.45 * sw && x < sx + sw * 1.2 && y > sy - 0.45 * sh && y < sy + sh * 1.3;
    if (inSlot) setShareMode("snap");
    else if (near) {
      SH.px = x;
      SH.py = y + (96 * k) / 2 - 22 * k;
      setShareMode("follow");
    } else setShareMode(canLoop() ? "orbit" : "rest");
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverWall = false;
    if (!focusShare && !tapSnap) setShareMode("rest");
    runLoop();
  };
  section.addEventListener("pointerdown", onPointerDown);
  section.addEventListener("pointermove", onPointerMove);
  section.addEventListener("pointerleave", onPointerLeave);

  const onShareFocus = () => {
    if (share.matches(":focus-visible")) {
      focusShare = true;
      setShareMode("snap");
    }
  };
  const onShareBlur = () => {
    if (!focusShare) return;
    focusShare = false;
    setShareMode(canLoop() ? "orbit" : "rest");
  };
  const onShareClick = (e: MouseEvent) => {
    touched = true;
    stopLoop();
    if (lastPointer !== "mouse" && !tapSnap) {
      e.preventDefault();
      tapSnap = true;
      setShareMode("snap");
    }
  };
  share.addEventListener("focus", onShareFocus);
  share.addEventListener("blur", onShareBlur);
  share.addEventListener("click", onShareClick);

  const onDocDown = (e: PointerEvent) => {
    if (tapSnap && !share.contains(e.target as Node)) {
      tapSnap = false;
      setShareMode("rest");
    }
  };
  document.addEventListener("pointerdown", onDocDown);

  const onFocusIn = () => {
    focusWall = true;
    stopLoop();
  };
  const onFocusOut = (e: FocusEvent) => {
    if (!host.contains(e.relatedTarget as Node)) {
      focusWall = false;
      runLoop();
    }
  };
  host.addEventListener("focusin", onFocusIn);
  host.addEventListener("focusout", onFocusOut);
  const onClick = () => {
    touched = true;
    stopLoop();
  };
  section.addEventListener("click", onClick);
  const onVis = () => {
    hidden = document.hidden;
    if (hidden) stopLoop();
    else runLoop();
    ensure();
  };
  document.addEventListener("visibilitychange", onVis);

  layout();
  if (motionOff) {
    pieces.forEach((b) => {
      b.ghost.style.opacity = "0";
    });
    slotGhost.style.opacity = "0.35";
  } else {
    pieces.forEach((b) => {
      const c = b.c;
      c.op.x = c.op.t = 0;
      c.ty.x = c.ty.t = FLY_Y * s;
      c.rot.x = c.rot.t = b.sign * FLY_TILT * (0.75 + (0.25 * ((b.i * 7) % 4)) / 3);
      c.sc.x = c.sc.t = FLY_SCALE;
      c.lift.x = c.lift.t = 1;
      b.paint();
    });
  }

  const ro = new ResizeObserver(() => layout());
  ro.observe(host);
  const io = new IntersectionObserver(
    ([en]) => {
      visible = en.isIntersecting;
      if (visible) runLoop();
      else stopLoop();
      ensure();
    },
    { threshold: 0.2 },
  );
  io.observe(section);
  let pieceIo: IntersectionObserver | null = null;
  let seenIo: IntersectionObserver | null = null;
  if (!motionOff) {
    pieceIo = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const b = pieces.find((p) => p.el === en.target);
          if (b) {
            request(b);
            pieceIo?.unobserve(b.el);
          }
        }
      },
      { threshold: 0.35 },
    );
    pieces.forEach((b) => pieceIo?.observe(b.el));
    seenIo = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          const b = pieces.find((p) => p.el === en.target);
          if (b) b.inView = en.isIntersecting;
        }
      },
      { threshold: 0.6 },
    );
    pieces.forEach((b) => seenIo?.observe(b.el));
  }

  const onResizeMq = () => layout();
  colsMq.addEventListener("change", onResizeMq);
  oneMq.addEventListener("change", onResizeMq);

  return () => {
    window.clearTimeout(qTimer);
    window.clearTimeout(loopT);
    pieces.forEach((b) => b.timers.forEach((id) => window.clearTimeout(id)));
    unsub();
    ro.disconnect();
    io.disconnect();
    pieceIo?.disconnect();
    seenIo?.disconnect();
    colsMq.removeEventListener("change", onResizeMq);
    oneMq.removeEventListener("change", onResizeMq);
    section.removeEventListener("pointerdown", onPointerDown);
    section.removeEventListener("pointermove", onPointerMove);
    section.removeEventListener("pointerleave", onPointerLeave);
    section.removeEventListener("click", onClick);
    share.removeEventListener("focus", onShareFocus);
    share.removeEventListener("blur", onShareBlur);
    share.removeEventListener("click", onShareClick);
    document.removeEventListener("pointerdown", onDocDown);
    document.removeEventListener("visibilitychange", onVis);
    host.removeEventListener("focusin", onFocusIn);
    host.removeEventListener("focusout", onFocusOut);
  };
};

/** “Read all stories” — a tab grows out of the pill, the arrow slides into it. */
export const StoryCta = ({ href, label }: { href: string; label: string }) => {
  const motionOff = useMotionOff();
  const [{ s, slide }, api] = useSpring(() => ({ s: 0, slide: 0 }));
  const on = () => {
    if (motionOff) {
      api.start({ s: 1, slide: 1, immediate: true });
      return;
    }
    api.start({ s: 1 });
    window.setTimeout(() => api.start({ slide: 1 }), 40);
  };
  const off = () => api.start({ s: 0, slide: 0, immediate: motionOff });
  return (
    <a
      href={href}
      className="focus-ring relative inline-flex items-center gap-3 rounded-full bg-foreground py-3 pr-5 pl-6 font-sans text-body-m font-medium whitespace-nowrap text-background"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") on();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") off();
      }}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) on();
      }}
      onBlur={off}
    >
      {label}
      <animated.span aria-hidden className="block size-3" style={{ transform: slide.to((v) => `translateX(${v * 0.75}rem)`) }}>
        <svg viewBox="0 0 12 12" className="block size-full overflow-visible" fill="none">
          <path d="M1 6H11M11 6L7 2M11 6L7 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </animated.span>
      <animated.svg
        aria-hidden
        viewBox="0 0 26 30"
        className="pointer-events-none absolute top-1/2 left-[calc(100%-0.625rem)] block h-[1.875rem] w-[1.625rem] overflow-visible"
        style={{ transformOrigin: "15.385% 50%", transform: s.to((v) => `translateY(-50%) scale(${Math.max(0, v)})`) }}
      >
        <path d={ctaTabPath()} className="fill-foreground" />
      </animated.svg>
    </a>
  );
};

export const PuzzleWall = ({ content }: { content: Content }) => {
  const host = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLParagraphElement>(null);
  const motionOff = useMotionOff();

  useEffect(() => {
    const root = host.current;
    const line = progress.current;
    if (!root || !line) return;
    return mountWall(root, line, content, motionOff);
  }, [content, motionOff]);

  return (
    <div className="mt-stack">
      <div ref={host} />
      <div className="mt-stack flex flex-col justify-between gap-2 font-sans text-body-s opacity-60 md:flex-row">
        <p ref={progress} className="m-0 tabular-nums">
          {content.progress.replace("{n}", motionOff ? "5" : "0")}
        </p>
        <p className="m-0">{content.note}</p>
      </div>
    </div>
  );
};
