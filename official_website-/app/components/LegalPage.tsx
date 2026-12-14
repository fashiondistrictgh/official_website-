"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

const legalNav = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Return & Cancellation Policy", href: "/return-policy" },
];

export default function LegalPage({
  title,
  meta,
  intro,
  summary,
  sections,
}: {
  title: ReactNode;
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
    <main className="min-h-screen bg-ivory">
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-content px-6 pb-16 pt-36 lg:px-10 lg:pb-20 lg:pt-44">
          <span className="eyebrow">Legal</span>
          <h1 className="display mt-5 max-w-3xl text-4xl lg:text-6xl">{title}</h1>
          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl text-sm font-light leading-relaxed text-ivory/70 lg:text-base">
              {intro}
            </div>
            <div className="flex items-center gap-6">
              {meta && (
                <p className="text-xs uppercase tracking-wide text-ivory/60">{meta}</p>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print btn-line text-ivory hover:border-brass hover:bg-brass"
              >
                Print
              </button>
            </div>
          </div>
        </div>
      </section>

      {summary && (
        <section className="border-b border-ink/10 bg-ivory-soft">
          <div className="mx-auto max-w-content px-6 py-16 lg:px-10 lg:py-20">{summary}</div>
        </section>
      )}

      <section className="mx-auto grid max-w-content gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
        <aside className="no-print lg:col-span-3">
          <nav aria-label="On this page" className="lg:sticky lg:top-32">
            <p className="text-xs font-medium uppercase tracking-editorial text-ink-muted">
              On this page
            </p>
            <ol className="mt-5 space-y-1 border-l border-ink/10">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors ${
                      active === s.id
                        ? "border-brass font-medium text-ink"
                        : "border-transparent text-ink-muted hover:text-ink"
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
            <div className="mt-10 space-y-2 text-[13px]">
              {legalNav.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="block w-fit text-ink-muted transition-colors hover:text-brass"
                >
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
      </section>
    </main>
  );
}
