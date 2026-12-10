"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ease, legalNav, mainNav, site } from "../lib/site";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Transparent over the home hero, solid ivory everywhere else.
  const solid = !isHome || scrolled;
  const light = open || !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        solid && !open
          ? "bg-paper/85 shadow-[0_1px_0_rgba(14,13,11,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between lg:h-[84px]">
        <Logo light={light} />

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`link-line font-label text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${
                light ? "text-paper/80 hover:text-paper" : "text-ink/70 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#download-app"
            className={`btn hidden px-6 py-3 text-[11px] sm:inline-flex ${
              light
                ? "border border-paper/40 text-paper hover:border-paper hover:bg-paper hover:text-ink"
                : "border border-ink text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            Get the App
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative flex h-11 w-11 items-center justify-center lg:hidden ${
              light ? "text-paper" : "text-ink"
            }`}
          >
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ${
                open ? "rotate-45" : "-translate-y-[4px]"
              }`}
            />
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ${
                open ? "-rotate-45" : "translate-y-[4px]"
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 -z-10 flex flex-col bg-ink px-5 pb-10 pt-28 text-paper sm:px-8 lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...mainNav, { label: "Get the App", href: "/#download-app" }].map(
                (item, i) => (
                  <div key={item.href} className="overflow-hidden border-b border-paper/10">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline justify-between py-4 font-display text-[2.4rem] leading-none"
                      >
                        {item.label}
                        <span className="font-label text-[11px] tracking-[0.2em] text-paper/40">
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.div>
                  </div>
                ),
              )}
            </nav>
            <motion.div
              className="mt-auto space-y-2 text-sm text-paper/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <a href={site.phoneHref} className="block">
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="block">
                {site.email}
              </a>
              <div className="flex flex-wrap gap-x-5 pt-4 text-xs text-paper/40">
                {legalNav.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
