"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./social-icons";
import { Spotlight } from "./motion";
import { cn } from "@/utils/cn";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  projectUrl?: string;
  sourceCodeUrl?: string;
  technologies: string[];
  category: "drupal" | "web" | "app";
};

type Labels = { all: string; drupal: string; web: string; app: string; view: string; source: string };

export function ProjectGrid({ projects, labels }: { projects: Project[]; labels: Labels }) {
  const [filter, setFilter] = useState<"all" | Project["category"]>("all");
  const filters = (["all", "drupal", "web", "app"] as const).filter(
    (f) => f === "all" || projects.some((p) => p.category === f)
  );
  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <LayoutGroup>
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = f === filter;
          const count = f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full border px-5 py-2 text-sm font-semibold transition-colors",
                active ? "border-transparent text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              {labels[f]} <span className="ml-1 opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <Spotlight className="group h-full rounded-3xl border border-border bg-card">
                <div className="flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.map((tech) => (
                        <li key={tech} className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex gap-2 pt-6">
                      {p.projectUrl && (
                        <a
                          href={p.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-transform hover:scale-[1.03]"
                        >
                          {labels.view} <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {p.sourceCodeUrl && (
                        <a
                          href={p.sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-accent"
                        >
                          <GithubIcon className="h-4 w-4" /> {labels.source}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Spotlight>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
