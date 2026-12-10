import type { Metadata, Viewport } from "next";
import { Manrope, Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { MotionProvider } from "./components/motion";
import { site } from "./lib/site";

// Poppins for headings and text; Manrope for small labels, buttons and menus.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-label",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Discover the latest fashion trends, connect with top vendors, and elevate your style with The Fashion District in East Legon, Accra, Ghana.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Fashion District Ghana | Your Premier Fashion Destination",
    template: "%s | The Fashion District",
  },
  description,
  keywords: [
    "fashion",
    "Ghana",
    "Accra",
    "East Legon",
    "vendors",
    "clothing",
    "style",
    "online shopping",
    "marketplace",
    "African fashion",
    "men's fashion",
    "women's fashion",
    "accessories",
  ],
  openGraph: {
    title: "The Fashion District Ghana",
    description,
    url: "/",
    siteName: site.name,
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: "/brand/logo-card.jpg",
        width: 1080,
        height: 565,
        alt: "The Fashion District logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Fashion District Ghana",
    description,
    images: ["/brand/logo-card.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E0D0B",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${manrope.variable}`}>
      <body>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
