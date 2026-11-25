import { awards } from "@/lib/shop";

const words = [...awards, "Weddings", "Elopements", "Vow renewals", "Baby namings"];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-rule bg-coal py-5" aria-hidden>
      <div className="marquee-track flex w-max whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 px-5 font-display text-[19px] italic leading-none text-bone/75">
            {w}
            <span className="size-1.5 rounded-full bg-sun" />
          </span>
        ))}
      </div>
    </div>
  );
}
