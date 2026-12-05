"use client";
import { useState } from "react";
import { IntentLink } from "@/components/IntentLink";
import { StatusBadge, tradColor } from "@/components/Badges";
import { t } from "@/lib/i18n";

export type ShrinePin = {
  slug: string;
  name: string;
  sa?: string;
  place: string;
  status: string;
  trad: string;
  x: number;
  y: number;
  bx: number;
  by: number;
};

export type GarlandThread = {
  slug: string;
  name: string;
  trad: string;
  pins: ShrinePin[];
  arcs: string;
};

export function BharataClient({
  viewBox,
  indiaPath,
  allDotsPath,
  allPins,
  threads,
}: {
  viewBox: string;
  indiaPath: string;
  allDotsPath: string;
  allPins: ShrinePin[];
  threads: GarlandThread[];
}) {
  const [active, setActive] = useState<string>("char-dham");
  const [picked, setPicked] = useState<string | null>(null);

  const cur = threads.find((th) => th.slug === active);
  const pins = cur ? cur.pins : allPins;
  const accent = cur ? tradColor(cur.trad) : "var(--accent-gold)";
  const sel = pins.find((p) => p.slug === picked) ?? pins[0];

  return (
    <div className="bharata-stage" style={{ ["--c" as string]: accent }}>
      <div role="group" aria-label={t("bharata.threadGroup")} className="bharata-threads">
        <button
          type="button"
          aria-pressed={active === "all"}
          onClick={() => {
            setActive("all");
            setPicked(null);
          }}
          className="thread-pill"
        >
          {t("bharata.allThread")}
        </button>
        {threads.map((th) => (
          <button
            key={th.slug}
            type="button"
            aria-pressed={active === th.slug}
            onClick={() => {
              setActive(th.slug);
              setPicked(null);
            }}
            className="thread-pill"
            style={{ ["--tc" as string]: tradColor(th.trad) }}
          >
            {th.name}
          </button>
        ))}
      </div>

      <div className="bharata-canvas">
        <svg
          viewBox={viewBox}
          aria-hidden="true"
          focusable="false"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <radialGradient id="bharata-aura" cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="var(--accent-warm)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="280" cy="306" r="256" fill="url(#bharata-aura)" />
          <path
            d={indiaPath}
            fill="var(--surface)"
            fillOpacity="0.6"
            stroke="var(--accent-gold)"
            strokeOpacity="0.42"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d={allDotsPath}
            stroke="var(--accent-gold)"
            strokeOpacity={cur ? "0.2" : "0.55"}
            strokeWidth={cur ? "2.2" : "2.8"}
            strokeLinecap="round"
          />
          {cur && cur.arcs && (
            <path
              d={cur.arcs}
              stroke="var(--c)"
              strokeOpacity="0.72"
              strokeWidth="1.35"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
          )}
          {pins.map((p) => {
            const isSel = sel?.slug === p.slug;
            return (
              <g key={p.slug}>
                {(p.bx !== p.x || p.by !== p.y) && (
                  <line
                    x1={p.x}
                    y1={p.y}
                    x2={p.bx}
                    y2={p.by}
                    stroke="var(--c)"
                    strokeOpacity="0.35"
                    strokeWidth="0.8"
                  />
                )}
                {isSel && (
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="13"
                    stroke="var(--c)"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {pins.map((p) => {
          const isSel = sel?.slug === p.slug;
          return (
            <button
              key={p.slug}
              type="button"
              aria-label={p.name}
              aria-pressed={isSel}
              onClick={() => setPicked(p.slug)}
              className="jyoti-pin"
              style={{
                left: `${(p.bx / 560) * 100}%`,
                top: `${(p.by / 620) * 100}%`,
              }}
            >
              <span className="jyoti-flame" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {sel && (
        <div className="bharata-caption" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold">
                <IntentLink href={`/site/${sel.slug}/`} className="hover:text-[var(--accent-gold)]">
                  {sel.name}
                </IntentLink>
              </h3>
              <p className="text-text-soft text-xs">{sel.place}</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <StatusBadge status={sel.status} />
              <IntentLink href={`/site/${sel.slug}/`} className="link-gold">
                {t("bharata.openSite")} →
              </IntentLink>
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            {cur ? (
              <IntentLink href={`/circuit/${cur.slug}/`} className="link-gold">
                {t("bharata.openCircuit")}: {cur.name} →
              </IntentLink>
            ) : (
              <IntentLink href="/map/" className="link-gold">
                {t("bharata.openMap")} →
              </IntentLink>
            )}
          </div>
        </div>
      )}

      <p className="text-text-soft mt-3 text-center text-[0.68rem] leading-relaxed">
        {t("bharata.boundaryNote")}
      </p>
    </div>
  );
}
