/**
 * FAQ DATA: SEO + AEO + GEO Optimized (Multilingual: en, hi, kn, te, mr, ta)
 * =====================================
 * All questions are phrased as real search queries.
 * Structured for Schema.org (JSON-LD) and visual Accordion UI.
 */

export interface FAQItem {
  question: string;
  answer: string;
}

export type FAQLanguage = 'en' | 'hi' | 'kn' | 'te' | 'mr' | 'ta';

export type FAQCategory =
  | 'home'
  | 'gst'
  | 'itr'
  | 'tds'
  | 'payroll'
  | 'accounting'
  | 'eor'
  | 'procurement';

// ─────────────────────────────────────────────
// HOMEPAGE FAQs (English)
// ─────────────────────────────────────────────
export const homeFAQs: FAQItem[] = [
  {
    question: 'What services does Byalance offer?',
    answer:
      'Byalance provides end-to-end Global Procurement & Import Compliance backed by supporting Accounting & Bookkeeping, GST Filing & Compliance, TDS Management, Income Tax Return (ITR) Filing, Payroll Processing, and Employer of Record (EOR India). We serve clients across India and globally from our base in Bengaluru, Karnataka.',
  },
  {
    question: 'How does Byalance quote for Global Procurement & other services?',
    answer:
      'For Global Procurement & Import Compliance, simply share a product link, BOM, or part number to receive an itemized quote in INR covering supplier cost, forex transfer, customs duty, shipping, our service fee, and a 100% compliant GST Tax Invoice. Supporting accounting, GST, TDS, payroll, and EOR engagements are quoted transparently based on your business requirements via WhatsApp or consultation.',
  },
  {
    question: 'Does Byalance handle procurement and compliance operations online?',
    answer:
      'Yes. Byalance operates as a digital-first procurement and business compliance partner. You share product links, BOMs, or compliance documents via WhatsApp, email, or secure folder, and our specialist operations team handles global sourcing, customs clearances, reconciliations, filings, payroll, and EOR without requiring physical office visits.',
  },
  {
    question: 'Which cities and countries does Byalance serve?',
    answer:
      'Headquartered in Bengaluru (Karnataka), Byalance serves businesses across India (Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, and Tier 2/3 cities) as well as international clients from the US, UK, Europe, UAE, Singapore, and beyond seeking EOR or procurement in India. All filings are done online through official portals (GSTN, Income Tax Portal, EPFO, TRACES, Customs).',
  },
  {
    question: 'Can Byalance handle accounting, payroll, and procurement for my startup?',
    answer:
      'Absolutely. Byalance specializes in startups, hardware innovators, R&D labs, and growing SMEs. We set up your books from scratch, handle GST/TDS registrations, manage monthly payroll, hire local talent legally via EOR, and procure global parts or components with customs clearance so you can focus on scale instead of administrative hurdles.',
  },
  {
    question: 'How does Byalance Employer of Record (EOR India) work?',
    answer:
      'Byalance EOR enables foreign startups and global companies to legally hire remote employees in India without setting up a local entity. We manage employment contracts under our corporate entity, process monthly payroll in INR, deposit statutory PF, ESI, TDS, and PT, and handle HR compliance for a flat $89/employee/month fee.',
  },
  {
    question: 'How does Byalance Global Procurement & Import Compliance work?',
    answer:
      'Byalance procures and imports products from outside India using our own Indian business entity. Indian startups and R&D labs share a product link, BOM, or part number from any global supplier, and we provide a total INR quote covering landed costs and our service fee, handle forex payments and customs clearance, and deliver to your doorstep with a valid GST Tax Invoice for Input Tax Credit (ITC).',
  },
  {
    question: 'Does Byalance work with Tally, Zoho, or QuickBooks?',
    answer:
      'Yes. Byalance works seamlessly with Tally Prime, Zoho Books, QuickBooks Online, and Excel setups. We adapt to your current workflow or help you set up the ideal accounting software for your business size and budget at no additional charge.',
  },
  {
    question: 'How do I get started with Byalance?',
    answer:
      'Getting started is simple. WhatsApp us at +91 74062 96116 or submit an inquiry form on the website. We schedule a free 15-minute consultation to understand your business, current compliance status, and recommend the right plan. Onboarding typically takes 2-3 working days.',
  },
];

// ─────────────────────────────────────────────
// GST SERVICES FAQs (English)
// ─────────────────────────────────────────────
export const gstFAQs: FAQItem[] = [
  {
    question: 'Who needs to register for GST in India?',
    answer:
      'GST registration is mandatory if your annual turnover exceeds ₹40 lakh (goods) or ₹20 lakh (services), or ₹10 lakh in special category states. It is also compulsory for e-commerce sellers, inter-state suppliers, and businesses making taxable supplies regardless of turnover. Byalance handles the entire registration process, from document collection to GSTIN issuance.',
  },
  {
    question: 'What is the penalty for late GST filing in India?',
    answer:
      'Late GST filing attracts a penalty of ₹50 per day (₹25 CGST + ₹25 SGST) for regular returns, with a maximum of ₹10,000 per return. For nil returns, the late fee is ₹20/day (₹10 each). Additionally, unpaid tax attracts 18% annual interest. Byalance files all returns before due dates to ensure you never pay unnecessary penalties.',
  },
  {
    question: 'What is GSTR-2B and why does it matter?',
    answer:
      "GSTR-2B is the auto-generated Input Tax Credit (ITC) statement available on the GSTN portal. It shows the ITC you are eligible to claim based on your suppliers' GSTR-1 filings. If you claim ITC not reflected in GSTR-2B, you risk interest and penalties during audits. Byalance reconciles your purchase records against GSTR-2B every month to ensure you claim only valid credits.",
  },
  {
    question: 'What is the difference between GSTR-1, GSTR-3B, and GSTR-9?',
    answer:
      "GSTR-1 reports outward supplies (sales), filed monthly or quarterly. GSTR-3B is a monthly summary return showing tax liability and ITC claimed, where payment is made. GSTR-9 is the annual GST return reconciling the whole financial year's data. Byalance files all three accurately and ensures GSTR-1 and GSTR-3B are reconciled before each submission.",
  },
  {
    question: 'Can I claim Input Tax Credit on all my purchases?',
    answer:
      'No. ITC can only be claimed on business-related purchases where the supplier has filed their GSTR-1 and the amount appears in your GSTR-2B. ITC is blocked on personal expenses, motor vehicles (with exceptions), food and beverages, and certain other categories under Section 17(5). Byalance reviews your purchase register monthly to maximise legitimate ITC and flag blocked credits.',
  },
  {
    question: 'What is e-invoicing and does my business need it?',
    answer:
      'E-invoicing is mandatory for businesses with turnover above ₹5 crore. It requires generating invoices through the IRP (Invoice Registration Portal), which assigns a unique IRN and QR code. Byalance configures your e-invoicing setup, integrates with your accounting software, and ensures every invoice is IRP-compliant before it reaches your customer.',
  },
  {
    question: 'How do I switch from Composition Scheme to Regular GST?',
    answer:
      'To switch from Composition to Regular GST, you must file Form GST CMP-04 on the GSTN portal and begin filing GSTR-1 and GSTR-3B from the next month. You will also need to reverse ITC on opening stock. Byalance manages the entire transition, including filing the withdrawal application, restructuring your compliance calendar, and updating your invoice format.',
  },
  {
    question: 'What GST services does Byalance provide in Bengaluru and across India?',
    answer:
      'Byalance provides complete GST compliance services across India, including GST registration, monthly GSTR-1 and GSTR-3B filing, GSTR-9 annual return, ITC reconciliation (2B vs books), e-invoicing setup, e-way bill management, and resolution of GST notices and demands. We serve clients in JP Nagar, Koramangala, Whitefield, HSR Layout, Mumbai, Delhi, Hyderabad, and all parts of India.',
  },
];

// ─────────────────────────────────────────────
// ITR SERVICES FAQs (English)
// ─────────────────────────────────────────────
export const itrFAQs: FAQItem[] = [
  {
    question: 'Who is required to file an Income Tax Return in India?',
    answer:
      'ITR filing is mandatory if your income exceeds the basic exemption limit (₹3 lakh under new regime / ₹2.5 lakh under old regime), if you have foreign assets, if TDS has been deducted and you want a refund, or if you want to carry forward losses. It is also mandatory for companies and LLPs regardless of profit. Byalance first checks your exact applicability before filing.',
  },
  {
    question: 'What is the last date to file ITR in India?',
    answer:
      'For salaried individuals and businesses not requiring audit, the ITR due date is 31st July of the assessment year. For businesses requiring a tax audit (turnover above ₹1 crore for business / ₹50 lakh for professionals), the deadline is 31st October. A belated return can be filed until 31st December. Byalance tracks all deadlines and sends you reminders to ensure timely filing.',
  },
  {
    question: 'What is the penalty for not filing ITR on time?',
    answer:
      'A late filing fee of ₹5,000 applies if you file after the due date (reduced to ₹1,000 if income is below ₹5 lakh). Beyond this, you lose the ability to carry forward business losses, and interest at 1% per month applies on unpaid tax under Section 234A. Byalance files your return before the deadline every year to avoid these costs.',
  },
  {
    question: 'Which ITR form should I file?',
    answer:
      'The correct ITR form depends on your income type: ITR-1 (Sahaj) for salaried individuals with income up to ₹50 lakh; ITR-2 for individuals with capital gains or foreign income; ITR-3 for business income; ITR-4 (Sugam) for presumptive taxation; ITR-5 for firms/LLPs; ITR-6 for companies; ITR-7 for trusts and political parties. Filing the wrong form results in a defective return notice. Byalance selects the correct form based on your income profile.',
  },
  {
    question: 'What is Form 26AS, AIS, and TIS and why match them before filing?',
    answer:
      'Form 26AS is a tax statement showing TDS deducted, advance tax paid, and self-assessment tax. AIS (Annual Information Statement) and TIS (Taxpayer Information Summary) track interest, dividends, stock trades, and crypto transactions. The Income Tax Department matches your ITR against these reports, and any mismatch can trigger a scrutiny notice. Byalance cross-checks all three before filing.',
  },
  {
    question: 'What deductions can I claim to reduce my income tax?',
    answer:
      'Key deductions include: Section 80C (up to ₹1.5 lakh for PPF, ELSS, LIC, home loan principal); Section 80D (health insurance premiums up to ₹25,000-₹50,000); Section 24(b) (home loan interest up to ₹2 lakh); HRA exemption for rent paid; Section 80G for donations. Note these are available under the old tax regime. Byalance advises on the optimal regime (old vs new) for your income profile every year.',
  },
  {
    question: 'I received an income tax notice. How can Byalance help?',
    answer:
      'Do not ignore an income tax notice. Common notices include Section 143(1) for minor mismatches, Section 139(9) for defective returns, and Section 143(2) for scrutiny. Byalance reviews the notice, identifies the cause, prepares the response with supporting documents, and files it on the income tax portal within the due date.',
  },
  {
    question: 'Can freelancers and self-employed professionals file ITR with Byalance?',
    answer:
      'Yes. Byalance specialises in ITR filing for freelancers, consultants, doctors, lawyers, architects, and other self-employed professionals. We compute your net income after deducting legitimate business expenses, check TDS deducted by clients against Form 26AS, advise on advance tax obligations, and file the correct ITR form (typically ITR-3 or ITR-4) before the due date.',
  },
];

// ─────────────────────────────────────────────
// TDS SERVICES FAQs (English)
// ─────────────────────────────────────────────
export const tdsFAQs: FAQItem[] = [
  {
    question: 'What is TDS and who needs to deduct it?',
    answer:
      'TDS (Tax Deducted at Source) is a mechanism where the payer deducts tax at specified rates before making certain payments such as salary, rent, contractor fees, professional charges, and interest. Any business or individual whose accounts are audited, or who pays rent above ₹2.4 lakh/year, must deduct TDS. Byalance determines your exact TDS obligations and sets up a compliance system from day one.',
  },
  {
    question: 'What is the penalty for not deducting or depositing TDS?',
    answer:
      'If you fail to deduct TDS, you are liable for interest at 1% per month from the date TDS was due to be deducted. If TDS is deducted but not deposited to the government, interest is 1.5% per month. Additionally, the expense on which TDS was not deducted may be disallowed by the Income Tax Department under Section 40(a)(ia), increasing your tax liability significantly.',
  },
  {
    question: 'When is TDS due to be deposited to the government?',
    answer:
      'TDS deducted in any month (except March) must be deposited to the government by the 7th of the following month. For March deductions, the due date is 30th April. TDS returns (Form 24Q for salary, 26Q for non-salary) are filed quarterly, due on 31st July, 31st October, 31st January, and 31st May respectively. Byalance manages all challan payments and quarterly filings.',
  },
  {
    question: 'What are Form 16 and Form 16A?',
    answer:
      'Form 16 is the TDS certificate issued by an employer to an employee for TDS deducted on salary, containing salary details and tax computation. Form 16A is the TDS certificate for non-salary payments (contractor fees, rent, professional charges, etc.). Both must be issued within specified deadlines after the end of the financial year. Byalance generates both forms and ensures they are issued to payees on time.',
  },
  {
    question: 'What is TAN and how do I apply for one?',
    answer:
      'TAN (Tax Deduction and Collection Account Number) is a 10-digit alphanumeric number mandatory for every entity required to deduct TDS. Without TAN, you cannot file TDS returns or deposit TDS challans. Applications are made through the NSDL portal using Form 49B. Byalance handles the entire TAN application process and typically secures your TAN within 7-10 working days.',
  },
  {
    question: 'I have a TDS default from a previous year. Can Byalance fix it?',
    answer:
      'Yes. Byalance specialises in resolving prior TDS defaults, including unpaid interest, late filing fees under Section 234E, and demand notices from TRACES. We file correction statements, compute outstanding interest, assist with voluntary payment, and help respond to intimations from the Assessing Officer.',
  },
  {
    question: 'What is Section 194N cash withdrawal TDS?',
    answer:
      'Section 194N requires banks and co-operative societies to deduct TDS at 2% on cash withdrawals exceeding ₹1 crore in a financial year (or 2% on amounts above ₹20 lakh if ITR has not been filed for 3 years). Byalance advises on managing cash withdrawal patterns and ensures your ITR filing history is up to date to avoid higher TDS rates.',
  },
  {
    question: 'Can Byalance help obtain a Lower TDS Deduction Certificate under Section 197?',
    answer:
      'Yes. If your total income tax liability is lower than the default TDS rate, Byalance can prepare and file Form 13 on the Income Tax Portal to obtain a Lower or Nil TDS Deduction Certificate from your Assessing Officer under Section 197.',
  },
];

// ─────────────────────────────────────────────
// PAYROLL SERVICES FAQs (English)
// ─────────────────────────────────────────────
export const payrollFAQs: FAQItem[] = [
  {
    question: 'What does payroll processing include?',
    answer:
      'Payroll processing covers salary computation, statutory deductions (PF, ESI, Professional Tax, LWF), TDS on salary, payslip generation, payroll register preparation, Form 16 issuance, and statutory return filings (EPF, ESI, PT returns). Byalance handles every step of this monthly cycle so you never miss a deadline or make a calculation error.',
  },
  {
    question: 'Is PF registration mandatory for all businesses in India?',
    answer:
      'EPF (Employee Provident Fund) registration is mandatory for businesses with 20 or more employees. Once registered, all employees earning up to ₹15,000/month must be enrolled. Employer contribution is 12% of basic salary + DA; employee contribution is also 12%. Byalance handles EPF registration, monthly ECR (Electronic Challan cum Return) filing, and UAN activation for new employees.',
  },
  {
    question: 'What is ESI and which businesses need to register?',
    answer:
      "ESI (Employees' State Insurance) is a social security scheme for employees earning up to ₹21,000/month. It is mandatory for businesses with 10 or more employees (20 in some states). Employee contribution is 0.75% and employer contribution is 3.25% of gross wages. Byalance manages ESI registration, monthly contributions, and half-yearly return filing.",
  },
  {
    question: 'How does payroll outsourcing quoting work with Byalance?',
    answer:
      'Byalance offers payroll processing either alongside your compliance workflow or as a standalone supporting service. Quotes depend on employee count and statutory filing requirements. For a custom quote based on your headcount and compliance obligations, WhatsApp us at +91 74062 96116.',
  },
  {
    question: 'What is Professional Tax and which states require it?',
    answer:
      'Professional Tax (PT) is a state-level tax on salaried employees and self-employed individuals. It is applicable in Karnataka, Maharashtra, West Bengal, Andhra Pradesh, Telangana, Tamil Nadu, Gujarat, and several other states. In Karnataka, the employer deducts PT from employee salaries and remits it to the state government monthly. Byalance handles PT registration, monthly deduction, and return filing for all applicable states.',
  },
  {
    question: 'What is Full and Final Settlement (F&F) in payroll?',
    answer:
      'Full and Final Settlement is the process of computing and paying all amounts owed to an employee on their last working day, including pending salary, earned leave encashment, gratuity (if applicable), reimbursements, and deduction of any advances. Byalance prepares the F&F computation statement, ensures tax is correctly deducted on the terminal payout, and issues the relieving documents.',
  },
  {
    question: 'Can Byalance handle payroll for remote or contractual employees?',
    answer:
      'Yes. Byalance manages payroll for all employee types: full-time, part-time, contractual, and remote workers. For contractors, we handle TDS under Section 194C on fees paid, ensuring 26Q compliance. For remote employees across states, we account for varying PT slabs and ensure PF/ESI applicability is correctly assessed for each individual.',
  },
  {
    question: 'How does Byalance ensure statutory compliance for monthly payroll?',
    answer:
      'Byalance computes all statutory deductions using automated compliance rules updated for latest government mandates. We file monthly EPF ECR returns, ESI monthly payments, PT challans, and 24Q quarterly TDS returns on time, eliminating compliance penalties for your company.',
  },
];

// ─────────────────────────────────────────────
// ACCOUNTING & BOOKKEEPING FAQs (English)
// ─────────────────────────────────────────────
export const accountingFAQs: FAQItem[] = [
  {
    question: 'What is the difference between accounting and bookkeeping?',
    answer:
      'Bookkeeping is the systematic recording of daily financial transactions: sales, purchases, payments, and receipts. Accounting is the broader process of summarising, interpreting, and reporting that data to produce P&L statements, balance sheets, and tax-ready financials. Byalance handles both: clean bookkeeping on a monthly basis and formal accounting reports for compliance and business decisions.',
  },
  {
    question: 'How often should a small business do bookkeeping?',
    answer:
      'Small businesses should ideally do bookkeeping monthly. Quarterly or annual bookkeeping leads to backlogs, missed GST reconciliations, incorrect TDS filings, and poor cash flow visibility. Byalance works on a monthly cadence: all entries are recorded, bank statements reconciled, and reports shared within the first 10 working days of each month.',
  },
  {
    question: 'What accounting software does Byalance use?',
    answer:
      'Byalance works with Tally Prime, Zoho Books, QuickBooks Online, and Excel-based setups. We adapt to your existing software rather than forcing a change. If you are starting from scratch, we recommend and set up the right tool based on your turnover, GST obligations, and team size at no extra cost.',
  },
  {
    question: 'What is bank reconciliation and why is it important?',
    answer:
      'Bank reconciliation is the process of matching your accounting records with your bank statement to identify discrepancies such as unrecorded transactions, bounced cheques, or bank charges. Without monthly reconciliation, your books may show incorrect cash balances leading to wrong GST filings or cash flow mismanagement. Byalance performs bank reconciliation every month as standard.',
  },
  {
    question: 'What financial reports does Byalance prepare?',
    answer:
      'Byalance prepares the full set of standard financial statements: Profit & Loss Account (Income Statement), Balance Sheet, Cash Flow Statement, Trial Balance, Accounts Receivable Aging, Accounts Payable Aging, and Bank Reconciliation Report, along with monthly MIS (Management Information System) reporting when needed.',
  },
  {
    question: 'How does Byalance handle data security for my financial records?',
    answer:
      'Byalance treats client financial data with strict confidentiality. Documents are shared through encrypted channels (WhatsApp or email with password protection), and access is restricted to the assigned accountant. We follow a strict data handling policy, which you can review on the website. We do not share your data with third parties under any circumstances.',
  },
  {
    question: 'Can Byalance clean up messy books from previous years?',
    answer:
      'Yes. Byalance offers data cleanup and catch-up bookkeeping services for businesses with incomplete, incorrect, or backlogged accounts. We reconstruct entries from bank statements, invoices, and receipts, reconcile the books against filed GST and TDS returns, and bring your accounts up to date.',
  },
  {
    question: 'Does Byalance assist during statutory or tax audits?',
    answer:
      'Yes. Byalance prepares audit-ready schedules, trial balances, fixed asset registers, and ledger reconciliations for your statutory auditor or Tax Auditor, ensuring smooth audit completion without delays.',
  },
];

// ─────────────────────────────────────────────
// EMPLOYER OF RECORD (EOR) FAQs (English)
// ─────────────────────────────────────────────
export const eorFAQs: FAQItem[] = [
  {
    question: 'What is Byalance Employer of Record (EOR India)?',
    answer:
      'Byalance EOR is a complete legal and HR infrastructure service that allows international companies to hire, onboard, and pay remote full-time employees in India without incorporating a local legal entity. Byalance acts as the official employer of record, taking full responsibility for local employment contracts, monthly payroll, and statutory taxes.',
  },
  {
    question: 'Why do all payments have to flow through Byalance instead of direct to the employee?',
    answer:
      'Since Byalance acts as the legal Employer of Record (EOR) in India, all employment contracts, statutory filings (PF, ESI, TDS, PT), and payroll are managed under our corporate entity. Under Indian labor laws, the legal employer of record must be the sole entity dispersing salaries and depositing statutory contributions. Direct client-to-employee payments bypass this legal framework, creating compliance violations and joint-employment risks.',
  },
  {
    question: 'Who carries the legal compliance liability for the employees in India?',
    answer:
      'Byalance assumes 100% of the statutory employer liability for your hires in India. We register the employee under our corporate EPFO, ESIC, Professional Tax, and Income Tax (TDS) codes. We guarantee that your employment contracts, monthly payroll filings, and full-and-final settlements strictly comply with Indian central and state labor regulations, fully protecting your foreign entity.',
  },
  {
    question: 'What is the timeline to onboard an employee in India under Byalance EOR?',
    answer:
      'Onboarding typically takes between 3 to 5 business days. Once the Master Services Agreement (MSA) is signed and the refundable security deposit is cleared, we draft and sign the employment agreement with the employee, verify their identity and bank credentials (PAN, Aadhaar, Bank IFSC), set up their PF UAN, and prepare their payroll profiles.',
  },
  {
    question: 'What happens to the refundable security deposit when a contract ends?',
    answer:
      "The refundable security deposit (equivalent to 1-2 months of employee CTC) is held securely to shield against international wire settlement delays. Upon natural termination or end of the employment contract, the deposit is either fully returned to the client or adjusted against the final month's billing, once all final settlements (F&F) and statutory filings are processed.",
  },
  {
    question: "What happens if the client's monthly payment is delayed?",
    answer:
      'Because Indian labor laws mandate that salaries must be paid by the 7th of the month and PF contributions filed by the 15th, Byalance cannot delay disbursements without triggering severe penalties. In case of payment delays from the client, we utilize the refundable security deposit to cover these statutory commitments.',
  },
];

// ─────────────────────────────────────────────
// PROCUREMENT & IMPORT COMPLIANCE FAQs (English)
// ─────────────────────────────────────────────
export const procurementFAQs: FAQItem[] = [
  {
    question: 'What is Byalance Procurement & Import Compliance service?',
    answer:
      'Byalance procures and imports products from outside India using our own Indian business entity, then delivers them to Indian startups, R&D labs, manufacturers, and SMEs by charging a transparent service fee. We handle overseas supplier payments, customs clearance, HSN classification, and domestic delivery with a GST tax invoice.',
  },
  {
    question: 'How does the product procurement process work?',
    answer:
      'It works in 6 simple steps: 1. You share a product link, BOM (Bill of Materials), or part number. 2. We send you a final quote in INR covering landed cost and our fee. 3. You approve and pay in INR. 4. We procure and import from overseas through our business. 5. We handle customs clearance, HSN classification, import duty, and compliance paperwork. 6. Delivered directly to your doorstep anywhere in India with a valid GST Tax Invoice.',
  },
  {
    question: 'Do I need an IEC (Import Export Code) or prior import experience?',
    answer:
      'No prior import experience or IEC is required. Byalance procures and imports the goods under our own business entity and IEC, managing customs clearance, courier desks, and international wire transfers before delivering domestically to your door.',
  },
  {
    question: 'Can I claim GST Input Tax Credit (ITC) on imported products?',
    answer:
      'Yes! When you procure through Byalance, we provide a valid GST Tax Invoice containing all itemized details. This enables your business to claim 100% Input Tax Credit (ITC) on the GST portion of the invoice, reducing your net operational procurement costs.',
  },
  {
    question: 'What platforms or suppliers can Byalance procure from?',
    answer:
      'We procure from global electronics and industrial supplier platforms, international OEMs, and specialized global component suppliers across the US, Europe, Japan, China, Taiwan, and beyond.',
  },
  {
    question: 'Who is this procurement service designed for?',
    answer:
      'Our procurement and import service is custom-built for Indian startups, R&D labs, robotics companies, electronics firms, manufacturers, industrial automation companies, universities, engineering teams, and MSMEs needing components, prototypes, testing gear, or specialized equipment without international procurement friction.',
  },
  {
    question: 'What types of products and items does Byalance import?',
    answer:
      'Byalance imports 100% legal, customs-compliant items only. Our core import categories include Sensors and Modules, Electronics and Electronic Components (ICs, microcontrollers, PCBs), STEM Kits (educational & maker kits), Machinery and Machinery Parts (CNC parts, motors, actuators), Robotics and AI Products (vision kits, compute boards, robotic arms), Hardware Tools (testing & calibration gear, soldering stations), and Drones & UAV components (flight controllers, ESCs, frames) adhering strictly to DGFT and Indian Customs regulations.',
  },
  {
    question: 'How are customs duty, forex conversion, and shipping handled?',
    answer:
      'Byalance calculates exact HSN customs duty rates, handles foreign exchange conversions compliant with RBI/FEMA guidelines, manages customs documentation at Indian ports, and delivers the cleared shipment directly to your facility with full transparency.',
  },
];

