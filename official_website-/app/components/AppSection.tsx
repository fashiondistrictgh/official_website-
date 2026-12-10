"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { Lines, Parallax, Reveal, SectionLabel } from "./motion";
import { site } from "../lib/site";

const stores = [
  { href: site.appStores.googlePlay, top: "Get it on", name: "Google Play", Icon: FaGooglePlay },
  { href: site.appStores.appStore, top: "Download on the", name: "App Store", Icon: FaApple },
];

export default function AppSection() {
  return (
    <section
      id="download-app"
      className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32 lg:py-36"
    >
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel index="04" label="The TFD App" tone="light" />
          <Lines
            className="h-section mt-6"
            lines={[
              "Confidence,",
              <em key="p" className="italic text-gold-light">
                in your pocket.
              </em>,
            ]}
          />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-paper/65">
              Seamless navigation and effortless shopping. The entire district,
              directly from your phone.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10 flex flex-wrap gap-4">
            {stores.map(({ href, top, name, Icon }) => (
              <a
                key={name}
                href={href}
                className="group flex min-w-[200px] items-center gap-4 rounded-full border border-paper/25 py-3 pl-5 pr-7 transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
              >
                <Icon aria-hidden className="h-6 w-6" />
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-[0.16em] opacity-70">
                    {top}
                  </span>
                  <span className="block text-[17px] font-semibold">{name}</span>
                </span>
              </a>
            ))}
          </Reveal>
        </div>

        <Parallax distance={50} className="lg:col-span-5 lg:col-start-8">
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative mx-auto max-w-[440px]"
          >
            <div
              aria-hidden
              className="absolute inset-x-10 bottom-0 top-16 rounded-full bg-gold/20 blur-3xl"
            />
            <Image
              src="/app1.png"
              alt="The TFD app on two phones, showing the shop home and product listings"
              width={827}
              height={924}
              sizes="(min-width: 1024px) 440px, 80vw"
              className="relative h-auto w-full"
            />
          </motion.div>
        </Parallax>
      </div>
    </section>
  );
}
