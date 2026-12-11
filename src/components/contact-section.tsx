import { useTranslations } from "next-intl";
import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "./motion";
import { GithubIcon, LinkedinIcon } from "./social-icons";

const EMAIL = "oscar1w2e@gmail.com";

const ContactSection = () => {
  const t = useTranslations("Contact");

  return (
    <section id="contact" className="container py-24 sm:py-32">
      <Reveal>
        <div className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-drop-600 via-drop-800 to-drop-950 px-6 py-16 text-center text-white sm:px-16 sm:py-24">
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="animate-aurora absolute -left-20 -top-20 h-80 w-80 rounded-full bg-cyan-400/30 blur-[90px]" />
            <div className="animate-aurora-slow absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-lime-400/25 blur-[100px]" />
            <div className="bg-grid absolute inset-0 opacity-20" />
          </div>

          <p className="mb-4 font-mono text-sm text-drop-200">{"// "}{t("eyebrow")}</p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-drop-100">{t("description")}</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-drop-900 shadow-xl transition-transform hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              <Mail className="h-4 w-4" />
              {t("button")}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/oscar2so/"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur transition-colors hover:bg-white/20"
            >
              <LinkedinIcon className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="https://github.com/Cardozo1w"
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/10 backdrop-blur transition-colors hover:bg-white/20"
            >
              <GithubIcon className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default ContactSection;
