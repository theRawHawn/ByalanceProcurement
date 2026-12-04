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
        'Byalance सहायक अकाउंटिंग और बुककीपिंग, GST फाइलिंग और अनुपालन, TDS प्रबंधन, आयकर रिटर्न (ITR) फाइलिंग, पेरोल प्रोसेसिंग और Employer of Record (EOR India) के सहयोग से एंड-टू-एंड ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन सेवाएं प्रदान करता है। हम बेंगलुरु, कर्नाटक स्थित अपने केंद्र से पूरे भारत और वैश्विक ग्राहकों को सेवा देते हैं।',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्योरमेंट और अन्य सेवाओं के लिए कोटेशन कैसे देता है?',
      answer:
        'ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन के लिए, बस उत्पाद लिंक, BOM या पार्ट नंबर साझा करें और INR में विस्तृत कोटेशन प्राप्त करें जिसमें सप्लायर लागत, फॉरेक्स ट्रांसफर, कस्टम ड्यूटी, शिपिंग, हमारा सेवा शुल्क और 100% अनुपालित GST टैक्स चालान शामिल हो। सहायक अकाउंटिंग, GST, TDS, पेरोल और EOR सेवाओं का कोटेशन आपकी व्यावसायिक आवश्यकताओं के आधार पर व्हाट्सएप या परामर्श के माध्यम से पारदर्शी रूप से दिया जाता है।',
    },
    {
      question: 'क्या Byalance खरीद और अनुपालन कार्य ऑनलाइन संभालता है?',
      answer:
        'हां। Byalance एक डिजिटल-फर्स्ट प्रोक्योरमेंट और बिजनेस अनुपालन भागीदार है। आप व्हाट्सएप, ईमेल या सुरक्षित फोल्डर के माध्यम से उत्पाद लिंक, BOM या अनुपालन दस्तावेज साझा करते हैं और हमारी विशेषज्ञ संचालन टीम बिना किसी शारीरिक कार्यालय दौरे के वैश्विक सोर्सिंग, कस्टम निकासी, मिलान, फाइलिंग, पेरोल और EOR संभालती है।',
    },
    {
      question: 'Byalance किन शहरों और देशों में सेवाएं देता है?',
      answer:
        'बेंगलुरु (कर्नाटक) में मुख्यालय के साथ, Byalance पूरे भारत (मुंबई, दिल्ली एनसीआर, हैदराबाद, चेन्नई, पुणे और टियर 2/3 शहर) के साथ-साथ भारत में EOR या खरीद चाहने वाले अमेरिका, ब्रिटेन, यूरोप, यूएई, सिंगापुर और अन्य देशों के अंतरराष्ट्रीय ग्राहकों को भी सेवा देता है। सभी फाइलिंग आधिकारिक पोर्टल (GSTN, Income Tax Portal, EPFO, TRACES, Customs) पर ऑनलाइन होती हैं।',
    },
    {
      question: 'क्या Byalance मेरे स्टार्टअप की अकाउंटिंग, पेरोल और प्रोक्योरमेंट संभाल सकता है?',
      answer:
        'बिल्कुल। Byalance स्टार्टअप्स, हार्डवेयर इनोवेटर्स, R&D प्रयोगशालाओं और बढ़ते SMEs के लिए विशेषज्ञ है। हम शुरुआत से खाते सेट करते हैं, GST/TDS पंजीकरण, मासिक पेरोल, EOR द्वारा कानूनी नियुक्ति और कस्टम निकासी के साथ वैश्विक पुर्जों या घटकों की खरीद संभालते हैं ताकि आप प्रशासनिक बाधाओं के बजाय विस्तार पर ध्यान केंद्रित कर सकें।',
    },
    {
      question: 'Byalance Employer of Record (EOR India) कैसे काम करता है?',
      answer:
        'Byalance EOR विदेशी स्टार्टअप्स और वैश्विक कंपनियों को बिना स्थानीय इकाई खोले भारत में कानूनी रूप से रिमोट कर्मचारी नियुक्त करने की सुविधा देता है। हम अपनी कॉर्पोरेट इकाई के तहत रोजगार अनुबंध प्रबंधित करते हैं, INR में मासिक पेरोल चलाते हैं, वैधानिक PF, ESI, TDS व PT जमा करते हैं और $89/कर्मचारी/माह के निश्चित शुल्क पर HR अनुपालन संभालते हैं।',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन कैसे काम करता है?',
      answer:
        'Byalance अपनी भारतीय व्यावसायिक इकाई के माध्यम से भारत के बाहर से उत्पाद खरीदकर आयात करता है। भारतीय स्टार्टअप्स और R&D लैब्स किसी भी वैश्विक सप्लायर का उत्पाद लिंक, BOM या पार्ट नंबर साझा करते हैं, और हम लैंडेड लागत व सेवा शुल्क सहित कुल INR कोटेशन देते हैं, फॉरेक्स भुगतान व कस्टम्स निकासी संभालते हैं और इनपुट टैक्स क्रेडिट (ITC) के लिए वैध GST टैक्स चालान के साथ आपके द्वार पर डिलीवरी करते हैं।',
    },
    {
      question: 'क्या Byalance Tally, Zoho या QuickBooks के साथ काम करता है?',
      answer:
        'हां। Byalance Tally Prime, Zoho Books, QuickBooks Online और Excel सेटअप के साथ सहजता से काम करता है। हम आपकी मौजूदा प्रणाली के अनुरूप काम करते हैं या बिना किसी अतिरिक्त शुल्क के आपके व्यवसाय के आकार और बजट के अनुसार उपयुक्त अकाउंटिंग सॉफ्टवेयर सेटअप करने में मदद करते हैं।',
    },
    {
      question: 'मैं Byalance के साथ शुरुआत कैसे करूं?',
      answer:
        'शुरुआत करना बहुत आसान है। हमें +91 74062 96116 पर व्हाट्सएप करें या वेबसाइट पर पूछताछ फॉर्म भरें। हम आपके व्यवसाय, वर्तमान अनुपालन स्थिति समझने और सही योजना सुझाने के लिए 15 मिनट का निःशुल्क परामर्श तय करते हैं। ऑनबोर्डिंग में आमतौर पर 2-3 कार्यदिवस लगते हैं।',
    },
  ],
  kn: [
    {
      question: 'Byalance ಯಾವ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ?',
      answer:
        'Byalance ಪೂರಕ ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್, GST ಫೈಲಿಂಗ್ ಮತ್ತು ಅನುಸರಣೆ, TDS ನಿರ್ವಹಣೆ, ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ (ITR) ಫೈಲಿಂಗ್, ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ ಮತ್ತು Employer of Record (EOR India) ಬೆಂಬಲದೊಂದಿಗೆ ಎಂಡ್-ಟು-ಎಂಡ್ ಜಾಗತಿಕ ಖರೀದಿ (Procurement) ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ. ಬೆಂಗಳೂರು (ಕರ್ನಾಟಕ) ಕೇಂದ್ರದಿಂದ ಭಾರತದಾದ್ಯಂತ ಮತ್ತು ಜಾಗತಿಕ ಗ್ರಾಹಕರಿಗೆ ನಾವು ಸೇವೆ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಇತರ ಸೇವೆಗಳಿಗೆ ಕೋಟ್ ಹೇಗೆ ನೀಡುತ್ತದೆ?',
      answer:
        'ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆಗಾಗಿ ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಂಡರೆ ಸಾಕು; ಪೂರೈಕೆದಾರ ವೆಚ್ಚ, ಫೊರೆಕ್ಸ್ ವರ್ಗಾವಣೆ, ಕಸ್ಟಮ್ಸ್ ಸುಂಕ, ಸಾಗಣೆ, ನಮ್ಮ ಸೇವಾ ಶುಲ್ಕ ಮತ್ತು 100% ಅನುಸರಣೆಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ ಒಳಗೊಂಡ ವಿವರವಾದ INR ಕೋಟ್ ಪಡೆಯುತ್ತೀರಿ. ಪೂರಕ ಅಕೌಂಟಿಂಗ್, GST, TDS, ಪೇರೋಲ್ ಮತ್ತು EOR ಸೇವೆಗಳಿಗೆ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಸಮಾಲೋಚನೆಯ ಮೂಲಕ ನಿಮ್ಮ ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಪಾರದರ್ಶಕ ದರ ನೀಡಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ಕೆಲಸಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಿರ್ವಹಿಸುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. Byalance ಡಿಜಿಟಲ್-ಮೊದಲ ಖರೀದಿ ಮತ್ತು ವ್ಯವಹಾರ ಅನುಸರಣೆ ಪಾಲುದಾರ ಸಂಸ್ಥೆಯಾಗಿದೆ. ನೀವು ವಾಟ್ಸಾಪ್, ಇಮೇಲ್ ಅಥವಾ ಸುರಕ್ಷಿತ ಫೋಲ್ಡರ್ ಮೂಲಕ ಉತ್ಪನ್ನ ಲಿಂಕ್, BOM ಅಥವಾ ಅನುಸರಣೆ ದಾಖಲೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತೀರಿ; ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡುವ ಅಗತ್ಯವಿಲ್ಲದೆ ನಮ್ಮ ತಜ್ಞರ ತಂಡವು ಜಾಗತಿಕ ಸೋರ್ಸಿಂಗ್, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, ಸಮನ್ವಯ, ಫೈಲಿಂಗ್, ಪೇರೋಲ್ ಮತ್ತು EOR ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ನಗರಗಳು ಮತ್ತು ದೇಶಗಳಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ?',
      answer:
        'ಬೆಂಗಳೂರು (ಕರ್ನಾಟಕ) ಪ್ರಧಾನ ಕಚೇರಿಯೊಂದಿಗೆ Byalance ಭಾರತದಾದ್ಯಂತ (ಮುಂಬೈ, ದೆಹಲಿ NCR, ಹೈದರಾಬಾದ್, ಚೆನ್ನೈ, ಪುಣೆ ಹಾಗೂ ಟಯರ್ 2/3 ನಗರಗಳು) ಮತ್ತು ಭಾರತದಲ್ಲಿ EOR ಅಥವಾ ಖರೀದಿ ಬಯಸುವ US, UK, ಯುರೋಪ್, UAE, ಸಿಂಗಾಪುರ ಮತ್ತು ಇತರ ದೇಶಗಳ ಗ್ರಾಹಕರಿಗೆ ಸೇವೆ ನೀಡುತ್ತದೆ. ಎಲ್ಲಾ ಫೈಲಿಂಗ್‌ಗಳು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ (GSTN, Income Tax Portal, EPFO, TRACES, Customs) ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ನಡೆಯುತ್ತವೆ.',
    },
    {
      question: 'ನನ್ನ ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗೆ ಅಕೌಂಟಿಂಗ್, ಪೇರೋಲ್ ಮತ್ತು ಖರೀದಿಯನ್ನು Byalance ನಿರ್ವಹಿಸಬಹುದೇ?',
      answer:
        'ಖಂಡಿತ. ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು, ಹಾರ್ಡ್‌ವೇರ್ ಆವಿಷ್ಕಾರಕರು, R&D ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ SMEಗಳಿಗೆ Byalance ವಿಶೇಷ ಸೇವೆ ನೀಡುತ್ತದೆ. ಶೂನ್ಯದಿಂದ ಖಾತೆಗಳ ಸ್ಥಾಪನೆ, GST/TDS ನೋಂದಣಿ, ಮಾಸಿಕ ಪೇರೋಲ್, EOR ಮೂಲಕ ಕಾನೂನುಬದ್ಧ ನೇಮಕಾತಿ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಸಹಿತ ಜಾಗತಿಕ ಭಾಗಗಳು ಅಥವಾ ಘಟಕಗಳ ಖರೀದಿಯನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನೀವು ಆಡಳಿತಾತ್ಮಕ ಅಡೆತಡೆಗಳ ಬದಲಾಗಿ ಬೆಳವಣಿಗೆಯತ್ತ ಗಮನಹರಿಸಬಹುದು.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
      answer:
        'ವಿದೇಶಿ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಜಾಗತಿಕ ಕಂಪನಿಗಳು ಭಾರತದಲ್ಲಿ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ತೆರೆಯದೆಯೇ ಕಾನೂನುಬದ್ಧವಾಗಿ ರಿಮೋಟ್ ಉದ್ಯೋಗಿಗಳನ್ನು ನೇಮಿಸಲು Byalance EOR ಸಹಾಯ ಮಾಡುತ್ತದೆ. ನಮ್ಮ ಕಾರ್ಪೊರೇಟ್ ಘಟಕದ ಅಡಿಯಲ್ಲಿ ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳು, INR ನಲ್ಲಿ ಮಾಸಿಕ ಪೇರೋಲ್, ಶಾಸನಬದ್ಧ PF, ESI, TDS, PT ಪಾವತಿ ಮತ್ತು HR ಅನುಸರಣೆಯನ್ನು ತಿಂಗಳಿಗೆ $89/ಉದ್ಯೋಗಿ ನಿಗದಿತ ಶುಲ್ಕದಲ್ಲಿ ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
      answer:
        'Byalance ತನ್ನದೇ ಭಾರತೀಯ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತದೆ. ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು R&D ಲ್ಯಾಬ್‌ಗಳು ಯಾವುದೇ ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರಿಂದ ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಂಡಾಗ ನಾವು ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಮತ್ತು ನಮ್ಮ ಸೇವಾ ಶುಲ್ಕ ಒಳಗೊಂಡ ಸಂಪೂರ್ಣ INR ಕೋಟ್ ನೀಡಿ, ಫೊರೆಕ್ಸ್ ಪಾವತಿ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಮುಗಿಸಿ ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಪಡೆಯಬಹುದಾದ ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance Tally, Zoho ಅಥವಾ QuickBooks ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. Byalance Tally Prime, Zoho Books, QuickBooks Online ಮತ್ತು Excel ವ್ಯವಸ್ಥೆಗಳೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಕಾರ್ಯವಿಧಾನಕ್ಕೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ ಅಥವಾ ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕವಿಲ್ಲದೆ ನಿಮ್ಮ ವ್ಯವಹಾರದ ಗಾತ್ರ ಮತ್ತು ಬಜೆಟ್‌ಗೆ ಸೂಕ್ತವಾದ ಅಕೌಂಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಸ್ಥಾಪಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
    },
    {
      question: 'Byalance ಜೊತೆ ನಾನು ಹೇಗೆ ಪ್ರಾರಂಭಿಸುವುದು?',
      answer:
        'ಪ್ರಾರಂಭಿಸುವುದು ತುಂಬಾ ಸುಲಭ. +91 74062 96116 ಸಂಖ್ಯೆಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ. ನಿಮ್ಮ ವ್ಯವಹಾರ, ಪ್ರಸ್ತುತ ಅನುಸರಣೆ ಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮತ್ತು ಸರಿಯಾದ ಯೋಜನೆಯನ್ನು ಶಿಫಾರಸು ಮಾಡಲು ನಾವು 15 ನಿಮಿಷಗಳ ಉಚಿತ ಸಮಾಲೋಚನೆ ಏರ್ಪಡಿಸುತ್ತೇವೆ. ಆನ್‌ಬೋರ್ಡಿಂಗ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ 2-3 ಕೆಲಸದ ದಿನಗಳು ಬೇಕಾಗುತ್ತವೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance ఏ సేవలను అందిస్తుంది?',
      answer:
        'Byalance సహాయక అకౌంటింగ్ & బుక్ కీపింగ్, GST ఫైలింగ్ & సమ్మతి, TDS నిర్వహణ, ఆదాయపు పన్ను రిటర్న్ (ITR) ఫైలింగ్, పేరోల్ ప్రాసెసింగ్ మరియు Employer of Record (EOR India) మద్దతుతో ఎండ్-టు-ఎండ్ గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి సేవలను అందిస్తుంది. బెంగళూరు (కర్ణాటక) నుండి భారతదేశం మరియు ప్రపంచవ్యాప్తంగా సేవలు అందిస్తున్నాము.',
    },
    {
      question: 'గ్లోబల్ ప్రోక్యూర్మెంట్ మరియు ఇతర సేవలకు Byalance ఎలా కొటేషన్ ఇస్తుంది?',
      answer:
        'గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి కోసం ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ షేర్ చేస్తే సప్లయర్ ధర, ఫారెక్స్ బదిలీ, కస్టమ్స్ డ్యూటీ, షిప్పింగ్, మా సర్వీస్ ఫీజు మరియు 100% సమ్మతి గల GST టాక్స్ ఇన్వాయిస్‌తో కూడిన వివరణాత్మక INR కొటేషన్ పంపుతాము. అకౌంటింగ్, GST, TDS, పేరోల్ మరియు EOR సేవలకు వాట్సాప్ లేదా కన్సల్టేషన్ ద్వారా మీ అవసరాలను బట్టి పారదర్శక ధరలు అందిస్తాము.',
    },
    {
      question: 'Byalance కొనుగోలు మరియు సమ్మతి పనులను ఆన్‌లైన్‌లో నిర్వహిస్తుందా?',
      answer:
        'అవును. Byalance డిజిటల్-ఫస్ట్ ప్రోక్యూర్మెంట్ మరియు బిజినెస్ కంప్లైన్స్ భాగస్వామి. మీరు వాట్సాప్, ఈమెయిల్ లేదా సురక్షిత ఫోల్డర్ ద్వారా ప్రొడక్ట్ లింక్‌లు, BOMలు లేదా డాక్యుమెంట్లు పంపుతారు; ఆఫీసు సందర్శనలు లేకుండా మా నిపుణుల బృందం గ్లోబల్ సోర్సింగ్, కస్టమ్స్ క్లియరెన్స్, రికన్సిలియేషన్, ఫైలింగ్స్, పేరోల్ మరియు EOR పూర్తి చేస్తుంది.',
    },
    {
      question: 'Byalance ఏ నగరాలు మరియు దేశాలకు సేవలు అందిస్తుంది?',
      answer:
        'బెంగళూరు (కర్ణాటక) ప్రధాన కార్యాలయంతో Byalance భారతదేశం అంతటా (ముంబై, ఢిల్లీ NCR, హైదరాబాద్, చెన్నై, పూణే మరియు టైర్ 2/3 నగరాలు) అలాగే భారతదేశంలో EOR లేదా కొనుగోలు కోరుకునే US, UK, యూరప్, UAE, సింగపూర్ మరియు ఇతర దేశాల క్లయింట్లకు సేవలు అందిస్తుంది. అన్ని ఫైలింగ్‌లు అధికారిక పోర్టల్స్ (GSTN, Income Tax Portal, EPFO, TRACES, Customs) ద్వారా ఆన్‌లైన్‌లో జరుగుతాయి.',
    },
    {
      question: 'నా స్టార్టప్ కోసం అకౌంటింగ్, పేరోల్ మరియు ప్రోక్యూర్మెంట్‌ను Byalance నిర్వహించగలదా?',
      answer:
        'తప్పకుండా. స్టార్టప్‌లు, హార్డ్‌వేర్ ఆవిష్కర్తలు, R&D ల్యాబ్‌లు మరియు అభివృద్ధి చెందుతున్న SMEలలో Byalance ప్రత్యేక నైపుణ్యం కలిగి ఉంది. మొదటి నుండి ఖాతాల ఏర్పాటు, GST/TDS రిజిస్ట్రేషన్లు, నెలవారీ పేరోల్, EOR ద్వారా చట్టబద్ధమైన నియామకాలు మరియు కస్టమ్స్ క్లియరెన్స్‌తో గ్లోబల్ పార్ట్స్ కొనుగోలును మేము చూసుకుంటాము, కాబట్టి మీరు పరిపాలనా అడ్డంకులకు బదులుగా వృద్ధిపై దృష్టి పెట్టవచ్చు.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) ఎలా పనిచేస్తుంది?',
      answer:
        'విదేశీ స్టార్టప్‌లు మరియు గ్లోబల్ కంపెనీలు భారతదేశంలో స్థానిక సంస్థను స్థాపించకుండానే చట్టబద్ధంగా రిమోట్ ఉద్యోగులను నియమించుకోవడానికి Byalance EOR సహాయపడుతుంది. మా కార్పొరేట్ సంస్థ కింద ఉద్యోగ ఒప్పందాలు, INR లో నెలవారీ పేరోల్, చట్టబద్ధమైన PF, ESI, TDS, PT చెల్లింపులు మరియు HR సమ్మతిని నెలకు $89/ఉద్యోగి ఫ్లాట్ ఫీజుతో నిర్వహిస్తాము.',
    },
    {
      question: 'Byalance గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి ఎలా పనిచేస్తుంది?',
      answer:
        'Byalance తన స్వంత భారతీయ వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేస్తుంది. భారతీయ స్టార్టప్‌లు మరియు R&D ల్యాబ్‌లు ఏదైనా గ్లోబల్ సప్లయర్ నుండి ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ పంపినప్పుడు, ల్యాండెడ్ ఖర్చు మరియు మా సర్వీస్ ఫీజుతో మొత్తం INR కొటేషన్ ఇచ్చి, ఫారెక్స్ చెల్లింపులు మరియు కస్టమ్స్ క్లియరెన్స్ పూర్తి చేసి ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) కోసం చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో మీ ఇంటి వద్దకే డెలివరీ చేస్తాము.',
    },
    {
      question: 'Byalance Tally, Zoho లేదా QuickBooks తో పనిచేస్తుందా?',
      answer:
        'అవును. Byalance Tally Prime, Zoho Books, QuickBooks Online మరియు Excel సెటప్‌లతో సులభంగా పనిచేస్తుంది. మేము మీ ప్రస్తుత విధానానికి అనుగుణంగా పనిచేస్తాము లేదా అదనపు ఛార్జీ లేకుండా మీ వ్యాపార పరిమాణం మరియు బడ్జెట్‌కు తగిన సరైన అకౌంటింగ్ సాఫ్ట్‌వేర్ సెటప్ చేస్తాము.',
    },
    {
      question: 'Byalance తో నేను ఎలా ప్రారంభించాలి?',
      answer:
        'ప్రారంభించడం చాలా సులభం. +91 74062 96116 కు వాట్సాప్ చేయండి లేదా వెబ్‌సైట్‌లో విచారణ ఫారమ్ సమర్పించండి. మీ వ్యాపారం, ప్రస్తుత సమ్మతి స్థితిని అర్థం చేసుకోవడానికి మరియు సరైన ప్లాన్‌ను సూచించడానికి 15 నిమిషాల ఉచిత కన్సల్టేషన్ షెడ్యూల్ చేస్తాము. ఆన్‌బోర్డింగ్ సాధారణంగా 2-3 పని దినాలు పడుతుంది.',
    },
  ],
  mr: [
    {
      question: 'Byalance कोणत्या सेवा प्रदान करते?',
      answer:
        'Byalance पूरक अकाउंटिंग आणि बुककीपिंग, GST फायलिंग आणि अनुपालन, TDS व्यवस्थापन, आयकर रिटर्न (ITR) फायलिंग, पेरोल प्रोसेसिंग आणि Employer of Record (EOR India) च्या पाठबळासह एंड-टू-एंड ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालन सेवा देते. आम्ही बेंगळुरू, कर्नाटक येथील आमच्या केंद्रातून भारतभर आणि जागतिक ग्राहकांना सेवा देतो.',
    },
    {
      question: 'ग्लोबल प्रोक्युअरमेंट आणि इतर सेवांसाठी Byalance कोटेशन कसे देते?',
      answer:
        'ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालनासाठी फक्त उत्पादनाची लिंक, BOM किंवा पार्ट नंबर शेअर करा आणि पुरवठादार किंमत, फॉरेक्स ट्रान्सफर, सीमा शुल्क, शिपिंग, आमचे सेवा शुल्क आणि 100% अनुपालित GST टॅक्स इनव्हॉइससह INR मध्ये तपशीलवार कोटेशन मिळवा. पूरक अकाउंटिंग, GST, TDS, पेरोल आणि EOR सेवांसाठी व्हॉट्सॲप किंवा सल्लामसलतीद्वारे तुमच्या व्यवसायाच्या गरजेनुसार पारदर्शक दर दिले जातात.',
    },
    {
      question: 'Byalance खरेदी आणि अनुपालन कामे ऑनलाइन हाताळते का?',
      answer:
        'होय. Byalance डिजिटल-फर्स्ट प्रोक्युअरमेंट आणि व्यवसाय अनुपालन भागीदार आहे. तुम्ही व्हॉट्सॲप, ईमेल किंवा सुरक्षित फोल्डरद्वारे उत्पादनाची लिंक, BOM किंवा अनुपालन कागदपत्रे पाठवता आणि आमची तज्ज्ञ संचालन टीम प्रत्यक्ष ऑफिस भेटीशिवाय जागतिक सोर्सिंग, कस्टम्स क्लिअरन्स, जुळणी, फायलिंग, पेरोल आणि EOR हाताळते.',
    },
    {
      question: 'Byalance कोणत्या शहरांना आणि देशांना सेवा देते?',
      answer:
        'बेंगळुरू (कर्नाटक) येथील मुख्यालयासह Byalance संपूर्ण भारतात (मुंबई, दिल्ली एनसीआर, हैदराबाद, चेन्नई, पुणे आणि टियर 2/3 शहरे) तसेच भारतात EOR किंवा खरेदी करू इच्छिणाऱ्या अमेरिका, यूके, युरोप, यूएई, सिंगापूर आणि इतर देशांतील आंतरराष्ट्रीय ग्राहकांना सेवा देते. सर्व फायलिंग अधिकृत पोर्टल्सद्वारे (GSTN, Income Tax Portal, EPFO, TRACES, Customs) ऑनलाइन होतात.',
    },
    {
      question: 'माझ्या स्टार्टअपसाठी अकाउंटिंग, पेरोल आणि प्रोक्युअरमेंट Byalance सांभाळू शकते का?',
      answer:
        'नक्कीच. Byalance स्टार्टअप्स, हार्डवेअर नवप्रवर्तक, R&D प्रयोगशाळा आणि वाढणाऱ्या SMEs मध्ये तज्ज्ञ आहे. आम्ही सुरुवातीपासून खाती सेट करतो, GST/TDS नोंदणी, मासिक पेरोल, EOR द्वारे कायदेशीर भरती आणि कस्टम्स क्लिअरन्ससह जागतिक सुटे भाग किंवा घटकांची खरेदी हाताळतो जेणेकरून तुम्ही प्रशासकीय अडथळ्यांऐवजी व्यवसायाच्या वाढीवर लक्ष केंद्रित करू शकाल.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) कसे कार्य करते?',
      answer:
        'Byalance EOR परदेशी स्टार्टअप्स आणि जागतिक कंपन्यांना भारतात स्थानिक कंपनी स्थापन न करता कायदेशीररीत्या रिमोट कर्मचारी नियुक्त करण्यास सक्षम करते. आम्ही आमच्या कॉर्पोरेट कंपनीअंतर्गत रोजगार करार, INR मध्ये मासिक पेरोल, वैधानिक PF, ESI, TDS व PT भरणा आणि HR अनुपालन $89/कर्मचारी/महिना या निश्चित शुल्कात सांभाळतो.',
    },
    {
      question: 'Byalance ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालन कसे कार्य करते?',
      answer:
        'Byalance स्वतःच्या भारतीय व्यावसायिक संस्थेद्वारे भारताबाहेरून उत्पादने खरेदी करून आयात करते. भारतीय स्टार्टअप्स आणि R&D लॅब्स कोणत्याही जागतिक पुरवठादाराची उत्पादन लिंक, BOM किंवा पार्ट नंबर शेअर करतात, आणि आम्ही लँडेड खर्च व आमच्या सेवा शुल्कासह एकूण INR कोटेशन देतो, फॉरेक्स देयके व कस्टम्स क्लिअरन्स हाताळतो आणि इनपुट टॅक्स क्रेडिट (ITC) साठी वैध GST टॅक्स इनव्हॉइससह तुमच्या दारात डिलिव्हरी करतो.',
    },
    {
      question: 'Byalance Tally, Zoho किंवा QuickBooks सोबत काम करते का?',
      answer:
        'होय. Byalance Tally Prime, Zoho Books, QuickBooks Online आणि Excel सेटअपसह सहजतेने काम करते. आम्ही तुमच्या सध्याच्या कार्यपद्धतीनुसार जुळवून घेतो किंवा कोणत्याही अतिरिक्त शुल्काशिवाय तुमच्या व्यवसायाचा आकार आणि बजेटनुसार योग्य अकाउंटिंग सॉफ्टवेअर सेट करण्यात मदत करतो.',
    },
    {
      question: 'मी Byalance सोबत सुरुवात कशी करू?',
      answer:
        'सुरुवात करणे सोपे आहे. +91 74062 96116 वर व्हॉट्सॲप करा किंवा वेबसाइटवर चौकशी फॉर्म सबमिट करा. तुमचा व्यवसाय, सध्याची अनुपालन स्थिती समजून घेण्यासाठी आणि योग्य योजना सुचवण्यासाठी आम्ही 15 मिनिटांचा मोफत सल्लामसलत कॉल घेतो. ऑनबोर्डिंगला साधारणपणे 2-3 कामकाजाचे दिवस लागतात.',
    },
  ],
  ta: [
    {
      question: 'Byalance என்ன சேவைகளை வழங்குகிறது?',
      answer:
        'Byalance துணை கணக்கியல் மற்றும் கணக்குப்பதிவு, GST தாக்கல் மற்றும் இணக்கம், TDS நிர்வாகம், வருமான வரி (ITR) தாக்கல், ஊதியப்பட்டியல் செயலாக்கம் மற்றும் Employer of Record (EOR India) ஆதரவுடன் முழுமையான உலகளாவிய கொள்முதல் & இறக்குமதி இணக்க சேவைகளை வழங்குகிறது. பெங்களூரு (கர்நாடகா) மையத்திலிருந்து இந்தியா முழுவதும் மற்றும் உலகளாவிய வாடிக்கையாளர்களுக்கு சேவை செய்கிறோம்.',
    },
    {
      question: 'உலகளாவிய கொள்முதல் மற்றும் பிற சேவைகளுக்கு Byalance எவ்வாறு விலை வழங்குகிறது?',
      answer:
        'உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி இணக்கத்திற்கு தயாரிப்பு லிங்க், BOM அல்லது பார்ட் எண்ணைப் பகிரவும்; சப்ளையர் விலை, அந்நிய செலாவணி பரிமாற்றம், சுங்க வரி, சரக்கு கட்டணம், எங்கள் சேவைக் கட்டணம் மற்றும் 100% இணக்கமான GST வரி இன்வாய்ஸுடன் விரிவான INR விலை விவரத்தைப் பெறுவீர்கள். துணை கணக்கியல், GST, TDS, பேரோல் மற்றும் EOR சேவைகளுக்கு வாட்ஸ்அப் அல்லது ஆலோசனை மூலம் உங்கள் வணிகத் தேவைக்கேற்ப வெளிப்படையான கட்டணம் வழங்கப்படும்.',
    },
    {
      question: 'Byalance கொள்முதல் மற்றும் இணக்கப் பணிகளை ஆன்லைனில் கையாளுகிறதா?',
      answer:
        'ஆம். Byalance ஒரு டிஜிட்டல்-முதல் கொள்முதல் மற்றும் வணிக இணக்க கூட்டாளராகும். நீங்கள் வாட்ஸ்அப், மின்னஞ்சல் அல்லது பாதுகாப்பான கோப்புறை மூலம் தயாரிப்பு லிங்க், BOM அல்லது இணக்க ஆவணங்களைப் பகிர்ந்தால், நேரில் வராமல் எங்கள் நிபுணர் குழு உலகளாவிய சோர்சிங், சுங்க அனுமதி, கணக்கு சரிபார்ப்பு, தாக்கல், பேரோல் மற்றும் EOR பணிகளை முடிக்கும்.',
    },
    {
      question: 'Byalance எந்த நகரங்கள் மற்றும் நாடுகளுக்கு சேவை வழங்குகிறது?',
      answer:
        'பெங்களூரு (கர்நாடகா) தலைமையிடமாகக் கொண்ட Byalance இந்தியா முழுவதும் (மும்பை, டெல்லி NCR, ஹைதராபாத், சென்னை, புனே மற்றும் டயர் 2/3 நகரங்கள்) மற்றும் இந்தியாவில் EOR அல்லது கொள்முதல் தேடும் US, UK, ஐரோப்பா, UAE, சிங்கப்பூர் மற்றும் பிற நாடுகளின் வாடிக்கையாளர்களுக்கும் சேவை வழங்குகிறது. அனைத்து தாக்கல்களும் அதிகாரப்பூர்வ போர்டல்களில் (GSTN, Income Tax Portal, EPFO, TRACES, Customs) ஆன்லைனில் செய்யப்படுகின்றன.',
    },
    {
      question: 'எனது ஸ்டார்ட்அப்பிற்கான கணக்கியல், பேரோல் மற்றும் கொள்முதலை Byalance கையாளுமா?',
      answer:
        'நிச்சயமாக. ஸ்டார்ட்அப்கள், வன்பொருள் கண்டுபிடிப்பாளர்கள், R&D ஆய்வகங்கள் மற்றும் வளர்ந்து வரும் SMEகளுக்கு Byalance சிறப்பு கவனம் செலுத்துகிறது. ஆரம்பத்திலிருந்து கணக்குகளைத் தொடங்குவது, GST/TDS பதிவு, மாதாந்திர பேரோல், EOR மூலம் சட்டப்பூர்வ பணியமர்த்தல் மற்றும் சுங்க அனுமதியுடன் உலகளாவிய பாகங்களை இறக்குமதி செய்வது அனைத்தையும் நாங்கள் கையாளுகிறோம்; இதனால் நிர்வாகத் தடைகளின்றி நீங்கள் வளர்ச்சியில் கவனம் செலுத்தலாம்.',
    },
    {
      question: 'Byalance Employer of Record (EOR India) எவ்வாறு செயல்படுகிறது?',
      answer:
        'வெளிநாட்டு ஸ்டார்ட்அப்கள் மற்றும் உலகளாவிய நிறுவனங்கள் இந்தியாவில் உள்ளூர் நிறுவனம் தொடங்காமல் சட்டப்பூர்வமாக ரிமோட் ஊழியர்களை நியமிக்க Byalance EOR உதவுகிறது. எங்கள் நிறுவனத்தின் கீழ் வேலைவாய்ப்பு ஒப்பந்தங்கள், INR மாதாந்திர சம்பளம், சட்டப்பூர்வ PF, ESI, TDS, PT செலுத்துதல் மற்றும் HR இணக்கத்தை ஒரு ஊழியருக்கு மாதம் $89 நிலையான கட்டணத்தில் நிர்வகிக்கிறோம்.',
    },
    {
      question: 'Byalance உலகளாவிய கொள்முதல் & இறக்குமதி இணக்கம் எவ்வாறு செயல்படுகிறது?',
      answer:
        'Byalance தனது சொந்த இந்திய வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து பொருட்களை வாங்கி இறக்குமதி செய்கிறது. இந்திய ஸ்டார்ட்அப்கள் மற்றும் R&D ஆய்வகங்கள் எந்தவொரு உலகளாவிய சப்ளையரிடமிருந்தும் தயாரிப்பு லிங்க், BOM அல்லது பார்ட் எண்ணை அனுப்பும்போது, லேண்டட் செலவு மற்றும் எங்கள் சேவைக் கட்டணத்துடன் மொத்த INR விலை வழங்கி, அந்நிய செலாவணி கொடுப்பனவுகள் மற்றும் சுங்க அனுமதியை முடித்து, உள்ளீட்டு வரி வரவு (ITC) பெறக்கூடிய செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் உங்கள் வீட்டு வாசலில் விநியோகிக்கிறோம்.',
    },
    {
      question: 'Byalance Tally, Zoho அல்லது QuickBooks உடன் செயல்படுமா?',
      answer:
        'ஆம். Byalance Tally Prime, Zoho Books, QuickBooks Online மற்றும் Excel அமைப்புகளுடன் தடையின்றி செயல்படுகிறது. உங்கள் தற்போதைய அமைப்புக்கு ஏற்ப செயல்படுவோம் அல்லது கூடுதல் கட்டணமின்றி உங்கள் வணிக அளவு மற்றும் பட்ஜெட்டுக்கு ஏற்ற கணக்கியல் மென்பொருளை அமைத்துத் தருவோம்.',
    },
    {
      question: 'Byalance உடன் எவ்வாறு தொடங்குவது?',
      answer:
        'தொடங்குவது எளிது. +91 74062 96116 எண்ணிற்கு வாட்ஸ்அப் செய்யுங்கள் அல்லது இணையதளத்தில் விசாரணை படிவத்தை சமர்ப்பியுங்கள். உங்கள் வணிகம், தற்போதைய இணக்க நிலையைப் புரிந்து சரியான திட்டத்தை பரிந்துரைக்க 15 நிமிட இலவச ஆலோசனை வழங்குவோம். தொடக்க செயல்முறை வழக்கமாக 2-3 வேலை நாட்கள் எடுக்கும்.',
    },
  ],
};

