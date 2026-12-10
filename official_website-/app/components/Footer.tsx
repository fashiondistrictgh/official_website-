import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { AccraTime, BackToTop, GiantWordmark } from "./FooterParts";
import { legalNav, site } from "../lib/site";

const explore = [
  { label: "Home", href: "/" },
  { label: "The Collection", href: "/#collection" },
  { label: "Quality", href: "/#quality" },
  { label: "About Us", href: "/#about" },
  { label: "Get the App", href: "/#download-app" },
];

const help = [{ label: "Contact Us", href: "/contact-us" }, ...legalNav];

const socials = [
  { label: "Instagram", href: site.socials.instagram, Icon: FaInstagram },
  { label: "Facebook", href: site.socials.facebook, Icon: FaFacebookF },
  { label: "X", href: site.socials.x, Icon: FaXTwitter },
  { label: "TikTok", href: site.socials.tiktok, Icon: FaTiktok },
].filter((s) => s.href);

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow text-paper/40">{title}</h2>
      <ul className="mt-6 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-center text-[15px] text-paper/75 transition-colors duration-300 hover:text-paper"
            >
              <span className="h-px w-0 bg-gold transition-all duration-500 group-hover:mr-2 group-hover:w-4" />
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      {/* Directory. */}
      <div className="container-x border-t border-paper/10 pt-20 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <Link href="/" aria-label="The Fashion District, home" className="inline-block">
              <Image
                src="/brand/tfd-logo.png"
                alt="The Fashion District"
                width={385}
                height={321}
                className="h-20 w-auto"
              />
            </Link>
            <p className="max-w-xs text-[15px] leading-relaxed text-paper/55">
              Your gateway to the latest trends, timeless designs, and the vibrant
              culture of fashion.
            </p>
            <AccraTime />
          </div>

          <div className="grid grid-cols-2 gap-12 sm:grid-cols-3 lg:col-span-8">
            <Column title="Explore" links={explore} />
            <Column title="Help" links={help} />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow text-paper/40">Visit</h2>
              <address className="mt-6 space-y-3 text-[15px] not-italic text-paper/75">
                <p>{site.location}</p>
                <p>
                  <a href={site.phoneHref} className="link-line hover:text-paper">
                    {site.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${site.email}`} className="link-line break-all hover:text-paper">
                    {site.email}
                  </a>
                </p>
              </address>
              {socials.length > 0 && (
                <div className="mt-8 flex gap-3">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 text-paper/80 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 lg:mt-28">
        <GiantWordmark />
      </div>

      <div className="container-x flex flex-col gap-5 border-t border-paper/10 py-7 text-[12px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved. Operated by{" "}
          {site.company}.
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
