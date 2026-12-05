import type { Metadata } from "next";
import { IntentLink } from "@/components/IntentLink";
import { getTraditions } from "@/lib/data";
import { getCards } from "@/lib/catalog";
import { t } from "@/lib/i18n";
import { PageHeading } from "@/components/Article";
import { tradColor } from "@/components/Badges";
import { TraditionIcon } from "@/components/motifs/TraditionIcon";

export const metadata: Metadata = {
  title: t("nav.traditions"),
  description: t("traditions.description"),
  alternates: { canonical: "/traditions/" },
};

export default function Traditions() {
  const cards = getCards();
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <PageHeading crumbs={[{ name: t("nav.traditions") }]} title={t("nav.traditions")} />
      <ul className="mt-8 divide-y divide-[var(--glass-border)]">
        {getTraditions().map((x) => (
          <li
            key={x.slug}
            className="flex items-start gap-4 py-5"
            style={{ ["--c" as string]: tradColor(x.slug) }}
          >
            <span className="sangama-halo mt-0.5" aria-hidden="true">
              <TraditionIcon slug={x.slug} className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <IntentLink
                  href={`/tradition/${x.slug}/`}
                  className="font-display text-accent text-2xl font-semibold hover:underline"
                >
                  {x.name}
                </IntentLink>
                <span className="text-text-soft text-sm">
                  {cards.filter((c) => c.traditions.includes(x.slug)).length} {t("home.sitesCount")}
                </span>
              </div>
              <p className="text-text-soft mt-1 text-[0.92rem] leading-relaxed">{x.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
