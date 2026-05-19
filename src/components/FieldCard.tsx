import type { ReactNode } from "react";

type FieldCardProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function FieldCard({ eyebrow, title, description, children }: FieldCardProps) {
  return (
    <section className="rounded-lg border border-line bg-card p-5 shadow-soft sm:p-7">
      <div className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
        {description ? (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}