export const gstFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: gstFAQs,
  hi: [
    {
      question: 'भारत में जीएसटी (GST) पंजीकरण किसके लिए अनिवार्य है?',
      answer:
        'यदि आपका वार्षिक टर्नओवर ₹40 लाख (वस्तुएं) या ₹20 लाख (सेवाएं), या विशेष श्रेणी के राज्यों में ₹10 लाख से अधिक है, तो जीएसटी पंजीकरण अनिवार्य है। यह ई-कॉमर्स विक्रेताओं, अंतर-राज्यीय आपूर्तिकर्ताओं और टर्नओवर की परवाह किए बिना करयोग्य आपूर्ति करने वाले व्यवसायों के लिए भी अनिवार्य है। Byalance दस्तावेज़ संग्रह से लेकर GSTIN जारी होने तक पूरी प्रक्रिया संभालता है।',
    },
    {
      question: 'भारत में देर से जीएसटी फाइलिंग पर कितना जुर्माना लगता है?',
      answer:
        'नियमित रिटर्न में देरी पर ₹50 प्रति दिन (₹25 CGST + ₹25 SGST) जुर्माना लगता है, जिसकी अधिकतम सीमा ₹10,000 प्रति रिटर्न है। निल रिटर्न के लिए विलंब शुल्क ₹20/दिन (₹10 प्रत्येक) है। इसके अलावा, बकाया टैक्स पर 18% वार्षिक ब्याज लगता है। Byalance सभी रिटर्न देय तिथियों से पहले फाइल करता है ताकि आपको कभी अनावश्यक जुर्माना न भरना पड़े।',
    },
    {
      question: 'GSTR-2B क्या है और यह क्यों महत्वपूर्ण है?',
      answer:
        'GSTR-2B जीएसटीएन पोर्टल पर स्वतः बनने वाला इनपुट टैक्स क्रेडिट (ITC) विवरण है। यह आपके सप्लायर्स की GSTR-1 फाइलिंग के आधार पर क्लेम करने योग्य ITC दिखाता है। यदि आप GSTR-2B में न दिखने वाला ITC क्लेम करते हैं, तो ऑडिट के दौरान ब्याज व जुर्माने का जोखिम रहता है। Byalance हर महीने आपके खरीद रिकॉर्ड का GSTR-2B से मिलान करता है ताकि आप केवल वैध क्रेडिट ही क्लेम करें।',
    },
    {
      question: 'GSTR-1, GSTR-3B और GSTR-9 में क्या अंतर है?',
      answer:
        'GSTR-1 बाहरी आपूर्ति (बिक्री) की रिपोर्ट करता है, जिसे मासिक या त्रैमासिक भरा जाता है। GSTR-3B मासिक सारांश रिटर्न है जिसमें टैक्स देनदारी और क्लेम किया गया ITC दिखाया जाता है और जहां भुगतान किया जाता है। GSTR-9 पूरे वित्तीय वर्ष के डेटा का मिलान करने वाला वार्षिक जीएसटी रिटर्न है। Byalance तीनों को सटीकता से फाइल करता है और प्रत्येक सबमिशन से पहले GSTR-1 और GSTR-3B का मिलान सुनिश्चित करता है।',
    },
    {
      question: 'क्या मैं अपनी सभी खरीद पर इनपुट टैक्स क्रेडिट (ITC) क्लेम कर सकता हूं?',
      answer:
        'नहीं। ITC केवल उन व्यावसायिक खरीद पर मिल सकता है जहां सप्लायर ने GSTR-1 भरा हो और वह राशि आपके GSTR-2B में दिखे। धारा 17(5) के तहत व्यक्तिगत खर्च, मोटर वाहनों (अपवादों सहित), भोजन व पेय पदार्थों और कुछ अन्य श्रेणियों पर ITC प्रतिबंधित है। Byalance वैध ITC को अधिकतम करने और अवरुद्ध क्रेडिट को चिह्नित करने के लिए हर महीने आपके खरीद रजिस्टर की समीक्षा करता है।',
    },
    {
      question: 'ई-इनवॉइसिंग क्या है और क्या मेरे व्यवसाय को इसकी आवश्यकता है?',
      answer:
        '₹5 करोड़ से अधिक टर्नओवर वाले व्यवसायों के लिए ई-इनवॉइसिंग अनिवार्य है। इसमें IRP (Invoice Registration Portal) के माध्यम से इनवॉइस बनाना होता है, जो एक विशिष्ट IRN और QR कोड प्रदान करता है। Byalance आपका ई-इनवॉइसिंग सेटअप कॉन्फ़िगर करता है, इसे आपके अकाउंटिंग सॉफ्टवेयर से जोड़ता है और सुनिश्चित करता है कि ग्राहक तक पहुंचने से पहले हर चालान IRP-अनुपालित हो।',
    },
    {
      question: 'कंपोजिशन स्कीम से रेगुलर जीएसटी में कैसे स्विच करें?',
      answer:
        'कंपोजिशन से रेगुलर जीएसटी में जाने के लिए आपको GSTN पोर्टल पर फॉर्म GST CMP-04 भरना होगा और अगले महीने से GSTR-1 व GSTR-3B दाखिल करना शुरू करना होगा। आपको ओपनिंग स्टॉक पर ITC को रिवर्स भी करना होगा। Byalance निकासी आवेदन दाखिल करने, आपके अनुपालन कैलेंडर को पुनर्गठित करने और इनवॉइस प्रारूप अपडेट करने सहित पूरा परिवर्तन संभालता है।',
    },
    {
      question: 'बेंगलुरु और पूरे भारत में Byalance कौन-कौन सी जीएसटी सेवाएं देता है?',
      answer:
        'Byalance पूरे भारत में पूर्ण जीएसटी अनुपालन सेवाएं प्रदान करता है, जिनमें जीएसटी पंजीकरण, मासिक GSTR-1 और GSTR-3B फाइलिंग, GSTR-9 वार्षिक रिटर्न, ITC मिलान (2B बनाम बुक्स), ई-इनवॉइसिंग सेटअप, ई-वे बिल प्रबंधन और जीएसटी नोटिस व मांगों का समाधान शामिल है। हम जेपी नगर, कोरमंगला, व्हाइटफील्ड, एचएसआर लेआउट, मुंबई, दिल्ली, हैदराबाद और भारत के सभी हिस्सों में ग्राहकों को सेवा देते हैं।',
    },
  ],
  kn: [
    {
      question: 'ಭಾರತದಲ್ಲಿ ಯಾರಿಗೆ ಜಿಎಸ್‌ಟಿ (GST) ನೋಂದಣಿ ಅಗತ್ಯವಿದೆ?',
      answer:
        'ನಿಮ್ಮ ವಾರ್ಷಿಕ ವಹಿವಾಟು ₹40 ಲಕ್ಷ (ಸರಕುಗಳು) ಅಥವಾ ₹20 ಲಕ್ಷ (ಸೇವೆಗಳು), ಅಥವಾ ವಿಶೇಷ ವರ್ಗದ ರಾಜ್ಯಗಳಲ್ಲಿ ₹10 ಲಕ್ಷ ಮೀರಿದರೆ GST ನೋಂದಣಿ ಕಡ್ಡಾಯವಾಗಿದೆ. ಇ-ಕಾಮರ್ಸ್ ಮಾರಾಟಗಾರರು, ಅಂತರರಾಜ್ಯ ಪೂರೈಕೆದಾರರು ಮತ್ತು ವಹಿವಾಟನ್ನು ಲೆಕ್ಕಿಸದೆ ತೆರಿಗೆಯೋಗ್ಯ ಸರಬರಾಜು ಮಾಡುವ ವ್ಯವಹಾರಗಳಿಗೂ ಇದು ಕಡ್ಡಾಯವಾಗಿದೆ. ದಾಖಲೆ ಸಂಗ್ರಹದಿಂದ GSTIN ನೀಡುವವರೆಗೆ Byalance ಸಂಪೂರ್ಣ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ತಡವಾಗಿ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್ ಮಾಡಿದರೆ ದಂಡ ಎಷ್ಟು?',
      answer:
        'ಸಾಮಾನ್ಯ ರಿಟರ್ನ್‌ಗಳಿಗೆ ದಿನಕ್ಕೆ ₹50 (₹25 CGST + ₹25 SGST) ದಂಡ ವಿಧಿಸಲಾಗುತ್ತದೆ, ಪ್ರತಿ ರಿಟರ್ನ್‌ಗೆ ಗರಿಷ್ಠ ₹10,000 ಮಿತಿ ಇರುತ್ತದೆ. ಶೂನ್ಯ ರಿಟರ್ನ್‌ಗಳಿಗೆ ವಿಳಂಬ ಶುಲ್ಕ ದಿನಕ್ಕೆ ₹20 (ತಲಾ ₹10) ಆಗಿದೆ. ಜೊತೆಗೆ, ಪಾವತಿಸದ ತೆರಿಗೆಗೆ ವಾರ್ಷಿಕ 18% ಬಡ್ಡಿ ಇರುತ್ತದೆ. ನೀವು ಅನಗತ್ಯ ದಂಡ ಪಾವತಿಸುವುದನ್ನು ತಪ್ಪಿಸಲು Byalance ಗಡುವಿನ ಮುನ್ನವೇ ಎಲ್ಲಾ ರಿಟರ್ನ್‌ಗಳನ್ನು ಫೈಲ್ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'GSTR-2B ಎಂದರೇನು ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ?',
      answer:
        'GSTR-2B ಎಂಬುದು GSTN ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚನೆಯಾಗುವ ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಹೇಳಿಕೆಯಾಗಿದೆ. ನಿಮ್ಮ ಪೂರೈಕೆದಾರರ GSTR-1 ಫೈಲಿಂಗ್‌ಗಳ ಆಧಾರದ ಮೇಲೆ ನೀವು ಕ್ಲೈಮ್ ಮಾಡಲು ಅರ್ಹರಾಗಿರುವ ITC ಅನ್ನು ಇದು ತೋರಿಸುತ್ತದೆ. GSTR-2B ನಲ್ಲಿ ಕಾಣಿಸದ ITC ಅನ್ನು ಕ್ಲೈಮ್ ಮಾಡಿದರೆ ಆಡಿಟ್ ಸಮಯದಲ್ಲಿ ಬಡ್ಡಿ ಮತ್ತು ದಂಡದ ಅಪಾಯವಿರುತ್ತದೆ. ನೀವು ಮಾನ್ಯ ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಕ್ಲೈಮ್ ಮಾಡುವುದನ್ನು ಖಚಿತಪಡಿಸಲು Byalance ಪ್ರತಿ ತಿಂಗಳು ನಿಮ್ಮ ಖರೀದಿ ದಾಖಲೆಗಳನ್ನು GSTR-2B ಜೊತೆ ಹೊಂದಿಸುತ್ತದೆ.',
    },
    {
      question: 'GSTR-1, GSTR-3B ಮತ್ತು GSTR-9 ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
      answer:
        'GSTR-1 ಮಾಸಿಕ ಅಥವಾ ತ್ರೈಮಾಸಿಕವಾಗಿ ಸಲ್ಲಿಸುವ ಮಾರಾಟದ (outward supplies) ವಿವರಗಳನ್ನು ವರದಿ ಮಾಡುತ್ತದೆ. GSTR-3B ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆ ಮತ್ತು ಕ್ಲೈಮ್ ಮಾಡಿದ ITC ತೋರಿಸುವ ಮಾಸಿಕ ಸಾರಾಂಶ ರಿಟರ್ನ್ ಆಗಿದ್ದು, ಇಲ್ಲಿ ತೆರಿಗೆ ಪಾವತಿ ಮಾಡಲಾಗುತ್ತದೆ. GSTR-9 ಸಂಪೂರ್ಣ ಹಣಕಾಸು ವರ್ಷದ ಡೇಟಾವನ್ನು ಸಮನ್ವಯಗೊಳಿಸುವ ವಾರ್ಷಿಕ GST ರಿಟರ್ನ್ ಆಗಿದೆ. Byalance ಈ ಮೂರನ್ನೂ ನಿಖರವಾಗಿ ಫೈಲ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ಸಲ್ಲಿಕೆಯ ಮೊದಲು GSTR-1 ಹಾಗೂ GSTR-3B ಸಮನ್ವಯಗೊಳಿಸುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
    },
    {
      question: 'ನನ್ನ ಎಲ್ಲಾ ಖರೀದಿಗಳ ಮೇಲೆ ನಾನು ITC ಕ್ಲೈಮ್ ಮಾಡಬಹುದೇ?',
      answer:
        'ಇಲ್ಲ. ಪೂರೈಕೆದಾರರು ತಮ್ಮ GSTR-1 ಸಲ್ಲಿಸಿ ಆ ಮೊತ್ತವು ನಿಮ್ಮ GSTR-2B ನಲ್ಲಿ ತೋರಿಸುವ ವ್ಯವಹಾರದ ಖರೀದಿಗಳ ಮೇಲೆ ಮಾತ್ರ ITC ಪಡೆಯಬಹುದು. ಸೆಕ್ಷನ್ 17(5) ಅಡಿಯಲ್ಲಿ ವೈಯಕ್ತಿಕ ವೆಚ್ಚಗಳು, ಮೋಟಾರು ವಾಹನಗಳು (ಅಪವಾದಗಳೊಂದಿಗೆ), ಆಹಾರ ಮತ್ತು ಪಾನೀಯಗಳು ಹಾಗೂ ಇತರ ನಿರ್ದಿಷ್ಟ ವರ್ಗಗಳ ಮೇಲೆ ITC ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ನ್ಯಾಯಸಮ್ಮತ ITC ಅನ್ನು ಗರಿಷ್ಠಗೊಳಿಸಲು ಮತ್ತು ನಿರ್ಬಂಧಿತ ಕ್ರೆಡಿಟ್‌ಗಳನ್ನು ಗುರುತಿಸಲು Byalance ಪ್ರತಿ ತಿಂಗಳು ನಿಮ್ಮ ಖರೀದಿ ರಿಜಿಸ್ಟರ್ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಎಂದರೇನು ಮತ್ತು ನನ್ನ ವ್ಯವಹಾರಕ್ಕೆ ಅದು ಬೇಕೇ?',
      answer:
        '₹5 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚಿನ ವಹಿವಾಟು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಕಡ್ಡಾಯವಾಗಿದೆ. ಇದಕ್ಕೆ IRP (Invoice Registration Portal) ಮೂಲಕ ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಬೇಕಾಗುತ್ತದೆ, ಅದು ವಿಶಿಷ್ಟ IRN ಮತ್ತು QR ಕೋಡ್ ನೀಡುತ್ತದೆ. Byalance ನಿಮ್ಮ ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ವ್ಯವಸ್ಥೆಯನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡುತ್ತದೆ, ಅಕೌಂಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಜೊತೆ ಸಂಯೋಜಿಸುತ್ತದೆ ಮತ್ತು ಗ್ರಾಹಕರನ್ನು ತಲುಪುವ ಮುನ್ನ ಪ್ರತಿ ಇನ್‌ವಾಯ್ಸ್ IRP-ಅನುಸರಣೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಕಂಪೋಸಿಷನ್ ಸ್ಕೀಮ್‌ನಿಂದ ರೆಗ್ಯುಲರ್ ಜಿಎಸ್‌ಟಿಗೆ ಬದಲಾಯಿಸುವುದು ಹೇಗೆ?',
      answer:
        'ಕಂಪೋಸಿಷನ್‌ನಿಂದ ರೆಗ್ಯುಲರ್ GST ಗೆ ಬದಲಾಯಿಸಲು ನೀವು GSTN ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫಾರ್ಮ್ GST CMP-04 ಸಲ್ಲಿಸಿ ಮುಂದಿನ ತಿಂಗಳಿಂದ GSTR-1 ಮತ್ತು GSTR-3B ಫೈಲ್ ಮಾಡಲು ಪ್ರಾರಂಭಿಸಬೇಕು. ಆರಂಭಿಕ ಸ್ಟಾಕ್ ಮೇಲಿನ ITC ಅನ್ನು ಸಹ ನೀವು ರಿವರ್ಸ್ ಮಾಡಬೇಕಾಗುತ್ತದೆ. ಹಿಂಪಡೆಯುವ ಅರ್ಜಿ ಸಲ್ಲಿಕೆ, ನಿಮ್ಮ ಅನುಸರಣೆ ಕ್ಯಾಲೆಂಡರ್ ಮರುರಚನೆ ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಸ್ವರೂಪ ನವೀಕರಣ ಸೇರಿದಂತೆ ಸಂಪೂರ್ಣ ಪ್ರಕ್ರಿಯೆಯನ್ನು Byalance ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಬೆಂಗಳೂರು ಮತ್ತು ಭಾರತದಾದ್ಯಂತ Byalance ಯಾವ GST ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ?',
      answer:
        'GST ನೋಂದಣಿ, ಮಾಸಿಕ GSTR-1 ಮತ್ತು GSTR-3B ಫೈಲಿಂಗ್, GSTR-9 ವಾರ್ಷಿಕ ರಿಟರ್ನ್, ITC ಸಮನ್ವಯ (2B vs books), ಇ-ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಸ್ಥಾಪನೆ, ಇ-ವೇ ಬಿಲ್ ನಿರ್ವಹಣೆ ಮತ್ತು GST ನೋಟಿಸ್ ಹಾಗೂ ಬೇಡಿಕೆಗಳ ಪರಿಹಾರ ಸೇರಿದಂತೆ ಸಂಪೂರ್ಣ GST ಅನುಸರಣೆ ಸೇವೆಗಳನ್ನು Byalance ಭಾರತದಾದ್ಯಂತ ನೀಡುತ್ತದೆ. ಜೆಪಿ ನಗರ, ಕೋರಮಂಗಲ, ವೈಟ್‌ಫೀಲ್ಡ್, ಎಚ್‌ಎಸ್‌ಆರ್ ಲೇಔಟ್, ಮುಂಬೈ, ದೆಹಲಿ, ಹೈದರಾಬಾದ್ ಮತ್ತು ಭಾರತದ ಎಲ್ಲಾ ಭಾಗಗಳ ಗ್ರಾಹಕರಿಗೆ ನಾವು ಸೇವೆ ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'భారతదేశంలో జీఎస్టీ (GST) రిజిస్ట్రేషన్ ఎవరికి అవసరం?',
      answer:
        'మీ వార్షిక టర్నోవర్ ₹40 లక్షలు (వస్తువులు) లేదా ₹20 లక్షలు (సేవలు), లేదా ప్రత్యేక వర్గపు రాష్ట్రాలలో ₹10 లక్షలు దాటితే GST రిజిస్ట్రేషన్ తప్పనిసరి. ఈ-కామర్స్ విక్రేతలు, అంతర్రాష్ట్ర సరఫరాదారులు మరియు టర్నోవర్‌తో సంబంధం లేకుండా పన్ను విధించదగిన సరఫరాలు చేసే వ్యాపారాలకు కూడా ఇది తప్పనిసరి. డాక్యుమెంట్ సేకరణ నుండి GSTIN జారీ అయ్యే వరకు Byalance పూర్తిగా నిర్వహిస్తుంది.',
    },
    {
      question: 'భారతదేశంలో ఆలస్యంగా జీఎస్టీ ఫైలింగ్ చేస్తే జరిమానా ఎంత?',
      answer:
        'సాధారణ రిటర్న్‌లకు రోజుకు ₹50 (₹25 CGST + ₹25 SGST) జరిమానా ఉంటుంది, గరిష్టంగా ఒక రిటర్న్‌కు ₹10,000 వరకు ఉంటుంది. నిల్ రిటర్న్‌లకు లేట్ ఫీజు రోజుకు ₹20 (ఒక్కొక్కటి ₹10). అదనంగా, చెల్లించని పన్నుపై ఏటా 18% వడ్డీ వర్తిస్తుంది. మీరు అనవసర జరిమానాలు కట్టకుండా Byalance గడువుకు ముందే అన్ని రిటర్న్‌లను ఫైల్ చేస్తుంది.',
    },
    {
      question: 'GSTR-2B అంటే ఏమిటి మరియు అది ఎందుకు ముఖ్యం?',
      answer:
        'GSTR-2B అనేది GSTN పోర్టల్‌లో ఆటోమేటిక్‌గా రూపొందే ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ (ITC) స్టేట్‌మెంట్. మీ సరఫరాదారుల GSTR-1 ఫైలింగ్‌ల ఆధారంగా మీరు క్లెయిమ్ చేయడానికి అర్హులైన ITC ని ఇది చూపుతుంది. GSTR-2B లో కనిపించని ITC క్లెయిమ్ చేస్తే ఆడిట్‌ల సమయంలో వడ్డీ మరియు జరిమానా ప్రమాదం ఉంటుంది. మీరు చెల్లుబాటు అయ్యే క్రెడిట్‌లను మాత్రమే క్లెయిమ్ చేసేలా Byalance ప్రతి నెలా GSTR-2B తో మీ కొనుగోలు రికార్డులను సరిపోలుస్తుంది.',
    },
    {
      question: 'GSTR-1, GSTR-3B మరియు GSTR-9 మధ్య తేడా ఏమిటి?',
      answer:
        'GSTR-1 అమ్మకాల (outward supplies) వివరాలను నివేదిస్తుంది, దీనిని నెలవారీ లేదా త్రైమాసికంగా దాఖలు చేస్తారు. GSTR-3B అనేది పన్ను బాధ్యత మరియు క్లెయిమ్ చేసిన ITC చూపే నెలవారీ సారాంశ రిటర్న్, ఇక్కడే పన్ను చెల్లింపు జరుగుతుంది. GSTR-9 పూర్తి ఆర్థిక సంవత్సరం డేటాను సరిపోల్చే వార్షిక GST రిటర్న్. Byalance ఈ మూడింటినీ ఖచ్చితంగా ఫైల్ చేస్తుంది మరియు ప్రతి సమర్పణకు ముందు GSTR-1 & GSTR-3B సరిపోల్చడాన్ని నిర్ధారిస్తుంది.',
    },
    {
      question: 'నా అన్ని కొనుగోళ్లపై ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ (ITC) క్లెయిమ్ చేయవచ్చా?',
      answer:
        'లేదు. సరఫరాదారు GSTR-1 ఫైల్ చేసి ఆ మొత్తం మీ GSTR-2B లో కనిపించే వ్యాపార కొనుగోళ్లపై మాత్రమే ITC లభిస్తుంది. సెక్షన్ 17(5) కింద వ్యక్తిగత ఖర్చులు, మోటారు వాహనాలు (మినహాయింపులతో), ఆహారం & పానీయాలు మరియు ఇతర నిర్దిష్ట విభాగాలపై ITC నిరోధించబడింది. చట్టబద్ధమైన ITC ను గరిష్టం చేయడానికి మరియు బ్లాక్ చేసిన క్రెడిట్‌లను గుర్తించడానికి Byalance ప్రతి నెలా మీ కొనుగోలు రిజిస్టర్‌ను సమీక్షిస్తుంది.',
    },
    {
      question: 'ఈ-ఇన్వాయిసింగ్ అంటే ఏమిటి మరియు నా వ్యాపారానికి ఇది అవసరమా?',
      answer:
        '₹5 కోట్లకు పైగా టర్నోవర్ ఉన్న వ్యాపారాలకు ఈ-ఇన్వాయిసింగ్ తప్పనిసరి. దీనికి IRP (Invoice Registration Portal) ద్వారా ఇన్వాయిస్‌లను రూపొందించాల్సి ఉంటుంది, ఇది ప్రత్యేక IRN మరియు QR కోడ్‌ను కేటాయిస్తుంది. Byalance మీ ఈ-ఇన్వాయిసింగ్ సెటప్‌ను కాన్ఫిగర్ చేస్తుంది, మీ అకౌంటింగ్ సాఫ్ట్‌వేర్‌తో అనుసంధానిస్తుంది మరియు కస్టమర్‌కు చేరేలోపు ప్రతి ఇన్వాయిస్ IRP-సమ్మతితో ఉండేలా చూస్తుంది.',
    },
    {
      question: 'కంపోజిషన్ స్కీమ్ నుండి రెగ్యులర్ జీఎస్టీకి ఎలా మారాలి?',
      answer:
        'కంపోజిషన్ నుండి రెగ్యులర్ GST కి మారడానికి మీరు GSTN పోర్టల్‌లో ఫారమ్ GST CMP-04 దాఖలు చేసి తదుపరి నెల నుండి GSTR-1 మరియు GSTR-3B ఫైల్ చేయడం ప్రారంభించాలి. మీరు ఓపెనింగ్ స్టాక్‌పై ITC ను కూడా రివర్స్ చేయాల్సి ఉంటుంది. ఉపసంహరణ దరఖాస్తు దాఖలు, మీ కంప్లైన్స్ క్యాలెండర్ పునర్నిర్మాణం మరియు ఇన్వాయిస్ ఫార్మాట్ అప్‌డేట్‌తో సహా పూర్తి మార్పును Byalance చూసుకుంటుంది.',
    },
    {
      question: 'బెంగళూరు మరియు భారతదేశం అంతటా Byalance ఏ జీఎస్టీ సేవలను అందిస్తుంది?',
      answer:
        'GST రిజిస్ట్రేషన్, నెలవారీ GSTR-1 & GSTR-3B ఫైలింగ్, GSTR-9 వార్షిక రిటర్న్, ITC రికన్సిలియేషన్ (2B vs books), ఈ-ఇన్వాయిసింగ్ సెటప్, ఈ-వే బిల్ నిర్వహణ మరియు GST నోటీసులు & డిమాండ్ల పరిష్కారంతో సహా భారతదేశం అంతటా Byalance పూర్తి GST సమ్మతి సేవలను అందిస్తుంది. జేపీ నగర్, కోరమంగళ, వైట్‌ఫీల్డ్, హెచ్‌ఎస్‌ఆర్ లేఅవుట్, ముంబై, ఢిల్లీ, హైదరాబాద్ మరియు భారతదేశంలోని అన్ని ప్రాంతాల్లోని క్లయింట్లకు మేము సేవలు అందిస్తున్నాము.',
    },
  ],
  mr: [
    {
      question: 'भारतात जीएसटी (GST) नोंदणी कोणासाठी आवश्यक आहे?',
      answer:
        'तुमची वार्षिक उलाढाल ₹40 लाख (वस्तू) किंवा ₹20 लाख (सेवा), किंवा विशेष श्रेणीतील राज्यांमध्ये ₹10 लाखांपेक्षा जास्त असल्यास GST नोंदणी अनिवार्य आहे. ई-कॉमर्स विक्रेते, आंतरराज्य पुरवठादार आणि उलाढालीची पर्वा न करता करपात्र पुरवठा करणाऱ्या व्यवसायांसाठीही ती बंधनकारक आहे. Byalance कागदपत्रे गोळा करण्यापासून GSTIN मिळेपर्यंत सर्व प्रक्रिया सांभाळते.',
    },
    {
      question: 'भारतात उशिरा जीएसटी फायलिंग केल्यास किती दंड लागतो?',
      answer:
        'नियमित रिटर्नसाठी दररोज ₹50 (₹25 CGST + ₹25 SGST) दंड लागतो, जो प्रति रिटर्न कमाल ₹10,000 पर्यंत असतो. शून्य रिटर्नसाठी विलंब शुल्क ₹20/दिवस (प्रत्येकी ₹10) आहे. याव्यतिरिक्त, थकीत करावर 18% वार्षिक व्याज लागू होते. तुम्हाला अनावश्यक दंड भरावा लागू नये म्हणून Byalance सर्व रिटर्न्स मुदतीपूर्वी भरते.',
    },
    {
      question: 'GSTR-2B म्हणजे काय आणि ते का महत्त्वाचे आहे?',
      answer:
        'GSTR-2B हे GSTN पोर्टलवर उपलब्ध असलेले स्वयंचलित इनपुट टॅक्स क्रेडिट (ITC) विवरण आहे. तुमच्या पुरवठादारांच्या GSTR-1 फायलिंगवर आधारित तुम्ही क्लेम करण्यास पात्र असलेला ITC ते दर्शवते. GSTR-2B मध्ये न दिसणारा ITC क्लेम केल्यास ऑडिटदरम्यान व्याज आणि दंड होऊ शकतो. तुम्ही केवळ वैध क्रेडिट्स क्लेम करत आहात याची खात्री करण्यासाठी Byalance दरमहा तुमच्या खरेदी नोंदींची GSTR-2B शी जुळणी करते.',
    },
    {
      question: 'GSTR-1, GSTR-3B आणि GSTR-9 मध्ये काय फरक आहे?',
      answer:
        'GSTR-1 बाह्य पुरवठा (विक्री) नोंदवते, जे मासिक किंवा त्रैमासिक भरले जाते. GSTR-3B हे कर देयता आणि क्लेम केलेला ITC दर्शवणारे मासिक सारांश रिटर्न आहे, जिथे कर भरणा केला जातो. GSTR-9 हे संपूर्ण आर्थिक वर्षाच्या डेटाची जुळणी करणारे वार्षिक GST रिटर्न आहे. Byalance तिन्ही रिटर्न्स अचूकपणे फाईल करते आणि प्रत्येक सबमिशनपूर्वी GSTR-1 व GSTR-3B ची जुळणी सुनिश्चित करते.',
    },
    {
      question: 'मी माझ्या सर्व खरेदीवर इनपुट टॅक्स क्रेडिट (ITC) क्लेम करू शकतो का?',
      answer:
        'नाही. केवळ पुरवठादाराने GSTR-1 फाईल केलेल्या आणि रक्कम तुमच्या GSTR-2B मध्ये दिसणाऱ्या व्यावसायिक खरेदीवरच ITC मिळू शकतो. कलम 17(5) अंतर्गत वैयक्तिक खर्च, मोटार वाहने (अपवादांसह), अन्न आणि पेये व इतर काही श्रेणींवर ITC अवरोधित आहे. कायदेशीर ITC कमाल करण्यासाठी आणि अवरोधित क्रेडिट्स चिन्हांकित करण्यासाठी Byalance दरमहा तुमच्या खरेदी रजिस्टरचे पुनरावलोकन करते.',
    },
    {
      question: 'ई-इनव्हॉइसिंग म्हणजे काय आणि माझ्या व्यवसायाला त्याची गरज आहे का?',
      answer:
        '₹5 कोटींपेक्षा जास्त उलाढाल असलेल्या व्यवसायांसाठी ई-इनव्हॉइसिंग अनिवार्य आहे. त्यात IRP (Invoice Registration Portal) द्वारे इनव्हॉइस तयार करणे आवश्यक असते, जे एक अद्वितीय IRN आणि QR कोड देते. Byalance तुमचा ई-इनव्हॉइसिंग सेटअप कॉन्फिगर करते, तुमच्या अकाउंटिंग सॉफ्टवेअरशी जोडते आणि ग्राहकापर्यंत पोहोचण्यापूर्वी प्रत्येक इनव्हॉइस IRP-अनुपालित असल्याची खात्री करते.',
    },
    {
      question: 'कंपोझिशन स्कीममधून रेग्युलर जीएसटीमध्ये कसे बदलावे?',
      answer:
        'कंपोझिशनमधून रेग्युलर GST मध्ये बदलण्यासाठी तुम्ही GSTN पोर्टलवर फॉर्म GST CMP-04 दाखल करून पुढील महिन्यापासून GSTR-1 आणि GSTR-3B भरणे आवश्यक असते. तुम्हाला ओपनिंग स्टॉकवरील ITC देखील रिव्हर्स करावा लागेल. माघार अर्ज भरणे, तुमचे अनुपालन कॅलेंडर पुनर्रचना करणे आणि इनव्हॉइस स्वरूप अद्ययावत करणे यासह संपूर्ण प्रक्रिया Byalance सांभाळते.',
    },
    {
      question: 'बेंगळुरू आणि संपूर्ण भारतात Byalance कोणत्या जीएसटी सेवा देते?',
      answer:
        'Byalance संपूर्ण भारतात पूर्ण GST अनुपालन सेवा देते, ज्यात GST नोंदणी, मासिक GSTR-1 व GSTR-3B फायलिंग, GSTR-9 वार्षिक रिटर्न, ITC जुळणी (2B vs books), ई-इनव्हॉइसिंग सेटअप, ई-वे बिल व्यवस्थापन आणि GST नोटिसा व मागण्यांचे निराकरण समाविष्ट आहे. आम्ही जेपी नगर, कोरमंगला, व्हाईटफील्ड, एचएसआर लेआउट, मुंबई, दिल्ली, हैदराबाद आणि भारतातील सर्व भागांतील ग्राहकांना सेवा देतो.',
    },
  ],
  ta: [
    {
      question: 'இந்தியாவில் யார் ஜிஎஸ்டி (GST) பதிவு செய்ய வேண்டும்?',
      answer:
        'உங்கள் ஆண்டு விற்றுமுதல் ₹40 லட்சம் (பொருட்கள்) அல்லது ₹20 லட்சம் (சேவைகள்), அல்லது சிறப்பு வகை மாநிலங்களில் ₹10 லட்சம் தாண்டினால் GST பதிவு கட்டாயம். மின்-வணிக விற்பனையாளர்கள், மாநிலங்களுக்கு இடையேயான விநியோகஸ்தர்கள் மற்றும் விற்றுமுதலைப் பொருட்படுத்தாமல் வரிக்குட்பட்ட விநியோகங்களைச் செய்யும் வணிகங்களுக்கும் இது கட்டாயமாகும். ஆவண சேகரிப்பு முதல் GSTIN வழங்குவது வரை முழு செயல்முறையையும் Byalance கையாளுகிறது.',
    },
    {
      question: 'இந்தியாவில் தாமதமான ஜிஎஸ்டி தாக்கலுக்கு என்ன அபராதம் விதிக்கப்படும்?',
      answer:
        'வழக்கமான ரிட்டர்ன்களுக்கு ஒரு நாளைக்கு ₹50 (₹25 CGST + ₹25 SGST) அபராதம் விதிக்கப்படும், ஒரு ரிட்டர்னுக்கு அதிகபட்சம் ₹10,000 ஆகும். பூஜ்ஜிய ரிட்டர்ன்களுக்குத் தாமதக் கட்டணம் ₹20/நாள் (தலா ₹10). கூடுதலாக, செலுத்தாத வரிக்கு ஆண்டுக்கு 18% வட்டி விதிக்கப்படும். நீங்கள் தேவையற்ற அபராதம் செலுத்தாதவாறு Byalance காலக்கெடுவிற்கு முன்பே அனைத்து ரிட்டர்ன்களையும் தாக்கல் செய்கிறது.',
    },
    {
      question: 'GSTR-2B என்றால் என்ன, அது ஏன் முக்கியம்?',
      answer:
        'GSTR-2B என்பது GSTN போர்ட்டலில் தானாகவே உருவாகும் உள்ளீட்டு வரி வரவு (ITC) அறிக்கையாகும். உங்கள் சப்ளையர்களின் GSTR-1 தாக்கல்களின் அடிப்படையில் நீங்கள் கோரத் தகுதியுள்ள ITC-ஐ இது காட்டுகிறது. GSTR-2B-ல் இல்லாத ITC-ஐ கோரினால் தணிக்கையின் போது வட்டி மற்றும் அபராதம் ஏற்படும் அபாயம் உள்ளது. நீங்கள் செல்லுபடியாகும் வரவுகளை மட்டுமே கோருவதை உறுதிசெய்ய Byalance மாதந்தோறும் GSTR-2B உடன் உங்கள் கொள்முதல் பதிவுகளைப் பொருத்திப் பார்க்கிறது.',
    },
    {
      question: 'GSTR-1, GSTR-3B மற்றும் GSTR-9 ஆகியவற்றிற்கு இடையே என்ன வேறுபாடு?',
      answer:
        'GSTR-1 விற்பனை (outward supplies) விவரங்களைத் தெரிவிக்கிறது, இது மாதாந்திரம் அல்லது காலாண்டுக்கு ஒருமுறை தாக்கல் செய்யப்படுகிறது. GSTR-3B என்பது வரிப் பொறுப்பு மற்றும் கோரப்பட்ட ITC-ஐ காட்டும் மாதாந்திர சுருக்க ரிட்டர்ன் ஆகும், இதில் வரி செலுத்தப்படுகிறது. GSTR-9 முழு நிதியாண்டின் தரவையும் சமரசம் செய்யும் வருடாந்திர GST ரிட்டர்ன் ஆகும். Byalance மூன்றையும் துல்லியமாகத் தாக்கல் செய்து ஒவ்வொரு சமர்ப்பிப்பிற்கு முன்பும் GSTR-1 மற்றும் GSTR-3B பொருத்தப்படுவதை உறுதி செய்கிறது.',
    },
    {
      question: 'எனது அனைத்து கொள்முதல்களுக்கும் உள்ளீட்டு வரி வரவு (ITC) பெற முடியுமா?',
      answer:
        'இல்லை. சப்ளையர் GSTR-1 தாக்கல் செய்து அந்தத் தொகை உங்கள் GSTR-2B-ல் பிரதிபலிக்கும் வணிகக் கொள்முதல்களுக்கு மட்டுமே ITC பெற முடியும். பிரிவு 17(5) கீழ் தனிப்பட்ட செலவுகள், மோட்டார் வாகனங்கள் (விதிவிலக்குகளுடன்), உணவு மற்றும் பானங்கள் மற்றும் சில பிற பிரிவுகளுக்கு ITC தடை செய்யப்பட்டுள்ளது. சட்டப்பூர்வமான ITC-ஐ அதிகரிக்கவும் தடை செய்யப்பட்ட வரவுகளைக் கண்டறியவும் Byalance மாதந்தோறும் உங்கள் கொள்முதல் பதிவேட்டை மதிப்பாய்வு செய்கிறது.',
    },
    {
      question: 'இ-இன்வாய்சிங் என்றால் என்ன, எனது வணிகத்திற்கு அது தேவையா?',
      answer:
        '₹5 கோடிக்கு மேல் விற்றுமுதல் கொண்ட வணிகங்களுக்கு இ-இன்வாய்சிங் கட்டாயம். இதற்கு IRP (Invoice Registration Portal) மூலம் இன்வாய்ஸ்களை உருவாக்க வேண்டும், அது தனித்துவமான IRN மற்றும் QR குறியீட்டை வழங்கும். Byalance உங்கள் இ-இன்வாய்சிங் அமைப்பை உள்ளமைத்து, உங்கள் கணக்கியல் மென்பொருளுடன் ஒருங்கிணைத்து, வாடிக்கையாளரைச் சென்றடையும் முன் ஒவ்வொரு இன்வாய்ஸும் IRP-இணக்கத்துடன் இருப்பதை உறுதி செய்கிறது.',
    },
    {
      question: 'கலவைத் திட்டத்திலிருந்து வழக்கமான ஜிஎஸ்டிக்கு எப்படி மாறுவது?',
      answer:
        'கலவைத் திட்டத்திலிருந்து வழக்கமான GST-க்கு மாற, GSTN போர்ட்டலில் GST CMP-04 படிவத்தைத் தாக்கல் செய்து அடுத்த மாதம் முதல் GSTR-1 மற்றும் GSTR-3B தாக்கல் செய்யத் தொடங்க வேண்டும். தொடக்க இருப்பு (opening stock) மீதான ITC-ஐயும் நீங்கள் திருப்பிச் செலுத்த (reverse) வேண்டியிருக்கும். திரும்பப் பெறும் விண்ணப்பத்தைத் தாக்கல் செய்தல், உங்கள் இணக்க அட்டவணையை மறுசீரமைத்தல் மற்றும் இன்வாய்ஸ் வடிவத்தைப் புதுப்பித்தல் உள்ளிட்ட முழு மாற்றத்தையும் Byalance கையாளுகிறது.',
    },
    {
      question: 'பெங்களூரு மற்றும் இந்தியா முழுவதும் Byalance என்ன ஜிஎஸ்டி சேவைகளை வழங்குகிறது?',
      answer:
        'GST பதிவு, மாதாந்திர GSTR-1 மற்றும் GSTR-3B தாக்கல், GSTR-9 ஆண்டு ரிட்டர்ன், ITC சமரசம் (2B vs books), இ-இன்வாய்சிங் அமைப்பு, இ-வே பில் நிர்வாகம் மற்றும் GST அறிவிப்புகள் மற்றும் கோரிக்கைகளுக்கான தீர்வு உள்ளிட்ட முழுமையான GST இணக்க சேவைகளை Byalance இந்தியா முழுவதும் வழங்குகிறது. ஜேபி நகர், கோரமங்களா, ஒயிட்ஃபீல்ட், எச்எஸ்ஆர் லேஅவுட், மும்பை, டெல்லி, ஹைதராபாத் மற்றும் இந்தியாவின் அனைத்து பகுதிகளிலும் உள்ள வாடிக்கையாளர்களுக்கு நாங்கள் சேவை செய்கிறோம்.',
    },
  ],
};

