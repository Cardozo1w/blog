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
import { Section } from "./section";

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
    <Section
      id="about"
      index="03"
      label={t("label")}
      aside={
        <Image
          src="/avatar.webp"
          alt="Oscar Cardoso"
          width={320}
          height={380}
          className="w-36 grayscale transition-[filter] duration-500 hover:grayscale-0 md:w-44"
        />
      }
    >
      <p className="max-w-4xl text-3xl font-medium leading-[1.2] tracking-tight sm:text-[2.6rem]">
        {t.rich("statement", {
          em: (chunks) => <em className="font-serif font-normal text-primary">{chunks}</em>,
        })}
      </p>

      <div className="mt-12 grid max-w-4xl gap-8 text-lg leading-relaxed text-muted-foreground sm:grid-cols-2">
        <p>{t("p1")}</p>
        <p>{t("p2")}</p>
      </div>

      <div className="mt-16 grid gap-10 border-t pt-8 sm:grid-cols-2 lg:grid-cols-4">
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
    </Section>
  );
}
