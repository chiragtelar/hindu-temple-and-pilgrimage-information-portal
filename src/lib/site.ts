export const siteName = "Teerth Bharat";
export const siteTagline = "Hindu Temple & Pilgrimage Information Portal";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.hindutempleportal.example"
).replace(/\/+$/, "");

export const siteConfig = {
  name: siteName,
  tagline: siteTagline,
  url: siteUrl,
  ogImage: "/images/common/hero.jpg",
  social: {
    whatsapp: "https://wa.me/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    x: "https://x.com/",
  },
} as const;
