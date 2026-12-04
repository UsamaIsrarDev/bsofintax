import { categories } from "@/lib/services";
import { contact } from "@/lib/site";

/** Columns of the services menu, balanced by number of services. */
export const megaColumns = [
  ["taxation"],
  ["business-advisory"],
  ["corporate-services"],
  ["islamic-finance", "compliance", "global"],
];

/** Main navigation of the classic header, in the order visitors expect it. */
export const classicNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", dropdown: true },
  { label: "Islamic Finance", href: "/services/islamic-finance" },
  { label: "Global", href: "/services/global" },
  { label: "Tools", href: "/tools/vat-calculator" },
  { label: "Contact", href: "/contact" },
];

export const topBar = {
  phone: contact.phone,
  phoneHref: `tel:${contact.phone.replace(/[^+\d]/g, "")}`,
  email: contact.email,
  hours: contact.hours[0],
  note: "Free 30-minute consultation",
};

export const serviceCategories = categories;
