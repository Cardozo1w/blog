import { cn } from "@/utils/cn";

/** "OC" monogram inside a drop-ish rounded shape. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid place-items-center overflow-hidden rounded-[38%_62%_62%_38%/50%_50%_50%_50%] bg-gradient-to-br from-drop-500 via-drop-600 to-drop-900 font-display text-[0.8rem] font-extrabold text-white shadow-md shadow-drop-600/30",
        className
      )}
      aria-hidden
    >
      OC
    </span>
  );
}
