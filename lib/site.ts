// Central business details. Fill in the empty values before going live:
// anything left empty is simply hidden on the site.
export const site = {
  name: "Vastram Stitch",
  tagline: "Building Smart Digital Experiences",
  description:
    "Vastram Stitch is an app development company building Android and iOS apps, web applications, custom software and UI/UX design for businesses and entrepreneurs.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://vastramstitch.com").replace(/\/$/, ""),
  businessType: "App Development Company",
  address:
    "Third Floor, Plot No. 39, Siddhi Vinayak Estate, Behind Silver Dying, Umarwada, Surat, Gujarat – 395010, India",
  email: "vastramstitch10@gmail.com", // official business email
  privacyEmail: "", // privacy contact email (falls back to email)
  phone: "", // official business phone
  policyEffectiveDate: "8 December 2026",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms & Conditions" },
  ],
};

export type Product = {
  name: string;
  description: string;
  category: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  screenshot?: string; // path under /public, e.g. "/products/my-app.png"
};

// Only list apps that are actually published, with their real names and store links.
export const products: Product[] = [];
