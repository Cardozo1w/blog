"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/utils/cn";

const short: Record<string, string> = { en: "EN", "es-mx": "ES" };

/**
 * EN / ES text switch. next-intl's router keeps the current page
 * (`/en/foo` -> `/es-mx/foo`) instead of string-replacing the URL.
 */
export function LanguageSelector({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname(); // without the locale prefix
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div role="group" aria-label="Language" className={cn("flex items-center gap-1.5 font-mono text-[11px]", isPending && "opacity-50", className)}>
      {routing.locales.map((code, i) => (
        <span key={code} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-muted-foreground">/</span>}
          <button
            type="button"
            aria-pressed={code === locale}
            onClick={() => code !== locale && startTransition(() => router.replace(pathname, { locale: code }))}
            className={cn(
              "tracking-[0.14em] transition-colors",
              code === locale ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {short[code] ?? code}
          </button>
        </span>
      ))}
    </div>
  );
}
