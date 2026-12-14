// Vertex and fragment shaders for the Offline Hill plate. Ported from the
// GetLayers section. The photo, the grass mask and the wind field are
// sampled here; the page only updates uniforms.

export const HILL_VS = `attribute vec2 aP; void main(){ gl_Position = vec4(aP, 0.0, 1.0); }`

export const HILL_FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uImg, uMask, uWind;
uniform vec2 uArea, uOff, uSize;
uniform float uDpr, uT;
uniform float uAmp, uBreeze, uGust, uCloud;
uniform vec3 uMul, uScr, uGlowC;
uniform float uMulA, uScrA, uGlowA;
uniform vec2 uScrC, uScrH;
uniform float uScrR, uSy, uSx, uDot, uPow, uDark, uNoise, uStars;
uniform sampler2D uVid;
uniform vec2 uVidFit;
uniform float uCurve, uScan, uLines, uVig, uBloom, uSkyTint, uSpill;
uniform vec3 uSpillC;
const vec2 IMG = vec2(1536.0, 1024.0);
const float TAU = 6.2831853;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main(){
  vec2 p = vec2(gl_FragCoord.x, uArea.y * uDpr - gl_FragCoord.y) / uDpr;      /* css px from the scene's top-left */
  vec2 uv = (p - uOff) / uSize;
  vec2 ip = uv * IMG;                                                         /* source-image px */
  float k = uSize.x / IMG.x;                                                  /* css px per image px */
  vec4 m = texture2D(uMask, uv);
  float grass = m.r, sky = m.g;
  float depth = clamp((uv.y - 0.64) / 0.36, 0.0, 1.0);
  float w0 = TAU / 12.0;

  /* wind: cursor springs + a gust every 6 s (front leaning with the hill) + idle breeze */
  float field = (texture2D(uWind, p / uArea).r - 0.5) * 3.2;
  float gx = -0.45 + 1.9 * fract(uT / 6.0);
  float gShape = exp(-pow((uv.x - gx + (uv.y - 0.8) * 0.3) / 0.15, 2.0));
  float breeze = uBreeze * (0.55 * sin(uT * w0 * 3.0 - uv.x * 7.0 + uv.y * 3.0) + 0.45 * sin(uT * w0 * 5.0 - uv.x * 13.0 + 1.7));
  float D = field + gShape * uGust + breeze;
  D = D / (1.0 + abs(D) * 0.3);
  float blade = 0.3 + 0.7 * vnoise(vec2(ip.x / 4.5, ip.y / (16.0 + 46.0 * depth)));
  float flutter = 0.12 * sin(uT * w0 * 12.0 + hash(vec2(floor(ip.x / 6.0), 3.0)) * TAU) * (abs(D) + 0.15);
  float dx = uAmp / k * (D + flutter) * grass * mix(0.15, 1.0, depth) * blade;
  vec2 suv = uv - vec2(dx, -abs(dx) * 0.22) / IMG;
  suv.x -= sky * uCloud / k * sin(uT * w0) / IMG.x;
  vec3 col = texture2D(uImg, suv).rgb;
  col *= 1.0 + grass * mix(0.35, 1.0, depth) * (0.075 * gShape * step(0.001, uGust) + 0.045 * min(abs(field), 1.0));

  /* the tube */
  vec2 sp = ip - uScrC;
  vec2 q = abs(sp) - (uScrH - uScrR);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uScrR;
  float aa = 0.9 / k;
  float inside = smoothstep(aa, -aa, sd);
  float emit = 0.0;                                                             /* how much of this pixel is the glowing picture */
  float sheen = 0.07 * smoothstep(0.2, -0.9, sp.x / uScrH.x + sp.y / uScrH.y) + 0.03 * smoothstep(-0.2, -1.0, sp.y / uScrH.y);
  if (inside > 0.0) {
    vec3 src = col;
    vec2 s2 = vec2(max(uSx, 0.0015), max(uSy, 0.0015));
    /* the picture: the clip on a curved tube — it squashes with the beam when the set switches off */
    vec2 qc = (sp / uScrH) / s2;
    vec2 qd = qc * (1.0 + qc.yx * qc.yx * uCurve);
    vec3 lit = texture2D(uVid, clamp(0.5 + qd * 0.5 * uVidFit, 0.002, 0.998)).rgb;
    lit += max(lit - 0.55, 0.0) * uBloom * 1.6;
    lit *= 1.0 - uScan * (0.5 + 0.5 * cos(qd.y * uLines * 3.14159));
    lit *= 1.0 - uVig * smoothstep(0.3, 2.0, dot(qd, qd));
    lit += sheen * 0.9 + src * 0.05;                                            /* the glass still reflects the sky */
    float squash = clamp(1.0 - uSy, 0.0, 1.0);
    lit = mix(lit, vec3(0.88, 0.96, 1.0), clamp(squash * 1.15, 0.0, 1.0)) * (1.0 + squash * 0.7);
    float n = hash(floor(p * 0.8) + floor(uT * 24.0)) - 0.5;   /* quiet static */
    float band = exp(-pow((sp.y / uScrH.y - (fract(uT / 4.0) * 2.8 - 1.4)) / 0.22, 2.0));
    lit += uPow * uNoise * (n * 0.035 + band * 0.03);
    vec2 lh = uScrH * s2;
    float e = max(aa, 1.2);
    float litM = max(smoothstep(lh.x + e, lh.x - e, abs(sp.x)) * smoothstep(lh.y + e, lh.y - e, abs(sp.y)), step(0.999, min(uSy, uSx)));
    float halo = smoothstep(lh.x + 9.0, lh.x - 2.0, abs(sp.x)) * smoothstep(lh.y + 7.0, lh.y - 1.0, abs(sp.y));
    vec3 dark = vec3(0.07, 0.085, 0.085) + src * 0.08 + sheen;
    float r = length(sp) / 3.2;
    float dotv = uDot * (exp(-r * r) * 1.4 + exp(-r * 0.55) * 0.22);
    vec3 scr = mix(dark, lit, litM) + vec3(0.55, 0.78, 1.0) * halo * squash * 0.22 * (1.0 - litM) + vec3(0.86, 0.95, 1.0) * dotv;
    scr = mix(scr, dark, uDark);
    col = mix(col, scr, inside);
    emit = inside * litM * (1.0 - uDark) * max(uPow, squash);
  }

  /* sky tints (Figma: multiply, then screen), then the night glow of the tube */
  float tk = 1.0 - emit * (1.0 - uSkyTint);                                    /* the picture glows: it takes less of the tint */
  col = mix(col, col * uMul, uMulA * tk);
  col = mix(col, 1.0 - (1.0 - col) * (1.0 - uScr), uScrA * tk);
  float spill = uSpill * uPow * (1.0 - uDark) * (1.0 - inside) * exp(-max(sd, 0.0) / 7.0) * step(-2.0, sd);
  col = mix(col, 1.0 - (1.0 - col) * (1.0 - uSpillC), spill);
  vec2 gq = sp / vec2(92.0, 70.0);
  float g = uGlowA * max(uPow, uDot * 0.5) * (1.0 - uDark) * exp(-dot(gq, gq) * 1.15);
  col = mix(col, 1.0 - (1.0 - col) * (1.0 - uGlowC), g);
  /* stars (night after "Go offline"): sparse, ~1 px, slow twinkle, fading toward the horizon */
  if (uStars > 0.0) {
    vec2 sc = ip / 24.0, ci = floor(sc), cf = fract(sc) - 0.5;
    float h = hash(ci + 7.0);
    vec2 jo = vec2(hash(ci + 1.3), hash(ci + 2.7)) - 0.5;
    float dS = length((cf - jo * 0.6) * 24.0) * k;
    float tw = 0.6 + 0.4 * sin(uT * w0 * (2.0 + floor(h * 4.0)) + h * 40.0);
    float st = step(0.945, h) * exp(-dS * dS / 0.8) * tw * (0.5 + 0.7 * hash(ci + 9.1));
    col += vec3(1.0, 0.96, 0.88) * st * uStars * sky * (1.0 - smoothstep(0.42, 0.64, uv.y));
  }
  gl_FragColor = vec4(col, 1.0);
}`
