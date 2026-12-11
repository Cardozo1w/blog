import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t">
      <div className="container flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="label">© {new Date().getFullYear()} Oscar Cardoso</p>
        <p className="label">{t("built")}</p>
        <a href="#top" className="label text-foreground hover:text-primary">
          <span className="link-draw">{t("top")}</span> ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
