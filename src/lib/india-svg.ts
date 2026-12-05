import { readFileSync } from "node:fs";
import path from "node:path";

type Pt = [number, number];
type GeoFeature = {
  properties: { iso: string; name: string };
  geometry: { type: "MultiPolygon"; coordinates: Pt[][][] };
};

const W = 560;
const H = 620;
const LNG0 = 66.8;
const LNG1 = 97.8;
const LAT0 = 5.6;
const LAT1 = 37.4;
const COS = Math.cos((22 * Math.PI) / 180);

const r1 = (v: number) => Math.round(v * 10) / 10;

export function projectIndia(lng: number, lat: number): Pt {
  const spanX = (LNG1 - LNG0) * COS;
  const spanY = LAT1 - LAT0;
  const scale = Math.min((W - 36) / spanX, (H - 36) / spanY);
  const ox = (W - spanX * scale) / 2;
  const oy = (H - spanY * scale) / 2;
  return [r1(ox + (lng - LNG0) * COS * scale), r1(oy + (LAT1 - lat) * scale)];
}

function sqSegDist(p: Pt, a: Pt, b: Pt) {
  let [x, y] = a;
  let dx = b[0] - x;
  let dy = b[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) [x, y] = b;
    else if (t > 0) {
      x += dx * t;
      y += dy * t;
    }
  }
  dx = p[0] - x;
  dy = p[1] - y;
  return dx * dx + dy * dy;
}

function simplify(pts: Pt[], tol: number): Pt[] {
  if (pts.length <= 4) return pts;
  const sqTol = tol * tol;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop()!;
    let maxSq = 0;
    let idx = 0;
    for (let i = first + 1; i < last; i++) {
      const d = sqSegDist(pts[i], pts[first], pts[last]);
      if (d > maxSq) {
        idx = i;
        maxSq = d;
      }
    }
    if (maxSq > sqTol) {
      keep[idx] = 1;
      stack.push([first, idx], [idx, last]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

function ringArea(pts: Pt[]) {
  let area = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    area += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]);
  }
  return Math.abs(area / 2);
}

let cachedPath: { india: string; sriLanka: string } | undefined;

// Simplifies Natural Earth's India-POV geometry at build time into a compact inline SVG silhouette.
export function getIndiaSvgPaths() {
  if (cachedPath) return cachedPath;
  const file = path.join(process.cwd(), "public", "geo", "south-asia.json");
  const geo = JSON.parse(readFileSync(file, "utf8")) as { features: GeoFeature[] };
  const toPath = (iso: string, tol: number, minArea: number) => {
    const feat = geo.features.find((f) => f.properties.iso === iso);
    if (!feat) return "";
    const parts: string[] = [];
    for (const poly of feat.geometry.coordinates) {
      const outer = poly[0];
      if (!outer || ringArea(outer) < minArea) continue;
      const proj = simplify(outer, tol).map(([lng, lat]) => projectIndia(lng, lat));
      if (proj.length < 4) continue;
      parts.push(
        `M${proj[0][0]} ${proj[0][1]}` +
          proj
            .slice(1)
            .map(([x, y]) => `L${x} ${y}`)
            .join("") +
          "Z",
      );
    }
    return parts.join("");
  };
  cachedPath = {
    india: toPath("IND", 0.085, 0.015),
    sriLanka: toPath("LKA", 0.1, 0.04),
  };
  return cachedPath;
}

export function sacredArc(a: Pt, b: Pt): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dist = Math.hypot(dx, dy) || 1;
  const lift = Math.min(48, dist * 0.18);
  const cx = r1(mx - (dy / dist) * lift);
  const cy = r1(my + (dx / dist) * lift * 0.55 - 8);
  return `M${a[0]} ${a[1]}Q${cx} ${cy} ${b[0]} ${b[1]}`;
}

export const INDIA_VIEWBOX = `0 0 ${W} ${H}`;