export const itrFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: itrFAQs,
  hi: [
    {
      question: 'भारत में आयकर रिटर्न (ITR) दाखिल करना किसके लिए आवश्यक है?',
      answer:
        'यदि आपकी आय मूल छूट सीमा (नई व्यवस्था में ₹3 लाख / पुरानी व्यवस्था में ₹2.5 लाख) से अधिक है, आपके पास विदेशी संपत्ति है, TDS कट चुका है और आप रिफंड चाहते हैं, या आप नुकसान आगे ले जाना चाहते हैं, तो ITR दाखिल करना अनिवार्य है। लाभ की परवाह किए बिना कंपनियों और LLP के लिए भी यह अनिवार्य है। Byalance फाइलिंग से पहले आपकी सटीक प्रयोज्यता की जांच करता है।',
    },
    {
      question: 'भारत में ITR दाखिल करने की अंतिम तिथि क्या है?',
      answer:
        'वेतनभोगी व्यक्तियों और बिना ऑडिट वाले व्यवसायों के लिए ITR की अंतिम तिथि निर्धारण वर्ष (assessment year) की 31 जुलाई होती है। टैक्स ऑडिट वाले व्यवसायों (व्यवसाय के लिए ₹1 करोड़ / पेशेवरों के लिए ₹50 लाख से अधिक टर्नओवर) के लिए अंतिम तिथि 31 अक्टूबर है। विलंबित रिटर्न 31 दिसंबर तक भरा जा सकता है। समय पर फाइलिंग सुनिश्चित करने के लिए Byalance सभी समय-सीमाओं को ट्रैक करता है और आपको रिमाइंडर भेजता है।',
    },
    {
      question: 'समय पर ITR न भरने पर क्या जुर्माना है?',
      answer:
        'नियत तिथि के बाद रिटर्न भरने पर ₹5,000 का विलंब शुल्क लगता है (आय ₹5 लाख से कम होने पर ₹1,000)। इसके अलावा, आप व्यावसायिक नुकसान आगे नहीं बढ़ा सकते और धारा 234A के तहत बकाया टैक्स पर 1% प्रति माह ब्याज लगता है। इन खर्चों से बचने के लिए Byalance हर साल समय सीमा से पहले आपका रिटर्न फाइल करता है।',
    },
    {
      question: 'मुझे कौन सा ITR फॉर्म भरना चाहिए?',
      answer:
        'सही ITR फॉर्म आपकी आय के प्रकार पर निर्भर करता है: ITR-1 (सहज) ₹50 लाख तक के वेतनभोगी व्यक्तियों के लिए; ITR-2 पूंजीगत लाभ या विदेशी आय वाले व्यक्तियों के लिए; ITR-3 व्यावसायिक आय के लिए; ITR-4 (सुगम) अनुमानित कराधान के लिए; ITR-5 फर्म/LLP के लिए; ITR-6 कंपनियों के लिए; ITR-7 ट्रस्टों और राजनीतिक दलों के लिए। गलत फॉर्म भरने पर दोषपूर्ण रिटर्न नोटिस (defective return notice) आता है। Byalance आपकी आय प्रोफाइल के आधार पर सही फॉर्म चुनता है।',
    },
    {
      question: 'Form 26AS, AIS और TIS क्या हैं और फाइलिंग से पहले मिलान क्यों ज़रूरी है?',
      answer:
        'Form 26AS कटे हुए TDS, जमा किए गए अग्रिम कर और स्व-निर्धारण कर (self-assessment tax) को दिखाने वाला कर विवरण है। AIS और TIS ब्याज, लाभांश, शेयर व्यापार और क्रिप्टो लेनदेन को ट्रैक करते हैं। आयकर विभाग आपके ITR का इन रिपोर्टों से मिलान करता है, और किसी भी अंतर से जांच नोटिस आ सकता है। Byalance फाइलिंग से पहले इन तीनों का क्रॉस-चेक करता है।',
    },
    {
      question: 'आयकर कम करने के लिए मैं कौन सी कटौतियां क्लेम कर सकता हूं?',
      answer:
        'प्रमुख कटौतियों में शामिल हैं: धारा 80C (PPF, ELSS, LIC, होम लोन मूलधन के लिए ₹1.5 लाख तक); धारा 80D (₹25,000–₹50,000 तक स्वास्थ्य बीमा प्रीमियम); धारा 24(b) (₹2 लाख तक होम लोन ब्याज); किराए के लिए HRA छूट; दान के लिए धारा 80G। ध्यान दें कि ये पुरानी कर व्यवस्था के तहत उपलब्ध हैं। Byalance हर साल आपकी आय प्रोफाइल के लिए सर्वोत्तम व्यवस्था (पुरानी बनाम नई) पर सलाह देता है।',
    },
    {
      question: 'मुझे आयकर नोटिस मिला है। Byalance कैसे मदद कर सकता है?',
      answer:
        'आयकर नोटिस को अनदेखा न करें। सामान्य नोटिस में मामूली विसंगतियों के लिए धारा 143(1), दोषपूर्ण रिटर्न के लिए धारा 139(9), और जांच (scrutiny) के लिए धारा 143(2) शामिल हैं। Byalance नोटिस की समीक्षा करता है, कारण की पहचान करता है, सहायक दस्तावेजों के साथ उत्तर तैयार करता है और नियत तिथि के भीतर आयकर पोर्टल पर दाखिल करता है।',
    },
    {
      question: 'क्या फ्रीलांसर और स्व-नियोजित पेशेवर Byalance के साथ ITR भर सकते हैं?',
      answer:
        'हां। Byalance फ्रीलांसरों, सलाहकारों, डॉक्टरों, वकीलों, आर्किटेक्ट्स और अन्य स्व-नियोजित पेशेवरों के लिए ITR फाइलिंग में विशेषज्ञ है। हम वैध व्यावसायिक खर्च घटाकर आपकी शुद्ध आय की गणना करते हैं, Form 26AS से ग्राहकों द्वारा काटे गए TDS की जांच करते हैं, अग्रिम कर (advance tax) दायित्वों पर सलाह देते हैं और नियत तिथि से पहले सही ITR फॉर्म (आमतौर पर ITR-3 या ITR-4) भरते हैं।',
    },
  ],
  kn: [
    {
      question: 'ಭಾರತದಲ್ಲಿ ಯಾರು ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ (ITR) ಸಲ್ಲಿಸಬೇಕು?',
      answer:
        'ನಿಮ್ಮ ಆದಾಯವು ಮೂಲ ವಿನಾಯಿತಿ ಮಿತಿಯನ್ನು (ಹೊಸ ಪದ್ಧತಿಯಲ್ಲಿ ₹3 ಲಕ್ಷ / ಹಳೆಯದರಲ್ಲಿ ₹2.5 ಲಕ್ಷ) ಮೀರಿದರೆ, ವಿದೇಶಿ ಆಸ್ತಿ ಹೊಂದಿದ್ದರೆ, TDS ಕಡಿತಗೊಂಡು ಮರುಪಾವತಿ ಬೇಕಿದ್ದರೆ, ಅಥವಾ ನಷ್ಟಗಳನ್ನು ಮುಂದುವರಿಸಲು ಬಯಸಿದರೆ ITR ಸಲ್ಲಿಸುವುದು ಕಡ್ಡಾಯವಾಗಿದೆ. ಲಾಭದ ಹೊರತಾಗಿಯೂ ಕಂಪನಿಗಳು ಮತ್ತು LLPಗಳಿಗೆ ಸಹ ಇದು ಕಡ್ಡಾಯವಾಗಿದೆ. ಫೈಲಿಂಗ್ ಮಾಡುವ ಮೊದಲು Byalance ನಿಮ್ಮ ನಿಖರ ಅನ್ವಯಿಕತೆಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ITR ಸಲ್ಲಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ ಯಾವುದು?',
      answer:
        'ವೇತನದಾರರು ಮತ್ತು ಆಡಿಟ್ ಅಗತ್ಯವಿಲ್ಲದ ವ್ಯವಹಾರಗಳಿಗೆ ಮೌಲ್ಯಮಾಪನ ವರ್ಷದ (assessment year) ಜುಲೈ 31 ಕೊನೆಯ ದಿನಾಂಕವಾಗಿದೆ. ತೆರಿಗೆ ಆಡಿಟ್ ಅಗತ್ಯವಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ (ವ್ಯವಹಾರಕ್ಕೆ ₹1 ಕೋಟಿ / ವೃತ್ತಿಪರರಿಗೆ ₹50 ಲಕ್ಷ ಮೀರಿದ ವಹಿವಾಟು) ಗಡುವು ಅಕ್ಟೋಬರ್ 31 ಆಗಿದೆ. ವಿಳಂಬಿತ ರಿಟರ್ನ್ ಅನ್ನು ಡಿಸೆಂಬರ್ 31 ರವರೆಗೆ ಸಲ್ಲಿಸಬಹುದು. ಸಕಾಲಿಕ ಫೈಲಿಂಗ್ ಖಚಿತಪಡಿಸಲು Byalance ಎಲ್ಲಾ ಗಡುವುಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ನಿಮಗೆ ಜ್ಞಾಪನೆಗಳನ್ನು ಕಳುಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಸಮಯಕ್ಕೆ ITR ಸಲ್ಲಿಸದಿದ್ದರೆ ದಂಡ ಏನು?',
      answer:
        'ಕೊನೆಯ ದಿನಾಂಕದ ನಂತರ ₹5,000 ದಂಡ (ಆದಾಯ ₹5 ಲಕ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ₹1,000) ಅನ್ವಯಿಸುತ್ತದೆ. ಇದಲ್ಲದೆ, ವ್ಯಾಪಾರ ನಷ್ಟಗಳನ್ನು ಮುಂದುವರಿಸುವ ಅವಕಾಶ ಕಳೆದುಕೊಳ್ಳುತ್ತೀರಿ ಮತ್ತು ಸೆಕ್ಷನ್ 234A ಅಡಿಯಲ್ಲಿ ಪಾವತಿಸದ ತೆರಿಗೆಗೆ ತಿಂಗಳಿಗೆ 1% ಬಡ್ಡಿ ವಿಧಿಸಲಾಗುತ್ತದೆ. ಈ ವೆಚ್ಚಗಳನ್ನು ತಪ್ಪಿಸಲು Byalance ಪ್ರತಿ ವರ್ಷ ಗಡುವಿನ ಮುನ್ನವೇ ನಿಮ್ಮ ರಿಟರ್ನ್ ಫೈಲ್ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'ನಾನು ಯಾವ ITR ಫಾರ್ಮ್ ಸಲ್ಲಿಸಬೇಕು?',
      answer:
        'ಸರಿಯಾದ ITR ಫಾರ್ಮ್ ನಿಮ್ಮ ಆದಾಯದ ಪ್ರಕಾರವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ: ITR-1 (ಸಹಜ್) ₹50 ಲಕ್ಷದವರೆಗಿನ ವೇತನದಾರರಿಗೆ; ITR-2 ಬಂಡವಾಳ ಲಾಭ ಅಥವಾ ವಿದೇಶಿ ಆದಾಯ ಹೊಂದಿರುವವರಿಗೆ; ITR-3 ವ್ಯಾಪಾರ ಆದಾಯಕ್ಕೆ; ITR-4 (ಸುಗಮ್) ಪ್ರಿಸಂಪ್ಟಿವ್ ತೆರಿಗೆಗೆ; ITR-5 ಫರ್ಮ್/LLPಗಳಿಗೆ; ITR-6 ಕಂಪನಿಗಳಿಗೆ; ITR-7 ಟ್ರಸ್ಟ್‌ಗಳು ಮತ್ತು ರಾಜಕೀಯ ಪಕ್ಷಗಳಿಗೆ. ತಪ್ಪು ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿದರೆ ದೋಷಪೂರಿತ ರಿಟರ್ನ್ ನೋಟಿಸ್ ಬರುತ್ತದೆ. ನಿಮ್ಮ ಆದಾಯ ಪ್ರೊಫೈಲ್ ಆಧರಿಸಿ Byalance ಸರಿಯಾದ ಫಾರ್ಮ್ ಆಯ್ಕೆ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'Form 26AS, AIS ಮತ್ತು TIS ಎಂದರೇನು ಮತ್ತು ಅವುಗಳನ್ನು ಏಕೆ ಹೊಂದಿಸಬೇಕು?',
      answer:
        'Form 26AS ಕಡಿತಗೊಂಡ TDS, ಮುಂಗಡ ತೆರಿಗೆ ಮತ್ತು ಸ್ವಯಂ-ಮೌಲ್ಯಮಾಪನ ತೆರಿಗೆಯನ್ನು ತೋರಿಸುವ ತೆರಿಗೆ ಹೇಳಿಕೆಯಾಗಿದೆ. AIS ಮತ್ತು TIS ಬಡ್ಡಿ, ಡಿವಿಡೆಂಡ್, ಷೇರು ವಹಿವಾಟುಗಳು ಮತ್ತು ಕ್ರಿಪ್ಟೋ ವಹಿವಾಟುಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತವೆ. ಆದಾಯ ತೆರಿಗೆ ಇಲಾಖೆಯು ನಿಮ್ಮ ITR ಅನ್ನು ಇವುಗಳೊಂದಿಗೆ ಹೊಂದಿಸುತ್ತದೆ, ಮತ್ತು ಯಾವುದೇ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ಪರಿಶೀಲನಾ ನೋಟಿಸ್ ಬರಬಹುದು. ಫೈಲಿಂಗ್ ಮಾಡುವ ಮೊದಲು Byalance ಮೂರನ್ನೂ ಕ್ರಾಸ್-ಚೆಕ್ ಮಾಡುತ್ತದೆ.',
    },
    {
      question: 'ಆದಾಯ ತೆರಿಗೆ ಕಡಿಮೆ ಮಾಡಲು ನಾನು ಯಾವ ಕಡಿತಗಳನ್ನು ಪಡೆಯಬಹುದು?',
      answer:
        'ಪ್ರಮುಖ ಕಡಿತಗಳಲ್ಲಿ ಸೇರಿವೆ: ಸೆಕ್ಷನ್ 80C (PPF, ELSS, LIC, ಗೃಹ ಸಾಲದ ಅಸಲು ಮೊತ್ತಕ್ಕೆ ₹1.5 ಲಕ್ಷದವರೆಗೆ); ಸೆಕ್ಷನ್ 80D (₹25,000–₹50,000 ವರೆಗಿನ ಆರೋಗ್ಯ ವಿಮೆ ಪ್ರೀಮಿಯಂ); ಸೆಕ್ಷನ್ 24(b) (₹2 ಲಕ್ಷದವರೆಗಿನ ಗೃಹ ಸಾಲದ ಬಡ್ಡಿ); ಪಾವತಿಸಿದ ಬಾಡಿಗೆಗೆ HRA ವಿನಾಯಿತಿ; ದೇಣಿಗೆಗಳಿಗೆ ಸೆಕ್ಷನ್ 80G. ಇವು ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿಯಲ್ಲಿ ಲಭ್ಯವಿರುತ್ತವೆ ಎಂಬುದನ್ನು ಗಮನಿಸಿ. ಪ್ರತಿ ವರ್ಷ ನಿಮ್ಮ ಆದಾಯಕ್ಕೆ ಉತ್ತಮ ಪದ್ಧತಿಯ (ಹಳೆಯ vs ಹೊಸ) ಕುರಿತು Byalance ಸಲಹೆ ನೀಡುತ್ತದೆ.',
    },
    {
      question: 'ನನಗೆ ಆದಾಯ ತೆರಿಗೆ ನೋಟಿಸ್ ಬಂದಿದೆ. Byalance ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
      answer:
        'ಆದಾಯ ತೆರಿಗೆ ನೋಟಿಸ್ ಅನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ. ಸಾಮಾನ್ಯ ನೋಟಿಸ್‌ಗಳಲ್ಲಿ ಸಣ್ಣ ವ್ಯತ್ಯಾಸಗಳಿಗೆ ಸೆಕ್ಷನ್ 143(1), ದೋಷಪೂರಿತ ರಿಟರ್ನ್‌ಗಳಿಗೆ ಸೆಕ್ಷನ್ 139(9) ಮತ್ತು ಪರಿಶೀಲನೆಗೆ (scrutiny) ಸೆಕ್ಷನ್ 143(2) ಸೇರಿವೆ. Byalance ನೋಟಿಸ್ ಪರಿಶೀಲಿಸಿ, ಕಾರಣವನ್ನು ಗುರುತಿಸಿ, ಪೂರಕ ದಾಖಲೆಗಳೊಂದಿಗೆ ಉತ್ತರ ಸಿದ್ಧಪಡಿಸಿ ನಿಗದಿತ ಗಡುವಿನೊಳಗೆ ಆದಾಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಲ್ಲಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳು Byalance ಮೂಲಕ ITR ಸಲ್ಲಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು, ಸಲಹೆಗಾರರು, ವೈದ್ಯರು, ವಕೀಲರು, ವಾಸ್ತುಶಿಲ್ಪಿಗಳು ಮತ್ತು ಇತರ ಸ್ವಯಂ ಉದ್ಯೋಗಿ ವೃತ್ತಿಪರರಿಗಾಗಿ Byalance ITR ಫೈಲಿಂಗ್‌ನಲ್ಲಿ ಪರಿಣತಿ ಹೊಂದಿದೆ. ನ್ಯಾಯಸಮ್ಮತ ವ್ಯಾಪಾರ ವೆಚ್ಚಗಳನ್ನು ಕಳೆದು ನಿಮ್ಮ ನಿವ್ವಳ ಆದಾಯವನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತೇವೆ, Form 26AS ನಲ್ಲಿ ಗ್ರಾಹಕರು ಕಡಿತಗೊಳಿಸಿದ TDS ಪರಿಶೀಲಿಸುತ್ತೇವೆ, ಮುಂಗಡ ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆಗಳ ಬಗ್ಗೆ ಸಲಹೆ ನೀಡುತ್ತೇವೆ ಮತ್ತು ಗಡುವಿನ ಮುನ್ನವೇ ಸರಿಯಾದ ITR ಫಾರ್ಮ್ (ಸಾಮಾನ್ಯವಾಗಿ ITR-3 ಅಥವಾ ITR-4) ಸಲ್ಲಿಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'భారతదేశంలో ఎవరు ఆదాయపు పన్ను రిటర్న్ (ITR) దాఖలు చేయాలి?',
      answer:
        'మీ ఆదాయం ప్రాథమిక మినహాయింపు పరిమితిని (కొత్త విధానంలో ₹3 లక్షలు / పాత విధానంలో ₹2.5 లక్షలు) దాటినా, విదేశీ ఆస్తులు ఉన్నా, TDS కట్ అయ్యి రీఫండ్ కావాలన్నా, లేదా నష్టాలను క్యారీ ఫార్వర్డ్ చేయాలన్నా ITR దాఖలు తప్పనిసరి. లాభంతో సంబంధం లేకుండా కంపెనీలు మరియు LLPలకు కూడా ఇది తప్పనిసరి. ఫైలింగ్‌కు ముందు Byalance మీ ఖచ్చితమైన అర్హతను తనిఖీ చేస్తుంది.',
    },
    {
      question: 'భారతదేశంలో ITR దాఖలు చేయడానికి చివరి తేదీ ఏది?',
      answer:
        'ఉద్యోగులు మరియు ఆడిట్ అవసరం లేని వ్యాపారాలకు అసెస్‌మెంట్ సంవత్సరంలో జూలై 31 గడువు తేదీ. టాక్స్ ఆడిట్ అవసరమయ్యే వ్యాపారాలకు (వ్యాపారానికి ₹1 కోటి / నిపుణులకు ₹50 లక్షలకు పైగా టర్నోవర్) గడువు అక్టోబర్ 31. ఆలస్యపు రిటర్న్‌ను డిసెంబర్ 31 వరకు వేయవచ్చు. సకాలంలో ఫైలింగ్ జరిగేలా Byalance అన్ని గడువులను ట్రాక్ చేసి మీకు రిమైండర్లు పంపుతుంది.',
    },
    {
      question: 'సమయానికి ITR వేయకపోతే జరిమానా ఎంత?',
      answer:
        'గడువు తర్వాత ఫైల్ చేస్తే ₹5,000 ఆలస్య రుసుము (ఆదాయం ₹5 లక్షల లోపు ఉంటే ₹1,000) వర్తిస్తుంది. దీనికి తోడు, మీరు వ్యాపార నష్టాలను క్యారీ ఫార్వర్డ్ చేసే అవకాశం కోల్పోతారు మరియు సెక్షన్ 234A కింద చెల్లించని పన్నుపై నెలకు 1% వడ్డీ పడుతుంది. ఈ ఖర్చులను నివారించడానికి Byalance ప్రతి సంవత్సరం గడువుకు ముందే మీ రిటర్న్‌ను ఫైల్ చేస్తుంది.',
    },
    {
      question: 'నేను ఏ ITR ఫారమ్ దాఖలు చేయాలి?',
      answer:
        'సరైన ITR ఫారమ్ మీ ఆదాయ రకంపై ఆధారపడి ఉంటుంది: ITR-1 (సహజ్) ₹50 లక్షల వరకు ఆదాయం ఉన్న ఉద్యోగులకు; ITR-2 క్యాపిటల్ గెయిన్స్ లేదా విదేశీ ఆదాయం ఉన్నవారికి; ITR-3 వ్యాపార ఆదాయానికి; ITR-4 (సుగమ్) ప్రిజంప్టివ్ టాక్స్ కోసం; ITR-5 ఫర్మ్‌లు/LLPలకు; ITR-6 కంపెనీలకు; ITR-7 ట్రస్టులు మరియు రాజకీయ పార్టీలకు. తప్పు ఫారమ్ దాఖలు చేస్తే డిఫెక్టివ్ రిటర్న్ నోటీసు వస్తుంది. మీ ఆదాయాన్ని బట్టి Byalance సరైన ఫారమ్ ఎంచుకుంటుంది.',
    },
    {
      question: 'Form 26AS, AIS మరియు TIS అంటే ఏమిటి? ఫైలింగ్ ముందు ఎందుకు సరిచూడాలి?',
      answer:
        'Form 26AS అనేది కట్ చేసిన TDS, చెల్లించిన అడ్వాన్స్ టాక్స్ మరియు సెల్ఫ్-అసెస్‌మెంట్ టాక్స్‌ను చూపే పన్ను ప్రకటన. AIS మరియు TIS వడ్డీ, డివిడెండ్లు, స్టాక్ ట్రేడ్‌లు మరియు క్రిప్టో లావాదేవీలను ట్రాక్ చేస్తాయి. ఆదాయపు పన్ను శాఖ మీ ITR ను వీటితో సరిపోలుస్తుంది, ఏదైనా తేడా ఉంటే స్క్రూటినీ నోటీసు రావచ్చు. Byalance ఫైలింగ్‌కు ముందే మూడింటినీ క్రాస్-చెక్ చేస్తుంది.',
    },
    {
      question: 'పన్ను తగ్గించుకోవడానికి నేను ఏ తగ్గింపులు క్లెయిమ్ చేయవచ్చు?',
      answer:
        'ముఖ్య తగ్గింపులు: సెక్షన్ 80C (PPF, ELSS, LIC, గృహ రుణ అసలు కోసం ₹1.5 లక్షల వరకు); సెక్షన్ 80D (₹25,000–₹50,000 వరకు ఆరోగ్య బీమా ప్రీమియం); సెక్షన్ 24(b) (₹2 లక్షల వరకు గృహ రుణ వడ్డీ); చెల్లించిన అద్దెపై HRA మినహాయింపు; విరాళాలకు సెక్షన్ 80G. ఇవి పాత పన్ను విధానంలో మాత్రమే అందుబాటులో ఉంటాయని గమనించండి. ప్రతి సంవత్సరం మీకు ఏ విధానం (పాత vs కొత్త) ఉత్తమమో Byalance సూచిస్తుంది.',
    },
    {
      question: 'నాకు ఆదాయపు పన్ను నోటీసు వచ్చింది. Byalance ఎలా సహాయపడుతుంది?',
      answer:
        'ఆదాయపు పన్ను నోటీసును నిర్లక్ష్యం చేయవద్దు. సాధారణ నోటీసులలో చిన్నపాటి వ్యత్యాసాలకు సెక్షన్ 143(1), లోపభూయిష్ట రిటర్న్‌లకు సెక్షన్ 139(9) మరియు స్క్రూటినీ కోసం సెక్షన్ 143(2) ఉంటాయి. Byalance నోటీసును పరిశీలించి, కారణాన్ని గుర్తించి, సహాయక పత్రాలతో సమాధానం సిద్ధం చేసి గడువులోగా ఆదాయపు పన్ను పోర్టల్‌లో దాఖలు చేస్తుంది.',
    },
    {
      question: 'ఫ్రీలాన్సర్లు మరియు స్వయం ఉపాధి నిపుణులు Byalance తో ITR ఫైల్ చేయవచ్చా?',
      answer:
        'అవును. ఫ్రీలాన్సర్లు, కన్సల్టెంట్లు, డాక్టర్లు, లాయర్లు, ఆర్కిటెక్ట్‌లు మరియు ఇతర స్వయం ఉపాధి నిపుణుల కోసం ITR ఫైలింగ్‌లో Byalance ప్రత్యేక నైపుణ్యం కలిగి ఉంది. చట్టబద్ధమైన వ్యాపార ఖర్చులను తగ్గించి మీ నికర ఆదాయాన్ని లెక్కిస్తాము, క్లయింట్లు కట్ చేసిన TDS ను Form 26AS తో సరిచూస్తాము, అడ్వాన్స్ టాక్స్ బాధ్యతలపై సలహా ఇస్తాము మరియు గడువుకు ముందే సరైన ITR ఫారమ్ (సాధారణంగా ITR-3 లేదా ITR-4) దాఖలు చేస్తాము.',
    },
  ],
  mr: [
    {
      question: 'भारतात आयकर रिटर्न (ITR) भरणे कोणासाठी आवश्यक आहे?',
      answer:
        'तुमचे उत्पन्न मूळ सूट मर्यादेपेक्षा (नवीन प्रणालीत ₹3 लाख / जुन्या प्रणालीत ₹2.5 लाख) जास्त असल्यास, तुमच्याकडे परदेशी मालमत्ता असल्यास, TDS कापला गेला असून तुम्हाला रिफंड हवा असल्यास, किंवा तुम्हाला तोटा पुढे न्यायचा असल्यास ITR भरणे अनिवार्य आहे. नफ्याची पर्वा न करता कंपन्या आणि LLP साठीही ते बंधनकारक आहे. फायलिंगपूर्वी Byalance तुमची नेमकी प्रयोज्यता तपासते.',
    },
    {
      question: 'भारतात ITR भरण्याची अंतिम तारीख कोणती आहे?',
      answer:
        'पगारदार व्यक्ती आणि ऑडिटची आवश्यकता नसलेल्या व्यवसायांसाठी ITR भरण्याची अंतिम तारीख निर्धारण वर्षाची (assessment year) 31 जुलै असते. कर ऑडिट आवश्यक असलेल्या व्यवसायांसाठी (व्यवसायासाठी ₹1 कोटी / व्यावसायिकांसाठी ₹50 लाखांपेक्षा जास्त उलाढाल) अंतिम तारीख 31 ऑक्टोबर आहे. विलंबित रिटर्न 31 डिसेंबरपर्यंत भरता येते. वेळेवर फायलिंग सुनिश्चित करण्यासाठी Byalance सर्व मुदती ट्रॅक करून तुम्हाला आठवण करून देते.',
    },
    {
      question: 'वेळेवर ITR न भरल्यास किती दंड लागतो?',
      answer:
        'मुदतीनंतर रिटर्न भरल्यास ₹5,000 विलंब शुल्क लागते (उत्पन्न ₹5 लाखांखाली असल्यास ₹1,000). याशिवाय, तुम्ही व्यावसायिक तोटा पुढे नेण्याची क्षमता गमावता आणि कलम 234A अंतर्गत न भरलेल्या करावर दरमहा 1% व्याज लागते. हा खर्च टाळण्यासाठी Byalance दरवर्षी मुदतीपूर्वी तुमचे रिटर्न भरते.',
    },
    {
      question: 'मी कोणता ITR फॉर्म भरावा?',
      answer:
        'योग्य ITR फॉर्म तुमच्या उत्पन्नाच्या प्रकारावर अवलंबून असतो: ITR-1 (सहज) ₹50 लाखांपर्यंत उत्पन्न असलेल्या पगारदार व्यक्तींसाठी; ITR-2 भांडवली नफा किंवा परदेशी उत्पन्न असलेल्या व्यक्तींसाठी; ITR-3 व्यवसाय उत्पन्नासाठी; ITR-4 (सुगम) अनुमानित करासाठी; ITR-5 फर्म/LLP साठी; ITR-6 कंपन्यांसाठी; ITR-7 ट्रस्ट आणि राजकीय पक्षांसाठी. चुकीचा फॉर्म भरल्यास सदोष रिटर्न नोटीस (defective return notice) येते. Byalance तुमच्या प्रोफाइलनुसार अचूक फॉर्म निवडते.',
    },
    {
      question: 'Form 26AS, AIS आणि TIS म्हणजे काय आणि फायलिंगपूर्वी जुळणी का करावी?',
      answer:
        'Form 26AS हे कापलेला TDS, भरलेला ॲडव्हान्स टॅक्स आणि सेल्फ-असेसमेंट टॅक्स दर्शवणारे कर विवरण आहे. AIS आणि TIS व्याज, लाभांश, शेअर व्यवहार आणि क्रिप्टो व्यवहारांची नोंद ठेवतात. आयकर विभाग तुमचा ITR या अहवालांशी जुळवतो आणि कोणतीही तफावत असल्यास छाननी नोटीस येऊ शकते. Byalance फायलिंगपूर्वी तिन्ही तपासते.',
    },
    {
      question: 'आयकर कमी करण्यासाठी मी कोणत्या वजावटी (Deductions) घेऊ शकतो?',
      answer:
        'प्रमुख वजावटींमध्ये हे समाविष्ट आहे: कलम 80C (PPF, ELSS, LIC, गृहकर्ज मुद्दलासाठी ₹1.5 लाखांपर्यंत); कलम 80D (₹25,000–₹50,000 पर्यंत आरोग्य विमा प्रीमियम); कलम 24(b) (₹2 लाखांपर्यंत गृहकर्ज व्याज); भरलेल्या भाड्यासाठी HRA सूट; देणग्यांसाठी कलम 80G. लक्षात ठेवा की या जुन्या कर प्रणालीत उपलब्ध आहेत. दरवर्षी तुमच्या उत्पन्नासाठी सर्वोत्तम प्रणाली (जुनी विरुद्ध नवीन) बाबत Byalance सल्ला देते.',
    },
    {
      question: 'मला आयकर नोटीस आली आहे. Byalance कशी मदत करू शकते?',
      answer:
        'आयकर नोटिशीकडे दुर्लक्ष करू नका. सामान्य नोटिसांमध्ये किरकोळ तफावतींसाठी कलम 143(1), सदोष रिटर्नसाठी कलम 139(9) आणि छाननीसाठी (scrutiny) कलम 143(2) यांचा समावेश होतो. Byalance नोटिशीचे पुनरावलोकन करून कारण शोधते, आवश्यक कागदपत्रांसह उत्तर तयार करते आणि मुदतीच्या आत आयकर पोर्टलवर सादर करते.',
    },
    {
      question: 'फ्रीलान्सर्स आणि स्वयंरोजगार व्यावसायिक Byalance सोबत ITR भरू शकतात का?',
      answer:
        'होय. फ्रीलान्सर्स, सल्लागार, डॉक्टर, वकील, आर्किटेक्ट्स आणि इतर स्वयंरोजगार व्यावसायिकांसाठी ITR फायलिंगमध्ये Byalance तज्ज्ञ आहे. कायदेशीर व्यवसाय खर्च वजा करून आम्ही तुमचे निव्वळ उत्पन्न मोजतो, ग्राहकांनी कापलेला TDS Form 26AS शी जुळवतो, ॲडव्हान्स टॅक्स दायित्वांबाबत सल्ला देतो आणि मुदतीपूर्वी योग्य ITR फॉर्म (साधारणपणे ITR-3 किंवा ITR-4) भरतो.',
    },
  ],
  ta: [
    {
      question: 'இந்தியாவில் யார் வருமான வரி அறிக்கை (ITR) தாக்கல் செய்ய வேண்டும்?',
      answer:
        'உங்கள் வருமானம் அடிப்படை விலக்கு வரம்பை (புதிய முறையில் ₹3 லட்சம் / பழைய முறையில் ₹2.5 லட்சம்) தாண்டினாலோ, வெளிநாட்டுச் சொத்துகள் இருந்தாலோ, TDS பிடிக்கப்பட்டு பணத்தைத் திரும்பப் பெற விரும்பினாலோ, அல்லது நஷ்டங்களை முன்னெடுத்துச் செல்ல விரும்பினாலோ ITR கட்டாயம். லாபத்தைப் பொருட்படுத்தாமல் நிறுவனங்கள் மற்றும் LLP-களுக்கும் இது கட்டாயமாகும். தாக்கல் செய்யும் முன் Byalance உங்கள் சரியான பொருந்தக்கூடிய தன்மையைச் சரிபார்க்கிறது.',
    },
    {
      question: 'இந்தியாவில் ITR தாக்கல் செய்ய கடைசி தேதி எது?',
      answer:
        'சம்பளம் பெறுவோர் மற்றும் தணிக்கை தேவையில்லாத வணிகங்களுக்கு மதிப்பீட்டு ஆண்டின் (assessment year) ஜூலை 31 கடைசி தேதியாகும். வரி தணிக்கை தேவைப்படும் வணிகங்களுக்கு (வணிகத்திற்கு ₹1 கோடி / தொழில் வல்லுநர்களுக்கு ₹50 லட்சத்திற்கு மேல் விற்றுமுதல்) கடைசி தேதி அக்டோபர் 31 ஆகும். தாமத ரிட்டர்ன் டிசம்பர் 31 வரை தாக்கல் செய்யலாம். சரியான நேரத்தில் தாக்கல் செய்வதை உறுதிசெய்ய Byalance அனைத்து காலக்கெடுவையும் கண்காணித்து உங்களுக்கு நினைவூட்டல்களை அனுப்புகிறது.',
    },
    {
      question: 'சரியான நேரத்தில் ITR தாக்கல் செய்யாவிட்டால் என்ன அபராதம்?',
      answer:
        'காலக்கெடுவுக்குப் பிறகு தாக்கல் செய்தால் ₹5,000 தாமதக் கட்டணம் விதிக்கப்படும் (வருமானம் ₹5 லட்சத்திற்கு கீழ் இருந்தால் ₹1,000). இதற்கு மேல், வணிக நஷ்டத்தை முன்னெடுத்துச் செல்லும் வாய்ப்பை இழப்பீர்கள் மற்றும் பிரிவு 234A கீழ் செலுத்தாத வரிக்கு மாதம் 1% வட்டி விதிக்கப்படும். இந்தச் செலவுகளைத் தவிர்க்க Byalance ஒவ்வொரு ஆண்டும் காலக்கெடுவிற்கு முன்பே உங்கள் ரிட்டர்னைத் தாக்கல் செய்கிறது.',
    },
    {
      question: 'நான் எந்த ITR படிவத்தைத் தாக்கல் செய்ய வேண்டும்?',
      answer:
        'சரியான ITR படிவம் உங்கள் வருமான வகையைப் பொறுத்தது: ITR-1 (சஹஜ்) ₹50 லட்சம் வரை வருமானம் உள்ள சம்பளம் பெறுவோருக்கு; ITR-2 மூலதன ஆதாயம் அல்லது வெளிநாட்டு வருமானம் கொண்டவர்களுக்கு; ITR-3 வணிக வருமானத்திற்கு; ITR-4 (சுகம்) அனுமான வரிக்கு; ITR-5 கூட்டாண்மை/LLP-களுக்கு; ITR-6 நிறுவனங்களுக்கு; ITR-7 அறக்கட்டளைகள் மற்றும் அரசியல் கட்சிகளுக்கு. தவறான படிவத்தைத் தாக்கல் செய்தால் குறைபாடுள்ள ரிட்டர்ன் நோட்டீஸ் வரும். Byalance உங்கள் வருமானத்திற்கு ஏற்ப சரியான படிவத்தைத் தேர்ந்தெடுக்கிறது.',
    },
    {
      question: 'Form 26AS, AIS மற்றும் TIS என்றால் என்ன, ஏன் சரிபார்க்க வேண்டும்?',
      answer:
        'Form 26AS என்பது கழிக்கப்பட்ட TDS, செலுத்திய முன்கூட்டிய வரி மற்றும் சுய மதிப்பீட்டு வரியைக் காட்டும் வரி அறிக்கையாகும். AIS மற்றும் TIS வட்டி, டிவிடெண்ட், பங்கு வர்த்தகம் மற்றும் கிரிப்டோ பரிவர்த்தனைகளைக் கண்காணிக்கின்றன. வருமான வரித் துறை உங்கள் ITR-ஐ இவற்றுடன் ஒப்பிடுகிறது, எந்த முரண்பாடும் விசாரணை நோட்டீஸைத் தூண்டலாம். தாக்கல் செய்யும் முன் Byalance மூன்றையும் சரிபார்க்கிறது.',
    },
    {
      question: 'வருமான வரியைக் குறைக்க என்ன விலக்குகள் கோரலாம்?',
      answer:
        'முக்கிய விலக்குகள்: பிரிவு 80C (PPF, ELSS, LIC, வீட்டுக் கடன் அசலுக்கு ₹1.5 லட்சம் வரை); பிரிவு 80D (₹25,000–₹50,000 வரை மருத்துவக் காப்பீட்டு பிரீமியம்); பிரிவு 24(b) (₹2 லட்சம் வரை வீட்டுக் கடன் வட்டி); வாடகைக்கு HRA விலக்கு; நன்கொடைகளுக்கு பிரிவு 80G. இவை பழைய வரி முறையில் மட்டுமே கிடைக்கும். ஒவ்வொரு ஆண்டும் உங்கள் வருமானத்திற்குச் சிறந்தது எது (பழைய vs புதிய) என்பதை Byalance வழிகாட்டுகிறது.',
    },
    {
      question: 'எனக்கு வருமான வரி நோட்டீஸ் வந்துள்ளது. Byalance எவ்வாறு உதவும்?',
      answer:
        'வருமான வரி நோட்டீஸை அலட்சியப்படுத்தாதீர்கள். சிறிய முரண்பாடுகளுக்கு பிரிவு 143(1), குறைபாடுள்ள ரிட்டர்ன்களுக்கு பிரிவு 139(9), மற்றும் விசாரணைக்கு (scrutiny) பிரிவு 143(2) ஆகியவை பொதுவான நோட்டீஸ்களாகும். Byalance நோட்டீஸை ஆய்வு செய்து, காரணத்தைக் கண்டறிந்து, ஆதார ஆவணங்களுடன் பதிலைத் தயாரித்து காலக்கெடுவுக்குள் வருமான வரி போர்ட்டலில் தாக்கல் செய்கிறது.',
    },
    {
      question: 'ஃப்ரீலான்ஸர்கள் மற்றும் சுயதொழில் வல்லுநர்கள் Byalance மூலம் ITR தாக்கல் செய்யலாமா?',
      answer:
        'ஆம். ஃப்ரீலான்ஸர்கள், ஆலோசகர்கள், மருத்துவர்கள், வழக்கறிஞர்கள், கட்டிடக் கலைஞர்கள் மற்றும் பிற சுயதொழில் வல்லுநர்களுக்கான ITR தாக்கலில் Byalance நிபுணத்துவம் பெற்றது. நியாயமான வணிகச் செலவுகளைக் கழித்து உங்கள் நிகர வருமானத்தைக் கணக்கிட்டு, வாடிக்கையாளர்கள் பிடித்த TDS-ஐ Form 26AS உடன் சரிபார்த்து, முன்கூட்டிய வரிப் பொறுப்புகள் குறித்து ஆலோசனை வழங்கி காலக்கெடுவிற்கு முன்பே சரியான ITR படிவத்தை (பொதுவாக ITR-3 அல்லது ITR-4) தாக்கல் செய்கிறோம்.',
    },
  ],
};

