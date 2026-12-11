import {
  siComposer,
  siCss,
  siDocker,
  siDrupal,
  siFigma,
  siGatsby,
  siGit,
  siGithubactions,
  siGraphql,
  siHtml5,
  siJavascript,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPostgresql,
  siReact,
  siSanity,
  siSymfony,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { cn } from "@/utils/cn";

// Rendered on the server only, so simple-icons never reaches the client bundle.
const rowA: SimpleIcon[] = [
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siHtml5,
  siCss,
  siGatsby,
  siFigma,
  siGraphql,
  siSanity,
];
const rowB: SimpleIcon[] = [
  siDrupal,
  siPhp,
  siSymfony,
  siComposer,
  siNodedotjs,
  siMysql,
  siPostgresql,
  siDocker,
  siGit,
  siGithubactions,
  siVercel,
];

/** Near-black brand colors would vanish in dark mode: let those follow the text color. */
function brandColor(hex: string) {
  const n = parseInt(hex, 16);
  const lum = 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum < 40 ? "hsl(var(--foreground))" : `#${hex}`;
}

function Logo({ icon }: { icon: SimpleIcon }) {
  return (
    <li
      className="group/logo flex shrink-0 items-center gap-3 rounded-2xl border border-border bg-card/70 px-5 py-3.5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ ["--brand" as string]: brandColor(icon.hex) }}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="h-7 w-7 fill-[var(--brand)] transition-transform duration-300 group-hover/logo:scale-110"
      >
        <path d={icon.path} />
      </svg>
      <span className="whitespace-nowrap text-sm font-semibold text-muted-foreground transition-colors group-hover/logo:text-foreground">
        {icon.title}
      </span>
    </li>
  );
}

function Row({ icons, reverse = false }: { icons: SimpleIcon[]; reverse?: boolean }) {
  return (
    <div className="mask-fade-x group flex overflow-hidden py-2">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className={cn(
            "flex shrink-0 items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          )}
        >
          {/* repeat so one copy is always wider than the viewport */}
          {[...icons, ...icons].map((icon, i) => (
            <Logo key={`${icon.slug}-${i}`} icon={icon} />
          ))}
        </ul>
      ))}
    </div>
  );
}

export function TechMarquee({ title }: { title?: string }) {
  return (
    <section aria-label={title ?? "Stack"} className="relative py-14">
      {title && (
        <p className="mb-8 text-center font-mono text-sm text-muted-foreground">{title}</p>
      )}
      <div className="space-y-3">
        <Row icons={rowA} />
        <Row icons={rowB} reverse />
      </div>
    </section>
  );
}
