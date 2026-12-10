import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { Lines, Reveal } from "../components/motion";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about The Fashion District, or interested in becoming a vendor? Get in touch with our team in East Legon, Accra.",
  alternates: { canonical: "/contact-us" },
};

const details = [
  { label: "Our Location", value: site.location },
  { label: "Phone Number", value: site.phoneDisplay, href: site.phoneHref },
  { label: "Email Address", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <section className="bg-paper pb-24 pt-36 sm:pt-44 lg:pb-36">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:pr-8">
          <Reveal y={12}>
            <p className="eyebrow flex items-center gap-4 text-stone">
              <span className="h-px w-10 bg-gold" />
              Contact Us
            </p>
          </Reveal>
          <Lines
            as="h1"
            onMount
            delay={0.1}
            className="h-page mt-6"
            lines={[
              "Get in touch",
              <em key="u" className="italic text-gold-deep">
                with us.
              </em>,
            ]}
          />
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md text-[15.5px] leading-relaxed text-stone">
              Have questions about The Fashion District, or interested in becoming a
              vendor? We would love to hear from you.
            </p>
          </Reveal>

          <dl className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
            {details.map((d, i) => (
              <Reveal key={d.label} delay={0.35 + i * 0.08} y={12}>
                <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                  <dt className="eyebrow text-stone">{d.label}</dt>
                  <dd className="text-[16px]">
                    {d.href ? (
                      <a href={d.href} className="link-line">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.2}>
          <div className="bg-ivory p-7 sm:p-10 lg:p-14">
            <h2 className="font-display text-[2rem] leading-tight">Send us a message</h2>
            <p className="mt-2 text-[14.5px] text-stone">
              For orders, returns, partnerships or selling on TFD.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