export const tdsFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: tdsFAQs,
  hi: [
    {
      question: 'TDS क्या है और किसे काटना आवश्यक है?',
      answer:
        'TDS (स्रोत पर कर कटौती) एक व्यवस्था है जहां भुगतानकर्ता वेतन, किराया, ठेकेदार शुल्क, पेशेवर शुल्क और ब्याज जैसे कुछ भुगतानों से पहले निर्धारित दरों पर कर काटता है। कोई भी व्यवसाय या व्यक्ति जिसके खातों का ऑडिट होता है, या जो ₹2.4 लाख/वर्ष से अधिक किराया देता है, उसे TDS काटना अनिवार्य है। Byalance आपके सटीक TDS दायित्व निर्धारित करता है और पहले दिन से अनुपालन प्रणाली स्थापित करता है।',
    },
    {
      question: 'TDS न काटने या जमा न करने पर क्या जुर्माना है?',
      answer:
        'यदि आप TDS काटने में विफल रहते हैं, तो आप उस तारीख से जब TDS काटा जाना था, 1% प्रति माह की दर से ब्याज के लिए उत्तरदायी हैं। यदि TDS काटा गया है लेकिन सरकार के पास जमा नहीं किया गया है, तो ब्याज 1.5% प्रति माह है। इसके अतिरिक्त, धारा 40(a)(ia) के तहत आयकर विभाग उस खर्च को अमान्य कर सकता है जिस पर TDS नहीं काटा गया था, जिससे आपकी कर देनदारी काफी बढ़ जाती है।',
    },
    {
      question: 'सरकार के पास TDS जमा करने की अंतिम तिथि कब होती है?',
      answer:
        'मार्च को छोड़कर किसी भी महीने में काटा गया TDS अगले महीने की 7 तारीख तक सरकार के पास जमा करना होता है। मार्च की कटौती के लिए देय तिथि 30 अप्रैल है। TDS रिटर्न (वेतन के लिए फॉर्म 24Q, गैर-वेतन के लिए 26Q) तिमाही आधार पर क्रमशः 31 जुलाई, 31 अक्टूबर, 31 जनवरी और 31 मई को देय होते हैं। Byalance सभी चालान भुगतान और तिमाही फाइलिंग प्रबंधित करता है।',
    },
    {
      question: 'Form 16 और Form 16A क्या हैं?',
      answer:
        'Form 16 वेतन पर काटे गए TDS के लिए नियोक्ता द्वारा कर्मचारी को दिया जाने वाला प्रमाणपत्र है, जिसमें वेतन विवरण और कर गणना होती है। Form 16A गैर-वेतन भुगतानों (ठेकेदार शुल्क, किराया, पेशेवर शुल्क आदि) के लिए TDS प्रमाणपत्र है। वित्तीय वर्ष समाप्त होने के बाद निर्धारित समय सीमा के भीतर दोनों जारी किए जाने चाहिए। Byalance दोनों फॉर्म तैयार करता है और सुनिश्चित करता है कि वे प्राप्तकर्ताओं को समय पर मिलें।',
    },
    {
      question: 'TAN क्या है और इसके लिए आवेदन कैसे करें?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) 10 अंकों का अल्फ़ान्यूमेरिक नंबर है जो TDS काटने वाली हर संस्था के लिए अनिवार्य है। TAN के बिना, आप TDS रिटर्न दाखिल नहीं कर सकते या TDS चालान जमा नहीं कर सकते। आवेदन फॉर्म 49B का उपयोग करके NSDL पोर्टल के माध्यम से किए जाते हैं। Byalance संपूर्ण TAN आवेदन प्रक्रिया संभालता है और आमतौर पर 7-10 कार्यदिवसों में आपका TAN प्राप्त करता है।',
    },
    {
      question: 'मेरा पिछले वर्ष का TDS डिफ़ॉल्ट बकाया है। क्या Byalance इसे ठीक कर सकता है?',
      answer:
        'हां। Byalance बकाया ब्याज, धारा 234E के तहत लेट फीस और TRACES डिमांड नोटिस सहित पुराने TDS डिफ़ॉल्ट सुलझाने में विशेषज्ञ है। हम करेक्शन स्टेटमेंट दाखिल करते हैं, बकाया ब्याज की गणना करते हैं, स्वैच्छिक भुगतान में सहायता करते हैं और आकलन अधिकारी (Assessing Officer) से मिली सूचनाओं का जवाब देने में मदद करते हैं।',
    },
    {
      question: 'धारा 194N नकद निकासी TDS क्या है?',
      answer:
        'धारा 194N के तहत बैंकों और सहकारी समितियों को एक वित्तीय वर्ष में ₹1 करोड़ से अधिक की नकद निकासी पर 2% TDS काटना आवश्यक है (या यदि लगातार 3 वर्षों से ITR दाखिल नहीं किया गया है तो ₹20 लाख से ऊपर की राशि पर 2%)। Byalance नकद निकासी पैटर्न के प्रबंधन पर सलाह देता है और उच्च TDS दरों से बचने के लिए सुनिश्चित करता है कि आपका ITR फाइलिंग इतिहास अद्यतन रहे।',
    },
    {
      question: 'क्या Byalance धारा 197 के तहत कम TDS कटौती प्रमाणपत्र दिलाने में मदद कर सकता है?',
      answer:
        'हां। यदि आपकी कुल आयकर देनदारी डिफ़ॉल्ट TDS दर से कम है, तो Byalance धारा 197 के तहत आपके आकलन अधिकारी (Assessing Officer) से कम या शून्य TDS कटौती प्रमाणपत्र प्राप्त करने के लिए आयकर पोर्टल पर फॉर्म 13 तैयार कर फाइल कर सकता है।',
    },
  ],
  kn: [
    {
      question: 'TDS ಎಂದರೇನು ಮತ್ತು ಯಾರು ಅದನ್ನು ಕಡಿತಗೊಳಿಸಬೇಕು?',
      answer:
        'TDS (ಮೂಲದಲ್ಲೇ ತೆರಿಗೆ ಕಡಿತ) ಎಂದರೆ ಪಾವತಿದಾರರು ಸಂಬಳ, ಬಾಡಿಗೆ, ಗುತ್ತಿಗೆದಾರರ ಶುಲ್ಕ, ವೃತ್ತಿಪರ ಶುಲ್ಕ ಮತ್ತು ಬಡ್ಡಿಯಂತಹ ಕೆಲವು ಪಾವತಿಗಳನ್ನು ಮಾಡುವ ಮೊದಲು ನಿರ್ದಿಷ್ಟ ದರದಲ್ಲಿ ತೆರಿಗೆ ಕಡಿತಗೊಳಿಸುವ ವಿಧಾನವಾಗಿದೆ. ಖಾತೆಗಳು ಆಡಿಟ್ ಆಗುವ ಯಾವುದೇ ವ್ಯವಹಾರ ಅಥವಾ ವ್ಯಕ್ತಿ, ಅಥವಾ ವರ್ಷಕ್ಕೆ ₹2.4 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು ಬಾಡಿಗೆ ಪಾವತಿಸುವವರು TDS ಕಡಿತಗೊಳಿಸಬೇಕು. Byalance ನಿಮ್ಮ ನಿಖರ TDS ಹೊಣೆಗಾರಿಕೆಗಳನ್ನು ನಿರ್ಧರಿಸಿ ಮೊದಲ ದಿನದಿಂದಲೇ ಅನುಸರಣೆ ವ್ಯವಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸುತ್ತದೆ.',
    },
    {
      question: 'TDS ಕಡಿತಗೊಳಿಸದಿದ್ದರೆ ಅಥವಾ ಜಮಾ ಮಾಡದಿದ್ದರೆ ದಂಡ ಏನು?',
      answer:
        'ನೀವು TDS ಕಡಿತಗೊಳಿಸಲು ವಿಫಲವಾದರೆ, TDS ಕಡಿತಗೊಳಿಸಬೇಕಾದ ದಿನಾಂಕದಿಂದ ತಿಂಗಳಿಗೆ 1% ಬಡ್ಡಿ ಪಾವತಿಸಬೇಕಾಗುತ್ತದೆ. TDS ಕಡಿತಗೊಳಿಸಿ ಸರ್ಕಾರಕ್ಕೆ ಜಮಾ ಮಾಡದಿದ್ದರೆ, ಬಡ್ಡಿ ತಿಂಗಳಿಗೆ 1.5% ಆಗಿರುತ್ತದೆ. ಜೊತೆಗೆ ಸೆಕ್ಷನ್ 40(a)(ia) ಅಡಿಯಲ್ಲಿ TDS ಕಡಿತಗೊಳಿಸದ ವೆಚ್ಚವನ್ನು ಆದಾಯ ತೆರಿಗೆ ಇಲಾಖೆಯು ತಿರಸ್ಕರಿಸಬಹುದು, ಇದು ನಿಮ್ಮ ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಗಮನಾರ್ಹವಾಗಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಸರ್ಕಾರಕ್ಕೆ TDS ಜಮಾ ಮಾಡಲು ಕೊನೆಯ ದಿನಾಂಕ ಯಾವಾಗ?',
      answer:
        'ಮಾರ್ಚ್ ಹೊರತುಪಡಿಸಿ ಯಾವುದೇ ತಿಂಗಳಲ್ಲಿ ಕಡಿತಗೊಳಿಸಿದ TDS ಅನ್ನು ಮುಂದಿನ ತಿಂಗಳ 7 ರೊಳಗೆ ಸರ್ಕಾರಕ್ಕೆ ಜಮಾ ಮಾಡಬೇಕು. ಮಾರ್ಚ್ ಕಡಿತಗಳಿಗೆ ಕೊನೆಯ ದಿನಾಂಕ ಏಪ್ರಿಲ್ 30. TDS ರಿಟರ್ನ್‌ಗಳನ್ನು (ಸಂಬಳಕ್ಕೆ ಫಾರ್ಮ್ 24Q, ಸಂಬಳೇತರ ಪಾವತಿಗಳಿಗೆ 26Q) ತ್ರೈಮಾಸಿಕವಾಗಿ ಕ್ರಮವಾಗಿ ಜುಲೈ 31, ಅಕ್ಟೋಬರ್ 31, ಜನವರಿ 31 ಮತ್ತು ಮೇ 31 ರೊಳಗೆ ಸಲ್ಲಿಸಬೇಕು. Byalance ಎಲ್ಲಾ ಚಲನ್ ಪಾವತಿಗಳು ಮತ್ತು ತ್ರೈಮಾಸಿಕ ಫೈಲಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Form 16 ಮತ್ತು Form 16A ಎಂದರೇನು?',
      answer:
        'Form 16 ಎಂಬುದು ಸಂಬಳದ ಮೇಲಿನ TDS ಗಾಗಿ ಉದ್ಯೋಗದಾತರು ಉದ್ಯೋಗಿಗೆ ನೀಡುವ ಪ್ರಮಾಣಪತ್ರವಾಗಿದ್ದು, ಸಂಬಳದ ವಿವರಗಳು ಮತ್ತು ತೆರಿಗೆ ಲೆಕ್ಕಾಚಾರವನ್ನು ಹೊಂದಿರುತ್ತದೆ. Form 16A ಗುತ್ತಿಗೆದಾರರ ಶುಲ್ಕ, ಬಾಡಿಗೆ, ವೃತ್ತಿಪರ ಶುಲ್ಕ ಇತ್ಯಾದಿ ಸಂಬಳೇತರ ಪಾವತಿಗಳ TDS ಪ್ರಮಾಣಪತ್ರವಾಗಿದೆ. ಹಣಕಾಸು ವರ್ಷ ಮುಗಿದ ನಂತರ ನಿಗದಿತ ಗಡುವಿನೊಳಗೆ ಎರಡನ್ನೂ ನೀಡಬೇಕು. Byalance ಎರಡೂ ಫಾರ್ಮ್‌ಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಪಾವತಿದಾರರಿಗೆ ಸಕಾಲದಲ್ಲಿ ನೀಡುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
    },
    {
      question: 'TAN ಎಂದರೇನು ಮತ್ತು ಅದಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) ಎಂಬುದು TDS ಕಡಿತಗೊಳಿಸುವ ಪ್ರತಿಯೊಂದು ಸಂಸ್ಥೆಗೆ ಕಡ್ಡಾಯವಾದ 10-ಅಂಕಿಯ ಆಲ್ಫಾನ್ಯೂಮರಿಕ್ ಸಂಖ್ಯೆಯಾಗಿದೆ. TAN ಇಲ್ಲದೆ, ನೀವು TDS ರಿಟರ್ನ್‌ಗಳನ್ನು ಸಲ್ಲಿಸಲು ಅಥವಾ TDS ಚಲನ್‌ಗಳನ್ನು ಜಮಾ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ಫಾರ್ಮ್ 49B ಬಳಸಿ NSDL ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ. Byalance ಸಂಪೂರ್ಣ TAN ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸಿ ಸಾಮಾನ್ಯವಾಗಿ 7-10 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ TAN ಪಡೆಯುತ್ತದೆ.',
    },
    {
      question: 'ಹಿಂದಿನ ವರ್ಷದ TDS ಬಾಕಿ/ಡಿಫಾಲ್ಟ್ ಇದೆ. Byalance ಅದನ್ನು ಸರಿಪಡಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಬಾಕಿ ಬಡ್ಡಿ, ಸೆಕ್ಷನ್ 234E ವಿಳಂಬ ಶುಲ್ಕ ಮತ್ತು TRACES ಬೇಡಿಕೆ ನೋಟಿಸ್‌ಗಳು ಸೇರಿದಂತೆ ಹಿಂದಿನ TDS ಡಿಫಾಲ್ಟ್‌ಗಳನ್ನು ಪರಿಹರಿಸುವಲ್ಲಿ Byalance ಪರಿಣತಿ ಹೊಂದಿದೆ. ನಾವು ತಿದ್ದುಪಡಿ ಹೇಳಿಕೆಗಳನ್ನು ಸಲ್ಲಿಸುತ್ತೇವೆ, ಬಾಕಿ ಬಡ್ಡಿಯನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತೇವೆ, ಸ್ವಯಂಪ್ರೇರಿತ ಪಾವತಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಮೌಲ್ಯಮಾಪನ ಅಧಿಕಾರಿಯ (Assessing Officer) ಸೂಚನೆಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಲು ನೆರವಾಗುತ್ತೇವೆ.',
    },
    {
      question: 'ಸೆಕ್ಷನ್ 194N ನಗದು ಹಿಂಪಡೆಯುವ TDS ಎಂದರೇನು?',
      answer:
        'ಸೆಕ್ಷನ್ 194N ಅಡಿಯಲ್ಲಿ ಬ್ಯಾಂಕುಗಳು ಮತ್ತು ಸಹಕಾರಿ ಸಂಘಗಳು ಹಣಕಾಸು ವರ್ಷದಲ್ಲಿ ₹1 ಕೋಟಿಗಿಂತ ಹೆಚ್ಚಿನ ನಗದು ಹಿಂಪಡೆಯುವಿಕೆಗೆ 2% TDS ಕಡಿತಗೊಳಿಸಬೇಕು (ಅಥವಾ 3 ವರ್ಷ ITR ಸಲ್ಲಿಸದಿದ್ದರೆ ₹20 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಮೊತ್ತಕ್ಕೆ 2%). ಹೆಚ್ಚಿನ TDS ದರಗಳನ್ನು ತಪ್ಪಿಸಲು ನಗದು ಹಿಂಪಡೆಯುವ ವಿಧಾನಗಳ ಬಗ್ಗೆ Byalance ಸಲಹೆ ನೀಡುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ITR ಫೈಲಿಂಗ್ ಇತಿಹಾಸವನ್ನು ನವೀಕೃತವಾಗಿಡುತ್ತದೆ.',
    },
    {
      question: 'ಸೆಕ್ಷನ್ 197 ಅಡಿಯಲ್ಲಿ ಕಡಿಮೆ TDS ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು Byalance ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. ನಿಮ್ಮ ಒಟ್ಟು ಆದಾಯ ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆ ಡೀಫಾಲ್ಟ್ TDS ದರಕ್ಕಿಂತ ಕಡಿಮೆಯಿದ್ದರೆ, ಸೆಕ್ಷನ್ 197 ಅಡಿಯಲ್ಲಿ ನಿಮ್ಮ ಮೌಲ್ಯಮಾಪನ ಅಧಿಕಾರಿಯಿಂದ (Assessing Officer) ಕಡಿಮೆ ಅಥವಾ ಶೂನ್ಯ TDS ಕಡಿತ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಲು Byalance ಆದಾಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಫಾರ್ಮ್ 13 ಸಿದ್ಧಪಡಿಸಿ ಸಲ್ಲಿಸುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'TDS అంటే ఏమిటి మరియు ఎవరు కట్ చేయాలి?',
      answer:
        'TDS (మూలం వద్ద పన్ను కోత) అంటే చెల్లింపుదారు జీతం, అద్దె, కాంట్రాక్టర్ ఫీజు, ప్రొఫెషనల్ ఛార్జీలు మరియు వడ్డీ వంటి కొన్ని చెల్లింపులు చేసే ముందు నిర్దిష్ట రేట్ల వద్ద పన్ను కట్ చేసే విధానం. ఖాతాలు ఆడిట్ చేయబడే ఏదైనా వ్యాపారం లేదా వ్యక్తి, లేదా సంవత్సరానికి ₹2.4 లక్షలకు మించి అద్దె చెల్లించేవారు TDS కట్ చేయాలి. Byalance మీ ఖచ్చితమైన TDS బాధ్యతలను నిర్ణయించి మొదటి రోజు నుండే సమ్మతి వ్యవస్థను ఏర్పాటు చేస్తుంది.',
    },
    {
      question: 'TDS కట్ చేయకపోతే లేదా జమ చేయకపోతే జరిమానా ఎంత?',
      answer:
        'మీరు TDS కట్ చేయడంలో విఫలమైతే, TDS కట్ చేయాల్సిన తేదీ నుండి నెలకు 1% వడ్డీ చెల్లించాల్సి ఉంటుంది. TDS కట్ చేసి ప్రభుత్వానికి జమ చేయకపోతే నెలకు 1.5% వడ్డీ పడుతుంది. అదనంగా, సెక్షన్ 40(a)(ia) కింద TDS కట్ చేయని ఖర్చును ఆదాయపు పన్ను శాఖ నిరాకరించవచ్చు, దీనివల్ల మీ పన్ను బాధ్యత గణనీయంగా పెరుగుతుంది.',
    },
    {
      question: 'ప్రభుత్వానికి TDS ఎప్పుడు జమ చేయాలి?',
      answer:
        'మార్చి నెల మినహా ఏ నెలలోనైనా కట్ చేసిన TDS ను మరుసటి నెల 7వ తేదీలోపు ప్రభుత్వానికి జమ చేయాలి. మార్చి కోతలకు గడువు తేదీ ఏప్రిల్ 30. TDS రిటర్నులు (జీతానికి ఫారమ్ 24Q, జీతేతర చెల్లింపులకు 26Q) త్రైమాసికంగా వరుసగా జూలై 31, అక్టోబర్ 31, జనవరి 31 మరియు మే 31 లోపు దాఖలు చేయాలి. Byalance అన్ని చలాన్ చెల్లింపులు మరియు త్రైమాసిక ఫైలింగ్‌లను నిర్వహిస్తుంది.',
    },
    {
      question: 'Form 16 మరియు Form 16A అంటే ఏమిటి?',
      answer:
        'Form 16 అనేది జీతంపై కట్ చేసిన TDS కోసం యజమాని ఉద్యోగికి జారీ చేసే సర్టిఫికేట్, ఇందులో జీతం వివరాలు మరియు పన్ను గణన ఉంటాయి. Form 16A అనేది జీతేతర చెల్లింపులకు (కాంట్రాక్టర్ ఫీజు, అద్దె, ప్రొఫెషనల్ ఛార్జీలు మొదలైనవి) TDS సర్టిఫికేట్. ఆర్థిక సంవత్సరం ముగిసిన తర్వాత నిర్దిష్ట గడువులోగా రెండింటినీ జారీ చేయాలి. Byalance రెండింటినీ సిద్ధం చేసి సకాలంలో అందజేసేలా చూస్తుంది.',
    },
    {
      question: 'TAN అంటే ఏమిటి మరియు ఎలా దరఖాస్తు చేయాలి?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) అనేది TDS కట్ చేసే ప్రతి సంస్థకు తప్పనిసరి అయిన 10-అంకెల ఆల్ఫాన్యూమరిక్ నంబర్. TAN లేకుండా మీరు TDS రిటర్నులు వేయలేరు లేదా TDS చలాన్లు జమ చేయలేరు. ఫారమ్ 49B ఉపయోగించి NSDL పోర్టల్ ద్వారా దరఖాస్తు చేయాలి. Byalance పూర్తి TAN దరఖాస్తు ప్రక్రియను చూసుకొని సాధారణంగా 7-10 పని దినాలలో TAN అందిస్తుంది.',
    },
    {
      question: 'గత సంవత్సరం నుండి TDS డిఫాల్ట్ ఉంది. Byalance పరిష్కరించగలదా?',
      answer:
        'అవును. చెల్లించని వడ్డీ, సెక్షన్ 234E కింద లేట్ ఫీజు మరియు TRACES డిమాండ్ నోటీసులతో సహా పాత TDS డిఫాల్ట్‌లను పరిష్కరించడంలో Byalance నైపుణ్యం కలిగి ఉంది. మేము కరెక్షన్ స్టేట్‌మెంట్లు వేస్తాము, బకాయి వడ్డీని లెక్కిస్తాము, స్వచ్ఛంద చెల్లింపులో సహాయం చేస్తాము మరియు అసెసింగ్ ఆఫీసర్ (Assessing Officer) నోటీసులకు సమాధానం ఇవ్వడంలో సహాయపడతాము.',
    },
    {
      question: 'సెక్షన్ 194N నగదు ఉపసంహరణ TDS అంటే ఏమిటి?',
      answer:
        'సెక్షన్ 194N ప్రకారం బ్యాంకులు మరియు సహకార సంఘాలు ఒక ఆర్థిక సంవత్సరంలో ₹1 కోటికి మించి నగదు విత్‌డ్రా చేస్తే 2% TDS కట్ చేయాలి (లేదా 3 ఏళ్లు ITR వేయకపోతే ₹20 లక్షలపై 2%). అధిక TDS రేట్లను నివారించడానికి నగదు ఉపసంహరణ విధానాలపై Byalance సలహా ఇస్తుంది మరియు మీ ITR ఫైలింగ్ చరిత్రను అప్‌డేట్‌గా ఉంచుతుంది.',
    },
    {
      question: 'సెక్షన్ 197 కింద తక్కువ TDS సర్టిఫికేట్ పొందడానికి Byalance సహాయపడుతుందా?',
      answer:
        'అవును. మీ మొత్తం ఆదాయపు పన్ను బాధ్యత సాధారణ TDS రేటు కంటే తక్కువగా ఉంటే, సెక్షన్ 197 కింద మీ అసెసింగ్ ఆఫీసర్ (Assessing Officer) నుండి తక్కువ లేదా నిల్ TDS సర్టిఫికేట్ పొందడానికి Byalance ఆదాయపు పన్ను పోర్టల్‌లో ఫారమ్ 13 సిద్ధం చేసి ఫైల్ చేస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'TDS म्हणजे काय आणि कोणी कापावा लागतो?',
      answer:
        'TDS (उगमस्थानी कर कपात) ही अशी व्यवस्था आहे जिथे देयक देणारी व्यक्ती पगार, भाडे, कंत्राटदार शुल्क, व्यावसायिक शुल्क आणि व्याज यांसारखी देयके देण्यापूर्वी ठरलेल्या दराने कर कापते. ज्यांच्या खात्यांचे ऑडिट होते असा कोणताही व्यवसाय किंवा व्यक्ती, किंवा जे वार्षिक ₹2.4 लाखांहून अधिक भाडे देतात त्यांनी TDS कापणे बंधनकारक आहे. Byalance तुमच्या नेमक्या TDS जबाबदाऱ्या निश्चित करून पहिल्या दिवसापासून अनुपालन प्रणाली तयार करते.',
    },
    {
      question: 'TDS न कापल्यास किंवा जमा न केल्यास काय दंड होतो?',
      answer:
        'जर तुम्ही TDS कापण्यात अपयशी ठरलात, तर TDS कापायच्या तारखेपासून दरमहा 1% दराने व्याज भरावे लागते. TDS कापून सरकारकडे जमा न केल्यास दरमहा 1.5% व्याज लागते. याव्यतिरिक्त, कलम 40(a)(ia) अंतर्गत ज्या खर्चावर TDS कापला गेला नाही तो खर्च आयकर विभागाकडून नामंजूर केला जाऊ शकतो, ज्यामुळे तुमचे कर दायित्व लक्षणीयरीत्या वाढते.',
    },
    {
      question: 'सरकारकडे TDS जमा करण्याची मुदत कधी असते?',
      answer:
        'मार्च वगळता कोणत्याही महिन्यात कापलेला TDS पुढील महिन्याच्या 7 तारखेपर्यंत सरकारकडे जमा करावा लागतो. मार्चच्या कपातीसाठी देय तारीख 30 एप्रिल आहे. TDS रिटर्न्स (पगारासाठी फॉर्म 24Q, बिगर-पगार देयकांसाठी 26Q) अनुक्रमे 31 जुलै, 31 ऑक्टोबर, 31 जानेवारी आणि 31 मे रोजी त्रैमासिक भरले जातात. Byalance सर्व चलन देयके आणि त्रैमासिक फायलिंग सांभाळते.',
    },
    {
      question: 'Form 16 आणि Form 16A म्हणजे काय?',
      answer:
        'Form 16 हे पगारावर कापलेल्या TDS साठी नियोक्त्याकडून कर्मचाऱ्याला दिले जाणारे प्रमाणपत्र असते, ज्यात पगाराचा तपशील आणि कर मोजणी असते. Form 16A हे बिगर-पगार देयकांचे (कंत्राटदार शुल्क, भाडे, व्यावसायिक शुल्क इ.) TDS प्रमाणपत्र असते. आर्थिक वर्ष संपल्यानंतर ठराविक मुदतीत दोन्ही जारी करणे आवश्यक असते. Byalance दोन्ही फॉर्म तयार करते आणि ते वेळेवर दिले जातील याची खात्री करते.',
    },
    {
      question: 'TAN म्हणजे काय आणि अर्ज कसा करावा?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) हा TDS कापणाऱ्या प्रत्येक संस्थेसाठी अनिवार्य असलेला 10-अंकी अल्फान्यूमेरिक क्रमांक आहे. TAN शिवाय तुम्ही TDS रिटर्न भरू शकत नाही किंवा TDS चलन जमा करू शकत नाही. फॉर्म 49B वापरून NSDL पोर्टलद्वारे अर्ज केले जातात. Byalance संपूर्ण TAN अर्ज प्रक्रिया सांभाळते आणि साधारणपणे 7-10 कामकाजाच्या दिवसांत TAN मिळवून देते.',
    },
    {
      question: 'माझ्याकडे मागील वर्षाचा TDS डिफॉल्ट आहे. Byalance तो दुरुस्त करू शकते का?',
      answer:
        'होय. थकीत व्याज, कलम 234E अंतर्गत विलंब शुल्क आणि TRACES डिमांड नोटिसांसह जुने TDS डिफॉल्ट सोडवण्यात Byalance तज्ज्ञ आहे. आम्ही दुरुस्ती विवरणे भरतो, थकीत व्याजाची गणना करतो, ऐच्छिक पेमेंटमध्ये मदत करतो आणि असेसिंग ऑफिसरच्या (Assessing Officer) सूचनांना उत्तर देण्यास मदत करतो.',
    },
    {
      question: 'कलम 194N रोख रक्कम काढण्यावरील TDS म्हणजे काय?',
      answer:
        'कलम 194N अंतर्गत बँका आणि सहकारी संस्थांना आर्थिक वर्षात ₹1 कोटींहून अधिक रोख रक्कम काढल्यास 2% TDS कापावा लागतो (किंवा 3 वर्षे ITR न भरल्यास ₹20 लाखांवरील रकमेवर 2%). जास्त TDS दर टाळण्यासाठी Byalance रोख काढण्याच्या पद्धतींचे व्यवस्थापन करण्याबाबत सल्ला देते आणि तुमचा ITR फायलिंग इतिहास अद्ययावत ठेवते.',
    },
    {
      question: 'कलम 197 अंतर्गत कमी TDS प्रमाणपत्र मिळवण्यास Byalance मदत करू शकते का?',
      answer:
        'होय. तुमचे एकूण आयकर दायित्व डीफॉल्ट TDS दरापेक्षा कमी असल्यास, कलम 197 अंतर्गत तुमच्या असेसिंग ऑफिसरकडून (Assessing Officer) कमी किंवा शून्य TDS कपात प्रमाणपत्र मिळवण्यासाठी Byalance आयकर पोर्टलवर फॉर्म 13 तयार करून दाखल करू शकते.',
    },
  ],
  ta: [
    {
      question: 'TDS என்றால் என்ன, யார் பிடித்தம் செய்ய வேண்டும்?',
      answer:
        'TDS (மூலத்தில் வரி பிடித்தம்) என்பது சம்பளம், வாடகை, ஒப்பந்தக் கட்டணம், தொழில்முறைக் கட்டணம் மற்றும் வட்டி போன்ற குறிப்பிட்ட கொடுப்பனவுகளைச் செய்யும் முன் பணம் செலுத்துபவர் குறிப்பிட்ட விகிதங்களில் வரி பிடித்தம் செய்யும் முறையாகும். கணக்குகள் தணிக்கை செய்யப்படும் எந்தவொரு வணிகம் அல்லது தனிநபர், அல்லது ஆண்டுக்கு ₹2.4 லட்சத்திற்கு மேல் வாடகை செலுத்துவோர் TDS பிடிக்க வேண்டும். Byalance உங்கள் சரியான TDS கடமைகளைத் தீர்மானித்து முதல் நாளிலிருந்தே இணக்க அமைப்பை உருவாக்குகிறது.',
    },
    {
      question: 'TDS பிடிக்காவிட்டால் அல்லது செலுத்தாவிட்டால் என்ன அபராதம்?',
      answer:
        'நீங்கள் TDS பிடிக்கத் தவறினால், TDS பிடித்திருக்க வேண்டிய தேதியிலிருந்து மாதம் 1% வட்டி செலுத்த வேண்டும். TDS பிடித்து அரசிடம் செலுத்தத் தவறினால் வட்டி மாதம் 1.5% ஆகும். கூடுதலாக, பிரிவு 40(a)(ia) கீழ் TDS பிடிக்கப்படாத செலவை வருமான வரித் துறை அனுமதிக்காமல் போகலாம், இது உங்கள் வரிப் பொறுப்பைக் கணிசமாக அதிகரிக்கும்.',
    },
    {
      question: 'அரசிடம் TDS எப்போது செலுத்த வேண்டும்?',
      answer:
        'மார்ச் தவிர மற்ற எந்த மாதத்திலும் பிடித்தம் செய்யப்பட்ட TDS அடுத்த மாதம் 7-ஆம் தேதிக்குள் அரசிடம் செலுத்தப்பட வேண்டும். மார்ச் பிடித்தங்களுக்கு கடைசி தேதி ஏப்ரல் 30. TDS ரிட்டர்ன்கள் (சம்பளத்திற்கு படிவம் 24Q, சம்பளம் அல்லாததற்கு 26Q) காலாண்டுக்கு ஒருமுறை முறையே ஜூலை 31, அக்டோபர் 31, ஜனவரி 31 மற்றும் மே 31 ஆகிய தேதிகளில் தாக்கல் செய்யப்பட வேண்டும். Byalance அனைத்து சலான் கட்டணங்கள் மற்றும் காலாண்டு தாக்கல்களை நிர்வகிக்கிறது.',
    },
    {
      question: 'Form 16 மற்றும் Form 16A என்றால் என்ன?',
      answer:
        'Form 16 என்பது சம்பளத்தின் மீது பிடித்தம் செய்யப்பட்ட TDS-க்காக நிறுவனத்தால் ஊழியருக்கு வழங்கப்படும் சான்றிதழாகும், இதில் சம்பள விவரங்கள் மற்றும் வரி கணக்கீடு இருக்கும். Form 16A என்பது சம்பளம் அல்லாத கொடுப்பனவுகளுக்கான (ஒப்பந்தக் கட்டணம், வாடகை, தொழில்முறைக் கட்டணம் முதலியன) TDS சான்றிதழாகும். நிதியாண்டு முடிந்த பிறகு குறிப்பிட்ட காலக்கெடுவுக்குள் இரண்டும் வழங்கப்பட வேண்டும். Byalance இரண்டு படிவங்களையும் உருவாக்கி உரிய நேரத்தில் வழங்கப்படுவதை உறுதி செய்கிறது.',
    },
    {
      question: 'TAN என்றால் என்ன, எப்படி விண்ணப்பிப்பது?',
      answer:
        'TAN (Tax Deduction and Collection Account Number) என்பது TDS பிடிக்கும் ஒவ்வொரு நிறுவனத்திற்கும் கட்டாயமான 10-இலக்க ஆல்பாநியூமெரிக் (alphanumeric) எண்ணாகும். TAN இல்லாமல் நீங்கள் TDS ரிட்டர்ன்களைத் தாக்கல் செய்யவோ TDS சலான்களைச் செலுத்தவோ முடியாது. படிவம் 49B மூலம் NSDL போர்ட்டலில் விண்ணப்பிக்கப்படுகிறது. Byalance முழு TAN விண்ணப்ப செயல்முறையையும் கையாண்டு வழக்கமாக 7-10 வேலை நாட்களில் TAN பெற்றுத் தருகிறது.',
    },
    {
      question: 'கடந்த ஆண்டின் TDS நிலுவை உள்ளது. Byalance அதைச் சரிசெய்யுமா?',
      answer:
        'ஆம். செலுத்தாத வட்டி, பிரிவு 234E தாமதக் கட்டணம் மற்றும் TRACES கோரிக்கை நோட்டீஸ்கள் உள்ளிட்ட முந்தைய TDS நிலுவைகளைத் தீர்ப்பதில் Byalance நிபுணத்துவம் பெற்றது. நாங்கள் திருத்த அறிக்கைகளைத் தாக்கல் செய்கிறோம், நிலுவை வட்டியைக் கணக்கிடுகிறோம், தன்னார்வக் கட்டணத்திற்கு உதவுகிறோம் மற்றும் மதிப்பீட்டு அதிகாரியின் (Assessing Officer) அறிவிப்புகளுக்குப் பதிலளிக்க உதவுகிறோம்.',
    },
    {
      question: 'பிரிவு 194N ரொக்க எடுப்பு TDS என்றால் என்ன?',
      answer:
        'பிரிவு 194N கீழ் வங்கிகள் மற்றும் கூட்டுறவு சங்கங்கள் நிதியாண்டில் ₹1 கோடிக்கு மேல் ரொக்கம் எடுக்கும்போது 2% TDS பிடிக்க வேண்டும் (அல்லது 3 ஆண்டுகள் ITR தாக்கல் செய்யாவிட்டால் ₹20 லட்சத்திற்கு மேல் 2%). அதிக TDS விகிதங்களைத் தவிர்க்க ரொக்க எடுப்பு முறைகளை நிர்வகிப்பதில் Byalance ஆலோசனை வழங்கி உங்கள் ITR தாக்கல் பதிவைப் புதுப்பித்த நிலையில் வைத்திருக்கிறது.',
    },
    {
      question: 'பிரிவு 197 கீழ் குறைந்த TDS சான்றிதழ் பெற Byalance உதவுமா?',
      answer:
        'ஆம். உங்கள் மொத்த வருமான வரிப் பொறுப்பு இயல்புநிலை TDS விகிதத்தை விடக் குறைவாக இருந்தால், பிரிவு 197 கீழ் உங்கள் மதிப்பீட்டு அதிகாரியிடமிருந்து (Assessing Officer) குறைந்த அல்லது பூஜ்ஜிய TDS பிடித்தம் சான்றிதழைப் பெற Byalance வருமான வரி போர்ட்டலில் படிவம் 13 தயார் செய்து தாக்கல் செய்யும்.',
    },
  ],
};

