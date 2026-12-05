const r1 = (n: number) => Math.round(n * 10) / 10;
const pt = (r: number, a: number) => `${r1(r * Math.cos(a))} ${r1(r * Math.sin(a))}`;

function petals(count: number, inner: number, outer: number, spread: number, offset = 0) {
  const d: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = offset + (i / count) * Math.PI * 2;
    const s = (Math.PI / count) * spread;
    const mid = inner + (outer - inner) * 0.56;
    const tip = outer + (outer - inner) * 0.08;
    d.push(
      `M${pt(inner, a - s * 0.55)}Q${pt(mid, a - s)} ${pt(tip, a)}Q${pt(mid, a + s)} ${pt(inner, a + s * 0.55)}`,
    );
  }
  return d.join("");
}

function trikona(r: number, rot: number) {
  const pts = [0, 1, 2].map((i) => pt(r, rot + (i * Math.PI * 2) / 3));
  return `M${pts[0]}L${pts[1]}L${pts[2]}Z`;
}

function bhupuraGates(r: number, w: number, depth: number) {
  const d: string[] = [];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const p = a + Math.PI / 2;
    const c = (rad: number, lat: number) =>
      `${r1(rad * Math.cos(a) + lat * Math.cos(p))} ${r1(rad * Math.sin(a) + lat * Math.sin(p))}`;
    d.push(
      `M${c(r, -w * 0.55)}L${c(r + depth * 0.5, -w * 0.55)}L${c(r + depth * 0.5, -w)}L${c(r + depth, -w)}L${c(r + depth, w)}L${c(r + depth * 0.5, w)}L${c(r + depth * 0.5, w * 0.55)}L${c(r, w * 0.55)}`,
    );
  }
  return d.join("");
}

const OUTER = petals(36, 392, 466, 0.92);
const MIDDLE = petals(24, 272, 376, 0.98, Math.PI / 24);
const SHODASHA = petals(16, 174, 258, 1.02);
const ASHTADALA = petals(8, 106, 164, 1.12, Math.PI / 8);
const YANTRA = [
  trikona(102, -Math.PI / 2),
  trikona(102, Math.PI / 2),
  trikona(78, -Math.PI / 2),
  trikona(78, Math.PI / 2),
  trikona(52, -Math.PI / 2),
  trikona(52, Math.PI / 2),
  trikona(28, -Math.PI / 2),
].join("");
const GATES = bhupuraGates(472, 26, 22);

export function Mandala({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-500 -500 1000 1000"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
    >
      <path d={GATES} strokeWidth="1.1" opacity="0.75" />
      {/* 108-bead japamala ring drawn as a single round-capped dash circle to keep the DOM tiny. */}
      <circle
        r="484"
        strokeWidth="3.4"
        strokeDasharray="0.1 28.05"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle r="472" strokeWidth="1.2" />
      <path d={OUTER} strokeWidth="1.05" />
      <circle r="390" strokeWidth="0.9" />
      <circle
        r="383"
        strokeWidth="2.8"
        strokeDasharray="0.1 33.32"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path d={MIDDLE} strokeWidth="1.1" />
      <circle r="270" strokeWidth="1" />
      <circle r="263" strokeWidth="2.4" strokeDasharray="0.1 34.32" strokeLinecap="round" />
      <path d={SHODASHA} strokeWidth="1.15" />
      <circle r="172" strokeWidth="1" />
      <path d={ASHTADALA} strokeWidth="1.2" />
      <circle r="105" strokeWidth="1.1" />
      <path d={YANTRA} strokeWidth="1.15" strokeLinejoin="round" />
      <circle r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}
