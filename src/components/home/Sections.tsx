import { IntentLink } from "@/components/IntentLink";
import { t } from "@/lib/i18n";
import { TraditionIcon } from "../motifs/TraditionIcon";
import { SectionHeading } from "../motifs/Ornament";
import { tradColor } from "../Badges";

export type CircuitStreamItem = {
  slug: string;
  name: string;
  count: number;
  tradition: string;
  blurb: string;
};

export function YatraFlow({ circuits }: { circuits: CircuitStreamItem[] }) {
  return (
    <section id="journeys" aria-labelledby="circuits-h" className="calm-section scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          id="circuits-h"
          eyebrow={t("home.circuitsEyebrow")}
          title={t("home.circuits")}
          lede={t("home.circuitsLede")}
        />

        <ul
          className="mt-14 grid gap-x-14 gap-y-9 md:grid-cols-2"
          aria-label={t("home.scrollHint")}
        >
          {circuits.map((c) => (
            <li key={c.slug} className="reveal">
              <IntentLink
                href={`/circuit/${c.slug}/`}
                className="yatra-row"
                style={{ ["--c" as string]: tradColor(c.tradition) }}
              >
                <span className="yatra-icon" aria-hidden="true">
                  <TraditionIcon slug={c.tradition} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl leading-snug font-semibold">
                      {c.name}
                    </span>
                    <span
                      className="shrink-0 text-xs tracking-wider uppercase"
                      style={{ color: "var(--c)" }}
                    >
                      {c.count} {t("circuit.sites")}
                    </span>
                  </span>
                  <span className="text-text-soft mt-1.5 line-clamp-2 block text-[0.88rem] leading-relaxed">
                    {c.blurb}
                  </span>
                </span>
              </IntentLink>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center">
          <IntentLink href="/circuits/" className="link-gold text-sm">
            {t("home.allCircuits")} →
          </IntentLink>
        </p>
      </div>
    </section>
  );
}

export type TradStreamItem = {
  slug: string;
  name: string;
  count: number;
};

export function SampradayaSangama({ traditions }: { traditions: TradStreamItem[] }) {
  return (
    <section id="sampradaya" aria-labelledby="trad-h" className="calm-section scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4">
        <SectionHeading
          id="trad-h"
          eyebrow={t("home.traditionsEyebrow")}
          title={t("home.traditions")}
          lede={t("home.traditionsLede")}
        />

        <ul className="mt-14 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {traditions.map((x) => (
            <li key={x.slug} className="reveal">
              <IntentLink
                href={`/tradition/${x.slug}/`}
                className="sangama-link"
                style={{ ["--c" as string]: tradColor(x.slug) }}
              >
                <span className="sangama-halo" aria-hidden="true">
                  <TraditionIcon slug={x.slug} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-lg leading-snug font-semibold">
                    {x.name}
                  </span>
                  <span className="text-text-soft text-xs">
                    {x.count} {t("home.sitesCount")}
                  </span>
                </span>
              </IntentLink>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center">
          <IntentLink href="/traditions/" className="link-gold text-sm">
            {t("home.allTraditions")} →
          </IntentLink>
        </p>
      </div>
    </section>
  );
}
