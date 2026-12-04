import { getCategory } from "@/lib/services";

export type ServiceDetail = {
  intro: string;
  whoFor: string[];
  whatWeDo: string[];
  faqs: { q: string; a: string }[];
};

export type ProcessStep = { title: string; text: string };

/* ------------------------------------------------------------------ */
/* Category level content                                              */
/* ------------------------------------------------------------------ */

export type CategoryDetail = {
  intro: string;
  included: string[];
  process: ProcessStep[];
};

const defaultProcess: ProcessStep[] = [
  {
    title: "Initial call",
    text: "A short, no-pressure conversation about your situation, goals and any deadlines.",
  },
  {
    title: "Review",
    text: "We look at your records and paperwork so the advice starts from your real figures.",
  },
  {
    title: "Fixed scope",
    text: "You receive a clear scope, timeline and price before any work begins.",
  },
  {
    title: "Ongoing support",
    text: "Your named accountant delivers the work and stays on hand for follow-up questions.",
  },
];

export const categoryDetails: Record<string, CategoryDetail> = {
  taxation: {
    intro:
      "Tax rules change often and the penalties for getting them wrong are real. We keep your returns accurate, plan ahead of each deadline and deal with HMRC on your behalf, so tax becomes a managed routine rather than an annual scramble.",
    included: [
      "Personal and company tax returns prepared and filed",
      "Tax planning before the year end, not after it",
      "HMRC letters, enquiries and penalty notices handled for you",
      "Digital record keeping that meets Making Tax Digital requirements",
      "Clear explanations of what you owe, when, and why",
    ],
    process: [
      {
        title: "Gather",
        text: "You share your records and we send a short checklist so nothing is missed.",
      },
      {
        title: "Prepare",
        text: "We prepare computations and returns, and flag any planning opportunities we spot.",
      },
      {
        title: "Approve",
        text: "You review a plain-English summary of the figures before anything is filed.",
      },
      {
        title: "File and follow up",
        text: "We file on time, confirm receipt and handle any HMRC follow-up.",
      },
    ],
  },
  "business-advisory": {
    intro:
      "Good decisions need good numbers. We keep your books clean, turn them into reports you can read at a glance and provide the finance support a growing business needs, from a part-time finance lead to funding readiness.",
    included: [
      "Monthly bookkeeping and reconciliations",
      "Management accounts with commentary, not just tables",
      "Budgets, forecasts and cash flow planning",
      "Support with investors, lenders and acquisitions",
      "Software set up and training for your team",
    ],
    process: defaultProcess,
  },
  "islamic-finance": {
    intro:
      "Many clients want their financial affairs to reflect their values. We help you work out zakat from your actual figures and keep records clear enough to share with your own scholar. Our role is the numbers and documentation; religious rulings stay with your scholar.",
    included: [
      "Zakat calculation across cash, savings, gold, investments and business assets",
      "Clear workings you can take to your scholar for confirmation",
      "A repeatable yearly process, so the calculation is ready each time",
      "Records organised for both accounting and zakat purposes",
    ],
    process: [
      {
        title: "Identify assets",
        text: "We list the assets and liabilities that may be relevant, including business holdings.",
      },
      {
        title: "Calculate",
        text: "We work out net zakatable wealth against your chosen nisab and apply the rate.",
      },
      {
        title: "Document",
        text: "You receive a clear summary of the method and figures for your scholar to review.",
      },
      {
        title: "Repeat yearly",
        text: "We keep the workings so next year's calculation starts from a solid base.",
      },
    ],
  },
  compliance: {
    intro:
      "Missed filing dates lead to penalties and, for companies, can affect your standing on the public register. We track statutory deadlines, prepare the filings and make sure the right paperwork is in place, so you are never caught out by a date you did not know about.",
    included: [
      "Annual accounts and confirmation statements for Companies House",
      "A deadline calendar covering VAT, payroll, corporation tax and personal tax",
      "Statutory registers and officer changes kept up to date",
      "Reminders sent well before each date, not on the day",
      "Help responding to late filing notices and penalties",
    ],
    process: [
      {
        title: "Map obligations",
        text: "We identify every filing and payment that applies to you and its due date.",
      },
      {
        title: "Build the calendar",
        text: "Deadlines are tracked in one place with owners and lead times.",
      },
      {
        title: "Prepare and file",
        text: "We prepare each filing, ask you to approve it, then submit it.",
      },
      {
        title: "Review",
        text: "At year end we review what was filed and adjust the plan for the next cycle.",
      },
    ],
  },
  "corporate-services": {
    intro:
      "From incorporating a new company to restoring an old one, we handle the structural and administrative side of running a UK business. That includes contractor arrangements, payroll and the difficult conversations that come with financial pressure.",
    included: [
      "Company set up with the right share structure and registrations",
      "Payroll, pensions administration and contractor arrangements",
      "Advice on IR35 and off-payroll working rules",
      "Practical, confidential support for directors in difficulty",
      "Ongoing corporate housekeeping so records stay in order",
    ],
    process: defaultProcess,
  },
  global: {
    intro:
      "Crossing a border adds registrations, tax questions and time-zone friction. We act as one point of contact for overseas founders entering the UK and UK businesses expanding abroad, working alongside local advisers where needed.",
    included: [
      "UK company set up, banking introductions and registrations for overseas owners",
      "Tax awareness for cross-border trade, residency and permanent establishment",
      "Coordination with advisers in other jurisdictions",
      "Support preparing the financial evidence for sponsor licence applications",
      "Mostly remote delivery, with calls at times that suit your time zone",
    ],
    process: [
      {
        title: "Discovery call",
        text: "We learn where you operate, where you want to go and who else is involved.",
      },
      {
        title: "Structure",
        text: "We recommend a structure and list the registrations and filings it triggers.",
      },
      {
        title: "Set up",
        text: "We handle incorporation, registrations and the early compliance calendar.",
      },
      {
        title: "Ongoing support",
        text: "A single contact for accounts, tax and compliance as you grow.",
      },
    ],
  },
};

