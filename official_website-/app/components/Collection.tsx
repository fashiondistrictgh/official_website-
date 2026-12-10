import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./Hero";
import { ImageReveal, Lines, Reveal, SectionLabel } from "./motion";

const looks = [
  {
    title: "Street",
    kicker: "Everyday edits",
    src: "/gal1.jpg",
    alt: "Model in an oversized black puffer jacket crouching on a rooftop",
  },
  {
    title: "Classy",
    kicker: "Refined essentials",
    src: "/gal3.jpg",
    alt: "Close crop of a yellow knit top, gold bangles and polka dot trousers",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="01" label="The Collection" />
            <Lines
              className="h-section mt-6"
              lines={[
                "Curated for the",
                <>
                  way you <em className="italic text-gold-deep">live.</em>
                </>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="max-w-sm text-[15px] leading-relaxed text-stone">
              From the street to the evening, find the pieces that say it for you.
              Every edit lives in the TFD app.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-8 lg:mt-24 lg:gap-12">
          {looks.map((look, i) => (
            <Link
              key={look.title}
              href="#download-app"
              className={`group block ${i === 1 ? "md:mt-40" : ""}`}
            >
              <ImageReveal className="aspect-[4/5] bg-sand" delay={i * 0.12}>
                <Image
                  src={look.src}
                  alt={look.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
              </ImageReveal>
              <Reveal className="mt-6 flex items-end justify-between gap-6" y={16}>
                <div>
                  <p className="eyebrow text-stone">{look.kicker}</p>
                  <h3 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none">
                    {look.title}
                  </h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:-rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                  <Arrow />
                </span>
              </Reveal>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
