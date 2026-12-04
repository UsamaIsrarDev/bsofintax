export const site = {
  name: "BSO Fintax",
  tagline: "Chartered Certified Accountants",
  area: "Spelthorne and the wider UK",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Placeholder contact details for the demonstration. The firm replaces these with its own.
export const contact = {
  email: "hello@example.co.uk",
  phone: "+44 (0)1932 000 000",
  address: ["Sunbury-on-Thames", "Surrey", "United Kingdom"],
  hours: [
    { days: "Monday to Friday", time: "9:00 am to 5:30 pm" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
  responseTime: "We reply to every enquiry within one working day.",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Islamic Finance", href: "/services/islamic-finance" },
  { label: "Global", href: "/services/global" },
  { label: "Tools", href: "/tools/vat-calculator" },
  { label: "About", href: "/about" },
];