export const getCategoryDetail = (slug: string): CategoryDetail => {
  const category = getCategory(slug);
  return (
    categoryDetails[slug] ?? {
      intro: category?.summary ?? "",
      included: category?.points ?? [],
      process: defaultProcess,
    }
  );
};

/* ------------------------------------------------------------------ */
/* Service level content, keyed by "category/slug"                      */
/* ------------------------------------------------------------------ */

export const serviceDetails: Record<string, ServiceDetail> = {
  /* ---------------------------- Taxation --------------------------- */
  "taxation/vat": {
    intro:
      "VAT is simple until it is not: the wrong rate, a missed registration point or a late digital return can all prove expensive. We keep your VAT accurate, on time and compatible with HMRC's digital requirements.",
    whoFor: [
      "Businesses approaching or already over the VAT registration threshold",
      "Companies unsure which VAT scheme suits them",
      "Owners who want VAT returns off their desk",
    ],
    whatWeDo: [
      "Advise on whether and when to register, and which scheme to use",
      "Prepare and submit VAT returns through compatible software",
      "Review VAT treatment of sales and purchases, including international ones",
      "Handle HMRC VAT enquiries, visits and assessments",
    ],
    faqs: [
      {
        q: "When do I need to register for VAT?",
        a: "Registration is required once your taxable turnover passes the HMRC threshold, and sometimes voluntarily earlier. The threshold changes from time to time, so we check the current figure with you.",
      },
      {
        q: "Can you take over VAT returns mid-year?",
        a: "Yes. We review your previous returns first, then take over from the next period.",
      },
    ],
  },
  "taxation/payroll-cis": {
    intro:
      "Payroll mistakes quickly become staff problems, and CIS errors can tie up contractors' cash. We run accurate payroll and CIS returns so people are paid correctly and HMRC is kept informed on time.",
    whoFor: [
      "Employers with one employee or many",
      "Contractors and subcontractors in the construction industry",
      "Directors paying themselves through a limited company",
    ],
    whatWeDo: [
      "Run weekly, fortnightly or monthly payroll and issue payslips",
      "Submit Real Time Information (RTI) reports to HMRC",
      "Prepare and file monthly CIS returns and verify subcontractors",
      "Handle auto-enrolment pension duties alongside payroll",
    ],
    faqs: [
      {
        q: "Do I need to register as an employer to pay myself?",
        a: "Usually, if you are a director taking a salary through a limited company. We confirm what applies to you and set it up.",
      },
      {
        q: "What happens if a CIS return is late?",
        a: "Automatic penalties apply, so we track the monthly deadline and file ahead of it.",
      },
    ],
  },
  "taxation/personal-tax": {
    intro:
      "Self Assessment is more than a form. We prepare your return, check what you can legitimately claim and plan so there are no surprises when payments on account fall due.",
    whoFor: [
      "Sole traders and partners",
      "Landlords with one property or a portfolio",
      "Company directors and people with several income sources",
    ],
    whatWeDo: [
      "Prepare and file your Self Assessment return",
      "Identify allowances, reliefs and expenses you may be missing",
      "Explain payments on account and put aside the right amount",
      "Respond to HMRC letters and compliance checks",
    ],
    faqs: [
      {
        q: "When is the Self Assessment deadline?",
        a: "Online returns are due by 31 January after the tax year ends, and any tax is due on the same date. Earlier registration and payment-on-account dates also apply.",
      },
      {
        q: "I missed the deadline. What now?",
        a: "File as soon as possible. Penalties grow over time, so acting quickly keeps them down. We can prepare and submit the late return and discuss reasonable excuse where it applies.",
      },
    ],
  },
  "taxation/corporation-tax": {
    intro:
      "Corporation tax is calculated from your accounts, adjusted by a set of tax rules. We prepare the computation, make sure reliefs are claimed and file the CT600 on time.",
    whoFor: [
      "Newly incorporated companies",
      "Established limited companies of any size",
      "Groups and associated companies",
    ],
    whatWeDo: [
      "Prepare corporation tax computations and the CT600 return",
      "Claim capital allowances and other available reliefs",
      "Plan timing of expenditure, dividends and pension contributions",
      "Calculate and diarise payment dates so cash is ready",
    ],
    faqs: [
      {
        q: "When do I have to pay corporation tax?",
        a: "Generally nine months and one day after the end of your accounting period, though larger companies pay in instalments. We confirm your dates.",
      },
      {
        q: "Is the rate the same for every company?",
        a: "No. Rates depend on profits and on whether companies are associated. We check which applies to you.",
      },
    ],
  },
  "taxation/cgt": {
    intro:
      "Selling a property, shares or a business can trigger a capital gains tax bill with tight reporting deadlines. We work out the gain, apply the right reliefs and report it correctly.",
    whoFor: [
      "Landlords selling or transferring property",
      "Investors disposing of shares or funds",
      "Owners selling or restructuring a business",
    ],
    whatWeDo: [
      "Calculate gains and allowable costs for each disposal",
      "Report disposals to HMRC within the required deadline",
      "Apply reliefs and exemptions you may qualify for",
      "Plan the timing and structure of disposals where possible",
    ],
    faqs: [
      {
        q: "Do I have to report a property sale quickly?",
        a: "UK residential property disposals that create a gain generally have a short reporting and payment window. Talk to us before you exchange so the deadline is planned for.",
      },
      {
        q: "Can I reduce my gain?",
        a: "Often. Records of purchase costs, improvement spend and reliefs make a real difference, which is why early advice helps.",
      },
    ],
  },
  "taxation/property-advisory": {
    intro:
      "Property tax rules differ by how you own and use a property. We help landlords and investors choose structures and make decisions with the tax effect in view.",
    whoFor: [
      "Individual landlords growing a portfolio",
      "Property investors considering a limited company",
      "Developers and those buying through a company",
    ],
    whatWeDo: [
      "Compare personal and company ownership for your situation",
      "Advise on mortgage interest relief rules and rental expenses",
      "Plan purchases, refurbishments and disposals",
      "Prepare rental income schedules and property accounts",
    ],
    faqs: [
      {
        q: "Should I hold property personally or in a company?",
        a: "It depends on your income, plans and financing. We model the options using your figures before you decide.",
      },
      {
        q: "Do you work with overseas landlords?",
        a: "Yes. We support non-resident landlords with UK rental income reporting.",
      },
    ],
  },
  "taxation/residency": {
    intro:
      "Your UK tax position depends on residence and domicile status. We explain how the rules apply to you and what moving to or from the UK means for your tax.",
    whoFor: [
      "People moving to the UK or leaving it",
      "Those splitting time between the UK and another country",
      "Individuals with overseas income or assets",
    ],
    whatWeDo: [
      "Assess your residence status under the statutory residence test",
      "Explain how overseas income and gains are taxed in your circumstances",
      "Plan the timing of a move or a change of status",
      "Prepare the relevant Self Assessment pages and claims",
    ],
    faqs: [
      {
        q: "How many days can I spend in the UK?",
        a: "There is no single number. The test combines days, ties to the UK and past residence, so we review your own pattern.",
      },
      {
        q: "Do the rules change?",
        a: "Yes, residence and domicile rules have been subject to reform. We apply the rules that are current for the relevant tax year.",
      },
    ],
  },
  "taxation/rd-tax-relief": {
    intro:
      "Innovation spend can attract valuable tax relief, but claims are scrutinised and need technical and financial evidence. We help you decide what qualifies and prepare a defensible claim.",
    whoFor: [
      "Software, engineering and manufacturing businesses",
      "Companies developing new products or processes",
      "Loss-making startups investing in innovation",
    ],
    whatWeDo: [
      "Identify qualifying projects and costs",
      "Prepare the technical narrative and cost schedules",
      "Submit the claim, including the required advance notification where it applies",
      "Support HMRC enquiries into the claim",
    ],
    faqs: [
      {
        q: "Does routine development count?",
        a: "Only work that seeks an advance in science or technology by resolving uncertainty. We help you separate that from routine work.",
      },
      {
        q: "Can I claim for earlier years?",
        a: "Sometimes, within HMRC's time limits. We check which periods are still open.",
      },
    ],
  },
  "taxation/mtd": {
    intro:
      "Making Tax Digital moves reporting onto compatible software with regular digital updates. We make sure your records, software and routines are ready before each phase applies to you.",
    whoFor: [
      "VAT-registered businesses",
      "Sole traders and landlords moving to digital income tax reporting",
      "Anyone still keeping paper or spreadsheet records",
    ],
    whatWeDo: [
      "Check which MTD requirements and start dates apply to you",
      "Choose and set up compatible software",
      "Move historic records across and train your team",
      "Submit the required digital updates for you or review them",
    ],
    faqs: [
      {
        q: "Can I keep using spreadsheets?",
        a: "Often yes, if they are linked to compatible bridging software. We advise on the simplest compliant set up.",
      },
      {
        q: "When does it apply to me?",
        a: "Start dates depend on the tax and your income level. We confirm the date that applies to you.",
      },
    ],
  },

  /* ------------------------ Business advisory ---------------------- */
  "business-advisory/accounting-bookkeeping": {
    intro:
      "Accurate books are the base for every other decision. We keep your records up to date, produce year-end accounts and give you management reports you will actually read.",
    whoFor: [
      "Owner-managed businesses without in-house finance staff",
      "Companies outgrowing spreadsheets",
      "Businesses whose books have fallen behind",
    ],
    whatWeDo: [
      "Record and reconcile bank, card and loan transactions monthly",
      "Manage sales invoices, supplier bills and expense claims",
      "Prepare statutory accounts and file them at Companies House",
      "Clean up and catch up historic records",
    ],
    faqs: [
      {
        q: "Can you fix messy books?",
        a: "Yes. We start with a review, agree a clean-up plan and fee, then move you to a monthly routine.",
      },
      {
        q: "Which software do you use?",
        a: "We support the common cloud platforms and can recommend one if you are choosing.",
      },
    ],
  },
  "business-advisory/cfo-services": {
    intro:
      "Many growing businesses need finance leadership before they can afford a full-time finance director. Our outsourced CFO service gives you senior input on a part-time basis.",
    whoFor: [
      "Founders preparing for investment or a sale",
      "Businesses scaling faster than their finance function",
      "Boards that need reliable reporting",
    ],
    whatWeDo: [
      "Build budgets and rolling forecasts",
      "Manage cash flow and working capital",
      "Prepare board packs and investor reporting",
      "Support funding rounds, lender conversations and KPIs",
    ],
    faqs: [
      {
        q: "How much time does a part-time CFO provide?",
        a: "As little as a few hours a month. We agree the cadence around your needs.",
      },
      {
        q: "Can this lead to a permanent hire?",
        a: "Yes. Many clients use us until the business is ready, and we can help with the handover.",
      },
    ],
  },
  "business-advisory/due-diligence": {
    intro:
      "Buying, selling or investing means trusting someone else's numbers. Our financial due diligence checks what is behind the headline figures so you can negotiate with confidence.",
    whoFor: [
      "Buyers considering an acquisition",
      "Sellers preparing for a sale process",
      "Investors reviewing a target company",
    ],
    whatWeDo: [
      "Review historic accounts, margins and quality of earnings",
      "Test working capital, debt and off-balance-sheet items",
      "Highlight tax exposures and compliance gaps",
      "Prepare a clear findings report for decision makers",
    ],
    faqs: [
      {
        q: "How long does due diligence take?",
        a: "It depends on the size and quality of the records. We agree the scope and timeline up front.",
      },
      {
        q: "Can sellers use it too?",
        a: "Yes. Preparing your own review first often smooths the sale and avoids price renegotiation.",
      },
    ],
  },
  "business-advisory/risk-management": {
    intro:
      "Most financial surprises were visible beforehand. We review your controls, processes and exposures so problems are found while they are still small.",
    whoFor: [
      "Businesses growing quickly",
      "Companies with limited internal controls",
      "Owners wanting an independent view of their finance function",
    ],
    whatWeDo: [
      "Map financial and compliance risks across the business",
      "Review approvals, segregation of duties and fraud exposure",
      "Recommend practical controls proportionate to your size",
      "Follow up to confirm the changes are working",
    ],
    faqs: [
      {
        q: "Is this only for large companies?",
        a: "No. Small businesses often benefit most from simple, well-chosen controls.",
      },
      {
        q: "What do I get at the end?",
        a: "A prioritised list of risks and actions, written in plain English.",
      },
    ],
  },
  "business-advisory/seis-eis": {
    intro:
      "SEIS and EIS give investors valuable tax reliefs, which makes them powerful for early-stage fundraising. We help you apply for advance assurance and stay compliant afterwards.",
    whoFor: [
      "Early-stage founders raising from angels",
      "Companies planning a share issue",
      "Investors who need the right compliance paperwork",
    ],
    whatWeDo: [
      "Assess whether your company and plans are likely to qualify",
      "Prepare and submit the advance assurance application",
      "File compliance statements after shares are issued",
      "Support investors with the certificates they need",
    ],
    faqs: [
      {
        q: "What is advance assurance?",
        a: "HMRC's informal view on whether a share issue is likely to qualify. It reassures investors before they commit.",
      },
      {
        q: "Is the first consultation free?",
        a: "Placeholder copy. The firm will confirm its own policy on initial consultations.",
      },
    ],
  },
  "business-advisory/startups": {
    intro:
      "Early decisions about structure, record keeping and tax set the pattern for years. We help founders get the basics right without over-engineering.",
    whoFor: [
      "First-time founders",
      "Side projects becoming real businesses",
      "Overseas founders launching in the UK",
    ],
    whatWeDo: [
      "Choose a sensible structure and set up the company",
      "Set up bookkeeping, payroll and VAT where needed",
      "Plan founder pay and share arrangements",
      "Prepare a simple budget and cash runway view",
    ],
    faqs: [
      {
        q: "Do I need an accountant from day one?",
        a: "It is not a legal requirement, but a short early conversation can prevent expensive corrections later.",
      },
      {
        q: "Can the service grow with us?",
        a: "Yes. Clients usually start with basic support and add forecasting and advisory as they scale.",
      },
    ],
  },
  "business-advisory/cloud-accounting": {
    intro:
      "The right accounting software saves hours every month, but only when it is set up properly. We configure, migrate and support cloud accounting so it fits how you actually work.",
    whoFor: [
      "Businesses moving off desktop software or spreadsheets",
      "Companies unhappy with their current set up",
      "Teams that need training and ongoing support",
    ],
    whatWeDo: [
      "Recommend a platform and apps that match your needs",
      "Migrate opening balances and historic data",
      "Automate bank feeds, invoicing and receipt capture",
      "Train your team and provide help when you are stuck",
    ],
    faqs: [
      {
        q: "Is cloud accounting secure?",
        a: "Reputable platforms use strong encryption and access controls. We also set sensible user permissions.",
      },
      {
        q: "Can I keep my accountant's access separate?",
        a: "Yes. You control who can see and change what.",
      },
    ],
  },

  /* ------------------------ Islamic finance ------------------------ */
  "islamic-finance/zakat": {
    intro:
      "Zakat is a personal religious obligation, and getting the calculation right matters. We gather your figures, apply the method you follow and give you clear workings to confirm with your scholar.",
    whoFor: [
      "Individuals with savings, gold, investments or property",
      "Business owners with stock, receivables and company cash",
      "Families who want a clear yearly record",
    ],
    whatWeDo: [
      "List zakatable assets and deductible liabilities",
      "Apply the nisab and method you or your scholar choose",
      "Produce a one-page summary with supporting workings",
      "Keep the file ready for next year's calculation",
    ],
    faqs: [
      {
        q: "Do you decide what is zakatable?",
        a: "No. We do the accounting and documentation, and your scholar confirms the religious rulings that apply to you.",
      },
      {
        q: "Which nisab do you use?",
        a: "Whichever you follow, based on gold or silver. Update it to the current figure in the calculator on our home page.",
      },
    ],
  },

  /* ------------------------ Corporate services --------------------- */
  "corporate-services/company-formation": {
    intro:
      "A company is simple to register and hard to unpick if set up wrongly. We handle incorporation and the registrations that follow, with a structure that suits your plans.",
    whoFor: [
      "Founders starting a new UK company",
      "Sole traders incorporating an existing business",
      "Overseas owners forming a UK subsidiary",
    ],
    whatWeDo: [
      "Choose the company name, share structure and officers",
      "Incorporate and set up the statutory registers",
      "Register for corporation tax, VAT and PAYE where needed",
      "Provide a compliance calendar from day one",
    ],
    faqs: [
      {
        q: "How long does incorporation take?",
        a: "Often within a few working days once we have the details and identity checks complete.",
      },
      {
        q: "Can you act as my registered office?",
        a: "Placeholder copy. The firm will confirm which registered office arrangements it offers.",
      },
    ],
  },
  "corporate-services/umbrella-company": {
    intro:
      "An umbrella company employs you and handles payroll for contract work. It is a straightforward option for contractors who prefer simplicity over running their own company.",
    whoFor: [
      "Contractors on short or varied assignments",
      "People moving from permanent roles to contracting",
      "Agencies needing compliant payroll partners",
    ],
    whatWeDo: [
      "Contract with agencies and invoice on your behalf",
      "Run PAYE, National Insurance and pension deductions",
      "Provide clear payslips showing how pay is built up",
      "Explain how umbrella payroll compares with a limited company",
    ],
    faqs: [
      {
        q: "Is an umbrella better than a limited company?",
        a: "It depends on rates, assignment length and how much admin you want. We compare both using your numbers.",
      },
      {
        q: "Who is responsible for the tax?",
        a: "The umbrella operates PAYE on your pay, so deductions are made before you are paid.",
      },
    ],
  },
  "corporate-services/company-restoration": {
    intro:
      "A company that has been struck off can still have assets, liabilities or unfinished business. Restoration returns it to the register so these can be dealt with properly.",
    whoFor: [
      "Directors whose company was struck off by mistake",
      "Those needing to recover assets or settle claims",
      "Creditors and advisers needing a company reinstated",
    ],
    whatWeDo: [
      "Assess whether administrative or court restoration is the right route",
      "Prepare the application and supporting documents",
      "Bring overdue filings up to date after restoration",
      "Advise on the position of directors and the company afterwards",
    ],
    faqs: [
      {
        q: "How long can I wait before restoring?",
        a: "There are time limits depending on the route. Act quickly to keep options open.",
      },
      {
        q: "What happens to the company's assets?",
        a: "Assets of a dissolved company can pass to the Crown, and restoration can reverse that. We explain how it applies.",
      },
    ],
  },
  "corporate-services/nominee-director": {
    intro:
      "Some companies need a UK-based director for practical or regulatory reasons. We provide appointment services with clear boundaries on responsibilities.",
    whoFor: [
      "Overseas founders forming a UK company",
      "Businesses needing local presence",
      "Holding and special purpose structures",
    ],
    whatWeDo: [
      "Appoint a director under a written agreement",
      "Maintain statutory registers and filings",
      "Define decision-making and indemnity arrangements",
      "Handle resignation and handover when the arrangement ends",
    ],
    faqs: [
      {
        q: "Does the nominee make business decisions?",
        a: "Placeholder copy. The firm will confirm its policy and the scope of any nominee arrangement.",
      },
      {
        q: "Is a nominee director legal?",
        a: "Appointing directors is lawful, but the real owners must still be disclosed on the public register of people with significant control.",
      },
    ],
  },
  "corporate-services/corporate-payroll": {
    intro:
      "Payroll and pensions administration must be right every pay run. We take the administration off your hands and keep you compliant with employment and tax rules.",
    whoFor: [
      "Growing companies hiring their first employees",
      "Established employers outsourcing payroll",
      "HR teams that need reliable reporting",
    ],
    whatWeDo: [
      "Run payroll, payslips and statutory payments",
      "Operate auto-enrolment and submit pension contributions",
      "Report to HMRC and provide year-end documents",
      "Provide payroll reports for management and audit",
    ],
    faqs: [
      {
        q: "Can you handle statutory pay?",
        a: "Yes. We calculate statutory sick, maternity, paternity and other statutory payments.",
      },
      {
        q: "How do you handle changes mid-month?",
        a: "We agree a cut-off date so new starters, leavers and changes are processed accurately.",
      },
    ],
  },
  "corporate-services/ir35": {
    intro:
      "The off-payroll working rules can shift tax responsibility between a contractor, their company and the client. We help you assess status and document your decisions.",
    whoFor: [
      "Contractors working through their own company",
      "Medium and large clients engaging contractors",
      "Agencies and intermediaries",
    ],
    whatWeDo: [
      "Review contracts and working practices against status tests",
      "Produce written status determinations",
      "Advise on dispute processes and client disagreements",
      "Plan alternatives where a role falls inside the rules",
    ],
    faqs: [
      {
        q: "Who decides if a role is inside IR35?",
        a: "Often the client, depending on its size and sector, but contractors should understand the basis for the decision.",
      },
      {
        q: "Is a contract enough?",
        a: "No. HMRC looks at how the work is really done, not only the wording.",
      },
    ],
  },
  "corporate-services/insolvency": {
    intro:
      "Financial difficulty is stressful and the decisions made early matter. We offer practical, confidential guidance to directors on their options and duties.",
    whoFor: [
      "Directors facing cash flow problems",
      "Companies with mounting creditor pressure",
      "Owners considering closing or restructuring",
    ],
    whatWeDo: [
      "Review your financial position and available options",
      "Explain directors' duties when a company is in difficulty",
      "Prepare cash flow forecasts and creditor plans",
      "Introduce licensed insolvency practitioners where required",
    ],
    faqs: [
      {
        q: "Are you an insolvency practitioner?",
        a: "Placeholder copy. The firm will confirm what regulated services it provides and which it refers on.",
      },
      {
        q: "How soon should I seek advice?",
        a: "As early as possible. More options are usually available before creditors take formal action.",
      },
    ],
  },

  /* ------------------------------ Global --------------------------- */
  "global/international-expansion": {
    intro:
      "Selling abroad raises questions about taxes, entities and compliance in each market. We help you plan the financial structure before you commit.",
    whoFor: [
      "UK businesses entering new markets",
      "Companies hiring or contracting overseas",
      "Ecommerce sellers shipping internationally",
    ],
    whatWeDo: [
      "Compare options such as branch, subsidiary or remote sales",
      "Flag VAT, customs and withholding tax implications",
      "Plan transfer pricing and intercompany arrangements",
      "Coordinate with local advisers in your target market",
    ],
    faqs: [
      {
        q: "Do you have offices abroad?",
        a: "We work with trusted local advisers and act as your main point of contact.",
      },
      {
        q: "Can you advise before I register overseas?",
        a: "Yes, and we recommend it. Structure is easier to choose than to change.",
      },
    ],
  },
  "global/setting-up-in-the-uk": {
    intro:
      "Opening a UK presence involves company registration, banking, tax registration and ongoing filings. We guide overseas businesses through each stage.",
    whoFor: [
      "Overseas founders and directors",
      "Foreign companies opening a UK subsidiary or branch",
      "Investors establishing a UK holding structure",
    ],
    whatWeDo: [
      "Advise on the right UK entity type",
      "Register the company and necessary tax accounts",
      "Support bank account applications with supporting documents",
      "Set up bookkeeping and a compliance calendar",
    ],
    faqs: [
      {
        q: "Do I need to be in the UK to set up?",
        a: "Not necessarily. Much of the process can be handled remotely, though banks may have their own requirements.",
      },
      {
        q: "How long does it take?",
        a: "Incorporation can be quick. Banking and registrations often take longer, so we plan for them.",
      },
    ],
  },
  "global/licensed-sponsor-registration": {
    intro:
      "A sponsor licence application requires evidence that the business is genuine and able to meet its obligations. We prepare the financial side of that evidence.",
    whoFor: [
      "Employers planning to sponsor skilled workers",
      "New companies applying for their first licence",
      "Businesses renewing or upgrading a licence",
    ],
    whatWeDo: [
      "Prepare financial statements and supporting documents",
      "Check that records and payroll data are consistent",
      "Advise on the financial evidence the Home Office may ask for",
      "Work alongside your immigration adviser",
    ],
    faqs: [
      {
        q: "Do you provide immigration advice?",
        a: "No. Immigration advice must come from a regulated adviser. We prepare the financial evidence and work with yours.",
      },
      {
        q: "Can a new company apply?",
        a: "Often yes, provided it can show genuine operations and the required documents.",
      },
    ],
  },
};

