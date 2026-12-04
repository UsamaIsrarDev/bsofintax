export type Service = { slug: string; title: string; summary: string };
export type Category = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  points: string[];
  services: Service[];
};

export const categories: Category[] = [
  {
    slug: "taxation",
    title: "Taxation",
    tagline: "Pay what you owe, and not a pound more.",
    summary: "Returns, planning and HMRC correspondence for individuals, landlords and companies.",
    points: [
      "Annual returns filed accurately and on time",
      "Planning ahead of the tax year end, not after it",
      "A named accountant who handles HMRC letters for you",
    ],
    services: [
      {
        slug: "vat",
        title: "VAT",
        summary: "Registration, returns and digital filing without the guesswork.",
      },
      {
        slug: "payroll-cis",
        title: "Payroll & CIS",
        summary: "Payroll runs, RTI submissions and CIS returns for contractors.",
      },
      {
        slug: "personal-tax",
        title: "Personal tax",
        summary: "Self Assessment and planning for individuals, landlords and directors.",
      },
      {
        slug: "corporation-tax",
        title: "Corporation tax",
        summary: "Computations, filing and planning for limited companies.",
      },
      {
        slug: "cgt",
        title: "Capital gains tax",
        summary: "Reporting and planning for disposals of property, shares and assets.",
      },
      {
        slug: "property-advisory",
        title: "Property tax advisory",
        summary: "Tax-aware structuring for landlords and property investors.",
      },
      {
        slug: "residency",
        title: "Residency & domicile",
        summary: "Guidance on UK residence status and what moving means for your tax.",
      },
      {
        slug: "rd-tax-relief",
        title: "R&D tax relief",
        summary: "Identifying and claiming relief on qualifying innovation spend.",
      },
      {
        slug: "mtd",
        title: "Making Tax Digital",
        summary: "Getting your records and software ready for digital reporting.",
      },
    ],
  },
  {
    slug: "business-advisory",
    title: "Business advisory",
    tagline: "Numbers you can make decisions with.",
    summary: "Bookkeeping, forecasting and finance leadership for growing businesses.",
    points: [
      "Clean books that reconcile every month",
      "Management reports in plain English",
      "Finance support that scales with the business",
    ],
    services: [
      {
        slug: "accounting-bookkeeping",
        title: "Accounting & bookkeeping",
        summary: "Day-to-day records, year-end accounts and management reporting.",
      },
      {
        slug: "cfo-services",
        title: "Outsourced CFO",
        summary: "Part-time finance leadership: budgets, cash flow and board reporting.",
      },
      {
        slug: "due-diligence",
        title: "Due diligence",
        summary: "Financial review for buyers, sellers and investors.",
      },
      {
        slug: "risk-management",
        title: "Risk management",
        summary: "Spotting financial and compliance risks before they become problems.",
      },
      {
        slug: "seis-eis",
        title: "SEIS & EIS",
        summary: "Advance assurance and compliance for investor tax reliefs.",
      },
      {
        slug: "startups",
        title: "Startup support",
        summary: "Setup, bookkeeping and tax for early-stage founders.",
      },
      {
        slug: "cloud-accounting",
        title: "Cloud accounting",
        summary: "Modern accounting software, set up properly and supported.",
      },
    ],
  },
  {
    slug: "islamic-finance",
    title: "Islamic finance",
    tagline: "Financial advice that respects your principles.",
    summary:
      "Zakat calculation and Sharia-aware financial guidance for individuals and businesses.",
    points: [
      "Zakat worked out from your actual figures",
      "Clear records you can share with your scholar",
      "Guidance that sits alongside, not instead of, religious advice",
    ],
    services: [
      {
        slug: "zakat",
        title: "Zakat calculation",
        summary: "Work out zakat on savings, business assets and investments.",
      },
    ],
  },
  {
    slug: "compliance",
    title: "Compliance",
    tagline: "Deadlines met. Filings correct.",
    summary: "Statutory filings and regulatory obligations, tracked for you.",
    points: [
      "Companies House confirmation statements and accounts",
      "A deadline calendar that someone actually watches",
      "Support if a notice or penalty arrives",
    ],
    services: [],
  },
  {
    slug: "corporate-services",
    title: "Corporate services",
    tagline: "From first company to final accounts.",
    summary: "Formation, payroll, contractor structures and restructuring support.",
    points: [
      "Company set up with the right structure from day one",
      "Clear guidance on contractor and off-payroll rules",
      "Practical support through difficult periods",
    ],
    services: [
      {
        slug: "company-formation",
        title: "Company formation",
        summary: "Incorporation and registrations handled end to end.",
      },
      {
        slug: "umbrella-company",
        title: "Umbrella company",
        summary: "Compliant payroll for contractors who prefer simplicity.",
      },
      {
        slug: "company-restoration",
        title: "Company restoration",
        summary: "Restoring a dissolved company to the register.",
      },
      {
        slug: "nominee-director",
        title: "Nominee director",
        summary: "Director appointment services where a UK director is needed.",
      },
      {
        slug: "corporate-payroll",
        title: "Corporate payroll",
        summary: "Payroll and pensions administration for employers.",
      },
      {
        slug: "ir35",
        title: "IR35 & off-payroll",
        summary: "Status assessments and advice on the off-payroll working rules.",
      },
      {
        slug: "insolvency",
        title: "Insolvency support",
        summary: "Guidance for directors facing financial difficulty.",
      },
    ],
  },
  {
    slug: "global",
    title: "Global",
    tagline: "Crossing borders without crossing wires.",
    summary: "Support for overseas businesses entering the UK and UK businesses going abroad.",
    points: [
      "UK entity setup for overseas founders",
      "Cross-border tax awareness from the first conversation",
      "One point of contact across jurisdictions",
    ],
    services: [
      {
        slug: "international-expansion",
        title: "International expansion",
        summary: "Tax and structure planning for UK businesses entering new markets.",
      },
      {
        slug: "setting-up-in-the-uk",
        title: "Setting up in the UK",
        summary: "Registrations, banking and compliance for overseas companies.",
      },
      {
        slug: "licensed-sponsor-registration",
        title: "Sponsor licence registration",
        summary: "Preparing the financial side of a sponsor licence application.",
      },
    ],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const getService = (categorySlug: string, slug: string) => {
  const category = getCategory(categorySlug);
  const service = category?.services.find((s) => s.slug === slug);
  return category && service ? { category, service } : undefined;
};

export const faqs = [
  {
    q: "Do you only work with local clients?",
    a: "No. We are based in Spelthorne, but work with clients across the UK and overseas, mostly online.",
  },
  {
    q: "How quickly can you take over my books?",
    a: "Usually within a couple of weeks. We review your current records first, then agree a plan and a start date.",
  },
  {
    q: "Is the first conversation chargeable?",
    a: "This is placeholder copy for the demo. The firm will confirm its own policy on initial consultations.",
  },
  {
    q: "Can you work alongside my existing software?",
    a: "Yes. We support the common cloud accounting platforms and can advise if a switch would help.",
  },
  {
    q: "What kinds of clients do you work with?",
    a: "Sole traders, landlords, contractors, owner-managed companies, startups and overseas founders. Property, construction, IT and import and export businesses are common.",
  },
  {
    q: "Do you deal with HMRC and Companies House for me?",
    a: "Yes. With your authority we correspond with HMRC and file at Companies House, and we send you a summary of anything that needs your attention.",
  },
  {
    q: "How do you keep my information secure?",
    a: "We share documents through secure channels, limit access to the people who need it and use modern, supported software for records and filings.",
  },
  {
    q: "What does Islamic finance support include?",
    a: "We help calculate zakat from your actual figures and keep clear records. Religious rulings stay with your own scholar.",
  },
  {
    q: "What happens if I have missed a deadline?",
    a: "Tell us as early as possible. We will assess the position, file what is outstanding and deal with any penalty notices.",
  },
];
