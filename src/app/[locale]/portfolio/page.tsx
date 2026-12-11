import { useTranslations } from "next-intl";
import { projects } from "@/lib/projects";
import { WorkList } from "@/components/work-list";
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
      <section className="border-b">
        <div className="container pb-16 pt-36 md:pt-44">
          <Reveal>
            <p className="label">
              <span className="text-primary">(02)</span> {s("work")}
            </p>
            <h1 className="mt-8 text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              {t("title")}
              <span className="text-primary">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl text-muted-foreground">{t("intro")}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-b">
        <div className="container py-16 md:py-24">
          <WorkList
            items={items}
            labels={{
              live: s("live"),
              code: s("code"),
              filters: { all: t("all"), drupal: "Drupal", web: "Web", app: "Apps" },
            }}
          />
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
