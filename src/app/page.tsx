import { IntentLink } from "@/components/IntentLink";
import { getCards, getRegions } from "@/lib/catalog";
import { getCircuits, getTraditions } from "@/lib/data";
import { t } from "@/lib/i18n";
import { Hub } from "@/components/hub/Hub";
import { Hero } from "@/components/home/Hero";
import { BharataFlow } from "@/components/home/BharataFlow";
import { SampradayaSangama, YatraFlow } from "@/components/home/Sections";
import { SectionHeading } from "@/components/motifs/Ornament";

const HERO_CHIPS = ["char-dham", "jyotirlingas", "shakti-peethas", "ashtavinayak"];
const FEATURED_YATRAS = [
  "char-dham",
  "jyotirlingas",
  "ashtadasha-maha-shakti-peethas",
  "divya-desams",
  "chota-char-dham",
  "ashtavinayak",
];

export default function Home() {
  const cards = getCards();
  const allTraditions = getTraditions();
  const traditions = allTraditions.map((x) => ({ slug: x.slug, name: x.name }));
  const regions = getRegions().map((r) => ({ name: r.name }));
  const allCircuits = getCircuits();
  const bySlug = new Map(allCircuits.map((c) => [c.slug, c]));
  const mainCircuits = FEATURED_YATRAS.map((s) => bySlug.get(s)).filter((c) => c !== undefined);

  const published = cards.filter((c) => c.contentState === "published").length;
  const verified = cards.filter((c) => c.status === "verified").length;

  const chips = HERO_CHIPS.map((s) => bySlug.get(s))
    .filter((c) => c !== undefined)
    .map((c) => ({ slug: c.slug, name: c.name.replace(/^The /, "").replace(/\s*\(.*\)$/, "") }));

  return (
    <main id="main" className="home">
      <Hero
        chips={chips}
        stats={[
          { value: cards.length, label: t("hero.stat.sites") },
          { value: verified, label: t("hero.stat.verified") },
          { value: allCircuits.length, label: t("hero.stat.circuits") },
        ]}
      />

      <BharataFlow />

      <YatraFlow
        circuits={mainCircuits.map((c) => ({
          slug: c.slug,
          name: c.name,
          count: c.members.length,
          tradition: c.traditions[0] ?? "other",
          blurb: c.description,
        }))}
      />

      <SampradayaSangama
        traditions={allTraditions.map((x) => ({
          slug: x.slug,
          name: x.name,
          count: cards.filter((c) => c.traditions.includes(x.slug)).length,
        }))}
      />

      <section id="atlas" aria-labelledby="atlas-h" className="calm-section scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="atlas-h"
            eyebrow={t("home.atlasEyebrow")}
            title={t("home.atlasTitle")}
            lede={t("home.lede")}
          />
          <p className="text-text-soft mt-3 text-center text-xs">
            {cards.length} {t("home.sitesCount")} · {published} {t("home.publishedCount")} ·{" "}
            <IntentLink href="/about/#verification" className="link-gold">
              {t("home.howVerified")}
            </IntentLink>
          </p>
          <div className="mt-12">
            <Hub
              initial={cards.slice(0, 24)}
              total={cards.length}
              traditions={traditions}
              regions={regions}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