export const payrollFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: payrollFAQs,
  hi: [
    {
      question: 'पेरोल प्रोसेसिंग में क्या-क्या शामिल होता है?',
      answer:
        'पेरोल प्रोसेसिंग में वेतन गणना, वैधानिक कटौतियां (PF, ESI, प्रोफेशनल टैक्स, LWF), वेतन पर TDS, पे-स्लिप तैयार करना, पेरोल रजिस्टर बनाना, फॉर्म 16 जारी करना और वैधानिक रिटर्न (EPF, ESI, PT रिटर्न) दाखिल करना शामिल है। Byalance इस मासिक चक्र के हर चरण को संभालता है ताकि आपसे कोई समयसीमा न छूटे और गणना में कोई त्रुटि न हो।',
    },
    {
      question: 'क्या भारत में सभी व्यवसायों के लिए PF पंजीकरण अनिवार्य है?',
      answer:
        '20 या अधिक कर्मचारियों वाले व्यवसायों के लिए EPF (Employee Provident Fund) पंजीकरण अनिवार्य है। पंजीकरण के बाद, ₹15,000/माह तक कमाने वाले सभी कर्मचारियों का नामांकन आवश्यक है। नियोक्ता का योगदान मूल वेतन + DA का 12% होता है; कर्मचारी का योगदान भी 12% होता है। Byalance नए कर्मचारियों के लिए EPF पंजीकरण, मासिक ECR (Electronic Challan cum Return) फाइलिंग और UAN सक्रियण संभालता है।',
    },
    {
      question: 'ESI क्या है और किन व्यवसायों को पंजीकरण कराना होता है?',
      answer:
        'ESI (Employees\' State Insurance) ₹21,000/माह तक कमाने वाले कर्मचारियों के लिए एक सामाजिक सुरक्षा योजना है। यह 10 या अधिक कर्मचारियों (कुछ राज्यों में 20) वाले व्यवसायों के लिए अनिवार्य है। कर्मचारी का योगदान 0.75% और नियोक्ता का योगदान सकल वेतन का 3.25% होता है। Byalance ESI पंजीकरण, मासिक योगदान और अर्धवार्षिक रिटर्न फाइलिंग का प्रबंधन करता है।',
    },
    {
      question: 'Byalance के साथ पेरोल आउटसोर्सिंग का कोटेशन कैसे काम करता है?',
      answer:
        'Byalance आपके अनुपालन कार्यप्रवाह के साथ या एक स्वतंत्र सहायक सेवा के रूप में पेरोल प्रोसेसिंग प्रदान करता है। कोटेशन कर्मचारियों की संख्या और वैधानिक फाइलिंग आवश्यकताओं पर निर्भर करता है। आपके कर्मचारियों की संख्या और अनुपालन दायित्वों के आधार पर कस्टम कोट के लिए +91 74062 96116 पर व्हाट्सएप करें।',
    },
    {
      question: 'प्रोफेशनल टैक्स (PT) क्या है और यह किन राज्यों में आवश्यक है?',
      answer:
        'प्रोफेशनल टैक्स (PT) वेतनभोगी कर्मचारियों और स्व-नियोजित व्यक्तियों पर लगने वाला राज्य-स्तरीय कर है। यह कर्नाटक, महाराष्ट्र, पश्चिम बंगाल, आंध्र प्रदेश, तेलंगाना, तमिलनाडु, गुजरात और कई अन्य राज्यों में लागू है। कर्नाटक में नियोक्ता कर्मचारियों के वेतन से PT काटकर मासिक रूप से राज्य सरकार को जमा करता है। Byalance सभी लागू राज्यों के लिए PT पंजीकरण, मासिक कटौती और रिटर्न फाइलिंग संभालता है।',
    },
    {
      question: 'पेरोल में फुल एंड फाइनल सेटलमेंट (F&F) क्या है?',
      answer:
        'फुल एंड फाइनल सेटलमेंट कर्मचारी के अंतिम कार्यदिवस पर उन्हें देय सभी राशियों की गणना और भुगतान करने की प्रक्रिया है, जिसमें लंबित वेतन, अर्जित अवकाश नकदीकरण, ग्रेच्युटी (यदि लागू हो), प्रतिपूर्ति और किसी भी अग्रिम राशि की कटौती शामिल है। Byalance F&F गणना विवरण तैयार करता है, अंतिम भुगतान पर सही कर कटौती सुनिश्चित करता है और रिलीविंग दस्तावेज़ जारी करता है।',
    },
    {
      question: 'क्या Byalance रिमोट या कॉन्ट्रैक्ट कर्मचारियों का पेरोल संभाल सकता है?',
      answer:
        'हां। Byalance सभी प्रकार के कर्मचारियों का पेरोल संभालता है: पूर्णकालिक, अंशकालिक, कॉन्ट्रैक्ट और रिमोट कर्मचारी। कॉन्ट्रैक्टर्स के लिए, हम भुगतान किए गए शुल्क पर धारा 194C के तहत TDS संभालते हैं और 26Q अनुपालन सुनिश्चित करते हैं। विभिन्न राज्यों के रिमोट कर्मचारियों के लिए, हम अलग-अलग PT स्लैब का ध्यान रखते हैं और प्रत्येक व्यक्ति के लिए PF/ESI लागू होने का सही आकलन सुनिश्चित करते हैं।',
    },
    {
      question: 'Byalance मासिक पेरोल के लिए वैधानिक अनुपालन कैसे सुनिश्चित करता है?',
      answer:
        'Byalance नवीनतम सरकारी आदेशों के अनुसार अपडेट किए गए स्वचालित अनुपालन नियमों का उपयोग करके सभी वैधानिक कटौतियों की गणना करता है। हम मासिक EPF ECR रिटर्न, ESI मासिक भुगतान, PT चालान और 24Q तिमाही TDS रिटर्न समय पर दाखिल करते हैं, जिससे आपकी कंपनी के लिए अनुपालन जुर्माना समाप्त हो जाता है।',
    },
  ],
  kn: [
    {
      question: 'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿ ಏನು ಒಳಗೊಂಡಿರುತ್ತದೆ?',
      answer:
        'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆಯು ಸಂಬಳ ಲೆಕ್ಕಾಚಾರ, ಶಾಸನಬದ್ಧ ಕಡಿತಗಳು (PF, ESI, ವೃತ್ತಿಪರ ತೆರಿಗೆ, LWF), ಸಂಬಳದ ಮೇಲಿನ TDS, ಪೇ-ಸ್ಲಿಪ್ ತಯಾರಿಕೆ, ಪೇರೋಲ್ ರಿಜಿಸ್ಟರ್ ತಯಾರಿಕೆ, ಫಾರ್ಮ್ 16 ವಿತರಣೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್‌ಗಳನ್ನು (EPF, ESI, PT ರಿಟರ್ನ್‌ಗಳು) ಒಳಗೊಂಡಿದೆ. ನೀವು ಯಾವುದೇ ಗಡುವನ್ನು ತಪ್ಪಿಸದಂತೆ ಮತ್ತು ಲೆಕ್ಕಾಚಾರದ ದೋಷವಾಗದಂತೆ Byalance ಈ ಮಾಸಿಕ ಚಕ್ರದ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿ ಎಲ್ಲಾ ವ್ಯವಹಾರಗಳಿಗೆ PF ನೋಂದಣಿ ಕಡ್ಡಾಯವೇ?',
      answer:
        '20 ಅಥವಾ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಿಗಳನ್ನು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ EPF (Employee Provident Fund) ನೋಂದಣಿ ಕಡ್ಡಾಯವಾಗಿದೆ. ನೋಂದಣಿಯಾದ ನಂತರ, ತಿಂಗಳಿಗೆ ₹15,000 ವರೆಗೆ ಗಳಿಸುವ ಎಲ್ಲಾ ಉದ್ಯೋಗಿಗಳನ್ನು ದಾಖಲಿಸಬೇಕು. ಉದ್ಯೋಗದಾತರ ಕೊಡುಗೆ ಮೂಲ ವೇತನ + DA ಯ 12% ಆಗಿರುತ್ತದೆ; ಉದ್ಯೋಗಿಯ ಕೊಡುಗೆಯೂ 12% ಆಗಿರುತ್ತದೆ. ಹೊಸ ಉದ್ಯೋಗಿಗಳಿಗೆ EPF ನೋಂದಣಿ, ಮಾಸಿಕ ECR (Electronic Challan cum Return) ಫೈಲಿಂಗ್ ಮತ್ತು UAN ಸಕ್ರಿಯಗೊಳಿಸುವಿಕೆಯನ್ನು Byalance ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ESI ಎಂದರೇನು ಮತ್ತು ಯಾವ ವ್ಯವಹಾರಗಳು ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬೇಕು?',
      answer:
        'ESI (Employees\' State Insurance) ತಿಂಗಳಿಗೆ ₹21,000 ವರೆಗೆ ಗಳಿಸುವ ಉದ್ಯೋಗಿಗಳಿಗೆ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆಯಾಗಿದೆ. 10 ಅಥವಾ ಹೆಚ್ಚಿನ ಉದ್ಯೋಗಿಗಳಿರುವ ಸಂಸ್ಥೆಗಳಿಗೆ (ಕೆಲವು ರಾಜ್ಯಗಳಲ್ಲಿ 20) ಇದು ಕಡ್ಡಾಯವಾಗಿದೆ. ಉದ್ಯೋಗಿಯ ಕೊಡುಗೆ 0.75% ಮತ್ತು ಉದ್ಯೋಗದಾತರ ಕೊಡುಗೆ ಒಟ್ಟು ವೇತನದ 3.25% ಆಗಿರುತ್ತದೆ. Byalance ESI ನೋಂದಣಿ, ಮಾಸಿಕ ಕೊಡುಗೆಗಳು ಮತ್ತು ಅರ್ಧವಾರ್ಷಿಕ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್ ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಜೊತೆ ಪೇರೋಲ್ ಔಟ್‌ಸೋರ್ಸಿಂಗ್ ಕೋಟೇಶನ್ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
      answer:
        'Byalance ನಿಮ್ಮ ಅನುಸರಣೆ ಕಾರ್ಯಪ್ರವಾಹದ ಜೊತೆಗೆ ಅಥವಾ ಸ್ವತಂತ್ರ ಬೆಂಬಲ ಸೇವೆಯಾಗಿ ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನೀಡುತ್ತದೆ. ಕೋಟೇಶನ್ ಉದ್ಯೋಗಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ಫೈಲಿಂಗ್ ಅಗತ್ಯಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನಿಮ್ಮ ಸಿಬ್ಬಂದಿ ಸಂಖ್ಯೆ ಮತ್ತು ಅನುಸರಣೆ ಜವಾಬ್ದಾರಿಗಳ ಆಧಾರದ ಮೇಲೆ ಕಸ್ಟಮ್ ಕೋಟ್ ಪಡೆಯಲು +91 74062 96116 ಗೆ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
    },
    {
      question: 'ವೃತ್ತಿಪರ ತೆರಿಗೆ (PT) ಎಂದರೇನು ಮತ್ತು ಯಾವ ರಾಜ್ಯಗಳಲ್ಲಿ ಇದು ಅಗತ್ಯವಿದೆ?',
      answer:
        'ವೃತ್ತಿಪರ ತೆರಿಗೆ (PT) ವೇತನದಾರ ಉದ್ಯೋಗಿಗಳು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳ ಮೇಲೆ ವಿಧಿಸುವ ರಾಜ್ಯ ಮಟ್ಟದ ತೆರಿಗೆಯಾಗಿದೆ. ಇದು ಕರ್ನಾಟಕ, ಮಹಾರಾಷ್ಟ್ರ, ಪಶ್ಚಿಮ ಬಂಗಾಳ, ಆಂಧ್ರಪ್ರದೇಶ, ತೆಲಂಗಾಣ, ತಮಿಳುನಾಡು, ಗುಜರಾತ್ ಮತ್ತು ಇತರ ಹಲವು ರಾಜ್ಯಗಳಲ್ಲಿ ಅನ್ವಯಿಸುತ್ತದೆ. ಕರ್ನಾಟಕದಲ್ಲಿ, ಉದ್ಯೋಗದಾತರು ಉದ್ಯೋಗಿಗಳ ಸಂಬಳದಿಂದ PT ಕಡಿತಗೊಳಿಸಿ ಪ್ರತಿ ತಿಂಗಳು ರಾಜ್ಯ ಸರ್ಕಾರಕ್ಕೆ ಪಾವತಿಸುತ್ತಾರೆ. Byalance ಎಲ್ಲಾ ಅನ್ವಯಿಸುವ ರಾಜ್ಯಗಳಿಗೆ PT ನೋಂದಣಿ, ಮಾಸಿಕ ಕಡಿತ ಮತ್ತು ರಿಟರ್ನ್ ಫೈಲಿಂಗ್ ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಪೇರೋಲ್‌ನಲ್ಲಿ ಪೂರ್ಣ ಮತ್ತು ಅಂತಿಮ ಇತ್ಯರ್ಥ (F&F) ಎಂದರೇನು?',
      answer:
        'ಪೂರ್ಣ ಮತ್ತು ಅಂತಿಮ ಇತ್ಯರ್ಥ (F&F) ಎಂದರೆ ಉದ್ಯೋಗಿಯ ಕೊನೆಯ ಕೆಲಸದ ದಿನದಂದು ಬಾಕಿ ಸಂಬಳ, ಗಳಿಸಿದ ರಜೆ ನಗದೀಕರಣ, ಗ್ರಾಚ್ಯುಟಿ (ಅನ್ವಯಿಸಿದರೆ), ಮರುಪಾವತಿಗಳು ಮತ್ತು ಯಾವುದೇ ಮುಂಗಡಗಳ ಕಡಿತ ಸೇರಿದಂತೆ ಅವರಿಗೆ ಪಾವತಿಸಬೇಕಾದ ಎಲ್ಲಾ ಮೊತ್ತವನ್ನು ಲೆಕ್ಕಹಾಕಿ ಪಾವತಿಸುವ ಪ್ರಕ್ರಿಯೆಯಾಗಿದೆ. Byalance F&F ಲೆಕ್ಕಾಚಾರ ಪತ್ರವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ, ಅಂತಿಮ ಪಾವತಿಯ ಮೇಲೆ ತೆರಿಗೆಯನ್ನು ಸರಿಯಾಗಿ ಕಡಿತಗೊಳಿಸಿರುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ ಮತ್ತು ರಿಲೀವಿಂಗ್ ದಾಖಲೆಗಳನ್ನು ನೀಡುತ್ತದೆ.',
    },
    {
      question: 'ರಿಮೋಟ್ ಅಥವಾ ಗುತ್ತಿಗೆ ಉದ್ಯೋಗಿಗಳ ಪೇರೋಲ್ ಅನ್ನು Byalance ನಿರ್ವಹಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಪೂರ್ಣಕಾಲಿಕ, ಅರೆಕಾಲಿಕ, ಗುತ್ತಿಗೆ ಮತ್ತು ರಿಮೋಟ್ ಉದ್ಯೋಗಿಗಳು ಸೇರಿದಂತೆ ಎಲ್ಲಾ ರೀತಿಯ ಉದ್ಯೋಗಿಗಳ ಪೇರೋಲ್ ಅನ್ನು Byalance ನಿರ್ವಹಿಸುತ್ತದೆ. ಗುತ್ತಿಗೆದಾರರಿಗೆ, ಪಾವತಿಸಿದ ಶುಲ್ಕದ ಮೇಲೆ ಸೆಕ್ಷನ್ 194C ಅಡಿಯಲ್ಲಿ TDS ನಿರ್ವಹಿಸಿ 26Q ಅನುಸರಣೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತೇವೆ. ವಿವಿಧ ರಾಜ್ಯಗಳಲ್ಲಿರುವ ರಿಮೋಟ್ ಉದ್ಯೋಗಿಗಳಿಗೆ, ಬದಲಾಗುವ PT ಸ್ಲ್ಯಾಬ್‌ಗಳನ್ನು ಗಣನೆಗೆ ತೆಗೆದುಕೊಂಡು ಪ್ರತಿಯೊಬ್ಬರಿಗೂ PF/ESI ಅನ್ವಯಿಕತೆಯನ್ನು ಸರಿಯಾಗಿ ಮೌಲ್ಯಮಾಪನ ಮಾಡುತ್ತೇವೆ.',
    },
    {
      question: 'ಮಾಸಿಕ ಪೇರೋಲ್‌ಗೆ ಶಾಸನಬದ್ಧ ಅನುಸರಣೆಯನ್ನು Byalance ಹೇಗೆ ಖಚಿತಪಡಿಸುತ್ತದೆ?',
      answer:
        'Byalance ಇತ್ತೀಚಿನ ಸರ್ಕಾರಿ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನವೀಕರಿಸಲಾದ ಸ್ವಯಂಚಾಲಿತ ಅನುಸರಣೆ ನಿಯಮಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಎಲ್ಲಾ ಶಾಸನಬದ್ಧ ಕಡಿತಗಳನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತದೆ. ನಾವು ಮಾಸಿಕ EPF ECR ರಿಟರ್ನ್‌ಗಳು, ESI ಮಾಸಿಕ ಪಾವತಿಗಳು, PT ಚಲನ್‌ಗಳು ಮತ್ತು ತ್ರೈಮಾಸಿಕ 24Q TDS ರಿಟರ್ನ್‌ಗಳನ್ನು ಸಮಯಕ್ಕೆ ಸಲ್ಲಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನಿಮ್ಮ ಕಂಪನಿಗೆ ಅನುಸರಣೆ ದಂಡಗಳು ತಪ್ಪುತ್ತವೆ.',
    },
  ],
  te: [
    {
      question: 'పేరోల్ ప్రాసెసింగ్‌లో ఏమి ఉంటాయి?',
      answer:
        'పేరోల్ ప్రాసెసింగ్‌లో జీతాల లెక్కింపు, చట్టబద్ధమైన మినహాయింపులు (PF, ESI, ప్రొఫెషనల్ టాక్స్, LWF), జీతంపై TDS, పేస్లిప్ తయారీ, పేరోల్ రిజిస్టర్ తయారీ, ఫారమ్ 16 జారీ మరియు చట్టబద్ధమైన రిటర్న్ ఫైలింగ్‌లు (EPF, ESI, PT రిటర్న్‌లు) ఉంటాయి. మీరు ఏ గడువును కోల్పోకుండా మరియు లెక్కింపు లోపం లేకుండా Byalance ఈ నెలవారీ చక్రంలోని ప్రతి అడుగును నిర్వహిస్తుంది.',
    },
    {
      question: 'భారతదేశంలో అన్ని వ్యాపారాలకు PF రిజిస్ట్రేషన్ తప్పనిసరా?',
      answer:
        '20 లేదా అంతకంటే ఎక్కువ మంది ఉద్యోగులు ఉన్న వ్యాపారాలకు EPF (Employee Provident Fund) రిజిస్ట్రేషన్ తప్పనిసరి. నమోదు అయిన తర్వాత, నెలకు ₹15,000 వరకు సంపాదించే ఉద్యోగులందరినీ తప్పనిసరిగా చేర్చాలి. యజమాని వాటా ప్రాథమిక జీతం + DA లో 12%; ఉద్యోగి వాటా కూడా 12%. కొత్త ఉద్యోగులకు EPF రిజిస్ట్రేషన్, నెలవారీ ECR (Electronic Challan cum Return) ఫైలింగ్ మరియు UAN యాక్టివేషన్‌ను Byalance నిర్వహిస్తుంది.',
    },
    {
      question: 'ESI అంటే ఏమిటి మరియు ఏ వ్యాపారాలు నమోదు చేసుకోవాలి?',
      answer:
        'ESI (Employees\' State Insurance) నెలకు ₹21,000 వరకు సంపాదించే ఉద్యోగుల కోసం ఒక సామాజిక భద్రతా పథకం. 10 లేదా అంతకంటే ఎక్కువ మంది ఉద్యోగులు ఉన్న వ్యాపారాలకు (కొన్ని రాష్ట్రాల్లో 20) ఇది తప్పనిసరి. ఉద్యోగి వాటా 0.75% మరియు యజమాని వాటా స్థూల వేతనంలో 3.25% ఉంటుంది. Byalance ESI రిజిస్ట్రేషన్, నెలవారీ విరాళాలు మరియు అర్ధ-వార్షిక రిటర్న్ ఫైలింగ్‌ను నిర్వహిస్తుంది.',
    },
    {
      question: 'Byalance తో పేరోల్ అవుట్‌సోర్సింగ్ కొటేషన్ ఎలా పనిచేస్తుంది?',
      answer:
        'Byalance మీ కంప్లైన్స్ వర్క్‌ఫ్లోతో పాటుగా లేదా స్వతంత్ర సహాయక సేవగా పేరోల్ ప్రాసెసింగ్‌ను అందిస్తుంది. కొటేషన్లు ఉద్యోగుల సంఖ్య మరియు చట్టబద్ధమైన ఫైలింగ్ అవసరాలపై ఆధారపడి ఉంటాయి. మీ సిబ్బంది సంఖ్య మరియు కంప్లైన్స్ బాధ్యతల ఆధారంగా కస్టమ్ కొటేషన్ కోసం +91 74062 96116 కు వాట్సాప్ చేయండి.',
    },
    {
      question: 'ప్రొఫెషనల్ టాక్స్ (PT) అంటే ఏమిటి మరియు ఏ రాష్ట్రాల్లో ఇది అవసరం?',
      answer:
        'ప్రొఫెషనల్ టాక్స్ (PT) అనేది జీతం పొందే ఉద్యోగులు మరియు స్వయం ఉపాధి పొందుతున్న వ్యక్తులపై విధించే రాష్ట్ర స్థాయి పన్ను. ఇది కర్ణాటక, మహారాష్ట్ర, పశ్చిమ బెంగాల్, ఆంధ్రప్రదేశ్, తెలంగాణ, తమిళనాడు, గుజరాత్ మరియు అనేక ఇతర రాష్ట్రాల్లో వర్తిస్తుంది. కర్ణాటకలో, యజమాని ఉద్యోగుల జీతాల నుండి PT మినహాయించి ప్రతి నెలా రాష్ట్ర ప్రభుత్వానికి జమ చేస్తారు. Byalance వర్తించే అన్ని రాష్ట్రాలకు PT రిజిస్ట్రేషన్, నెలవారీ మినహాయింపు మరియు రిటర్న్ ఫైలింగ్‌ను నిర్వహిస్తుంది.',
    },
    {
      question: 'పేరోల్‌లో ఫుల్ అండ్ ఫైనల్ సెటిల్‌మెంట్ (F&F) అంటే ఏమిటి?',
      answer:
        'ఫుల్ అండ్ ఫైనల్ సెటిల్‌మెంట్ అంటే ఉద్యోగి చివరి పని దినాన పెండింగ్ జీతం, అర్జిత సెలవు ఎన్‌క్యాష్‌మెంట్, గ్రాట్యుటీ (వర్తిస్తే), రీయింబర్స్‌మెంట్లు మరియు ఏవైనా అడ్వాన్స్‌ల మినహాయింపుతో సహా ఉద్యోగికి చెల్లించాల్సిన అన్ని మొత్తాలను లెక్కించి చెల్లించే ప్రక్రియ. Byalance F&F గణన ప్రకటనను సిద్ధం చేస్తుంది, తుది చెల్లింపుపై పన్ను సరిగ్గా మినహాయించబడిందని నిర్ధారిస్తుంది మరియు రిలీవింగ్ డాక్యుమెంట్లను జారీ చేస్తుంది.',
    },
    {
      question: 'రిమోట్ లేదా కాంట్రాక్ట్ ఉద్యోగుల పేరోల్‌ను Byalance నిర్వహించగలదా?',
      answer:
        'అవును. ఫుల్-టైమ్, పార్ట్-టైమ్, కాంట్రాక్ట్ మరియు రిమోట్ వర్కర్లతో సహా అన్ని రకాల ఉద్యోగుల పేరోల్‌ను Byalance నిర్వహిస్తుంది. కాంట్రాక్టర్ల కోసం, చెల్లించిన ఫీజులపై సెక్షన్ 194C కింద TDS ను నిర్వహించి 26Q సమ్మతిని నిర్ధారిస్తాము. వివిధ రాష్ట్రాల్లోని రిమోట్ ఉద్యోగుల కోసం, మారుతున్న PT స్లాబ్‌లను పరిగణనలోకి తీసుకుని ప్రతి వ్యక్తికి PF/ESI వర్తింపును సరిగ్గా అంచనా వేస్తాము.',
    },
    {
      question: 'నెలవారీ పేరోల్ కోసం చట్టబద్ధమైన సమ్మతిని Byalance ఎలా నిర్ధారిస్తుంది?',
      answer:
        'తాజా ప్రభుత్వ ఆదేశాలకు అనుగుణంగా అప్‌డేట్ చేయబడిన ఆటోమేటెడ్ కంప్లైన్స్ నిబంధనలను ఉపయోగించి Byalance అన్ని చట్టబద్ధమైన మినహాయింపులను లెక్కిస్తుంది. మేము నెలవారీ EPF ECR రిటర్న్‌లు, ESI నెలవారీ చెల్లింపులు, PT చలాన్లు మరియు 24Q త్రైమాసిక TDS రిటర్న్‌లను సమయానికి దాఖలు చేస్తాము, తద్వారా మీ కంపెనీకి కంప్లైన్స్ జరిమానాలను నివారిస్తాము.',
    },
  ],
  mr: [
    {
      question: 'पेरोल प्रोसेसिंगमध्ये काय काय समाविष्ट असते?',
      answer:
        'पेरोल प्रोसेसिंगमध्ये पगार मोजणी, वैधानिक कपात (PF, ESI, प्रोफेशनल टॅक्स, LWF), पगारावरील TDS, पे-स्लिप तयार करणे, पेरोल रजिस्टर तयार करणे, फॉर्म 16 देणे आणि वैधानिक रिटर्न भरणे (EPF, ESI, PT रिटर्न) यांचा समावेश होतो. तुम्ही कोणतीही अंतिम मुदत चुकवू नये किंवा मोजणीत चूक होऊ नये म्हणून Byalance या मासिक चक्रातील प्रत्येक टप्पा हाताळते.',
    },
    {
      question: 'भारतात सर्व व्यवसायांसाठी PF नोंदणी अनिवार्य आहे का?',
      answer:
        '20 किंवा अधिक कर्मचारी असलेल्या व्यवसायांसाठी EPF (Employee Provident Fund) नोंदणी अनिवार्य आहे. नोंदणी झाल्यानंतर, दरमहा ₹15,000 पर्यंत पगार असणाऱ्या सर्व कर्मचाऱ्यांची नोंदणी करणे आवश्यक असते. नियोक्त्याचे योगदान मूळ पगार + DA च्या 12% असते; कर्मचाऱ्याचे योगदानही 12% असते. Byalance नवीन कर्मचाऱ्यांसाठी EPF नोंदणी, मासिक ECR (Electronic Challan cum Return) फायलिंग आणि UAN सक्रियकरण हाताळते.',
    },
    {
      question: 'ESI म्हणजे काय आणि कोणत्या व्यवसायांना नोंदणी आवश्यक आहे?',
      answer:
        'ESI (Employees\' State Insurance) ही दरमहा ₹21,000 पर्यंत कमावणाऱ्या कर्मचाऱ्यांसाठी सामाजिक सुरक्षा योजना आहे. 10 किंवा अधिक कर्मचारी असलेल्या व्यवसायांसाठी (काही राज्यांत 20) ही अनिवार्य आहे. कर्मचाऱ्याचे योगदान 0.75% आणि नियोक्त्याचे योगदान एकूण वेतनाच्या 3.25% असते. Byalance ESI नोंदणी, मासिक योगदान आणि सहामाही रिटर्न फायलिंगचे व्यवस्थापन करते.',
    },
    {
      question: 'Byalance सोबत पेरोल आउटसोर्सिंग कोटेशन कसे काम करते?',
      answer:
        'Byalance तुमच्या अनुपालन कार्यप्रवाहासोबत किंवा स्वतंत्र सहाय्यक सेवा म्हणून पेरोल प्रोसेसिंग देते. कोटेशन कर्मचाऱ्यांची संख्या आणि वैधानिक फायलिंग गरजांवर अवलंबून असते. तुमच्या कर्मचारी संख्येनुसार आणि अनुपालन जबाबदाऱ्यांनुसार कस्टम कोट मिळवण्यासाठी +91 74062 96116 वर व्हॉट्सॲप करा.',
    },
    {
      question: 'प्रोफेशनल टॅक्स (PT) म्हणजे काय आणि कोणत्या राज्यांत तो आवश्यक आहे?',
      answer:
        'प्रोफेशनल टॅक्स (PT) हा पगारदार कर्मचारी आणि स्वयंरोजगार करणाऱ्या व्यक्तींवर आकारला जाणारा राज्यस्तरीय कर आहे. हा कर्नाटक, महाराष्ट्र, पश्चिम बंगाल, आंध्र प्रदेश, तेलंगणा, तामिळनाडू, गुजरात आणि इतर अनेक राज्यांत लागू होतो. कर्नाटकात नियोक्ता कर्मचाऱ्यांच्या पगारातून PT कापून दरमहा राज्य सरकारकडे जमा करतो. Byalance सर्व लागू राज्यांसाठी PT नोंदणी, मासिक कपात आणि रिटर्न फायलिंग हाताळते.',
    },
    {
      question: 'पेरोलमध्ये फुल अँड फायनल सेटलमेंट (F&F) म्हणजे काय?',
      answer:
        'फुल अँड फायनल सेटलमेंट ही कर्मचाऱ्याच्या शेवटच्या कामाच्या दिवशी त्याला देय असलेली सर्व रक्कम मोजून देण्याची प्रक्रिया आहे, ज्यात थकीत पगार, अर्जित रजा रोखीकरण, ग्रॅच्युइटी (लागू असल्यास), प्रतिपूर्ती आणि कोणत्याही आगाऊ रकमेची कपात यांचा समावेश असतो. Byalance F&F गणना विवरणपत्र तयार करते, अंतिम पेमेंटवर योग्य कर कपात सुनिश्चित करते आणि रिलीव्हिंग कागदपत्रे जारी करते.',
    },
    {
      question: 'Byalance रिमोट किंवा कंत्राटी कर्मचाऱ्यांचे पेरोल हाताळू शकते का?',
      answer:
        'होय. पूर्णवेळ, अर्धवेळ, कंत्राटी आणि रिमोट कर्मचाऱ्यांसह सर्व प्रकारच्या कर्मचाऱ्यांचे पेरोल Byalance सांभाळते. कंत्राटदारांसाठी, आम्ही दिलेल्या शुल्कावर कलम 194C अंतर्गत TDS हाताळतो आणि 26Q पालन सुनिश्चित करतो. विविध राज्यांतील रिमोट कर्मचाऱ्यांसाठी, आम्ही बदलणारे PT स्लॅब लक्षात घेतो आणि प्रत्येक व्यक्तीसाठी PF/ESI लागू होण्याचे अचूक मूल्यांकन करतो.',
    },
    {
      question: 'मासिक पेरोलसाठी वैधानिक पालन Byalance कसे सुनिश्चित करते?',
      answer:
        'Byalance अद्ययावत सरकारी नियमांनुसार अपडेट केलेल्या स्वयंचलित अनुपालन नियमांचा वापर करून सर्व वैधानिक कपातींची मोजणी करते. आम्ही मासिक EPF ECR रिटर्न, ESI मासिक भरणा, PT चलन आणि 24Q त्रैमासिक TDS रिटर्न वेळेवर दाखल करतो, ज्यामुळे तुमच्या कंपनीसाठी अनुपालन दंड टळतात.',
    },
  ],
  ta: [
    {
      question: 'ஊதியப்பட்டியல் (Payroll) செயலாக்கத்தில் என்னென்ன அடங்கும்?',
      answer:
        'ஊதியப்பட்டியல் செயலாக்கத்தில் சம்பளக் கணக்கீடு, சட்டப்பூர்வப் பிடித்தங்கள் (PF, ESI, தொழில்முறை வரி, LWF), சம்பள TDS, சம்பளச் சீட்டு தயாரித்தல், ஊதியப் பதிவேடு தயாரித்தல், படிவம் 16 வழங்குதல் மற்றும் சட்டப்பூர்வ ரிட்டர்ன் தாக்கல் (EPF, ESI, PT ரிட்டர்ன்கள்) ஆகியவை அடங்கும். நீங்கள் எந்தக் காலக்கெடுவையும் தவறவிடாமலும் கணக்கீட்டுப் பிழை இல்லாமலும் இருக்க Byalance இந்த மாதாந்திர சுழற்சியின் ஒவ்வொரு படியையும் கையாளுகிறது.',
    },
    {
      question: 'இந்தியாவில் அனைத்து வணிகங்களுக்கும் PF பதிவு கட்டாயமா?',
      answer:
        '20 அல்லது அதற்கு மேற்பட்ட ஊழியர்களைக் கொண்ட வணிகங்களுக்கு EPF (Employee Provident Fund) பதிவு கட்டாயமாகும். பதிவு செய்தவுடன், மாதம் ₹15,000 வரை சம்பளம் பெறும் அனைத்து ஊழியர்களும் கட்டாயம் சேர்க்கப்பட வேண்டும். நிறுவனத்தின் பங்களிப்பு அடிப்படைச் சம்பளம் + DA-இல் 12%; ஊழியர் பங்களிப்பும் 12% ஆகும். புதிய ஊழியர்களுக்கான EPF பதிவு, மாதாந்திர ECR (Electronic Challan cum Return) தாக்கல் மற்றும் UAN செயல்பாட்டை Byalance கையாளுகிறது.',
    },
    {
      question: 'ESI என்றால் என்ன, எந்த வணிகங்கள் பதிவு செய்ய வேண்டும்?',
      answer:
        'ESI (Employees\' State Insurance) என்பது மாதம் ₹21,000 வரை சம்பாதிக்கும் ஊழியர்களுக்கான சமூகப் பாதுகாப்புத் திட்டமாகும். 10 அல்லது அதற்கு மேற்பட்ட ஊழியர்களைக் கொண்ட வணிகங்களுக்கு (சில மாநிலங்களில் 20) இது கட்டாயமாகும். ஊழியர் பங்களிப்பு 0.75% மற்றும் நிறுவனத்தின் பங்களிப்பு மொத்த ஊதியத்தில் 3.25% ஆகும். Byalance ESI பதிவு, மாதாந்திரப் பங்களிப்புகள் மற்றும் அரையாண்டு ரிட்டர்ன் தாக்கலை நிர்வகிக்கிறது.',
    },
    {
      question: 'Byalance உடன் பேரோல் அவுட்சோர்சிங் விலைப்பட்டியல் எவ்வாறு செயல்படுகிறது?',
      answer:
        'Byalance உங்கள் இணக்கப் பணிப்பாய்வுடன் சேர்ந்தோ அல்லது தனிப்பட்ட துணைச் சேவையாகவோ பேரோல் செயலாக்கத்தை வழங்குகிறது. கட்டணம் ஊழியர்களின் எண்ணிக்கை மற்றும் சட்டப்பூர்வத் தாக்கல் தேவைகளைப் பொறுத்தது. உங்கள் பணியாளர் எண்ணிக்கை மற்றும் இணக்கக் கடமைகளின் அடிப்படையில் தனிப்பயன் விலைப்பட்டியல் பெற +91 74062 96116 எண்ணிற்கு வாட்ஸ்அப் செய்யுங்கள்.',
    },
    {
      question: 'தொழில்முறை வரி (PT) என்றால் என்ன, எந்த மாநிலங்களில் இது தேவைப்படுகிறது?',
      answer:
        'தொழில்முறை வரி (PT) என்பது சம்பளம் பெறும் ஊழியர்கள் மற்றும் சுயதொழில் செய்பவர்கள் மீது விதிக்கப்படும் மாநில அளவிலான வரியாகும். இது கர்நாடகா, மகாராஷ்டிரா, மேற்கு வங்காளம், ஆந்திரப் பிரதேசம், தெலுங்கானா, தமிழ்நாடு, குஜராத் மற்றும் பல மாநிலங்களில் பொருந்தும். கர்நாடகாவில், நிறுவனம் ஊழியர்களின் சம்பளத்திலிருந்து PT-ஐப் பிடித்தம் செய்து மாதம் தோறும் மாநில அரசுக்குச் செலுத்துகிறது. Byalance பொருந்தும் அனைத்து மாநிலங்களுக்கும் PT பதிவு, மாதாந்திரப் பிடித்தம் மற்றும் ரிட்டர்ன் தாக்கலைக் கையாளுகிறது.',
    },
    {
      question: 'பேரோலில் முழு மற்றும் இறுதித் தீர்வு (F&F) என்றால் என்ன?',
      answer:
        'முழு மற்றும் இறுதித் தீர்வு என்பது ஒரு ஊழியரின் கடைசி வேலை நாளில் நிலுவையில் உள்ள சம்பளம், ஈட்டிய விடுப்புப் பணமாக்கல், கிராஜுவிட்டி (பொருந்தினால்), திருப்பிச் செலுத்தல்கள் மற்றும் முன்பணப் பிடித்தங்கள் உட்பட ஊழியருக்குச் சேர வேண்டிய அனைத்துத் தொகைகளையும் கணக்கிட்டுச் செலுத்தும் செயல்முறையாகும். Byalance F&F கணக்கீட்டு அறிக்கையைத் தயாரிக்கிறது, இறுதித் தொகையில் வரி சரியாகப் பிடித்தம் செய்யப்படுவதை உறுதி செய்கிறது மற்றும் பணிவிடுவிப்பு ஆவணங்களை வழங்குகிறது.',
    },
    {
      question: 'தொலைநிலை அல்லது ஒப்பந்த ஊழியர்களின் பேரோலை Byalance நிர்வகிக்குமா?',
      answer:
        'ஆம். முழுநேர, பகுதிநேர, ஒப்பந்த மற்றும் தொலைநிலை ஊழியர்கள் என அனைத்து வகையான ஊழியர்களின் பேரோலையும் Byalance நிர்வகிக்கிறது. ஒப்பந்ததாரர்களுக்கு, செலுத்தப்படும் கட்டணங்களின் மீது பிரிவு 194C-இன் கீழ் TDS-ஐக் கையாண்டு 26Q இணக்கத்தை உறுதி செய்கிறோம். பல மாநிலங்களில் உள்ள தொலைநிலை ஊழியர்களுக்கு, மாறுபடும் PT விகிதங்களைக் கணக்கில் கொண்டு ஒவ்வொரு நபருக்கும் PF/ESI பொருந்தக்கூடிய தன்மையைச் சரியாக மதிப்பிடுகிறோம்.',
    },
    {
      question: 'மாதாந்திர பேரோலுக்குச் சட்டப்பூர்வ இணக்கத்தை Byalance எவ்வாறு உறுதி செய்கிறது?',
      answer:
        'சமீபத்திய அரசாங்க ஆணைகளுக்கேற்ப புதுப்பிக்கப்பட்ட தானியங்கி இணக்க விதிகளைப் பயன்படுத்தி Byalance அனைத்துச் சட்டப்பூர்வப் பிடித்தங்களையும் கணக்கிடுகிறது. மாதாந்திர EPF ECR ரிட்டர்ன்கள், ESI மாதாந்திரக் கட்டணங்கள், PT சலான்கள் மற்றும் 24Q காலாண்டு TDS ரிட்டர்ன்களைச் சரியான நேரத்தில் தாக்கல் செய்கிறோம், இதன் மூலம் உங்கள் நிறுவனத்திற்கு இணக்க அபராதங்களைத் தவிர்க்கிறோம்.',
    },
  ],
};

