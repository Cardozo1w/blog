import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Moon } from "./moon";

export function Hero({ latest }: { latest?: { title: string; href: string } }) {
  const t = useTranslations("Home");
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden border-b">
      <div className="container grid min-h-[100svh] items-center gap-16 pb-16 pt-28 lg:grid-cols-12 lg:gap-8">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="label">
            <span className="text-primary">●</span> {t("eyebrow")}
          </p>

          <h1 className="mt-6 text-[clamp(3.5rem,9.5vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.055em]">
            Oscar
            <br />
            Cardoso<span className="text-primary">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-snug text-foreground/75 sm:text-2xl">
            {t.rich("lede", {
              em: (chunks) => <em className="font-serif text-[1.08em] text-foreground">{chunks}</em>,
            })}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <LocaleLink
              href="/#blog"
              className="inline-flex items-center gap-3 bg-foreground px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {t("ctaBlog")} <span aria-hidden>↓</span>
            </LocaleLink>
            <LocaleLink
              href="/portfolio"
              className="inline-flex items-center gap-3 border border-foreground/25 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
            >
              {t("ctaProjects")} <span aria-hidden>→</span>
            </LocaleLink>
          </div>

          {latest && (
            <Link href={latest.href} className="group mt-12 block max-w-xl border-t pt-5">
              <span className="label">{t("latest")}</span>
              <span className="mt-2 flex items-baseline justify-between gap-6 text-lg font-medium tracking-tight transition-colors group-hover:text-primary">
                <span className="link-draw">{latest.title}</span>
                <span aria-hidden>↗</span>
              </span>
            </Link>
          )}
        </div>

        <div className="order-1 mx-auto w-full max-w-[17rem] sm:max-w-sm lg:order-2 lg:col-span-5 lg:max-w-[28rem]">
          <Moon lang={locale === "es-mx" ? "es" : "en"} />
        </div>
      </div>
    </section>
  );
}
