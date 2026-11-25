import { MARK } from "./logo-paths";

// Anne Miller's logo: the AM monogram is traced from her artwork; the name is set in Playfair
// Display, the closest match to its lettering (the original is an embossed raster that traces rough).
// Everything takes the current text colour.

/** The AM monogram with its swash: favicon, loader, chat avatar. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={MARK.viewBox} className={className} aria-hidden>
      <path fill="currentColor" d={MARK.d} />
    </svg>
  );
}

/** Monogram beside "Anne Miller / Marriage Celebrant", sized by font-size. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.45em] leading-none ${className}`} role="img" aria-label="Anne Miller Marriage Celebrant">
      <Monogram className="h-[1.5em] w-auto shrink-0" />
      <span className="flex flex-col">
        <span className="font-display text-[1em] font-medium uppercase tracking-[0.06em]">Anne Miller</span>
        <span className="mt-[0.28em] text-[0.36em] font-bold uppercase tracking-[0.34em] opacity-80">Marriage Celebrant</span>
      </span>
    </span>
  );
}
