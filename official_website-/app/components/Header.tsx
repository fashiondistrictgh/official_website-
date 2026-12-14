"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Collection", href: "/#collection" },
  { label: "About Us", href: "/#about" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = usePathname() === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Away from the home page there is no dark photo behind the bar, so keep it solid.
  const solid = scrolled || isOpen || !onHome;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ease-editorial ${
        solid
          ? "bg-ink/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.25)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 lg:px-10 lg:py-5">
        {/* Logo */}
        <Link href="/" aria-label="The Fashion District — home" className="flex items-center">
          <Image
            width={100}
            height={50}
            src="/tfdlogo.png"
            alt="The Fashion District"
            priority
            className="h-10 w-auto brightness-0 invert transition-all duration-500 lg:h-14"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-wide text-ivory transition-colors duration-300 hover:text-brass"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#download-app"
            className="btn-line border-current text-xs text-ivory"
          >
            Get the App
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-ivory transition-colors"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-ivory/10 bg-ink md:hidden transition-[max-height] duration-500 ease-editorial ${
          isOpen ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-sm font-medium uppercase tracking-wide text-ivory hover:text-brass"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#download-app"
            className="py-3 text-sm font-medium uppercase tracking-wide text-brass"
            onClick={() => setIsOpen(false)}
          >
            Get the App
          </Link>
        </nav>
      </div>
    </header>
  );
}
