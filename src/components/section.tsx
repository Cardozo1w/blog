import type { ReactNode } from "react";
import { Reveal } from "./motion";
import { cn } from "@/utils/cn";

/** Swiss-style section: numbered label in the left rail, content on the right. */
export function Section({
  id,
  index,
  label,
  aside,
  children,
  className,
}: {
  id?: string;
  index: string;
  label: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("border-b", className)}>
      <div className="container grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-3">
          <div className="md:sticky md:top-24">
            <p className="label">
              <span className="text-primary">({index})</span> {label}
            </p>
            {aside && <div className="mt-6">{aside}</div>}
          </div>
        </div>
        <Reveal className="md:col-span-9">{children}</Reveal>
      </div>
    </section>
  );
}
