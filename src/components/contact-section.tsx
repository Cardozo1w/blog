import { useTranslations } from "next-intl";

const EMAIL = "oscar1w2e@gmail.com";

const ContactSection = () => {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="dark relative isolate overflow-hidden border-t bg-[#05060a] text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_50%_120%,rgba(61,107,255,0.25),transparent)]" />
      <div className="container flex flex-col items-center py-24 text-center md:py-32">
        <p className="label">
          <span className="text-primary">(04)</span> {t("label")}
        </p>
        <p className="mt-6 max-w-2xl text-3xl font-medium leading-[1.2] tracking-tight sm:text-5xl">
          {t.rich("title", {
            em: (chunks) => <em className="font-serif font-normal text-primary">{chunks}</em>,
          })}
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-10 inline-flex items-center gap-3 bg-foreground px-7 py-4 font-mono text-xs uppercase tracking-[0.14em] text-background transition-colors hover:bg-primary hover:text-white"
        >
          {EMAIL} <span aria-hidden>↗</span>
        </a>
        <div className="mt-8 flex gap-8">
          <a href="https://www.linkedin.com/in/oscar2so/" target="_blank" rel="noopener noreferrer" className="label text-foreground hover:text-primary">
            <span className="link-draw">LinkedIn</span> ↗
          </a>
          <a href="https://github.com/Cardozo1w" target="_blank" rel="noopener noreferrer" className="label text-foreground hover:text-primary">
            <span className="link-draw">GitHub</span> ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
