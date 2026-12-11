import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";
import { GithubIcon, LinkedinIcon } from "./social-icons";

const Footer = () => {
  const t = useTranslations("Footer");
  const nav = useTranslations("Navigation");

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="container flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <Logo className="h-9 w-9" />
            <span className="font-display text-lg font-bold">Oscar Cardoso</span>
          </div>
          <p className="mt-3 text-muted-foreground">{t("description")}</p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium">
          <Link href="/#posts" className="text-muted-foreground hover:text-foreground">
            {nav("posts")}
          </Link>
          <Link href="/#about" className="text-muted-foreground hover:text-foreground">
            {nav("about")}
          </Link>
          <Link href="/portfolio" className="text-muted-foreground hover:text-foreground">
            {nav("portfolio")}
          </Link>
          <a
            href="https://github.com/Cardozo1w"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/oscar2so/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </nav>
      </div>

      {/* Giant outlined wordmark */}
      <p
        aria-hidden
        className="pointer-events-none select-none text-center font-display text-[18vw] font-extrabold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_hsl(var(--border))]"
      >
        cardoso
      </p>

      <div className="container border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Oscar Cardoso. {t("copyright")}
      </div>
    </footer>
  );
};

export default Footer;
