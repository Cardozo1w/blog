import {
  Cable,
  Code2,
  Coffee,
  Laptop,
  Layers,
  Lightbulb,
  Rocket,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";

/**
 * Generated cover art for posts, so every post matches the site's look
 * without needing a hand-made image in Sanity.
 * Palette is picked deterministically from the slug; the icon from keywords.
 */

const palettes = [
  {
    bg: "from-drop-500 via-drop-700 to-drop-950",
    blobA: "bg-cyan-300/60",
    blobB: "bg-lime-300/50",
  },
  {
    bg: "from-violet-500 via-indigo-700 to-slate-950",
    blobA: "bg-fuchsia-400/50",
    blobB: "bg-cyan-300/40",
  },
  {
    bg: "from-teal-400 via-cyan-700 to-slate-950",
    blobA: "bg-lime-300/60",
    blobB: "bg-drop-400/50",
  },
  {
    bg: "from-orange-400 via-rose-500 to-purple-900",
    blobA: "bg-amber-200/60",
    blobB: "bg-fuchsia-500/50",
  },
  {
    bg: "from-slate-800 via-slate-900 to-black",
    blobA: "bg-lime-400/40",
    blobB: "bg-drop-500/50",
  },
];

const keywordIcons: [RegExp, LucideIcon][] = [
  [/remot|productiv|home|casa/i, Laptop],
  [/headless|api|next|decoupl|desacopl/i, Cable],
  [/drupal|fullstack|full-stack|backend/i, Layers],
  [/start|empez|wish|gustado|begin|aprend|learn/i, Lightbulb],
  [/terminal|cli|drush|git|deploy/i, Terminal],
  [/coffee|caf[eé]|life|vida/i, Coffee],
];
const fallbackIcons = [Code2, Sparkles, Rocket, Terminal];

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function coverFor(seed: string, text = "") {
  const h = hash(seed.replace(/^[a-z-]+\//, "")); // same cover in every language
  const palette = palettes[h % palettes.length];
  const Icon =
    keywordIcons.find(([re]) => re.test(`${seed} ${text}`))?.[1] ??
    fallbackIcons[h % fallbackIcons.length];
  return { palette, Icon, h };
}

export function PostCover({
  seed,
  title,
  className,
  size = "md",
}: {
  seed: string;
  title: string;
  className?: string;
  size?: "md" | "lg";
}) {
  const { palette, Icon, h } = coverFor(seed, title);
  const flip = h % 2 === 0;

  return (
    <div
      className={cn(
        "grain isolate overflow-hidden bg-gradient-to-br",
        palette.bg,
        className
      )}
      aria-hidden
    >
      {/* grid + glow blobs */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,.35) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        className={cn(
          "absolute h-[70%] w-[55%] rounded-full blur-[60px] transition-transform duration-1000 group-hover:scale-110",
          palette.blobA,
          flip ? "-left-[10%] -top-[20%]" : "-right-[10%] -top-[25%]"
        )}
      />
      <div
        className={cn(
          "absolute h-[60%] w-[45%] rounded-full blur-[70px] transition-transform duration-1000 group-hover:scale-110",
          palette.blobB,
          flip ? "-bottom-[25%] right-[5%]" : "-bottom-[20%] left-[0%]"
        )}
      />

      {/* concentric rings */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {[1, 2, 3].map((r) => (
          <span
            key={r}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
            style={{ width: `${r * (size === "lg" ? 11 : 7)}rem`, height: `${r * (size === "lg" ? 11 : 7)}rem` }}
          />
        ))}
      </div>

      {/* floating dots */}
      <span className="absolute left-[14%] top-[22%] h-2 w-2 rounded-full bg-white/70" />
      <span className="absolute right-[18%] top-[30%] h-1.5 w-1.5 rounded-full bg-white/60" />
      <span className="absolute bottom-[24%] left-[26%] h-1 w-1 rounded-full bg-white/70" />
      <span className="absolute bottom-[18%] right-[28%] h-2.5 w-2.5 rounded-full border border-white/60" />

      {/* glass tile with the icon */}
      <div className="absolute inset-0 grid place-items-center">
        <div
          className={cn(
            "grid place-items-center rounded-[28%] border border-white/30 bg-white/15 text-white shadow-2xl shadow-black/20 backdrop-blur-md transition-transform duration-700 ease-out group-hover:rotate-0 group-hover:scale-110",
            flip ? "rotate-6" : "-rotate-6",
            size === "lg" ? "h-36 w-36 sm:h-44 sm:w-44" : "h-20 w-20 sm:h-24 sm:w-24"
          )}
        >
          <Icon
            strokeWidth={1.5}
            className={size === "lg" ? "h-16 w-16 sm:h-20 sm:w-20" : "h-9 w-9 sm:h-11 sm:w-11"}
          />
        </div>
      </div>
    </div>
  );
}
