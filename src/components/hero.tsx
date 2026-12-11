import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { AstronautLoader } from "./astronaut-loader";

/** Always-dark "space" hero with the 3D astronaut floating between the names. */
export function Hero() {
  const t = useTranslations("Home");

  return (
    <section className="dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#05060a] text-foreground">
      {/* faint horizon glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(61,107,255,0.22),transparent)]"
      />

      <div className="relative flex-1">
        <AstronautLoader />

        {/* name, split around the astronaut */}
        <h1
          className="pointer-events-none absolute inset-x-0 top-[9%] z-0 flex flex-col items-center px-4 text-center text-[clamp(3rem,13vw,6rem)] font-semibold uppercase leading-[0.85] tracking-[-0.05em] lg:top-1/2 lg:-translate-y-1/2 lg:flex-row lg:justify-between lg:px-[4vw] lg:text-[clamp(4rem,9.5vw,10rem)]"
        >
          <span>Oscar</span>
          <span>
            Cardoso<span className="text-primary">.</span>
          </span>
        </h1>
      </div>

      <div className="container relative z-10 flex flex-col items-center pb-12 text-center">
        <p className="label">
          <span className="text-primary">●</span> {t("eyebrow")}
        </p>
        <p className="mt-4 max-w-xl text-lg leading-snug text-foreground/75 sm:text-xl">
          {t.rich("lede", {
            em: (chunks) => <em className="font-serif text-[1.1em] text-foreground">{chunks}</em>,
          })}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-3 bg-foreground px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-primary hover:text-white"
          >
            {t("ctaBlog")} <span aria-hidden>↓</span>
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 border border-foreground/30 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-foreground"
          >
            {t("ctaProjects")} <span aria-hidden>→</span>
          </Link>
        </div>
        <p className="label mt-8 hidden md:block">{t("hint")}</p>
      </div>
    </section>
  );
}
