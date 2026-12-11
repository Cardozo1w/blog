"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectCategory } from "@/lib/projects";
import { cn } from "@/utils/cn";

export type ProjectItem = {
  key: string;
  title: string;
  description: string;
  image: string;
  projectUrl?: string;
  sourceCodeUrl?: string;
  stack: string[];
  category: ProjectCategory;
};

type Labels = { live: string; code: string; filters?: Record<"all" | ProjectCategory, string> };

export function ProjectGrid({ items, labels }: { items: ProjectItem[]; labels: Labels }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const filterKeys = labels.filters
    ? (["all", "drupal", "web", "app"] as const).filter((f) => f === "all" || items.some((i) => i.category === f))
    : [];

  return (
    <div>
      {labels.filters && (
        <div className="mb-8 flex flex-wrap gap-2">
          {filterKeys.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                f === filter
                  ? "border-foreground bg-foreground text-background"
                  : "text-muted-foreground hover:border-foreground/50 hover:text-foreground"
              )}
            >
              {labels.filters![f]}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.key} className="group flex flex-col border bg-card transition-colors duration-300 hover:border-foreground/40">
            <a
              href={p.projectUrl ?? p.sourceCodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] overflow-hidden border-b bg-muted"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </a>
            <div className="flex flex-1 flex-col p-6">
              <p className="label">{p.stack.join(" · ")}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              <div className="mt-auto flex gap-6 pt-6">
                {p.projectUrl && (
                  <a href={p.projectUrl} target="_blank" rel="noopener noreferrer" className="label whitespace-nowrap text-foreground hover:text-primary">
                    <span className="link-draw">{labels.live}</span> ↗
                  </a>
                )}
                {p.sourceCodeUrl && (
                  <a href={p.sourceCodeUrl} target="_blank" rel="noopener noreferrer" className="label whitespace-nowrap text-foreground hover:text-primary">
                    <span className="link-draw">{labels.code}</span> ↗
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
