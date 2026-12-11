import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./motion";
import { GithubIcon, LinkedinIcon } from "./social-icons";
import { SOCIAL } from "@/lib/seo";

export function AboutSection() {
  const t = useTranslations("About");
  const facts = ["fact1", "fact2", "fact3"] as const;

  return (
    <section id="about" className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="bg-grid mask-fade-y absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="container grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="mx-auto w-full max-w-sm">
          <figure>
            <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
              <Image
                src="/avatar.webp"
                alt="Oscar Cardoso, Fullstack Developer"
                width={520}
                height={620}
                className="aspect-[5/6] w-full object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center justify-between gap-3 px-1">
              <span>
                <span className="block font-display text-lg font-bold">Oscar Cardoso</span>
                <span className="block text-sm text-muted-foreground">Fullstack Developer</span>
              </span>
              <span className="flex items-center gap-1">
                <a
                  href={SOCIAL.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <GithubIcon className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href={SOCIAL.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <LinkedinIcon className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-3 font-mono text-sm text-primary">{"// "}{t("eyebrow")}</p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {t("title")}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 grid gap-4 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display text-lg font-bold">{t(`${f}.title`)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t(`${f}.text`)}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
