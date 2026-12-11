import { useTranslations } from "next-intl";
import { Blocks, Cable, MonitorSmartphone, Workflow } from "lucide-react";
import { Reveal, Spotlight, Stagger, StaggerItem } from "./motion";
import { DrupalIcon } from "./social-icons";
import { cn } from "@/utils/cn";

const cards = [
  {
    key: "drupal",
    icon: DrupalIcon,
    tags: ["Custom modules", "Twig", "Migrate API", "Config", "Views", "Paragraphs"],
    className: "md:col-span-2 md:row-span-2",
    big: true,
  },
  { key: "headless", icon: Cable, tags: ["JSON:API", "GraphQL", "REST"] },
  { key: "frontend", icon: MonitorSmartphone, tags: ["Next.js", "React", "Tailwind"] },
  { key: "devops", icon: Workflow, tags: ["DDEV", "Docker", "CI/CD", "Git"] },
  { key: "cms", icon: Blocks, tags: ["Sanity", "DatoCMS", "Drupal"] },
] as const;

export function ServicesBento() {
  const t = useTranslations("Services");

  return (
    <section id="services" className="container py-24 sm:py-32">
      <Reveal className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-sm text-primary">{"// "}{t("eyebrow")}</p>
        <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {t("title")}
        </h2>
      </Reveal>

      <Stagger className="grid auto-rows-[minmax(13rem,auto)] gap-4 md:grid-cols-4">
        {cards.map(({ key, icon: Icon, tags, ...rest }) => {
          const big = "big" in rest && rest.big;
          return (
            <StaggerItem key={key} className={cn("h-full", "className" in rest && rest.className)}>
              <Spotlight className="group h-full rounded-3xl border border-border bg-card">
                <div
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7",
                    big && "bg-gradient-to-br from-drop-600 to-drop-900 text-white"
                  )}
                >
                  {big && (
                    <>
                      <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />
                      <DrupalIcon className="absolute -bottom-16 -right-10 h-72 w-72 text-white/10 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                    </>
                  )}
                  <span
                    className={cn(
                      "relative mb-5 grid h-11 w-11 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
                      big ? "bg-white/15 text-white" : "bg-accent text-primary"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3
                    className={cn(
                      "relative font-display font-bold tracking-tight",
                      big ? "text-3xl sm:text-4xl" : "text-xl"
                    )}
                  >
                    {t(`${key}.title`)}
                  </h3>
                  <p
                    className={cn(
                      "relative mt-2 leading-relaxed",
                      big ? "max-w-md text-lg text-drop-100" : "text-muted-foreground"
                    )}
                  >
                    {t(`${key}.description`)}
                  </p>
                  <ul className="relative mt-auto flex flex-wrap gap-2 pt-6">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium",
                          big ? "bg-white/15 text-white backdrop-blur" : "bg-secondary text-secondary-foreground"
                        )}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Spotlight>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
