import { PageHeading } from "./Article";

export function Page({
  title,
  crumb,
  children,
}: {
  title: string;
  crumb: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <PageHeading crumbs={[{ name: crumb }]} title={title} />
      <div className="[&_h2]:font-display mt-6 space-y-5 leading-[1.78] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-11 [&_h2]:border-t [&_h2]:border-[var(--glass-border)] [&_h2]:pt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </main>
  );
}
