import Image from "next/image";
import { ImageReveal, Lines, Parallax, Reveal, SectionLabel } from "./motion";

// In the order the team asked for.
const photos = [
  {
    src: "/quality/quality-1.jpg",
    alt: "Man in a gold and black printed jacket and black cargo trousers seated on stone steps",
  },
  {
    src: "/quality/quality-2.jpg",
    alt: "Woman in a long printed coat over cream wide-leg trousers and gold heels",
  },
  {
    src: "/quality/quality-3.jpg",
    alt: "Man in a cropped black leather jacket and wide black trousers by a graffiti wall",
  },
  {
    src: "/quality/quality-4.jpg",
    alt: "Woman in a printed peplum top and burgundy satin skirt crossing a city street",
  },
];

// Columns drift at different speeds and start at different heights for depth.
const drift = [40, 90, 55, 110];
const offset = ["", "lg:mt-28", "mt-14 lg:mt-10", "lg:mt-40"];

export default function Quality() {
  return (
    <section id="quality" className="relative overflow-hidden bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="02" label="Quality" />
            <Lines
              className="h-section mt-6"
              lines={[
                "Uncompromising",
                <em key="q" className="italic text-gold-deep">
                  quality.
                </em>,
              ]}
            />
          </div>
          <Reveal className="lg:col-span-3 lg:col-start-10" delay={0.2}>
            <p className="max-w-xs text-[15px] leading-relaxed text-stone">
              Bold prints, clean tailoring and statement pieces, made to be seen.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-24 lg:grid-cols-4 lg:gap-6">
          {photos.map((photo, i) => (
            <Parallax key={photo.src} distance={drift[i]} className={offset[i]}>
              <ImageReveal className="aspect-[3/4] bg-sand" delay={i * 0.1}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </ImageReveal>
              <p className="eyebrow mt-4 text-stone">
                <span className="text-gold-deep">No.</span> 0{i + 1}
              </p>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
