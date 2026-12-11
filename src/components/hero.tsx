"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Terminal } from "./terminal";
import { GithubIcon, LinkedinIcon } from "./social-icons";

const ease = [0.21, 0.47, 0.32, 0.98] as const;
const words = ["Drupal", "Next.js", "React", "APIs", "PHP"];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {/* invisible longest word reserves the width */}
      <span className="invisible col-start-1 row-start-1">Next.js</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease }}
          className="text-gradient col-start-1 row-start-1 animate-shimmer pb-1"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const t = useTranslations("HomePage");

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="grain relative isolate overflow-hidden pb-20 pt-32 sm:pt-40">
      {/* Aurora background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-y absolute inset-0" />
        <div className="animate-aurora absolute -left-[10%] -top-[20%] h-[34rem] w-[34rem] rounded-full bg-drop-500/30 blur-[110px] dark:bg-drop-600/35" />
        <div className="animate-aurora-slow absolute right-[-10%] top-[5%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/25 blur-[110px] dark:bg-cyan-500/20" />
        <div className="animate-aurora absolute bottom-[-20%] left-[30%] h-[24rem] w-[24rem] rounded-full bg-lime-400/25 blur-[120px] dark:bg-lime-400/10" />
      </div>

      <div className="container grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div {...fade(0.05)} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-medium backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-lime-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-500" />
              </span>
              {t("badge")}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {t("location")}
            </span>
          </motion.div>

          <motion.h1
            {...fade(0.15)}
            className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-balance sm:text-6xl xl:text-7xl"
          >
            {t("heroLine1")} {t("heroLine2")} <RotatingWord />
          </motion.h1>

          <motion.p
            {...fade(0.3)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {t("heroSummary")}
          </motion.p>

          <motion.div {...fade(0.45)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#posts"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
            >
              {t("ctaBlog")}
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Link>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3 font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50"
            >
              {t("ctaProjects")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <div className="ml-1 flex items-center gap-1">
              <a
                href="https://github.com/Cardozo1w"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <GithubIcon className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/oscar2so/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <LinkedinIcon className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <Terminal />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.1, ease }}
            className="absolute -bottom-8 -left-4 flex animate-float items-center gap-3 rounded-2xl border border-border bg-card/90 p-2.5 pr-4 shadow-xl backdrop-blur sm:-left-8"
          >
            <Image
              src="/avatar.webp"
              alt="Oscar Cardoso"
              width={44}
              height={44}
              className="h-11 w-11 rounded-xl object-cover"
              priority
            />
            <div className="leading-tight">
              <p className="text-sm font-semibold">Oscar Cardoso</p>
              <p className="text-xs text-muted-foreground">{t("role")}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