const fallbackDetail = (categorySlug: string, slug: string): ServiceDetail => {
  const category = getCategory(categorySlug);
  const service = category?.services.find((s) => s.slug === slug);
  return {
    intro: service?.summary ?? "",
    whoFor: ["Individuals and businesses at any stage", "Owners who want a named accountant"],
    whatWeDo: category?.points ?? [],
    faqs: [],
  };
};

export const getServiceDetail = (categorySlug: string, slug: string): ServiceDetail =>
  serviceDetails[`${categorySlug}/${slug}`] ?? fallbackDetail(categorySlug, slug);

/* Keeps acronyms such as VAT and IR35 intact when a title is used mid-sentence. */
export const inSentence = (title: string) =>
  /^[A-Z][A-Z&\d]/.test(title) ? title : title.toLowerCase();

/* Generic questions shown on every service page, below the specific ones. */
export const commonServiceFaqs = (title: string) => [
  {
    q: `What do you need from me to start ${inSentence(title)}?`,
    a: "Recent records and access to your accounting software or paperwork. We send a short checklist after the first call.",
  },
  {
    q: "How is it priced?",
    a: "Placeholder copy. The firm will confirm whether it works on fixed fees or hourly rates.",
  },
  {
    q: "Will I deal with the same person each time?",
    a: "Yes. You have a named accountant who knows your file.",
  },
];
