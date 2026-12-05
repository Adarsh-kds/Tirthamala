import type { Metadata } from "next";
import { IntentLink } from "@/components/IntentLink";
import { getRegions } from "@/lib/catalog";
import { t } from "@/lib/i18n";
import { PageHeading } from "@/components/Article";

export const metadata: Metadata = {
  title: t("nav.regions"),
  description: t("states.description"),
  alternates: { canonical: "/states/" },
};

export default function States() {
  return (
    <main id="main" className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      <PageHeading crumbs={[{ name: t("nav.regions") }]} title={t("nav.regions")} />
      <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {getRegions().map((r) => (
          <li
            key={r.slug}
            className="flex items-baseline justify-between border-b border-[var(--glass-border)] pb-2.5"
          >
            <IntentLink className="hover:text-[var(--accent-gold)]" href={`/state/${r.slug}/`}>
              {r.name}
            </IntentLink>
            <span className="text-text-soft text-xs">{r.count}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