export const accountingFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: accountingFAQs,
  hi: [
    {
      question: 'अकाउंटिंग और बुककीपिंग में क्या अंतर है?',
      answer:
        'बुककीपिंग दैनिक वित्तीय लेनदेन: बिक्री, खरीद, भुगतान और रसीदों को व्यवस्थित रूप से दर्ज करना है। अकाउंटिंग उस डेटा का सारांश तैयार करने, विश्लेषण करने और रिपोर्टिंग करने की व्यापक प्रक्रिया है ताकि P&L विवरण, बैलेंस शीट और टैक्स-रेडी वित्तीय विवरण तैयार किए जा सकें। Byalance दोनों संभालता है: मासिक आधार पर स्वच्छ बुककीपिंग और अनुपालन तथा व्यावसायिक निर्णयों के लिए औपचारिक अकाउंटिंग रिपोर्ट।',
    },
    {
      question: 'एक छोटे व्यवसाय को कितनी बार बुककीपिंग करनी चाहिए?',
      answer:
        'छोटे व्यवसायों को आदर्श रूप से मासिक बुककीपिंग करनी चाहिए। त्रैमासिक या वार्षिक बुककीपिंग से बैकलॉग, छूटा हुआ GST मिलान, गलत TDS फाइलिंग और कमजोर नकदी प्रवाह दृश्यता की समस्या होती है। Byalance मासिक चक्र पर काम करता है: हर महीने के पहले 10 कार्यदिवसों के भीतर सभी प्रविष्टियां दर्ज की जाती हैं, बैंक स्टेटमेंट का मिलान किया जाता है और रिपोर्ट साझा की जाती हैं।',
    },
    {
      question: 'Byalance किस अकाउंटिंग सॉफ्टवेयर का उपयोग करता है?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online और Excel-आधारित सेटअप के साथ काम करता है। हम बदलाव के लिए दबाव डालने के बजाय आपके मौजूदा सॉफ्टवेयर के अनुसार ढल जाते हैं। यदि आप शुरुआत से शुरू कर रहे हैं, तो हम बिना किसी अतिरिक्त शुल्क के आपके टर्नओवर, GST दायित्वों और टीम के आकार के आधार पर सही टूल की सिफारिश करते हैं और उसे सेटअप करते हैं।',
    },
    {
      question: 'बैंक समाधान (Bank Reconciliation) क्या है और यह क्यों महत्वपूर्ण है?',
      answer:
        'बैंक समाधान आपके अकाउंटिंग रिकॉर्ड को आपके बैंक स्टेटमेंट से मिलाने की प्रक्रिया है ताकि बिना दर्ज किए गए लेनदेन, बाउंस हुए चेक या बैंक शुल्क जैसी विसंगतियों की पहचान की जा सके। मासिक समाधान के बिना, आपकी पुस्तकों में गलत नकद शेष दिखाई दे सकता है जिससे गलत GST फाइलिंग या नकदी प्रवाह कुप्रबंधन हो सकता है। Byalance मानक रूप से हर महीने बैंक समाधान करता है।',
    },
    {
      question: 'Byalance कौन-कौन सी वित्तीय रिपोर्ट तैयार करता है?',
      answer:
        'Byalance मानक वित्तीय विवरणों का पूरा सेट तैयार करता है: लाभ-हानि खाता (आय विवरण), बैलेंस शीट, कैश फ्लो स्टेटमेंट, ट्रायल बैलेंस, प्राप्य खाता एजिंग (Accounts Receivable Aging), देय खाता एजिंग (Accounts Payable Aging) और बैंक समाधान रिपोर्ट, साथ ही आवश्यकता पड़ने पर मासिक MIS (Management Information System) रिपोर्टिंग।',
    },
    {
      question: 'Byalance मेरे वित्तीय रिकॉर्ड की डेटा सुरक्षा कैसे संभालता है?',
      answer:
        'Byalance ग्राहक के वित्तीय डेटा को सख्त गोपनीयता के साथ रखता है। दस्तावेज़ एन्क्रिप्टेड चैनलों (व्हाट्सएप या पासवर्ड सुरक्षा वाले ईमेल) के माध्यम से साझा किए जाते हैं, और पहुंच केवल नियुक्त अकाउंटेंट तक सीमित होती है। हम एक सख्त डेटा हैंडलिंग नीति का पालन करते हैं, जिसे आप वेबसाइट पर देख सकते हैं। हम किसी भी परिस्थिति में तीसरे पक्ष के साथ आपका डेटा साझा नहीं करते हैं।',
    },
    {
      question: 'क्या Byalance पिछले वर्षों के अव्यवस्थित खातों को ठीक कर सकता है?',
      answer:
        'हां। Byalance अधूरे, गलत या लंबित खातों वाले व्यवसायों के लिए डेटा क्लीनअप और कैच-अप बुककीपिंग सेवाएं प्रदान करता है। हम बैंक स्टेटमेंट, चालान और रसीदों से प्रविष्टियों का पुनर्निर्माण करते हैं, दायर GST और TDS रिटर्न से खातों का मिलान करते हैं और आपके खातों को अद्यतन करते हैं।',
    },
    {
      question: 'क्या Byalance वैधानिक या टैक्स ऑडिट के दौरान सहायता करता है?',
      answer:
        'हां। Byalance आपके वैधानिक ऑडिटर या टैक्स ऑडिटर के लिए ऑडिट-रेडी शेड्यूल, ट्रायल बैलेंस, फिक्स्ड एसेट रजिस्टर और लेजर मिलान तैयार करता है, जिससे बिना किसी देरी के सुचारू ऑडिट पूरा होना सुनिश्चित होता है।',
    },
  ],
  kn: [
    {
      question: 'ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
      answer:
        'ಬುಕ್ಕೀಪಿಂಗ್ ಎಂದರೆ ದೈನಂದಿನ ಹಣಕಾಸು ವಹಿವಾಟುಗಳಾದ ಮಾರಾಟ, ಖರೀದಿ, ಪಾವತಿ ಮತ್ತು ರಸೀದಿಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ದಾಖಲಿಸುವುದು. ಅಕೌಂಟಿಂಗ್ ಎಂದರೆ ಆ ಡೇಟಾವನ್ನು ಸಂಕ್ಷಿಪ್ತಗೊಳಿಸಿ, ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ವರದಿ ಮಾಡುವ ಮೂಲಕ P&L ಹೇಳಿಕೆಗಳು, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್ ಮತ್ತು ತೆರಿಗೆ-ಸಿದ್ಧ ಹಣಕಾಸು ವರದಿಗಳನ್ನು ತಯಾರಿಸುವ ವಿಸ್ತೃತ ಪ್ರಕ್ರಿಯೆಯಾಗಿದೆ. Byalance ಎರಡನ್ನೂ ನಿರ್ವಹಿಸುತ್ತದೆ: ಮಾಸಿಕ ಆಧಾರದ ಮೇಲೆ ಸ್ವಚ್ಛ ಬುಕ್ಕೀಪಿಂಗ್ ಮತ್ತು ಅನುಸರಣೆ ಹಾಗೂ ವ್ಯವಹಾರ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ಔಪಚಾರಿಕ ಅಕೌಂಟಿಂಗ್ ವರದಿಗಳು.',
    },
    {
      question: 'ಸಣ್ಣ ವ್ಯವಹಾರವು ಎಷ್ಟು ಬಾರಿ ಬುಕ್ಕೀಪಿಂಗ್ ಮಾಡಬೇಕು?',
      answer:
        'ಸಣ್ಣ ವ್ಯವಹಾರಗಳು ಮಾಸಿಕವಾಗಿ ಬುಕ್ಕೀಪಿಂಗ್ ಮಾಡುವುದು ಸೂಕ್ತ. ತ್ರೈಮಾಸಿಕ ಅಥವಾ ವಾರ್ಷಿಕ ಬುಕ್ಕೀಪಿಂಗ್‌ನಿಂದ ಬಾಕಿ ಕೆಲಸಗಳು, ತಪ್ಪಿದ GST ಸಮನ್ವಯಗಳು, ತಪ್ಪು TDS ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ಕಳಪೆ ನಗದು ಹರಿವಿನ ಗೋಚರತೆ ಉಂಟಾಗುತ್ತದೆ. Byalance ಮಾಸಿಕ ಕ್ರಮದಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ: ಪ್ರತಿ ತಿಂಗಳ ಮೊದಲ 10 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ಎಲ್ಲಾ ನಮೂದುಗಳನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತದೆ, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳನ್ನು ಸಮನ್ವಯಗೊಳಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ವರದಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ಅಕೌಂಟಿಂಗ್ ಸಾಫ್ಟ್‌ವೇರ್ ಬಳಸುತ್ತದೆ?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online ಮತ್ತು Excel ಆಧಾರಿತ ಸೆಟಪ್‌ಗಳೊಂದಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ಬದಲಾವಣೆಯನ್ನು ಒತ್ತಾಯಿಸುವ ಬದಲು ನಿಮ್ಮ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸಾಫ್ಟ್‌ವೇರ್‌ಗೆ ನಾವು ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ. ನೀವು ಮೊದಲಿನಿಂದ ಪ್ರಾರಂಭಿಸುತ್ತಿದ್ದರೆ, ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ವೆಚ್ಚವಿಲ್ಲದೆ ನಿಮ್ಮ ವಹಿವಾಟು, GST ಜವಾಬ್ದಾರಿಗಳು ಮತ್ತು ತಂಡದ ಗಾತ್ರದ ಆಧಾರದ ಮೇಲೆ ಸೂಕ್ತವಾದ ಸಾಧನವನ್ನು ನಾವು ಶಿಫಾರಸು ಮಾಡಿ ಸೆಟಪ್ ಮಾಡುತ್ತೇವೆ.',
    },
    {
      question: 'ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ (Bank Reconciliation) ಎಂದರೇನು ಮತ್ತು ಅದು ಏಕೆ ಮುಖ್ಯ?',
      answer:
        'ದಾಖಲಾಗದ ವಹಿವಾಟುಗಳು, ಬೌನ್ಸ್ ಆದ ಚೆಕ್‌ಗಳು ಅಥವಾ ಬ್ಯಾಂಕ್ ಶುಲ್ಕಗಳಂತಹ ವ್ಯತ್ಯಾಸಗಳನ್ನು ಗುರುತಿಸಲು ನಿಮ್ಮ ಅಕೌಂಟಿಂಗ್ ದಾಖಲೆಗಳನ್ನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ನೊಂದಿಗೆ ಹೊಂದಿಸುವ ಪ್ರಕ್ರಿಯೆಯೇ ಬ್ಯಾಂಕ್ ಸಮನ್ವಯವಾಗಿದೆ. ಮಾಸಿಕ ಸಮನ್ವಯವಿಲ್ಲದೆ, ನಿಮ್ಮ ಖಾತೆಗಳು ತಪ್ಪು ನಗದು ಬಾಕಿಯನ್ನು ತೋರಿಸಬಹುದು, ಇದು ತಪ್ಪು GST ಫೈಲಿಂಗ್ ಅಥವಾ ನಗದು ಹರಿವಿನ ದುರುಪಯೋಗಕ್ಕೆ ಕಾರಣವಾಗಬಹುದು. Byalance ಪ್ರಮಾಣಿತವಾಗಿ ಪ್ರತಿ ತಿಂಗಳು ಬ್ಯಾಂಕ್ ಸಮನ್ವಯವನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ಹಣಕಾಸು ವರದಿಗಳನ್ನು ತಯಾರಿಸುತ್ತದೆ?',
      answer:
        'Byalance ಪ್ರಮಾಣಿತ ಹಣಕಾಸು ಹೇಳಿಕೆಗಳ ಸಂಪೂರ್ಣ ಸೆಟ್ ಅನ್ನು ತಯಾರಿಸುತ್ತದೆ: ಲಾಭ ಮತ್ತು ನಷ್ಟ ಖಾತೆ (ಆದಾಯ ಹೇಳಿಕೆ), ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್, ನಗದು ಹರಿವಿನ ಹೇಳಿಕೆ, ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್, ಸ್ವೀಕರಿಸಬೇಕಾದ ಖಾತೆಗಳ ವಯೋಮಾನ (Accounts Receivable Aging), ಪಾವತಿಸಬೇಕಾದ ಖಾತೆಗಳ ವಯೋಮಾನ (Accounts Payable Aging) ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ ವರದಿ, ಜೊತೆಗೆ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾಸಿಕ MIS (Management Information System) ವರದಿಗಳು.',
    },
    {
      question: 'ನನ್ನ ಹಣಕಾಸು ದಾಖಲೆಗಳ ಡೇಟಾ ಸುರಕ್ಷತೆಯನ್ನು Byalance ಹೇಗೆ ಕಾಪಾಡುತ್ತದೆ?',
      answer:
        'Byalance ಗ್ರಾಹಕರ ಹಣಕಾಸು ಡೇಟಾವನ್ನು ಕಟ್ಟುನಿಟ್ಟಾದ ಗೌಪ್ಯತೆಯೊಂದಿಗೆ ನಿರ್ವಹಿಸುತ್ತದೆ. ದಾಖಲೆಗಳನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಚಾನೆಲ್‌ಗಳ ಮೂಲಕ (ವಾಟ್ಸಾಪ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಿತ ಇಮೇಲ್) ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ ಮತ್ತು ನಿಯೋಜಿತ ಅಕೌಂಟೆಂಟ್‌ಗೆ ಮಾತ್ರ ಪ್ರವೇಶವನ್ನು ಸೀಮಿತಗೊಳಿಸಲಾಗುತ್ತದೆ. ನಾವು ಕಟ್ಟುನಿಟ್ಟಾದ ಡೇಟಾ ನಿರ್ವಹಣೆ ನೀತಿಯನ್ನು ಅನುಸರಿಸುತ್ತೇವೆ, ಅದನ್ನು ನೀವು ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದು. ಯಾವುದೇ ಸಂದರ್ಭದಲ್ಲೂ ನಾವು ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಮೂರನೇ ವ್ಯಕ್ತಿಗಳೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ.',
    },
    {
      question: 'ಹಿಂದಿನ ವರ್ಷಗಳ ಅಸ್ತವ್ಯಸ್ತವಾದ ಖಾತೆಗಳನ್ನು Byalance ಸರಿಪಡಿಸಬಹುದೇ?',
      answer:
        'ಹೌದು. ಅಪೂರ್ಣ, ತಪ್ಪಾದ ಅಥವಾ ಬಾಕಿ ಉಳಿದಿರುವ ಖಾತೆಗಳನ್ನು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳಿಗೆ Byalance ಡೇಟಾ ಶುದ್ಧೀಕರಣ ಮತ್ತು ಕ್ಯಾಚ್-ಅಪ್ ಬುಕ್ಕೀಪಿಂಗ್ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ. ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು, ಇನ್‌ವಾಯ್ಸ್‌ಗಳು ಮತ್ತು ರಸೀದಿಗಳಿಂದ ನಮೂದುಗಳನ್ನು ಮರುನಿರ್ಮಿಸಿ, ಫೈಲ್ ಮಾಡಿದ GST ಹಾಗೂ TDS ರಿಟರ್ನ್‌ಗಳೊಂದಿಗೆ ಖಾತೆಗಳನ್ನು ಸಮನ್ವಯಗೊಳಿಸಿ ನಿಮ್ಮ ಖಾತೆಗಳನ್ನು ನವೀಕರಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಶಾಸನಬದ್ಧ ಅಥವಾ ತೆರಿಗೆ ಆಡಿಟ್ ಸಮಯದಲ್ಲಿ Byalance ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?',
      answer:
        'ಹೌದು. ನಿಮ್ಮ ಶಾಸನಬದ್ಧ ಆಡಿಟರ್ ಅಥವಾ ತೆರಿಗೆ ಆಡಿಟರ್‌ಗಾಗಿ Byalance ಆಡಿಟ್-ಸಿದ್ಧ ವೇಳಾಪಟ್ಟಿಗಳು, ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್, ಸ್ಥಿರ ಆಸ್ತಿ ನೋಂದಣಿಗಳು (Fixed Asset Registers) ಮತ್ತು ಲೆಡ್ಜರ್ ಸಮನ್ವಯಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತದೆ, ವಿಳಂಬವಿಲ್ಲದೆ ಸುಗಮ ಆಡಿಟ್ ಪೂರ್ಣಗೊಳ್ಳುವುದನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'అకౌంటింగ్ మరియు బుక్ కీపింగ్ మధ్య తేడా ఏమిటి?',
      answer:
        'బుక్ కీపింగ్ అంటే రోజువారీ ఆర్థిక లావాదేవీలైన అమ్మకాలు, కొనుగోళ్లు, చెల్లింపులు మరియు రసీదులను క్రమపద్ధతిలో నమోదు చేయడం. అకౌంటింగ్ అంటే ఆ డేటాను సంగ్రహించి, విశ్లేషించి, నివేదించడం ద్వారా P&L స్టేట్‌మెంట్లు, బ్యాలెన్స్ షీట్లు మరియు పన్నుకు సిద్ధంగా ఉన్న ఆర్థిక నివేదికలను రూపొందించే విస్తృత ప్రక్రియ. Byalance రెండింటినీ నిర్వహిస్తుంది: నెలవారీ ప్రాతిపదికన శుభ్రమైన బుక్ కీపింగ్ మరియు సమ్మతి అలాగే వ్యాపార నిర్ణయాల కోసం అధికారిక అకౌంటింగ్ నివేదికలు.',
    },
    {
      question: 'చిన్న వ్యాపారం ఎంత తరచుగా బుక్ కీపింగ్ చేయాలి?',
      answer:
        'చిన్న వ్యాపారాలు ఆదర్శంగా నెలవారీగా బుక్ కీపింగ్ చేయాలి. త్రైమాసిక లేదా వార్షిక బుక్ కీపింగ్ వల్ల బ్యాక్‌లాగ్‌లు, తప్పిపోయిన GST రికన్సిలియేషన్లు, తప్పు TDS ఫైలింగ్‌లు మరియు బలహీనమైన నగదు ప్రవాహ స్పష్టత ఏర్పడతాయి. Byalance నెలవారీ విధానంలో పనిచేస్తుంది: ప్రతి నెల మొదటి 10 పని దినాలలో అన్ని ఎంట్రీలు నమోదు చేయబడతాయి, బ్యాంక్ స్టేట్‌మెంట్లు రికన్సైల్ చేయబడతాయి మరియు నివేదికలు షేర్ చేయబడతాయి.',
    },
    {
      question: 'Byalance ఏ అకౌంటింగ్ సాఫ్ట్‌వేర్ ఉపయోగిస్తుంది?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online మరియు Excel ఆధారిత సెటప్‌లతో పనిచేస్తుంది. మార్పును బలవంతం చేయకుండా మీరు ప్రస్తుతం ఉపయోగిస్తున్న సాఫ్ట్‌వేర్‌కు మేము అలవాటు పడతాము. మీరు మొదటి నుండి ప్రారంభిస్తుంటే, అదనపు ఖర్చు లేకుండా మీ టర్నోవర్, GST బాధ్యతలు మరియు టీమ్ పరిమాణం ఆధారంగా సరైన సాధనాన్ని మేము సిఫార్సు చేసి సెటప్ చేస్తాము.',
    },
    {
      question: 'బ్యాంక్ రికన్సిలియేషన్ అంటే ఏమిటి మరియు ఇది ఎందుకు ముఖ్యం?',
      answer:
        'నమోదు కాని లావాదేవీలు, బౌన్స్ అయిన చెక్కులు లేదా బ్యాంక్ ఛార్జీలు వంటి వ్యత్యాసాలను గుర్తించడానికి మీ అకౌంటింగ్ రికార్డులను మీ బ్యాంక్ స్టేట్‌మెంట్‌తో సరిపోల్చే ప్రక్రియను బ్యాంక్ రికన్సిలియేషన్ అంటారు. నెలవారీ రికన్సిలియేషన్ లేకపోతే, మీ పుస్తకాలు తప్పు నగదు నిల్వలను చూపవచ్చు, దీనివల్ల తప్పు GST ఫైలింగ్‌లు లేదా నగదు ప్రవాహ దుర్నిర్వహణ జరగవచ్చు. Byalance ప్రామాణికంగా ప్రతి నెలా బ్యాంక్ రికన్సిలియేషన్ నిర్వహిస్తుంది.',
    },
    {
      question: 'Byalance ఏ ఆర్థిక నివేదికలను సిద్ధం చేస్తుంది?',
      answer:
        'Byalance ప్రామాణిక ఆర్థిక ప్రకటనల పూర్తి సెట్‌ను సిద్ధం చేస్తుంది: లాభ నష్టాల ఖాతా (ఆదాయ ప్రకటన), బ్యాలెన్స్ షీట్, క్యాష్ ఫ్లో స్టేట్‌మెంట్, ట్రయల్ బ్యాలెన్స్, అకౌంట్స్ రిసీవబుల్ ఏజింగ్, అకౌంట్స్ పేయబుల్ ఏజింగ్ మరియు బ్యాంక్ రికన్సిలియేషన్ రిపోర్ట్, అలాగే అవసరమైనప్పుడు నెలవారీ MIS (Management Information System) రిపోర్టింగ్.',
    },
    {
      question: 'నా ఆర్థిక రికార్డుల డేటా భద్రతను Byalance ఎలా నిర్వహిస్తుంది?',
      answer:
        'Byalance క్లయింట్ ఆర్థిక డేటాను కఠినమైన గోప్యతతో నిర్వహిస్తుంది. డాక్యుమెంట్లు ఎన్‌క్రిప్టెడ్ ఛానెళ్ల ద్వారా (పాస్‌వర్డ్ రక్షణతో కూడిన వాట్సాప్ లేదా ఇమెయిల్) షేర్ చేయబడతాయి మరియు కేటాయించిన అకౌంటెంట్‌కు మాత్రమే యాక్సెస్ పరిమితం చేయబడుతుంది. మేము కఠినమైన డేటా హ్యాండ్లింగ్ విధానాన్ని అనుసరిస్తాము, దీనిని మీరు వెబ్‌సైట్‌లో సమీక్షించవచ్చు. మేము ఎట్టి పరిస్థితుల్లోనూ మీ డేటాను మూడవ పక్షాలతో పంచుకోము.',
    },
    {
      question: 'గత సంవత్సరాల అస్తవ్యస్తమైన ఖాతాలను Byalance శుభ్రం చేయగలదా?',
      answer:
        'అవును. అసంపూర్ణ, తప్పు లేదా పెండింగ్‌లో ఉన్న ఖాతాలు కలిగిన వ్యాపారాల కోసం Byalance డేటా క్లీనప్ మరియు క్యాచ్-అప్ బుక్ కీపింగ్ సేవలను అందిస్తుంది. మేము బ్యాంక్ స్టేట్‌మెంట్లు, ఇన్వాయిస్‌లు మరియు రసీదుల నుండి ఎంట్రీలను పునర్నిర్మించి, దాఖలు చేసిన GST మరియు TDS రిటర్న్‌లతో ఖాతాలను సరిపోల్చి మీ ఖాతాలను అప్‌డేట్ చేస్తాము.',
    },
    {
      question: 'చట్టబద్ధమైన లేదా టాక్స్ ఆడిట్ సమయంలో Byalance సహాయం చేస్తుందా?',
      answer:
        'అవును. మీ చట్టబద్ధమైన ఆడిటర్ లేదా టాక్స్ ఆడిటర్ కోసం Byalance ఆడిట్-రెడీ షెడ్యూల్స్, ట్రయల్ బ్యాలెన్స్‌లు, ఫిక్స్‌డ్ అసెట్ రిజిస్టర్‌లు మరియు లెడ్జర్ రికన్సిలియేషన్లను సిద్ధం చేస్తుంది, ఆలస్యం లేకుండా సజావుగా ఆడిట్ పూర్తయ్యేలా చూస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'अकाउंटिंग आणि बुककीपिंग मध्ये काय फरक आहे?',
      answer:
        'बुककीपिंग म्हणजे दैनंदिन आर्थिक व्यवहारांची म्हणजेच विक्री, खरेदी, देयके आणि पावत्या यांची पद्धतशीर नोंद ठेवणे. अकाउंटिंग ही त्या डेटाचा सारांश तयार करून, त्याचा अर्थ लावून अहवाल देण्याची व्यापक प्रक्रिया आहे, ज्यातून नफा-तोटा पत्रक (P&L), बॅलन्स शीट आणि कर-सज्ज आर्थिक अहवाल तयार होतात. Byalance दोन्ही सांभाळते: मासिक तत्त्वावर स्वच्छ बुककीपिंग आणि अनुपालन व व्यावसायिक निर्णयांसाठी औपचारिक अकाउंटिंग अहवाल.',
    },
    {
      question: 'लहान व्यवसायाने किती वेळा बुककीपिंग करावी?',
      answer:
        'लहान व्यवसायांनी आदर्शपणे दरमहा बुककीपिंग करावी. तिमाही किंवा वार्षिक बुककीपिंगमुळे काम साचते, GST जुळणी राहून जाते, चुकीचे TDS फायलिंग होते आणि रोख प्रवाहाची स्पष्टता राहात नाही. Byalance मासिक चक्रानुसार काम करते: प्रत्येक महिन्याच्या पहिल्या 10 कामकाजाच्या दिवसांत सर्व नोंदी केल्या जातात, बँक स्टेटमेंट जुळवले जातात आणि अहवाल शेअर केले जातात.',
    },
    {
      question: 'Byalance कोणते अकाउंटिंग सॉफ्टवेअर वापरते?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online आणि Excel आधारित सेटअपसोबत काम करते. बदल करण्याची सक्ती न करता आम्ही तुमच्या सध्याच्या सॉफ्टवेअरनुसार जुळवून घेतो. तुम्ही अगदी सुरुवातीपासून सुरुवात करत असाल, तर कोणत्याही अतिरिक्त शुल्काशिवाय आम्ही तुमची उलाढाल, GST जबाबदाऱ्या आणि टीमच्या आकारानुसार योग्य साधनाची शिफारस करून ते सेटअप करतो.',
    },
    {
      question: 'बँक रिकॉन्सिलीएशन म्हणजे काय आणि ते का महत्त्वाचे आहे?',
      answer:
        'नोंद न झालेले व्यवहार, बाउन्स झालेले धनादेश किंवा बँक शुल्क यासारख्या तफावती ओळखण्यासाठी तुमच्या अकाउंटिंग नोंदी बँक स्टेटमेंटशी जुळवण्याची प्रक्रिया म्हणजे बँक रिकॉन्सिलीएशन. मासिक जुळणीशिवाय तुमच्या खात्यांत चुकीची रोख शिल्लक दिसू शकते, ज्यामुळे चुकीचे GST फायलिंग किंवा रोख प्रवाहाचे गैरव्यवस्थापन होऊ शकते. Byalance मानक म्हणून दरमहा बँक रिकॉन्सिलीएशन करते.',
    },
    {
      question: 'Byalance कोणते आर्थिक अहवाल तयार करते?',
      answer:
        'Byalance मानक आर्थिक विवरणपत्रांचा संपूर्ण संच तयार करते: नफा-तोटा खाते (उत्पन्न विवरणपत्र), बॅलन्स शीट, कॅश फ्लो स्टेटमेंट, ट्रायल बॅलन्स, येणे थकबाकी (Accounts Receivable Aging), देणे थकबाकी (Accounts Payable Aging) आणि बँक रिकॉन्सिलीएशन अहवाल, तसेच गरजेनुसार मासिक MIS (Management Information System) अहवाल.',
    },
    {
      question: 'माझ्या आर्थिक नोंदींच्या डेटा सुरक्षिततेची काळजी Byalance कशी घेते?',
      answer:
        'Byalance ग्राहकांच्या आर्थिक डेटाची कठोर गोपनीयतेने काळजी घेते. दस्तऐवज एनक्रिप्टेड माध्यमांतून (पासवर्ड संरक्षणासह व्हॉट्सॲप किंवा ईमेल) शेअर केले जातात आणि केवळ नेमलेल्या अकाउंटंटपुरताच प्रवेश मर्यादित ठेवला जातो. आम्ही कठोर डेटा हाताळणी धोरणाचे पालन करतो, जे तुम्ही वेबसाइटवर पाहू शकता. आम्ही कोणत्याही परिस्थितीत तुमचा डेटा तृतीय पक्षांशी शेअर करत नाही.',
    },
    {
      question: 'मागील वर्षांची अस्ताव्यस्त खाती Byalance दुरुस्त करू शकते का?',
      answer:
        'होय. अपूर्ण, चुकीची किंवा प्रलंबित खाती असलेल्या व्यवसायांसाठी Byalance डेटा क्लीनअप आणि कॅच-अप बुककीपिंग सेवा देते. आम्ही बँक स्टेटमेंट, इनव्हॉइस आणि पावत्यांमधून नोंदी पुन्हा तयार करतो, भरलेल्या GST व TDS रिटर्नशी खाती जुळवतो आणि तुमची खाती अद्ययावत करतो.',
    },
    {
      question: 'वैधानिक किंवा टॅक्स ऑडिट दरम्यान Byalance मदत करते का?',
      answer:
        'होय. तुमच्या वैधानिक ऑडिटर किंवा टॅक्स ऑडिटरसाठी Byalance ऑडिट-रेडी वेळापत्रके, ट्रायल बॅलन्स, स्थिर मालमत्ता नोंदवह्या (Fixed Asset Registers) आणि लेजर जुळणी तयार करते, ज्यामुळे विलंबाशिवाय सुरळीत ऑडिट पूर्ण होते.',
    },
  ],
  ta: [
    {
      question: 'கணக்கியல் (Accounting) மற்றும் கணக்குப்பதிவு (Bookkeeping) ஆகியவற்றிற்கு என்ன வேறுபாடு?',
      answer:
        'கணக்குப்பதிவு என்பது விற்பனை, கொள்முதல், கட்டணங்கள் மற்றும் ரசீதுகள் போன்ற தினசரி நிதிப் பரிவர்த்தனைகளை முறையாகப் பதிவு செய்வதாகும். கணக்கியல் என்பது அந்தத் தரவுகளைச் சுருக்கி, விளக்கி, அறிக்கையிடுவதன் மூலம் இலாப நட்டக் கணக்கு (P&L), இருப்புநிலைக் குறிப்பு மற்றும் வரிக்குத் தயாரான நிதி அறிக்கைகளை உருவாக்கும் விரிவான செயல்முறையாகும். Byalance இரண்டையும் கையாளுகிறது: மாதாந்திர அடிப்படையில் தெளிவான கணக்குப்பதிவு மற்றும் இணக்கத்திற்கும் வணிக முடிவுகளுக்கும் முறையான கணக்கியல் அறிக்கைகள்.',
    },
    {
      question: 'ஒரு சிறு வணிகம் எவ்வளவு அடிக்கடி கணக்குப்பதிவு செய்ய வேண்டும்?',
      answer:
        'சிறு வணிகங்கள் மாதந்தோறும் கணக்குப்பதிவு செய்வதே சிறந்தது. காலாண்டு அல்லது வருடாந்திர கணக்குப்பதிவு தேக்கங்களுக்கும், விடுபட்ட GST சமரசங்களுக்கும், தவறான TDS தாக்கல்களுக்கும், மோசமான பணப்புழக்கத் தெளிவின்மைக்கும் வழிவகுக்கும். Byalance மாதாந்திர சுழற்சியில் செயல்படுகிறது: ஒவ்வொரு மாதமும் முதல் 10 வேலை நாட்களுக்குள் அனைத்துப் பதிவுகளும் செய்யப்பட்டு, வங்கி அறிக்கைகள் சமரசம் செய்யப்பட்டு, அறிக்கைகள் பகிரப்படுகின்றன.',
    },
    {
      question: 'Byalance எந்தக் கணக்கியல் மென்பொருளைப் பயன்படுத்துகிறது?',
      answer:
        'Byalance Tally Prime, Zoho Books, QuickBooks Online மற்றும் Excel அடிப்படையிலான அமைப்புகளுடன் செயல்படுகிறது. மாற்றத்தைக் கட்டாயப்படுத்துவதற்குப் பதிலாக நீங்கள் ஏற்கனவே பயன்படுத்தும் மென்பொருளுக்கு ஏற்ப நாங்கள் இணைந்து செயல்படுகிறோம். நீங்கள் புதிதாகத் தொடங்கினால், கூடுதல் கட்டணம் ஏதுமின்றி உங்கள் விற்றுமுதல், GST கடமைகள் மற்றும் குழுவின் அளவைப் பொறுத்துச் சரியான கருவியைப் பரிந்துரைத்து அமைத்துத் தருகிறோம்.',
    },
    {
      question: 'வங்கி சமரசம் (Bank Reconciliation) என்றால் என்ன, அது ஏன் முக்கியம்?',
      answer:
        'பதிவு செய்யப்படாத பரிவர்த்தனைகள், திரும்பிய காசோலைகள் அல்லது வங்கிக் கட்டணங்கள் போன்ற முரண்பாடுகளைக் கண்டறிய உங்கள் கணக்குப் பதிவுகளை உங்கள் வங்கி அறிக்கையுடன் பொருத்திப் பார்க்கும் செயல்முறையே வங்கி சமரசமாகும். மாதாந்திர சமரசம் இல்லாவிட்டால், உங்கள் கணக்குகள் தவறான ரொக்க இருப்பைக் காட்டக்கூடும், இது தவறான GST தாக்கலுக்கு அல்லது பணப்புழக்கத் தவறான நிர்வாகத்திற்கு வழிவகுக்கும். Byalance ஒவ்வொரு மாதமும் நிலையான நடைமுறையாக வங்கி சமரசத்தைச் செய்கிறது.',
    },
    {
      question: 'Byalance என்ன நிதி அறிக்கைகளைத் தயாரிக்கிறது?',
      answer:
        'Byalance நிலையான நிதி அறிக்கைகளின் முழுத் தொகுப்பையும் தயாரிக்கிறது: இலாப நட்டக் கணக்கு (வருமான அறிக்கை), இருப்புநிலைக் குறிப்பு, பணப்புழக்க அறிக்கை, ட்ரையல் பேலன்ஸ், பெறத்தக்க கணக்குகள் காலவரையறை (Accounts Receivable Aging), செலுத்தத்தக்க கணக்குகள் காலவரையறை (Accounts Payable Aging) மற்றும் வங்கி சமரச அறிக்கை, மேலும் தேவைப்படும்போது மாதாந்திர MIS (Management Information System) அறிக்கை.',
    },
    {
      question: 'எனது நிதிப் பதிவுகளின் தரவுப் பாதுகாப்பை Byalance எவ்வாறு கையாளுகிறது?',
      answer:
        'Byalance வாடிக்கையாளர் நிதித் தரவைக் கடுமையான இரகசியத்தன்மையுடன் கையாளுகிறது. ஆவணங்கள் மறைகுறியாக்கப்பட்ட வழிகளில் (கடவுச்சொல் பாதுகாப்புடன் வாட்ஸ்அப் அல்லது மின்னஞ்சல்) பகிரப்படுகின்றன, மேலும் நியமிக்கப்பட்ட கணக்காளருக்கு மட்டுமே அணுகல் கட்டுப்படுத்தப்படுகிறது. இணையதளத்தில் நீங்கள் பார்க்கக்கூடிய கடுமையான தரவு கையாளுதல் கொள்கையை நாங்கள் பின்பற்றுகிறோம். எந்தச் சூழ்நிலையிலும் உங்கள் தரவை மூன்றாம் தரப்பினருடன் நாங்கள் பகிர்ந்து கொள்வதில்லை.',
    },
    {
      question: 'முந்தைய ஆண்டுகளின் ஒழுங்கற்ற கணக்குகளை Byalance சரிசெய்யுமா?',
      answer:
        'ஆம். முழுமையற்ற, தவறான அல்லது தேங்கியுள்ள கணக்குகளைக் கொண்ட வணிகங்களுக்கு Byalance தரவு சுத்திகரிப்பு மற்றும் பின்தங்கிய கணக்குப்பதிவு (catch-up bookkeeping) சேவைகளை வழங்குகிறது. வங்கி அறிக்கைகள், இன்வாய்ஸ்கள் மற்றும் ரசீதுகளில் இருந்து பதிவுகளை மீட்டெடுத்து, தாக்கல் செய்யப்பட்ட GST மற்றும் TDS ரிட்டர்ன்களுடன் கணக்குகளைச் சமரசம் செய்து உங்கள் கணக்குகளைப் புதுப்பிக்கிறோம்.',
    },
    {
      question: 'சட்டப்பூர்வ அல்லது வரித் தணிக்கையின் போது Byalance உதவுமா?',
      answer:
        'ஆம். உங்கள் சட்டப்பூர்வத் தணிக்கையாளர் அல்லது வரித் தணிக்கையாளருக்காகத் தணிக்கைக்குத் தயாரான அட்டவணைகள், ட்ரையல் பேலன்ஸ், நிலையான சொத்துப் பதிவேடுகள் (Fixed Asset Registers) மற்றும் பேரேடு சமரசங்களை Byalance தயாரிக்கிறது, இது தாமதமின்றித் தடையற்ற தணிக்கை முடிவதை உறுதி செய்கிறது.',
    },
  ],
};