// ─────────────────────────────────────────────
// LOCALIZED FAQ SECTION TITLES
// ─────────────────────────────────────────────
export const faqTitles: Record<FAQCategory, Record<FAQLanguage, string>> = {
  home: {
    en: 'Frequently Asked Questions: Byalance Compliances',
    hi: 'अक्सर पूछे जाने वाले प्रश्न: Byalance अनुपालन',
    kn: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: Byalance ಅನುಸರಣೆ',
    te: 'తరచుగా అడిగే ప్రశ్నలు: Byalance సమ్మతి',
    mr: 'सतत विचारले जाणारे प्रश्न: Byalance अनुपालन',
    ta: 'அடிக்கடி கேட்கப்படும் கேள்விகள்: Byalance இணக்கம்',
  },
  gst: {
    en: 'GST Services: Frequently Asked Questions',
    hi: 'जीएसटी सेवाएं: अक्सर पूछे जाने वाले प्रश्न',
    kn: 'ಜಿಎಸ್‌ಟಿ ಸೇವೆಗಳು: ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    te: 'జీఎస్టీ సేవలు: తరచుగా అడిగే ప్రశ్నలు',
    mr: 'जीएसटी सेवा: सतत विचारले जाणारे प्रश्न',
    ta: 'ஜிஎஸ்டி சேவைகள்: அடிக்கடி கேட்கப்படும் கேள்விகள்',
  },
  itr: {
    en: 'ITR Filing: Frequently Asked Questions',
    hi: 'आईटीआर फाइलिंग: अक्सर पूछे जाने वाले प्रश्न',
    kn: 'ಐಟಿಆರ್ ಫೈಲಿಂಗ್: ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    te: 'ఐటీఆర్ ఫైలింగ్: తరచుగా అడిగే ప్రశ్నలు',
    mr: 'आयटीआर फायलिंग: सतत विचारले जाणारे प्रश्न',
    ta: 'ஐடிஆர் தாக்கல்: அடிக்கடி கேட்கப்படும் கேள்விகள்',
  },
  tds: {
    en: 'TDS Services: Frequently Asked Questions',
    hi: 'टीडीएस सेवाएं: अक्सर पूछे जाने वाले प्रश्न',
    kn: 'ಟಿಡಿಎಸ್ ಸೇವೆಗಳು: ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    te: 'టీడీఎస్ సేవలు: తరచుగా అడిగే ప్రశ్నలు',
    mr: 'टीडीएस सेवा: सतत विचारले जाणारे प्रश्न',
    ta: 'டிடிஎஸ் சேவைகள்: அடிக்கடி கேட்கப்படும் கேள்விகள்',
  },
  payroll: {
    en: 'Payroll Processing: Frequently Asked Questions',
    hi: 'पेरोल प्रसंस्करण: अक्सर पूछे जाने वाले प्रश्न',
    kn: 'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ: ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    te: 'పేరోల్ ప్రాసెసింగ్: తరచుగా అడిగే ప్రశ్నలు',
    mr: 'पेरोल प्रक्रिया: सतत विचारले जाणारे प्रश्न',
    ta: 'ஊதியப்பட்டியல் செயலாக்கம்: அடிக்கடி கேட்கப்படும் கேள்விகள்',
  },
  accounting: {
    en: 'Accounting & Bookkeeping: Frequently Asked Questions',
    hi: 'अकाउंटिंग और बुककीपिंग: अक्सर पूछे जाने वाले प्रश्न',
    kn: 'ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್: ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು',
    te: 'అకౌంటింగ్ & బుక్ కీపింగ్: తరచుగా అడిగే ప్రశ్నలు',
    mr: 'लेखांकन आणि बुककीपिंग: सतत विचारले जाणारे प्रश्न',
    ta: 'கணக்கியல் மற்றும் கணக்குப்பதிவு: அடிக்கடி கேட்கப்படும் கேள்விகள்',
  },
  eor: {
    en: 'Frequently Asked Questions: Byalance EOR India',
    hi: 'अक्सर पूछे जाने वाले प्रश्न: Byalance EOR इंडिया',
    kn: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: Byalance EOR ಇಂಡಿಯಾ',
    te: 'తరచుగా అడిగే ప్రశ్నలు: Byalance EOR ఇండియా',
    mr: 'सतत विचारले जाणारे प्रश्न: Byalance EOR इंडिया',
    ta: 'அடிக்கடி கேட்கப்படும் கேள்விகள்: Byalance EOR இந்தியா',
  },
  procurement: {
    en: 'Frequently Asked Questions: Byalance Global Procurement & Import',
    hi: 'अक्सर पूछे जाने वाले प्रश्न: Byalance वैश्विक खरीद और आयात',
    kn: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: Byalance ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು',
    te: 'తరచుగా అడిగే ప్రశ్నలు: Byalance గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి',
    mr: 'सतत विचारले जाणारे प्रश्न: Byalance जागतिक खरेदी आणि आयात',
    ta: 'அடிக்கடி கேட்கப்படும் கேள்விகள்: Byalance உலகளாவிய கொள்முதல் & இறக்குமதி',
  },
};

// ─────────────────────────────────────────────
// TRANSLATED FAQ SETS BY CATEGORY & LANGUAGE
// ─────────────────────────────────────────────

export const homeFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: homeFAQs,
  hi: [
    {
      question: 'Byalance कौन-कौन सी सेवाएं प्रदान करता है?',
      answer:
        'Byalance अकाउंटिंग और बुककीपिंग, GST फाइलिंग, TDS प्रबंधन, आयकर रिटर्न (ITR) फाइलिंग, पेरोल प्रोसेसिंग और Employer of Record (EOR India) के सहयोग से एंड-टू-एंड ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन सेवाएं प्रदान करता है। हम बेंगलुरु, कर्नाटक से पूरे भारत और वैश्विक ग्राहकों को सेवा देते हैं।',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्योरमेंट और अन्य सेवाओं के लिए कोटेशन कैसे देता है?',
      answer:
        'ग्लोबल प्रोक्योरमेंट के लिए बस उत्पाद लिंक, BOM या पार्ट नंबर साझा करें और INR में स्पष्ट कोटेशन प्राप्त करें जिसमें सप्लायर लागत, फॉरेक्स ट्रांसफर, कस्टम ड्यूटी, शिपिंग, हमारा सेवा शुल्क और वैध GST टैक्स चालान शामिल हो। अकाउंटिंग, GST, TDS, पेरोल और EOR सेवाओं का कोटेशन आपकी व्यावसायिक आवश्यकताओं के आधार पर पारदर्शी रूप से दिया जाता है।',
    },
    {
      question: 'क्या Byalance खरीद और अनुपालन कार्य ऑनलाइन संभालता है?',
      answer:
        'हां। Byalance एक डिजिटल-फर्स्ट प्रोक्योरमेंट और बिजनेस अनुपालन भागीदार है। आप व्हाट्सएप, ईमेल या सुरक्षित फोल्डर के माध्यम से उत्पाद लिंक, BOM या दस्तावेज साझा करते हैं और हमारी विशेषज्ञ टीम बिना कार्यालय आए वैश्विक सोर्सिंग, कस्टम निकासी, मिलान, फाइलिंग, पेरोल और EOR संभालती है।',
    },
    {
      question: 'Byalance किन शहरों और देशों में सेवाएं देता है?',
      answer:
        'बेंगलुरु (कर्नाटक) में मुख्यालय के साथ, Byalance पूरे भारत (मुंबई, दिल्ली एनसीआर, हैदराबाद, चेन्नई, पुणे और टियर 2/3 शहर) के साथ-साथ अमेरिका, ब्रिटेन, यूरोप, यूएई और सिंगापुर के अंतरराष्ट्रीय ग्राहकों को भी सेवा देता है। सभी फाइलिंग आधिकारिक पोर्टल (GSTN, इनकम टैक्स, EPFO, TRACES, कस्टम्स) पर ऑनलाइन होती हैं।',
    },
    {
      question: 'क्या Byalance मेरे स्टार्टअप की अकाउंटिंग, पेरोल और प्रोक्योरमेंट संभाल सकता है?',
      answer:
        'बिल्कुल। Byalance स्टार्टअप्स, हार्डवेयर इनोवेटर्स, R&D प्रयोगशालाओं और बढ़ते MSMEs के लिए विशेषज्ञ है। हम शुरुआत से खाते सेट करते हैं, GST/TDS पंजीकरण, मासिक पेरोल, EOR द्वारा कानूनी नियुक्ति और कस्टम निकासी के साथ वैश्विक पुर्जों की खरीद संभालते हैं ताकि आप विस्तार पर ध्यान केंद्रित कर सकें।',
    },
    {
      question: 'Byalance Employer of Record (EOR India) कैसे काम करता है?',
      answer:
        'Byalance EOR विदेशी स्टार्टअप्स और वैश्विक कंपनियों को बिना स्थानीय कंपनी खोले भारत में कानूनी रूप से रिमोट कर्मचारी नियुक्त करने की सुविधा देता है। हम अपनी कंपनी के तहत रोजगार अनुबंध बनाते हैं, INR में मासिक पेरोल चलाते हैं, वैधानिक PF, ESI, TDS व PT जमा करते हैं और केवल $89/कर्मचारी/माह का निश्चित शुल्क लेते हैं।',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन कैसे काम करता है?',
      answer:
        'Byalance अपने भारतीय व्यवसाय के माध्यम से भारत के बाहर से उत्पाद खरीदकर आयात करता है। भारतीय स्टार्टअप्स और R&D लैब्स किसी भी वैश्विक सप्लायर का उत्पाद लिंक, BOM या पार्ट नंबर साझा करते हैं, और हम लैंडेड लागत व सेवा शुल्क सहित कुल INR कोटेशन देते हैं, फॉरेक्स व कस्टम्स निकासी संभालते हैं और इनपुट टैक्स क्रेडिट (ITC) के लिए वैध GST टैक्स चालान के साथ आपके द्वार पर डिलीवरी करते हैं।',
    },
    {
      question: 'क्या Byalance Tally, Zoho या QuickBooks के साथ काम करता है?',
      answer:
        'हां। Byalance Tally Prime, Zoho Books, QuickBooks Online और Excel सेटअप के साथ सहजता से काम करता है। हम आपकी मौजूदा प्रणाली के अनुरूप काम करते हैं या बिना किसी अतिरिक्त शुल्क के उपयुक्त अकाउंटिंग सॉफ्टवेयर सेटअप करने में मदद करते हैं।',
    },
    {
      question: 'मैं Byalance के साथ शुरुआत कैसे करूं?',
      answer:
        'शुरुआत करना बहुत आसान है। हमें +91 74062 96116 पर व्हाट्सएप करें या वेबसाइट पर पूछताछ फॉर्म भरें। हम आपकी व्यावसायिक स्थिति समझने और सही योजना सुझाने के लिए 15 मिनट का निःशुल्क परामर्श तय करते हैं। ऑनबोर्डिंग में आमतौर पर 2-3 कार्यदिवस लगते हैं।',
    },
  ],
  kn: [
    {
      question: 'Byalance ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ?',
      answer:
        'Byalance ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್, GST ಫೈಲಿಂಗ್, TDS ನಿರ್ವಹಣೆ, ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ (ITR), ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ ಮತ್ತು Employer of Record (EOR India) ಬೆಂಬಲದೊಂದಿಗೆ ಎಂಡ್-ಟು-ಎಂಡ್ ಜಾಗತಿಕ ಖರೀದಿ (Procurement) ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ. ಬೆಂಗಳೂರಿನಿಂದ ಭಾರತ ಮತ್ತು ಜಾಗತಿಕ ಗ್ರಾಹಕರಿಗೆ ಸೇವೆ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಇತರ ಸೇವೆಗಳಿಗೆ ಕೋಟ್ ಹೇಗೆ ನೀಡುತ್ತದೆ?',
      answer:
        'ಜಾಗತಿಕ ಖರೀದಿಗಾಗಿ ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಂಡರೆ ಸಾಕು; ಪೂರೈಕೆದಾರ ವೆಚ್ಚ, ಫೊರೆಕ್ಸ್, ಕಸ್ಟಮ್ಸ್ ಸುಂಕ, ಸಾಗಣೆ, ನಮ್ಮ ಶುಲ್ಕ ಮತ್ತು 100% GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ ಒಳಗೊಂಡ INR ಕೋಟ್ ಪಡೆಯುತ್ತೀರಿ. ಅಕೌಂಟಿಂಗ್, GST, TDS, ಪೇರೋಲ್ ಮತ್ತು EOR ಸೇವೆಗಳಿಗೆ ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಪಾರದರ್ಶಕ ದರ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ಕೆಲಸಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿರ್ವಹಿಸುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. Byalance ಡಿಜಿಟಲ್-ಮೊದಲ ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ಪಾಲುದಾರ ಸಂಸ್ಥೆಯಾಗಿದೆ. ನೀವು ವಾಟ್ಸಾಪ್, ಇಮೇಲ್ ಅಥವಾ ಸುರಕ್ಷಿತ ಫೋಲ್ಡರ್ ಮೂಲಕ ಲಿಂಕ್, BOM ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಕಳುಹಿಸುತ್ತೀರಿ; ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲದೆ ನಮ್ಮ ತಜ್ಞರ ತಂಡವು ಸೋರ್ಸಿಂಗ್, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, ಫೈಲಿಂಗ್, ಪೇರೋಲ್ ಮತ್ತು EOR ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ನಗರಗಳು ಮತ್ತು ದೇಶಗಳಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ?',
      answer:
        'ಬೆಂಗಳೂರು (ಕರ್ನಾಟಕ) ಪ್ರಧಾನ ಕಚೇರಿಯೊಂದಿಗೆ Byalance ಭಾರತದಾದ್ಯಂತ (ಮುಂಬೈ, ದೆಹಲಿ NCR, ಹೈದರಾಬಾದ್, ಚೆನ್ನೈ, ಪುಣೆ ಹಾಗೂ ಟಯರ್ 2/3 ನಗರಗಳು) ಮತ್ತು US, UK, ಯುರೋಪ್, UAE, ಸಿಂಗಾಪುರದ ಗ್ರಾಹಕರಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ. ಎಲ್ಲಾ ಫೈಲಿಂಗ್‌ಗಳು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತವೆ.',
    },
    {
      question: 'ನನ್ನ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗೆ ಅಕೌಂಟಿಂಗ್, ಪೇರೋಲ್ ಮತ್ತು ಖರೀದಿಯನ್ನು Byalance ನಿರ್ವಹಿಸಬಹುದೇ?',
      answer:
        'ಖಂಡಿತ. ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು, ಹಾರ್ಡ್‌ವೇರ್ ಸಂಸ್ಥೆಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು MSMEಗಳಿಗೆ Byalance ವಿಶೇಷ ಸೇವೆ ನೀಡುತ್ತದೆ. ಶೂನ್ಯದಿಂದ ಖಾತೆಗಳ ಸ್ಥಾಪನೆ, GST/TDS ನೋಂದಣಿ, ಮಾಸಿಕ ಪೇರೋಲ್, EOR ನೇಮಕಾತಿ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಸಹಿತ ಜಾಗತಿಕ ಖರೀದಿಯನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
      answer:
        'ವಿದೇಶಿ ಕಂಪನಿಗಳು ಭಾರತದಲ್ಲಿ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ತೆರೆಯದೆಯೇ ಕಾನೂನುಬದ್ಧವಾಗಿ ಉದ್ಯೋಗಿಗಳನ್ನು ನೇಮಿಸಲು Byalance EOR ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನಮ್ಮ ಕಾರ್ಪೊರೇಟ್ ಅಡಿಯಲ್ಲಿ ಒಪ್ಪಂದ, INR ಪೇರೋಲ್, PF, ESI, TDS, PT ಪಾವತಿ ಮತ್ತು HR ಅನುಸರಣೆಯನ್ನು ತಿಂಗಳಿಗೆ $89/ಉದ್ಯೋಗಿ ನಿಗದಿತ ಶುಲ್ಕದಲ್ಲಿ ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
      answer:
        'Byalance ತನ್ನದೇ ಭಾರತೀಯ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ವಿದೇಶದಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತದೆ. ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಲ್ಯಾಬ್‌ಗಳು ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಂಡಾಗ ನಾವು ಸಂಪೂರ್ಣ INR ಕೋಟ್ ನೀಡಿ, ಫೊರೆಕ್ಸ್ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಮುಗಿಸಿ ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಪಡೆಯಬಹುದಾದ GST ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance Tally, Zoho ಅಥವಾ QuickBooks ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. Byalance Tally Prime, Zoho Books, QuickBooks Online ಮತ್ತು Excel ಜೊತೆಗೆ ಸುಲಭವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವ್ಯವಸ್ಥೆಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ ಅಥವಾ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕವಿಲ್ಲದೆ ಸೂಕ್ತ ಸಾಫ್ಟ್‌ವೇರ್ ಸ್ಥಾಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜೊತೆ ನಾನು ಹೇಗೆ ಪ್ರಾರಂಭಿಸುವುದು?',
      answer:
        'ಪ್ರಾರಂಭಿಸುವುದು ತುಂಬಾ ಸುಲಭ. +91 74062 96116 ಸಂಖ್ಯೆಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ. ನಿಮ್ಮ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಾವು 15 ನಿಮಿಷಗಳ ಉಚಿತ ಸಮಾಲೋಚನೆ ಏರ್ಪಡಿಸುತ್ತೇವೆ. ಆನ್‌ಬೋರ್ಡಿಂಗ್‌ಗೆ 2-3 ಕೆಲಸದ ದಿನಗಳು ಬೇಕಾಗುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance ఏ సేవలను అందిస్తుంది?',
      answer:
        'Byalance అకౌంటింగ్ & బుక్ కీపింగ్, GST ఫైలింగ్, TDS నిర్వహణ, ఆదాయపు పన్ను రిటర్న్ (ITR), పేరోల్ ప్రాసెసింగ్ మరియు Employer of Record (EOR India) మద్దతుతో ఎండ్-టు-ఎండ్ గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి సేవలను అందిస్తుంది. బెంగళూరు నుండి భారతదేశం మరియు ప్రపంచవ్యాప్తంగా సేవలు అందిస్తున్నాము.',
    },
    {
      question: 'గ్లోబల్ ప్రోక్యూర్మెంట్ మరియు ఇతర సేవలకు Byalance ఎలా కొటేషన్ ఇస్తుంది?',
      answer:
        'గ్లోబల్ ప్రోక్యూర్మెంట్ కోసం ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ షేర్ చేస్తే సప్లయర్ ధర, ఫారెక్స్, కస్టమ్స్ డ్యూటీ, షిప్పింగ్, మా ఫీజు మరియు GST టాక్స్ ఇన్వాయిస్‌తో కూడిన INR కొటేషన్ పంపుతాము. అకౌంటింగ్, GST, TDS, పేరోల్ మరియు EOR సేవలకు మీ అవసరాలను బట్టి పారదర్శక ధరలు అందిస్తాము.',
    },
    {
      question: 'Byalance కొనుగోలు మరియు సమ్మతి పనులను ఆన్‌లైన్‌లో నిర్వహిస్తుందా?',
      answer:
        'అవును. Byalance డిజిటల్-ఫస్ట్ ప్రోక్యూర్మెంట్ మరియు బిజినెస్ కంప్లైన్స్ భాగస్వామి. మీరు వాట్సాప్, ఈమెయిల్ లేదా సురక్షిత ఫోల్డర్ ద్వారా లింక్‌లు, BOMలు లేదా డాక్యుమెంట్లు పంపుతారు; ఆఫీసు సందర్శనలు లేకుండా మా నిపుణుల బృందం సోర్సింగ్, కస్టమ్స్ క్లియరెన్స్, ఫైలింగ్స్, పేరోల్ మరియు EOR పూర్తి చేస్తుంది.',
    },
    {
      question: 'Byalance ఏ నగరాలు మరియు దేశాలకు సేవలు అందిస్తుంది?',
      answer:
        'బెంగళూరు ప్రధాన కార్యాలయంతో Byalance భారతదేశం అంతటా (ముంబై, ఢిల్లీ NCR, హైదరాబాద్, చెన్నై, పూణే మరియు టైర్ 2/3 నగరాలు) అలాగే US, UK, యూరప్, UAE, సింగపూర్ క్లయింట్లకు సేవలు అందిస్తుంది. అన్ని ఫైలింగ్‌లు అధికారిక పోర్టల్స్ ద్వారా ఆన్‌లైన్‌లో జరుగుతాయి.',
    },
    {
      question: 'నా స్టార్టప్ కోసం అకౌంటింగ్, పేరోల్ మరియు ప్రోక్యూర్మెంట్‌ను Byalance నిర్వహించగలదా?',
      answer:
        'తప్పకుండా. స్టార్టప్‌లు, హార్డ్‌వేర్ సంస్థలు, R&D ల్యాబ్‌లు మరియు MSMEలలో Byalance ప్రత్యేక నైపుణ్యం కలిగి ఉంది. ఖాతాల ఏర్పాటు, GST/TDS రిజిస్ట్రేషన్లు, నెలవారీ పేరోల్, EOR ద్వారా నియామకాలు మరియు కస్టమ్స్ క్లియరెన్స్‌తో గ్లోబల్ పార్ట్స్ కొనుగోలును మేము చూసుకుంటాము.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) ఎలా పనిచేస్తుంది?',
      answer:
        'విదేశీ కంపెనీలు భారతదేశంలో స్థానిక సంస్థను స్థాపించకుండానే చట్టబద్ధంగా రిమోట్ ఉద్యోగులను నియమించుకోవడానికి Byalance EOR సహాయపడుతుంది. మా సంస్థ కింద ఉద్యోగ ఒప్పందాలు, INR నెలవారీ పేరోల్, PF, ESI, TDS, PT మరియు HR సమ్మతిని నెలకు $89/ఉద్యోగి ఫ్లాట్ ఫీజుతో నిర్వహిస్తాము.',
    },
    {
      question: 'Byalance గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి ఎలా పనిచేస్తుంది?',
      answer:
        'Byalance తన స్వంత భారతీయ వ్యాపార సంస్థ ద్వారా విదేశాల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేస్తుంది. స్టార్టప్‌లు మరియు ల్యాబ్‌లు ప్రొడక్ట్ లింక్ లేదా BOM పంపినప్పుడు మొత్తం INR ధర కోట్ ఇచ్చి, ఫారెక్స్ మరియు కస్టమ్స్ క్లియరెన్స్ పూర్తి చేసి, ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) కోసం GST టాక్స్ ఇన్వాయిస్‌తో డెలివరీ చేస్తాము.',
    },
    {
      question: 'Byalance Tally, Zoho లేదా QuickBooks తో పనిచేస్తుందా?',
      answer:
        'అవును. Byalance Tally Prime, Zoho Books, QuickBooks Online మరియు Excel సెటప్‌లతో సులభంగా పనిచేస్తుంది. మేము మీ ప్రస్తుత విధానానికి అనుగుణంగా పనిచేస్తాము లేదా అదనపు ఛార్జీ లేకుండా సరైన సాఫ్ట్‌వేర్ సెటప్ చేస్తాము.',
    },
    {
      question: 'Byalance తో నేను ఎలా ప్రారంభించాలి?',
      answer:
        'ప్రారంభించడం చాలా సులభం. +91 74062 96116 కు వాట్సాప్ చేయండి లేదా వెబ్‌సైట్‌లో విచారణ ఫారమ్ సమర్పించండి. మీ అవసరాలను అర్థం చేసుకోవడానికి 15 నిమిషాల ఉచిత కన్సల్టేషన్ షెడ్యూల్ చేస్తాము. ఆన్‌బోర్డింగ్ సాధారణంగా 2-3 పని దినాలు పడుతుంది.',
    },
  ],
  mr: [
    {
      question: 'Byalance कोणत्या सेवा प्रदान करते?',
      answer:
        'Byalance अकाउंटिंग आणि बुककीपिंग, GST फायलिंग, TDS व्यवस्थापन, आयकर रिटर्न (ITR), पेरोल प्रोसेसिंग आणि Employer of Record (EOR India) च्या पाठबळासह एंड-टू-एंड ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालन सेवा देते. आम्ही बेंगळुरू येथून भारतभर आणि जागतिक ग्राहकांना सेवा देतो.',
    },
    {
      question: 'ग्लोबल प्रोक्युअरमेंट आणि इतर सेवांसाठी Byalance कोटेशन कसे देते?',
      answer:
        'ग्लोबल प्रोक्युअरमेंटसाठी फक्त उत्पादनाची लिंक, BOM किंवा पार्ट नंबर शेअर करा आणि पुरवठादार किंमत, फॉरेक्स, सीमा शुल्क, शिपिंग, आमचे शुल्क आणि वैध GST टॅक्स इनव्हॉइससह INR मध्ये स्पष्ट कोटेशन मिळवा. अकाउंटिंग, GST, TDS, पेरोल आणि EOR सेवांसाठी तुमच्या गरजेनुसार पारदर्शक दर दिले जातात.',
    },
    {
      question: 'Byalance खरेदी आणि अनुपालन कामे ऑनलाइन हाताळते का?',
      answer:
        'होय. Byalance डिजिटल-फर्स्ट प्रोक्युअरमेंट आणि व्यवसाय अनुपालन भागीदार आहे. तुम्ही व्हॉट्सॲप, ईमेल किंवा सुरक्षित फोल्डरद्वारे लिंक, BOM किंवा कागदपत्रे पाठवता आणि आमची तज्ज्ञ टीम ऑफिस भेटीशिवाय जागतिक सोर्सिंग, कस्टम्स क्लिअरन्स, जुळणी, फायलिंग, पेरोल आणि EOR हाताळते.',
    },
    {
      question: 'Byalance कोणत्या शहरांना आणि देशांना सेवा देते?',
      answer:
        'बेंगळुरू (कर्नाटक) येथील मुख्यालयासह Byalance संपूर्ण भारतात (मुंबई, दिल्ली एनसीआर, हैदराबाद, चेन्नई, पुणे आणि टियर 2/3 शहरे) तसेच अमेरिका, यूके, युरोप, यूएई आणि सिंगापूरमधील आंतरराष्ट्रीय ग्राहकांना सेवा देते. सर्व फायलिंग अधिकृत पोर्टल्सद्वारे ऑनलाइन होतात.',
    },
    {
      question: 'माझ्या स्टार्टअपसाठी अकाउंटिंग, पेरोल आणि प्रोक्युअरमेंट Byalance सांभाळू शकते का?',
      answer:
        'नक्कीच. Byalance स्टार्टअप्स, हार्डवेअर नवप्रवर्तक, R&D प्रयोगशाळा आणि वाढणाऱ्या MSMEs मध्ये तज्ज्ञ आहे. आम्ही सुरुवातीपासून खाती सेट करतो, GST/TDS नोंदणी, मासिक पेरोल, EOR द्वारे कायदेशीर भरती आणि कस्टम्स क्लिअरन्ससह जागतिक भागांची खरेदी हाताळतो.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) कसे कार्य करते?',
      answer:
        'Byalance EOR परदेशी स्टार्टअप्स आणि जागतिक कंपन्यांना भारतात स्थानिक कंपनी स्थापन न करता कायदेशीररीत्या रिमोट कर्मचारी नियुक्त करण्यास सक्षम करते. आम्ही आमच्या कंपनीअंतर्गत करार, INR पेरोल, PF, ESI, TDS, PT भरणा आणि HR अनुपालन $89/कर्मचारी/महिना या निश्चित शुल्कात सांभाळतो.',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालन कसे कार्य करते?',
      answer:
        'Byalance स्वतःच्या भारतीय व्यवसायाद्वारे भारताबाहेरून उत्पादने खरेदी करून आयात करते. भारतीय स्टार्टअप्स आणि प्रयोगशाळा उत्पादनाची लिंक किंवा BOM पाठवतात, आम्ही आमच्या शुल्कासह एकूण INR कोटेशन देतो, फॉरेक्स आणि कस्टम्स क्लिअरन्स हाताळतो आणि ITC साठी वैध GST टॅक्स इनव्हॉइससह दारात डिलिव्हरी करतो.',
    },
    {
      question: 'Byalance Tally, Zoho किंवा QuickBooks सोबत काम करते का?',
      answer:
        'होय. Byalance Tally Prime, Zoho Books, QuickBooks Online आणि Excel सेटअपसह सहजतेने काम करते. आम्ही तुमच्या सध्याच्या कार्यपद्धतीनुसार जुळवून घेतो किंवा कोणत्याही अतिरिक्त शुल्काशिवाय योग्य अकाउंटिंग सॉफ्टवेअर सेट करतो.',
    },
    {
      question: 'मी Byalance सोबत सुरुवात कशी करू?',
      answer:
        'सुरुवात करणे सोपे आहे. +91 74062 96116 वर व्हॉट्सॲप करा किंवा वेबसाइटवर चौकशी फॉर्म सबमिट करा. तुमच्या व्यवसायाची स्थिती समजून घेण्यासाठी आणि योग्य योजना सुचवण्यासाठी आम्ही 15 मिनिटांचा मोफत सल्लामसलत कॉल घेतो. ऑनबोर्डिंगला साधारणपणे 2-3 कामकाजाचे दिवस लागतात.',
    },
  ],
  ta: [
    {
      question: 'Byalance என்ன சேவைகளை வழங்குகிறது?',
      answer:
        'Byalance கணக்கியல் மற்றும் கணக்குப்பதிவு, GST தாக்கல், TDS நிர்வாகம், வருமான வரி (ITR) தாக்கல், ஊதியப்பட்டியல் செயலாக்கம் மற்றும் Employer of Record (EOR India) ஆதரவுடன் முழுமையான உலகளாவிய கொள்முதல் & இறக்குமதி இணக்க சேவைகளை வழங்குகிறது. பெங்களூருவிலிருந்து இந்தியா முழுவதும் மற்றும் உலகளாவிய வாடிக்கையாளர்களுக்கு சேவை செய்கிறோம்.',
    },
    {
      question: 'உலகளாவிய கொள்முதல் மற்றும் பிற சேவைகளுக்கு Byalance எவ்வாறு விலை வழங்குகிறது?',
      answer:
        'உலகளாவிய கொள்முதலுக்கு தயாரிப்பு லிங்க், BOM அல்லது பகுதி எண்ணைப் பகிரவும்; சப்ளையர் விலை, அந்நிய செலாவணி, சுங்க வரி, சரக்கு கட்டணம், எங்கள் கட்டணம் மற்றும் செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் INR விலை விவரத்தைப் பெறுவீர்கள். கணக்கியல், GST, TDS, பேரோல் மற்றும் EOR சேவைகளுக்கு உங்கள் தேவைக்கேற்ப வெளிப்படையான கட்டணம் வழங்கப்படும்.',
    },
    {
      question: 'Byalance கொள்முதல் மற்றும் இணக்கப் பணிகளை ஆன்லைனில் கையாளுகிறதா?',
      answer:
        'ஆம். Byalance ஒரு டிஜிட்டல்-முதல் கொள்முதல் மற்றும் வணிக இணக்க கூட்டாளராகும். நீங்கள் வாட்ஸ்அப், மின்னஞ்சல் அல்லது பாதுகாப்பான கோப்புறை மூலம் லிங்க், BOM அல்லது ஆவணங்களைப் பகிர்ந்தால், நேரில் வராமல் எங்கள் குழு உலகளாவிய சோர்சிங், சுங்க அனுமதி, கணக்கு சரிபார்ப்பு, தாக்கல், பேரோல் மற்றும் EOR பணிகளை முடிக்கும்.',
    },
    {
      question: 'Byalance எந்த நகரங்கள் மற்றும் நாடுகளுக்கு சேவை வழங்குகிறது?',
      answer:
        'பெங்களூருவை தலைமையிடமாகக் கொண்ட Byalance இந்தியா முழுவதும் (மும்பை, டெல்லி NCR, ஹைதராபாத், சென்னை, புனே மற்றும் பிற நகரங்கள்) மற்றும் US, UK, ஐரோப்பா, UAE, சிங்கப்பூர் வாடிக்கையாளர்களுக்கும் சேவை வழங்குகிறது. அனைத்து தாக்கல்களும் அதிகாரப்பூர்வ போர்டல்களில் ஆன்லைனில் செய்யப்படுகின்றன.',
    },
    {
      question: 'எனது ஸ்டார்ட்அப்பிற்கான கணக்கியல், பேரோல் மற்றும் கொள்முதலை Byalance கையாளுமா?',
      answer:
        'நிச்சயமாக. ஸ்டார்ட்அப்கள், வன்பொருள் நிறுவனங்கள், R&D ஆய்வகங்கள் மற்றும் MSMEகளுக்கு Byalance சிறப்பு கவனம் செலுத்துகிறது. கணக்குகளைத் தொடங்குவது, GST/TDS பதிவு, மாதாந்திர பேரோல், EOR மூலம் பணியமர்த்தல் மற்றும் சுங்க அனுமதியுடன் உலகளாவிய பாகங்களை இறக்குமதி செய்வது அனைத்தையும் நாங்கள் கையாளுகிறோம்.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) எவ்வாறு செயல்படுகிறது?',
      answer:
        'வெளிநாட்டு நிறுவனங்கள் இந்தியாவில் உள்ளூர் நிறுவனம் தொடங்காமல் சட்டப்பூர்வமாக ஊழியர்களை நியமிக்க Byalance EOR உதவுகிறது. எங்கள் நிறுவனத்தின் கீழ் ஒப்பந்தங்கள், INR மாதாந்திர சம்பளம், PF, ESI, TDS, PT செலுத்துதல் மற்றும் HR இணக்கத்தை ஒரு ஊழியருக்கு மாதம் $89 நிலையான கட்டணத்தில் நிர்வகிக்கிறோம்.',
    },
    {
      question: 'Byalance உலகளாவிய கொள்முதல் & இறக்குமதி இணக்கம் எவ்வாறு செயல்படுகிறது?',
      answer:
        'Byalance தனது சொந்த இந்திய வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து பொருட்களை வாங்கி இறக்குமதி செய்கிறது. ஸ்டார்ட்அப்கள் மற்றும் ஆய்வகங்கள் தயாரிப்பு லிங்க் அல்லது BOM அனுப்பும்போது, மொத்த INR விலை வழங்கி, அந்நிய செலாவணி மற்றும் சுங்க அனுமதியை முடித்து, உள்ளீட்டு வரி வரவு (ITC) பெறக்கூடிய GST இன்வாய்ஸுடன் வீட்டு வாசலில் விநியோகிக்கிறோம்.',
    },
    {
      question: 'Byalance Tally, Zoho அல்லது QuickBooks உடன் செயல்படுமா?',
      answer:
        'ஆம். Byalance Tally Prime, Zoho Books, QuickBooks Online மற்றும் Excel அமைப்புகளுடன் தடையின்றி செயல்படுகிறது. உங்கள் தற்போதைய அமைப்புக்கு ஏற்ப செயல்படுவோம் அல்லது கூடுதல் கட்டணமின்றி சரியான கணக்கியல் மென்பொருளை அமைத்துத் தருவோம்.',
    },
    {
      question: 'Byalance உடன் எவ்வாறு தொடங்குவது?',
      answer:
        'தொடங்குவது எளிது. +91 74062 96116 எண்ணிற்கு வாட்ஸ்அப் செய்யுங்கள் அல்லது இணையதளத்தில் விசாரணை படிவத்தை சமர்ப்பியுங்கள். உங்கள் வணிகத் தேவைகளைப் புரிந்து சரியான திட்டத்தை பரிந்துரைக்க 15 நிமிட இலவச ஆலோசனை வழங்குவோம். தொடக்க செயல்முறை 2-3 வேலை நாட்கள் எடுக்கும்.',
    },
  ],
};

