"use client";

import {
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ease } from "../lib/site";

/** Honours the visitor's "reduce motion" setting across the whole site. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose lines slide up from behind a mask, one after another. */
export function Lines({
  lines,
  as = "h2",
  className,
  delay = 0,
  onMount = false,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  onMount?: boolean;
}) {
  const Tag = as;
  // Watch the whole heading, not each line: a line parked below its mask is
  // fully clipped, so the browser can report it as never on screen.
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = onMount || inView;
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        // Clip only above and below the line (to hide it before it rises),
        // never the sides, so a long word can't be cut off.
        <span
          key={i}
          className="block pb-[0.16em] -mb-[0.16em]"
          style={{ clipPath: "inset(0 -100vw 0 -100vw)" }}
        >
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: show ? "0%" : "110%" }}
            transition={{ duration: 1.1, ease, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Image frame that wipes open from the bottom while the photo settles. */
export function ImageReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className ?? ""}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, ease, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.8, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Moves its children against the scroll by `distance` px, for depth. */
export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y: MotionValue<number> = useTransform(
    scrollYProgress,
    [0, 1],
    [distance, -distance],
  );
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Small numbered label that opens each section. */
export function SectionLabel({
  index,
  label,
  tone = "dark",
}: {
  index: string;
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <Reveal y={12}>
      <p
        className={`eyebrow flex items-center gap-4 ${
          tone === "light" ? "text-paper/60" : "text-stone"
        }`}
      >
        <span className={tone === "light" ? "text-gold-light" : "text-gold-deep"}>
          {index}
        </span>
        <span className="h-px w-10 bg-current opacity-40" />
        {label}
      </p>
    </Reveal>
  );
}