export const eorFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: eorFAQs,
  hi: [
    {
      question: 'Byalance Employer of Record (EOR India) क्या है?',
      answer:
        'Byalance EOR एक पूर्ण कानूनी और HR बुनियादी ढांचा सेवा है जो अंतरराष्ट्रीय कंपनियों को स्थानीय कानूनी संस्था निगमित किए बिना भारत में रिमोट पूर्णकालिक कर्मचारियों को नियुक्त करने, ऑनबोर्ड करने और वेतन भुगतान करने की अनुमति देती है। Byalance आधिकारिक Employer of Record के रूप में कार्य करता है और स्थानीय रोजगार अनुबंध, मासिक पेरोल व वैधानिक करों की पूरी जिम्मेदारी लेता है।',
    },
    {
      question: 'कर्मचारी को सीधे भुगतान करने के बजाय सभी भुगतान Byalance के माध्यम से क्यों होने चाहिए?',
      answer:
        'चूंकि Byalance भारत में कानूनी Employer of Record (EOR) के रूप में कार्य करता है, इसलिए सभी रोजगार अनुबंध, वैधानिक फाइलिंग (PF, ESI, TDS, PT) और पेरोल हमारी कॉर्पोरेट संस्था के तहत प्रबंधित होते हैं। भारतीय श्रम कानूनों के तहत, कानूनी नियोक्ता ही वेतन वितरित करने और वैधानिक योगदान जमा करने वाली एकमात्र संस्था होनी चाहिए। ग्राहक से कर्मचारी को सीधे भुगतान इस कानूनी ढांचे को दरकिनार करते हैं, जिससे अनुपालन उल्लंघन और संयुक्त-रोजगार (joint-employment) जोखिम पैदा होते हैं।',
    },
    {
      question: 'भारत में कर्मचारियों के कानूनी अनुपालन का दायित्व कौन उठाता है?',
      answer:
        'Byalance भारत में आपकी नियुक्तियों के लिए 100% वैधानिक नियोक्ता दायित्व संभालता है। हम कर्मचारी को अपने कॉर्पोरेट EPFO, ESIC, प्रोफेशनल टैक्स और इनकम टैक्स (TDS) कोड के तहत पंजीकृत करते हैं। हम गारंटी देते हैं कि आपके रोजगार अनुबंध, मासिक पेरोल फाइलिंग और फुल-एंड-फाइनल सेटलमेंट भारतीय केंद्रीय और राज्य श्रम नियमों का कड़ाई से पालन करते हैं, जिससे आपकी विदेशी संस्था पूरी तरह सुरक्षित रहती है।',
    },
    {
      question: 'Byalance EOR के तहत भारत में कर्मचारी को ऑनबोर्ड करने में कितना समय लगता है?',
      answer:
        'ऑनबोर्डिंग में आमतौर पर 3 से 5 कार्यदिवस लगते हैं। Master Services Agreement (MSA) पर हस्ताक्षर होने और रिफंडेबल सिक्योरिटी डिपॉजिट क्लियर होने के बाद, हम कर्मचारी के साथ रोजगार अनुबंध का मसौदा तैयार कर हस्ताक्षर करते हैं, उनकी पहचान और बैंक विवरण (PAN, आधार, बैंक IFSC) सत्यापित करते हैं, उनका PF UAN सेट करते हैं और उनके पेरोल प्रोफाइल तैयार करते हैं।',
    },
    {
      question: 'अनुबंध समाप्त होने पर रिफंडेबल सिक्योरिटी डिपॉजिट का क्या होता है?',
      answer:
        'रिफंडेबल सिक्योरिटी डिपॉजिट (कर्मचारी के 1-2 महीने के CTC के बराबर) अंतरराष्ट्रीय वायर निपटान देरी से बचाव के लिए सुरक्षित रखा जाता है। रोजगार अनुबंध की सामान्य समाप्ति या पूर्ण होने पर, सभी अंतिम निपटान (F&F) और वैधानिक फाइलिंग प्रोसेस होने के बाद डिपॉजिट या तो ग्राहक को पूरी तरह वापस कर दिया जाता है या अंतिम महीने के बिल में समायोजित कर दिया जाता है।',
    },
    {
      question: 'यदि ग्राहक के मासिक भुगतान में देरी हो जाए तो क्या होता है?',
      answer:
        'चूंकि भारतीय श्रम कानून अनिवार्य करते हैं कि वेतन महीने की 7 तारीख तक भुगतान किया जाना चाहिए और PF योगदान 15 तारीख तक दाखिल किया जाना चाहिए, इसलिए Byalance गंभीर जुर्माने के बिना भुगतान में देरी नहीं कर सकता। ग्राहक की ओर से भुगतान में देरी होने की स्थिति में, हम इन वैधानिक प्रतिबद्धताओं को पूरा करने के लिए रिफंडेबल सिक्योरिटी डिपॉजिट का उपयोग करते हैं।',
    },
  ],
  kn: [
    {
      question: 'Byalance Employer of Record (EOR India) ಎಂದರೇನು?',
      answer:
        'Byalance EOR ಒಂದು ಸಂಪೂರ್ಣ ಕಾನೂನು ಮತ್ತು HR ಮೂಲಸೌಕರ್ಯ ಸೇವೆಯಾಗಿದ್ದು, ಸ್ಥಳೀಯ ಕಾನೂನುಬದ್ಧ ಸಂಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸದೆಯೇ ಅಂತರರಾಷ್ಟ್ರೀಯ ಕಂಪನಿಗಳು ಭಾರತದಲ್ಲಿ ರಿಮೋಟ್ ಪೂರ್ಣಕಾಲಿಕ ಉದ್ಯೋಗಿಗಳನ್ನು ನೇಮಿಸಿಕೊಳ್ಳಲು, ಆನ್‌ಬೋರ್ಡ್ ಮಾಡಲು ಮತ್ತು ವೇತನ ಪಾವತಿಸಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ. Byalance ಅಧಿಕೃತ Employer of Record ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಸ್ಥಳೀಯ ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳು, ಮಾಸಿಕ ಪೇರೋಲ್ ಹಾಗೂ ಶಾಸನಬದ್ಧ ತೆರಿಗೆಗಳ ಸಂಪೂರ್ಣ ಜವಾಬ್ದಾರಿಯನ್ನು ವಹಿಸಿಕೊಳ್ಳುತ್ತದೆ.',
    },
    {
      question: 'ಉದ್ಯೋಗಿಗೆ ನೇರವಾಗಿ ಪಾವತಿಸುವ ಬದಲು ಎಲ್ಲಾ ಪಾವತಿಗಳು Byalance ಮೂಲಕ ಏಕೆ ಹರಿಯಬೇಕು?',
      answer:
        'Byalance ಭಾರತದಲ್ಲಿ ಕಾನೂನುಬದ್ಧ Employer of Record (EOR) ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವುದರಿಂದ, ಎಲ್ಲಾ ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳು, ಶಾಸನಬದ್ಧ ಫೈಲಿಂಗ್‌ಗಳು (PF, ESI, TDS, PT) ಮತ್ತು ಪೇರೋಲ್ ಅನ್ನು ನಮ್ಮ ಕಾರ್ಪೊರೇಟ್ ಸಂಸ್ಥೆಯ ಅಡಿಯಲ್ಲಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ. ಭಾರತೀಯ ಕಾರ್ಮಿಕ ಕಾನೂನುಗಳ ಪ್ರಕಾರ, ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರೇ ವೇತನ ವಿತರಿಸುವ ಮತ್ತು ಶಾಸನಬದ್ಧ ಕೊಡುಗೆಗಳನ್ನು ಜಮಾ ಮಾಡುವ ಏಕೈಕ ಸಂಸ್ಥೆಯಾಗಿರಬೇಕು. ಗ್ರಾಹಕರಿಂದ ಉದ್ಯೋಗಿಗೆ ನೇರ ಪಾವತಿಗಳು ಈ ಕಾನೂನು ಚೌಕಟ್ಟನ್ನು ಉಲ್ಲಂಘಿಸುತ್ತವೆ ಮತ್ತು ಅನುಸರಣೆ ಉಲ್ಲಂಘನೆಗಳು ಹಾಗೂ ಜಂಟಿ-ಉದ್ಯೋಗ (joint-employment) ಅಪಾಯಗಳನ್ನು ಸೃಷ್ಟಿಸುತ್ತವೆ.',
    },
    {
      question: 'ಭಾರತದಲ್ಲಿನ ಉದ್ಯೋಗಿಗಳ ಕಾನೂನು ಅನುಸರಣೆಯ ಜವಾಬ್ದಾರಿಯನ್ನು ಯಾರು ಹೊರುತ್ತಾರೆ?',
      answer:
        'ಭಾರತದಲ್ಲಿನ ನಿಮ್ಮ ನೇಮಕಾತಿಗಳಿಗೆ Byalance 100% ಶಾಸನಬದ್ಧ ಉದ್ಯೋಗದಾತ ಜವಾಬ್ದಾರಿಯನ್ನು ವಹಿಸಿಕೊಳ್ಳುತ್ತದೆ. ನಮ್ಮ ಕಾರ್ಪೊರೇಟ್ EPFO, ESIC, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ (TDS) ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ ನಾವು ಉದ್ಯೋಗಿಯನ್ನು ನೋಂದಾಯಿಸುತ್ತೇವೆ. ನಿಮ್ಮ ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳು, ಮಾಸಿಕ ಪೇರೋಲ್ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ಪೂರ್ಣ-ಮತ್ತು-ಅಂತಿಮ ಇತ್ಯರ್ಥಗಳು (F&F) ಭಾರತೀಯ ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಕಾರ್ಮಿಕ ನಿಯಮಗಳನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸುತ್ತವೆ ಎಂದು ನಾವು ಖಾತರಿಪಡಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನಿಮ್ಮ ವಿದೇಶಿ ಸಂಸ್ಥೆಗೆ ಸಂಪೂರ್ಣ ರಕ್ಷಣೆ ದೊರೆಯುತ್ತದೆ.',
    },
    {
      question: 'Byalance EOR ಅಡಿಯಲ್ಲಿ ಭಾರತದಲ್ಲಿ ಉದ್ಯೋಗಿಯನ್ನು ಆನ್‌ಬೋರ್ಡ್ ಮಾಡಲು ಎಷ್ಟು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ?',
      answer:
        'ಆನ್‌ಬೋರ್ಡಿಂಗ್‌ಗೆ ಸಾಮಾನ್ಯವಾಗಿ 3 ರಿಂದ 5 ಕೆಲಸದ ದಿನಗಳು ಬೇಕಾಗುತ್ತವೆ. Master Services Agreement (MSA) ಸಹಿ ಹಾಕಿ ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿ ಕ್ಲಿಯರ್ ಆದ ನಂತರ, ನಾವು ಉದ್ಯೋಗಿಯೊಂದಿಗೆ ಉದ್ಯೋಗ ಒಪ್ಪಂದವನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಸಹಿ ಮಾಡುತ್ತೇವೆ, ಅವರ ಗುರುತು ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು (PAN, ಆಧಾರ್, ಬ್ಯಾಂಕ್ IFSC) ಪರಿಶೀಲಿಸುತ್ತೇವೆ, ಅವರ PF UAN ಅನ್ನು ಸೆಟಪ್ ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಪೇರೋಲ್ ಪ್ರೊಫೈಲ್‌ಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಒಪ್ಪಂದ ಮುಕ್ತಾಯಗೊಂಡಾಗ ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿ ಏನಾಗುತ್ತದೆ?',
      answer:
        'ಅಂತರರಾಷ್ಟ್ರೀಯ ವೈರ್ ವರ್ಗಾವಣೆ ವಿಳಂಬಗಳಿಂದ ರಕ್ಷಿಸಲು ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿಯನ್ನು (ಉದ್ಯೋಗಿಯ 1-2 ತಿಂಗಳ CTC ಗೆ ಸಮನಾದ) ಸುರಕ್ಷಿತವಾಗಿ ಇರಿಸಲಾಗುತ್ತದೆ. ಉದ್ಯೋಗ ಒಪ್ಪಂದದ ಸ್ವಾಭಾವಿಕ ಮುಕ್ತಾಯದ ನಂತರ, ಎಲ್ಲಾ ಅಂತಿಮ ಇತ್ಯರ್ಥಗಳು (F&F) ಮತ್ತು ಶಾಸನಬದ್ಧ ಫೈಲಿಂಗ್‌ಗಳು ಪೂರ್ಣಗೊಂಡ ತಕ್ಷಣ ಠೇವಣಿಯನ್ನು ಗ್ರಾಹಕರಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ ಅಥವಾ ಅಂತಿಮ ತಿಂಗಳ ಬಿಲ್‌ನಲ್ಲಿ ಹೊಂದಾಣಿಕೆ ಮಾಡಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'ಗ್ರಾಹಕರ ಮಾಸಿಕ ಪಾವತಿ ವಿಳಂಬವಾದರೆ ಏನಾಗುತ್ತದೆ?',
      answer:
        'ಭಾರತೀಯ ಕಾರ್ಮಿಕ ಕಾನೂನುಗಳ ಪ್ರಕಾರ ತಿಂಗಳ 7ನೇ ತಾರೀಖಿನೊಳಗೆ ವೇತನವನ್ನು ಪಾವತಿಸಬೇಕು ಮತ್ತು 15ನೇ ತಾರೀಖಿನೊಳಗೆ PF ಕೊಡುಗೆಗಳನ್ನು ಸಲ್ಲಿಸಬೇಕು ಎಂಬ ನಿಯಮವಿರುವುದರಿಂದ, ತೀವ್ರ ದಂಡಗಳಿಲ್ಲದೆ Byalance ಪಾವತಿಗಳನ್ನು ವಿಳಂಬಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಗ್ರಾಹಕರಿಂದ ಪಾವತಿ ವಿಳಂಬವಾದ ಸಂದರ್ಭದಲ್ಲಿ, ಈ ಶಾಸನಬದ್ಧ ಬದ್ಧತೆಗಳನ್ನು ಪೂರೈಸಲು ನಾವು ಮರುಪಾವತಿಸಬಹುದಾದ ಭದ್ರತಾ ಠೇವಣಿಯನ್ನು ಬಳಸುತ್ತೇವೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance Employer of Record (EOR India) అంటే ఏమిటి?',
      answer:
        'Byalance EOR అనేది పూర్తి చట్టపరమైన మరియు HR మౌలిక సదుపాయాల సేవ, ఇది అంతర్జాతీయ కంపెనీలు స్థానిక చట్టపరమైన సంస్థను స్థాపించకుండానే భారతదేశంలో రిమోట్ ఫుల్-టైమ్ ఉద్యోగులను నియమించుకోవడానికి, ఆన్‌బోర్డ్ చేయడానికి మరియు జీతాలు చెల్లించడానికి వీలు కల్పిస్తుంది. Byalance అధికారిక Employer of Record గా వ్యవహరిస్తుంది మరియు స్థానిక ఉద్యోగ ఒప్పందాలు, నెలవారీ పేరోల్ మరియు చట్టబద్ధమైన పన్నులకు పూర్తి బాధ్యత వహిస్తుంది.',
    },
    {
      question: 'ఉద్యోగికి నేరుగా కాకుండా అన్ని చెల్లింపులు Byalance ద్వారా ఎందుకు జరగాలి?',
      answer:
        'భారతదేశంలో Byalance చట్టబద్ధమైన Employer of Record (EOR) గా వ్యవహరిస్తున్నందున, అన్ని ఉద్యోగ ఒప్పందాలు, చట్టబద్ధమైన ఫైలింగ్‌లు (PF, ESI, TDS, PT) మరియు పేరోల్ మా కార్పొరేట్ సంస్థ కింద నిర్వహించబడతాయి. భారత కార్మిక చట్టాల ప్రకారం, చట్టబద్ధమైన యజమాని మాత్రమే జీతాలు పంపిణీ చేసే మరియు చట్టబద్ధమైన విరాళాలను జమ చేసే ఏకైక సంస్థగా ఉండాలి. క్లయింట్ నుండి ఉద్యోగికి నేరుగా జరిగే చెల్లింపులు ఈ చట్టపరమైన చట్రాన్ని అతిక్రమిస్తాయి, దీనివల్ల కంప్లైన్స్ ఉల్లంఘనలు మరియు జాయింట్-ఎంప్లాయ్‌మెంట్ ప్రమాదాలు ఏర్పడతాయి.',
    },
    {
      question: 'భారతదేశంలోని ఉద్యోగుల చట్టపరమైన సమ్మతి బాధ్యత ఎవరిది?',
      answer:
        'భారతదేశంలో మీ నియామకాలకు సంబంధించి Byalance 100% చట్టబద్ధమైన యజమాని బాధ్యతను తీసుకుంటుంది. మేము మా కార్పొరేట్ EPFO, ESIC, ప్రొఫెషనల్ టాక్స్ మరియు ఆదాయపు పన్ను (TDS) కోడ్‌ల కింద ఉద్యోగిని నమోదు చేస్తాము. మీ ఉద్యోగ ఒప్పందాలు, నెలవారీ పేరోల్ ఫైలింగ్‌లు మరియు ఫుల్-అండ్-ఫైనల్ సెటిల్‌మెంట్లు (F&F) భారత కేంద్ర మరియు రాష్ట్ర కార్మిక నిబంధనలకు కట్టుబడి ఉంటాయని మేము హామీ ఇస్తున్నాము, ఇది మీ విదేశీ సంస్థను పూర్తిగా రక్షిస్తుంది.',
    },
    {
      question: 'Byalance EOR కింద భారతదేశంలో ఉద్యోగిని ఆన్‌బోర్డ్ చేయడానికి ఎంత సమయం పడుతుంది?',
      answer:
        'ఆన్‌బోర్డింగ్‌కు సాధారణంగా 3 నుండి 5 పని దినాలు పడుతుంది. Master Services Agreement (MSA) సంతకం చేసి, రీఫండబుల్ సెక్యూరిటీ డిపాజిట్ క్లియర్ అయిన తర్వాత, మేము ఉద్యోగితో ఉద్యోగ ఒప్పందాన్ని రూపొందించి సంతకం చేస్తాము, వారి గుర్తింపు మరియు బ్యాంక్ వివరాలను (PAN, ఆధార్, బ్యాంక్ IFSC) ధృవీకరిస్తాము, వారి PF UAN ను సెటప్ చేస్తాము మరియు వారి పేరోల్ ప్రొఫైల్‌లను సిద్ధం చేస్తాము.',
    },
    {
      question: 'ఒప్పందం ముగిసినప్పుడు రీఫండబుల్ సెక్యూరిటీ డిపాజిట్ ఏమవుతుంది?',
      answer:
        'అంతర్జాతీయ వైర్ సెటిల్‌మెంట్ ఆలస్యాల నుండి రక్షణగా రీఫండబుల్ సెక్యూరిటీ డిపాజిట్ (ఉద్యోగి యొక్క 1-2 నెలల CTC కి సమానం) సురక్షితంగా ఉంచబడుతుంది. ఉద్యోగ ఒప్పందం సహజంగా ముగిసిన తర్వాత, అన్ని తుది సెటిల్‌మెంట్లు (F&F) మరియు చట్టబద్ధమైన ఫైలింగ్‌లు ప్రాసెస్ చేయబడిన వెంటనే డిపాజిట్ క్లయింట్‌కు పూర్తిగా తిరిగి చెల్లించబడుతుంది లేదా చివరి నెల బిల్లులో సర్దుబాటు చేయబడుతుంది.',
    },
    {
      question: 'క్లయింట్ నెలవారీ చెల్లింపు ఆలస్యమైతే ఏమి జరుగుతుంది?',
      answer:
        'భారత కార్మిక చట్టాల ప్రకారం నెలలో 7వ తేదీలోపు జీతాలు చెల్లించాలి మరియు 15వ తేదీలోపు PF విరాళాలు దాఖలు చేయాలి కాబట్టి, తీవ్రమైన జరిమానాలు లేకుండా Byalance చెల్లింపులను ఆలస్యం చేయలేదు. క్లయింట్ నుండి చెల్లింపు ఆలస్యమైన సందర్భంలో, ఈ చట్టబద్ధమైన బాధ్యతలను పూర్తి చేయడానికి మేము రీఫండబుల్ సెక్యూరిటీ డిపాజిట్‌ను ఉపయోగిస్తాము.',
    },
  ],
  mr: [
    {
      question: 'Byalance Employer of Record (EOR India) म्हणजे काय?',
      answer:
        'Byalance EOR ही एक संपूर्ण कायदेशीर आणि HR पायाभूत सुविधा सेवा आहे, जी आंतरराष्ट्रीय कंपन्यांना स्थानिक कायदेशीर संस्था स्थापन न करता भारतात रिमोट पूर्णवेळ कर्मचारी नियुक्त करण्याची, ऑनबोर्ड करण्याची आणि पगार देण्याची सुविधा देते. Byalance अधिकृत Employer of Record म्हणून काम करते आणि स्थानिक रोजगार करार, मासिक पेरोल आणि वैधानिक करांची संपूर्ण जबाबदारी घेते.',
    },
    {
      question: 'कर्मचाऱ्याला थेट पेमेंट करण्याऐवजी सर्व देयके Byalance मार्फत का व्हावीत?',
      answer:
        'Byalance भारतात कायदेशीर Employer of Record (EOR) म्हणून काम करत असल्याने, सर्व रोजगार करार, वैधानिक फायलिंग (PF, ESI, TDS, PT) आणि पेरोल आमच्या कॉर्पोरेट संस्थेअंतर्गत व्यवस्थापित केले जातात. भारतीय कामगार कायद्यांनुसार, पगार वाटप करणारी आणि वैधानिक योगदान जमा करणारी एकमेव संस्था कायदेशीर नियोक्ता असणे आवश्यक आहे. ग्राहकाकडून कर्मचाऱ्याला थेट पेमेंट या कायदेशीर चौकटीला बगल देते, ज्यामुळे अनुपालन उल्लंघन आणि संयुक्त-रोजगार (joint-employment) जोखीम निर्माण होते.',
    },
    {
      question: 'भारतातील कर्मचाऱ्यांच्या कायदेशीर पालनाची जबाबदारी कोणाची असते?',
      answer:
        'भारतातील तुमच्या नियुक्त्यांसाठी Byalance 100% वैधानिक नियोक्ता जबाबदारी घेते. आम्ही कर्मचाऱ्याची नोंदणी आमच्या कॉर्पोरेट EPFO, ESIC, प्रोफेशनल टॅक्स आणि प्राप्तिकर (TDS) कोड अंतर्गत करतो. तुमचे रोजगार करार, मासिक पेरोल फायलिंग आणि फुल-अँड-फायनल सेटलमेंट (F&F) भारतीय केंद्रीय आणि राज्य कामगार नियमांचे काटेकोरपणे पालन करतील याची आम्ही हमी देतो, ज्यामुळे तुमच्या परदेशी संस्थेचे पूर्ण संरक्षण होते.',
    },
    {
      question: 'Byalance EOR अंतर्गत भारतात कर्मचारी ऑनबोर्ड करण्यासाठी किती वेळ लागतो?',
      answer:
        'ऑनबोर्डिंगसाठी साधारणपणे 3 ते 5 कामकाजाचे दिवस लागतात. Master Services Agreement (MSA) वर स्वाक्षरी होऊन रिफंडेबल सिक्युरिटी डिपॉझिट क्लिअर झाल्यावर, आम्ही कर्मचाऱ्यासोबत रोजगार कराराचा मसुदा तयार करून स्वाक्षरी करतो, त्यांची ओळख आणि बँक तपशील (PAN, आधार, बँक IFSC) पडताळतो, त्यांचा PF UAN सेट करतो आणि त्यांचे पेरोल प्रोफाइल तयार करतो.',
    },
    {
      question: 'करार संपल्यावर रिफंडेबल सिक्युरिटी डिपॉझिटचे काय होते?',
      answer:
        'आंतरराष्ट्रीय वायर सेटलमेंटमधील विलंबापासून संरक्षणासाठी रिफंडेबल सिक्युरिटी डिपॉझिट (कर्मचाऱ्याच्या 1-2 महिन्यांच्या CTC इतके) सुरक्षित ठेवले जाते. रोजगार कराराची नैसर्गिक समाप्ती झाल्यावर, सर्व अंतिम सेटलमेंट (F&F) आणि वैधानिक फायलिंग पूर्ण झाल्यानंतर डिपॉझिट एकतर ग्राहकाला पूर्णपणे परत केले जाते किंवा अंतिम महिन्याच्या बिलात समायोजित केले जाते.',
    },
    {
      question: 'ग्राहकाचे मासिक पेमेंट उशिरा झाले तर काय होते?',
      answer:
        'भारतीय कामगार कायद्यानुसार महिन्याच्या 7 तारखेपर्यंत पगार देणे आणि 15 तारखेपर्यंत PF योगदान भरणे बंधनकारक असल्यामुळे, गंभीर दंडाशिवाय Byalance पेमेंटला उशीर करू शकत नाही. ग्राहकाकडून पेमेंटला उशीर झाल्यास, या वैधानिक जबाबदाऱ्या पूर्ण करण्यासाठी आम्ही रिफंडेबल सिक्युरिटी डिपॉझिटचा वापर करतो.',
    },
  ],
  ta: [
    {
      question: 'Byalance Employer of Record (EOR India) என்றால் என்ன?',
      answer:
        'Byalance EOR என்பது ஒரு முழுமையான சட்ட மற்றும் HR உள்கட்டமைப்புச் சேவையாகும்; இது சர்வதேச நிறுவனங்கள் உள்ளூர் சட்டப்பூர்வ நிறுவனத்தை உருவாக்காமலேயே இந்தியாவில் தொலைநிலை முழுநேர ஊழியர்களைப் பணியமர்த்தவும், ஆன்போர்டு செய்யவும், ஊதியம் வழங்கவும் அனுமதிக்கிறது. Byalance அதிகாரப்பூர்வ Employer of Record ஆகச் செயல்பட்டு, உள்ளூர் வேலைவாய்ப்பு ஒப்பந்தங்கள், மாதாந்திர பேரோல் மற்றும் சட்டப்பூர்வ வரிகளுக்கு முழுப் பொறுப்பையும் ஏற்கிறது.',
    },
    {
      question: 'ஊழியருக்கு நேரடியாக இல்லாமல் அனைத்துக் கட்டணங்களும் ஏன் Byalance வழியாகச் செல்ல வேண்டும்?',
      answer:
        'இந்தியாவில் Byalance சட்டப்பூர்வ Employer of Record (EOR) ஆகச் செயல்படுவதால், அனைத்து வேலைவாய்ப்பு ஒப்பந்தங்களும், சட்டப்பூர்வத் தாக்கல்களும் (PF, ESI, TDS, PT) மற்றும் பேரோலும் எங்கள் கார்ப்பரேட் நிறுவனத்தின் கீழ் நிர்வகிக்கப்படுகின்றன. இந்தியத் தொழிலாளர் சட்டங்களின்படி, சட்டப்பூர்வப் பதிவுபெற்ற நிறுவனமே ஊதியத்தை வழங்கி சட்டப்பூர்வப் பங்களிப்புகளைச் செலுத்தும் ஒரே நிறுவனமாக இருக்க வேண்டும். வாடிக்கையாளரிடமிருந்து ஊழியருக்கு நேரடியாகச் செலுத்தும் கட்டணங்கள் இந்தச் சட்டக் கட்டமைப்பைத் தவிர்த்து, இணக்க மீறல்களையும் கூட்டு-வேலைவாய்ப்பு (joint-employment) அபாயங்களையும் உருவாக்குகின்றன.',
    },
    {
      question: 'இந்திய ஊழியர்களுக்கான சட்ட இணக்கப் பொறுப்பை யார் ஏற்றுக்கொள்கிறார்கள்?',
      answer:
        'இந்தியாவில் உங்கள் பணியமர்த்தல்களுக்கு Byalance 100% சட்டப்பூர்வ நிறுவனப் பொறுப்பை ஏற்கிறது. எங்கள் கார்ப்பரேட் EPFO, ESIC, தொழில்முறை வரி மற்றும் வருமான வரி (TDS) குறியீடுகளின் கீழ் ஊழியரைப் பதிவு செய்கிறோம். உங்கள் வேலைவாய்ப்பு ஒப்பந்தங்கள், மாதாந்திர பேரோல் தாக்கல்கள் மற்றும் முழு-மற்றும்-இறுதித் தீர்வுகள் (F&F) இந்திய மத்திய மற்றும் மாநிலத் தொழிலாளர் விதிகளுடன் கண்டிப்பாக இணங்குவதை நாங்கள் உறுதி செய்கிறோம், இது உங்கள் வெளிநாட்டு நிறுவனத்தை முழுமையாகப் பாதுகாக்கிறது.',
    },
    {
      question: 'Byalance EOR கீழ் இந்தியாவில் ஒரு ஊழியரை ஆன்போர்டு செய்ய எவ்வளவு நேரம் ஆகும்?',
      answer:
        'ஆன்போர்டிங் செய்ய பொதுவாக 3 முதல் 5 வேலை நாட்கள் ஆகும். Master Services Agreement (MSA) கையொப்பமிடப்பட்டு திருப்பியளிக்கக்கூடிய பாதுகாப்பு வைப்புத்தொகை (refundable security deposit) பெறப்பட்டதும், ஊழியருடன் வேலைவாய்ப்பு ஒப்பந்தத்தைத் தயாரித்துக் கையொப்பமிடுகிறோம்; அவர்களின் அடையாளம் மற்றும் வங்கி விவரங்களை (PAN, ஆதார், வங்கி IFSC) சரிபார்க்கிறோம்; அவர்களின் PF UAN-ஐ அமைத்து பேரோல் சுயவிவரங்களைத் தயாரிக்கிறோம்.',
    },
    {
      question: 'ஒப்பந்தம் முடிவடையும் போது திருப்பியளிக்கக்கூடிய பாதுகாப்பு வைப்புத்தொகைக்கு என்ன ஆகும்?',
      answer:
        'சர்வதேச பணப் பரிமாற்ற தாமதங்களிலிருந்து பாதுகாக்கத் திருப்பியளிக்கக்கூடிய பாதுகாப்பு வைப்புத்தொகை (ஊழியரின் 1-2 மாத CTC-க்கு சமம்) பாதுகாப்பாக வைக்கப்படுகிறது. வேலைவாய்ப்பு ஒப்பந்தம் இயல்பாக முடிவடையும்போது, அனைத்து இறுதித் தீர்வுகளும் (F&F) சட்டப்பூர்வத் தாக்கல்களும் செயலாக்கப்பட்டவுடன், வைப்புத்தொகை வாடிக்கையாளருக்கு முழுமையாகத் திருப்பித் தரப்படும் அல்லது இறுதி மாதக் கட்டணத்தில் சரிசெய்யப்படும்.',
    },
    {
      question: 'வாடிக்கையாளரின் மாதாந்திரக் கட்டணம் தாமதமானால் என்ன ஆகும்?',
      answer:
        'இந்தியத் தொழிலாளர் சட்டங்களின்படி மாதத்தின் 7-ஆம் தேதிக்குள் ஊதியம் வழங்கப்பட வேண்டும் மற்றும் 15-ஆம் தேதிக்குள் PF பங்களிப்புகள் தாக்கல் செய்யப்பட வேண்டும் என்பதால், கடுமையான அபராதங்கள் இன்றி Byalance பட்டுவாடாக்களைத் தாமதிக்க முடியாது. வாடிக்கையாளரிடமிருந்து கட்டணம் தாமதமாகும் பட்சத்தில், இந்தச் சட்டப்பூர்வக் கடமைகளை நிறைவேற்றத் திருப்பியளிக்கக்கூடிய பாதுகாப்பு வைப்புத்தொகையைப் பயன்படுத்துகிறோம்.',
    },
  ],
};

