// 📖 Docs: obsidian/frontend/home-blocks.md → "Offline Hill" · obsidian/frontend/webgl-scenes.md

import { useIntro } from "@/hooks/use-intro";
import { rootScale } from "@/lib/breakpoints";
import { createDrawGate, createFrameClock } from "@/lib/scene/per-frame";
import { releaseContext } from "@/lib/scene/webgl-context";

import { hillBridge } from "./bridge";
import { HILL_FRAME, HILL_SCREEN } from "./frame";
import { HILL_FS, HILL_VS } from "./shaders";
const GX = 48;
const GY = 28;
/** Cover scale of this photo on a 1440-wide frame (1440 / 1536). */
const COVER_AT_1440 = 0.9375;

const WIND = { radius: 240, amp: 11, gain: 1, tension: 120, friction: 5.5, breeze: 0.2, gust: 0.6, clouds: 5, seeds: 5 };
const TV = { ...HILL_SCREEN, collapseY: 0.02, noise: 1 };
const SCREEN = {
  zoom: 1.08,
  curve: 0.09,
  scanlines: 0.1,
  linePx: 3,
  vignette: 0.45,
  bloom: 0.35,
  skyTint: 0.35,
  spill: 0.22,
};
const NIGHT = { delayMs: 260, fallS: 2.8, riseS: 2.2, stars: 0.85, seedSpeed: 0.35 };

/** Plate colours live in globals.css. Read at mount so the shader stays on the tokens. */
const plateColor = (name: string): string => {
  const style = getComputedStyle(document.documentElement);
  let value = style.getPropertyValue(name).trim();
  const nested = /^var\((--[\w-]+)\)$/.exec(value);
  if (nested) value = style.getPropertyValue(nested[1]).trim();
  const body = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/.exec(value)?.[1];
  if (!body) throw new Error(name);
  if (body.length === 6) return `#${body}`;
  return `#${body[0]}${body[0]}${body[1]}${body[1]}${body[2]}${body[2]}`;
};

let golden: Look = { multiply: "", multiplyAlpha: 0.55, screen: "", screenAlpha: 0.15, glow: 0 };
let nightSky: Look = { multiply: "", multiplyAlpha: 0.9, screen: "", screenAlpha: 0, glow: 0 };
let groundHex = "";
let tubeGlow = "";
let spillHex = "";

const UNIFORMS = [
  "uImg", "uMask", "uWind", "uArea", "uOff", "uSize", "uDpr", "uT",
  "uAmp", "uBreeze", "uGust", "uCloud", "uMul", "uScr", "uGlowC", "uMulA", "uScrA", "uGlowA",
  "uScrC", "uScrH", "uScrR", "uSy", "uSx", "uDot", "uPow", "uDark", "uNoise",
  "uVid", "uVidFit", "uCurve", "uScan", "uLines", "uVig", "uBloom", "uSkyTint", "uSpill", "uSpillC", "uStars",
] as const;

type Uniform = (typeof UNIFORMS)[number];

interface Sky {
  mul: [number, number, number];
  mulA: number;
  scr: [number, number, number];
  scrA: number;
  glow: number;
  stars: number;
}

interface Look {
  multiply: string;
  multiplyAlpha: number;
  screen: string;
  screenAlpha: number;
  glow: number;
}

export interface HillMedia {
  hill: string;
  mask: string;
  video: string;
  poster: string;
}

export interface HillHandle {
  readonly canvas: HTMLCanvasElement;
  readonly gl: WebGLRenderingContext;
  setOffline(off: boolean): void;
  gust(x: number, y: number, dx: number, dy: number): void;
  frames(): number;
  isBroken(): boolean;
  dispose(): void;
}

const hex3 = (hex: string): [number, number, number] => {
  const body = /^#([0-9a-fA-F]{6})$/.exec(hex.trim())?.[1];
  if (!body) return [0, 0, 0];
  return [0, 2, 4].map((i) => parseInt(body.slice(i, i + 2), 16) / 255) as [number, number, number];
};