export const gstFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: gstFAQs,
  hi: [
    {
      question: 'भारत में जीएसटी (GST) पंजीकरण किसके लिए अनिवार्य है?',
      answer:
        'यदि आपका वार्षिक टर्नओवर ₹40 लाख (वस्तुएं) या ₹20 लाख (सेवाएं), या विशेष श्रेणी के राज्यों में ₹10 लाख से अधिक है, तो जीएसटी पंजीकरण अनिवार्य है। ई-कॉमर्स विक्रेताओं और अंतर-राज्यीय आपूर्तिकर्ताओं के लिए भी यह अनिवार्य है। Byalance दस्तावेज़ संग्रह से लेकर GSTIN जारी होने तक पूरी प्रक्रिया संभालता है।',
    },
    {
      question: 'भारत में देर से जीएसटी फाइलिंग पर कितना जुर्माना लगता है?',
      answer:
        'नियमित रिटर्न में देरी पर ₹50 प्रति दिन (₹25 CGST + ₹25 SGST) और निल रिटर्न पर ₹20 प्रति दिन जुर्माना लगता है (अधिकतम ₹10,000 प्रति रिटर्न)। बकाया टैक्स पर 18% वार्षिक ब्याज भी लगता है। Byalance सभी रिटर्न समय से पहले फाइल करता है।',
    },
    {
      question: 'GSTR-2B क्या है और यह क्यों महत्वपूर्ण है?',
      answer:
        'GSTR-2B जीएसटी पोर्टल पर स्वतः बनने वाला इनपुट टैक्स क्रेडिट (ITC) विवरण है, जो आपके सप्लायर्स की GSTR-1 फाइलिंग पर आधारित होता है। इसमें न दिखने वाला ITC क्लेम करने पर ऑडिट में ब्याज व जुर्माना लग सकता है। Byalance हर महीने आपके खरीद रिकॉर्ड का GSTR-2B से मिलान करता है।',
    },
    {
      question: 'GSTR-1, GSTR-3B और GSTR-9 में क्या अंतर है?',
      answer:
        'GSTR-1 बिक्री (Outward Supplies) का विवरण है, जिसे मासिक या त्रैमासिक भरा जाता है। GSTR-3B मासिक सारांश रिटर्न है जिसमें टैक्स देनदारी और ITC दिखाकर भुगतान किया जाता है। GSTR-9 पूरे वित्तीय वर्ष का वार्षिक मिलान रिटर्न है। Byalance तीनों को सटीकता से फाइल करता है।',
    },
    {
      question: 'क्या मैं अपनी सभी खरीद पर इनपुट टैक्स क्रेडिट (ITC) क्लेम कर सकता हूं?',
      answer:
        'नहीं। ITC केवल उन व्यावसायिक खरीद पर मिल सकता है जहां सप्लायर ने GSTR-1 भरा हो और वह GSTR-2B में दिखे। धारा 17(5) के तहत व्यक्तिगत खर्च, अधिकांश मोटर वाहनों और भोजन/पेय पर ITC प्रतिबंधित है। Byalance हर महीने आपके रजिस्टर की जांच कर वैध ITC सुनिश्चित करता है।',
    },
    {
      question: 'ई-इनवॉइसिंग क्या है और क्या मेरे व्यवसाय को इसकी आवश्यकता है?',
      answer:
        '₹5 करोड़ से अधिक टर्नओवर वाले व्यवसायों के लिए ई-इनवॉइसिंग अनिवार्य है। इसमें IRP पोर्टल के माध्यम से IRN और QR कोड जनरेट करना होता है। Byalance आपका ई-इनवॉइसिंग सेटअप कर इसे आपके सॉफ्टवेयर से जोड़ता है।',
    },
    {
      question: 'कंपोजिशन स्कीम से रेगुलर जीएसटी में कैसे स्विच करें?',
      answer:
        'कंपोजिशन से रेगुलर स्कीम में जाने के लिए GST पोर्टल पर फॉर्म GST CMP-04 भरना होता है और अगले महीने से GSTR-1 व GSTR-3B दाखिल करना शुरू करना होता है। Byalance आवेदन से लेकर स्टॉक समायोजन और चालान प्रारूप अपडेट करने तक पूरा परिवर्तन संभालता है।',
    },
    {
      question: 'बेंगलुरु और पूरे भारत में Byalance कौन-कौन सी जीएसटी सेवाएं देता है?',
      answer:
        'Byalance भारत भर में जीएसटी पंजीकरण, मासिक GSTR-1 और GSTR-3B, GSTR-9 वार्षिक रिटर्न, ITC मिलान (2B बनाम बुक्स), ई-इनवॉइसिंग, ई-वे बिल प्रबंधन और जीएसटी नोटिस समाधान सेवाएं प्रदान करता है।',
    },
  ],
  kn: [
    {
      question: 'ಭಾರತದಲ್ಲಿ ಯಾರಿಗೆ ಜಿಎಸ್‌ಟಿ (GST) ನೋಂದಣಿ ಅಗತ್ಯವಿದೆ?',
      answer:
        'ನಿಮ್ಮ ವಾರ್ಷಿಕ ವಹಿವಾಟು ₹40 ಲಕ್ಷ (ಸರಕುಗಳು) ಅಥವಾ ₹20 ಲಕ್ಷ (ಸೇವೆಗಳು) ಮೀರಿದರೆ GST ನೋಂದಣಿ ಕಡ್ಡಾಯವಾಗಿದೆ. ಇ-ಕಾಮರ್ಸ್ ಮಾರಾಟಗಾರರು ಮತ್ತು ಅಂತರರಾಜ್ಯ ಪೂರೈಕೆದಾರರಿಗೂ ಇದು ಕಡ್ಡಾಯ. ದಾಖಲೆ ಸಂಗ್ರಹದಿಂದ GSTIN ಪಡೆಯುವವರೆಗೆ Byalance ಸಂಪೂರ್ಣ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ತಡವಾಗಿ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್ ಮಾಡಿದರೆ ದಂಡ ಎಷ್ಟು?',
      answer:
        'ಸಾಮಾನ್ಯ ರಿಟರ್ನ್‌ಗಳಿಗೆ ದಿನಕ್ಕೆ ₹50 (₹25 CGST + ₹25 SGST) ಮತ್ತು ಶೂನ್ಯ ರಿಟರ್ನ್‌ಗಳಿಗೆ ದಿನಕ್ಕೆ ₹20 ದಂಡ ವಿಧಿಸಲಾಗುತ್ತದೆ. ಬಾಕಿ ತೆರಿಗೆಗೆ ವಾರ್ಷಿಕ 18% ಬಡ್ಡಿ ಇರುತ್ತದೆ. Byalance ಗಡುವಿನ ಮುನ್ನವೇ ಎಲ್ಲಾ ರಿಟರ್ನ್‌ಗಳನ್ನು ಫೈಲ್ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'GSTR-2B ಎಂದರೇನು ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ?',
      answer:
        'GSTR-2B ಎಂಬುದು GSTN ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚನೆಯಾಗುವ ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಹೇಳಿಕೆಯಾಗಿದೆ. GSTR-2B ನಲ್ಲಿ ಕಾಣಿಸದ ITC ಅನ್ನು ಕ್ಲೈಮ್ ಮಾಡಿದರೆ ಆಡಿಟ್ ಸಮಯದಲ್ಲಿ ದಂಡ ಬೀಳಬಹುದು. Byalance ಪ್ರತಿ ತಿಂಗಳು ನಿಮ್ಮ ಖರೀದಿ ದಾಖಲೆಗಳನ್ನು GSTR-2B ಜೊತೆ ಹೊಂದಿಸುತ್ತದೆ.',
    },
    {
      question: 'GSTR-1, GSTR-3B ಮತ್ತು GSTR-9 ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
      answer:
        'GSTR-1 ಮಾರಾಟದ ವಿವರಗಳನ್ನು ವರದಿ ಮಾಡುತ್ತದೆ. GSTR-3B ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆ ಮತ್ತು ITC ತೋರಿಸುವ ಮಾಸಿಕ ಸಾರಾಂಶ ರಿಟರ್ನ್ ಆಗಿದೆ. GSTR-9 ಸಂಪೂರ್ಣ ಹಣಕಾಸು ವರ್ಷವನ್ನು ಸಮನ್ವಯಗೊಳಿಸುವ ವಾರ್ಷಿಕ ರಿಟರ್ನ್ ಆಗಿದೆ. Byalance ಈ ಮೂರನ್ನೂ ನಿಖರವಾಗಿ ಫೈಲ್ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'ನನ್ನ ಎಲ್ಲಾ ಖರೀದಿಗಳ ಮೇಲೆ ನಾನು ITC ಕ್ಲೈಮ್ ಮಾಡಬಹುದೇ?',
      answer:
        'ಇಲ್ಲ. ಪೂರೈಕೆದಾರರು GSTR-1 ಸಲ್ಲಿಸಿ ನಿಮ್ಮ GSTR-2B ನಲ್ಲಿ ತೋರಿಸುವ ವ್ಯವಹಾರದ ಖರೀದಿಗಳ ಮೇಲೆ ಮಾತ್ರ ITC ಪಡೆಯಬಹುದು. ಸೆಕ್ಷನ್ 17(5) ಅಡಿಯಲ್ಲಿ ವೈಯಕ್ತಿಕ ವೆಚ್ಚಗಳು, ಮೋಟಾರು ವಾಹನಗಳು ಮತ್ತು ಆಹಾರ ವೆಚ್ಚಗಳ ಮೇಲೆ ITC ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. Byalance ಪ್ರತಿ ತಿಂಗಳು ನಿಮ್ಮ ರಿಜಿಸ್ಟರ್ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಎಂದರೇನು ಮತ್ತು ನನ್ನ ವ್ಯವಹಾರಕ್ಕೆ ಅದು ಬೇಕೇ?',
      answer:
        '₹5 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚಿನ ವಹಿವಾಟು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಕಡ್ಡಾಯವಾಗಿದೆ. ಇದು IRP ಪೋರ್ಟಲ್ ಮೂಲಕ IRN ಮತ್ತು QR ಕೋಡ್ ನೀಡುತ್ತದೆ. Byalance ನಿಮ್ಮ ಅಕೌಂಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್‌ಗೆ ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಅನ್ನು ಹೊಂದಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಕಂಪೋಸಿಷನ್ ಸ್ಕೀಮ್‌ನಿಂದ ರೆಗ್ಯುಲರ್ ಜಿಎಸ್‌ಟಿಗೆ ಬದಲಾಯಿಸುವುದು ಹೇಗೆ?',
      answer:
        'ನೀವು GSTN ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫಾರ್ಮ್ GST CMP-04 ಸಲ್ಲಿಸಿ ಮುಂದಿನ ತಿಂಗಳಿಂದ GSTR-1 ಮತ್ತು GSTR-3B ಫೈಲ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಬೇಕು. ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯಿಂದ ಹಿಡಿದು ಇನ್‌ವಾಯ್ಸ್ ಬದಲಾವಣೆಯವರೆಗೆ Byalance ಸಂಪೂರ್ಣ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಬೆಂಗಳೂರು ಮತ್ತು ಭಾರತದಾದ್ಯಂತ Byalance ಯಾವ GST ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ?',
      answer:
        'GST ನೋಂದಣಿ, ಮಾಸಿಕ GSTR-1 ಮತ್ತು GSTR-3B ಫೈಲಿಂಗ್, GSTR-9 ವಾರ್ಷಿಕ ರಿಟರ್ನ್, ITC ಸಮನ್ವಯ (2B vs books), ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್, ಇ-ವೇ ಬಿಲ್ ನಿರ್ವಹಣೆ ಮತ್ತು GST ನೋಟಿಸ್ ಪರಿಹಾರ ಸೇರಿದಂತೆ ಸಂಪೂರ್ಣ ಸೇವೆಗಳನ್ನು Byalance ನೀಡುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'భారతదేశంలో జీఎస్టీ (GST) రిజిస్ట్రేషన్ ఎవరికి అవసరం?',
      answer:
        'మీ వార్షిక టర్నోవర్ ₹40 లక్షలు (వస్తువులు) లేదా ₹20 లక్షలు (సేవలు) దాటితే GST రిజిస్ట్రేషన్ తప్పనిసరి. ఈ-కామర్స్ విక్రేతలు మరియు అంతర్రాష్ట్ర సరఫరాదారులకు కూడా ఇది అవసరం. డాక్యుమెంట్ సేకరణ నుండి GSTIN వచ్చే వరకు Byalance పూర్తిగా నిర్వహిస్తుంది.',
    },
    {
      question: 'ఆలస్యంగా జీఎస్టీ ఫైలింగ్ చేస్తే జరిమానా ఎంత?',
      answer:
        'సాధారణ రిటర్న్‌లకు రోజుకు ₹50 (₹25 CGST + ₹25 SGST), నిల్ రిటర్న్‌లకు రోజుకు ₹20 లేట్ ఫీజు ఉంటుంది. బకాయి పన్నుపై ఏటా 18% వడ్డీ వర్తిస్తుంది. Byalance గడువుకు ముందే అన్ని రిటర్న్‌లను ఫైల్ చేస్తుంది.',
    },
    {
      question: 'GSTR-2B అంటే ఏమిటి మరియు అది ఎందుకు ముఖ్యం?',
      answer:
        'GSTR-2B అనేది మీ సరఫరాదారుల GSTR-1 ఫైలింగ్‌ల ఆధారంగా GSTN పోర్టల్‌లో రూపొందే ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ (ITC) స్టేట్‌మెంట్. GSTR-2B లో లేని ITC క్లెయిమ్ చేస్తే ఆడిట్‌లలో జరిమానా పడవచ్చు. Byalance ప్రతి నెలా GSTR-2B తో మీ రికార్డులను సరిపోలుస్తుంది.',
    },
    {
      question: 'GSTR-1, GSTR-3B మరియు GSTR-9 మధ్య తేడా ఏమిటి?',
      answer:
        'GSTR-1 అమ్మకాల వివరాలను, GSTR-3B నెలవారీ పన్ను బాధ్యత మరియు ITC చెల్లింపును, GSTR-9 పూర్తి సంవత్సరపు వార్షిక సమ్మతిని చూపుతాయి. Byalance ఈ మూడింటినీ ఖచ్చితంగా ఫైల్ చేస్తుంది.',
    },
    {
      question: 'నా అన్ని కొనుగోళ్లపై ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ (ITC) క్లెయిమ్ చేయవచ్చా?',
      answer:
        'లేదు. సరఫరాదారు GSTR-1 ఫైల్ చేసి మీ GSTR-2B లో కనిపించే వ్యాపార కొనుగోళ్లపై మాత్రమే ITC లభిస్తుంది. సెక్షన్ 17(5) కింద వ్యక్తిగత ఖర్చులు, వాహనాలు, ఆహారంపై ITC అనుమతించబడదు. Byalance ప్రతి నెలా మీ రికార్డులను తనిఖీ చేస్తుంది.',
    },
    {
      question: 'ఈ-ఇన్వాయిసింగ్ అంటే ఏమిటి మరియు నా వ్యాపారానికి ఇది అవసరమా?',
      answer:
        '₹5 కోట్లకు పైగా టర్నోవర్ ఉన్న వ్యాపారాలకు ఈ-ఇన్వాయిసింగ్ తప్పనిసరి. ఇది IRP పోర్టల్ ద్వారా IRN మరియు QR కోడ్‌ను అందిస్తుంది. Byalance మీ అకౌంటింగ్ సాఫ్ట్‌వేర్‌తో ఈ-ఇన్వాయిసింగ్‌ను అనుసంధానిస్తుంది.',
    },
    {
      question: 'కంపోజిషన్ స్కీమ్ నుండి రెగ్యులర్ జీఎస్టీకి ఎలా మారాలి?',
      answer:
        'మీరు GSTN పోర్టల్‌లో ఫారమ్ GST CMP-04 దాఖలు చేసి తదుపరి నెల నుండి GSTR-1 మరియు GSTR-3B ఫైల్ చేయాలి. Byalance దరఖాస్తు నుండి ఇన్వాయిస్ మార్పుల వరకు పూర్తి ప్రక్రియను చూసుకుంటుంది.',
    },
    {
      question: 'బెంగళూరు మరియు భారతదేశం అంతటా Byalance ఏ జీఎస్టీ సేవలను అందిస్తుంది?',
      answer:
        'GST రిజిస్ట్రేషన్, నెలవారీ GSTR-1 & GSTR-3B ఫైలింగ్, GSTR-9 వార్షిక రిటర్న్, ITC రికన్సిలియేషన్, ఈ-ఇన్వాయిసింగ్, ఈ-వే బిల్ నిర్వహణ మరియు GST నోటీసుల పరిష్కారాన్ని Byalance అందిస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'भारतात जीएसटी (GST) नोंदणी कोणासाठी आवश्यक आहे?',
      answer:
        'तुमची वार्षिक उलाढाल ₹40 लाख (वस्तू) किंवा ₹20 लाख (सेवा) पेक्षा जास्त असल्यास GST नोंदणी अनिवार्य आहे. ई-कॉमर्स विक्रेते आणि आंतरराज्य पुरवठादारांसाठीही ती बंधनकारक आहे. Byalance कागदपत्रांपासून GSTIN मिळवण्यापर्यंत सर्व प्रक्रिया सांभाळते.',
    },
    {
      question: 'उशिरा जीएसटी फायलिंग केल्यास किती दंड लागतो?',
      answer:
        'नियमित रिटर्नसाठी दररोज ₹50 (₹25 CGST + ₹25 SGST) आणि शून्य रिटर्नसाठी दररोज ₹20 दंड लागतो. थकीत करावर 18% वार्षिक व्याज लागू होते. Byalance सर्व रिटर्न्स मुदतीपूर्वी भरते.',
    },
    {
      question: 'GSTR-2B म्हणजे काय आणि ते का महत्त्वाचे आहे?',
      answer:
        'GSTR-2B हे पुरवठादारांच्या GSTR-1 फायलिंगवर आधारित GSTN पोर्टलवरील स्वयंचलित इनपुट टॅक्स क्रेडिट (ITC) विवरण आहे. त्यात न दिसणारा ITC क्लेम केल्यास ऑडिटमध्ये दंड लागू शकतो. Byalance दरमहा तुमच्या नोंदींची GSTR-2B शी जुळणी करते.',
    },
    {
      question: 'GSTR-1, GSTR-3B आणि GSTR-9 मध्ये काय फरक आहे?',
      answer:
        'GSTR-1 विक्रीचा तपशील देते, GSTR-3B मासिक कर देयता व ITC दर्शवते आणि GSTR-9 संपूर्ण आर्थिक वर्षाचे वार्षिक रिटर्न आहे. Byalance तिन्ही रिटर्न्स अचूकपणे फाईल करते.',
    },
    {
      question: 'मी माझ्या सर्व खरेदीवर इनपुट टॅक्स क्रेडिट (ITC) क्लेम करू शकतो का?',
      answer:
        'नाही. फक्त पुरवठादाराने GSTR-1 फाईल केलेल्या आणि GSTR-2B मध्ये दिसणाऱ्या व्यावसायिक खरेदीवरच ITC मिळतो. कलम 17(5) अंतर्गत वैयक्तिक खर्च आणि अन्नपाण्यावर ITC अवरोधित आहे. Byalance दरमहा तुमच्या खरेदी नोंदी तपासते.',
    },
    {
      question: 'ई-इनव्हॉइसिंग म्हणजे काय आणि माझ्या व्यवसायाला त्याची गरज आहे का?',
      answer:
        '₹5 कोटींपेक्षा जास्त उलाढाल असलेल्या व्यवसायांसाठी ई-इनव्हॉइसिंग अनिवार्य आहे. त्यात IRP पोर्टलद्वारे IRN आणि QR कोड तयार होतो. Byalance तुमच्या अकाउंटिंग सॉफ्टवेअरसह ई-इनव्हॉइसिंग सेटअप करते.',
    },
    {
      question: 'कंपोझिशन स्कीममधून रेग्युलर जीएसटीमध्ये कसे बदलावे?',
      answer:
        'यासाठी GSTN पोर्टलवर फॉर्म GST CMP-04 दाखल करून पुढील महिन्यापासून GSTR-1 आणि GSTR-3B भरणे आवश्यक असते. Byalance अर्जापासून इनव्हॉइस बदलापर्यंत संपूर्ण प्रक्रिया सांभाळते.',
    },
    {
      question: 'बेंगळुरू आणि संपूर्ण भारतात Byalance कोणत्या जीएसटी सेवा देते?',
      answer:
        'Byalance भारतभर GST नोंदणी, मासिक GSTR-1 व GSTR-3B, GSTR-9 वार्षिक रिटर्न, ITC जुळणी (2B vs books), ई-इनव्हॉइसिंग, ई-वे बिल व्यवस्थापन आणि GST नोटिसांचे निराकरण या सेवा देते.',
    },
  ],
  ta: [
    {
      question: 'இந்தியாவில் யார் ஜிஎஸ்டி (GST) பதிவு செய்ய வேண்டும்?',
      answer:
        'உங்கள் ஆண்டு விற்றுமுதல் ₹40 லட்சம் (பொருட்கள்) அல்லது ₹20 லட்சம் (சேவைகள்) தாண்டினால் GST பதிவு கட்டாயம். மின்-வணிக விற்பனையாளர்கள் மற்றும் மாநிலங்களுக்கு இடையேயான விநியோகஸ்தர்களுக்கும் இது கட்டாயமாகும். ஆவண சேகரிப்பு முதல் GSTIN பெறுவது வரை Byalance அனைத்தையும் கையாளுகிறது.',
    },
    {
      question: 'தாமதமான ஜிஎஸ்டி தாக்கலுக்கு என்ன அபராதம் விதிக்கப்படும்?',
      answer:
        'வழக்கமான ரிட்டர்ன்களுக்கு ஒரு நாளைக்கு ₹50 (₹25 CGST + ₹25 SGST) மற்றும் பூஜ்ஜிய ரிட்டர்ன்களுக்கு ₹20 அபராதம் விதிக்கப்படும். செலுத்தாத வரிக்கு ஆண்டுக்கு 18% வட்டி உண்டு. Byalance காலக்கெடுவிற்கு முன்பே தாக்கல் செய்கிறது.',
    },
    {
      question: 'GSTR-2B என்றால் என்ன, அது ஏன் முக்கியம்?',
      answer:
        'GSTR-2B என்பது உங்கள் சப்ளையர்களின் GSTR-1 தாக்கலின் அடிப்படையில் GSTN போர்ட்டலில் உருவாகும் உள்ளீட்டு வரி வரவு (ITC) அறிக்கையாகும். அதில் இல்லாத ITC-ஐ கோரினால் தணிக்கையில் அபராதம் ஏற்படலாம். Byalance மாதந்தோறும் GSTR-2B உடன் உங்கள் கொள்முதல்களைப் பொருத்திப் பார்க்கிறது.',
    },
    {
      question: 'GSTR-1, GSTR-3B மற்றும் GSTR-9 ஆகியவற்றிற்கு இடையே என்ன வேறுபாடு?',
      answer:
        'GSTR-1 விற்பனை விவரங்களையும், GSTR-3B மாதாந்திர வரிப் பொறுப்பு மற்றும் ITC கட்டணத்தையும், GSTR-9 முழு நிதியாண்டின் வருடாந்திர கணக்கையும் காட்டுகிறது. Byalance மூன்றையும் துல்லியமாகத் தாக்கல் செய்கிறது.',
    },
    {
      question: 'எனது அனைத்து கொள்முதல்களுக்கும் உள்ளீட்டு வரி வரவு (ITC) பெற முடியுமா?',
      answer:
        'இல்லை. சப்ளையர் GSTR-1 தாக்கல் செய்து உங்கள் GSTR-2B-ல் பிரதிபலிக்கும் வணிகக் கொள்முதல்களுக்கு மட்டுமே ITC பெற முடியும். பிரிவு 17(5) கீழ் தனிப்பட்ட செலவுகள் மற்றும் உணவு வகைகளுக்கு ITC தடை செய்யப்பட்டுள்ளது. Byalance மாதந்தோறும் சரிபார்க்கிறது.',
    },
    {
      question: 'இ-இன்வாய்சிங் என்றால் என்ன, எனது வணிகத்திற்கு அது தேவையா?',
      answer:
        '₹5 கோடிக்கு மேல் விற்றுமுதல் கொண்ட வணிகங்களுக்கு இ-இன்வாய்சிங் கட்டாயம். IRP போர்டல் மூலம் IRN மற்றும் QR குறியீடு பெற வேண்டும். Byalance உங்கள் கணக்கியல் மென்பொருளுடன் இ-இன்வாய்சிங்கை ஒருங்கிணைக்கிறது.',
    },
    {
      question: 'கலவைத் திட்டத்திலிருந்து வழக்கமான ஜிஎஸ்டிக்கு எப்படி மாறுவது?',
      answer:
        'GSTN போர்ட்டலில் GST CMP-04 படிவத்தைத் தாக்கல் செய்து அடுத்த மாதம் முதல் GSTR-1 மற்றும் GSTR-3B தாக்கல் செய்யத் தொடங்க வேண்டும். விண்ணப்பம் முதல் இன்வாய்ஸ் மாற்றம் வரை Byalance முழுமையாக உதவுகிறது.',
    },
    {
      question: 'பெங்களூரு மற்றும் இந்தியா முழுவதும் Byalance என்ன ஜிஎஸ்டி சேவைகளை வழங்குகிறது?',
      answer:
        'GST பதிவு, மாதாந்திர GSTR-1 மற்றும் GSTR-3B தாக்கல், GSTR-9 ஆண்டு ரிட்டர்ன், ITC சமரசம் (2B vs books), இ-இன்வாய்சிங், இ-வே பில் நிர்வாகம் மற்றும் GST அறிவிப்பு தீர்வுகளை Byalance வழங்குகிறது.',
    },
  ],
};

