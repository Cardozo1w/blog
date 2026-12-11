import { useTranslations } from "next-intl";
import { Section } from "./section";

const EMAIL = "oscar1w2e@gmail.com";

const ContactSection = () => {
  const t = useTranslations("Contact");

  return (
    <Section id="contact" index="04" label={t("label")} className="border-b-0">
      <p className="max-w-2xl text-3xl font-medium leading-[1.2] tracking-tight sm:text-[2.6rem]">
        {t.rich("title", {
          em: (chunks) => <em className="font-serif font-normal text-primary">{chunks}</em>,
        })}
      </p>

      <a
        href={`mailto:${EMAIL}`}
        className="group mt-12 inline-block break-all text-[clamp(1.9rem,6.2vw,5.5rem)] font-semibold leading-none tracking-[-0.04em] transition-colors hover:text-primary"
      >
        <span className="link-draw pb-1">{EMAIL}</span>
      </a>

      <div className="mt-12 flex flex-wrap gap-8">
        <a href="https://www.linkedin.com/in/oscar2so/" target="_blank" rel="noopener noreferrer" className="label text-foreground hover:text-primary">
          <span className="link-draw">LinkedIn</span> ↗
        </a>
        <a href="https://github.com/Cardozo1w" target="_blank" rel="noopener noreferrer" className="label text-foreground hover:text-primary">
          <span className="link-draw">GitHub</span> ↗
        </a>
      </div>
    </Section>
  );
};

export default ContactSection;
