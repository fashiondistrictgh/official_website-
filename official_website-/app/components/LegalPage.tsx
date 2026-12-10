"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Lines, Reveal } from "./motion";
import { legalNav } from "../lib/site";

export type LegalSection = { id: string; title: string; body: ReactNode };

export default function LegalPage({
  title,
  meta,
  intro,
  summary,
  sections,
}: {
  title: ReactNode[];
  meta?: string;
  intro: ReactNode;
  summary?: ReactNode;
  sections: LegalSection[];
}) {
  const [active, setActive] = useState(sections[0]?.id);

  // Highlight the section being read in the side menu.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <>
      <section className="bg-ivory pb-16 pt-36 sm:pt-44 lg:pb-24">
        <div className="container-x">
          <Reveal y={12}>
            <p className="eyebrow flex items-center gap-4 text-stone">
              <span className="h-px w-10 bg-gold" />
              Legal
            </p>
          </Reveal>
          <Lines
            as="h1"
            onMount
            delay={0.1}
            className="h-page mt-6 max-w-4xl"
            lines={title}
          />
          <Reveal delay={0.3} className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="text-[15.5px] leading-relaxed text-stone lg:col-span-6">{intro}</div>
            <div className="flex items-start gap-6 lg:col-span-4 lg:col-start-9 lg:justify-end">
              {meta && <p className="eyebrow pt-3 text-ink/70">{meta}</p>}
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print btn border border-ink/25 px-5 py-2.5 text-[11px] text-ink hover:border-ink hover:bg-ink hover:text-paper"
              >
                Print
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {summary && (
        <section className="border-b border-ink/10 bg-paper py-16 lg:py-20">
          <div className="container-x">{summary}</div>
        </section>
      )}

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <aside className="no-print lg:col-span-3">
            <nav aria-label="On this page" className="lg:sticky lg:top-32">
              <p className="eyebrow text-stone">On this page</p>
              <ol className="mt-5 space-y-1 border-l border-ink/10">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className={`-ml-px block border-l py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${
                        active === s.id
                          ? "border-ink font-medium text-ink"
                          : "border-transparent text-stone hover:text-ink"
                      }`}
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-10 space-y-2 text-[13px]">
                {legalNav.map((l) => (
                  <Link key={l.href} href={l.href} className="link-line block w-fit text-stone hover:text-ink">
                    {l.label}
                  </Link>
                ))}
              </div>
            </nav>
          </aside>

          <article className="legal lg:col-span-8 lg:col-start-5">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
