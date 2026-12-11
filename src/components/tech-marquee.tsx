const stack = [
  "Drupal 10/11",
  "PHP 8",
  "Symfony",
  "Twig",
  "Drush",
  "Composer",
  "JSON:API",
  "GraphQL",
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "MySQL",
  "PostgreSQL",
  "Docker / DDEV",
  "Git",
  "CI/CD",
  "Sanity",
];

/** Infinite horizontal ticker of the stack. Pure CSS, pauses on hover. */
export function TechMarquee() {
  const row = [...stack, ...stack];
  return (
    <section aria-label="Stack" className="border-y border-border bg-muted/40 py-5">
      <div className="mask-fade-x group flex overflow-hidden">
        <ul className="flex shrink-0 animate-marquee items-center gap-3 pr-3 group-hover:[animation-play-state:paused]">
          {row.map((tech, i) => (
            <li
              key={i}
              aria-hidden={i >= stack.length}
              className="flex items-center gap-3 whitespace-nowrap font-display text-lg font-semibold text-muted-foreground"
            >
              <span>{tech}</span>
              <span className="text-primary">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
