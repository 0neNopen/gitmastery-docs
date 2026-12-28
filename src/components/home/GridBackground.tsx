/**
 * Subtle geometric hairline grid with restrained warm orange and cool blue
 * CSS radial washes behind the homepage hero. Pure Server Component using
 * zero blur filters or client JS.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Restrained ambient color washes matching Git Orange + companion Blue */}
      <div
        className="absolute inset-0 opacity-90 dark:opacity-100"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 58% 48% at 50% 0%, hsl(var(--primary) / 0.14), transparent 72%)",
            "radial-gradient(ellipse 42% 38% at 86% 18%, hsl(var(--accent-blue) / 0.09), transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Elliptically masked SVG hairline grid fading softly into the canvas */}
      <svg
        className="absolute inset-0 h-full w-full stroke-border/50 dark:stroke-border/40 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_24%,white_18%,transparent_82%)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-grid-pattern"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path d="M.5 44V.5H44" fill="none" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          strokeWidth="0"
          fill="url(#hero-grid-pattern)"
        />
      </svg>

      {/* Quiet dot texture overlay near the hero center for tactile depth */}
      <div
        className="absolute inset-0 opacity-[0.14] dark:opacity-[0.22] [mask-image:radial-gradient(ellipse_62%_54%_at_50%_28%,white_15%,transparent_75%)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, hsl(var(--foreground-muted) / 0.45) 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
    </div>
  );
}
