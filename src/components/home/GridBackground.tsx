/**
 * Ultra-subtle architectural hairline grid behind the homepage hero.
 * Zero radial color blobs, zero heavy blur layers.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="absolute inset-0 h-full w-full stroke-border/55 dark:stroke-border/35 [mask-image:linear-gradient(to_bottom,white_30%,transparent_95%)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path d="M.5 48V.5H48" fill="none" strokeWidth="1" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          strokeWidth="0"
          fill="url(#hero-grid-pattern)"
        />
      </svg>
    </div>
  );
}
