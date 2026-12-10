export const site = {
  name: "BSO Fintax",
  tagline: "Chartered Certified Accountants",
  area: "Spelthorne and the wider UK",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

// Placeholder contact details for the demonstration. The firm replaces these with its own.
export const contact = {
  email: "services@bso-ft.co.uk",
  phone: "+44 1932 783444",
  address: ["92a Bedfont Lane", "Feltham", "TW14 9BP", "United Kingdom"],
  hours: [
    { days: "Monday to Friday", time: "9:00 am to 5:30 pm" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
  responseTime: "We reply to every enquiry within one working day.",
};

// Placeholder profile links. The firm replaces these with its own; remove an entry to hide it.
export const socials = [
  { id: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com/company/bso-fintax" },
  { id: "facebook", name: "Facebook", href: "https://www.facebook.com/bsofintax" },
  { id: "x", name: "X", href: "https://x.com/bsofintax" },
  { id: "instagram", name: "Instagram", href: "https://www.instagram.com/bsofintax" },
] as const;

/** Where every "Book a consultation" style button points. */
export const bookingHref = "/book-an-appointment";

/** The free 30-minute consultation has its own page and its own booking email. */
export const freeConsultationHref = "/book-free-consultation";

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Islamic Finance", href: "/services/islamic-finance" },
  { label: "Global", href: "/services/global" },
  { label: "Tools", href: "/tools/vat-calculator" },
  { label: "About", href: "/about" },
];
