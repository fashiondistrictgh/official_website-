"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ease } from "../lib/site";

/** Current time in Accra, ticking every 15 seconds. Ghana keeps GMT all year. */
export function AccraTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Accra",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="flex items-center gap-3 text-[13px] text-paper/55">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
      </span>
      Accra, Ghana
      <span className="tabular-nums text-paper/80">{time ?? "--:--"} GMT</span>
    </p>
  );
}

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group flex items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-paper"
    >
      Back to top
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
        <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M8 14V3M4 7l4-4 4 4" />
        </svg>
      </span>
    </button>
  );
}

/** The name, set huge across the full width, letters rising in one by one. */
export function GiantWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -5% 0px" });
  const words = ["The", "Fashion", "District"];
  let n = 0;
  return (
    <div ref={ref} aria-hidden className="select-none overflow-hidden">
      <p className="flex justify-center whitespace-nowrap font-display text-[8.4vw] leading-[0.9] tracking-[-0.055em] text-paper">
        {words.map((word, w) => (
          <span key={word} className={`flex overflow-hidden pb-[0.12em] ${w < words.length - 1 ? "mr-[0.18em]" : ""} ${w === 1 ? "font-light italic text-gold-light" : ""}`}>
            {word.split("").map((ch) => {
              const i = n++;
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: inView ? "0%" : "105%" }}
                  transition={{ duration: 1, ease, delay: i * 0.035 }}
                >
                  {ch}
                </motion.span>
              );
            })}
          </span>
        ))}
      </p>
    </div>
  );
}
