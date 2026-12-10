import Image from "next/image";
import { ImageReveal, Lines, Parallax, Reveal, SectionLabel } from "./motion";

const pillars = [
  {
    label: "Our Mission",
    title: "An inclusive space to thrive.",
    body: "To provide an inclusive and innovative space where fashion enthusiasts, designers, and entrepreneurs can thrive. We focus on quality craftsmanship, sustainable practices, and accessibility to ensure everyone can experience high-end fashion.",
    src: "/brand/logo-card.jpg",
    alt: "The Fashion District logo",
    // The logo card is shown whole, at its own wide shape.
    frame: "aspect-[1080/565] bg-white",
    fit: "object-contain",
  },
  {
    label: "Our Vision",
    title: "A global leader in style.",
    body: "To become a global leader in luxury fashion e-commerce, integrating technology with style to offer a seamless and personalized shopping experience.",
    src: "/gal2.jpg",
    alt: "Woman with curly hair adjusting black sunglasses against a blue sky",
    frame: "aspect-[4/3] bg-sand",
    fit: "object-cover",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionLabel index="03" label="Our Story" />

        <Lines
          className="h-section mt-6"
          lines={[
            "More than a brand.",
            <>
              A fashion <em className="italic text-gold-deep">movement.</em>
            </>,
          ]}
        />

        <div className="mt-12 grid gap-8 border-t border-ink/10 pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <p className="text-lg leading-[1.7] text-ink/80 sm:text-[1.35rem]">
              The Fashion District is a fashion lifestyle e-retailer driven to make
              top-class fashion accessible nationwide. We&apos;re more than just a brand.
              We are a fashion movement, delivering the season&apos;s hottest looks
              faster than anyone else.
            </p>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-[15px] leading-[1.8] text-stone">
              Trusted nationwide for style that&apos;s bold, accessible, and trendy,
              The Fashion District is in the habit of exceeding expectations.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 space-y-24 lg:mt-36 lg:space-y-36">
          {pillars.map((p, i) => (
            <div key={p.label} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
              <Parallax
                distance={30}
                className={`lg:col-span-6 ${i % 2 ? "lg:order-2 lg:col-start-7" : ""}`}
              >
                <ImageReveal className={p.frame}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className={p.fit}
                  />
                </ImageReveal>
              </Parallax>
              <Reveal
                className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
              >
                <p className="eyebrow flex items-center gap-4 text-stone">
                  <span className="h-px w-10 bg-gold" />
                  {p.label}
                </p>
                <h3 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.05]">
                  {p.title}
                </h3>
                <p className="mt-5 text-[15.5px] leading-[1.8] text-stone">{p.body}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
