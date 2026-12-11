import type { ReactNode } from "react";

/** "(01) Blog" label, a big title and an optional link on the right. */
export function SectionHeader({
  index,
  label,
  title,
  action,
}: {
  index: string;
  label: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <div>
        <p className="label">
          <span className="text-primary">({index})</span> {label}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