const toHex = (channels: number[]): string =>
  "#" + channels.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("");

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(src));
    image.src = src;
  });

const pot = (image: CanvasImageSource, w: number, h: number): HTMLCanvasElement => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2d");
  ctx.drawImage(image, 0, 0, w, h);
  return canvas;
};

interface Osc {
  x: number;
  v: number;
  target: number;
  k: number;
  c: number;
  step(dt: number): void;
  to(value: number): void;
  jump(value: number): void;
}

const osc = (from: number, k: number, c: number): Osc => {
  const s: Osc = {
    x: from,
    v: 0,
    target: from,
    k,
    c,
    step(dt) {
      const n = Math.max(1, Math.ceil(dt * 240));
      const h = dt / n;
      for (let i = 0; i < n; i++) {
        s.v += (-s.k * (s.x - s.target) - s.c * s.v) * h;
        s.x += s.v * h;
      }
      if (Math.abs(s.v) < 1e-3 && Math.abs(s.x - s.target) < 1e-4) {
        s.x = s.target;
        s.v = 0;
      }
    },
    to(value) {
      s.target = value;
    },
    jump(value) {
      s.x = s.target = value;
      s.v = 0;
    },
  };
  return s;
};

const skyOf = (look: Look, stars: number): Sky => ({
  mul: hex3(look.multiply),
  mulA: look.multiplyAlpha,
  scr: hex3(look.screen),
  scrA: look.screenAlpha,
  glow: look.glow,
  stars,
});

const lerpSky = (a: Sky, b: Sky, t: number): Sky => {
  const l = (x: number, y: number) => x + (y - x) * t;
  return {
    mul: [l(a.mul[0], b.mul[0]), l(a.mul[1], b.mul[1]), l(a.mul[2], b.mul[2])],
    mulA: l(a.mulA, b.mulA),
    scr: [l(a.scr[0], b.scr[0]), l(a.scr[1], b.scr[1]), l(a.scr[2], b.scr[2])],
    scrA: l(a.scrA, b.scrA),
    glow: l(a.glow, b.glow),
    stars: l(a.stars, b.stars),
  };
};

/** The phone's ground is the tinted grass. Re-tint it when night falls. */
const groundFor = (p: Sky): number[] => {
  const base = hex3(groundHex);
  const g = skyOf(golden, 0);
  return base.map((v, i) => {
    const m = (v - g.scrA * g.scr[i]) / (1 - g.scrA * g.scr[i]);
    const bare = m / (1 - g.mulA + g.mulA * g.mul[i]);
    let c = bare * (1 - p.mulA + p.mulA * p.mul[i]);
    c = c * (1 - p.scrA * p.scr[i]) + p.scrA * p.scr[i];
    return c;
  });
};

const SEEDS = [
  { a: [0.26, 0.66], b: [0.74, 0.33], ph: 0, s: 1, rot: -24 },
  { a: [0.52, 0.72], b: [0.95, 0.4], ph: 0.36, s: 0.82, rot: -18 },
  { a: [0.06, 0.8], b: [0.48, 0.5], ph: 0.68, s: 0.92, rot: -30 },
  { a: [0.6, 0.5], b: [1.02, 0.26], ph: 0.18, s: 0.7, rot: -12 },
  { a: [0.16, 0.58], b: [0.62, 0.3], ph: 0.84, s: 0.76, rot: -20 },
  { a: [0.36, 0.76], b: [0.86, 0.52], ph: 0.52, s: 0.66, rot: -26 },
];

