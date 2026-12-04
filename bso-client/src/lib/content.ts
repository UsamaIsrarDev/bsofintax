/* Page level copy that is shared or too large to sit inside a component. */

export type Item = { title: string; text: string };

/* ------------------------------ Home ------------------------------ */

export const whyUs: Item[] = [
  {
    title: "A named accountant",
    text: "One person who learns your business, remembers your history and answers when you call.",
  },
  {
    title: "Fixed, agreed fees",
    text: "You see the scope and the price before work starts, so there are no end-of-year surprises.",
  },
  {
    title: "Plain-English advice",
    text: "We explain what a figure means and what to do about it, without leaning on jargon.",
  },
  {
    title: "Deadlines watched for you",
    text: "Every filing and payment is on a calendar that someone is actually looking at.",
  },
  {
    title: "Modern, secure tools",
    text: "Cloud accounting, secure document sharing and digital filing keep admin light.",
  },
  {
    title: "Specialist knowledge",
    text: "Property, construction, contractors, overseas founders and Islamic finance are everyday work for us.",
  },
];

export const sectors: Item[] = [
  {
    title: "Property and landlords",
    text: "Rental accounts, mortgage interest rules, ownership structures and capital gains on disposals.",
  },
  {
    title: "Construction and trades",
    text: "CIS returns, project cash flow, management accounts and funding support for projects.",
  },
  {
    title: "Contractors and IT",
    text: "Limited company accounts, IR35 questions, director pay and expenses done properly.",
  },
  {
    title: "Import and export",
    text: "VAT and customs treatment, international invoicing and cross-border compliance.",
  },
  {
    title: "Media and creative",
    text: "Tax planning and bookkeeping for freelancers, production companies and studios.",
  },
  {
    title: "Charities and travel",
    text: "Clear reporting, regulation-aware accounts and bookkeeping for non-profits and travel businesses.",
  },
];

export const keyDates = [
  {
    date: "5 April",
    label: "Tax year ends",
    text: "Last day to use allowances and reliefs for the tax year.",
  },
  {
    date: "6 April",
    label: "New tax year begins",
    text: "A good moment to review pay, dividends and pension plans.",
  },
  {
    date: "31 July",
    label: "Second payment on account",
    text: "Second instalment of Self Assessment tax, where payments on account apply.",
  },
  {
    date: "5 October",
    label: "Register for Self Assessment",
    text: "Deadline to tell HMRC if you need to file a return for the first time.",
  },
  {
    date: "31 January",
    label: "Online return and payment",
    text: "Online Self Assessment return, balancing payment and first payment on account.",
  },
];

export const trustPoints = [
  "Chartered Certified Accountants",
  "Fixed-fee plans",
  "Cloud accounting",
  "Remote and in-person",
];

/* ------------------------------ About ----------------------------- */

export const story: string[] = [
  "BSO Fintax is a firm of Chartered Certified Accountants serving clients in Spelthorne, across the UK and overseas. We started with a simple idea: accountancy should be clear, timely and personal.",
  "Our clients range from sole traders and landlords to owner-managed companies and overseas founders. What they share is a wish to understand their numbers and to stop worrying about deadlines.",
  "We keep our client list deliberately manageable. That means your accountant has the time to look at your figures properly, think ahead and tell you early when something needs attention.",
];

export const aboutValues: Item[] = [
  {
    title: "Plain English",
    text: "You should never need a glossary to read our advice.",
  },
  {
    title: "Named accountant",
    text: "One person who knows your business and picks up the phone.",
  },
  {
    title: "Principled",
    text: "Careful, honest advice, including when it is not what you hoped to hear.",
  },
];

export const commitments: Item[] = [
  {
    title: "Respond promptly",
    text: "Messages are answered within one working day, with a clear next step.",
  },
  {
    title: "Plan before deadlines",
    text: "We contact you well ahead of filing dates, not the week they fall due.",
  },
  {
    title: "Protect your data",
    text: "Documents are shared through secure channels and access is limited to those who need it.",
  },
  {
    title: "Stay in our lane",
    text: "Where a question needs a solicitor, scholar or insolvency practitioner, we say so and work alongside them.",
  },
];

export const credentials: string[] = [
  "Chartered Certified Accountants",
  "Registered to supervise anti-money laundering compliance",
  "Professional indemnity insurance in place",
  "Registered with the Information Commissioner's Office",
];

