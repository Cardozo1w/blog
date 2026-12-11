"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

/** A half-filled circle. Click to flip light/dark. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Light mode" : "Dark mode"}
      title={isDark ? "Light" : "Dark"}
      className="group grid h-8 w-8 place-items-center"
    >
      <span
        className="block h-3.5 w-3.5 rounded-full border border-current transition-transform duration-500 group-hover:rotate-180"
        style={{ background: "linear-gradient(90deg, currentColor 50%, transparent 50%)" }}
      />
    </button>
  );
}
