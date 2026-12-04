export const site = {
  name: "BSO Fintax",
  tagline: "Chartered Certified Accountants",
  area: "Spelthorne and the wider UK",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Islamic Finance", href: "/services/islamic-finance" },
  { label: "Global", href: "/services/global" },
  { label: "Tools", href: "/tools/vat-calculator" },
  { label: "About", href: "/about" },
];
