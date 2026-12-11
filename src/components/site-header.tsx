"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSelector } from "./language-selector";
import { cn } from "@/utils/cn";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = [
    { href: "/#blog", label: t("writing"), n: "01" },
    { href: "/portfolio", label: t("work"), n: "02" },
    { href: "/#about", label: t("about"), n: "03" },
    { href: "/#contact", label: t("contact"), n: "04" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled || open ? "border-border bg-background/85 backdrop-blur-md" : "border-transparent",
          !scrolled && !open && pathname === "/" && "dark text-foreground"
        )}
      >
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            Oscar Cardoso<span className="text-primary">.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="mr-1.5 text-primary">{item.n}</span>
                <span className="link-draw">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSelector />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="font-mono text-[11px] uppercase tracking-[0.14em] md:hidden"
            >
              {open ? t("close") : t("menu")}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: plain full-screen list, no theatrics */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background pt-14 transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <ul className="container">
          {items.map((item) => (
            <li key={item.href} className="border-b">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-6 text-4xl font-semibold tracking-tight"
              >
                <span className="font-mono text-xs text-primary">{item.n}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
