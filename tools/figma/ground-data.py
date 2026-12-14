# Generates src/components/ground/ground-data.ts from the Figma «Background · page»
# SVG exports (obsidian/frontend/ground.md).
#   python3 -I tools/figma/ground-data.py .figma-ref src/components/ground/ground-data.ts
import re, sys, json, html
ref = sys.argv[1]; out = sys.argv[2]
TOPS = {
 1440: [("hero",0),("practice",900),("matters",1800),("people",2529),("how-it-runs",3332),("clients",4164),("questions",5064),("contact",5691),("footer",6591)],
 1024: [("hero",0),("practice",768),("matters",1536),("people",2199),("how-it-runs",2901),("clients",3617),("questions",4385),("contact",4940),("footer",5708)],
 768:  [("hero",0),("practice",1024),("matters",2048),("people",2648),("how-it-runs",3298),("clients",4151),("questions",5175),("contact",5872),("footer",6896)],
 390:  [("hero",0),("practice",844),("matters",1688),("people",2268),("how-it-runs",2873),("clients",3708),("questions",4560),("contact",5278),("footer",6122)],
}
NAMED = {"02 Practice":"practice","05 People":"people","04 How it runs":"how-it-runs","Clients":"clients","Questions":"questions","07 Contact":"contact"}
COLOR = {"#131C2E":"cloth","#1C2740":"glow-soft","#34405A":"glow"}
res = {}
for frame, tops in TOPS.items():
    s = open(f"{ref}/bg-{frame}.svg").read()
    sig = {m.group(1): float(m.group(2)) for m in re.finditer(r'<filter id="([^"]+)".*?stdDeviation="([^"]+)"', s, re.S)}
    items = []
    for m in re.finditer(r'<g id="([^"]+)"([^>]*)>\s*<ellipse ([^>]*)/>', s):
        name = html.unescape(m.group(1)).replace("Â","").replace("·","·").strip()
        name = re.sub(r"_\d+$","",name)
        gattr, eattr = m.group(2), m.group(3)
        a = dict(re.findall(r'(\w[\w-]*)="([^"]*)"', eattr))
        ga = dict(re.findall(r'(\w[\w-]*)="([^"]*)"', gattr))
        cx, cy, rx, ry = (float(a[k]) for k in ("cx","cy","rx","ry"))
        rot = 0.0
        t = a.get("transform")
        if t:
            rot = float(re.match(r"rotate\(([-\d.]+)", t).group(1))
        f = re.search(r"url\(#([^)]+)\)", ga.get("filter",""))
        sigma = sig.get(f.group(1), 40.0) if f else 0.0
        op = float(ga.get("opacity","1"))
        if "Footer" in name or "footer" in name: group = "footer"
        elif re.search(r"patch \d+$", name) or name in ("Glow · core (behind folder)","Glow · bottom"): group = "hero"
        else:
            group = None
            for k,v in NAMED.items():
                if name.startswith("Glow · "+k): group = v
            if group is None:
                group = [g for g,top in tops if top <= cy][-1]
        top = dict(tops)[group]
        core = "core" in name.lower() or name.startswith("Glow")
        items.append(dict(g=group, x=round(cx,1), y=round(cy-top,1), rx=round(rx,1), ry=round(ry,1), r=rot, c=COLOR[a["fill"]], o=op, s=round(sigma,1), k=("glow" if name.startswith("Glow") else "light" if name.startswith("Light") else "cloth")))
    res[frame] = items
lines = ["// Generated from the Figma «Background · page» frames (1440 9270:7305, 1024 9507:7731,",
"// 768 9507:7652, 390 9507:7573): every ellipse with its blur (σ), fill, opacity and",
"// the block it belongs to. Positions are design px of that frame — x from the left",
"// edge, y from the top of the block (`data-glow` anchor). Regenerate, don't hand-edit.",
"",
"export type GroundKey = \"hero\" | \"practice\" | \"matters\" | \"people\" | \"how-it-runs\" | \"clients\" | \"questions\" | \"contact\" | \"footer\";",
"export type GroundColour = \"cloth\" | \"glow-soft\" | \"glow\";",
"export interface GroundSpot {",
"  /** Block it belongs to. */ g: GroundKey;",
"  /** Centre, design px (y from the block top). */ x: number; y: number;",
"  /** Radii, design px. */ rx: number; ry: number;",
"  /** Rotation, degrees. */ r: number;",
"  /** Colour token. */ c: GroundColour;",
"  /** Layer opacity. */ o: number;",
"  /** Figma layer blur (Gaussian σ), design px — drawn as a soft gradient edge. */ s: number;",
"  /** cloth = sukno patch · glow = the block's light · light = beam/core. */ k: \"cloth\" | \"glow\" | \"light\";",
"}",
"",
"export const GROUND: Record<1440 | 1024 | 768 | 390, readonly GroundSpot[]> = {"]
for frame in (1440,1024,768,390):
    lines.append(f"  {frame}: [")
    for it in res[frame]:
        lines.append("    " + json.dumps(it, ensure_ascii=False).replace('"g"','g').replace('"x"','x').replace('"y"','y').replace('"rx"','rx').replace('"ry"','ry').replace('"r"','r').replace('"c"','c').replace('"o"','o').replace('"s"','s').replace('"k"','k') + ",")
    lines.append("  ],")
lines.append("};")
open(out,"w").write("\n".join(lines)+"\n")
from collections import Counter
for f in res: print(f, Counter(i["g"] for i in res[f]))
