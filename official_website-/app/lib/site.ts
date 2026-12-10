export const site = {
  name: "The Fashion District",
  url: "https://www.fashiondistrictgh.com",
  company: "SunVision Ltd",
  location: "East Legon, Accra, Ghana.",
  phoneDisplay: "(+233) 54 142 5799",
  phoneHref: "tel:+233541425799",
  email: "info@fashiondistrictgh.com",
  // Store listings. Until the real links are added the buttons stay on the app section.
  appStores: {
    googlePlay: "#download-app",
    appStore: "#download-app",
  },
  // Social profiles render in the footer only once a link is filled in.
  socials: {
    instagram: "",
    facebook: "",
    x: "",
    tiktok: "",
  },
};

export const mainNav = [
  { label: "Collection", href: "/#collection" },
  { label: "Quality", href: "/#quality" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact-us" },
];

export const legalNav = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Return & Cancellation Policy", href: "/return-policy" },
];

export const ease = [0.22, 1, 0.36, 1] as const;
