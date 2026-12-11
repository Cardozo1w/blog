import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  siDocker,
  siDrupal,
  siFigma,
  siGit,
  siGraphql,
  siMysql,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSymfony,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { SectionHeader } from "./section-header";
import { Reveal } from "./motion";

// Monochrome logos, rendered on the server only.
const stack: { group: "backend" | "frontend" | "tools"; items: SimpleIcon[] }[] = [
  { group: "backend", items: [siDrupal, siPhp, siSymfony, siMysql, siPostgresql, siGraphql] },
  { group: "frontend", items: [siReact, siNextdotjs, siTypescript, siTailwindcss, siFigma] },
  { group: "tools", items: [siGit, siDocker, siVercel] },
];

export function AboutSection() {
  const t = useTranslations("About");
  const team = ["team1", "team2", "team3", "team4"] as const;

  return (
    <section id="about" className="border-t bg-muted/40">
      <div className="container py-20 md:py-28">
        <SectionHeader index="03" label={t("label")} title={t("title")} />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Image
              src="/avatar.webp"
              alt="Oscar Cardoso"
              width={520}
              height={620}
              className="aspect-[4/5] w-full max-w-sm border object-cover"
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <p className="text-2xl font-medium leading-[1.3] tracking-tight sm:text-3xl">
              {t.rich("statement", {
                em: (chunks) => <em className="font-serif font-normal text-primary">{chunks}</em>,
              })}
            </p>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
            </div>

            <div className="mt-12 grid gap-8 border-t pt-8 sm:grid-cols-2 xl:grid-cols-4">
              {stack.map(({ group, items }) => (
                <div key={group}>
                  <p className="label">{t(`stack.${group}`)}</p>
                  <ul className="mt-4 space-y-2.5">
                    {items.map((icon) => (
                      <li key={icon.slug} className="flex items-center gap-2.5 text-sm">
                        <svg viewBox="0 0 24 24" aria-hidden className="h-3.5 w-3.5 fill-current opacity-70">
                          <path d={icon.path} />
                        </svg>
                        {icon.title}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="label">{t("stack.team")}</p>
                <ul className="mt-4 space-y-2.5">
                  {team.map((k) => (
                    <li key={k} className="flex items-center gap-2.5 text-sm">
                      <span className="h-px w-3.5 bg-primary" aria-hidden />
                      {t(k)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