const seedSvg = (): string => {
  let rays = "";
  for (let i = 0; i < 13; i++) {
    const a = ((-160 + i * (140 / 12)) * Math.PI) / 180;
    const x = 11 + Math.cos(a) * 8.5;
    const y = 10 + Math.sin(a) * 8.5;
    rays += `<line x1="11" y1="10" x2="${x.toFixed(2)}" y2="${y.toFixed(2)}"/><circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r=".55"/>`;
  }
  return `<svg viewBox="0 0 22 30" aria-hidden="true"><g stroke="currentColor" stroke-width=".55" stroke-linecap="round" fill="currentColor" stroke-opacity=".85">${rays}</g><path d="M11 10V23" stroke="currentColor" stroke-width=".7" stroke-linecap="round" opacity=".9"/><ellipse cx="11" cy="25" rx="1" ry="2.3" fill="currentColor" opacity=".75"/></svg>`;
};

/**
 * The hill plate: grass bends around the pointer, a gust crosses every 6 s,
 * and the television collapses when the visitor goes offline. Draws only
 * while the plate is on screen. Desktop gates the draw at ~60 fps; the
 * springs still step every tick. Context loss is recovered in plate.tsx
 * (keepSceneAlive + watchContext).
 */
export const createHillScene = async (container: HTMLElement, media: HillMedia): Promise<HillHandle> => {
  const [hillImg, maskImg, posterImg] = await Promise.all([
    loadImage(media.hill),
    loadImage(media.mask),
    loadImage(media.poster).catch(() => null),
  ]);
  golden = { multiply: plateColor("--hill-ember"), multiplyAlpha: 0.55, screen: plateColor("--hill-glow"), screenAlpha: 0.15, glow: 0 };
  nightSky = { multiply: plateColor("--hill-night"), multiplyAlpha: 0.9, screen: plateColor("--hill-void"), screenAlpha: 0, glow: 0 };
  groundHex = plateColor("--hill-earth");
  tubeGlow = plateColor("--hill-tube");
  spillHex = plateColor("--hill-spill");

  const canvas = document.createElement("canvas");
  canvas.className = "pointer-events-none absolute inset-0 size-full";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.opacity = "0";
  container.appendChild(canvas);

  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
  if (!gl) {
    canvas.remove();
    throw new Error("webgl");
  }

  const fail = (error: unknown): never => {
    canvas.remove();
    releaseContext(gl);
    throw error;
  };

  const compile = (type: number, source: string): WebGLShader => {
    const shader = gl.createShader(type);
    if (!shader) return fail(new Error("shader"));
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader) ?? "compile";
      gl.deleteShader(shader);
      return fail(new Error(log));
    }
    return shader;
  };

  const program = gl.createProgram();
  if (!program) return fail(new Error("program"));
  gl.attachShader(program, compile(gl.VERTEX_SHADER, HILL_VS));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, HILL_FS));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return fail(new Error(gl.getProgramInfoLog(program) ?? "link"));
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const attrib = gl.getAttribLocation(program, "aP");
  gl.enableVertexAttribArray(attrib);
  gl.vertexAttribPointer(attrib, 2, gl.FLOAT, false, 0, 0);

  const U = {} as Record<Uniform, WebGLUniformLocation | null>;
  for (const name of UNIFORMS) U[name] = gl.getUniformLocation(program, name);

  const makeTex = (source: TexImageSource, mip: boolean): WebGLTexture => {
    const texture = gl.createTexture();
    if (!texture) throw new Error("texture");
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (mip) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    } else {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
    return texture;
  };

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.activeTexture(gl.TEXTURE0);
  makeTex(pot(hillImg, 2048, 1024), true);
  gl.activeTexture(gl.TEXTURE1);
  makeTex(pot(maskImg, 1024, 512), false);

  const wind = new Float32Array(GX * GY);
  const windV = new Float32Array(GX * GY);
  const windTex = new Uint8Array(GX * GY * 4);
  for (let i = 0; i < GX * GY; i++) windTex[i * 4] = 128;
  gl.activeTexture(gl.TEXTURE2);
  const texWind = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texWind);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GX, GY, 0, gl.RGBA, gl.UNSIGNED_BYTE, windTex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  gl.activeTexture(gl.TEXTURE3);
  const texVid = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texVid);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  let picAspect = 4 / 3;
  if (posterImg) {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, posterImg);
    picAspect = posterImg.naturalWidth / posterImg.naturalHeight;
  } else {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([40, 30, 60, 255]));
  }
  gl.uniform1i(U.uImg, 0);
  gl.uniform1i(U.uMask, 1);
  gl.uniform1i(U.uWind, 2);
  gl.uniform1i(U.uVid, 3);

  const section = container.closest("section");
  const geo = { w: 1, h: 1, ox: 0, oy: 0, sw: 1, sh: 1, s: 1 };
  let dpr = 1;
  let sizedW = 0;
  let sizedH = 0;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches && window.innerWidth >= 1025;
  const gate = createDrawGate(desktop);
  const clock = createFrameClock();

  const measure = () => {
    const rect = container.getBoundingClientRect();
    geo.w = Math.max(1, rect.width);
    geo.h = Math.max(1, rect.height);
    geo.s = Math.max(geo.w / HILL_FRAME.w, geo.h / HILL_FRAME.h);
    geo.sw = HILL_FRAME.w * geo.s;
    geo.sh = HILL_FRAME.h * geo.s;
    geo.ox = (geo.w - geo.sw) / 2;
    geo.oy = (geo.h - geo.sh) / 2;
  };

  const sizeCanvas = () => {
    measure();
    const phone = coarse || geo.w < 769;
    let next = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
    const maxPx = 4.2e6;
    if (geo.w * geo.h * next * next > maxPx) next = Math.sqrt(maxPx / (geo.w * geo.h));
    const w = Math.max(1, Math.round(geo.w * next));
    const h = Math.max(1, Math.round(geo.h * next));
    if (w === sizedW && h === sizedH) return;
    sizedW = w;
    sizedH = h;
    canvas.width = w;
    canvas.height = h;
    dpr = canvas.width / geo.w;
    gl.viewport(0, 0, w, h);
    gate.force();
  };

  let night = true;
  /** The automatic rise has started. A second call must not restart it. */
  let rose = false;
  let skyName: "golden" | "offline" = "offline";
  const nightLook = skyOf(nightSky, NIGHT.stars);
  const sky = { cur: nightLook, from: nightLook, to: nightLook, t: 1, dur: 1.6 };

  const paintGround = () => {
    section?.style.setProperty("--hill-earth", toHex(groundFor(sky.cur)));
  };

  const setSky = (name: "golden" | "offline", instant: boolean, durS: number) => {
    const target = name === "offline" ? skyOf(nightSky, NIGHT.stars) : skyOf(golden, 0);
    if (name === skyName && !instant && sky.t >= 1) return;
    skyName = name;
    sky.dur = durS;
    if (instant) {
      sky.cur = target;
      sky.from = target;
      sky.to = target;
      sky.t = 1;
    } else {
      sky.from = sky.cur;
      sky.to = target;
      sky.t = 0;
    }
    paintGround();
  };

  const stepSky = (dt: number) => {
    if (sky.t >= 1) return;
    sky.t = Math.min(1, sky.t + dt / Math.max(0.01, sky.dur));
    const e = sky.t * sky.t * (3 - 2 * sky.t);
    sky.cur = lerpSky(sky.from, sky.to, e);
    paintGround();
  };

  let pushes: { x: number; y: number; dx: number; dy: number }[] = [];
  const pushWind = (x: number, y: number, dx: number, dy: number) => {
    pushes.push({ x, y, dx, dy });
  };

  const stepWind = (dt: number) => {
    const radius = WIND.radius * rootScale() * (geo.w < 768 ? 0.75 : 1);
    const cw = geo.w / GX;
    const ch = geo.h / GY;
    for (const p of pushes) {
      const speed = Math.hypot(p.dx, p.dy);
      if (speed < 0.01) continue;
      const i0 = Math.max(0, Math.floor((p.x - 2 * radius) / cw));
      const i1 = Math.min(GX - 1, Math.ceil((p.x + 2 * radius) / cw));
      const j0 = Math.max(0, Math.floor((p.y - 2 * radius) / ch));
      const j1 = Math.min(GY - 1, Math.ceil((p.y + 2 * radius) / ch));
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const cx = (i + 0.5) * cw;
          const cy = (j + 0.5) * ch;
          const rx = cx - p.x;
          const ry = cy - p.y;
          const f = Math.exp(-(rx * rx + ry * ry) / (radius * radius));
          if (f < 0.01) continue;
          const away = Math.sign(rx) * Math.min(speed, 60) / radius;
          windV[j * GX + i] += (p.dx / radius * 0.85 + away * 0.45) * f * 60 * WIND.gain;
        }
      }
    }
    pushes = [];
    const n = Math.max(1, Math.ceil(dt * 120));
    const h = dt / n;
    for (let s = 0; s < n; s++) {
      for (let i = 0; i < wind.length; i++) {
        windV[i] += (-WIND.tension * wind[i] - WIND.friction * windV[i]) * h;
        wind[i] += windV[i] * h;
        if (wind[i] > 1.6) {
          wind[i] = 1.6;
          windV[i] *= 0.5;
        } else if (wind[i] < -1.6) {
          wind[i] = -1.6;
          windV[i] *= 0.5;
        }
      }
    }
    for (let i = 0; i < wind.length; i++) {
      windTex[i * 4] = Math.round(Math.min(1, Math.max(0, wind[i] / 3.2 + 0.5)) * 255);
    }
  };

  const windAt = (x: number, y: number): number => {
    const i = Math.min(GX - 1, Math.max(0, Math.floor((x / geo.w) * GX)));
    const j = Math.min(GY - 1, Math.max(0, Math.floor((y / geo.h) * GY)));
    return wind[j * GX + i];
  };

  const sY = osc(1, 210, 20);
  const sX = osc(1, 210, 20);
  const sDot = osc(0, 280, 120);
  const sPow = osc(1, 210, 20);
  const tube = { sy: 1, sx: 1, dot: 0, pow: 1, dark: 0 };
  let tubeOn = true;
  let tubeSleeping = false;
  let timers: number[] = [];
  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };

  const seedsEl = document.createElement("div");
  seedsEl.className = "pointer-events-none absolute inset-0 z-20";
  seedsEl.setAttribute("aria-hidden", "true");
  const seedEls = SEEDS.slice(0, WIND.seeds).map(() => {
    const el = document.createElement("div");
    el.className = "absolute left-0 top-0 text-hill-ink";
    el.style.width = "1.375rem";
    el.style.height = "1.875rem";
    el.style.margin = "-0.625rem 0 0 -0.6875rem";
    el.style.opacity = "0";
    el.style.filter = "var(--hill-seed-glow)";
    el.innerHTML = seedSvg();
    seedsEl.appendChild(el);
    return { el, ox: 0, oy: 0 };
  });
  container.appendChild(seedsEl);

  let seedT = 0;
  let seedSpeed = 1;
  const placeSeeds = (dt: number) => {
    seedSpeed += ((night ? NIGHT.seedSpeed : 1) - seedSpeed) * Math.min(1, dt * 0.9);
    seedT = (seedT + dt * seedSpeed) % 12;
    const vis = 0.95 - sky.cur.mulA * 0.5 - sky.cur.stars * 0.2;
    seedEls.forEach((seed, i) => {
      const d = SEEDS[i];
      const u = (seedT / 12 + d.ph) % 1;
      const e = u * u * (3 - 2 * u) * 0.35 + u * 0.65;
      let x = geo.ox + (d.a[0] + (d.b[0] - d.a[0]) * e) * geo.sw;
      let y = geo.oy + (d.a[1] + (d.b[1] - d.a[1]) * e) * geo.sh;
      y += Math.sin(u * Math.PI * 2 * 2 + i) * 10 * geo.s;
      x += Math.sin(u * Math.PI * 2 * 3 + i * 2) * 6 * geo.s;
      const w = windAt(x, y);
      seed.ox += (w * 70 * geo.s - seed.ox) * Math.min(1, dt * 2.5);
      seed.oy += (-Math.abs(w) * 24 * geo.s - seed.oy) * Math.min(1, dt * 2.5);
      x += seed.ox;
      y += seed.oy;
      const fade = Math.min(1, u / 0.14, (1 - u) / 0.14);
      const rot = d.rot + Math.sin(u * Math.PI * 2 * 3 + i) * 14 + seed.ox * 0.4;
      seed.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${(d.s * geo.s / COVER_AT_1440 * 0.9).toFixed(3)})`;
      seed.el.style.opacity = (fade * vis).toFixed(3);
    });
  };

  let video: HTMLVideoElement | null = null;
  let vidFresh = false;
  let wantPlay = false;
  let loopT = 0;
  let frameCount = 0;
  let running = true;
  let visible = false;
  let raf = 0;
  let needDraw = true;
  let lastPointer: { x: number; y: number; id: number } | null = null;
  let lastScroll = window.scrollY;

  const videoEl = document.createElement("video");
  videoEl.muted = true;
  videoEl.defaultMuted = true;
  videoEl.loop = true;
  videoEl.playsInline = true;
  videoEl.preload = "auto";
  videoEl.setAttribute("muted", "");
  videoEl.setAttribute("playsinline", "");
  videoEl.setAttribute("aria-hidden", "true");
  const onFrame = () => {
    vidFresh = true;
    if (video === videoEl && videoEl.requestVideoFrameCallback) videoEl.requestVideoFrameCallback(onFrame);
  };
  if (videoEl.requestVideoFrameCallback) videoEl.requestVideoFrameCallback(onFrame);
  else videoEl.addEventListener("timeupdate", () => { vidFresh = true; });
  videoEl.addEventListener("loadeddata", () => { vidFresh = true; needDraw = true; });
  videoEl.addEventListener("error", () => {
    video = null;
    needDraw = true;
  });
  videoEl.src = media.video;
  video = videoEl;

  const syncVideo = () => {
    if (!video) return;
    const play = visible && !document.hidden && tubeOn && !tubeSleeping;
    if (play === wantPlay && (play ? !video.paused : video.paused)) return;
    wantPlay = play;
    if (play) void video.play().catch(() => {});
    else video.pause();
  };

  const drawNow = () => {
    if (gl.isContextLost()) return;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, texWind);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, GX, GY, gl.RGBA, gl.UNSIGNED_BYTE, windTex);
    gl.uniform2f(U.uArea, geo.w, geo.h);
    gl.uniform2f(U.uOff, geo.ox, geo.oy);
    gl.uniform2f(U.uSize, geo.sw, geo.sh);
    gl.uniform1f(U.uDpr, dpr);
    gl.uniform1f(U.uT, loopT);
    gl.uniform1f(U.uAmp, WIND.amp * (geo.s / COVER_AT_1440) * (geo.w < 768 ? 0.8 : 1));
    gl.uniform1f(U.uBreeze, WIND.breeze);
    gl.uniform1f(U.uGust, WIND.gust);
    gl.uniform1f(U.uCloud, (WIND.clouds * geo.s) / COVER_AT_1440);
    gl.uniform3fv(U.uMul, sky.cur.mul);
    gl.uniform1f(U.uMulA, sky.cur.mulA);
    gl.uniform3fv(U.uScr, sky.cur.scr);
    gl.uniform1f(U.uScrA, sky.cur.scrA);
    gl.uniform3fv(U.uGlowC, hex3(tubeGlow));
    gl.uniform1f(U.uGlowA, sky.cur.glow);
    gl.uniform1f(U.uStars, sky.cur.stars);
    gl.uniform2f(U.uScrC, TV.x, TV.y);
    gl.uniform2f(U.uScrH, TV.halfW, TV.halfH);
    gl.uniform1f(U.uScrR, TV.radius);
    gl.uniform1f(U.uSy, tube.sy);
    gl.uniform1f(U.uSx, tube.sx);
    gl.uniform1f(U.uDot, tube.dot);
    gl.uniform1f(U.uPow, tube.pow);
    gl.uniform1f(U.uDark, tube.dark);
    gl.uniform1f(U.uNoise, TV.noise);
    if (video && vidFresh && video.readyState >= 2 && video.videoWidth) {
      vidFresh = false;
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, texVid);
      try {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        picAspect = video.videoWidth / video.videoHeight;
      } catch {
        video = null;
      }
    }
    const scrAspect = TV.halfW / TV.halfH;
    const fx = scrAspect < picAspect ? scrAspect / picAspect : 1;
    const fy = scrAspect < picAspect ? 1 : picAspect / scrAspect;
    gl.uniform2f(U.uVidFit, fx / SCREEN.zoom, fy / SCREEN.zoom);
    gl.uniform1f(U.uCurve, SCREEN.curve);
    gl.uniform1f(U.uScan, SCREEN.scanlines);
    gl.uniform1f(U.uLines, Math.max(24, Math.round((2 * TV.halfH * geo.s * dpr) / SCREEN.linePx)));
    gl.uniform1f(U.uVig, SCREEN.vignette);
    gl.uniform1f(U.uBloom, SCREEN.bloom);
    gl.uniform1f(U.uSkyTint, SCREEN.skyTint);
    gl.uniform1f(U.uSpill, SCREEN.spill);
    gl.uniform3fv(U.uSpillC, hex3(spillHex));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    frameCount += 1;
    needDraw = false;
    if (canvas.style.opacity !== "1") {
      canvas.style.opacity = "1";
      container.dataset.gl = "on";
    }
  };

  const wake = () => {
    if (!raf && running && visible && !document.hidden) {
      clock.reset();
      raf = requestAnimationFrame(frame);
    }
  };

  function frame(now: number) {
    raf = 0;
    if (!running) return;
    const { dt } = clock.tick(now);
    stepSky(dt);
    loopT = (loopT + dt) % 12;
    stepWind(dt);
    sY.step(dt);
    sX.step(dt);
    sDot.step(dt);
    sPow.step(dt);
    tube.sy = sY.x;
    tube.sx = sX.x;
    tube.dot = Math.max(0, sDot.x);
    tube.pow = Math.max(0, Math.min(1, sPow.x));
    placeSeeds(dt);
    if (gate.shouldDraw(dt) || needDraw) drawNow();
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  }

  /** Night at 0, golden hour at 1. The tube opens with the sky. One direction. */
  const applyDawn = (amount: number) => {
    const u = Math.min(1, Math.max(0, amount));
    const e = u * u * (3 - 2 * u);
    const next = lerpSky(skyOf(nightSky, NIGHT.stars), skyOf(golden, 0), e);
    sky.cur = next;
    sky.from = next;
    sky.to = next;
    sky.t = 1;
    skyName = u >= 1 ? "golden" : "offline";
    night = u < 0.85;
    paintGround();
    sY.jump(TV.collapseY + (1 - TV.collapseY) * e);
    sX.jump(e);
    sPow.jump(e);
    sDot.jump(0);
    tube.sy = sY.x;
    tube.sx = sX.x;
    tube.pow = sPow.x;
    tube.dot = 0;
    tubeOn = e > 0.45;
    tubeSleeping = e < 0.08;
    syncVideo();
    needDraw = true;
    wake();
  };

  const setOffline = (off: boolean) => {
    if (!off && rose) return;
    rose = !off;
    clearTimers();
    tubeSleeping = false;
    if (off) {
      tubeOn = false;
      sPow.to(0);
      sY.to(TV.collapseY);
      timers.push(window.setTimeout(() => { sDot.jump(1); sX.to(0); }, 190));
      timers.push(window.setTimeout(() => sDot.to(0), 330));
      timers.push(window.setTimeout(() => {
        night = true;
        setSky("offline", false, NIGHT.fallS);
        wake();
      }, NIGHT.delayMs));
      timers.push(window.setTimeout(() => { tubeSleeping = true; syncVideo(); }, 650));
    } else {
      tubeOn = true;
      night = false;
      setSky("golden", false, NIGHT.riseS);
      sDot.jump(Math.max(tube.dot, 0.9));
      sDot.to(0);
      if (tube.sx < 0.08) sY.jump(TV.collapseY);
      sX.to(1);
      timers.push(window.setTimeout(() => { sY.to(1); sPow.to(1); }, tube.sx < 0.5 ? 170 : 0));
      syncVideo();
    }
    wake();
  };

  const local = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const onMove = (event: PointerEvent) => {
    const p = local(event);
    if (lastPointer && lastPointer.id === event.pointerId) pushWind(p.x, p.y, p.x - lastPointer.x, p.y - lastPointer.y);
    lastPointer = { ...p, id: event.pointerId };
    wake();
  };
  const onLeave = () => { lastPointer = null; };
  const onDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse") return;
    const p = local(event);
    for (let a = 0; a < 6; a++) {
      const an = (a / 6) * Math.PI * 2;
      pushWind(p.x + Math.cos(an) * 20, p.y + Math.sin(an) * 10, Math.cos(an) * 22, 0);
    }
    lastPointer = { ...p, id: event.pointerId };
    wake();
  };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onScroll = () => {
    const dy = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (fine || !visible) return;
    const g = Math.max(-1, Math.min(1, dy / 50));
    for (let i = 0; i < windV.length; i++) {
      windV[i] += Math.abs(g) * (2.2 + 1.4 * Math.sin((i % GX) * 0.45 + loopT * 2)) * WIND.gain;
    }
    wake();
  };
  const onVisibility = () => {
    syncVideo();
    if (document.hidden) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      clock.reset();
    } else wake();
  };

  section?.addEventListener("pointermove", onMove, { passive: true });
  section?.addEventListener("pointerleave", onLeave);
  section?.addEventListener("pointerdown", onDown, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    syncVideo();
    if (visible) wake();
    else {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      clock.reset();
    }
  }, { rootMargin: "100px" });
  io.observe(container);

  let resizeRaf = 0;
  const onResize = () => {
    const rect = container.getBoundingClientRect();
    if (coarse && Math.abs(rect.width - geo.w) < 1 && Math.abs(rect.height - geo.h) >= 1 && sizedW > 0) return;
    sizeCanvas();
    placeSeeds(0);
    needDraw = true;
    gate.force();
    drawNow();
  };
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(onResize);
  });
  ro.observe(container);
  sizeCanvas();
  applyDawn(0);
  drawNow();
  if (hillBridge.pendingOnline || useIntro.getState().phase === "done") setOffline(false);

  const handle: HillHandle = {
    canvas,
    gl,
    setOffline,
    gust: pushWind,
    frames: () => frameCount,
    isBroken: () => gl.isContextLost(),
    dispose() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      clearTimers();
      io.disconnect();
      ro.disconnect();
      section?.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerleave", onLeave);
      section?.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.load();
      video = null;
      delete container.dataset.gl;
      section?.style.removeProperty("--hill-earth");
      seedsEl.remove();
      releaseContext(gl);
      canvas.remove();
    },
  };
  return handle;
};
