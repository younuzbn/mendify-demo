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
uniform vec3 uMul, uScr;
uniform float uMulA, uScrA, uStars;
uniform sampler2D uFlo;
uniform vec4 uFloBox;
uniform float uFloRoot, uFloAmp, uFloCut;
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

  /* the mimosa clump: a sharper sprite over the crest that bends from its root in a small
     wind (two slow waves, phase by x so the plants don't move as one, plus the wind field) */
  vec2 fq = (ip - uFloBox.xy) / uFloBox.zw;
  if (fq.x > -0.02 && fq.x < 1.02 && fq.y > 0.0 && fq.y < 1.0) {
    float hgt = clamp((uFloRoot - ip.y) / (uFloRoot - uFloBox.y - 40.0), 0.0, 1.0);
    float bend = pow(hgt, 1.6);
    float sway = uFloAmp * (sin(uT * TAU / 4.0 + ip.x * 0.045) + 0.4 * sin(uT * TAU / 2.0 + ip.x * 0.11 + 1.3)) + D * 1.8;
    vec4 f = texture2D(uFlo, vec2(fq.x - sway * bend / uFloBox.z, fq.y + abs(sway) * bend * 0.06 / uFloBox.w));
    f *= smoothstep(uFloCut - 6.0, uFloCut, ip.x);                              /* clear of the copy */
    col = col * (1.0 - f.a) + f.rgb;                                           /* premultiplied */
  }

  /* sky tints (Figma: multiply, then screen) */
  col = mix(col, col * uMul, uMulA);
  col = mix(col, 1.0 - (1.0 - col) * (1.0 - uScr), uScrA);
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
