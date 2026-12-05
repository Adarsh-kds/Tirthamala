import type { Metadata } from "next";
import { IntentLink } from "@/components/IntentLink";
import { getCircuits } from "@/lib/data";
import { t } from "@/lib/i18n";
import { PageHeading } from "@/components/Article";
import { StatusBadge } from "@/components/Badges";

export const metadata: Metadata = {
  title: t("circuits.title"),
  description: t("circuits.description"),
  alternates: { canonical: "/circuits/" },
};

export default function Circuits() {
  const all = getCircuits();
  const groups = [
    ["traditional", "circuits.traditional"],
    ["regional", "circuits.regional"],
    ["editorial", "circuits.editorial"],
  ] as const;
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <PageHeading crumbs={[{ name: t("nav.circuits") }]} title={t("nav.circuits")} />
      <p className="text-text-soft mt-3 max-w-2xl leading-relaxed">{t("circuits.lede")}</p>
      {groups.map(([kind, key]) => (
        <section key={kind} className="mt-12 border-t border-[var(--glass-border)] pt-9">
          <h2 className="font-display text-2xl font-semibold">{t(key)}</h2>
          <ul className="mt-5 divide-y divide-[var(--glass-border)]">
            {all
              .filter((c) => c.kind === kind)
              .map((c) => (
                <li
                  key={c.slug}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <IntentLink
                      href={`/circuit/${c.slug}/`}
                      className="font-display text-accent text-xl font-medium hover:underline"
                    >
                      {c.name}
                    </IntentLink>{" "}
                    <span className="text-text-soft ml-2 text-sm">
                      {c.members.length} {t("circuit.sites")}
                    </span>
                  </div>
                  <StatusBadge status={c.verification.status} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
