import { useTranslations } from "next-intl";
import { projects } from "@/lib/projects";
import { ProjectGrid } from "@/components/project-grid";
import { Reveal } from "@/components/motion";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function PortfolioPage() {
  const t = useTranslations("Portfolio");
  const s = useTranslations("Sections");
  const tp = useTranslations("Projects");

  const items = projects.map((p) => ({
    ...p,
    title: tp(`${p.key}Title`),
    description: tp(`${p.key}Description`),
  }));

  return (
    <main>
      <section className="container pb-12 pt-36 md:pt-44">
        <Reveal>
          <p className="label">
            <span className="text-primary">(02)</span> {s("work")}
          </p>
          <h1 className="mt-6 text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            {t("title")}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">{t("intro")}</p>
        </Reveal>
      </section>

      <section className="container pb-24">
        <ProjectGrid
          items={items}
          labels={{
            live: s("live"),
            code: s("code"),
            filters: { all: t("all"), drupal: "Drupal", web: "Web", app: "Apps" },
          }}
        />
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