export const itrFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: itrFAQs,
  hi: [
    {
      question: 'भारत में आयकर रिटर्न (ITR) दाखिल करना किसके लिए आवश्यक है?',
      answer:
        'यदि आपकी आय मूल छूट सीमा (नई व्यवस्था में ₹3 लाख / पुरानी व्यवस्था में ₹2.5 लाख) से अधिक है, विदेशी संपत्ति है, TDS रिफंड चाहिए या नुकसान आगे ले जाना है, तो ITR अनिवार्य है। कंपनियों और LLP के लिए लाभ की परवाह किए बिना यह अनिवार्य है।',
    },
    {
      question: 'भारत में ITR दाखिल करने की अंतिम तिथि क्या है?',
      answer:
        'वेतनभोगी व्यक्तियों और बिना ऑडिट वाले व्यवसायों के लिए अंतिम तिथि 31 जुलाई है। टैक्स ऑडिट वाले व्यवसायों के लिए यह 31 अक्टूबर है। विलंबित रिटर्न 31 दिसंबर तक भरा जा सकता है। Byalance सभी समय-सीमाओं को ट्रैक करता है।',
    },
    {
      question: 'समय पर ITR न भरने पर क्या जुर्माना है?',
      answer:
        'देरी से रिटर्न भरने पर ₹5,000 (₹5 लाख से कम आय होने पर ₹1,000) का विलंब शुल्क लगता है। साथ ही आप व्यावसायिक नुकसान आगे नहीं बढ़ा सकते और धारा 234A के तहत 1% मासिक ब्याज लगता है।',
    },
    {
      question: 'मुझे कौन सा ITR फॉर्म भरना चाहिए?',
      answer:
        'ITR-1 ₹50 लाख तक की वेतन आय के लिए; ITR-2 पूंजीगत लाभ या विदेशी आय के लिए; ITR-3 व्यावसायिक आय के लिए; ITR-4 अनुमानित कराधान के लिए; ITR-5 फर्म/LLP के लिए; ITR-6 कंपनियों के लिए; ITR-7 ट्रस्टों के लिए। Byalance आपकी आय प्रोफाइल के अनुसार सही फॉर्म चुनता है।',
    },
    {
      question: 'Form 26AS, AIS और TIS क्या हैं और फाइलिंग से पहले मिलान क्यों ज़रूरी है?',
      answer:
        'Form 26AS कटे हुए TDS और जमा कर को दिखाता है, जबकि AIS व TIS ब्याज, लाभांश, शेयर और अन्य लेनदेन ट्रैक करते हैं। आयकर विभाग आपके ITR का इनसे मिलान करता है। किसी भी अंतर से नोटिस आ सकता है, इसलिए Byalance तीनों की जांच करता है।',
    },
    {
      question: 'आयकर कम करने के लिए मैं कौन सी कटौतियां क्लेम कर सकता हूं?',
      answer:
        'पुरानी कर व्यवस्था में धारा 80C (₹1.5 लाख तक), धारा 80D (स्वास्थ्य बीमा), धारा 24(b) (होम लोन ब्याज), HRA छूट और धारा 80G के तहत कटौती मिलती है। Byalance हर साल आपके लिए पुरानी और नई कर व्यवस्था की तुलना कर सर्वोत्तम विकल्प सुझाता है।',
    },
    {
      question: 'मुझे आयकर नोटिस मिला है। Byalance कैसे मदद कर सकता है?',
      answer:
        'आयकर नोटिस को अनदेखा न करें। धारा 143(1), 139(9) या 143(2) के नोटिस के लिए Byalance कारण की जांच कर सहायक दस्तावेजों के साथ समय सीमा के भीतर पोर्टल पर उत्तर दाखिल करता है।',
    },
    {
      question: 'क्या फ्रीलांसर और स्व-नियोजित पेशेवर Byalance के साथ ITR भर सकते हैं?',
      answer:
        'हां। Byalance फ्रीलांसरों, सलाहकारों, डॉक्टरों, वकीलों और आर्किटेक्ट्स के ITR में विशेषज्ञ है। हम वैध व्यावसायिक खर्च घटाकर शुद्ध आय की गणना करते हैं, Form 26AS से TDS जांचते हैं और ITR-3 या ITR-4 समय पर भरते हैं।',
    },
  ],
  kn: [
    {
      question: 'ಭಾರತದಲ್ಲಿ ಯಾರು ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ (ITR) ಸಲ್ಲಿಸಬೇಕು?',
      answer:
        'ನಿಮ್ಮ ಆದಾಯವು ಮೂಲ ವಿನಾಯಿತಿ ಮಿತಿಯನ್ನು (ಹೊಸ ಪದ್ಧತಿಯಲ್ಲಿ ₹3 ಲಕ್ಷ / ಹಳೆಯದರಲ್ಲಿ ₹2.5 ಲಕ್ಷ) ಮೀರಿದರೆ, ವಿದೇಶಿ ಆಸ್ತಿ ಹೊಂದಿದ್ದರೆ, TDS ಮರುಪಾವತಿ ಬೇಕಿದ್ದರೆ ITR ಕಡ್ಡಾಯವಾಗಿದೆ. ಕಂಪನಿಗಳು ಮತ್ತು LLPಗಳಿಗೆ ಲಾಭದ ಹೊರತಾಗಿಯೂ ಕಡ್ಡಾಯ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ITR ಸಲ್ಲಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ ಯಾವುದು?',
      answer:
        'ವೇತನದಾರರು ಮತ್ತು ಆಡಿಟ್ ಅಗತ್ಯವಿಲ್ಲದ ವ್ಯವಹಾರಗಳಿಗೆ ಕೊನೆಯ ದಿನಾಂಕ ಜುಲೈ 31. ತೆರಿಗೆ ಆಡಿಟ್ ಅಗತ್ಯವಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ ಅಕ್ಟೋಬರ್ 31. ವಿಳಂಬಿತ ರಿಟರ್ನ್ ಅನ್ನು ಡಿಸೆಂಬರ್ 31 ರವರೆಗೆ ಸಲ್ಲಿಸಬಹುದು.',
    },
    {
      question: 'ಸಮಯಕ್ಕೆ ITR ಸಲ್ಲಿಸದಿದ್ದರೆ ದಂಡ ಏನು?',
      answer:
        'ಕೊನೆಯ ದಿನಾಂಕದ ನಂತರ ₹5,000 ದಂಡ (ಆದಾಯ ₹5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ₹1,000) ಅನ್ವಯಿಸುತ್ತದೆ. ವ್ಯಾಪಾರ ನಷ್ಟಗಳನ್ನು ಮುಂದುವರಿಸಲು ಆಗುವುದಿಲ್ಲ ಮತ್ತು ಸೆಕ್ಷನ್ 234A ಅಡಿಯಲ್ಲಿ ತಿಂಗಳಿಗೆ 1% ಬಡ್ಡಿ ವಿಧಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'ನಾನು ಯಾವ ITR ಫಾರ್ಮ್ ಸಲ್ಲಿಸಬೇಕು?',
      answer:
        'ITR-1 ವೇತನದಾರರಿಗೆ; ITR-2 ಬಂಡವಾಳ ಲಾಭ ಹೊಂದಿರುವವರಿಗೆ; ITR-3 ವ್ಯಾಪಾರ ಆದಾಯಕ್ಕೆ; ITR-4 ಪ್ರಿಸಂಪ್ಟಿವ್ ತೆರಿಗೆಗೆ; ITR-5 ಫರ್ಮ್/LLPಗಳಿಗೆ; ITR-6 ಕಂಪನಿಗಳಿಗೆ; ITR-7 ಟ್ರಸ್ಟ್‌ಗಳಿಗೆ. Byalance ನಿಮಗಾಗಿ ಸರಿಯಾದ ಫಾರ್ಮ್ ಆಯ್ಕೆ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'Form 26AS, AIS ಮತ್ತು TIS ಎಂದರೇನು ಮತ್ತು ಅವುಗಳನ್ನು ಏಕೆ ಹೊಂದಿಸಬೇಕು?',
      answer:
        'Form 26AS TDS ಮತ್ತು ಪಾವತಿಸಿದ ತೆರಿಗೆಯನ್ನು ತೋರಿಸಿದರೆ, AIS ಮತ್ತು TIS ಬಡ್ಡಿ, ಡಿವಿಡೆಂಡ್ ಹಾಗೂ ಷೇರು ವಹಿವಾಟುಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತವೆ. ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ನೋಟಿಸ್ ಬರಬಹುದು; ಆದ್ದರಿಂದ Byalance ಫೈಲಿಂಗ್ ಮೊದಲು ಮೂರನ್ನೂ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಆದಾಯ ತೆರಿಗೆ ಕಡಿಮೆ ಮಾಡಲು ನಾನು ಯಾವ ಕಡಿತಗಳನ್ನು ಪಡೆಯಬಹುದು?',
      answer:
        'ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿಯಲ್ಲಿ ಸೆಕ್ಷನ್ 80C (₹1.5 ಲಕ್ಷದವರೆಗೆ), 80D ಆರೋಗ್ಯ ವಿಮೆ, 24(b) ಗೃಹ ಸಾಲದ ಬಡ್ಡಿ, HRA ಮತ್ತು 80G ದೇಣಿಗೆ ಕಡಿತಗಳು ಲಭ್ಯವಿವೆ. ಪ್ರತಿ ವರ್ಷ ಹಳೆಯ vs ಹೊಸ ಪದ್ಧತಿಯಲ್ಲಿ ಉತ್ತಮವಾದುದನ್ನು Byalance ಸೂಚಿಸುತ್ತದೆ.',
    },
    {
      question: 'ನನಗೆ ಆದಾಯ ತೆರಿಗೆ ನೋಟಿಸ್ ಬಂದಿದೆ. Byalance ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
      answer:
        'ತೆರಿಗೆ ನೋಟಿಸ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ. ಸೆಕ್ಷನ್ 143(1), 139(9) ಅಥವಾ 143(2) ನೋಟಿಸ್‌ಗಳನ್ನು Byalance ಪರಿಶೀಲಿಸಿ, ದಾಖಲೆಗಳೊಂದಿಗೆ ನಿಗದಿತ ಸಮಯದೊಳಗೆ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪ್ರತಿಕ್ರಿಯೆ ಸಲ್ಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳು Byalance ಮೂಲಕ ITR ಸಲ್ಲಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು, ಸಲಹೆಗಾರರು, ವೈದ್ಯರು, ವಕೀಲರು ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪಿಗಳಿಗಾಗಿ Byalance ITR ಸಲ್ಲಿಸುತ್ತದೆ. ವ್ಯಾಪಾರ ವೆಚ್ಚಗಳನ್ನು ಕಳೆದು ನಿವ್ವಳ ಆದಾಯ ಲೆಕ್ಕಹಾಕಿ ITR-3 ಅಥವಾ ITR-4 ಅನ್ನು ಸಕಾಲದಲ್ಲಿ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'భారతదేశంలో ఎవరు ఆదాయపు పన్ను రిటర్న్ (ITR) దాఖలు చేయాలి?',
      answer:
        'మీ ఆదాయం ప్రాథమిక మినహాయింపు పరిమితిని (కొత్త విధానంలో ₹3 లక్షలు / పాత విధానంలో ₹2.5 లక్షలు) దాటినా, విదేశీ ఆస్తులు ఉన్నా, TDS రీఫండ్ కావాలన్నా ITR తప్పనిసరి. కంపెనీలు మరియు LLPలకు లాభంతో సంబంధం లేకుండా తప్పనిసరి.',
    },
    {
      question: 'భారతదేశంలో ITR దాఖలు చేయడానికి చివరి తేదీ ఏది?',
      answer:
        'ఉద్యోగులు మరియు ఆడిట్ అవసరం లేని వ్యాపారాలకు గడువు జూలై 31. టాక్స్ ఆడిట్ ఉన్న వ్యాపారాలకు అక్టోబర్ 31. ఆలస్యపు రిటర్న్ డిసెంబర్ 31 వరకు వేయవచ్చు.',
    },
    {
      question: 'సమయానికి ITR వేయకపోతే జరిమానా ఎంత?',
      answer:
        'గడువు దాటితే ₹5,000 ఆలస్య రుసుము (ఆదాయం ₹5 లక్షల లోపు ఉంటే ₹1,000) పడుతుంది. అలాగే వ్యాపార నష్టాలను క్యారీ ఫార్వర్డ్ చేయలేరు మరియు సెక్షన్ 234A కింద నెలకు 1% వడ్డీ పడుతుంది.',
    },
    {
      question: 'నేను ఏ ITR ఫారమ్ దాఖలు చేయాలి?',
      answer:
        'ITR-1 ఉద్యోగులకు; ITR-2 క్యాపిటల్ గెయిన్స్ ఉన్నవారికి; ITR-3 వ్యాపార ఆదాయానికి; ITR-4 ప్రిజంప్టివ్ టాక్స్ కోసం; ITR-5 ఫర్మ్‌లు/LLPలకు; ITR-6 కంపెనీలకు; ITR-7 ట్రస్టులకు. మీ ఆదాయాన్ని బట్టి Byalance సరైన ఫారమ్ ఎంచుకుంటుంది.',
    },
    {
      question: 'Form 26AS, AIS మరియు TIS అంటే ఏమిటి? ఫైలింగ్ ముందు ఎందుకు సరిచూడాలి?',
      answer:
        'Form 26AS మీ TDS మరియు పన్ను చెల్లింపులను, AIS మరియు TIS వడ్డీ, డివిడెండ్లు మరియు స్టాక్ ట్రేడ్‌లను చూపుతాయి. తేడా ఉంటే నోటీసు రావచ్చు కనుక Byalance ఫైలింగ్‌కు ముందే మూడింటినీ క్రాస్-చెక్ చేస్తుంది.',
    },
    {
      question: 'పన్ను తగ్గించుకోవడానికి నేను ఏ తగ్గింపులు క్లెయిమ్ చేయవచ్చు?',
      answer:
        'పాత పన్ను విధానంలో సెక్షన్ 80C (₹1.5 లక్షల వరకు), 80D ఆరోగ్య బీమా, 24(b) గృహ రుణ వడ్డీ, HRA మరియు 80G విరాళాలు క్లెయిమ్ చేయవచ్చు. మీకు ఏ విధానం (పాత vs కొత్త) లాభదాయకమో Byalance సూచిస్తుంది.',
    },
    {
      question: 'నాకు ఆదాయపు పన్ను నోటీసు వచ్చింది. Byalance ఎలా సహాయపడుతుంది?',
      answer:
        'నోటీసును నిర్లక్ష్యం చేయవద్దు. సెక్షన్ 143(1), 139(9) లేదా 143(2) నోటీసులను Byalance పరిశీలించి, సరైన ఆధారాలతో గడువులోగా పోర్టల్‌లో సమాధానం దాఖలు చేస్తుంది.',
    },
    {
      question: 'ఫ్రీలాన్సర్లు మరియు స్వయం ఉపాధి నిపుణులు Byalance తో ITR ఫైల్ చేయవచ్చా?',
      answer:
        'అవును. ఫ్రీలాన్సర్లు, కన్సల్టెంట్లు, డాక్టర్లు, లాయర్లు మరియు ఆర్కిటెక్ట్‌ల కోసం Byalance నిపుణుల సేవలు అందిస్తుంది. వ్యాపార ఖర్చులను తగ్గించి Form 26AS సరిచూసి ITR-3 లేదా ITR-4 దాఖలు చేస్తాము.',
    },
  ],
  mr: [
    {
      question: 'भारतात आयकर रिटर्न (ITR) भरणे कोणासाठी आवश्यक आहे?',
      answer:
        'तुमचे उत्पन्न मूळ सूट मर्यादेपेक्षा (नवीन कर प्रणालीत ₹3 लाख / जुन्या प्रणालीत ₹2.5 लाख) जास्त असल्यास, परदेशी मालमत्ता असल्यास किंवा TDS रिफंड हवा असल्यास ITR अनिवार्य आहे. कंपन्या आणि LLP साठी नफा असो वा नसो ITR भरणे आवश्यक आहे.',
    },
    {
      question: 'भारतात ITR भरण्याची अंतिम तारीख कोणती आहे?',
      answer:
        'पगारदार व्यक्ती आणि ऑडिट नसलेल्या व्यवसायांसाठी अंतिम तारीख 31 जुलै असते. कर ऑडिट असलेल्या व्यवसायांसाठी 31 ऑक्टोबर आणि विलंबाने भरण्यासाठी 31 डिसेंबर मुदत असते.',
    },
    {
      question: 'वेळेवर ITR न भरल्यास किती दंड लागतो?',
      answer:
        'मुदतीनंतर रिटर्न भरल्यास ₹5,000 दंड (उत्पन्न ₹5 लाखांखाली असल्यास ₹1,000) लागतो. तसेच व्यवसाय तोटा पुढे नेता येत नाही आणि कलम 234A अंतर्गत दरमहा 1% व्याज लागते.',
    },
    {
      question: 'मी कोणता ITR फॉर्म भरावा?',
      answer:
        'ITR-1 पगारदार व्यक्तींसाठी; ITR-2 भांडवली नफ्यासाठी; ITR-3 व्यवसाय उत्पन्नासाठी; ITR-4 अनुमानित करासाठी; ITR-5 फर्म/LLP साठी; ITR-6 कंपन्यांसाठी; ITR-7 ट्रस्टसाठी. Byalance तुमच्या प्रोफाइलनुसार अचूक फॉर्म निवडते.',
    },
    {
      question: 'Form 26AS, AIS आणि TIS म्हणजे काय आणि फायलिंगपूर्वी जुळणी का करावी?',
      answer:
        'Form 26AS कापलेला TDS आणि भरलेला कर दर्शवतो, तर AIS व TIS व्याज, लाभांश आणि शेअर व्यवहारांची नोंद ठेवतात. तफावत असल्यास नोटीस येऊ शकते म्हणून Byalance फायलिंगपूर्वी तिन्ही तपासते.',
    },
    {
      question: 'आयकर कमी करण्यासाठी मी कोणत्या वजावटी (Deductions) घेऊ शकतो?',
      answer:
        'जुन्या कर प्रणालीत कलम 80C (₹1.5 लाखांपर्यंत), 80D आरोग्य विमा, 24(b) गृहकर्ज व्याज, HRA आणि 80G देणग्यांवर सूट मिळते. तुमच्यासाठी जुनी की नवीन प्रणाली फायदेशीर हे Byalance सुचवते.',
    },
    {
      question: 'मला आयकर नोटीस आली आहे. Byalance कशी मदत करू शकते?',
      answer:
        'आयकर नोटिशीकडे दुर्लक्ष करू नका. कलम 143(1), 139(9) किंवा 143(2) नोटिसांचे कारण तपासून Byalance पुराव्यांसह पोर्टलवर मुदतीत उत्तर सादर करते.',
    },
    {
      question: 'फ्रीलान्सर्स आणि स्वयंरोजगार व्यावसायिक Byalance सोबत ITR भरू शकतात का?',
      answer:
        'होय. फ्रीलान्सर्स, सल्लागार, डॉक्टर, वकील आणि आर्किटेक्ट्ससाठी Byalance विशेष ITR सेवा देते. कायदेशीर व्यवसाय खर्च वजा करून Form 26AS तपासल्यानंतर ITR-3 किंवा ITR-4 वेळेवर भरला जातो.',
    },
  ],
  ta: [
    {
      question: 'இந்தியாவில் யார் வருமான வரி அறிக்கை (ITR) தாக்கல் செய்ய வேண்டும்?',
      answer:
        'உங்கள் வருமானம் அடிப்படை விலக்கு வரம்பை (புதிய முறையில் ₹3 லட்சம் / பழைய முறையில் ₹2.5 லட்சம்) தாண்டினாலோ, வெளிநாட்டுச் சொத்துகள் இருந்தாலோ, TDS திரும்பப் பெற விரும்பினாலோ ITR கட்டாயம். நிறுவனங்கள் மற்றும் LLP-களுக்கு லாபம் இல்லாவிட்டாலும் கட்டாயமாகும்.',
    },
    {
      question: 'இந்தியாவில் ITR தாக்கல் செய்ய கடைசி தேதி எது?',
      answer:
        'சம்பளம் பெறுவோர் மற்றும் தணிக்கை தேவையில்லாத வணிகங்களுக்கு ஜூலை 31 கடைசி தேதியாகும். வரி தணிக்கை உள்ள வணிகங்களுக்கு அக்டோபர் 31. தாமத ரிட்டர்ன் டிசம்பர் 31 வரை தாக்கல் செய்யலாம்.',
    },
    {
      question: 'சரியான நேரத்தில் ITR தாக்கல் செய்யாவிட்டால் என்ன அபராதம்?',
      answer:
        'காலக்கெடுவுக்குப் பிறகு ₹5,000 அபராதம் (வருமானம் ₹5 லட்சத்திற்கு கீழ் இருந்தால் ₹1,000) விதிக்கப்படும். வணிக நஷ்டத்தை முன்னெடுத்துச் செல்ல முடியாது மற்றும் பிரிவு 234A கீழ் மாதம் 1% வட்டி விதிக்கப்படும்.',
    },
    {
      question: 'நான் எந்த ITR படிவத்தைத் தாக்கல் செய்ய வேண்டும்?',
      answer:
        'ITR-1 சம்பளம் பெறுவோருக்கு; ITR-2 மூலதன ஆதாயம் கொண்டவர்களுக்கு; ITR-3 வணிக வருமானத்திற்கு; ITR-4 அனுமான வரிக்கு; ITR-5 கூட்டாண்மை/LLP-களுக்கு; ITR-6 நிறுவனங்களுக்கு; ITR-7 அறக்கட்டளைகளுக்கு. Byalance சரியான படிவத்தைத் தேர்ந்தெடுக்கிறது.',
    },
    {
      question: 'Form 26AS, AIS மற்றும் TIS என்றால் என்ன, ஏன் சரிபார்க்க வேண்டும்?',
      answer:
        'Form 26AS கழிக்கப்பட்ட TDS மற்றும் செலுத்திய வரியையும், AIS & TIS வட்டி, பங்கு வர்த்தகம் போன்றவற்றையும் காட்டுகின்றன. முரண்பாடு இருந்தால் வரி நோட்டீஸ் வரலாம் என்பதால் Byalance மூன்றையும் சரிபார்க்கிறது.',
    },
    {
      question: 'வருமான வரியைக் குறைக்க என்ன விலக்குகள் கோரலாம்?',
      answer:
        'பழைய வரி முறையில் பிரிவு 80C (₹1.5 லட்சம் வரை), 80D மருத்துவக் காப்பீடு, 24(b) வீட்டுக் கடன் வட்டி, HRA மற்றும் 80G நன்கொடைகள் கிடைக்கும். பழைய மற்றும் புதிய முறைகளில் உங்களுக்குச் சிறந்தது எது என்பதை Byalance வழிகாட்டுகிறது.',
    },
    {
      question: 'எனக்கு வருமான வரி நோட்டீஸ் வந்துள்ளது. Byalance எவ்வாறு உதவும்?',
      answer:
        'நோட்டீஸை அலட்சியப்படுத்தாதீர்கள். பிரிவு 143(1), 139(9) அல்லது 143(2) நோட்டீஸ்களை Byalance ஆய்வு செய்து, ஆதாரங்களுடன் காலக்கெடுவுக்குள் போர்ட்டலில் பதில் தாக்கல் செய்கிறது.',
    },
    {
      question: 'ஃப்ரீலான்ஸர்கள் மற்றும் சுயதொழில் வல்லுநர்கள் Byalance மூலம் ITR தாக்கல் செய்யலாமா?',
      answer:
        'ஆம். ஃப்ரீலான்ஸர்கள், ஆலோசகர்கள், மருத்துவர்கள், வழக்கறிஞர்கள் ஆகியோருக்கு Byalance சிறப்பு ITR சேவை வழங்குகிறது. நியாயமான செலவுகளைக் கழித்து Form 26AS சரிபார்த்து ITR-3 அல்லது ITR-4 தாக்கல் செய்கிறோம்.',
    },
  ],
};

