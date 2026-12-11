"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ProjectCategory } from "@/lib/projects";
import { cn } from "@/utils/cn";

export type WorkItem = {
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

/**
 * Projects as numbered rows. On desktop a small screenshot follows the cursor
 * over the hovered row — the only motion here.
 */
export function WorkList({ items, labels }: { items: WorkItem[]; labels: Labels }) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [hovered, setHovered] = useState<WorkItem | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 30 });
  const sy = useSpring(y, { stiffness: 300, damping: 30 });

  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const filterKeys = labels.filters
    ? (["all", "drupal", "web", "app"] as const).filter((f) => f === "all" || items.some((i) => i.category === f))
    : [];

  const onMove = (e: MouseEvent) => {
    x.set(e.clientX + 24);
    y.set(e.clientY - 90);
  };

  return (
    <div onMouseMove={onMove}>
      {labels.filters && (
        <div className="mb-8 flex flex-wrap gap-6">
          {filterKeys.map((f) => {
            const count = f === "all" ? items.length : items.filter((i) => i.category === f).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                  f === filter ? "text-foreground underline decoration-primary decoration-2 underline-offset-[6px]" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {labels.filters![f]} <sup className="text-primary">{count}</sup>
              </button>
            );
          })}
        </div>
      )}

      <ul className="border-b" onMouseLeave={() => setHovered(null)}>
        {visible.map((item, i) => (
          <li
            key={item.key}
            onMouseEnter={() => setHovered(item)}
            className="group grid gap-x-6 gap-y-3 border-t py-7 sm:grid-cols-12"
          >
            <span className="label pt-1.5 sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <div className="sm:col-span-6">
              <h3 className="text-2xl font-medium tracking-tight transition-colors duration-300 group-hover:text-primary">
                {item.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
            <p className="label pt-1.5 sm:col-span-3">{item.stack.join(" · ")}</p>
            <div className="flex gap-5 pt-1 sm:col-span-2 sm:justify-end">
              {item.projectUrl && (
                <a href={item.projectUrl} target="_blank" rel="noopener noreferrer" className="label whitespace-nowrap text-foreground hover:text-primary">
                  <span className="link-draw">{labels.live}</span> ↗
                </a>
              )}
              {item.sourceCodeUrl && (
                <a href={item.sourceCodeUrl} target="_blank" rel="noopener noreferrer" className="label whitespace-nowrap text-foreground hover:text-primary">
                  <span className="link-draw">{labels.code}</span> ↗
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      {/* cursor-following preview (desktop pointers only) */}
      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-30 hidden w-72 overflow-hidden border bg-background shadow-2xl transition-opacity duration-200 [@media(hover:hover)]:lg:block",
          hovered ? "opacity-100" : "opacity-0"
        )}
      >
        {hovered && (
          <Image src={hovered.image} alt="" width={576} height={360} className="aspect-[16/10] w-full object-cover object-top" />
        )}
      </motion.div>
    </div>
  );
}
