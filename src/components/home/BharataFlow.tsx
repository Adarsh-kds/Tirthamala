import { getCircuits, getSites } from "@/lib/data";
import { t } from "@/lib/i18n";
import { getIndiaSvgPaths, INDIA_VIEWBOX, projectIndia, sacredArc } from "@/lib/india-svg";
import { regionOf } from "@/lib/view";
import { Lotus, SectionHeading } from "../motifs/Ornament";
import { BharataClient, type GarlandThread, type ShrinePin } from "./BharataClient";

const FEATURED_THREADS = [
  "char-dham",
  "jyotirlingas",
  "ashtadasha-maha-shakti-peethas",
  "sapta-puri",
] as const;

const ALL_HIGHLIGHTS = [
  "kedarnath-temple",
  "kashi-vishwanath",
  "ayodhya",
  "somnath-temple",
  "jagannath-puri",
  "kamakhya-temple",
  "mahakaleshwar-ujjain",
  "tirumala-venkateswara",
  "meenakshi-amman-madurai",
  "ramanathaswamy-rameswaram",
];

// Nudges button hit-boxes apart on dense clusters so touch targets never overlap.
function spreadButtons(pins: ShrinePin[], minDist = 44): ShrinePin[] {
  const out = pins.map((p) => ({ ...p }));
  for (let pass = 0; pass < 18; pass++) {
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const dx = out[j].bx - out[i].bx;
        const dy = out[j].by - out[i].by;
        const d = Math.hypot(dx, dy) || 0.1;
        if (d < minDist) {
          const push = (minDist - d) * 0.52;
          const ux = dx / d;
          const uy = dy / d;
          out[i].bx = Math.max(28, Math.min(532, Math.round((out[i].bx - ux * push) * 10) / 10));
          out[i].by = Math.max(28, Math.min(592, Math.round((out[i].by - uy * push) * 10) / 10));
          out[j].bx = Math.max(28, Math.min(532, Math.round((out[j].bx + ux * push) * 10) / 10));
          out[j].by = Math.max(28, Math.min(592, Math.round((out[j].by + uy * push) * 10) / 10));
        }
      }
    }
  }
  return out;
}

export function BharataFlow() {
  const sites = getSites();
  const siteMap = new Map(sites.map((s) => [s.slug, s]));
  const circuits = getCircuits();
  const { india } = getIndiaSvgPaths();

  const located = sites.filter(
    (s) =>
      s.location.lat !== undefined &&
      s.location.lng !== undefined &&
      s.location.lng >= 66.8 &&
      s.location.lng <= 97.8 &&
      s.location.lat >= 5.6 &&
      s.location.lat <= 37.4,
  );

  const allDotsPath = located
    .map((s) => {
      const [x, y] = projectIndia(s.location.lng!, s.location.lat!);
      return `M${x} ${y}h0.01`;
    })
    .join("");

  const toPin = (slug: string): ShrinePin | undefined => {
    const s = siteMap.get(slug);
    if (!s || s.location.lat === undefined || s.location.lng === undefined) return undefined;
    const [x, y] = projectIndia(s.location.lng, s.location.lat);
    const place = [s.location.city, regionOf(s)]
      .filter((v, i, a) => v && a.indexOf(v) === i)
      .join(", ");
    return {
      slug: s.slug,
      name: s.name,
      sa: s.nameDevanagari,
      place,
      status: s.verification.status,
      trad: s.traditions[0] ?? "other",
      x,
      y,
      bx: x,
      by: y,
    };
  };

  const allPins = spreadButtons(
    ALL_HIGHLIGHTS.map(toPin).filter((p): p is ShrinePin => p !== undefined),
  );

  const threads: GarlandThread[] = FEATURED_THREADS.flatMap((slug) => {
    const c = circuits.find((x) => x.slug === slug);
    if (!c) return [];
    const primary = c.members.filter((m) => m.role === "standard");
    const rawPins = (primary.length ? primary : c.members)
      .map((m) => toPin(m.siteSlug))
      .filter((p): p is ShrinePin => p !== undefined)
      .slice(0, 12);
    const pins = spreadButtons(rawPins);
    const arcList: string[] = [];
    for (let i = 0; i < rawPins.length - 1; i++) {
      arcList.push(sacredArc([rawPins[i].x, rawPins[i].y], [rawPins[i + 1].x, rawPins[i + 1].y]));
    }
    if (slug === "char-dham" && rawPins.length > 2) {
      const last = rawPins[rawPins.length - 1];
      arcList.push(sacredArc([last.x, last.y], [rawPins[0].x, rawPins[0].y]));
    }
    return [
      {
        slug: c.slug,
        name: c.name.replace(/^The /, "").replace(/\s*\(.*\)$/, ""),
        trad: c.traditions[0] ?? "other",
        pins,
        arcs: arcList.join(""),
      },
    ];
  });

  const pillars = [
    { title: t("bharata.pillar1Title"), body: t("bharata.pillar1Body") },
    { title: t("bharata.pillar2Title"), body: t("bharata.pillar2Body") },
    { title: t("bharata.pillar3Title"), body: t("bharata.pillar3Body") },
  ];

  return (
    <section id="punyabhumi" aria-labelledby="bharata-h" className="calm-section scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="shloka-breath reveal">
          <Lotus className="mx-auto mb-3 h-5 w-7 text-[var(--accent-gold)] opacity-75" />
          <p
            lang="sa"
            className="font-sanskrit text-accent-gold text-lg leading-relaxed md:text-xl"
          >
            {t("river.shlokaSa")}
          </p>
          <p className="font-display text-text-soft mt-2 text-base italic md:text-lg">
            {t("river.shlokaEn")}
          </p>
        </div>

        <div className="bharata-confluence mt-20">
          <div>
            <SectionHeading
              id="bharata-h"
              eyebrow={t("bharata.eyebrow")}
              title={t("bharata.title")}
              lede={t("bharata.lede")}
              align="left"
            />

            <dl className="mt-10 space-y-7">
              {pillars.map((p) => (
                <div key={p.title} className="reveal border-l border-[var(--glass-border)] pl-5">
                  <dt className="font-display text-xl font-semibold">{p.title}</dt>
                  <dd className="text-text-soft mt-1 text-[0.9rem] leading-relaxed">{p.body}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="reveal">
            <BharataClient
              viewBox={INDIA_VIEWBOX}
              indiaPath={india}
              allDotsPath={allDotsPath}
              allPins={allPins}
              threads={threads}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
