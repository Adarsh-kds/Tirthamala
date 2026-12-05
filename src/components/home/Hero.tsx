import Link from "next/link";
import { t } from "@/lib/i18n";
import { Mandala } from "../motifs/Mandala";
import { Mountains, Stars, Temples, TemplesCopy } from "../motifs/Skyline";
import { Lotus } from "../motifs/Ornament";
import { HeroParallax, HeroSearch } from "./HeroClient";

type Chip = { slug: string; name: string };
type Stat = { value: number; label: string };

export function Hero({ chips, stats }: { chips: Chip[]; stats: Stat[] }) {
  return (
    <HeroParallax className="hero">
      <div className="hero-sky" aria-hidden="true" />
      <div className="hero-layer hero-stars" data-depth="6,4" aria-hidden="true">
        <Stars />
      </div>
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-layer hero-mandala" data-depth="-10,-8" aria-hidden="true">
        <Mandala className="mandala-spin h-full w-full" />
      </div>
      <div className="hero-layer hero-mountains" data-depth="8,3" aria-hidden="true">
        <Mountains />
      </div>
      <div className="hero-river" aria-hidden="true">
        <div className="hero-reflection">
          <TemplesCopy of="main" />
        </div>
        <span className="float-diya" style={{ left: "24%", animationDelay: "0s" }} />
        <span className="float-diya" style={{ left: "53%", animationDelay: "-9s" }} />
        <span className="float-diya" style={{ left: "78%", animationDelay: "-4s" }} />
      </div>
      <div className="hero-layer hero-temples" data-depth="14,0" aria-hidden="true">
        <Temples id="main" />
      </div>
      <div className="hero-mist" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-om" aria-hidden="true">
          <span lang="sa" className="font-sanskrit">
            ॐ
          </span>
        </div>
        <p className="eyebrow hero-in" style={{ animationDelay: "0.1s" }}>
          {t("hero.eyebrow")}
        </p>
        <h1 id="hero-title" className="hero-title hero-in" style={{ animationDelay: "0.22s" }}>
          <span className="sr-only">{t("site.title")}</span>
          <span lang="sa" aria-hidden="true" className="font-sanskrit gold-text">
            {t("hero.titleSa")}
          </span>
        </h1>
        <p className="hero-tagline hero-in" style={{ animationDelay: "0.34s" }}>
          {t("hero.titleEn")}
        </p>
        <p className="hero-lede hero-in" style={{ animationDelay: "0.46s" }}>
          {t("hero.lede")}
        </p>
        <div className="hero-in mt-8 w-full max-w-lg" style={{ animationDelay: "0.58s" }}>
          <HeroSearch />
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[0.78rem]">
            <span className="text-text-soft">{t("hero.popular")}</span>
            {chips.map((c) => (
              <Link key={c.slug} href={`/circuit/${c.slug}/`} className="chip">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
        <dl className="hero-mala-stats hero-in" style={{ animationDelay: "0.7s" }}>
          {stats.map((s) => (
            <div key={s.label} className="hero-mala-bead">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="font-display gold-text text-2xl font-semibold md:text-3xl">
                  {s.value}
                </span>
                <span aria-hidden="true">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <a href="#punyabhumi" className="scroll-cue">
        <Lotus className="h-4 w-6" />
        <span>{t("hero.scroll")}</span>
      </a>
    </HeroParallax>
  );
}