export const tdsFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: tdsFAQs,
  hi: [
    {
      question: 'TDS क्या है और किसे काटना आवश्यक है?',
      answer:
        'TDS (स्रोत पर कर कटौती) में वेतन, किराया, ठेकेदार शुल्क, पेशेवर शुल्क और ब्याज जैसे भुगतानों से पहले निर्धारित दर पर कर काटा जाता है। ऑडिट किए गए व्यवसाय या ₹2.4 लाख/वर्ष से अधिक किराया देने वालों को TDS काटना अनिवार्य है।',
    },
    {
      question: 'TDS न काटने या जमा न करने पर क्या जुर्माना है?',
      answer:
        'TDS न काटने पर 1% प्रति माह ब्याज लगता है, और काटने के बाद सरकार के पास जमा न करने पर 1.5% प्रति माह ब्याज लगता है। इसके अलावा धारा 40(a)(ia) के तहत वह खर्च अमान्य हो सकता है।',
    },
    {
      question: 'सरकार के पास TDS जमा करने की अंतिम तिथि कब होती है?',
      answer:
        'मार्च को छोड़कर किसी भी महीने का TDS अगले महीने की 7 तारीख तक जमा करना होता है (मार्च के लिए 30 अप्रैल)। तिमाही TDS रिटर्न (24Q/26Q) 31 जुलाई, 31 अक्टूबर, 31 जनवरी और 31 मई को देय होते हैं।',
    },
    {
      question: 'Form 16 और Form 16A क्या हैं?',
      answer:
        'Form 16 वेतन पर काटे गए TDS के लिए नियोक्ता द्वारा दिया जाने वाला प्रमाणपत्र है। Form 16A ठेकेदार शुल्क, किराया और पेशेवर शुल्क जैसे गैर-वेतन भुगतानों के लिए दिया जाता है। Byalance दोनों समय पर जारी करता है।',
    },
    {
      question: 'TAN क्या है और इसके लिए आवेदन कैसे करें?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) 10 अंकों का अल्फ़ान्यूमेरिक नंबर है जो हर TDS काटने वाली संस्था के लिए अनिवार्य है। इसके बिना रिटर्न या चालान जमा नहीं हो सकता। Byalance फॉर्म 49B द्वारा 7-10 कार्यदिवसों में TAN प्राप्त करता है।',
    },
    {
      question: 'मेरा पिछले वर्ष का TDS डिफ़ॉल्ट बकाया है। क्या Byalance इसे ठीक कर सकता है?',
      answer:
        'हां। Byalance बकाया ब्याज, धारा 234E लेट फीस और TRACES डिमांड नोटिस सहित पुराने TDS डिफ़ॉल्ट सुलझाने में विशेषज्ञ है। हम करेक्शन स्टेटमेंट फाइल कर इसे ठीक करते हैं।',
    },
    {
      question: 'धारा 194N नकद निकासी TDS क्या है?',
      answer:
        'धारा 194N के तहत बैंक एक वित्तीय वर्ष में ₹1 करोड़ से अधिक नकद निकासी पर 2% TDS काटते हैं (या लगातार 3 वर्ष ITR न भरने पर ₹20 लाख से ऊपर 2%)। Byalance आपके ITR इतिहास को अद्यतन रखकर अतिरिक्त कटौती से बचाता है।',
    },
    {
      question: 'क्या Byalance धारा 197 के तहत कम TDS कटौती प्रमाणपत्र दिलाने में मदद कर सकता है?',
      answer:
        'हां। यदि आपकी कुल कर देनदारी डिफ़ॉल्ट TDS दर से कम है, तो Byalance धारा 197 के तहत कम या शून्य TDS प्रमाणपत्र प्राप्त करने के लिए इनकम टैक्स पोर्टल पर फॉर्म 13 तैयार कर फाइल करता है।',
    },
  ],
  kn: [
    {
      question: 'TDS ಎಂದರೇನು ಮತ್ತು ಯಾರು ಅದನ್ನು ಕಡಿತಗೊಳಿಸಬೇಕು?',
      answer:
        'TDS (ಮೂಲದಲ್ಲೇ ತೆರಿಗೆ ಕಡಿತ) ಎಂದರೆ ಸಂಬಳ, ಬಾಡಿಗೆ, ಗುತ್ತಿಗೆದಾರರ ಶುಲ್ಕ ಮತ್ತು ವೃತ್ತಿಪರ ಶುಲ್ಕವನ್ನು ಪಾವತಿಸುವ ಮೊದಲು ನಿರ್ದಿಷ್ಟ ದರದಲ್ಲಿ ತೆರಿಗೆ ಕಡಿತಗೊಳಿಸುವ ವಿಧಾನ. ಆಡಿಟ್ ಮಾಡಿದ ವ್ಯವಹಾರಗಳು ಅಥವಾ ವರ್ಷಕ್ಕೆ ₹2.4 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾಡಿಗೆ ಪಾವತಿಸುವವರು TDS ಕಡಿತಗೊಳಿಸಬೇಕು.',
    },
    {
      question: 'TDS ಕಡಿತಗೊಳಿಸದಿದ್ದರೆ ಅಥವಾ ಜಮಾ ಮಾಡದಿದ್ದರೆ ದಂಡ ಏನು?',
      answer:
        'TDS ಕಡಿತಗೊಳಿಸದಿದ್ದರೆ ತಿಂಗಳಿಗೆ 1% ಬಡ್ಡಿ ಮತ್ತು ಕಡಿತಗೊಳಿಸಿ ಜಮಾ ಮಾಡದಿದ್ದರೆ ತಿಂಗಳಿಗೆ 1.5% ಬಡ್ಡಿ ವಿಧಿಸಲಾಗುತ್ತದೆ. ಜೊತೆಗೆ ಸೆಕ್ಷನ್ 40(a)(ia) ಅಡಿಯಲ್ಲಿ ಆ ವೆಚ್ಚವನ್ನು ತೆರಿಗೆ ವಿನಾಯಿತಿಯಿಂದ ತಿರಸ್ಕರಿಸಬಹುದು.',
    },
    {
      question: 'ಸರ್ಕಾರಕ್ಕೆ TDS ಜಮಾ ಮಾಡಲು ಕೊನೆಯ ದಿನಾಂಕ ಯಾವಾಗ?',
      answer:
        'ಮಾರ್ಚ್ ಹೊರತುಪಡಿಸಿ ಉಳಿದ ತಿಂಗಳುಗಳ TDS ಅನ್ನು ಮುಂದಿನ ತಿಂಗಳ 7 ರೊಳಗೆ ಜಮಾ ಮಾಡಬೇಕು (ಮಾರ್ಚ್‌ಗೆ ಏಪ್ರಿಲ್ 30). ತ್ರೈಮಾಸಿಕ ರಿಟರ್ನ್‌ಗಳು (24Q/26Q) ಜುಲೈ 31, ಅಕ್ಟೋಬರ್ 31, ಜನವರಿ 31 ಮತ್ತು ಮೇ 31 ರೊಳಗೆ ಸಲ್ಲಿಸಬೇಕು.',
    },
    {
      question: 'Form 16 ಮತ್ತು Form 16A ಎಂದರೇನು?',
      answer:
        'Form 16 ಸಂಬಳದ ಮೇಲಿನ TDS ಪ್ರಮಾಣಪತ್ರವಾಗಿದೆ. Form 16A ಗುತ್ತಿಗೆ, ಬಾಡಿಗೆ ಮತ್ತು ವೃತ್ತಿಪರ ಶುಲ್ಕಗಳಂತಹ ಸಂಬಳೇತರ ಪಾವತಿಗಳ TDS ಪ್ರಮಾಣಪತ್ರವಾಗಿದೆ. Byalance ಎರಡನ್ನೂ ಸಕಾಲದಲ್ಲಿ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.',
    },
    {
      question: 'TAN ಎಂದರೇನು ಮತ್ತು ಅದಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) ಎಂಬುದು TDS ಕಡಿತಗೊಳಿಸುವ ಪ್ರತಿಯೊಂದು ಸಂಸ್ಥೆಗೆ ಕಡ್ಡಾಯವಾದ 10-ಅಂಕಿಯ ಸಂಖ್ಯೆಯಾಗಿದೆ. ಫಾರ್ಮ್ 49B ಮೂಲಕ Byalance 7-10 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ TAN ಪಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'ಹಿಂದಿನ ವರ್ಷದ TDS ಬಾಕಿ/ಡಿಫಾಲ್ಟ್ ಇದೆ. Byalance ಅದನ್ನು ಸರಿಪಡಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಬಾಕಿ ಬಡ್ಡಿ, ಸೆಕ್ಷನ್ 234E ವಿಳಂಬ ಶುಲ್ಕ ಮತ್ತು TRACES ನೋಟಿಸ್‌ಗಳನ್ನು ಪರಿಹರಿಸುವಲ್ಲಿ Byalance ಪರಿಣತಿ ಹೊಂದಿದೆ. ತಿದ್ದುಪಡಿ ಹೇಳಿಕೆಗಳನ್ನು ಸಲ್ಲಿಸಿ ನಾವು ಅದನ್ನು ಸರಿಪಡಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಸೆಕ್ಷನ್ 194N ನಗದು ಹಿಂಪಡೆಯುವ TDS ಎಂದರೇನು?',
      answer:
        'ಸೆಕ್ಷನ್ 194N ಅಡಿಯಲ್ಲಿ ಬ್ಯಾಂಕುಗಳು ಹಣಕಾಸು ವರ್ಷದಲ್ಲಿ ₹1 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚಿನ ನಗದು ಹಿಂಪಡೆಯುವಿಕೆಗೆ 2% TDS ಕಡಿತಗೊಳಿಸುತ್ತವೆ (3 ವರ್ಷ ITR ಸಲ್ಲಿಸದಿದ್ದರೆ ₹20 ಲಕ್ಷದ ಮೇಲೆ 2%). Byalance ನಿಮ್ಮ ITR ದಾಖಲೆಯನ್ನು ಸಕಾಲದಲ್ಲಿ ಇಡುತ್ತದೆ.',
    },
    {
      question: 'ಸೆಕ್ಷನ್ 197 ಅಡಿಯಲ್ಲಿ ಕಡಿಮೆ TDS ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು Byalance ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. ನಿಮ್ಮ ಒಟ್ಟು ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆ ಡೀಫಾಲ್ಟ್ TDS ದರಕ್ಕಿಂತ ಕಡಿಮೆಯಿದ್ದರೆ, Byalance ಆದಾಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫಾರ್ಮ್ 13 ಸಲ್ಲಿಸಿ ಕಡಿಮೆ ಅಥವಾ ಶೂನ್ಯ TDS ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'TDS అంటే ఏమిటి మరియు ఎవరు కట్ చేయాలి?',
      answer:
        'TDS (మూలం వద్ద పన్ను కోత) అంటే జీతం, అద్దె, కాంట్రాక్టర్ ఫీజు, ప్రొఫెషనల్ ఫీజు వంటి చెల్లింపుల ముందు పన్ను కట్ చేయడం. ఆడిట్ అయ్యే వ్యాపారాలు లేదా సంవత్సరానికి ₹2.4 లక్షలకు మించి అద్దె చెల్లించేవారు TDS కట్ చేయాలి.',
    },
    {
      question: 'TDS కట్ చేయకపోతే లేదా జమ చేయకపోతే జరిమానా ఎంత?',
      answer:
        'TDS కట్ చేయకపోతే నెలకు 1% వడ్డీ, కట్ చేసి ప్రభుత్వానికి జమ చేయకపోతే నెలకు 1.5% వడ్డీ పడుతుంది. సెక్షన్ 40(a)(ia) కింద ఆ ఖర్చును పన్ను మినహాయింపు నుండి తొలగించే ప్రమాదం కూడా ఉంది.',
    },
    {
      question: 'ప్రభుత్వానికి TDS ఎప్పుడు జమ చేయాలి?',
      answer:
        'మార్చి నెల మినహా ప్రతి నెల TDS ను మరుసటి నెల 7వ తేదీలోపు జమ చేయాలి (మార్చికి ఏప్రిల్ 30). త్రైమాసిక రిటర్నులు (24Q/26Q) జూలై 31, అక్టోబర్ 31, జనవరి 31, మే 31 లోపు దాఖలు చేయాలి.',
    },
    {
      question: 'Form 16 మరియు Form 16A అంటే ఏమిటి?',
      answer:
        'Form 16 అనేది ఉద్యోగి జీతంపై కట్ చేసిన TDS సర్టిఫికేట్. Form 16A అనేది కాంట్రాక్ట్, అద్దె మరియు ప్రొఫెషనల్ ఫీజుల వంటి జీతేతర చెల్లింపుల సర్టిఫికేట్. Byalance రెండింటినీ సకాలంలో అందిస్తుంది.',
    },
    {
      question: 'TAN అంటే ఏమిటి మరియు ఎలా దరఖాస్తు చేయాలి?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) అనేది TDS కట్ చేసే ప్రతి సంస్థకు అవసరమైన 10-అంకెల నంబర్. ఫారమ్ 49B ద్వారా Byalance 7-10 పని దినాలలో TAN ఇప్పిస్తుంది.',
    },
    {
      question: 'గత సంవత్సరం నుండి TDS డిఫాల్ట్ ఉంది. Byalance పరిష్కరించగలదా?',
      answer:
        'అవును. వడ్డీ, సెక్షన్ 234E లేట్ ఫీజు మరియు TRACES డిమాండ్ నోటీసులను పరిష్కరించడంలో Byalance నైపుణ్యం కలిగి ఉంది. కరెక్షన్ స్టేట్‌మెంట్లు వేసి సమస్యను పరిష్కరిస్తాము.',
    },
    {
      question: 'సెక్షన్ 194N నగదు ఉపసంహరణ TDS అంటే ఏమిటి?',
      answer:
        'సెక్షన్ 194N ప్రకారం ఒక ఆర్థిక సంవత్సరంలో ₹1 కోటికి మించి నగదు విత్‌డ్రా చేస్తే బ్యాంకులు 2% TDS కట్ చేస్తాయి (3 ఏళ్లు ITR వేయకపోతే ₹20 లక్షలపై 2%). Byalance మీ ITR రికార్డులను అప్‌డేట్‌గా ఉంచుతుంది.',
    },
    {
      question: 'సెక్షన్ 197 కింద తక్కువ TDS సర్టిఫికేట్ పొందడానికి Byalance సహాయపడుతుందా?',
      answer:
        'అవును. మీ ఆదాయపు పన్ను బాధ్యత సాధారణ TDS రేటు కంటే తక్కువగా ఉంటే, Byalance ఫారమ్ 13 ఫైల్ చేసి తక్కువ లేదా నిల్ TDS సర్టిఫికేట్ పొందడంలో సహాయపడుతుంది.',
    },
  ],
  mr: [
    {
      question: 'TDS म्हणजे काय आणि कोणी कापावा लागतो?',
      answer:
        'TDS (उगमस्थानी कर कपात) म्हणजे पगार, भाडे, कंत्राटदार शुल्क व व्यावसायिक शुल्क देताना आधी कर कापणे. ऑडिट असलेले व्यवसाय किंवा वार्षिक ₹2.4 लाखांहून अधिक भाडे देणाऱ्यांनी TDS कापणे आवश्यक आहे.',
    },
    {
      question: 'TDS न कापल्यास किंवा जमा न केल्यास काय दंड होतो?',
      answer:
        'TDS न कापल्यास दरमहा 1% व्याज आणि कापून जमा न केल्यास दरमहा 1.5% व्याज लागते. शिवाय कलम 40(a)(ia) अंतर्गत तो खर्च नामंजूर होऊ शकतो.',
    },
    {
      question: 'सरकारकडे TDS जमा करण्याची मुदत कधी असते?',
      answer:
        'मार्च वगळता इतर महिन्यांचा TDS पुढील महिन्याच्या 7 तारखेपर्यंत जमा करावा लागतो (मार्चसाठी 30 एप्रिल). त्रैमासिक रिटर्न्स (24Q/26Q) 31 जुलै, 31 ऑक्टोबर, 31 जानेवारी आणि 31 मे पर्यंत भरावे लागतात.',
    },
    {
      question: 'Form 16 आणि Form 16A म्हणजे काय?',
      answer:
        'Form 16 हे पगारावरील TDS प्रमाणपत्र असते. Form 16A हे कंत्राटदार, भाडे आणि व्यावसायिक शुल्कासारख्या बिगर-पगार देयकांचे प्रमाणपत्र असते. Byalance दोन्ही वेळेवर तयार करते.',
    },
    {
      question: 'TAN म्हणजे काय आणि अर्ज कसा करावा?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) हा TDS कापणाऱ्या प्रत्येक संस्थेसाठी अनिवार्य असलेला 10-अंकी क्रमांक आहे. फॉर्म 49B द्वारे Byalance 7-10 कामकाजाच्या दिवसांत TAN मिळवून देते.',
    },
    {
      question: 'माझ्याकडे मागील वर्षाचा TDS डिफॉल्ट आहे. Byalance तो दुरुस्त करू शकते का?',
      answer:
        'होय. थकीत व्याज, कलम 234E विलंब शुल्क आणि TRACES नोटिसा सोडवण्यात Byalance तज्ज्ञ आहे. आम्ही दुरुस्ती विवरणे भरून ते सोडवतो.',
    },
    {
      question: 'कलम 194N रोख रक्कम काढण्यावरील TDS म्हणजे काय?',
      answer:
        'कलम 194N अंतर्गत बँका आर्थिक वर्षात ₹1 कोटींहून अधिक रोख काढल्यास 2% TDS कापतात (3 वर्षे ITR न भरल्यास ₹20 लाखांवर 2%). Byalance तुमचा ITR इतिहास अद्ययावत ठेवते.',
    },
    {
      question: 'कलम 197 अंतर्गत कमी TDS प्रमाणपत्र मिळवण्यास Byalance मदत करू शकते का?',
      answer:
        'होय. तुमचे एकूण कर दायित्व डीफॉल्ट TDS दरापेक्षा कमी असल्यास Byalance पोर्टलवर फॉर्म 13 दाखल करून कमी किंवा शून्य TDS प्रमाणपत्र मिळवून देते.',
    },
  ],
  ta: [
    {
      question: 'TDS என்றால் என்ன, யார் பிடித்தம் செய்ய வேண்டும்?',
      answer:
        'TDS (மூலத்தில் வரி பிடித்தம்) என்பது சம்பளம், வாடகை, ஒப்பந்தக் கட்டணம் மற்றும் தொழில்முறைக் கட்டணம் செலுத்தும் முன் குறிப்பிட்ட விகிதத்தில் வரி பிடிப்பதாகும். தணிக்கை உள்ள வணிகங்கள் அல்லது ஆண்டுக்கு ₹2.4 லட்சத்திற்கு மேல் வாடகை செலுத்துவோர் TDS பிடிக்க வேண்டும்.',
    },
    {
      question: 'TDS பிடிக்காவிட்டால் அல்லது செலுத்தாவிட்டால் என்ன அபராதம்?',
      answer:
        'TDS பிடிக்கத் தவறினால் மாதம் 1% வட்டியும், பிடித்து அரசிடம் செலுத்தத் தவறினால் மாதம் 1.5% வட்டியும் விதிக்கப்படும். மேலும் பிரிவு 40(a)(ia) கீழ் அந்தச் செலவு அனுமதிக்கப்படாமல் போகலாம்.',
    },
    {
      question: 'அரசிடம் TDS எப்போது செலுத்த வேண்டும்?',
      answer:
        'மார்ச் தவிர மற்ற மாதங்களின் TDS அடுத்த மாதம் 7-ஆம் தேதிக்குள் செலுத்த வேண்டும் (மார்ச் மாதத்திற்கு ஏப்ரல் 30). காலாண்டு ரிட்டர்ன்கள் (24Q/26Q) ஜூலை 31, அக்டோபர் 31, ஜனவரி 31, மே 31 ஆகிய தேதிகளில் தாக்கல் செய்யப்பட வேண்டும்.',
    },
    {
      question: 'Form 16 மற்றும் Form 16A என்றால் என்ன?',
      answer:
        'Form 16 என்பது சம்பள TDS சான்றிதழாகும். Form 16A என்பது ஒப்பந்தம், வாடகை மற்றும் தொழில்முறை கட்டணங்களுக்கான சம்பளம் அல்லாத TDS சான்றிதழாகும். Byalance இரண்டையும் உரிய நேரத்தில் உருவாக்குகிறது.',
    },
    {
      question: 'TAN என்றால் என்ன, எப்படி விண்ணப்பிப்பது?',
      answer:
        'TAN என்பது TDS பிடிக்கும் ஒவ்வொரு நிறுவனத்திற்கும் கட்டாயமான 10-இலக்க எண்ணாகும். இது இல்லாமல் சலான் அல்லது ரிட்டர்ன் தாக்கல் செய்ய முடியாது. Byalance படிவம் 49B மூலம் 7-10 வேலை நாட்களில் TAN பெற்றுத் தருகிறது.',
    },
    {
      question: 'கடந்த ஆண்டின் TDS நிலுவை உள்ளது. Byalance அதைச் சரிசெய்யுமா?',
      answer:
        'ஆம். வட்டி, பிரிவு 234E தாமதக் கட்டணம் மற்றும் TRACES கோரிக்கை நோட்டீஸ்களைத் தீர்ப்பதில் Byalance நிபுணத்துவம் பெற்றது. திருத்த அறிக்கைகளைத் தாக்கல் செய்து சரிசெய்கிறோம்.',
    },
    {
      question: 'பிரிவு 194N ரொக்க எடுப்பு TDS என்றால் என்ன?',
      answer:
        'பிரிவு 194N கீழ் நிதியாண்டில் ₹1 கோடிக்கு மேல் ரொக்கம் எடுக்கும்போது வங்கிகள் 2% TDS பிடிக்கும் (3 ஆண்டுகள் ITR தாக்கல் செய்யாவிட்டால் ₹20 லட்சத்திற்கு மேல் 2%). Byalance உங்கள் ITR பதிவைச் சரியாகப் பராமரிக்கிறது.',
    },
    {
      question: 'பிரிவு 197 கீழ் குறைந்த TDS சான்றிதழ் பெற Byalance உதவுமா?',
      answer:
        'ஆம். உங்கள் மொத்த வரிப் பொறுப்பு இயல்புநிலை TDS விகிதத்தை விடக் குறைவாக இருந்தால், Byalance படிவம் 13 தாக்கல் செய்து குறைந்த அல்லது பூஜ்ஜிய TDS சான்றிதழ் பெற உதவுகிறது.',
    },
  ],
};

