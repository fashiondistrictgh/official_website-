"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { Lines } from "./motion";
import { ease } from "../lib/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll: the photo sinks a little slower than the page, the text lifts away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Mouse: the photo leans gently away from the pointer (laptops only).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [18, -18]), { stiffness: 60, damping: 20 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [12, -12]), { stiffness: 60, damping: 20 });
  function onMove(e: MouseEvent<HTMLElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink text-paper"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <motion.div style={{ x, y }} className="absolute -inset-6">
          {/* Settles in on load, then keeps breathing very slowly. */}
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.16 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease }}
          >
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { scale: [1, 1.07] }}
              transition={{ duration: 14, delay: 2.6, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
            >
              <Image
                src="/hero.jpg"
                alt="Classical sculpture on an ornate stone facade"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[60%_35%]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Darkens the photo enough for white type to read. */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/50" />

      {/* A soft band of light that sweeps across once on load. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-[40%] bg-gradient-to-r from-transparent via-paper/[0.07] to-transparent"
        initial={{ x: "-60%" }}
        animate={{ x: "320%" }}
        transition={{ duration: 2.8, ease: "easeInOut", delay: 0.6 }}
      />

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="container-x relative z-10 flex h-full flex-col justify-end pb-16 sm:pb-20 lg:pb-24"
      >
        <motion.p
          className="eyebrow mb-6 flex items-center gap-4 text-paper/70"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
        >
          <motion.span
            className="h-px bg-gold-light"
            initial={{ width: 0 }}
            animate={{ width: 40 }}
            transition={{ duration: 1, ease, delay: 0.3 }}
          />
          <span>
            <span className="hidden sm:inline">The Fashion District&nbsp;·&nbsp;</span>
            Accra, Ghana
          </span>
        </motion.p>

        <Lines
          as="h1"
          onMount
          delay={0.35}
          className="font-display text-[clamp(3.2rem,9vw,8.5rem)] leading-[0.98] tracking-[-0.05em]"
          lines={[
            "Luxury,",
            <em key="r" className="italic text-gold-light">
              redefined.
            </em>,
          ]}
        />

        <div className="mt-10 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            className="max-w-md text-[15px] leading-relaxed text-paper/75 sm:text-base"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.9 }}
          >
            Timeless fashion that blends elegance with modern design. Explore our
            collections and redefine your style.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.05 }}
          >
            <Link href="#download-app" className="btn bg-paper text-ink hover:bg-gold-light">
              Shop Now
              <Arrow />
            </Link>
            <Link
              href="#collection"
              className="link-line font-label text-[12px] font-semibold uppercase tracking-[0.18em] text-paper"
            >
              Discover TFD
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 hidden h-14 w-px -translate-x-1/2 overflow-hidden bg-paper/15 lg:block"
      >
        <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-paper" />
      </div>
    </section>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}
