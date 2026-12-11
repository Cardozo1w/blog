import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "./motion";

export function AboutSection() {
  const t = useTranslations("About");
  const facts = ["fact1", "fact2", "fact3"] as const;

  return (
    <section id="about" className="relative overflow-hidden bg-muted/40 py-24 sm:py-32">
      <div className="bg-grid mask-fade-y absolute inset-0 -z-10 opacity-60" aria-hidden />
      <div className="container grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="relative mx-auto w-full max-w-sm">
          {/* rotating gradient ring */}
          <div className="absolute -inset-3 animate-[spin_14s_linear_infinite] rounded-[2.5rem] bg-[conic-gradient(from_0deg,theme(colors.drop.500),theme(colors.cyan.400),theme(colors.lime.400),theme(colors.drop.500))] opacity-70 blur-xl" />
          <div className="relative overflow-hidden rounded-[2rem] border-4 border-background shadow-2xl">
            <Image
              src="/avatar.webp"
              alt="Oscar Cardoso"
              width={520}
              height={620}
              className="aspect-[5/6] w-full object-cover"
            />
          </div>
          <div className="absolute -right-4 -top-4 rotate-6 rounded-2xl bg-lime-400 px-4 py-2 font-display text-sm font-bold text-black shadow-lg">
            {t("sticker")}
          </div>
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