export const payrollFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: payrollFAQs,
  hi: [
    {
      question: 'पेरोल प्रोसेसिंग में क्या-क्या शामिल होता है?',
      answer:
        'पेरोल प्रोसेसिंग में वेतन गणना, वैधानिक कटौतियां (PF, ESI, PT, LWF), वेतन पर TDS, पे-स्लिप बनाना, पेरोल रजिस्टर, फॉर्म 16 जारी करना और EPF/ESI/PT रिटर्न फाइल करना शामिल है। Byalance हर मासिक चक्र को सटीकता से संभालता है।',
    },
    {
      question: 'क्या भारत में सभी व्यवसायों के लिए PF पंजीकरण अनिवार्य है?',
      answer:
        '20 या अधिक कर्मचारियों वाले व्यवसायों के लिए EPF पंजीकरण अनिवार्य है। नियोक्ता और कर्मचारी दोनों का योगदान मूल वेतन + DA का 12% होता है। Byalance EPF पंजीकरण, मासिक ECR फाइलिंग और UAN सक्रियण संभालता है।',
    },
    {
      question: 'ESI क्या है और किन व्यवसायों को पंजीकरण कराना होता है?',
      answer:
        'ESI ₹21,000/माह तक कमाने वाले कर्मचारियों के लिए सामाजिक सुरक्षा योजना है, जो 10 या अधिक कर्मचारियों (कुछ राज्यों में 20) वाली कंपनियों के लिए अनिवार्य है। कर्मचारी योगदान 0.75% और नियोक्ता योगदान 3.25% है।',
    },
    {
      question: 'Byalance के साथ पेरोल आउटसोर्सिंग का कोटेशन कैसे काम करता है?',
      answer:
        'Byalance आपके अनुपालन कार्यप्रवाह के साथ या अलग से पेरोल सेवा प्रदान करता है। कोटेशन कर्मचारियों की संख्या और वैधानिक आवश्यकताओं पर निर्भर करता है। कस्टम कोट के लिए +91 74062 96116 पर व्हाट्सएप करें।',
    },
    {
      question: 'प्रोफेशनल टैक्स (PT) क्या है और किन राज्यों में लागू होता है?',
      answer:
        'प्रोफेशनल टैक्स कर्नाटक, महाराष्ट्र, पश्चिम बंगाल, आंध्र प्रदेश, तेलंगाना, तमिलनाडु और गुजरात सहित कई राज्यों में लागू राज्य-स्तरीय कर है। Byalance सभी लागू राज्यों के लिए PT पंजीकरण, कटौती और रिटर्न फाइलिंग संभालता है।',
    },
    {
      question: 'पेरोल में फुल एंड फाइनल सेटलमेंट (F&F) क्या है?',
      answer:
        'अंतिम कार्यदिवस पर कर्मचारी को देय बकाया वेतन, लीव एनकैशमेंट, ग्रेच्युटी और प्रतिपूर्ति की गणना कर अग्रिम राशि समायोजित करने की प्रक्रिया F&F कहलाती है। Byalance पूरी गणना, टैक्स कटौती और रिलीविंग दस्तावेज़ तैयार करता है।',
    },
    {
      question: 'क्या Byalance रिमोट या कॉन्ट्रैक्ट कर्मचारियों का पेरोल संभाल सकता है?',
      answer:
        'हां। Byalance पूर्णकालिक, अंशकालिक, कॉन्ट्रैक्ट और रिमोट कर्मचारियों का पेरोल संभालता है। कॉन्ट्रैक्टर्स के लिए धारा 194C के तहत TDS व 26Q अनुपालन और अलग-अलग राज्यों के लिए PT स्लैब संभाले जाते हैं।',
    },
    {
      question: 'Byalance मासिक पेरोल के लिए वैधानिक अनुपालन कैसे सुनिश्चित करता है?',
      answer:
        'Byalance नवीनतम सरकारी नियमों के अनुसार सभी कटौतियों की गणना करता है और समय पर मासिक EPF ECR, ESI भुगतान, PT चालान और तिमाही 24Q TDS रिटर्न दाखिल करता है।',
    },
  ],
  kn: [
    {
      question: 'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಏನು ಒಳಗೊಂಡಿರುತ್ತದೆ?',
      answer:
        'ಸಂಬಳ ಲೆಕ್ಕಾಚಾರ, ಶಾಸನಬದ್ಧ ಕಡಿತಗಳು (PF, ESI, PT, LWF), ಸಂಬಳದ ಮೇಲಿನ TDS, ಪೇ-ಸ್ಲಿಪ್ ತಯಾರಿಕೆ, ಪೇರೋಲ್ ರಿಜಿಸ್ಟರ್, ಫಾರ್ಮ್ 16 ಮತ್ತು EPF/ESI/PT ರಿಟರ್ನ್ ಫೈಲಿಂಗ್‌ಗಳು ಇದರಲ್ಲಿ ಸೇರಿವೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳಿಗೆ PF ನೋಂದಣಿ ಕಡ್ಡಾಯವೇ?',
      answer:
        '20 ಅಥವಾ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಿಗಳನ್ನು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ EPF ನೋಂದಣಿ ಕಡ್ಡಾಯವಾಗಿದೆ. ಉದ್ಯೋಗದಾತ ಮತ್ತು ಉದ್ಯೋಗಿ ಕೊಡುಗೆ ತಲಾ 12% ಆಗಿರುತ್ತದೆ. Byalance EPF ನೋಂದಣಿ ಮತ್ತು ಮಾಸಿಕ ECR ಫೈಲಿಂಗ್ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ESI ಎಂದರೇನು ಮತ್ತು ಯಾವ ವ್ಯವಹಾರಗಳು ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬೇಕು?',
      answer:
        'ತಿಂಗಳಿಗೆ ₹21,000 ವರೆಗೆ ಗಳಿಸುವ ಉದ್ಯೋಗಿಗಳಿಗೆ ESI ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆಯಾಗಿದೆ. 10 ಅಥವಾ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಿಗಳಿರುವ ಸಂಸ್ಥೆಗಳಿಗೆ ಇದು ಕಡ್ಡಾಯ (ಉದ್ಯೋಗಿ 0.75%, ಉದ್ಯೋಗದಾತ 3.25%). Byalance ಮಾಸಿಕ ESI ಫೈಲಿಂಗ್ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಜೊತೆ ಪೇರೋಲ್ ಔಟ್‌ಸೋರ್ಸಿಂಗ್ ದರ ಹೇಗೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ?',
      answer:
        'ಉದ್ಯೋಗಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ಅಗತ್ಯಗಳ ಆಧಾರದ ಮೇಲೆ ದರವನ್ನು ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ತಂಡಕ್ಕೆ ತಕ್ಕ ಕೋಟ್ ಪಡೆಯಲು +91 74062 96116 ಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    },
    {
      question: 'ವೃತ್ತಿಪರ ತೆರಿಗೆ (PT) ಎಂದರೇನು ಮತ್ತು ಯಾವ ರಾಜ್ಯಗಳಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆ?',
      answer:
        'PT ಕರ್ನಾಟಕ, ಮಹಾರಾಷ್ಟ್ರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ, ಆಂಧ್ರಪ್ರದೇಶ, ತೆಲಂಗಾಣ, ತಮಿಳುನಾಡು, ಗುಜರಾತ್ ಇತ್ಯಾದಿ ರಾಜ್ಯಗಳಲ್ಲಿ ಅನ್ವಯಿಸುವ ರಾಜ್ಯ ಮಟ್ಟದ ತೆರಿಗೆಯಾಗಿದೆ. Byalance ಎಲ್ಲಾ ಅನ್ವಯಿಸುವ ರಾಜ್ಯಗಳಿಗೆ PT ನೋಂದಣಿ ಮತ್ತು ರಿಟರ್ನ್ ಫೈಲಿಂಗ್ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಪೇರೋಲ್‌ನಲ್ಲಿ ಪೂರ್ಣ ಮತ್ತು ಅಂತಿಮ ಇತ್ಯರ್ಥ (F&F) ಎಂದರೇನು?',
      answer:
        'ಉದ್ಯೋಗಿಯ ಕೊನೆಯ ಕೆಲಸದ ದಿನದಂದು ಬಾಕಿ ಸಂಬಳ, ರಜೆ ನಗದೀಕರಣ, ಗ್ರಾಚ್ಯುಟಿ ಮತ್ತು ಭತ್ಯೆಗಳನ್ನು ಲೆಕ್ಕಹಾಕಿ ಪಾವತಿಸುವ ಪ್ರಕ್ರಿಯೆಯೇ F&F. Byalance ನಿಖರ F&F ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ತೆರಿಗೆ ಕಡಿತವನ್ನು ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'ರಿಮೋಟ್ ಅಥವಾ ಗುತ್ತಿಗೆ ಉದ್ಯೋಗಿಗಳ ಪೇರೋಲ್ ಅನ್ನು Byalance ನಿರ್ವಹಿಸುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. ಪೂರ್ಣಕಾಲಿಕ, ಅರೆಕಾಲಿಕ, ಗುತ್ತಿಗೆ ಮತ್ತು ರಿಮೋಟ್ ಉದ್ಯೋಗಿಗಳ ಪೇರೋಲ್ ಅನ್ನು Byalance ನಿರ್ವಹಿಸುತ್ತದೆ. ಗುತ್ತಿಗೆದಾರರಿಗೆ ಸೆಕ್ಷನ್ 194C TDS ಮತ್ತು 26Q ಅನುಸರಣೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಮಾಸಿಕ ಪೇರೋಲ್‌ಗೆ ಶಾಸನಬದ್ಧ ಅನುಸರಣೆಯನ್ನು Byalance ಹೇಗೆ ಖಚಿತಪಡಿಸುತ್ತದೆ?',
      answer:
        'ನವೀಕರಿಸಿದ ಸರ್ಕಾರಿ ನಿಯಮಗಳ ಪ್ರಕಾರ ಎಲ್ಲಾ ಕಡಿತಗಳನ್ನು ಲೆಕ್ಕಹಾಕಿ, EPF ECR, ESI ಪಾವತಿ, PT ಚಲನ್‌ಗಳು ಮತ್ತು ತ್ರೈಮಾಸಿಕ 24Q TDS ರಿಟರ್ನ್‌ಗಳನ್ನು ಸಮಯಕ್ಕೆ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'పేరోల్ ప్రాసెసింగ్‌లో ఏమి ఉంటాయి?',
      answer:
        'జీతాల లెక్కింపు, చట్టబద్ధమైన మినహాయింపులు (PF, ESI, PT, LWF), శాలరీ TDS, పేస్లిప్‌లు, పేరోల్ రిజిస్టర్, ఫారమ్ 16 జారీ మరియు EPF/ESI/PT రిటర్న్ ఫైలింగ్‌లు అన్నీ Byalance నిర్వహిస్తుంది.',
    },
    {
      question: 'భారతదేశంలో అన్ని వ్యాపారాలకు PF రిజిస్ట్రేషన్ తప్పనిసరా?',
      answer:
        '20 లేదా అంతకంటే ఎక్కువ మంది ఉద్యోగులు ఉన్న సంస్థలకు EPF రిజిస్ట్రేషన్ తప్పనిసరి. యజమాని మరియు ఉద్యోగి వాటా చెరో 12% ఉంటుంది. Byalance రిజిస్ట్రేషన్ నుండి నెలవారీ ECR వరకు చూసుకుంటుంది.',
    },
    {
      question: 'ESI అంటే ఏమిటి మరియు ఏ వ్యాపారాలు నమోదు చేసుకోవాలి?',
      answer:
        'నెలకు ₹21,000 లోపు సంపాదించే ఉద్యోగుల కోసం ESI సామాజిక భద్రతా పథకం. 10 లేదా అంతకంటే ఎక్కువ ఉద్యోగులు ఉన్న సంస్థలకు తప్పనిసరి (ఉద్యోగి 0.75%, యజమాని 3.25%).',
    },
    {
      question: 'Byalance తో పేరోల్ అవుట్‌సోర్సింగ్ కొటేషన్ ఎలా ఉంటుంది?',
      answer:
        'ఉద్యోగుల సంఖ్య మరియు చట్టబద్ధమైన ఫైలింగ్ అవసరాల ఆధారంగా ధర ఉంటుంది. కస్టమ్ కొటేషన్ కోసం +91 74062 96116 కు వాట్సాప్ చేయండి.',
    },
    {
      question: 'ప్రొఫెషనల్ టాక్స్ (PT) అంటే ఏమిటి మరియు ఏ రాష్ట్రాల్లో అవసరం?',
      answer:
        'PT అనేది కర్ణాటక, మహారాష్ట్ర, పశ్చిమ బెంగాల్, ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు, గుజరాత్ మొదలైన రాష్ట్రాల్లో వర్తించే రాష్ట్ర స్థాయి పన్ను. Byalance అన్ని రాష్ట్రాల్లో PT రిజిస్ట్రేషన్ & ఫైలింగ్ నిర్వహిస్తుంది.',
    },
    {
      question: 'పేరోల్‌లో ఫుల్ అండ్ ఫైనల్ సెటిల్‌మెంట్ (F&F) అంటే ఏమిటి?',
      answer:
        'ఉద్యోగి చివరి పని దినాన పెండింగ్ జీతం, లీవ్ ఎన్‌క్యాష్‌మెంట్, గ్రాట్యుటీ మరియు అడ్వాన్స్‌లను సరిచూసి తుది చెల్లింపు చేయడమే F&F. Byalance దీనిని పూర్తిగా సిద్ధం చేస్తుంది.',
    },
    {
      question: 'రిమోట్ లేదా కాంట్రాక్ట్ ఉద్యోగుల పేరోల్‌ను Byalance నిర్వహించగలదా?',
      answer:
        'అవును. ఫుల్-టైమ్, పార్ట్-టైమ్, కాంట్రాక్ట్ మరియు రిమోట్ ఉద్యోగులందరికీ Byalance పేరోల్ నిర్వహిస్తుంది. కాంట్రాక్టర్లకు సెక్షన్ 194C TDS & 26Q కంప్లైన్స్ చూస్తాము.',
    },
    {
      question: 'నెలవారీ పేరోల్ చట్టబద్ధమైన సమ్మతిని Byalance ఎలా నిర్ధారిస్తుంది?',
      answer:
        'తాజా ప్రభుత్వ నిబంధనల ప్రకారం గణనలు చేసి, EPF ECR, ESI చెల్లింపులు, PT చలాన్లు మరియు త్రైమాసిక 24Q TDS రిటర్న్‌లను గడువులోగా ఫైల్ చేస్తాము.',
    },
  ],
  mr: [
    {
      question: 'पेरोल प्रोसेसिंगमध्ये काय काय समाविष्ट असते?',
      answer:
        'पगार मोजणी, वैधानिक कपात (PF, ESI, PT, LWF), पगारावरील TDS, पे-स्लिप तयार करणे, पेरोल रजिस्टर, फॉर्म 16 देणे आणि EPF/ESI/PT रिटर्न फायलिंग यांचा समावेश होतो.',
    },
    {
      question: 'भारतात सर्व व्यवसायांसाठी PF नोंदणी अनिवार्य आहे का?',
      answer:
        '20 किंवा अधिक कर्मचारी असलेल्या व्यवसायांसाठी EPF नोंदणी अनिवार्य आहे. नियोक्ता आणि कर्मचारी दोघांचे योगदान मूळ पगाराच्या 12% असते. Byalance नोंदणी आणि मासिक ECR फायलिंग सांभाळते.',
    },
    {
      question: 'ESI म्हणजे काय आणि कोणत्या व्यवसायांना नोंदणी आवश्यक आहे?',
      answer:
        'दरमहा ₹21,000 पर्यंत पगार असणाऱ्या कर्मचाऱ्यांसाठी ESI ही सामाजिक सुरक्षा योजना आहे. 10 किंवा अधिक कर्मचारी असलेल्या व्यवसायांसाठी ही अनिवार्य आहे (कर्मचारी 0.75%, नियोक्ता 3.25%).',
    },
    {
      question: 'Byalance सोबत पेरोल आउटसोर्सिंग कोटेशन कसे काम करते?',
      answer:
        'कर्मचाऱ्यांची संख्या आणि वैधानिक फायलिंग गरजांवर दर अवलंबून असतो. तुमच्या टीमनुसार कोटेशन मिळवण्यासाठी +91 74062 96116 वर व्हॉट्सॲप करा.',
    },
    {
      question: 'प्रोफेशनल टॅक्स (PT) म्हणजे काय आणि कोणत्या राज्यांत लागू होतो?',
      answer:
        'PT हा कर्नाटक, महाराष्ट्र, पश्चिम बंगाल, आंध्र प्रदेश, तेलंगणा, तामिळनाडू आणि गुजरातसह अनेक राज्यांत लागू असलेला राज्य कर आहे. Byalance सर्व लागू राज्यांसाठी PT नोंदणी आणि फायलिंग हाताळते.',
    },
    {
      question: 'पेरोलमध्ये फुल अँड फायनल सेटलमेंट (F&F) म्हणजे काय?',
      answer:
        'कर्मचाऱ्याच्या शेवटच्या कामाच्या दिवशी थकीत पगार, रजा रोखीकरण, ग्रॅच्युइटी आणि भत्ते मोजून देण्याची प्रक्रिया म्हणजे F&F. Byalance संपूर्ण F&F गणना आणि कर कपात हाताळते.',
    },
    {
      question: 'Byalance रिमोट किंवा कंत्राटी कर्मचाऱ्यांचे पेरोल हाताळू शकते का?',
      answer:
        'होय. पूर्णवेळ, अर्धवेळ, कंत्राटी आणि रिमोट कर्मचाऱ्यांचे पेरोल Byalance सांभाळते. कंत्राटदारांसाठी कलम 194C TDS आणि 26Q पालन केले जाते.',
    },
    {
      question: 'मासिक पेरोलसाठी वैधानिक पालन Byalance कसे सुनिश्चित करते?',
      answer:
        'अद्ययावत सरकारी नियमांनुसार मोजणी करून मासिक EPF ECR, ESI भरणा, PT चलन आणि त्रैमासिक 24Q TDS रिटर्न मुदतीत दाखल केले जातात.',
    },
  ],
  ta: [
    {
      question: 'ஊதியப்பட்டியல் (Payroll) செயலாக்கத்தில் என்னென்ன அடங்கும்?',
      answer:
        'சம்பளக் கணக்கீடு, சட்டப்பூர்வப் பிடித்தங்கள் (PF, ESI, PT, LWF), சம்பள TDS, சம்பளச் சீட்டு, ஊதியப் பதிவேடு, படிவம் 16 மற்றும் EPF/ESI/PT ரிட்டர்ன் தாக்கல் ஆகியவை அடங்கும்.',
    },
    {
      question: 'இந்தியாவில் அனைத்து வணிகங்களுக்கும் PF பதிவு கட்டாயமா?',
      answer:
        '20 அல்லது அதற்கு மேற்பட்ட ஊழியர்களைக் கொண்ட நிறுவனங்களுக்கு EPF பதிவு கட்டாயம். நிறுவனம் மற்றும் ஊழியர் பங்களிப்பு தலா 12% ஆகும். Byalance பதிவு மற்றும் மாதாந்திர ECR தாக்கலைக் கையாளுகிறது.',
    },
    {
      question: 'ESI என்றால் என்ன, எந்த வணிகங்கள் பதிவு செய்ய வேண்டும்?',
      answer:
        'மாதம் ₹21,000 வரை சம்பளம் பெறும் ஊழியர்களுக்கான சமூகப் பாதுகாப்புத் திட்டம் ESI ஆகும். 10 அல்லது அதற்கு மேற்பட்ட ஊழியர்கள் உள்ள நிறுவனங்களுக்குக் கட்டாயம் (ஊழியர் 0.75%, நிறுவனம் 3.25%).',
    },
    {
      question: 'Byalance உடன் பேரோல் அவுட்சோர்சிங் கட்டணம் எவ்வாறு கணக்கிடப்படுகிறது?',
      answer:
        'ஊழியர்களின் எண்ணிக்கை மற்றும் சட்டப்பூர்வத் தேவைகளைப் பொறுத்து கட்டணம் அமையும். உங்கள் நிறுவனத்திற்கு ஏற்ற விலைப்பட்டியல் பெற +91 74062 96116 எண்ணிற்கு வாட்ஸ்அப் செய்யுங்கள்.',
    },
    {
      question: 'தொழில்முறை வரி (PT) என்றால் என்ன, எந்த மாநிலங்களில் தேவை?',
      answer:
        'PT என்பது கர்நாடகா, மகாராஷ்டிரா, மேற்கு வங்காளம், ஆந்திரா, தெலுங்கானா, தமிழ்நாடு, குஜராத் உள்ளிட்ட மாநிலங்களில் உள்ள மாநில வரியாகும். Byalance அனைத்து மாநிலங்களுக்கும் PT பதிவு மற்றும் தாக்கலைச் செய்கிறது.',
    },
    {
      question: 'பேரோலில் முழு மற்றும் இறுதித் தீர்வு (F&F) என்றால் என்ன?',
      answer:
        'ஊழியரின் கடைசி வேலை நாளில் நிலுவை சம்பளம், விடுப்புப் பணமாக்கல், கிராஜுவிட்டி ஆகியவற்றைக் கணக்கிட்டுச் செலுத்தும் செயல்முறை F&F ஆகும். Byalance இதைத் துல்லியமாகச் செய்கிறது.',
    },
    {
      question: 'தொலைநிலை அல்லது ஒப்பந்த ஊழியர்களின் பேரோலை Byalance நிர்வகிக்குமா?',
      answer:
        'ஆம். முழுநேர, பகுதிநேர, ஒப்பந்த மற்றும் தொலைநிலை ஊழியர்களின் பேரோலை Byalance நிர்வகிக்கிறது. ஒப்பந்ததாரர்களுக்கு பிரிவு 194C TDS மற்றும் 26Q இணக்கத்தைக் கையாளுகிறோம்.',
    },
    {
      question: 'மாதாந்திர பேரோலில் சட்டப்பூர்வ இணக்கத்தை Byalance எவ்வாறு உறுதி செய்கிறது?',
      answer:
        'புதிய அரசு விதிகளின்படி கணக்கிட்டு, மாதாந்திர EPF ECR, ESI கட்டணங்கள், PT சலான்கள் மற்றும் காலாண்டு 24Q TDS ரிட்டர்ன்களை சரியான நேரத்தில் தாக்கல் செய்கிறோம்.',
    },
  ],
};

