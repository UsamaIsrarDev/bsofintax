/**
 * Search-result copy for the category and service pages.
 *
 * Why separate from services.ts: the short card summaries there are written for people already
 * on the site. These are written for a results page, where the title should name what the
 * visitor is searching for and the description should give a reason to click.
 *
 * Rules: title up to 48 characters (the layout adds "| BSO Fintax" and Google cuts around 60),
 * description 110 to 155 characters, no promises we cannot prove (prices, savings, guarantees).
 * Keyed by "category-slug/service-slug". If an entry is missing, the page falls back to the
 * service title and summary, so adding a service never breaks the build.
 */
export type SeoCopy = { title: string; description: string };

export const categorySeo: Record<string, SeoCopy> = {
  taxation: {
    title: "Tax Services for Individuals & Companies",
    description:
      "Tax returns, planning and HMRC correspondence for individuals, landlords and limited companies, handled by a named accountant.",
  },
  "business-advisory": {
    title: "Business Advisory & Accounting Services",
    description:
      "Bookkeeping, forecasting and finance leadership for growing UK businesses, with management reports you can make decisions with.",
  },
  "islamic-finance": {
    title: "Islamic Finance & Zakat Services",
    description:
      "Zakat calculation and Sharia-aware financial guidance for individuals and businesses, working alongside your own scholar.",
  },
  compliance: {
    title: "Company Compliance & Filing Support",
    description:
      "Companies House confirmation statements, accounts and statutory deadlines tracked for you, with help if a notice or penalty arrives.",
  },
  "corporate-services": {
    title: "Corporate Services: Formation & Payroll",
    description:
      "Company formation, payroll, contractor structures and restructuring support for UK companies and overseas founders.",
  },
  global: {
    title: "UK Market Entry & International Expansion",
    description:
      "Support for overseas businesses entering the UK and UK businesses going abroad, with one point of contact across jurisdictions.",
  },
};

export const serviceSeo: Record<string, SeoCopy> = {
  // Taxation
  "taxation/vat": {
    title: "VAT Registration, Returns & MTD Support",
    description:
      "VAT registration, returns and Making Tax Digital filing handled by UK accountants, with clear guidance on rates, schemes and deadlines.",
  },
  "taxation/payroll-cis": {
    title: "Payroll & CIS Services for UK Employers",
    description:
      "Payroll runs, RTI submissions and Construction Industry Scheme returns for employers and contractors, filed accurately and on time.",
  },
  "taxation/personal-tax": {
    title: "Self Assessment & Personal Tax Returns",
    description:
      "Self Assessment returns and tax planning for individuals, landlords and company directors, with HMRC correspondence handled for you.",
  },
  "taxation/corporation-tax": {
    title: "Corporation Tax Returns & Planning",
    description:
      "Corporation tax computations, filing and planning for UK limited companies, prepared ahead of your deadlines.",
  },
  "taxation/cgt": {
    title: "Capital Gains Tax Advice & Reporting",
    description:
      "Capital gains tax reporting and planning for sales of property, shares and other assets. Understand what you owe and when to report it.",
  },
  "taxation/property-advisory": {
    title: "Property Tax Advice for Landlords",
    description:
      "Tax-aware structuring and advice for landlords and property investors, from rental income to buying through a limited company.",
  },
  "taxation/residency": {
    title: "UK Tax Residency & Domicile Advice",
    description:
      "Guidance on UK tax residence and domicile, and what moving to or from the UK means for your tax position.",
  },
  "taxation/rd-tax-relief": {
    title: "R&D Tax Relief Claims for UK Companies",
    description:
      "Identify qualifying innovation spend and prepare R&D tax relief claims, with clear records to support each claim.",
  },
  "taxation/mtd": {
    title: "Making Tax Digital Software & Support",
    description:
      "Get your records and software ready for Making Tax Digital, with set-up help and support for digital reporting to HMRC.",
  },

  // Business advisory
  "business-advisory/accounting-bookkeeping": {
    title: "Accounting & Bookkeeping Services",
    description:
      "Day-to-day bookkeeping, year-end accounts and management reporting for UK sole traders, small businesses and limited companies.",
  },
  "business-advisory/cfo-services": {
    title: "Outsourced CFO Services for Growing Firms",
    description:
      "Part-time finance leadership for growing businesses: budgeting, cash flow forecasting and board-ready reporting without a full-time hire.",
  },
  "business-advisory/due-diligence": {
    title: "Financial Due Diligence for Deals",
    description:
      "Financial review for buyers, sellers and investors, highlighting risks and value before you commit to a transaction.",
  },
  "business-advisory/risk-management": {
    title: "Financial & Compliance Risk Management",
    description:
      "Spot financial and compliance risks early, with practical controls and reporting that keep growing businesses protected.",
  },
  "business-advisory/seis-eis": {
    title: "SEIS & EIS Advance Assurance Support",
    description:
      "Help with SEIS and EIS advance assurance applications and ongoing compliance, so your startup can offer investors tax relief.",
  },
  "business-advisory/startups": {
    title: "Accountants for Startups & Founders",
    description:
      "Company set-up, bookkeeping, tax and funding support for early-stage UK founders, with plain-English advice from day one.",
  },
  "business-advisory/cloud-accounting": {
    title: "Cloud Accounting Set-up & Support",
    description:
      "Move to modern cloud accounting software with proper set-up, training and ongoing support from your accountant.",
  },

  // Islamic finance
  "islamic-finance/zakat": {
    title: "Zakat Calculation Service",
    description:
      "Calculate zakat on savings, business assets and investments from your actual figures, with clear records to share with your scholar.",
  },

  // Corporate services
  "corporate-services/company-formation": {
    title: "UK Company Formation Service",
    description:
      "Company incorporation and registrations handled end to end, so your UK limited company starts with the right structure.",
  },
  "corporate-services/umbrella-company": {
    title: "Umbrella Company Payroll for Contractors",
    description:
      "Compliant umbrella company payroll for contractors who want simple payment with the correct tax and National Insurance deducted.",
  },
  "corporate-services/company-restoration": {
    title: "Company Restoration to the Register",
    description:
      "Restore a dissolved UK company to the Companies House register, with the paperwork and filings handled for you.",
  },
  "corporate-services/nominee-director": {
    title: "Nominee Director Services",
    description:
      "Nominee director appointments for companies that need a UK director, with clear terms and ongoing compliance support.",
  },
  "corporate-services/corporate-payroll": {
    title: "Corporate Payroll & Pensions Administration",
    description:
      "Payroll and workplace pension administration for employers, including RTI submissions, payslips and year-end reporting.",
  },
  "corporate-services/ir35": {
    title: "IR35 & Off-Payroll Working Advice",
    description:
      "IR35 status assessments and off-payroll working advice for contractors, agencies and clients, so you know where you stand.",
  },
  "corporate-services/insolvency": {
    title: "Insolvency Support for Company Directors",
    description:
      "Practical guidance for directors facing financial difficulty, including your options, your duties and the sensible next steps.",
  },

  // Global
  "global/international-expansion": {
    title: "International Expansion Tax & Structuring",
    description:
      "Tax and structure planning for UK businesses expanding into new markets, with cross-border issues raised from the first conversation.",
  },
  "global/setting-up-in-the-uk": {
    title: "Setting Up a Business in the UK",
    description:
      "Company registrations, UK banking and compliance support for overseas founders and businesses entering the UK market.",
  },
  "global/licensed-sponsor-registration": {
    title: "Sponsor Licence Financial Preparation",
    description:
      "Prepare the financial side of a UK sponsor licence application, with your accounts and records in order for the submission.",
  },
};
