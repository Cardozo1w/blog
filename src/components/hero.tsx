import { useTranslations } from "next-intl";
import { LightningField } from "./lightning-field";

export function Hero() {
  const t = useTranslations("Home");

  const meta = [
    { k: t("nowLabel"), v: t("nowText") },
    { k: t("stackLabel"), v: t("stackText") },
    { k: t("writingLabel"), v: t("writingText") },
  ];

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden border-b">
      <LightningField className="absolute inset-0 h-full w-full" />

      <div className="container pointer-events-none relative flex flex-1 flex-col justify-end pb-10 pt-28">
        <p className="label mb-8">
          <span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse-dot rounded-full bg-primary align-middle" />
          {t("eyebrow")}
        </p>

        <h1 className="text-[clamp(3.75rem,13vw,12rem)] font-semibold leading-[0.86] tracking-[-0.055em]">
          Oscar
          <br />
          Cardoso<span className="text-primary">.</span>
        </h1>

        <p className="mt-10 max-w-3xl text-xl leading-snug text-foreground/75 sm:text-[1.75rem] sm:leading-[1.3]">
          {t.rich("lede", {
            em: (chunks) => <em className="font-serif text-[1.08em] text-foreground">{chunks}</em>,
          })}
        </p>

        <dl className="mt-14 grid gap-6 border-t pt-6 sm:grid-cols-3 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="label">{m.k}</dt>
              <dd className="mt-2 text-sm">{m.v}</dd>
            </div>
          ))}
          <div className="hidden items-end justify-end lg:flex">
            <p className="label [@media(hover:none)]:hidden">{t("hint")}</p>
          </div>
        </dl>
      </div>
    </section>
  );
}