export const procurementFAQsByLang: Record<FAQLanguage, FAQItem[]> = {
  en: procurementFAQs,
  hi: [
    {
      question: 'Byalance प्रोक्योरमेंट और इम्पोर्ट अनुपालन सेवा क्या है?',
      answer:
        'Byalance अपनी स्वयं की भारतीय व्यावसायिक संस्था के माध्यम से भारत के बाहर से उत्पाद खरीदकर आयात करता है, और एक पारदर्शी सेवा शुल्क लेकर भारतीय स्टार्टअप्स, R&D प्रयोगशालाओं, निर्माताओं और SMEs को डिलीवर करता है। हम विदेशी सप्लायर भुगतान, कस्टम्स निकासी, HSN वर्गीकरण और GST टैक्स चालान के साथ घरेलू डिलीवरी संभालते हैं।',
    },
    {
      question: 'उत्पाद खरीद (Procurement) प्रक्रिया कैसे काम करती है?',
      answer:
        'यह 6 सरल चरणों में काम करती है: 1. आप उत्पाद लिंक, BOM (Bill of Materials) या पार्ट नंबर साझा करते हैं। 2. हम आपको लैंडेड लागत और हमारे शुल्क सहित INR में अंतिम कोटेशन भेजते हैं। 3. आप अनुमोदन कर INR में भुगतान करते हैं। 4. हम अपने व्यवसाय के माध्यम से विदेश से खरीदकर आयात करते हैं। 5. हम कस्टम्स निकासी, HSN वर्गीकरण, इम्पोर्ट ड्यूटी और अनुपालन कागजी कार्रवाई संभालते हैं। 6. वैध GST टैक्स चालान के साथ भारत में कहीं भी सीधे आपके द्वार पर डिलीवरी की जाती है।',
    },
    {
      question: 'क्या मुझे IEC (Import Export Code) या पूर्व आयात अनुभव की आवश्यकता है?',
      answer:
        'किसी पूर्व आयात अनुभव या IEC की आवश्यकता नहीं है। Byalance अपने स्वयं के व्यवसाय और IEC के तहत सामान खरीदकर आयात करता है, और आपके द्वार पर घरेलू डिलीवरी से पहले कस्टम्स निकासी, कूरियर डेस्क और अंतरराष्ट्रीय वायर ट्रांसफर का प्रबंधन करता है।',
    },
    {
      question: 'क्या मैं आयातित उत्पादों पर GST इनपुट टैक्स क्रेडिट (ITC) का दावा कर सकता हूं?',
      answer:
        'हां! जब आप Byalance के माध्यम से खरीदते हैं, तो हम सभी आइटम-वार विवरणों के साथ एक वैध GST टैक्स चालान प्रदान करते हैं। इससे आपका व्यवसाय चालान के GST हिस्से पर 100% इनपुट टैक्स क्रेडिट (ITC) का दावा कर सकता है, जिससे आपकी शुद्ध परिचालन खरीद लागत कम हो जाती है।',
    },
    {
      question: 'Byalance किन प्लेटफॉर्म या सप्लायर्स से खरीद कर सकता है?',
      answer:
        'हम अमेरिका, यूरोप, जापान, चीन, ताइवान और दुनिया भर के वैश्विक इलेक्ट्रॉनिक्स व औद्योगिक सप्लायर प्लेटफॉर्म, अंतरराष्ट्रीय OEMs और विशेषज्ञ वैश्विक घटक आपूर्तिकर्ताओं से खरीद कर सकते हैं।',
    },
    {
      question: 'यह प्रोक्योरमेंट सेवा किनके लिए बनाई गई है?',
      answer:
        'हमारी खरीद और आयात सेवा भारतीय स्टार्टअप्स, R&D लैब्स, रोबोटिक्स कंपनियों, इलेक्ट्रॉनिक्स फर्मों, निर्माताओं, इंडस्ट्रियल ऑटोमेशन कंपनियों, विश्वविद्यालयों, इंजीनियरिंग टीमों और MSMEs के लिए विशेष रूप से बनाई गई है जिन्हें अंतरराष्ट्रीय खरीद की झंझट के बिना घटकों, प्रोटोटाइप, परीक्षण उपकरण या विशेष उपकरणों की आवश्यकता होती है।',
    },
    {
      question: 'Byalance किस प्रकार के उत्पाद और सामान आयात करता है?',
      answer:
        'Byalance केवल 100% वैध, कस्टम्स-अनुपालित वस्तुएं आयात करता है। हमारी मुख्य आयात श्रेणियों में सेंसर और मॉड्यूल, इलेक्ट्रॉनिक्स और इलेक्ट्रॉनिक घटक (ICs, माइक्रोकंट्रोलर, PCBs), STEM किट (शैक्षिक और मेकर किट), मशीनरी और मशीनरी पार्ट्स (CNC पार्ट्स, मोटर्स, एक्चुएटर्स), रोबोटिक्स और AI उत्पाद (विजन किट, कंप्यूट बोर्ड, रोबोटिक आर्म्स), हार्डवेयर टूल्स (परीक्षण और कैलिब्रेशन गियर, सोल्डरिंग स्टेशन), और DGFT व भारतीय कस्टम्स नियमों का कड़ाई से पालन करने वाले ड्रोन और UAV घटक (फ्लाइट कंट्रोलर, ESCs, फ्रेम) शामिल हैं।',
    },
    {
      question: 'कस्टम ड्यूटी, फॉरेक्स रूपांतरण और शिपिंग कैसे संभाले जाते हैं?',
      answer:
        'Byalance सटीक HSN कस्टम ड्यूटी दरों की गणना करता है, RBI/FEMA दिशानिर्देशों के अनुरूप विदेशी मुद्रा रूपांतरण संभालता है, भारतीय बंदरगाहों पर कस्टम्स दस्तावेज पूरे करता है और पूरी पारदर्शिता के साथ क्लियर किए गए शिपमेंट को सीधे आपके परिसर में डिलीवर करता है।',
    },
  ],
  kn: [
    {
      question: 'Byalance ಪ್ರೊಕ್ಯೂರ್‌ಮೆಂಟ್ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ ಸೇವೆ ಎಂದರೇನು?',
      answer:
        'Byalance ತನ್ನದೇ ಭಾರತೀಯ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತದೆ, ಮತ್ತು ಪಾರದರ್ಶಕ ಸೇವಾ ಶುಲ್ಕವನ್ನು ವಿಧಿಸುವ ಮೂಲಕ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ತಯಾರಕರು ಹಾಗೂ SMEಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ. ವಿದೇಶಿ ಪೂರೈಕೆದಾರರ ಪಾವತಿ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, HSN ವರ್ಗೀಕರಣ ಮತ್ತು GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ದೇಶೀಯ ವಿತರಣೆಯನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಉತ್ಪನ್ನ ಖರೀದಿ ಪ್ರಕ್ರಿಯೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?',
      answer:
        'ಇದು 6 ಸರಳ ಹಂತಗಳಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ: 1. ನೀವು ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM (Bill of Materials) ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಅನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತೀರಿ. 2. ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಮತ್ತು ನಮ್ಮ ಶುಲ್ಕವನ್ನು ಒಳಗೊಂಡ INR ನಲ್ಲಿ ಅಂತಿಮ ಕೋಟೇಶನ್ ಅನ್ನು ನಾವು ಕಳುಹಿಸುತ್ತೇವೆ. 3. ನೀವು ಅನುಮೋದಿಸಿ INR ನಲ್ಲಿ ಪಾವತಿಸುತ್ತೀರಿ. 4. ನಾವು ನಮ್ಮ ವ್ಯವಹಾರದ ಮೂಲಕ ವಿದೇಶದಿಂದ ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತೇವೆ. 5. ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, HSN ವರ್ಗೀಕರಣ, ಆಮದು ಸುಂಕ ಮತ್ತು ಅನುಸರಣೆ ದಾಖಲೆಗಳನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ. 6. ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯಾದರೂ ನೇರವಾಗಿ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸಲಾಗುತ್ತದೆ.',
    },
    {
      question: 'ನನಗೆ IEC (Import Export Code) ಅಥವಾ ಪೂರ್ವ ಆಮದು ಅನುಭವ ಅಗತ್ಯವಿದೆಯೇ?',
      answer:
        'ಯಾವುದೇ ಪೂರ್ವ ಆಮದು ಅನುಭವ ಅಥವಾ IEC ಅಗತ್ಯವಿಲ್ಲ. Byalance ತನ್ನದೇ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆ ಮತ್ತು IEC ಅಡಿಯಲ್ಲಿ ಸರಕುಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡುತ್ತದೆ ಹಾಗೂ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ದೇಶೀಯವಾಗಿ ತಲುಪಿಸುವ ಮೊದಲು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, ಕೊರಿಯರ್ ಡೆಸ್ಕ್‌ಗಳು ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ವೈರ್ ವರ್ಗಾವಣೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ.',
    },
    {
      question: 'ಆಮದು ಮಾಡಿದ ಉತ್ಪನ್ನಗಳ ಮೇಲೆ GST ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಕ್ಲೈಮ್ ಮಾಡಬಹುದೇ?',
      answer:
        'ಹೌದು! ನೀವು Byalance ಮೂಲಕ ಖರೀದಿಸಿದಾಗ, ನಾವು ಎಲ್ಲಾ ವಸ್ತು-ವಾರು ವಿವರಗಳನ್ನು ಒಳಗೊಂಡ ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ ಅನ್ನು ನೀಡುತ್ತೇವೆ. ಇದು ನಿಮ್ಮ ವ್ಯವಹಾರವು ಇನ್‌ವಾಯ್ಸ್‌ನ GST ಭಾಗದ ಮೇಲೆ 100% ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಕ್ಲೈಮ್ ಮಾಡಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ, ಇದರಿಂದ ನಿಮ್ಮ ನಿವ್ವಳ ಕಾರ್ಯಾಚರಣಾ ಖರೀದಿ ವೆಚ್ಚಗಳು ಕಡಿಮೆಯಾಗುತ್ತವೆ.',
    },
    {
      question: 'Byalance ಯಾವ ವೇದಿಕೆಗಳು ಅಥವಾ ಪೂರೈಕೆದಾರರಿಂದ ಖರೀದಿಸಬಹುದು?',
      answer:
        'ನಾವು US, ಯುರೋಪ್, ಜಪಾನ್, ಚೀನಾ, ತೈವಾನ್ ಮತ್ತು ಪ್ರಪಂಚದಾದ್ಯಂತದ ಜಾಗತಿಕ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಹಾಗೂ ಕೈಗಾರಿಕಾ ಪೂರೈಕೆದಾರ ವೇದಿಕೆಗಳು, ಅಂತರರಾಷ್ಟ್ರೀಯ OEMಗಳು ಮತ್ತು ವಿಶೇಷ ಜಾಗತಿಕ ಘಟಕ ಪೂರೈಕೆದಾರರಿಂದ ಖರೀದಿಸುತ್ತೇವೆ.',
    },
    {
      question: 'ಈ ಖರೀದಿ ಸೇವೆಯನ್ನು ಯಾರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ?',
      answer:
        'ಅಂತರರಾಷ್ಟ್ರೀಯ ಖರೀದಿಯ ತೊಂದರೆಯಿಲ್ಲದೆ ಘಟಕಗಳು, ಪ್ರೋಟೋಟೈಪ್‌ಗಳು, ಪರೀಕ್ಷಾ ಸಾಧನಗಳು ಅಥವಾ ವಿಶೇಷ ಉಪಕರಣಗಳ ಅಗತ್ಯವಿರುವ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ರೋಬೋಟಿಕ್ಸ್ ಕಂಪನಿಗಳು, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಸಂಸ್ಥೆಗಳು, ತಯಾರಕರು, ಕೈಗಾರಿಕಾ ಆಟೋಮೇಷನ್ ಕಂಪನಿಗಳು, ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು, ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡಗಳು ಮತ್ತು MSMEಗಳಿಗಾಗಿ ನಮ್ಮ ಖರೀದಿ ಮತ್ತು ಆಮದು ಸೇವೆಯನ್ನು ವಿಶೇಷವಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
    },
    {
      question: 'Byalance ಯಾವ ರೀತಿಯ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ವಸ್ತುಗಳನ್ನು ಆಮದು ಮಾಡುತ್ತದೆ?',
      answer:
        'Byalance ಕೇವಲ 100% ಕಾನೂನುಬದ್ಧ, ಕಸ್ಟಮ್ಸ್-ಅನುಸರಣಾ ವಸ್ತುಗಳನ್ನು ಮಾತ್ರ ಆಮದು ಮಾಡುತ್ತದೆ. ನಮ್ಮ ಪ್ರಮುಖ ಆಮದು ವಿಭಾಗಗಳಲ್ಲಿ ಸೆನ್ಸಾರ್‌ಗಳು ಮತ್ತು ಮಾಡ್ಯೂಲ್‌ಗಳು, ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಘಟಕಗಳು (ICs, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು, PCBs), STEM ಕಿಟ್‌ಗಳು (ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮೇಕರ್ ಕಿಟ್‌ಗಳು), ಯಂತ್ರೋಪಕರಣಗಳು ಮತ್ತು ಯಂತ್ರೋಪಕರಣ ಭಾಗಗಳು (CNC ಭಾಗಗಳು, ಮೋಟಾರ್‌ಗಳು, ಆಕ್ಚುಯೇಟರ್‌ಗಳು), ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು AI ಉತ್ಪನ್ನಗಳು (ವಿಷನ್ ಕಿಟ್‌ಗಳು, ಕಂಪ್ಯೂಟ್ ಬೋರ್ಡ್‌ಗಳು, ರೋಬೋಟಿಕ್ ಆರ್ಮ್‌ಗಳು), ಹಾರ್ಡ್‌ವೇರ್ ಉಪಕರಣಗಳು (ಪರೀಕ್ಷಾ ಮತ್ತು ಮಾಪನಾಂಕ ನಿರ್ಣಯ ಗೇರ್, ಸೋಲ್ಡರಿಂಗ್ ಸ್ಟೇಷನ್‌ಗಳು) ಮತ್ತು DGFT ಹಾಗೂ ಭಾರತೀಯ ಕಸ್ಟಮ್ಸ್ ನಿಯಮಗಳನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಪಾಲಿಸುವ ಡ್ರೋನ್ ಮತ್ತು UAV ಘಟಕಗಳು (ಫ್ಲೈಟ್ ಕಂಟ್ರೋಲರ್‌ಗಳು, ESCಗಳು, ಫ್ರೇಮ್‌ಗಳು) ಸೇರಿವೆ.',
    },
    {
      question: 'ಕಸ್ಟಮ್ಸ್ ಸುಂಕ, ಫೊರೆಕ್ಸ್ ಪರಿವರ್ತನೆ ಮತ್ತು ಶಿಪ್ಪಿಂಗ್ ಅನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ?',
      answer:
        'Byalance ನಿಖರವಾದ HSN ಕಸ್ಟಮ್ಸ್ ಸುಂಕ ದರಗಳನ್ನು ಲೆಕ್ಕಹಾಕುತ್ತದೆ, RBI/FEMA ಮಾರ್ಗಸೂಚಿಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ವಿದೇಶಿ ವಿನಿಮಯ ಪರಿವರ್ತನೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ, ಭಾರತೀಯ ಬಂದರುಗಳಲ್ಲಿ ಕಸ್ಟಮ್ಸ್ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಸಂಪೂರ್ಣ ಪಾರದರ್ಶಕತೆಯೊಂದಿಗೆ ಕ್ಲಿಯರ್ ಆದ ಸಾಗಣೆಯನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಸೌಲಭ್ಯಕ್ಕೆ ತಲುಪಿಸುತ್ತದೆ.',
    },
  ],
  te: [
    {
      question: 'Byalance ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి సేవ అంటే ఏమిటి?',
      answer:
        'Byalance తన స్వంత భారతీయ వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేస్తుంది, ఆపై పారదర్శక సేవా రుసుము వసూలు చేసి భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, తయారీదారులు మరియు SMEలకు డెలివరీ చేస్తుంది. విదేశీ సరఫరాదారు చెల్లింపులు, కస్టమ్స్ క్లియరెన్స్, HSN వర్గీకరణ మరియు GST టాక్స్ ఇన్వాయిస్‌తో దేశీయ డెలివరీని మేము నిర్వహిస్తాము.',
    },
    {
      question: 'ప్రొడక్ట్ ప్రోక్యూర్మెంట్ ప్రక్రియ ఎలా పనిచేస్తుంది?',
      answer:
        'ఇది 6 సులభమైన దశల్లో పనిచేస్తుంది: 1. మీరు ప్రొడక్ట్ లింక్, BOM (Bill of Materials) లేదా పార్ట్ నంబర్‌ను షేర్ చేస్తారు. 2. ల్యాండెడ్ ఖర్చు మరియు మా రుసుముతో కూడిన తుది కొటేషన్‌ను INR లో మేము మీకు పంపుతాము. 3. మీరు ఆమోదించి INR లో చెల్లిస్తారు. 4. మేము మా వ్యాపారం ద్వారా విదేశాల నుండి కొనుగోలు చేసి దిగుమతి చేస్తాము. 5. కస్టమ్స్ క్లియరెన్స్, HSN వర్గీకరణ, దిగుమతి సుంకం మరియు సమ్మతి పత్రాలను మేము నిర్వహిస్తాము. 6. చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో భారతదేశంలో ఎక్కడికైనా నేరుగా మీ ఇంటి వద్దకే డెలివరీ చేయబడుతుంది.',
    },
    {
      question: 'నాకు IEC (Import Export Code) లేదా ముందస్తు దిగుమతి అనుభవం అవసరమా?',
      answer:
        'ముందస్తు దిగుమతి అనుభవం లేదా IEC అవసరం లేదు. Byalance తన స్వంత వ్యాపార సంస్థ మరియు IEC కింద వస్తువులను కొనుగోలు చేసి దిగుమతి చేస్తుంది, మీ ఇంటి వద్దకు దేశీయంగా డెలివరీ చేసే ముందు కస్టమ్స్ క్లియరెన్స్, కొరియర్ డెస్క్‌లు మరియు అంతర్జాతీయ వైర్ బదిలీలను నిర్వహిస్తుంది.',
    },
    {
      question: 'దిగుమతి చేసుకున్న ఉత్పత్తులపై నేను GST ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) క్లెయిమ్ చేయవచ్చా?',
      answer:
        'అవును! మీరు Byalance ద్వారా కొనుగోలు చేసినప్పుడు, మేము అన్ని వస్తువుల వారీ వివరాలతో కూడిన చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌ను అందిస్తాము. దీనివల్ల మీ వ్యాపారం ఇన్వాయిస్‌లోని GST భాగంపై 100% ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) క్లెయిమ్ చేయగలదు, తద్వారా మీ నికర కార్యాచరణ కొనుగోలు ఖర్చులు తగ్గుతాయి.',
    },
    {
      question: 'Byalance ఏ ప్లాట్‌ఫారమ్‌లు లేదా సరఫరాదారుల నుండి కొనుగోలు చేయగలదు?',
      answer:
        'US, యూరప్, జపాన్, చైనా, తైవాన్ మరియు ఇతర దేశాలలోని గ్లోబల్ ఎలక్ట్రానిక్స్ మరియు ఇండస్ట్రియల్ సప్లయర్ ప్లాట్‌ఫారమ్‌లు, అంతర్జాతీయ OEMలు మరియు ప్రత్యేక గ్లోబల్ కాంపోనెంట్ సప్లయర్ల నుండి మేము కొనుగోలు చేస్తాము.',
    },
    {
      question: 'ఈ ప్రోక్యూర్మెంట్ సేవ ఎవరి కోసం రూపొందించబడింది?',
      answer:
        'అంతర్జాతీయ కొనుగోలు ఇబ్బందులు లేకుండా భాగాలు, ప్రోటోటైప్‌లు, పరీక్షా పరికరాలు లేదా ప్రత్యేక సామగ్రి అవసరమైన భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, రోబోటిక్స్ కంపెనీలు, ఎలక్ట్రానిక్స్ సంస్థలు, తయారీదారులు, ఇండస్ట్రియల్ ఆటోమేషన్ కంపెనీలు, విశ్వవిద్యాలయాలు, ఇంజనీరింగ్ బృందాలు మరియు MSMEల కోసం మా ప్రోక్యూర్మెంట్ మరియు దిగుమతి సేవ ప్రత్యేకంగా రూపొందించబడింది.',
    },
    {
      question: 'Byalance ఏ రకమైన ఉత్పత్తులు మరియు వస్తువులను దిగుమతి చేస్తుంది?',
      answer:
        'Byalance కేవలం 100% చట్టబద్ధమైన, కస్టమ్స్-సమ్మతి గల వస్తువులను మాత్రమే దిగుమతి చేస్తుంది. మా ప్రధాన దిగుమతి వర్గాలలో సెన్సార్లు మరియు మాడ్యూల్స్, ఎలక్ట్రానిక్స్ మరియు ఎలక్ట్రానిక్ భాగాలు (ICs, మైక్రోకంట్రోలర్లు, PCBs), STEM కిట్లు (విద్యా మరియు మేకర్ కిట్లు), మెషినరీ మరియు మెషినరీ భాగాలు (CNC భాగాలు, మోటార్లు, యాక్యుయేటర్లు), రోబోటిక్స్ మరియు AI ఉత్పత్తులు (విజన్ కిట్లు, కంప్యూట్ బోర్డులు, రోబోటిక్ చేతులు), హార్డ్‌వేర్ టూల్స్ (పరీక్ష & కాలిబ్రేషన్ గేర్, సోల్డరింగ్ స్టేషన్లు) మరియు DGFT మరియు భారత కస్టమ్స్ నిబంధనలకు కట్టుబడి ఉండే డ్రోన్‌లు & UAV భాగాలు (ఫ్లైట్ కంట్రోలర్లు, ESCలు, ఫ్రేమ్‌లు) ఉన్నాయి.',
    },
    {
      question: 'కస్టమ్స్ డ్యూటీ, ఫారెక్స్ మార్పిడి మరియు షిప్పింగ్ ఎలా నిర్వహిస్తారు?',
      answer:
        'Byalance ఖచ్చితమైన HSN కస్టమ్స్ డ్యూటీ రేట్లను లెక్కిస్తుంది, RBI/FEMA మార్గదర్శకాలకు అనుగుణంగా విదేశీ మారక మార్పిడులను నిర్వహిస్తుంది, భారతీయ పోర్టులలో కస్టమ్స్ డాక్యుమెంటేషన్‌ను నిర్వహిస్తుంది మరియు క్లియర్ అయిన షిప్‌మెంట్‌ను పూర్తి పారదర్శకతతో నేరుగా మీ కేంద్రానికి డెలివరీ చేస్తుంది.',
    },
  ],
  mr: [
    {
      question: 'Byalance प्रोक्युअरमेंट आणि आयात अनुपालन सेवा काय आहे?',
      answer:
        'Byalance स्वतःच्या भारतीय व्यावसायिक संस्थेद्वारे भारताबाहेरून उत्पादने खरेदी करून आयात करते आणि पारदर्शक सेवा शुल्क आकारून भारतीय स्टार्टअप्स, R&D प्रयोगशाळा, उत्पादक व SMEs ना पोहोचवते. परदेशी पुरवठादार देयके, कस्टम्स क्लिअरन्स, HSN वर्गीकरण आणि GST टॅक्स इनव्हॉइससह देशांतर्गत डिलिव्हरी आम्ही हाताळतो.',
    },
    {
      question: 'उत्पादन खरेदी प्रक्रिया कशी कार्य करते?',
      answer:
        'ही 6 सोप्या टप्प्यांत कार्य करते: 1. तुम्ही उत्पादनाची लिंक, BOM (Bill of Materials) किंवा पार्ट नंबर शेअर करता. 2. आम्ही तुम्हाला लँडेड खर्च व आमच्या शुल्कासह INR मध्ये अंतिम कोटेशन पाठवतो. 3. तुम्ही मंजुरी देऊन INR मध्ये भरणा करता. 4. आम्ही आमच्या व्यवसायाद्वारे परदेशातून खरेदी व आयात करतो. 5. आम्ही कस्टम्स क्लिअरन्स, HSN वर्गीकरण, आयात शुल्क आणि अनुपालन कागदपत्रे हाताळतो. 6. वैध GST टॅक्स इनव्हॉइससह भारतात कुठेही थेट तुमच्या दारात डिलिव्हरी होते.',
    },
    {
      question: 'मला IEC (Import Export Code) किंवा पूर्वीच्या आयात अनुभवाची गरज आहे का?',
      answer:
        'कोणत्याही पूर्वीच्या आयात अनुभवाची किंवा IEC ची आवश्यकता नाही. Byalance स्वतःच्या व्यवसायाद्वारे आणि IEC अंतर्गत वस्तू खरेदी करून आयात करते आणि तुमच्या दारापर्यंत देशांतर्गत डिलिव्हरी करण्यापूर्वी कस्टम्स क्लिअरन्स, कुरियर डेस्क आणि आंतरराष्ट्रीय वायर ट्रान्सफर हाताळते.',
    },
    {
      question: 'मी आयात केलेल्या उत्पादनांवर GST इनपुट टॅक्स क्रेडिट (ITC) क्लेम करू शकतो का?',
      answer:
        'होय! तुम्ही Byalance द्वारे खरेदी करता तेव्हा आम्ही सर्व वस्तू-निहाय तपशीलांसह वैध GST टॅक्स इनव्हॉइस देतो. यामुळे तुमचा व्यवसाय इनव्हॉइसच्या GST भागावर 100% इनपुट टॅक्स क्रेडिट (ITC) क्लेम करू शकतो, ज्यामुळे तुमचा निव्वळ परिचालन खरेदी खर्च कमी होतो.',
    },
    {
      question: 'Byalance कोणत्या प्लॅटफॉर्म किंवा पुरवठादारांकडून खरेदी करू शकते?',
      answer:
        'आम्ही अमेरिका, युरोप, जपान, चीन, तैवान आणि जगभरातील जागतिक इलेक्ट्रॉनिक्स व औद्योगिक पुरवठादार प्लॅटफॉर्म, आंतरराष्ट्रीय OEMs आणि विशेषज्ञ जागतिक घटक पुरवठादारांकडून खरेदी करतो.',
    },
    {
      question: 'ही खरेदी सेवा कोणासाठी तयार करण्यात आली आहे?',
      answer:
        'आंतरराष्ट्रीय खरेदीच्या अडचणींशिवाय घटक, प्रोटोटाइप, चाचणी उपकरणे किंवा विशेष उपकरणांची गरज असलेल्या भारतीय स्टार्टअप्स, R&D लॅब्स, रोबोटिक्स कंपन्या, इलेक्ट्रॉनिक्स कंपन्या, उत्पादक, इंडस्ट्रियल ऑटोमेशन कंपन्या, विद्यापीठे, इंजिनिअरिंग टीम्स आणि MSMEs साठी आमची खरेदी व आयात सेवा खास तयार केली आहे.',
    },
    {
      question: 'Byalance कोणत्या प्रकारची उत्पादने आणि वस्तू आयात करते?',
      answer:
        'Byalance केवळ 100% कायदेशीर, कस्टम्स-अनुपालन वस्तूच आयात करते. आमच्या मुख्य आयात श्रेणींमध्ये सेन्सर्स आणि मॉड्यूल्स, इलेक्ट्रॉनिक्स आणि इलेक्ट्रॉनिक घटक (ICs, मायक्रोकंट्रोलर, PCBs), STEM किट्स (शैक्षणिक आणि मेकर किट्स), मशीनरी आणि मशीनरी भाग (CNC भाग, मोटर्स, अ‍ॅक्च्युएटर्स), रोबोटिक्स आणि AI उत्पादने (व्हिजन किट्स, कॉम्प्युट बोर्ड्स, रोबोटिक आर्म्स), हार्डवेअर टूल्स (चाचणी आणि कॅलिब्रेशन गियर, सोल्डरिंग स्टेशन्स), आणि DGFT व भारतीय कस्टम्स नियमांचे काटेकोर पालन करणारे ड्रोन व UAV घटक (फ्लाइट कंट्रोलर, ESCs, फ्रेम्स) समाविष्ट आहेत.',
    },
    {
      question: 'कस्टम्स ड्युटी, फॉरेक्स रूपांतरण आणि शिपिंग कसे हाताळले जाते?',
      answer:
        'Byalance अचूक HSN कस्टम्स ड्युटी दर मोजते, RBI/FEMA मार्गदर्शक तत्त्वांनुसार परकीय चलन रूपांतरण हाताळते, भारतीय बंदरांवर कस्टम्स कागदपत्रे व्यवस्थापित करते आणि क्लिअर झालेले शिपमेंट पूर्ण पारदर्शकतेसह थेट तुमच्या सुविधेवर पोहोचवते.',
    },
  ],
  ta: [
    {
      question: 'Byalance கொள்முதல் மற்றும் இறக்குமதி இணக்க சேவை என்றால் என்ன?',
      answer:
        'Byalance தனது சொந்த இந்திய வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து பொருட்களை வாங்கி இறக்குமதி செய்து, வெளிப்படையான சேவைக் கட்டணத்துடன் இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் MSMEகளுக்கு வழங்குகிறது. வெளிநாட்டு சப்ளையர் கட்டணங்கள், சுங்க அனுமதி, HSN வகைப்பாடு மற்றும் GST வரி இன்வாய்ஸுடன் உள்நாட்டு விநியோகத்தை நாங்கள் கையாளுகிறோம்.',
    },
    {
      question: 'பொருள் கொள்முதல் செயல்முறை எவ்வாறு செயல்படுகிறது?',
      answer:
        'இது 6 எளிய படிகளில் செயல்படுகிறது: 1. நீங்கள் தயாரிப்பு லிங்க், BOM (Bill of Materials) அல்லது பகுதி எண்ணைப் பகிர்கிறீர்கள். 2. இறக்குமதி செலவு மற்றும் எங்கள் கட்டணத்தை உள்ளடக்கிய இறுதி விலைப்புள்ளியை INR இல் உங்களுக்கு அனுப்புவோம். 3. நீங்கள் ஒப்புதல் அளித்து INR இல் செலுத்துகிறீர்கள். 4. எங்கள் வணிகத்தின் மூலம் வெளிநாட்டிலிருந்து வாங்கி இறக்குமதி செய்கிறோம். 5. சுங்க அனுமதி, HSN வகைப்பாடு, இறக்குமதி வரி மற்றும் இணக்க ஆவணங்களை நாங்கள் கையாளுகிறோம். 6. செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் இந்தியாவில் எங்கிருந்தாலும் நேரடியாக உங்கள் வீட்டு வாசலில் விநியோகம் செய்யப்படுகிறது.',
    },
    {
      question: 'எனக்கு IEC (Import Export Code) அல்லது முன் இறக்குமதி அனுபவம் தேவையா?',
      answer:
        'முன் இறக்குமதி அனுபவமோ IEC-யோ தேவையில்லை. Byalance தனது சொந்த வணிக நிறுவனம் மற்றும் IEC மூலம் பொருட்களை வாங்கி இறக்குமதி செய்து, உங்கள் வாசலில் உள்நாட்டு விநியோகம் செய்வதற்கு முன் சுங்க அனுமதி, கூரியர் மேசைகள் மற்றும் சர்வதேச பணப் பரிமாற்றங்களை நிர்வகிக்கிறது.',
    },
    {
      question: 'இறக்குமதி செய்யப்பட்ட பொருட்களுக்கு GST உள்ளீட்டு வரி வரவு (ITC) பெற முடியுமா?',
      answer:
        'ஆம்! நீங்கள் Byalance மூலம் வாங்கும்போது, அனைத்துப் பொருள் வாரியான விவரங்களையும் கொண்ட செல்லுபடியாகும் GST வரி இன்வாய்ஸை நாங்கள் வழங்குகிறோம். இது இன்வாய்ஸின் GST பகுதிக்கு உங்கள் வணிகம் 100% உள்ளீட்டு வரி வரவு (ITC) கோர உதவுகிறது, இதன் மூலம் உங்கள் நிகர செயல்பாட்டுக் கொள்முதல் செலவுகள் குறைகின்றன.',
    },
    {
      question: 'Byalance எந்தத் தளங்கள் அல்லது சப்ளையர்களிடமிருந்து வாங்க முடியும்?',
      answer:
        'அமெரிக்கா, ஐரோப்பா, ஜப்பான், சீனா, தைவான் மற்றும் பிற நாடுகளில் உள்ள உலகளாவிய எலக்ட்ரானிக்ஸ் மற்றும் தொழில்துறை சப்ளையர் தளங்கள், சர்வதேச OEMகள் மற்றும் சிறப்பு உலகளாவிய உதிரிபாக சப்ளையர்களிடமிருந்து நாங்கள் வாங்குகிறோம்.',
    },
    {
      question: 'இந்தக் கொள்முதல் சேவை யாருக்காக வடிவமைக்கப்பட்டுள்ளது?',
      answer:
        'சர்வதேசக் கொள்முதல் சிரமங்கள் இன்றி உதிரிபாகங்கள், முன்மாதிரிகள், சோதனைக் கருவிகள் அல்லது சிறப்பு உபகரணங்கள் தேவைப்படும் இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், ரோபாட்டிக்ஸ் நிறுவனங்கள், எலக்ட்ரானிக்ஸ் நிறுவனங்கள், உற்பத்தியாளர்கள், தொழில்துறை ஆட்டோமேஷன் நிறுவனங்கள், பல்கலைக்கழகங்கள், பொறியியல் குழுக்கள் மற்றும் MSMEகளுக்காக எங்கள் கொள்முதல் மற்றும் இறக்குமதி சேவை பிரத்யேகமாக உருவாக்கப்பட்டுள்ளது.',
    },
    {
      question: 'Byalance எந்த வகையான பொருட்கள் மற்றும் சாதனங்களை இறக்குமதி செய்கிறது?',
      answer:
        'Byalance 100% சட்டப்பூர்வமான, சுங்க விதிகளுக்கு உட்பட்ட பொருட்களை மட்டுமே இறக்குமதி செய்கிறது. எங்கள் முக்கிய இறக்குமதி வகைகளில் சென்சார்கள் மற்றும் மாட்யூல்கள், எலக்ட்ரானிக்ஸ் மற்றும் எலக்ட்ரானிக் உதிரிபாகங்கள் (ICs, மைக்ரோகண்ட்ரோலர்கள், PCBs), STEM கிட்கள் (கல்வி மற்றும் மேக்கர் கிட்கள்), இயந்திரங்கள் மற்றும் இயந்திர பாகங்கள் (CNC பாகங்கள், மோட்டார்கள், ஆக்சுவேட்டர்கள்), ரோபாட்டிக்ஸ் மற்றும் AI பொருட்கள் (விஷன் கிட்கள், கம்ப்யூட் போர்டுகள், ரோபாட்டிக் கைகள்), வன்பொருள் கருவிகள் (சோதனை மற்றும் அளவீட்டுக் கருவிகள், சால்டரிங் நிலையங்கள்) மற்றும் DGFT மற்றும் இந்திய சுங்க விதிமுறைகளைக் கண்டிப்பாகப் பின்பற்றும் ட்ரோன்கள் & UAV உதிரிபாகங்கள் (ஃபிளைட் கன்ட்ரோலர்கள், ESCகள், ஃபிரேம்கள்) ஆகியவை அடங்கும்.',
    },
    {
      question: 'சுங்க வரி, அந்நிய செலாவணி மாற்றம் மற்றும் கப்பல் போக்குவரத்து எவ்வாறு கையாளப்படுகின்றன?',
      answer:
        'Byalance சரியான HSN சுங்க வரி விகிதங்களைக் கணக்கிடுகிறது, RBI/FEMA வழிகாட்டுதல்களுக்கு இணங்க அந்நிய செலாவணி மாற்றங்களைக் கையாளுகிறது, இந்தியத் துறைமுகங்களில் சுங்க ஆவணங்களை நிர்வகிக்கிறது மற்றும் முழு வெளிப்படைத்தன்மையுடன் அனுமதி பெற்ற சரக்குகளை நேரடியாக உங்கள் வளாகத்திற்கு வழங்குகிறது.',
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