export const team = [
  { name: "Placeholder name", role: "Principal, Chartered Certified Accountant", initials: "PN" },
  { name: "Placeholder name", role: "Senior accountant, tax and compliance", initials: "SA" },
  { name: "Placeholder name", role: "Business advisory and Islamic finance", initials: "BA" },
];

/* ----------------------------- Contact ---------------------------- */

export const nextSteps: Item[] = [
  { title: "We read your message", text: "A member of the team reviews it the same working day." },
  {
    title: "We call or email you back",
    text: "Usually within one working day, with a few clarifying questions.",
  },
  {
    title: "You get a suggested first step",
    text: "That might be a call, a records review or a fixed-fee proposal.",
  },
];

export const contactFaqs = [
  {
    q: "What should I include in my message?",
    a: "A line or two on what you need, any deadline you are worried about and the kind of business you run. Do not send sensitive documents through the form.",
  },
  {
    q: "Can we meet online?",
    a: "Yes. Most clients work with us by video call and secure document sharing, and we can meet in person locally if you prefer.",
  },
  {
    q: "Is the first conversation chargeable?",
    a: "Placeholder copy. The firm will confirm its own policy on initial consultations.",
  },
];

/* ---------------------------- Services ---------------------------- */

export const servicesIntro =
  "Whether you need a single return filed or a full finance function, start with the line that matches what you are trying to achieve. If you are not sure, book a call and we will point you to the right place.";

export const servicesHelp: Item[] = [
  {
    title: "Running a business",
    text: "Start with business advisory for books, reporting and forecasting.",
  },
  { title: "Facing a deadline", text: "Start with taxation or compliance, and tell us the date." },
  { title: "Coming from overseas", text: "Start with global for setting up in the UK." },
];

/* ------------------------------ Tools ----------------------------- */

export const vatRates = [
  {
    rate: "Standard, 20%",
    text: "Applies to most goods and services unless a lower rate or an exemption is specified.",
  },
  {
    rate: "Reduced, 5%",
    text: "Applies to certain supplies such as some energy for the home and children's car seats.",
  },
  {
    rate: "Zero, 0%",
    text: "Applies to certain supplies such as most food and children's clothing. They are still VAT-taxable, with the rate set to zero.",
  },
];

export const vatFormulas: Item[] = [
  {
    title: "Adding VAT",
    text: "Gross = net × (1 + rate). For 20% VAT, multiply the net amount by 1.2.",
  },
  {
    title: "Removing VAT",
    text: "Net = gross ÷ (1 + rate). For 20% VAT, divide the gross amount by 1.2.",
  },
  {
    title: "VAT amount",
    text: "VAT = gross − net. This is the figure you show on an invoice and report on a return.",
  },
];

export const vatMistakes: string[] = [
  "Taking 20% off a gross amount instead of dividing by 1.2",
  "Charging the standard rate on supplies that qualify for a reduced or zero rate",
  "Forgetting that exempt supplies are different from zero-rated ones",
  "Reclaiming VAT without a valid VAT invoice",
];

export const vatFaqs = [
  {
    q: "Is the result accurate enough for an invoice?",
    a: "The arithmetic is exact, rounded to the nearest penny. Check the rate that applies to what you are supplying before you issue an invoice.",
  },
  {
    q: "What is the difference between zero-rated and exempt?",
    a: "Zero-rated supplies are taxable at 0% and usually let you reclaim VAT on costs. Exempt supplies are outside VAT charging and often restrict what you can reclaim.",
  },
  {
    q: "Do I need to register for VAT?",
    a: "That depends on your taxable turnover and the current threshold. We can confirm whether and when you should register.",
  },
];

/* ---------------------------- Not found --------------------------- */

export const popularLinks = [
  { label: "Taxation", href: "/services/taxation" },
  { label: "Business advisory", href: "/services/business-advisory" },
  { label: "Islamic finance", href: "/services/islamic-finance" },
  { label: "VAT calculator", href: "/tools/vat-calculator" },
  { label: "Contact us", href: "/contact" },
];

/* ------------------------------ Footer ---------------------------- */

export const footerBlurb =
  "Accounts, tax, compliance and Islamic finance support from a named accountant, in plain English.";
