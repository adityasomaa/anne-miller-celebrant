import Image from "next/image";
import { shop } from "@/lib/shop";
import { Reveal } from "../Reveal";

// Anne Miller's own photos, from her website
const shots = [
  { src: "river", alt: "Anne marrying a couple on the banks of the Swan River", wide: true },
  { src: "rotunda", alt: "A rotunda set with white chairs, looking out over the river" },
  { src: "nikki", alt: "Anne and Nikki from Lace and Roses at a styled signing table" },
  { src: "walkout", alt: "A just-married couple walking back up the aisle past their cheering guests", wide: true },
  { src: "arbour", alt: "Anne reading the ceremony to a couple under a white arbour" },
  { src: "field", alt: "A bride in red with her wedding party under the trees, Anne officiating" },
];

export function Gallery() {
  return (
    <section id="gallery" className="bg-coal px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 lg:mb-16">
          <div>
            <p className="eyebrow mb-5">Real ceremonies</p>
            <h2 className="heading">By the river, in the hills, at home.</h2>
          </div>
          <a href={shop.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-bone/25 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-bone">
            More on Instagram ↗
          </a>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 4) * 0.06} className={`group relative overflow-hidden rounded-[22px] bg-night ${s.wide ? "col-span-2 aspect-[2/1]" : "aspect-square"}`}>
              <Image src={`/images/${s.src}.jpg`} alt={s.alt} fill sizes={s.wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition duration-700 group-hover:scale-[1.04]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