export const accountingFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: accountingFAQs,
  hi: [
    {
      question: 'अकाउंटिंग और बुककीपिंग में क्या अंतर है?',
      answer:
        'बुककीपिंग दैनिक वित्तीय लेनदेन (बिक्री, खरीद, भुगतान, रसीद) को व्यवस्थित रूप से दर्ज करना है। अकाउंटिंग उस डेटा का विश्लेषण कर P&L, बैलेंस शीट और टैक्स-रेडी रिपोर्ट तैयार करने की प्रक्रिया है। Byalance दोनों का प्रबंधन करता है।',
    },
    {
      question: 'एक छोटे व्यवसाय को कितनी बार बुककीपिंग करनी चाहिए?',
      answer:
        'छोटे व्यवसायों को मासिक बुककीपिंग करनी चाहिए। त्रैमासिक या वार्षिक बुककीपिंग से बैकलॉग, गलत GST मिलान और नकदी प्रवाह की समस्या होती है। Byalance हर महीने के पहले 10 कार्यदिवसों में रिपोर्ट साझा करता है।',
    },
    {
      question: 'Byalance किस अकाउंटिंग सॉफ्टवेयर का उपयोग करता है?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online और Excel सेटअप के साथ काम करता है। हम आपके मौजूदा सॉफ्टवेयर के अनुसार काम करते हैं या बिना अतिरिक्त शुल्क के नया सेटअप करते हैं।',
    },
    {
      question: 'बैंक समाधान (Bank Reconciliation) क्या है और यह क्यों महत्वपूर्ण है?',
      answer:
        'अपने बहीखातों को बैंक स्टेटमेंट से मिलाकर अंतर (छूटे लेनदेन, बाउंस चेक, बैंक शुल्क) पहचानना बैंक समाधान कहलाता है। इसके बिना गलत नकद शेष और गलत GST फाइलिंग हो सकती है। Byalance हर महीने यह करता है।',
    },
    {
      question: 'Byalance कौन-कौन सी वित्तीय रिपोर्ट तैयार करता है?',
      answer:
        'Byalance लाभ-हानि खाता (P&L), बैलेंस शीट, कैश फ्लो स्टेटमेंट, ट्रायल बैलेंस, प्राप्य/देय एजिंग, बैंक समाधान रिपोर्ट और आवश्यकतानुसार मासिक MIS रिपोर्ट तैयार करता है।',
    },
    {
      question: 'Byalance मेरे वित्तीय रिकॉर्ड की डेटा सुरक्षा कैसे संभालता है?',
      answer:
        'सभी दस्तावेज़ एन्क्रिप्टेड चैनलों के माध्यम से साझा किए जाते हैं और केवल नियुक्त अकाउंटेंट को ही पहुंच होती है। हम सख्त डेटा हैंडलिंग नीति का पालन करते हैं और किसी तीसरे पक्ष से डेटा साझा नहीं करते।',
    },
    {
      question: 'क्या Byalance पिछले वर्षों के अव्यवस्थित खातों को ठीक कर सकता है?',
      answer:
        'हां। हम बैंक स्टेटमेंट, चालान और रसीदों से प्रविष्टियां पुनर्निर्मित कर, दायर GST व TDS रिटर्न से मिलान कर आपके अधूरे या पुराने खातों को अद्यतन करते हैं।',
    },
    {
      question: 'क्या Byalance वैधानिक या टैक्स ऑडिट के दौरान सहायता करता है?',
      answer:
        'हां। Byalance आपके वैधानिक या टैक्स ऑडिटर के लिए ऑडिट-रेडी शेड्यूल, ट्रायल बैलेंस, फिक्स्ड एसेट रजिस्टर और लेजर मिलान तैयार करता है।',
    },
  ],
  kn: [
    {
      question: 'ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
      answer:
        'ಬುಕ್ಕೀಪಿಂಗ್ ಎಂದರೆ ದೈನಂದಿನ ಮಾರಾಟ, ಖರೀದಿ ಮತ್ತು ಪಾವತಿಗಳನ್ನು ದಾಖಲಿಸುವುದು. ಅಕೌಂಟಿಂಗ್ ಎಂದರೆ ಆ ಡೇಟಾದಿಂದ P&L, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಮತ್ತು ತೆರಿಗೆ-ಸಿದ್ಧ ವರದಿಗಳನ್ನು ತಯಾರಿಸುವುದು. Byalance ಎರಡನ್ನೂ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಸಣ್ಣ ವ್ಯವಹಾರವು ಎಷ್ಟು ಬಾರಿ ಬುಕ್ಕೀಪಿಂಗ್ ಮಾಡಬೇಕು?',
      answer:
        'ತಿಂಗಳಿಗೊಮ್ಮೆ ಬುಕ್ಕೀಪಿಂಗ್ ಮಾಡುವುದು ಉತ್ತಮ. ತ್ರೈಮಾಸಿಕ ಅಥವಾ ವಾರ್ಷಿಕ ಬುಕ್ಕೀಪಿಂಗ್‌ನಿಂದ GST ಮತ್ತು TDS ತಪ್ಪುಗಳು ಉಂಟಾಗಬಹುದು. Byalance ಪ್ರತಿ ತಿಂಗಳ ಮೊದಲ 10 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ವರದಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ಅಕೌಂಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಬಳಸುತ್ತದೆ?',
      answer:
        'Tally Prime, Zoho Books, QuickBooks Online ಮತ್ತು Excel ನೊಂದಿಗೆ Byalance ಕೆಲಸ ಮಾಡುತ್ತದೆ. ನಿಮ್ಮ ತಂಡ ಈಗಾಗಲೇ ಬಳಸುವ ಸಾಫ್ಟ್‌ವೇರ್‌ನಲ್ಲೇ ನಾವು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ (Bank Reconciliation) ಎಂದರೇನು ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ?',
      answer:
        'ನಿಮ್ಮ ಖಾತೆ ದಾಖಲೆಗಳನ್ನು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ನೊಂದಿಗೆ ಹೊಂದಿಸಿ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಗುರುತಿಸುವ ಪ್ರಕ್ರಿಯೆ ಇದಾಗಿದೆ. ಇದು ನಿಖರ ನಗದು ಸ್ಥಿತಿ ಮತ್ತು ಸರಿಯಾದ GST ಫೈಲಿಂಗ್‌ಗೆ ಅತ್ಯಗತ್ಯ.',
    },
    {
      question: 'Byalance ಯಾವ ಹಣಕಾಸು ವರದಿಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ?',
      answer:
        'ಲಾಭ ಮತ್ತು ನಷ್ಟ (P&L) ಖಾತೆ, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್, ನಗದು ಹರಿವು, ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್, ಬಾಕಿ ಪಟ್ಟಿಗಳು, ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ ವರದಿ ಮತ್ತು ಮಾಸಿಕ MIS ವರದಿಗಳನ್ನು ತಯಾರಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ನನ್ನ ಹಣಕಾಸು ದಾಖಲೆಗಳ ಡೇಟಾ ಸುರಕ್ಷತೆಯನ್ನು Byalance ಹೇಗೆ ಕಾಪಾಡುತ್ತದೆ?',
      answer:
        'ಎಲ್ಲಾ ದಾಖಲೆಗಳನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಚಾನೆಲ್‌ಗಳ ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ನಿಯೋಜಿತ ಅಕೌಂಟೆಂಟ್‌ಗೆ ಮಾತ್ರ ಪ್ರವೇಶ ಇರುತ್ತದೆ. ನಾವು ಮೂರನೇ ವ್ಯಕ್ತಿಗಳೊಂದಿಗೆ ಡೇಟಾವನ್ನು ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ.',
    },
    {
      question: 'ಹಿಂದಿನ ವರ್ಷಗಳ ಅಸ್ತವ್ಯಸ್ತವಾದ ಖಾತೆಗಳನ್ನು Byalance ಸರಿಪಡಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್‌ಗಳಿಂದ ನಮೂದುಗಳನ್ನು ಮರುನಿರ್ಮಿಸಿ, ಫೈಲ್ ಮಾಡಿದ GST ಹಾಗೂ TDS ರಿಟರ್ನ್‌ಗಳೊಂದಿಗೆ ಹೊಂದಿಸಿ ಖಾತೆಗಳನ್ನು ಅಪ್‌ಡೇಟ್ ಮಾಡುತ್ತೇವೆ.',
    },
    {
      question: 'ಶಾಸನಬದ್ಧ ಅಥವಾ ತೆರಿಗೆ ಆಡಿಟ್ ಸಮಯದಲ್ಲಿ Byalance ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. ನಿಮ್ಮ ಆಡಿಟರ್‌ಗಾಗಿ ಆಡಿಟ್-ಸಿದ್ಧ ವೇಳಾಪಟ್ಟಿಗಳು, ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್ ಮತ್ತು ಲೆಡ್ಜರ್ ಸಮನ್ವಯಗಳನ್ನು Byalance ಸಿದ್ಧಪಡಿಸುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'అకౌంటింగ్ మరియు బుక్ కీపింగ్ మధ్య తేడా ఏమిటి?',
      answer:
        'బుక్ కీపింగ్ అంటే రోజువారీ అమ్మకాలు, కొనుగోళ్లు మరియు చెల్లింపులను నమోదు చేయడం. అకౌంటింగ్ అంటే ఆ డేటా ఆధారంగా P&L, బ్యాలెన్స్ షీట్ మరియు పన్ను నివేదికలను సిద్ధం చేయడం. Byalance రెండింటినీ చూసుకుంటుంది.',
    },
    {
      question: 'చిన్న వ్యాపారాలు ఎంత తరచుగా బుక్ కీపింగ్ చేయాలి?',
      answer:
        'నెలవారీ బుక్ కీపింగ్ చేయడం ఉత్తమం. త్రైమాసిక లేదా వార్షిక విధానంతో GST మరియు TDS లోపాలు రావచ్చు. Byalance ప్రతి నెల మొదటి 10 పని దినాలలో నివేదికలను అందిస్తుంది.',
    },
    {
      question: 'Byalance ఏ అకౌంటింగ్ సాఫ్ట్‌వేర్ ఉపయోగిస్తుంది?',
      answer:
        'Tally Prime, Zoho Books, QuickBooks Online మరియు Excel తో Byalance పనిచేస్తుంది. మీరు ప్రస్తుతం ఉపయోగిస్తున్న సాఫ్ట్‌వేర్‌తోనే సులభంగా పనిచేస్తాము.',
    },
    {
      question: 'బ్యాంక్ రికన్సిలియేషన్ అంటే ఏమిటి మరియు ఎందుకు ముఖ్యం?',
      answer:
        'మీ ఖాతా రికార్డులను బ్యాంక్ స్టేట్‌మెంట్‌తో సరిపోల్చడం వల్ల నమోదు కాని లావాదేవీలు లేదా బ్యాంక్ ఛార్జీలు తెలుస్తాయి. సరైన నగదు నిల్వ మరియు GST ఫైలింగ్ కోసం Byalance ప్రతి నెలా దీనిని చేస్తుంది.',
    },
    {
      question: 'Byalance ఏ ఆర్థిక నివేదికలను సిద్ధం చేస్తుంది?',
      answer:
        'లాభ నష్టాల ఖాతా (P&L), బ్యాలెన్స్ షీట్, క్యాష్ ఫ్లో స్టేట్‌మెంట్, ట్రయల్ బ్యాలెన్స్, రిసీవబుల్స్/పేయబుల్స్ మరియు అవసరమైతే నెలవారీ MIS నివేదికలను సిద్ధం చేస్తాము.',
    },
    {
      question: 'నా ఆర్థిక రికార్డుల డేటా భద్రతను Byalance ఎలా నిర్వహిస్తుంది?',
      answer:
        'డాక్యుమెంట్లను ఎన్‌క్రిప్టెడ్ ఛానెళ్ల ద్వారా మాత్రమే షేర్ చేస్తాము మరియు కేటాయించిన అకౌంటెంట్‌కు మాత్రమే అనుమతి ఉంటుంది. మేము మూడవ పక్షాలకు డేటాను ఎప్పటికీ ఇవ్వము.',
    },
    {
      question: 'గత సంవత్సరాల అసంపూర్ణ ఖాతాలను Byalance సరిదిద్దగలదా?',
      answer:
        'అవును. బ్యాంక్ స్టేట్‌మెంట్లు మరియు ఇన్వాయిస్‌ల నుండి రికార్డులను పునర్నిర్మించి, దాఖలు చేసిన GST మరియు TDS రిటర్న్‌లతో సరిపోల్చి ఖాతాలను అప్‌డేట్ చేస్తాము.',
    },
    {
      question: 'చట్టబద్ధమైన లేదా టాక్స్ ఆడిట్ సమయంలో Byalance సహాయం చేస్తుందా?',
      answer:
        'అవును. మీ ఆడిటర్ కోసం ఆడిట్-రెడీ షెడ్యూల్స్, ట్రయల్ బ్యాలెన్స్ మరియు లెడ్జర్ రికన్సిలియేషన్లను Byalance సిద్ధం చేస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'अकाउंटिंग आणि बुककीपिंग मध्ये काय फरक आहे?',
      answer:
        'बुककीपिंग म्हणजे दैनंदिन विक्री, खरेदी आणि देयके नोंदवणे. अकाउंटिंग म्हणजे त्या डेटावरून P&L, बॅलन्स शीट आणि कर-सज्ज अहवाल तयार करणे. Byalance दोन्ही सांभाळते.',
    },
    {
      question: 'लहान व्यवसायांनी किती वेळा बुककीपिंग करावी?',
      answer:
        'दरमहा बुककीपिंग करणे उत्तम. तिमाही किंवा वार्षिक बुककीपिंगमुळे काम साचते आणि GST/TDS मध्ये चुका होतात. Byalance दर महिन्याच्या पहिल्या 10 कामकाजाच्या दिवसांत अहवाल देते.',
    },
    {
      question: 'Byalance कोणते अकाउंटिंग सॉफ्टवेअर वापरते?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online आणि Excel सह काम करते. तुम्ही सध्या वापरत असलेल्या सॉफ्टवेअरमध्येच आम्ही काम करतो.',
    },
    {
      question: 'बँक रिकॉन्सिलीएशन म्हणजे काय आणि ते का महत्त्वाचे आहे?',
      answer:
        'तुमच्या हिशोबाच्या नोंदी बँक स्टेटमेंटशी जुळवणे म्हणजे बँक रिकॉन्सिलीएशन. यामुळे रोख शिल्लक अचूक राहते आणि GST फायलिंग चुकत नाही. Byalance हे दरमहा करते.',
    },
    {
      question: 'Byalance कोणते आर्थिक अहवाल तयार करते?',
      answer:
        'नफा-तोटा पत्रक (P&L), बॅलन्स शीट, कॅश फ्लो स्टेटमेंट, ट्रायल बॅलन्स, येणे-देणे अहवाल, बँक जुळणी अहवाल आणि गरजेनुसार मासिक MIS अहवाल तयार केले जातात.',
    },
    {
      question: 'माझ्या आर्थिक नोंदींच्या डेटा सुरक्षिततेची काळजी Byalance कशी घेते?',
      answer:
        'दस्तऐवज एनक्रिप्टेड माध्यमातून शेअर केले जातात आणि केवळ नेमलेल्या अकाउंटंटलाच प्रवेश असतो. आम्ही कठोर डेटा हाताळणी धोरणाचे पालन करतो.',
    },
    {
      question: 'मागील वर्षांची अपूर्ण किंवा अस्ताव्यस्त खाती Byalance दुरुस्त करू शकते का?',
      answer:
        'होय. बँक स्टेटमेंट आणि बिलांमधून नोंदी पुन्हा तयार करून, भरलेल्या GST व TDS रिटर्नशी जुळवून आम्ही तुमची खाती अद्ययावत करतो.',
    },
    {
      question: 'वैधानिक किंवा टॅक्स ऑडिट दरम्यान Byalance मदत करते का?',
      answer:
        'होय. तुमच्या ऑडिटरसाठी ऑडिट-रेडी वेळापत्रक, ट्रायल बॅलन्स आणि लेजर जुळणी Byalance तयार करून देते.',
    },
  ],
  ta: [
    {
      question: 'கணக்கியல் (Accounting) மற்றும் கணக்குப்பதிவு (Bookkeeping) ஆகியவற்றிற்கு என்ன வேறுபாடு?',
      answer:
        'கணக்குப்பதிவு என்பது தினசரி விற்பனை, கொள்முதல் மற்றும் வரவு செலவுகளைப் பதிவு செய்வது. கணக்கியல் என்பது அந்தத் தரவுகளிலிருந்து இலாப நட்டக் கணக்கு, இருப்புநிலைக் குறிப்பு மற்றும் வரி அறிக்கைகளை உருவாக்குவதாகும். Byalance இரண்டையும் கையாளுகிறது.',
    },
    {
      question: 'ஒரு சிறு வணிகம் எவ்வளவு அடிக்கடி கணக்குப்பதிவு செய்ய வேண்டும்?',
      answer:
        'மாதந்தோறும் கணக்குப்பதிவு செய்வதே சிறந்தது. காலாண்டு அல்லது வருடாந்திரப் பதிவுகளால் GST மற்றும் TDS பிழைகள் ஏற்படலாம். Byalance ஒவ்வொரு மாதமும் முதல் 10 வேலை நாட்களில் அறிக்கைகளைப் பகிர்கிறது.',
    },
    {
      question: 'Byalance எந்தக் கணக்கியல் மென்பொருளைப் பயன்படுத்துகிறது?',
      answer:
        'Tally Prime, Zoho Books, QuickBooks Online மற்றும் Excel அமைப்புகளுடன் Byalance செயல்படுகிறது. உங்கள் குழு ஏற்கனவே பயன்படுத்தும் மென்பொருளிலேயே நாங்கள் பணியாற்றுகிறோம்.',
    },
    {
      question: 'வங்கி சமரசம் (Bank Reconciliation) என்றால் என்ன, அது ஏன் முக்கியம்?',
      answer:
        'உங்கள் கணக்குப் பதிவுகளை வங்கி அறிக்கையுடன் ஒப்பிட்டு வித்தியாசங்களைக் கண்டறிவதே வங்கி சமரசமாகும். இது சரியான ரொக்க இருப்பையும் துல்லியமான GST தாக்கலையும் உறுதி செய்கிறது.',
    },
    {
      question: 'Byalance என்ன நிதி அறிக்கைகளைத் தயாரிக்கிறது?',
      answer:
        'இலாப நட்டக் கணக்கு (P&L), இருப்புநிலைக் குறிப்பு, பணப்புழக்க அறிக்கை, ட்ரையல் பேலன்ஸ், வரவு-செலவு நிலுவை, வங்கி சமரச அறிக்கை மற்றும் மாதாந்திர MIS அறிக்கைகளைத் தயாரிக்கிறோம்.',
    },
    {
      question: 'எனது நிதிப் பதிவுகளின் தரவுப் பாதுகாப்பை Byalance எவ்வாறு கையாளுகிறது?',
      answer:
        'அனைத்து ஆவணங்களும் மறைகுறியாக்கப்பட்ட வழிகளில் பகிரப்பட்டு, நியமிக்கப்பட்ட கணக்காளருக்கு மட்டுமே அணுகல் வழங்கப்படுகிறது. மூன்றாம் தரப்பினருடன் தரவு ஒருபோதும் பகிரப்படாது.',
    },
    {
      question: 'முந்தைய ஆண்டுகளின் ஒழுங்கற்ற கணக்குகளை Byalance சரிசெய்யுமா?',
      answer:
        'ஆம். வங்கி அறிக்கைகள் மற்றும் ரசீதுகளில் இருந்து பதிவுகளை மீட்டெடுத்து, தாக்கல் செய்யப்பட்ட GST மற்றும் TDS ரிட்டர்ன்களுடன் ஒப்பிட்டு கணக்குகளைப் புதுப்பிக்கிறோம்.',
    },
    {
      question: 'சட்டப்பூர்வ அல்லது வரித் தணிக்கையின் போது Byalance உதவுமா?',
      answer:
        'ஆம். உங்கள் தணிக்கையாளருக்காகத் தணிக்கைக்குத் தயாரான அட்டவணைகள், ட்ரையல் பேலன்ஸ் மற்றும் பேரேடு சமரசங்களை Byalance தயாரிக்கிறது.',
    },
  ],
};

export const eorFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: eorFAQs,
  hi: [
    {
      question: 'Byalance Employer of Record (EOR India) क्या है?',
      answer:
        'Byalance EOR एक पूर्ण कानूनी और HR सेवा है जो विदेशी कंपनियों को बिना स्थानीय कंपनी खोले भारत में पूर्णकालिक रिमोट कर्मचारी नियुक्त करने और वेतन देने की सुविधा देती है। Byalance कानूनी नियोक्ता के रूप में अनुबंध, मासिक पेरोल और वैधानिक कर संभालता है।',
    },
    {
      question: 'कर्मचारी को सीधे भुगतान करने के बजाय सभी भुगतान Byalance के माध्यम से क्यों होने चाहिए?',
      answer:
        'क्योंकि भारत में कानूनी Employer of Record Byalance है, इसलिए भारतीय श्रम कानूनों के तहत वेतन वितरण और PF, ESI, TDS, PT जमा करने की जिम्मेदारी उसी कानूनी संस्था की होती है। सीधे भुगतान करने से अनुपालन उल्लंघन का जोखिम उत्पन्न होता है।',
    },
    {
      question: 'भारत में कर्मचारियों के कानूनी अनुपालन का दायित्व कौन उठाता है?',
      answer:
        'Byalance आपके भारतीय कर्मचारियों के लिए 100% वैधानिक नियोक्ता दायित्व संभालता है। हम उन्हें अपने कॉर्पोरेट EPFO, ESIC, प्रोफेशनल टैक्स और TDS कोड के तहत पंजीकृत करते हैं, जिससे आपकी विदेशी कंपनी पूरी तरह सुरक्षित रहती है।',
    },
    {
      question: 'Byalance EOR के तहत भारत में कर्मचारी को ऑनबोर्ड करने में कितना समय लगता है?',
      answer:
        'ऑनबोर्डिंग में आमतौर पर 3 से 5 कार्यदिवस लगते हैं। MSA पर हस्ताक्षर और रिफंडेबल सिक्योरिटी डिपॉजिट क्लियर होने के बाद हम अनुबंध तैयार करते हैं, PAN/आधार/बैंक सत्यापन करते हैं और पेरोल प्रोफाइल सेट करते हैं।',
    },
    {
      question: 'अनुबंध समाप्त होने पर रिफंडेबल सिक्योरिटी डिपॉजिट का क्या होता है?',
      answer:
        'रिफंडेबल सिक्योरिटी डिपॉजिट (1-2 महीने के CTC के बराबर) अंतरराष्ट्रीय वायर देरी से सुरक्षा के लिए रखा जाता है। अनुबंध समाप्त होने और अंतिम निपटान (F&F) पूरा होने पर यह पूरी तरह वापस कर दिया जाता है या अंतिम बिल में समायोजित किया जाता है।',
    },
    {
      question: 'यदि ग्राहक के मासिक भुगतान में देरी हो जाए तो क्या होता है?',
      answer:
        'भारतीय श्रम कानून के अनुसार वेतन 7 तारीख तक और PF योगदान 15 तारीख तक जमा होना अनिवार्य है। भुगतान में देरी होने पर हम जुर्माने से बचने के लिए रिफंडेबल सिक्योरिटी डिपॉजिट से इन वैधानिक भुगतानों को पूरा करते हैं।',
    },
  ],
  kn: [
    {
      question: 'Byalance Employer of Record (EOR India) ಎಂದರೇನು?',
      answer:
        'ಸ್ಥಳೀಯ ಕಂಪನಿ ಸ್ಥಾಪಿಸದೆಯೇ ಅಂತರರಾಷ್ಟ್ರೀಯ ಕಂಪನಿಗಳು ಭಾರತದಲ್ಲಿ ಪೂರ್ಣಕಾಲಿಕ ಉದ್ಯೋಗಿಗಳನ್ನು ನೇಮಿಸಿಕೊಳ್ಳಲು ಮತ್ತು ವೇತನ ನೀಡಲು Byalance EOR ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಉದ್ಯೋಗ ಒಪ್ಪಂದ, ಮಾಸಿಕ ಪೇರೋಲ್ ಮತ್ತು ಶಾಸನಬದ್ಧ ತೆರಿಗೆಗಳನ್ನು Byalance ವಹಿಸಿಕೊಳ್ಳುತ್ತದೆ.',
    },
    {
      question: 'ಉದ್ಯೋಗಿಗೆ ನೇರವಾಗಿ ಪಾವತಿಸುವ ಬದಲು ಎಲ್ಲಾ ಪಾವತಿಗಳು Byalance ಮೂಲಕ ಏಕೆ ಹರಿಯಬೇಕು?',
      answer:
        'ಭಾರತೀಯ ಕಾರ್ಮಿಕ ಕಾನೂನಿನ ಪ್ರಕಾರ ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರೇ ವೇತನ ವಿತರಣೆ ಮತ್ತು PF, ESI, TDS, PT ಪಾವತಿಸಬೇಕು. ನೇರ ಪಾವತಿಯು ನಿಯಮಗಳ ಉಲ್ಲಂಘನೆಗೆ ಕಾರಣವಾಗಬಹುದು.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿನ ಉದ್ಯೋಗಿಗಳ ಕಾನೂನು ಅನುಸರಣೆಯ ಜವಾಬ್ದಾರಿ ಯಾರದು?',
      answer:
        'ನಿಮ್ಮ ಭಾರತೀಯ ನೇಮಕಾತಿಗಳ 100% ಶಾಸನಬದ್ಧ ಜವಾಬ್ದಾರಿಯನ್ನು Byalance ವಹಿಸಿಕೊಳ್ಳುತ್ತದೆ. ನಮ್ಮ ಕಾರ್ಪೊರೇಟ್ EPFO, ESIC, PT ಮತ್ತು TDS ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ ಉದ್ಯೋಗಿಗಳನ್ನು ನೋಂದಾಯಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance EOR ಅಡಿಯಲ್ಲಿ ಭಾರತದಲ್ಲಿ ಉದ್ಯೋಗಿಯನ್ನು ಆನ್‌ಬೋರ್ಡ್ ಮಾಡಲು ಎಷ್ಟು ಸಮಯ ಬೇಕು?',
      answer:
        'ಆನ್‌ಬೋರ್ಡಿಂಗ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ 3 ರಿಂದ 5 ಕೆಲಸದ ದಿನಗಳು ಬೇಕಾಗುತ್ತವೆ. MSA ಸಹಿ ಮತ್ತು ಮರುಪಾವತಿಸಬಹುದಾದ ಠೇವಣಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಒಪ್ಪಂದ, PAN/ಆಧಾರ್ ಪರಿಶೀಲನೆ ಮತ್ತು ಪೇರೋಲ್ ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಒಪ್ಪಂದ ಮುಗಿದಾಗ ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿ ಏನಾಗುತ್ತದೆ?',
      answer:
        'ಅಂತರರಾಷ್ಟ್ರೀಯ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ ವಿಳಂಬದಿಂದ ರಕ್ಷಿಸಲು 1-2 ತಿಂಗಳ CTC ಗೆ ಸಮನಾದ ಠೇವಣಿ ಇಡಲಾಗುತ್ತದೆ. ಒಪ್ಪಂದ ಮುಕ್ತಾಯವಾಗಿ F&F ಪೂರ್ಣಗೊಂಡ ನಂತರ ಅದನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ಮರುಪಾವತಿಸಲಾಗುತ್ತದೆ ಅಥವಾ ಅಂತಿಮ ಬಿಲ್‌ನಲ್ಲಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'ಗ್ರಾಹಕರ ಮಾಸಿಕ ಪಾವತಿ ತಡವಾದರೆ ಏನಾಗುತ್ತದೆ?',
      answer:
        'ಭಾರತೀಯ ಕಾನೂನಿನ ಪ್ರಕಾರ ತಿಂಗಳ 7 ರೊಳಗೆ ವೇತನ ಮತ್ತು 15 ರೊಳಗೆ PF ಪಾವತಿಸಬೇಕು. ಪಾವತಿ ವಿಳಂಬವಾದರೆ ದಂಡ ತಪ್ಪಿಸಲು ಭದ್ರತಾ ಠೇವಣಿಯನ್ನು ಬಳಸಿ ಶಾಸನಬದ್ಧ ಪಾವತಿಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance Employer of Record (EOR India) అంటే ఏమిటి?',
      answer:
        'స్థానిక కంపెనీని స్థాపించకుండానే అంతర్జాతీయ కంపెనీలు భారతదేశంలో పూర్తికాల రిమోట్ ఉద్యోగులను నియమించుకుని జీతాలు చెల్లించడానికి Byalance EOR పూర్తి చట్టపరమైన మరియు HR మౌలిక సదుపాయాలను అందిస్తుంది.',
    },
    {
      question: 'ఉద్యోగికి నేరుగా కాకుండా అన్ని చెల్లింపులు Byalance ద్వారా ఎందుకు జరగాలి?',
      answer:
        'భారత కార్మిక చట్టాల ప్రకారం చట్టబద్ధమైన యజమాని మాత్రమే జీతాలు చెల్లించి PF, ESI, TDS, PT జమ చేయాలి. నేరుగా చెల్లించడం వల్ల చట్టపరమైన ఉల్లంఘనలు తలెత్తుతాయి.',
    },
    {
      question: 'భారతదేశంలోని ఉద్యోగుల చట్టపరమైన సమ్మతి బాధ్యత ఎవరిది?',
      answer:
        'మీ భారతీయ ఉద్యోగులకు సంబంధించి 100% చట్టబద్ధమైన యజమాని బాధ్యతను Byalance తీసుకుంటుంది. మా కార్పొరేట్ EPFO, ESIC, PT మరియు TDS కోడ్‌ల కింద నమోదు చేస్తాము.',
    },
    {
      question: 'Byalance EOR కింద భారతదేశంలో ఉద్యోగిని ఆన్‌బోర్డ్ చేయడానికి ఎంత సమయం పడుతుంది?',
      answer:
        'ఆన్‌బోర్డింగ్‌కు సాధారణంగా 3 నుండి 5 పని దినాలు పడుతుంది. MSA సంతకం మరియు రీఫండబుల్ సెక్యూరిటీ డిపాజిట్ పూర్తయిన తర్వాత ఒప్పందం, PAN/ఆధార్ ధృవీకరణ మరియు పేరోల్ సిద్ధం చేస్తాము.',
    },
    {
      question: 'ఒప్పందం ముగిసినప్పుడు రీఫండబుల్ సెక్యూరిటీ డిపాజిట్ ఏమవుతుంది?',
      answer:
        'అంతర్జాతీయ వైర్ ఆలస్యాల నుండి రక్షణగా 1-2 నెలల CTC డిపాజిట్ ఉంటుంది. ఒప్పందం ముగిసి F&F పూర్తయిన తర్వాత దీనిని పూర్తిగా తిరిగి చెల్లిస్తాము లేదా తుది బిల్లులో సర్దుబాటు చేస్తాము.',
    },
    {
      question: 'క్లయింట్ నెలవారీ చెల్లింపు ఆలస్యమైతే ఏమి జరుగుతుంది?',
      answer:
        'భారత చట్టాల ప్రకారం 7వ తేదీలోపు జీతాలు మరియు 15వ తేదీలోపు PF జమ చేయాలి. చెల్లింపు ఆలస్యమైతే జరిమానాలు రాకుండా సెక్యూరిటీ డిపాజిట్ ద్వారా ఆ చెల్లింపులు పూర్తి చేస్తాము.',
    },
  ],
  mr: [
    {
      question: 'Byalance Employer of Record (EOR India) म्हणजे काय?',
      answer:
        'भारतात स्थानिक कंपनी स्थापन न करता आंतरराष्ट्रीय कंपन्यांना पूर्णवेळ रिमोट कर्मचारी नियुक्त करण्यासाठी आणि पगार देण्यासाठी Byalance EOR संपूर्ण कायदेशीर आणि HR सेवा देते.',
    },
    {
      question: 'कर्मचाऱ्याला थेट पेमेंट करण्याऐवजी सर्व देयके Byalance मार्फत का व्हावीत?',
      answer:
        'भारतीय कामगार कायद्यांनुसार कायदेशीर नियोक्त्यानेच पगार वाटप आणि PF, ESI, TDS, PT भरणे आवश्यक असते. थेट पेमेंटमुळे कायदेशीर जोखीम निर्माण होते.',
    },
    {
      question: 'भारतातील कर्मचाऱ्यांच्या कायदेशीर पालनाची जबाबदारी कोणाची असते?',
      answer:
        'तुमच्या भारतीय कर्मचाऱ्यांसाठी 100% वैधानिक नियोक्ता जबाबदारी Byalance घेते. आम्ही कर्मचाऱ्यांची नोंदणी आमच्या कॉर्पोरेट EPFO, ESIC, PT आणि TDS कोड अंतर्गत करतो.',
    },
    {
      question: 'Byalance EOR अंतर्गत भारतात कर्मचारी ऑनबोर्ड करण्यासाठी किती वेळ लागतो?',
      answer:
        'ऑनबोर्डिंगसाठी साधारणपणे 3 ते 5 कामकाजाचे दिवस लागतात. MSA स्वाक्षरी आणि रिफंडेबल सिक्युरिटी डिपॉझिट पूर्ण झाल्यावर करार, PAN/आधार पडताळणी आणि पेरोल प्रोफाइल तयार केले जाते.',
    },
    {
      question: 'करार संपल्यावर रिफंडेबल सिक्युरिटी डिपॉझिटचे काय होते?',
      answer:
        'आंतरराष्ट्रीय वायर विलंबापासून संरक्षणासाठी 1-2 महिन्यांच्या CTC इतकी रक्कम ठेवली जाते. करार संपल्यावर आणि अंतिम सेटलमेंट (F&F) पूर्ण झाल्यावर ती पूर्णपणे परत केली जाते किंवा अंतिम बिलात समायोजित केली जाते.',
    },
    {
      question: 'ग्राहकाचे मासिक पेमेंट उशिरा झाले तर काय होते?',
      answer:
        'भारतीय कायद्यानुसार 7 तारखेपर्यंत पगार आणि 15 तारखेपर्यंत PF भरणे अनिवार्य आहे. पेमेंटला उशीर झाल्यास दंड टाळण्यासाठी रिफंडेबल सिक्युरिटी डिपॉझिटमधून ही देयके पूर्ण केली जातात.',
    },
  ],
  ta: [
    {
      question: 'Byalance Employer of Record (EOR India) என்றால் என்ன?',
      answer:
        'இந்தியாவில் உள்ளூர் நிறுவனம் தொடங்காமல் வெளிநாட்டு நிறுவனங்கள் முழுநேர ஊழியர்களைச் சட்டப்பூர்வமாக நியமித்துச் சம்பளம் வழங்க Byalance EOR முழுமையான சட்ட மற்றும் HR சேவையை வழங்குகிறது.',
    },
    {
      question: 'ஊழியருக்கு நேரடியாக இல்லாமல் அனைத்துக் கட்டணங்களும் ஏன் Byalance வழியாகச் செல்ல வேண்டும்?',
      answer:
        'இந்தியத் தொழிலாளர் சட்டங்களின்படி, சட்டப்பூர்வ நிறுவனமே சம்பளம் வழங்கி PF, ESI, TDS, PT செலுத்த வேண்டும். நேரடிப் பணம் செலுத்துதல் சட்ட சிக்கல்களை உருவாக்கும்.',
    },
    {
      question: 'இந்திய ஊழியர்களுக்கான சட்ட இணக்கப் பொறுப்பை யார் ஏற்றுக்கொள்கிறார்கள்?',
      answer:
        'உங்கள் இந்திய ஊழியர்களுக்கான 100% சட்டப்பூர்வப் பொறுப்பை Byalance ஏற்கிறது. எங்கள் கார்ப்பரேட் EPFO, ESIC, PT மற்றும் TDS குறியீடுகளின் கீழ் அவர்களைப் பதிவு செய்கிறோம்.',
    },
    {
      question: 'Byalance EOR கீழ் இந்தியாவில் ஒரு ஊழியரை ஆன்போர்டு செய்ய எவ்வளவு நேரம் ஆகும்?',
      answer:
        'ஆன்போர்டிங் செய்ய பொதுவாக 3 முதல் 5 வேலை நாட்கள் ஆகும். MSA கையொப்பம் மற்றும் திருப்பியளிக்கக்கூடிய பாதுகாப்பு வைப்புத்தொகை முடிந்தவுடன் ஒப்பந்தம், PAN/ஆதார் சரிபார்ப்பு மற்றும் பேரோல் அமைக்கப்படும்.',
    },
    {
      question: 'ஒப்பந்தம் முடிவடையும் போது பாதுகாப்பு வைப்புத்தொகைக்கு என்ன ஆகும்?',
      answer:
        'சர்வதேச பணப் பரிமாற்ற தாமதங்களைச் சமாளிக்க 1-2 மாத CTC வைப்புத்தொகை வைக்கப்படுகிறது. ஒப்பந்தம் முடிந்து F&F நிறைவடைந்ததும் அது முழுமையாகத் திருப்பித் தரப்படும் அல்லது இறுதி பில்லில் சரிசெய்யப்படும்.',
    },
    {
      question: 'வாடிக்கையாளரின் மாதாந்திரக் கட்டணம் தாமதமானால் என்ன ஆகும்?',
      answer:
        'இந்தியச் சட்டப்படி 7-ஆம் தேதிக்குள் சம்பளமும் 15-ஆம் தேதிக்குள் PF-ம் செலுத்தப்பட வேண்டும். கட்டணம் தாமதமானால் அபராதத்தைத் தவிர்க்க பாதுகாப்பு வைப்புத்தொகையிலிருந்து அவை செலுத்தப்படும்.',
    },
  ],
};

