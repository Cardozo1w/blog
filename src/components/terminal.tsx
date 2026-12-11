"use client";

import { useEffect, useState } from "react";

type Line = { kind: "cmd" | "out" | "ok"; text: string };

const script: Line[] = [
  { kind: "cmd", text: "ddev start" },
  { kind: "out", text: "Project can be reached at https://oscar.ddev.site" },
  { kind: "cmd", text: "drush generate module" },
  { kind: "out", text: "Module machine name: oc_blog  ✔" },
  { kind: "cmd", text: "drush en jsonapi oc_blog -y" },
  { kind: "out", text: "[success] Successfully enabled: jsonapi, oc_blog" },
  { kind: "cmd", text: "npm run dev --prefix ./frontend" },
  { kind: "ok", text: "▲ Next.js ready · headless & happy" },
];

/**
 * Fake terminal that "types" the script line by line, then loops.
 */
export function Terminal() {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= script.length) {
      const reset = setTimeout(() => {
        setLineIdx(0);
        setCharIdx(0);
      }, 4000);
      return () => clearTimeout(reset);
    }
    const line = script[lineIdx];
    // Output lines appear at once; commands are typed.
    if (line.kind !== "cmd") {
      const id = setTimeout(() => {
        setLineIdx((n) => n + 1);
        setCharIdx(0);
      }, 450);
      return () => clearTimeout(id);
    }
    if (charIdx < line.text.length) {
      const id = setTimeout(() => setCharIdx((c) => c + 1), 45 + Math.random() * 50);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLineIdx((n) => n + 1);
      setCharIdx(0);
    }, 350);
    return () => clearTimeout(id);
  }, [lineIdx, charIdx]);

  const visible = script.slice(0, lineIdx);
  const current = lineIdx < script.length ? script[lineIdx] : null;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1220]/95 font-mono text-[13px] text-slate-300 shadow-2xl shadow-drop-900/30 ring-1 ring-black/5 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-slate-500">~/projects/oscar — zsh</span>
      </div>
      <div className="min-h-[17rem] space-y-1.5 p-5 leading-relaxed" aria-hidden>
        {visible.map((l, i) => (
          <TermLine key={i} line={l} />
        ))}
        {current?.kind === "cmd" && (
          <p>
            <span className="text-lime-400">❯</span>{" "}
            <span className="text-white">{current.text.slice(0, charIdx)}</span>
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-drop-400" />
          </p>
        )}
        {!current && (
          <p>
            <span className="text-lime-400">❯</span>{" "}
            <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-drop-400" />
          </p>
        )}
      </div>
      <p className="sr-only">
        ddev start, drush generate module, drush en jsonapi, npm run dev — Drupal + Next.js
      </p>
    </div>
  );
}

function TermLine({ line }: { line: Line }) {
  if (line.kind === "cmd") {
    return (
      <p>
        <span className="text-lime-400">❯</span> <span className="text-white">{line.text}</span>
      </p>
    );
  }
  return (
    <p className={line.kind === "ok" ? "font-semibold text-drop-300" : "text-slate-500"}>
      {line.text}
    </p>
  );
}
