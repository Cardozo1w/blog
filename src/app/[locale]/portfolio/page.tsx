import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/json-ld";
import { HREFLANG, OG_LOCALE, SITE_URL, alternatesFor } from "@/lib/seo";
import { ProjectGrid, type Project } from "@/components/project-grid";
import { Reveal } from "@/components/motion";
import { ServicesBento } from "@/components/services-bento";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

function useProjects(): Project[] {
  const t = useTranslations("Projects");
  return [
    {
      id: 3,
      title: t("labfemTitle"),
      description: t("labfemDescription"),
      image: "/projects/labfem.webp",
      projectUrl: "https://labfem.vercel.app/",
      sourceCodeUrl: "https://github.com/Cardozo1w/labfem",
      technologies: ["Drupal", "Gatsby", "GraphQL", "Tailwind CSS", "Vercel"],
      category: "drupal",
    },
    {
      id: 4,
      title: t("myDreamPlaceTitle"),
      description: t("myDreamPlaceDescription"),
      image: "/projects/my-dream-place.webp",
      projectUrl: "https://com-gatsby-drupal.vercel.app/",
      sourceCodeUrl: "https://github.com/Cardoso1205/com.gatsby.drupal",
      technologies: ["Drupal", "Gatsby", "GraphQL", "Tailwind CSS", "CI/CD"],
      category: "drupal",
    },
    {
      id: 0,
      title: t("iosCalculatorTitle"),
      description: t("iosCalculatorDescription"),
      image: "/projects/ios-calculator.webp",
      sourceCodeUrl: "https://github.com/Cardozo1w/calculator-react-native",
      technologies: ["React Native", "TypeScript", "Android", "iOS"],
      category: "app",
    },
    {
      id: 1,
      title: t("blogCardosoTitle"),
      description: t("blogCardosoDescription"),
      image: "/projects/blog-cardoso.webp",
      projectUrl: "https://www.oscar-cardoso.com/",
      sourceCodeUrl: "https://github.com/Cardozo1w/blog",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Sanity", "Vercel"],
      category: "web",
    },
    {
      id: 2,
      title: t("raffleSystemTitle"),
      description: t("raffleSystemDescription"),
      image: "/projects/raffle-system.webp",
      projectUrl: "https://v0-raffle-ticket-interface.vercel.app/",
      sourceCodeUrl: "https://github.com/Cardozo1w/raffle-system",
      technologies: ["Next.js", "Shadcn", "Supabase", "Tailwind CSS", "Vercel"],
      category: "app",
    },
    {
      id: 5,
      title: t("hotelGatsbySiteTitle"),
      description: t("hotelGatsbySiteDescription"),
      image: "/projects/hotel-gatsby-site.webp",
      projectUrl: "https://hotel-gatsby-site.netlify.app/",
      sourceCodeUrl: "https://github.com/Cardozo1w/hotel-gatsby",
      technologies: ["Gatsby", "Styled Components", "DatoCMS", "GraphQL"],
      category: "web",
    },
    {
      id: 6,
      title: t("blogCafeTitle"),
      description: t("blogCafeDescription"),
      image: "/projects/blog-cafe.webp",
      projectUrl: "https://cardoso2.netlify.app/",
      technologies: ["HTML", "CSS"],
      category: "web",
    },
    {
      id: 7,
      title: t("bienesRaicesTitle"),
      description: t("bienesRaicesDescription"),
      image: "/projects/bienes-raices.webp",
      projectUrl: "https://cardoso1.netlify.app/",
      technologies: ["HTML", "CSS"],
      category: "web",
    },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Portfolio" });
  const title = t("metaTitle");
  const description = t("heroAbout");
  return {
    title,
    description,
    alternates: alternatesFor(locale, "/portfolio"),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/portfolio`,
      siteName: "Oscar Cardoso",
      locale: OG_LOCALE[locale],
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Oscar Cardoso" }],
    },
  };
}

export default function PortfolioPage() {
  const t = useTranslations("Portfolio");
  const card = useTranslations("Card");
  const locale = useLocale();
  const projects = useProjects();
  const url = `${SITE_URL}/${locale}/portfolio`;
  const jsonLd = {
    "@type": "CollectionPage",
    "@id": url,
    url,
    name: t("metaTitle"),
    description: t("heroAbout"),
    inLanguage: HREFLANG[locale],
    author: { "@id": `${SITE_URL}/#person` },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Oscar Cardoso", item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: t("metaTitle"), item: url },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.description,
          image: `${SITE_URL}${p.image}`,
          ...(p.projectUrl ? { url: p.projectUrl } : {}),
          ...(p.sourceCodeUrl ? { codeRepository: p.sourceCodeUrl } : {}),
          keywords: p.technologies.join(", "),
          creator: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  };

  return (
    <div className="min-h-screen">
      <JsonLd data={jsonLd} />
      <section className="relative isolate overflow-hidden pb-16 pt-32 sm:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-grid mask-fade-y absolute inset-0" />
          <div className="animate-aurora absolute -left-20 -top-32 h-96 w-96 rounded-full bg-drop-500/25 blur-[110px]" />
          <div className="animate-aurora-slow absolute right-0 top-10 h-80 w-80 rounded-full bg-cyan-400/20 blur-[110px]" />
        </div>
        <div className="container">
          <Reveal>
            <p className="mb-3 font-mono text-sm text-primary">{"// "}{t("eyebrow")}</p>
            <h1 className="max-w-4xl font-display text-5xl font-extrabold tracking-tight text-balance sm:text-7xl">
              {t("heroTitle")}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">{t("heroAbout")}</p>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="container pb-12">
        <ProjectGrid
          projects={projects}
          labels={{
            all: t("all"),
            drupal: "Drupal",
            web: "Web",
            app: "Apps",
            view: card("viewProject"),
            source: card("viewSource"),
          }}
        />
      </section>

      <ServicesBento />
      <ContactSection />
      <Footer />
    </div>
  );
}