export const procurementFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: procurementFAQs,
  hi: [
    {
      question: 'Byalance प्रोक्योरमेंट और इम्पोर्ट अनुपालन सेवा क्या है?',
      answer:
        'Byalance अपनी भारतीय व्यावसायिक संस्था के माध्यम से भारत के बाहर से उत्पाद खरीदकर आयात करता है, और एक पारदर्शी सेवा शुल्क लेकर भारतीय स्टार्टअप्स, R&D प्रयोगशालाओं, निर्माताओं और MSMEs को डिलीवर करता है। हम विदेशी सप्लायर भुगतान, कस्टम्स निकासी, HSN वर्गीकरण और GST टैक्स चालान संभालते हैं।',
    },
    {
      question: 'उत्पाद खरीद (Procurement) प्रक्रिया कैसे काम करती है?',
      answer:
        'यह 6 आसान चरणों में काम करती है: 1. आप उत्पाद लिंक, BOM या पार्ट नंबर साझा करते हैं। 2. हम लैंडेड लागत और अपने शुल्क सहित INR में अंतिम कोटेशन भेजते हैं। 3. आप अनुमोदन कर INR में भुगतान करते हैं। 4. हम अपने व्यवसाय के माध्यम से विदेश से खरीदकर आयात करते हैं। 5. हम कस्टम्स निकासी, HSN वर्गीकरण और इम्पोर्ट ड्यूटी संभालते हैं। 6. वैध GST टैक्स चालान के साथ भारत में आपके द्वार पर डिलीवरी होती है।',
    },
    {
      question: 'क्या मुझे IEC (Import Export Code) या पूर्व आयात अनुभव की आवश्यकता है?',
      answer:
        'नहीं। किसी पूर्व आयात अनुभव या IEC की आवश्यकता नहीं है। Byalance अपने स्वयं के व्यवसाय और IEC के तहत सामान खरीदकर आयात करता है और कस्टम्स व कूरियर प्रक्रिया पूरी कर आपके पते पर डिलीवर करता है।',
    },
    {
      question: 'क्या मैं आयातित उत्पादों पर GST इनपुट टैक्स क्रेडिट (ITC) का दावा कर सकता हूं?',
      answer:
        'हां! जब आप Byalance के माध्यम से खरीदते हैं, तो हम सभी विवरणों सहित वैध GST टैक्स चालान देते हैं। इससे आपका व्यवसाय चालान के GST हिस्से पर 100% इनपुट टैक्स क्रेडिट (ITC) का दावा कर सकता है।',
    },
    {
      question: 'Byalance किन प्लेटफॉर्म या सप्लायर्स से खरीद कर सकता है?',
      answer:
        'हम अमेरिका, यूरोप, जापान, चीन, ताइवान और दुनिया भर के वैश्विक इलेक्ट्रॉनिक्स व औद्योगिक सप्लायर प्लेटफॉर्म, अंतरराष्ट्रीय OEMs और विशेषज्ञ घटक निर्माताओं से खरीद कर सकते हैं।',
    },
    {
      question: 'यह प्रोक्योरमेंट सेवा किनके लिए बनाई गई है?',
      answer:
        'यह सेवा भारतीय स्टार्टअप्स, R&D लैब्स, रोबोटिक्स कंपनियों, इलेक्ट्रॉनिक्स फर्मों, निर्माताओं, इंडस्ट्रियल ऑटोमेशन कंपनियों, विश्वविद्यालयों, इंजीनियरिंग टीमों और MSMEs के लिए विशेष रूप से बनाई गई है।',
    },
    {
      question: 'Byalance किस प्रकार के उत्पाद और सामान आयात करता है?',
      answer:
        'Byalance केवल 100% वैध, कस्टम्स-अनुपालित वस्तुएं आयात करता है, जिनमें सेंसर और मॉड्यूल, इलेक्ट्रॉनिक्स (ICs, माइक्रोकंट्रोलर, PCBs), STEM किट, मशीनरी पार्ट्स, रोबोटिक्स व AI उत्पाद, हार्डवेयर टूल्स और DGFT व भारतीय कस्टम्स नियमों के अनुसार ड्रोन व UAV पुर्जे शामिल हैं।',
    },
    {
      question: 'कस्टम ड्यूटी, फॉरेक्स रूपांतरण और शिपिंग कैसे संभाले जाते हैं?',
      answer:
        'Byalance सटीक HSN कस्टम ड्यूटी दरों की गणना करता है, RBI/FEMA दिशानिर्देशों के अनुरूप विदेशी मुद्रा रूपांतरण संभालता है, भारतीय बंदरगाहों पर कस्टम्स दस्तावेज पूरे करता है और पूरी पारदर्शिता के साथ आपके परिसर में डिलीवर करता है।',
    },
  ],
  kn: [
    {
      question: 'Byalance ಪ್ರೊಕ್ಯೂರ್‌ಮೆಂಟ್ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಸೇವೆ ಎಂದರೇನು?',
      answer:
        'Byalance ತನ್ನದೇ ಭಾರತೀಯ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತದೆ, ಮತ್ತು ಪಾರದರ್ಶಕ ಶುಲ್ಕದೊಂದಿಗೆ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ತಯಾರಕರು ಹಾಗೂ MSMEಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ. ವಿದೇಶಿ ಪಾವತಿ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, HSN ವರ್ಗೀಕರಣ ಮತ್ತು GST ಇನ್‌ವಾಯ್ಸ್ ಅನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಉತ್ಪನ್ನ ಖರೀದಿ ಪ್ರಕ್ರಿಯೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
      answer:
        '6 ಸರಳ ಹಂತಗಳು: 1. ನೀವು ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಳ್ಳುತ್ತೀರಿ. 2. ನಾವು ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಮತ್ತು ನಮ್ಮ ಶುಲ್ಕ ಒಳಗೊಂಡ INR ಕೋಟ್ ಕಳುಹಿಸುತ್ತೇವೆ. 3. ನೀವು ಅನುಮೋದಿಸಿ INR ನಲ್ಲಿ ಪಾವತಿಸುತ್ತೀರಿ. 4. ನಾವು ನಮ್ಮ ಸಂಸ್ಥೆಯ ಮೂಲಕ ವಿದೇಶದಿಂದ ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತೇವೆ. 5. ಕಸ್ಟಮ್ಸ್, HSN ಮತ್ತು ಸುಂಕವನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ. 6. ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'ನನಗೆ IEC (Import Export Code) ಅಥವಾ ಆಮದು ಅನುಭವ ಅಗತ್ಯವಿದೆಯೇ?',
      answer:
        'ಇಲ್ಲ. ಯಾವುದೇ ಆಮದು ಅನುಭವ ಅಥವಾ IEC ಅಗತ್ಯವಿಲ್ಲ. Byalance ತನ್ನದೇ ಸಂಸ್ಥೆ ಮತ್ತು IEC ಮೂಲಕ ಸರಕುಗಳನ್ನು ಆಮದು ಮಾಡಿ, ಕಸ್ಟಮ್ಸ್ ಹಾಗೂ ಕೊರಿಯರ್ ಪ್ರಕ್ರಿಯೆಗಳನ್ನು ಮುಗಿಸಿ ನಿಮ್ಮ ವಿಳಾಸಕ್ಕೆ ತಲುಪಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಆಮದು ಮಾಡಿದ ಉತ್ಪನ್ನಗಳ ಮೇಲೆ GST ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಪಡೆಯಬಹುದೇ?',
      answer:
        'ಹೌದು! ನೀವು Byalance ಮೂಲಕ ಖರೀದಿಸಿದಾಗ ನಾವು ಸಂಪೂರ್ಣ ವಿವರಗಳೊಂದಿಗೆ ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ ನೀಡುತ್ತೇವೆ. ಇದರಿಂದ ನಿಮ್ಮ ಸಂಸ್ಥೆಯು 100% ITC ಕ್ಲೈಮ್ ಮಾಡಬಹುದು.',
    },
    {
      question: 'Byalance ಯಾವ ವೇದಿಕೆಗಳು ಅಥವಾ ಪೂರೈಕೆದಾರರಿಂದ ಖರೀದಿಸಬಹುದು?',
      answer:
        'US, ಯುರೋಪ್, ಜಪಾನ್, ಚೀನಾ, ತೈವಾನ್ ಸೇರಿದಂತೆ ಪ್ರಪಂಚದಾದ್ಯಂತದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಕೈಗಾರಿಕಾ ಪೂರೈಕೆದಾರ ವೇದಿಕೆಗಳು ಹಾಗೂ ಅಂತರರಾಷ್ಟ್ರೀಯ OEMಗಳಿಂದ ನಾವು ಖರೀದಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಈ ಖರೀದಿ ಸೇವೆ ಯಾರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ?',
      answer:
        'ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ರೋಬೋಟಿಕ್ಸ್ ಕಂಪನಿಗಳು, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸಂಸ್ಥೆಗಳು, ತಯಾರಕರು, ಕೈಗಾರಿಕಾ ಆಟೋಮೇಷನ್ ಕಂಪನಿಗಳು, ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು, ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡಗಳು ಮತ್ತು MSMEಗಳಿಗಾಗಿ ಇದನ್ನು ವಿಶೇಷವಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ರೀತಿಯ ಉತ್ಪನ್ನಗಳನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ?',
      answer:
        'Byalance ಕೇವಲ 100% ಕಾನೂನುಬದ್ಧ, ಕಸ್ಟಮ್ಸ್-ಅನುಮೋದಿತ ವಸ್ತುಗಳನ್ನು ಮಾತ್ರ ಆಮದು ಮಾಡುತ್ತದೆ: ಸೆನ್ಸಾರ್‌ಗಳು ಮತ್ತು ಮಾಡ್ಯೂಲ್‌ಗಳು, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ (ICs, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, PCBs), STEM ಕಿಟ್‌ಗಳು, ಯಂತ್ರೋಪಕರಣ ಭಾಗಗಳು, ರೋಬೋಟಿಕ್ಸ್ & AI ಉತ್ಪನ್ನಗಳು, ಹಾರ್ಡ್‌ವೇರ್ ಉಪಕರಣಗಳು ಮತ್ತು DGFT ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟ ಡ್ರೋನ್/UAV ಬಿಡಿಭಾಗಗಳು.',
    },
    {
      question: 'ಕಸ್ಟಮ್ಸ್ ಸುಂಕ, ಫೊರೆಕ್ಸ್ ಮತ್ತು ಶಿಪ್ಪಿಂಗ್ ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ?',
      answer:
        'Byalance ನಿಖರ HSN ಸುಂಕ ದರಗಳನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತದೆ, RBI/FEMA ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ ಫೊರೆಕ್ಸ್ ವರ್ಗಾವಣೆ ಮಾಡಿ, ಭಾರತೀಯ ಬಂದರುಗಳಲ್ಲಿ ಕಸ್ಟಮ್ಸ್ ದಾಖಲೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಪಾರದರ್ಶಕವಾಗಿ ತಲುಪಿಸುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి సేవ అంటే ఏమిటి?',
      answer:
        'Byalance తన స్వంత భారతీయ వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేస్తుంది, మరియు పారదర్శక సర్వీస్ ఫీజుతో భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, తయారీదారులు మరియు MSMEలకు డెలివరీ చేస్తుంది. విదేశీ చెల్లింపులు, కస్టమ్స్ క్లియరెన్స్, HSN వర్గీకరణ మరియు GST ఇన్వాయిస్ మేము నిర్వహిస్తాము.',
    },
    {
      question: 'ప్రొడక్ట్ ప్రోక్యూర్మెంట్ ప్రక్రియ ఎలా పనిచేస్తుంది?',
      answer:
        '6 సులువైన దశల్లో పనిచేస్తుంది: 1. మీరు ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ పంపండి. 2. ల్యాండెడ్ ఖర్చు మరియు మా ఫీజుతో INR కోట్ పంపుతాము. 3. మీరు ఆమోదించి INR లో చెల్లిస్తారు. 4. మేము మా సంస్థ ద్వారా విదేశాల నుండి కొనుగోలు చేసి దిగుమతి చేస్తాము. 5. కస్టమ్స్ క్లియరెన్స్, HSN మరియు డ్యూటీ మేము చూసుకుంటాము. 6. చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో మీ డోర్‌స్టెప్‌కు డెలివరీ అవుతుంది.',
    },
    {
      question: 'నాకు IEC (Import Export Code) లేదా ముందస్తు దిగుమతి అనుభవం అవసరమా?',
      answer:
        'అవసరం లేదు. ముందస్తు అనుభవం లేదా IEC లేకుండానే Byalance తన స్వంత వ్యాపార సంస్థ మరియు IEC ద్వారా వస్తువులను దిగుమతి చేసి కస్టమ్స్ & కొరియర్ ప్రక్రియలు పూర్తి చేసి మీ వద్దకు చేర్చుతుంది.',
    },
    {
      question: 'దిగుమతి చేసుకున్న వస్తువులపై GST ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) క్లెయిమ్ చేయవచ్చా?',
      answer:
        'అవును! Byalance ద్వారా కొనుగోలు చేసినప్పుడు పూర్తి వివరాలతో కూడిన చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్ ఇస్తాము. దీని ద్వారా మీ వ్యాపారం 100% ITC క్లెయిమ్ చేసుకోవచ్చు.',
    },
    {
      question: 'Byalance ఏ ప్లాట్‌ఫారమ్‌లు లేదా సరఫరాదారుల నుండి కొనుగోలు చేయగలదు?',
      answer:
        'US, యూరప్, జపాన్, చైనా, తైవాన్ మరియు ఇతర దేశాలలోని గ్లోబల్ ఎలక్ట్రానిక్స్ & ఇండస్ట్రియల్ సప్లయర్ ప్లాట్‌ఫారమ్‌లు, OEMల నుండి మేము కొనుగోలు చేస్తాము.',
    },
    {
      question: 'ఈ ప్రోక్యూర్మెంట్ సేవ ఎవరి కోసం రూపొందించబడింది?',
      answer:
        'భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, రోబోటిక్స్ కంపెనీలు, ఎలక్ట్రానిక్స్ సంస్థలు, తయారీదారులు, ఇండస్ట్రియల్ ఆటోమేషన్ కంపెనీలు, యూనివర్సిటీలు, ఇంజనీరింగ్ టీమ్‌లు మరియు MSMEల కోసం ప్రత్యేకంగా నిర్మించబడింది.',
    },
    {
      question: 'Byalance ఏ రకమైన ఉత్పత్తులను దిగుమతి చేస్తుంది?',
      answer:
        'Byalance 100% చట్టబద్ధమైన, కస్టమ్స్-సమ్మతి గల వస్తువులను మాత్రమే దిగుమతి చేస్తుంది: సెన్సార్లు & మాడ్యూల్స్, ఎలక్ట్రానిక్స్ (ICs, మైక్రోకంట్రోలర్లు, PCBs), STEM కిట్లు, మెషినరీ పార్ట్స్, రోబోటిక్స్ & AI ఉత్పత్తులు, హార్డ్‌వేర్ టూల్స్ మరియు DGFT నిబంధనలకు లోబడి డ్రోన్/UAV భాగాలు.',
    },
    {
      question: 'కస్టమ్స్ డ్యూటీ, ఫారెక్స్ మార్పిడి మరియు షిప్పింగ్ ఎలా నిర్వహిస్తారు?',
      answer:
        'Byalance ఖచ్చితమైన HSN కస్టమ్స్ డ్యూటీని లెక్కించి, RBI/FEMA నిబంధనల ప్రకారం ఫారెక్స్ చెల్లింపులు చేసి, భారతీయ పోర్టులలో కస్టమ్స్ క్లియరెన్స్ పూర్తి చేసి పారదర్శకంగా డెలివరీ చేస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'Byalance प्रोक्युअरमेंट आणि आयात अनुपालन सेवा काय आहे?',
      answer:
        'Byalance स्वतःच्या भारतीय व्यावसायिक संस्थेद्वारे भारताबाहेरून उत्पादने खरेदी करून आयात करते आणि पारदर्शक सेवा शुल्क आकारून भारतीय स्टार्टअप्स, R&D प्रयोगशाळा, उत्पादक व MSMEs ना पोहोचवते. परदेशी पेमेंट, कस्टम्स क्लिअरन्स, HSN वर्गीकरण आणि GST टॅक्स इनव्हॉइस आम्ही हाताळतो.',
    },
    {
      question: 'उत्पादन खरेदी प्रक्रिया कशी कार्य करते?',
      answer:
        'ही 6 सोप्या टप्प्यांत कार्य करते: 1. तुम्ही उत्पादनाची लिंक, BOM किंवा पार्ट नंबर शेअर करता. 2. आम्ही लँडेड खर्च व आमच्या शुल्कासह INR कोटेशन पाठवतो. 3. तुम्ही मंजुरी देऊन INR मध्ये भरणा करता. 4. आम्ही आमच्या व्यवसायाद्वारे परदेशातून खरेदी व आयात करतो. 5. आम्ही कस्टम्स क्लिअरन्स, HSN आणि आयात शुल्क हाताळतो. 6. वैध GST टॅक्स इनव्हॉइससह भारतात तुमच्या दारात डिलिव्हरी होते.',
    },
    {
      question: 'मला IEC (Import Export Code) किंवा पूर्वीच्या आयात अनुभवाची गरज आहे का?',
      answer:
        'नाही. कोणत्याही आयात अनुभवाची किंवा IEC ची आवश्यकता नाही. Byalance स्वतःच्या व्यवसायाद्वारे आणि IEC अंतर्गत वस्तू आयात करून कस्टम्स व कुरियर प्रक्रिया पूर्ण करून तुमच्या दारापर्यंत पोहोचवते.',
    },
    {
      question: 'मी आयात केलेल्या उत्पादनांवर GST इनपुट टॅक्स क्रेडिट (ITC) क्लेम करू शकतो का?',
      answer:
        'होय! तुम्ही Byalance द्वारे खरेदी करता तेव्हा आम्ही सर्व तपशीलांसह वैध GST टॅक्स इनव्हॉइस देतो. यामुळे तुमचा व्यवसाय GST भागावर 100% ITC क्लेम करू शकतो.',
    },
    {
      question: 'Byalance कोणत्या प्लॅटफॉर्म किंवा पुरवठादारांकडून खरेदी करू शकते?',
      answer:
        'आम्ही अमेरिका, युरोप, जपान, चीन, तैवान आणि जगभरातील इलेक्ट्रॉनिक्स व औद्योगिक पुरवठादार प्लॅटफॉर्म आणि आंतरराष्ट्रीय OEMs कडून खरेदी करतो.',
    },
    {
      question: 'ही खरेदी सेवा कोणासाठी तयार करण्यात आली आहे?',
      answer:
        'भारतीय स्टार्टअप्स, R&D लॅब्स, रोबोटिक्स कंपन्या, इलेक्ट्रॉनिक्स कंपन्या, उत्पादक, इंडस्ट्रियल ऑटोमेशन कंपन्या, विद्यापीठे, इंजिनिअरिंग टीम्स आणि MSMEs साठी ही सेवा खास तयार केली आहे.',
    },
    {
      question: 'Byalance कोणत्या प्रकारची उत्पादने आयात करते?',
      answer:
        'Byalance केवळ 100% कायदेशीर व कस्टम्स-अनुपालन वस्तू आयात करते, ज्यात सेन्सर्स व मॉड्यूल्स, इलेक्ट्रॉनिक्स (ICs, मायक्रोकंट्रोलर, PCBs), STEM किट्स, मशीनरी भाग, रोबोटिक्स व AI उत्पादने, हार्डवेअर टूल्स आणि DGFT नियमांनुसार ड्रोन व UAV सुटे भाग समाविष्ट आहेत.',
    },
    {
      question: 'कस्टम्स ड्युटी, फॉरेक्स रूपांतरण आणि शिपिंग कसे हाताळले जाते?',
      answer:
        'Byalance अचूक HSN ड्युटी मोजते, RBI/FEMA नियमांनुसार परकीय चलन पेमेंट करते, भारतीय बंदरांवर कस्टम्स कागदपत्रे पूर्ण करते आणि पूर्ण पारदर्शकतेसह तुमच्या पत्त्यावर डिलिव्हरी करते.',
    },
  ],
  ta: [
    {
      question: 'Byalance கொள்முதல் மற்றும் இறக்குமதி இணக்க சேவை என்றால் என்ன?',
      answer:
        'Byalance தனது சொந்த இந்திய வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து பொருட்களை வாங்கி இறக்குமதி செய்து, வெளிப்படையான சேவைக் கட்டணத்துடன் இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் MSMEகளுக்கு வழங்குகிறது. வெளிநாட்டு சப்ளையர் கட்டணம், சுங்க அனுமதி, HSN வகைப்பாடு மற்றும் GST வரி இன்வாய்ஸை நாங்கள் கையாளுகிறோம்.',
    },
    {
      question: 'பொருள் கொள்முதல் செயல்முறை எவ்வாறு செயல்படுகிறது?',
      answer:
        'இது 6 எளிய படிகளில் செயல்படுகிறது: 1. தயாரிப்பு லிங்க், BOM அல்லது பகுதி எண்ணைப் பகிரவும். 2. இறக்குமதி செலவு மற்றும் எங்கள் கட்டணத்துடன் INR விலையை அனுப்புவோம். 3. ஒப்புக்கொண்டு INR இல் செலுத்துங்கள். 4. எங்கள் நிறுவனம் மூலம் வெளிநாட்டிலிருந்து வாங்கி இறக்குமதி செய்வோம். 5. சுங்க அனுமதி, HSN வகைப்பாடு மற்றும் வரியை நாங்கள் கையாளுவோம். 6. செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் உங்கள் வீட்டு வாசலில் விநியோகம் செய்யப்படும்.',
    },
    {
      question: 'எனக்கு IEC (Import Export Code) அல்லது முன் இறக்குமதி அனுபவம் தேவையா?',
      answer:
        'தேவையில்லை. எந்த முன் அனுபவமோ IEC-யோ தேவையில்லை. Byalance தனது சொந்த வணிக நிறுவனம் மற்றும் IEC மூலம் பொருட்களை இறக்குமதி செய்து சுங்கம் மற்றும் கூரியர் பணிகளை முடித்து உங்கள் வாசலில் சேர்க்கிறது.',
    },
    {
      question: 'இறக்குமதி செய்யப்பட்ட பொருட்களுக்கு GST உள்ளீட்டு வரி வரவு (ITC) பெற முடியுமா?',
      answer:
        'ஆம்! Byalance மூலம் வாங்கும்போது முழுமையான விவரங்களுடன் கூடிய செல்லுபடியாகும் GST வரி இன்வாய்ஸை வழங்குகிறோம். இதன் மூலம் உங்கள் நிறுவனம் GST பகுதிக்கு 100% ITC பெற முடியும்.',
    },
    {
      question: 'Byalance எந்த தளங்கள் அல்லது சப்ளையர்களிடமிருந்து வாங்க முடியும்?',
      answer:
        'அமெரிக்கா, ஐரோப்பா, ஜப்பான், சீனா, தைவான் உள்ளிட்ட உலகளாவிய எலக்ட்ரானிக்ஸ் மற்றும் தொழில்துறை விநியோகஸ்தர் தளங்கள் மற்றும் OEMகளிடமிருந்து நாங்கள் வாங்குகிறோம்.',
    },
    {
      question: 'இந்தக் கொள்முதல் சேவை யாருக்காக வடிவமைக்கப்பட்டுள்ளது?',
      answer:
        'இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், ரோபாட்டிக்ஸ் நிறுவனங்கள், எலக்ட்ரானிக்ஸ் நிறுவனங்கள், உற்பத்தியாளர்கள், தொழில்துறை ஆட்டோமேஷன் நிறுவனங்கள், பல்கலைக்கழகங்கள், பொறியியல் குழுக்கள் மற்றும் MSMEகளுக்காக இது உருவாக்கப்பட்டுள்ளது.',
    },
    {
      question: 'Byalance எந்த வகையான பொருட்களை இறக்குமதி செய்கிறது?',
      answer:
        'Byalance 100% சட்டப்பூர்வமான, சுங்க விதிகளுக்கு உட்பட்ட பொருட்களை மட்டுமே இறக்குமதி செய்கிறது: சென்சார்கள் & மாட்யூல்கள், எலக்ட்ரானிக்ஸ் (ICs, மைக்ரோகண்ட்ரோலர்கள், PCBs), STEM கிட்கள், இயந்திர பாகங்கள், ரோபாட்டிக்ஸ் & AI பொருட்கள், வன்பொருள் கருவிகள் மற்றும் DGFT விதிகளின்படி ட்ரோன்/UAV பாகங்கள்.',
    },
    {
      question: 'சுங்க வரி, அந்நிய செலாவணி மாற்றம் மற்றும் கப்பல் போக்குவரத்து எவ்வாறு கையாளப்படுகின்றன?',
      answer:
        'Byalance சரியான HSN சுங்க வரி விகிதங்களைக் கணக்கிட்டு, RBI/FEMA விதிகளின்படி அந்நிய செலாவணி பரிமாற்றம் செய்து, இந்திய துறைமுகங்களில் சுங்க ஆவணங்களை முடித்து வெளிப்படையாக விநியோகிக்கிறது.',
    },
  ],
};

const faqMap: Record<FAQCategory, Record<FAQLanguage, FAQItem[]>> = {
  home: homeFAQsByLang,
  gst: gstFAQsByLang,
  itr: itrFAQsByLang,
  tds: tdsFAQsByLang,
  payroll: payrollFAQsByLang,
  accounting: accountingFAQsByLang,
  eor: eorFAQsByLang,
  procurement: procurementFAQsByLang,
};

export function getLocalizedFAQs(category: FAQCategory, lang: string): FAQItem[] {
  const safeLang: FAQLanguage =
    lang === 'hi' || lang === 'kn' || lang === 'te' || lang === 'mr' || lang === 'ta'
      ? lang
      : 'en';
  return faqMap[category]?.[safeLang] || faqMap[category].en;
}

export function getLocalizedFAQTitle(category: FAQCategory, lang: string): string {
  const safeLang: FAQLanguage =
    lang === 'hi' || lang === 'kn' || lang === 'te' || lang === 'mr' || lang === 'ta'
      ? lang
      : 'en';
  return faqTitles[category]?.[safeLang] || faqTitles[category].en;
}
