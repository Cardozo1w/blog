"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/utils/cn";

const labels: Record<string, { short: string; name: string }> = {
  en: { short: "EN", name: "English" },
  "es-mx": { short: "ES", name: "Español" },
};

/**
 * Segmented EN | ES switch. Uses next-intl's locale-aware router, so the
 * current page is kept (`/en/foo` -> `/es-mx/foo`) instead of string-replacing
 * the URL by hand.
 */
export function LanguageSelector({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname(); // pathname WITHOUT the locale prefix
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const change = (next: string) => {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className={cn(
        "relative flex items-center rounded-full border border-border bg-background/60 p-0.5 text-xs font-semibold",
        isPending && "opacity-60",
        className
      )}
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => change(code)}
            aria-pressed={active}
            title={labels[code]?.name}
            className={cn(
              "relative z-10 rounded-full px-2.5 py-1 transition-colors",
              active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 -z-10 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            {labels[code]?.short ?? code}
          </button>
        );
      })}
    </div>
  );
}
