import type { ReactNode } from "react";
import { t } from "@/lib/i18n";
import type { Source } from "@/lib/schema";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHeading({
  crumbs,
  title,
  large,
}: {
  crumbs: Crumb[];
  title: string;
  large?: boolean;
}) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <h1
        className={`font-display text-accent mt-5 text-4xl leading-tight font-semibold ${large ? "md:text-5xl" : ""}`}
      >
        {title}
      </h1>
    </>
  );
}

// Sections render lazily (content-visibility); `eager` is for ones holding a map, which needs real layout.
export function Section({
  id,
  title,
  eager,
  children,
}: {
  id: string;
  title: string;
  eager?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className={`${eager ? "" : "cv-auto"}mt-11 border-t border-[var(--glass-border)] pt-9 leading-relaxed`}
    >
      <h2 id={`${id}-h`} className="font-display text-accent text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export const Paras = ({ text }: { text?: string }) =>
  text?.split(/\n{2,}/).map((p, i) => (
    <p key={i} className="mt-4 max-w-[68ch] leading-[1.78]">
      {p}
    </p>
  ));

export function DraftNote({ children }: { children: ReactNode }) {
  return (
    <aside
      role="note"
      className="mt-7 rounded-2xl border border-[var(--glass-border)] px-5 py-4 text-sm leading-relaxed"
      style={{ background: "var(--surface)" }}
    >
      <strong>{t("site.draftTitle")}</strong> {children}
    </aside>
  );
}

export function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length === 0) return <p className="mt-3">{t("site.noSources")}</p>;
  return (
    <ol className="mt-4 list-decimal space-y-2.5 pl-6 leading-relaxed">
      {sources.map((x, i) => (
        <li key={i} id={`src-${i + 1}`}>
          <a className="underline underline-offset-4" href={x.url} rel="noopener noreferrer">
            {x.title}
          </a>
          {x.publisher ? `, ${x.publisher}` : ""}{" "}
          <span className="text-text-soft text-sm">
            ({t(`source.${x.type}`)}; {t("site.accessed")} {x.accessed})
          </span>
        </li>
      ))}
    </ol>
  );
}
