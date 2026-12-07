import React, { createContext, useContext, useState, useEffect } from 'react';
import { homeFAQs, homeFAQsByLang, faqTitles } from '../data/faqData';

export type Language = 'en' | 'hi' | 'kn' | 'te' | 'mr' | 'ta';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      pricing: 'Pricing',
      contact: 'Contact',
      procureOverview: 'Overview',
      procureWhatWeImport: 'What We Import',
      procureLandedCost: 'Landed Cost',
      procureLandedCostFull: 'Landed Cost Breakdown',
      procureHowItWorks: 'How It Works',
      procureFaqs: 'FAQs',
      procureMainWebsite: 'Main Website',
      selectLanguage: 'Select Language',
      whatsappButton: 'WhatsApp',
      brandHome: 'Byalance Home',
      toggleMenu: 'Toggle menu',
    },
    hero: {
      subtitle: 'Simplifying Compliance, Powering Growth.',
      description: 'End-to-end Global Procurement & Import Compliance backed by accounting, tax, payroll, and EOR compliance.',
      bookConsultation: 'Book Free Consultation',
      whatsappNow: 'WhatsApp Now',
    },
    sections: {
      pricing: 'Simple, Transparent Pricing',
      pricingSubtitle: 'Choose the plan that fits your business needs. Simple, clear, and effective.',
    },
    about: {
      badge: 'Operational Excellence',
      title: 'The Byalance Standard',
      p1: 'Byalance is a modern global procurement, import compliance, and business operations partner purpose-built for hardware startups, R&D labs, manufacturers, and growing businesses driving India\'s next wave of innovation across metro hubs and rising commercial corridors.',
      p2: 'We bridge the gap between complex customs & regulatory mandates and rapid operational execution. From global hardware procurement & import compliance to supporting bookkeeping, GST, TDS, payroll, and Employer of Record (EOR India), Byalance delivers end-to-end operational precision without legacy overhead.',
      missionBadge: 'Our Mission',
      missionTitle: 'Bridging Growth & Compliance',
      missionText: '"Simplifying compliance and powering growth for every forward-thinking business in India and globally."',
      stats: {
        trusted: 'Trusted Partner',
        trustedText: 'Building long-term operational partnerships based on transparency and absolute compliance.',
        growth: 'Growth Focused',
        growthText: 'Supporting ventures through every scale phase, from first hardware prototype sourcing to multi-state commercial operations.',
        timely: 'Timely Execution',
        timelyText: 'Meeting strict customs clearances and statutory regulatory deadlines with zero operational friction.',
      }
    },
    services: {
      title: 'Our Executive Operations & Services',
      description: 'Global procurement & import compliance at the core, backed by GST, accounting, tax, payroll, and EOR compliance.',
      items: [
        { 
          title: 'Procurement & Import Compliance', 
          text: 'Your Outsourced Global Procurement & Import Team. We help Indian startups, R&D labs, manufacturers, and SMEs procure products worldwide with end-to-end import compliance and GST tax invoices.',
          features: [
            'Global Supplier Sourcing & RFQ Management',
            'International Supplier Forex Payments',
            'Import Documentation & HSN Classification',
            'Customs Compliance & Duty Handling',
            'DHL / FedEx / UPS Express Coordination',
            'Doorstep Domestic Delivery with GST Tax Invoice'
          ],
          details: {
            desc: "Byalance procures and imports products from outside India using our own business entity, clears customs, and delivers to Indian startups, R&D labs, manufacturers, and SMEs for a transparent fee. Customers don't deal with suppliers, couriers, Customs or import paperwork. They simply send us a product link, and we handle everything.",
            whyTitle: "Why Outsource Global Procurement?",
            whyDesc: "Importing electronics, components, or specialized equipment into India involves complex customs declarations, HSN classification, forex payments, Bill of Entry filings, and logistics friction with carriers like DHL or FedEx. Byalance operates as your dedicated import and procurement operations team, ensuring seamless clearance and delivering directly to your door with a compliant GST Tax Invoice for Input Tax Credit.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Startups & Hardware Innovators",
              "R&D Labs & Product Development Centers",
              "Robotics & Mechatronics Companies",
              "Electronics Manufacturers & Assemblers",
              "Industrial Automation & Engineering Firms",
              "Universities & Academic Research Labs",
              "MSMEs importing prototypes or parts"
            ]
          }
        },
        { 
          title: 'Accounting & Bookkeeping', 
          text: 'Comprehensive accounting services to keep your books accurate and up-to-date.',
          features: [
            'Sales, Purchase, Expense Entries',
            'Bank Reconciliation',
            'Cash Book Maintenance',
            'Journal Entries & Depreciation',
            'Ledgers/Vendors Reconciliation',
            'Trial Balance, P&L, Balance Sheet',
            'Receivables & Payables Tracking',
            'Data Setup & Cleanup',
            'Month-End & Year-End Closing Support'
          ],
          details: {
            desc: "Accurate, timely books are the foundation of every healthy business. We manage your entire accounting lifecycle, from day-to-day entries to year-end closing, so you always have a clear financial picture.",
            whyTitle: "Why It Matters",
            whyDesc: "Without accurate books, you're flying blind. Delayed or incorrect accounts mean missed tax deductions, incorrect GST filings, and no visibility into cash flow. Byalance keeps your records clean on a monthly cadence so nothing falls through the cracks.\n\nWe work with Tally, Zoho Books, QuickBooks, and Excel, adapting to whatever your team already uses. No disruption to your workflow.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Retail & trading businesses",
              "Startups and early-stage companies",
              "Service providers and consultants",
              "MSMEs and small manufacturers",
              "E-commerce sellers"
            ]
          }
        },
        { 
          title: 'ITR Services', 
          text: 'Expert ITR filing services for individuals and businesses.',
          features: [
            'Applicability Check (Mandatory/Voluntary)',
            'PAN-Aadhaar Linking Verification',
            'Computation of Total Income & Tax',
            'Form 26AS, AIS & TIS Review',
            'Filing Correct ITR Form (ITR-1 to ITR-7)',
            'Notice & Scrutiny Support'
          ],
          details: {
            desc: "Filing your income tax return on time and accurately is not just a legal requirement; it unlocks loans, visas, and government tenders. Byalance handles everything from document collection to notice responses, ensuring zero-stress compliance.",
            whyTitle: "Why Accurate ITR Filing Matters",
            whyDesc: "An incorrect ITR form or missed schedule can trigger a defective return notice under Section 139(9), leading to penalties and even prosecution in extreme cases. Our team matches your income across Form 26AS, AIS, and bank statements before filing so your return is bulletproof.\n\nWe also advise on legal deductions under Sections 80C, 80D, 80G, HRA, and LTA to minimise your tax outgo every year.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Salaried individuals (Form 16 holders)",
              "Self-employed professionals (doctors, lawyers, consultants)",
              "Business owners and proprietors",
              "Freelancers with domestic or foreign income",
              "HUFs and partnership firms",
              "Companies and LLPs"
            ]
          }
        },
        { 
          title: 'GST Services', 
          text: 'Complete GST compliance and filing services to keep your business tax-compliant.',
          features: [
            'GST Registration',
            'GSTR-1, 3B, 9 Filing',
            'GST Input Credit Matching (2B vs Books)',
            'E-Invoice & E-Way Bill Compliance',
            'Late Fee and Penalty Resolution'
          ],
          details: {
            desc: "Stay fully compliant with Goods & Services Tax regulations. From registration to monthly/annual filings and reconciliation, we handle every aspect of your GST lifecycle so you never miss a deadline or lose input credit.",
            whyTitle: "Why Timely GST Filing Matters",
            whyDesc: "Late or incorrect GST filings attract penalties of up to ₹200/day per return and can block your clients from claiming input tax credit, damaging business relationships. Byalance files your returns accurately before every deadline and reconciles your GSTR-2B against purchase records monthly.\n\nWe also track GSTN portal notices and advisory communications so nothing slips through.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Businesses with annual turnover above ₹40 lakh",
              "E-commerce sellers & marketplace vendors",
              "Exporters & importers",
              "Service providers crossing the GST threshold",
              "Businesses switching from Composition to Regular scheme"
            ]
          }
        },
        { 
          title: 'TDS Services', 
          text: 'Comprehensive TDS management and filing services for your business.',
          features: [
            'TAN Application',
            'Filing of Form 24Q, 26Q',
            'Advance Tax & Challan Management',
            'Form 16/16A Generation',
            'TDS Default & Demand Resolution'
          ],
          details: {
            desc: "Seamless Tax Deducted at Source management. We handle TDS computation, compliance, and filing, ensuring your business stays on the right side of the law.",
            whyTitle: "The Cost of Non-Compliance",
            whyDesc: "TDS defaults can lead to expensive interest charges (up to 1.5% per month) and disallowance of expenses by the Income Tax Department. Our systematic TDS management ensures timely challan payments and quarterly return filings without errors.\n\nWe provide automated form 16/16A generation and resolve any prior TDS defaults.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Businesses making regular payments to vendors",
              "Companies with payroll",
              "Rent-paying commercial tenants",
              "Professionals making sub-contractor payments"
            ]
          }
        },
        { 
          title: 'Payroll Services', 
          text: 'Complete payroll management with accurate calculations and statutory compliance.',
          features: [
            'Employee Master Data Management',
            'Salary Structuring & Monthly Calculations',
            'Accurate Payslips & Payroll Register',
            'TDS on Salary & Form 16/16A',
            'PF/ESI/PT/EDLI Registration & Return Filing',
            'Full & Final Settlement'
          ],
          details: {
            desc: "Timely and accurate payroll management. From salary computation to statutory compliances like PF, ESI, and Professional Tax, we handle it all with precision.",
            whyTitle: "Why Outsource Payroll?",
            whyDesc: "Payroll errors lead to employee dissatisfaction and legal liabilities for the company. Byalance provides error-free payslips and handles all complex compliance filings (PF, ESI, LWF).\n\nWe ensure that your salary structures are optimized for tax for your employees while remaining compliant with current labor laws.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Startups with growing teams",
              "MSMEs with 10+ employees",
              "Companies requiring outsourced HR compliance",
              "Consultants with multiple staff members"
            ]
          }
        },
        { 
          title: 'Employer of Record (EOR) India', 
          text: 'Hire remote employees in India legally without setting up a local entity. We handle payroll, PF, ESI, TDS, and employment contracts.',
          features: [
            '100% legal compliant contracts under Byalance corporate codes',
            'Flat $89/employee/month transparent fee (billed in USD)',
            'Complete monthly payroll calculations & bank transfer in INR',
            'Statutory PF, ESI, and Professional Tax monthly filings',
            'Shield your foreign business from co-employment and permanent tax risk',
            'Dedicated WhatsApp-based support desk for clients and employees'
          ],
          details: {
            desc: "Expand your global footprint by hiring remote developers, designers, or support teams in India. We assume the legal role of employer, managing everything in perfect compliance with local labor codes.",
            whyTitle: "Why Outsource Indian Hiring?",
            whyDesc: "Setting up an Indian subsidiary takes months, thousands of dollars, and creates permanent regulatory overhead. Byalance lets you start hiring in 3 days. We take care of PF/ESI registration, monthly challans, tax deductions (TDS), and employee settlements directly through our entity.\n\nEverything is fully structured and legally isolated so you can hire without friction.",
            whoTitle: "Who Is This For?",
            whoItems: [
              "Foreign startups hiring software developers in India",
              "Remote-first global companies hiring local staff",
              "SMBs wanting to hire 1–10 Indian employees legally",
              "Global agencies outsourcing development or support"
            ]
          }
        }
      ],
      ctaTitle: 'Custom Procurement & Compliance Workflows',
      ctaText: 'Need a tailored global sourcing, customs import, or supporting accounting and compliance workflow for your specific business requirements? Reach out to us directly for bespoke business solutions.',
      ctaButton: 'Contact Us Directly',
      keyDeliverables: 'Key Deliverables & Scope',
      deliverablesScope: 'Deliverables & Scope',
      serviceDetails: 'Service Details',
      fullDetails: 'Full Details',
    },
    features: {
      title: 'Why Choose BYALANCE?',
      description: 'End-to-end global procurement, import clearance, and GST-compliant delivery tailored for startups, labs, and growing businesses across India.',
      items: [
        { title: 'Transparent Pricing', text: 'Clear, upfront INR landed cost quotes with no hidden customs duties or forex markups.' },
        { title: 'Local Language Support', text: 'Communicate in your preferred language. We understand local business needs.' },
        { title: 'End-to-End Compliance', text: 'Complete import and statutory compliance from supplier sourcing and Bill of Entry to GST tax invoices.' },
        { title: 'Startup & MSME Friendly', text: 'Flexible sourcing from single R&D prototypes to recurring commercial shipments. Scale with confidence.' }
      ]
    },
    pricing: {
      title: 'Transparent Pricing',
      description: 'Choose the plan that fits your business needs. Simple, clear, and effective.',
      starter: 'Starter Plan',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/month',
      starterFeatures: ['GSTR-1 & GSTR-3B Filing', 'Bookkeeping', 'Sales & Purchase Entries', 'Monthly GST Summary & Liability Report'],
      recommended: 'Recommended',
      growth: 'Growth Plan',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['GST Returns & Compliance', 'TDS Returns & Filing', 'Full Accounting & Bookkeeping', 'Bank Reconciliation', 'Financial Reports (P&L, Balance Sheet)'],
      pro: 'Pro Plan',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['GST & TDS Complete Management', 'Payroll Processing', 'Complete Accounting Services', 'Advanced Financial Reports', 'Priority Support'],
      notIdeal: 'Not an Ideal Pricing?',
      notIdealDesc: "Need a custom solution? Let's discuss your specific requirements.",
      plans: [
        { name: 'Starter Plan', price: '₹1,999 – ₹6,999', period: '/month', features: ['GST Returns', 'Basic Bookkeeping', 'Sales & Purchase Entries', 'Monthly Financial Reports'] },
        { name: 'Growth Plan', price: '₹7,499 – ₹14,999', period: '/month', features: ['GST Returns & Compliance', 'TDS Returns & Filing', 'Full Accounting & Bookkeeping', 'Bank Reconciliation', 'Financial Reports (P&L, Balance Sheet)'] },
        { name: 'Pro Plan', price: '₹15,499 – ₹20,000+', period: '/month', features: ['GST & TDS Complete Management', 'Payroll Processing', 'Complete Accounting Services', 'Advanced Financial Reports', 'Priority Support'] }
      ],
      button: 'Choose Plan',
      customButton: 'Contact Us',
    },
    cta: {
      choosePlan: 'Choose',
      chooseStarter: 'Choose Starter',
      chooseGrowth: 'Choose Growth',
      choosePro: 'Choose Pro',
      contactCustom: 'Contact for Custom Pricing',
    },
    contact: {
      badge: 'Expert Consultation',
      title: 'Ready to streamline your global procurement & compliance?',
      description: 'Speak with our procurement and compliance specialists today. Send a BOM or enquiry for clear landed costs and seamless execution.',
      phone: 'Call Us',
      email: 'Email Us',
      location: 'Visit Us',
      locationAddress: '4th Phase, JP Nagar, Bengaluru, KA 560078',
      formTitle: 'Direct Inquiries',
      name: 'Full Name',
      emailLabel: 'Email Address',
      message: 'Your Message',
      send: 'Send Message',
      dpdpConsentBefore: 'I consent under the DPDP Act, 2023 for Byalance to process my data for this enquiry per the ',
      dpdpPrivacyLink: 'Privacy Policy',
      dpdpConsentAfter: '.',
      sending: 'Sending...',
      successMessage: 'Form submitted successfully! We will get back to you soon.',
      errorTitle: 'Submission Failed',
      errorHint: 'Please try again after some time.',
      errorServerStatus: 'Server returned an error status.',
      errorServerNoDesc: 'Server returned an error without a detailed description.',
      errorNetwork: 'Network, offline, or browser connectivity issue.',
    },
    footer: {
      about: 'End-to-end Global Procurement & Import Compliance backed by accounting, tax, payroll, and EOR compliance.',
      resources: 'Resources',
      expertise: 'Key Expertise',
      headquarters: 'Headquarters',
      addressLine1: '4th Phase, JP Nagar',
      addressLine2: 'Bengaluru, Karnataka 560078',
      privacy: 'Privacy Policy',
      data: 'Data Handling Policy',
      refund: 'Refund & Cancellation Policy',
      rights: '© 2027 Byalance. All rights reserved.',
    },
    faqs: {
      title: 'Frequently Asked Questions: Byalance Compliances',
      items: homeFAQs
    },
    common: {
      learnMore: 'Learn More',
      businessHours: 'Business Hours',
      businessHoursValue: 'Mon - Sat, 9:00 AM - 5:30 PM',
      instantResponse: 'Instant Response',
      whatsappDesk: 'Our WhatsApp desk is manned by procurement and compliance specialists for rapid landed quotes and guidance.',
      messageNow: 'Message Now',
      enterName: 'Enter your name',
      mobileNumber: 'Mobile Number',
      enterMobile: 'Enter your mobile number',
      emailId: 'Email ID',
      enterEmail: 'Enter your Email ID',
      businessType: 'Business Type',
      selectBusinessType: 'Select your business type',
      businessTypes: [
        'Individual / Proprietorship',
        'Partnership / LLP',
        'Private Limited Company',
        'Startup (Registered)',
        'Retailer / E-commerce',
        'Service Provider',
        'Other'
      ],
      accountingNeeds: 'Share your product link, BOM, or compliance needs...',
      gstinPending: 'GSTIN: PENDING',
      whatsIncluded: "What's Included",
      getStartedToday: 'Get Started Today',
      chatWhatsapp: 'Chat on WhatsApp',
      sendEnquiry: 'Send an Enquiry',
      relatedServices: 'Related Services',
      backToServices: 'Back to Services',
      loadingResources: 'Loading secure resources...',
    },
    servicePage: {
      badge: 'Service Excellence',
      framework: 'Compliance Framework',
      description: 'We provide specialized {{title}} solutions tailored for modern businesses. Our methodology combines rigorous compliance standards with technology-driven efficiency.',
      features: [
        { t: 'Expert Audit', d: 'Peer-reviewed filings by senior specialists.' },
        { t: 'Deadline Seal', d: 'Guaranteed compliance with statutory timelines.' },
        { t: 'Digital Vault', d: 'Secure, encrypted storage of all financial records.' },
        { t: 'Strategic Counsel', d: 'Direct access to senior tax consultants.' },
      ],
      ctaTitle: 'Initiate Onboarding',
      ctaText: 'Join 200+ businesses that trust Byalance for their operational integrity. Speak with an onboarding specialist to customize your service levels.',
      ctaButton: 'Connect via WhatsApp',
    },
    serviceDetail: {
      accounting: {
        title: "Accounting & Bookkeeping",
        desc: "Accurate, timely books are the foundation of every healthy business. We manage your entire accounting lifecycle, from day-to-day entries to year-end closing, so you always have a clear financial picture.",
        ctaDesc: "Book a free consultation. We'll review your current setup and recommend the right plan.",
        features: [
          "Sales, Purchase & Expense Entries",
          "Bank Reconciliation (Monthly)",
          "Cash Book & Petty Cash Maintenance",
          "Journal Entries & Depreciation Schedules",
          "Ledger & Vendor Reconciliation",
          "Trial Balance, P&L & Balance Sheet",
          "Receivables & Payables Tracking",
          "Data Setup, Cleanup & Migration",
          "Month-End & Year-End Closing Support",
        ],
        whyTitle: "Why It Matters",
        whyDesc: "Without accurate books, you're flying blind. Delayed or incorrect accounts mean missed tax deductions, incorrect GST filings, and no visibility into cash flow. Byalance keeps your records clean on a monthly cadence so nothing falls through the cracks.\n\nWe work with Tally, Zoho Books, QuickBooks, and Excel, adapting to whatever your team already uses. No disruption to your workflow.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Retail & trading businesses",
          "Startups and early-stage companies",
          "Service providers and consultants",
          "MSMEs and small manufacturers",
          "E-commerce sellers",
        ]
      },
      gst: {
        title: "GST Services",
        desc: "Stay fully compliant with Goods & Services Tax regulations. From registration to monthly/annual filings and reconciliation, we handle every aspect of your GST lifecycle so you never miss a deadline or lose input credit.",
        ctaDesc: "Book a free consultation. We'll audit your current GST status and set up a clean compliance calendar.",
        features: [
          "GST Registration (Regular & Composition)",
          "GSTR-1 Filing (Monthly / Quarterly)",
          "GSTR-3B Filing (Monthly)",
          "GSTR-9 Annual Return Filing",
          "GST Input Credit Matching (2B vs Books)",
          "E-Invoice & E-Way Bill Compliance",
          "GST Amendments & Reconciliation",
          "Late Fee & Penalty Resolution",
        ],
        whyTitle: "Why Timely GST Filing Matters",
        whyDesc: "Late or incorrect GST filings attract penalties of up to ₹200/day per return and can block your clients from claiming input tax credit, damaging business relationships. Byalance files your returns accurately before every deadline and reconciles your GSTR-2B against purchase records monthly.\n\nWe also track GSTN portal notices and advisory communications so nothing slips through.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Businesses with annual turnover above ₹40 lakh",
          "E-commerce sellers & marketplace vendors",
          "Exporters & importers",
          "Service providers crossing the GST threshold",
          "Businesses switching from Composition to Regular scheme",
        ]
      },
      itr: {
        title: "ITR Services",
        desc: "Filing your income tax return on time and accurately is not just a legal requirement; it unlocks loans, visas, and government tenders. Byalance handles everything from document collection to notice responses, ensuring zero-stress compliance.",
        ctaDesc: "Share your Form 16 or income details. We'll handle the rest and file before the deadline.",
        features: [
          "Applicability Check (Mandatory vs Voluntary Filing)",
          "PAN–Aadhaar Linking Verification",
          "Computation of Total Income & Tax Liability",
          "Form 26AS, AIS & TIS Review",
          "Income & Deduction Documentation (Form 16, Bank Statements)",
          "Filing of Correct ITR Form (ITR-1 to ITR-7)",
          "Revised Return Filing",
          "Notice & Scrutiny Support (143(1), 139(9), 143(2) Responses)",
          "Tax Planning & Advance Tax Advisory",
        ],
        whyTitle: "Why Accurate ITR Filing Matters",
        whyDesc: "An incorrect ITR form or missed schedule can trigger a defective return notice under Section 139(9), leading to penalties and even prosecution in extreme cases. Our team matches your income across Form 26AS, AIS, and bank statements before filing so your return is bulletproof.\n\nWe also advise on legal deductions under Sections 80C, 80D, 80G, HRA, and LTA to minimise your tax outgo every year.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Salaried individuals (Form 16 holders)",
          "Self-employed professionals (doctors, lawyers, consultants)",
          "Business owners and proprietors",
          "Freelancers with domestic or foreign income",
          "HUFs and partnership firms",
          "Companies and LLPs",
        ]
      },
      tds: {
        title: "TDS Services",
        desc: "Seamless Tax Deducted at Source management. We handle TDS computation, compliance, and filing, ensuring your business stays on the right side of the law.",
        ctaDesc: "Book a free consultation. We'll review your current TDS obligations and set up a system to avoid defaults.",
        features: [
          "TAN Application",
          "Filing of Form 24Q, 26Q",
          "Advance Tax & Challan Management",
          "Form 16/16A Generation",
          "TDS Default & Demand Resolution",
        ],
        whyTitle: "The Cost of Non-Compliance",
        whyDesc: "TDS defaults can lead to expensive interest charges (up to 1.5% per month) and disallowance of expenses by the Income Tax Department. Our systematic TDS management ensures timely challan payments and quarterly return filings without errors.\n\nWe provide automated form 16/16A generation and resolve any prior TDS defaults.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Businesses making regular payments to vendors",
          "Companies with payroll",
          "Rent-paying commercial tenants",
          "Professionals making sub-contractor payments",
        ]
      },
      payroll: {
        title: "Payroll Processing",
        desc: "Timely and accurate payroll management. From salary computation to statutory compliances like PF, ESI, and Professional Tax, we handle it all with precision.",
        ctaDesc: "Share your employee headcount and CTC details. We'll set up your payroll structure and take over from month one.",
        features: [
          "Employee Master Data Management",
          "Salary Structuring & Monthly Calculations",
          "Accurate Payslips & Payroll Register",
          "TDS on Salary & Form 16/16A",
          "PF/ESI/PT/EDLI Registration & Return Filing",
          "Full & Final Settlement",
        ],
        whyTitle: "Why Outsource Payroll?",
        whyDesc: "Payroll errors lead to employee dissatisfaction and legal liabilities for the company. Byalance provides error-free payslips and handles all complex compliance filings (PF, ESI, LWF).\n\nWe ensure that your salary structures are optimized for tax for your employees while remaining compliant with current labor laws.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Startups with growing teams",
          "MSMEs with 10+ employees",
          "Companies requiring outsourced HR compliance",
          "Consultants with multiple staff members",
        ]
      },
      eor: {
        title: "Employer of Record (EOR) India",
        desc: "Hire remote employees in India legally without setting up a local entity. We handle payroll, PF, ESI, TDS, and employment contracts with zero permanent establishment risk.",
        ctaDesc: "Share your hiring requirements. We will set up your compliant Indian team in just 3-5 business days.",
        features: [
          "100% legal compliant contracts under Byalance corporate codes",
          "Flat $89/employee/month transparent fee (billed in USD)",
          "Complete monthly payroll calculations & bank transfer in INR",
          "Statutory PF, ESI, and Professional Tax monthly filings",
          "Shield your foreign business from co-employment and permanent tax risk",
          "Dedicated WhatsApp-based support desk for clients and employees"
        ],
        whyTitle: "Why Outsource Indian Hiring?",
        whyDesc: "Setting up an Indian subsidiary takes months, thousands of dollars, and creates permanent regulatory overhead. Byalance lets you start hiring in 3 days. We take care of PF/ESI registration, monthly challans, tax deductions (TDS), and employee settlements directly through our entity.\n\nEverything is fully structured and legally isolated so you can hire without friction.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Foreign startups hiring software developers in India",
          "Remote-first global companies hiring local staff",
          "SMBs wanting to hire 1–10 Indian employees legally",
          "Global agencies outsourcing development or support"
        ]
      },
      procurement: {
        title: "Procurement & Import Compliance",
        desc: "Byalance procures and imports products from outside India using our own business entity, handles customs clearance, and delivers to Indian startups, R&D labs, manufacturers, and SMEs for a transparent service fee.",
        ctaDesc: "Share your product link, BOM, or part number on WhatsApp. We'll send you a complete landed cost quote in INR.",
        features: [
          "Global Supplier Sourcing & RFQ Management",
          "International Supplier Forex Payments",
          "Import Documentation & HSN Classification",
          "Landed Cost Estimation & Customs Compliance",
          "DHL / FedEx / UPS Express Coordination",
          "Import Duty Handling & Bill of Entry Management",
          "GST Documentation & GST Tax Invoice",
          "Doorstep Domestic Delivery Anywhere in India"
        ],
        whyTitle: "Why Outsource Global Procurement?",
        whyDesc: "Importing electronics, components, or specialized equipment into India involves complex customs declarations, HSN classification, forex payments, Bill of Entry filings, and logistics friction with carriers like DHL or FedEx. Byalance operates as your dedicated import and procurement operations team, ensuring seamless clearance and delivering directly to your door with a compliant GST Tax Invoice for Input Tax Credit.",
        whoTitle: "Who Is This For?",
        whoItems: [
          "Startups & Hardware Innovators",
          "R&D Labs & Product Development Centers",
          "Robotics & Mechatronics Companies",
          "Electronics Manufacturers & Assemblers",
          "Industrial Automation Companies",
          "Universities & Engineering Teams",
          "MSMEs & Small Manufacturers"
        ]
      }
    }
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएं',
      pricing: 'मूल्य निर्धारण',
      contact: 'संपर्क',
      procureOverview: 'अवलोकन',
      procureWhatWeImport: 'हम क्या आयात करते हैं',
      procureLandedCost: 'लैंडेड लागत',
      procureLandedCostFull: 'लैंडेड लागत विवरण',
      procureHowItWorks: 'यह कैसे काम करता है',
      procureFaqs: 'सामान्य प्रश्न',
      procureMainWebsite: 'मुख्य वेबसाइट',
      selectLanguage: 'भाषा चुनें',
      whatsappButton: 'व्हाट्सएप',
      brandHome: 'Byalance होम',
      toggleMenu: 'मेनू टॉगल करें',
    },
    hero: {
      subtitle: 'अनुपालन को सरल बनाना, विकास को सशक्त बनाना।',
      description: 'अकाउंटिंग, टैक्स, पेरोल और EOR अनुपालन के साथ एंड-टू-एंड ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन।',
      bookConsultation: 'नि:शुल्क परामर्श बुक करें',
      whatsappNow: 'व्हाट्सएप करें',
    },
    sections: {
      pricing: 'साधारण, पारदर्शी मूल्य निर्धारण',
      pricingSubtitle: 'अपने व्यवसाय की जरूरतों के अनुसार योजना चुनें। सरल, स्पष्ट और प्रभावी।',
    },
    about: {
      badge: 'परिचालन उत्कृष्टता',
      title: 'Byalance मानक',
      p1: 'Byalance एक आधुनिक ग्लोबल प्रोक्योरमेंट, आयात अनुपालन और व्यवसाय संचालन भागीदार है, जो भारत में मेट्रो केंद्रों और उभरते व्यावसायिक क्षेत्रों में नवाचार की नई लहर को आगे बढ़ाने वाले हार्डवेयर स्टार्टअप्स, R&D लैब्स, निर्माताओं और बढ़ते व्यवसायों के लिए निर्मित है।',
      p2: 'हम जटिल सीमा शुल्क और विनियामक नियमों तथा त्वरित परिचालन निष्पादन के बीच के अंतर को पाटते हैं। वैश्विक हार्डवेयर खरीद और आयात अनुपालन से लेकर सहायक बहीखाता पद्धति, जीएसटी, टीडीएस, पेरोल और एम्प्लॉयर ऑफ रिकॉर्ड (EOR India) तक, Byalance बिना पुराने तामझाम के संपूर्ण परिचालन सटीकता प्रदान करता है।',
      missionBadge: 'हमारा मिशन',
      missionTitle: 'विकास और अनुपालन को जोड़ना',
      missionText: '"भारत और विश्व स्तर पर हर दूरदर्शी व्यवसाय के लिए अनुपालन को सरल बनाना और विकास को सशक्त बनाना।"',
      stats: {
        trusted: 'विश्वसनीय भागीदार',
        trustedText: 'पारदर्शिता और पूर्ण वैधानिक अनुपालन के आधार पर दीर्घकालिक परिचालन साझेदारी का निर्माण करना।',
        growth: 'विकास केंद्रित',
        growthText: 'पहले हार्डवेयर प्रोटोटाइप की सोर्सिंग से लेकर बहु-राज्य व्यावसायिक संचालन तक, विकास के हर चरण में व्यवसायों का समर्थन करना।',
        timely: 'समय पर निष्पादन',
        timelyText: 'शून्य परिचालन बाधाओं के साथ सख्त सीमा शुल्क निकासी और वैधानिक विनियामक समय सीमा को पूरा करना।',
      }
    },
    services: {
      title: 'हमारा कार्यकारी संचालन एवं सेवाएं',
      description: 'मुख्य रूप से ग्लोबल प्रोक्योरमेंट और आयात अनुपालन, जीएसटी, अकाउंटिंग, टैक्स, पेरोल और EOR अनुपालन सेवाओं के साथ',
      items: [
        { 
          title: 'खरीद एवं आयात अनुपालन', 
          text: 'आपकी आउटसोर्स की गई वैश्विक खरीद और आयात टीम। हम भारतीय स्टार्ट-अप, आरएंडडी प्रयोगशालाओं, निर्माताओं और एमएसएमई को एंड-टू-एंड आयात अनुपालन और जीएसटी टैक्स चालान के साथ दुनिया भर में उत्पाद खरीदने में मदद करते हैं।',
          features: [
            'वैश्विक आपूर्तिकर्ता सोर्सिंग और आरएफक्यू प्रबंधन',
            'अंतर्राष्ट्रीय आपूर्तिकर्ता विदेशी मुद्रा (Forex) भुगतान',
            'आयात दस्तावेज़ीकरण और HSN वर्गीकरण',
            'सीमा शुल्क (Customs) अनुपालन एवं ड्यूटी प्रबंधन',
            'DHL / FedEx / UPS एक्सप्रेस समन्वय',
            'जीएसटी टैक्स चालान के साथ घरेलू डोरस्टेप डिलीवरी'
          ],
          details: {
            desc: "Byalance अपनी स्वयं की व्यावसायिक संस्था के माध्यम से भारत के बाहर से उत्पाद खरीदकर आयात करता है, कस्टम्स निकासी संभालता है, और एक पारदर्शी शुल्क लेकर भारतीय स्टार्टअप्स, आरएंडडी प्रयोगशालाओं, निर्माताओं और एमएसएमई को डिलीवर करता है। ग्राहकों को सप्लायर, कूरियर, कस्टम्स या आयात कागजी कार्रवाई से नहीं जूझना पड़ता। वे बस हमें प्रोडक्ट लिंक भेजते हैं, और हम सब कुछ संभालते हैं।",
            whyTitle: "वैश्विक खरीद आउटसोर्स क्यों करें?",
            whyDesc: "भारत में इलेक्ट्रॉनिक्स, घटक या विशेष उपकरणों का आयात करने में जटिल सीमा शुल्क घोषणाएं, HSN वर्गीकरण, फॉरेक्स भुगतान, बिल ऑफ एंट्री फाइलिंग और DHL या FedEx जैसे कैरियर के साथ लॉजिस्टिक्स बाधाएं शामिल हैं। बायलेंस आपकी समर्पित आयात और खरीद संचालन टीम के रूप में काम करता है, सुचारू निकासी सुनिश्चित करता है और इनपुट टैक्स क्रेडिट के लिए अनुपालित जीएसटी टैक्स चालान के साथ सीधे आपके दरवाजे तक डिलीवरी करता है।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "स्टार्टअप और हार्डवेयर इनोवेटर्स",
              "आरएंडडी लैब्स और उत्पाद विकास केंद्र",
              "रोबोटिक्स और मेकाट्रॉनिक्स कंपनियां",
              "इलेक्ट्रॉनिक्स निर्माता और असेंबलर",
              "औद्योगिक स्वचालन और इंजीनियरिंग कंपनियां",
              "विश्वविद्यालय और शैक्षणिक अनुसंधान प्रयोगशालाएं",
              "प्रोटोटाइप या पुर्जे आयात करने वाले एमएसएमई"
            ]
          }
        },
        { 
          title: 'अकाउंटिंग और बुककीपिंग', 
          text: 'आपके खातों को सटीक और अद्यतित रखने के लिए व्यापक लेखांकन सेवाएं।',
          features: [
            'बिक्री, खरीद, व्यय प्रविष्टियां',
            'बैंक समाधान (Bank Reconciliation)',
            'कैश बुक रखरखाव',
            'जर्नल प्रविष्टियां और मूल्यह्रास',
            'लेज़र/विक्रेता समाधान',
            'ट्रायल बैलेंस, पी एंड एल, बैलेंस शीट',
            'प्राप्य और देय ट्रैकिंग',
            'डेटा सेटअप और सफाई',
            'महीने के अंत और वर्ष के अंत में समापन सहायता'
          ],
          details: {
            desc: "सटीक और समय पर लेखांकन हर स्वस्थ व्यवसाय की नींव है। हम आपके पूरे लेखा चक्र का प्रबंधन करते हैं - दैनिक प्रविष्टियों से लेकर साल के अंत में समापन तक - ताकि आपके पास हमेशा एक स्पष्ट वित्तीय तस्वीर हो।",
            whyTitle: "यह क्यों महत्वपूर्ण है",
            whyDesc: "सटीक बहीखाते के बिना, आप अंधेरे में काम कर रहे हैं। विलंबित या गलत खातों का मतलब है कर कटौती का नुकसान, गलत जीएसटी फाइलिंग और नकदी प्रवाह की कोई दृश्यता नहीं। बायलेंस मासिक अंतराल पर आपके रिकॉर्ड को साफ रखता है ताकि कुछ भी छूट न जाए।\n\nहम Tally, Zoho Books, QuickBooks और Excel के साथ काम करते हैं, और आपकी टीम पहले से जो उपयोग करती है उसी के अनुरूप ढल जाते हैं। आपके वर्कफ़्लो में कोई व्यवधान नहीं।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "रिटेल और ट्रेडिंग व्यवसाय",
              "स्टार्टअप और शुरुआती चरण की कंपनियां",
              "सेवा प्रदाता और सलाहकार",
              "MSME और छोटे निर्माता",
              "ई-कॉमर्स विक्रेता"
            ]
          }
        },
        { 
          title: 'आईटीआर सेवाएं', 
          text: 'व्यक्तियों और व्यवसायों के लिए विशेषज्ञ आईटीआर फाइलिंग सेवाएं।',
          features: [
            'प्रयोज्यता जांच (अनिवार्य/स्वैच्छिक)',
            'पैन-आधार लिंकिंग सत्यापन',
            'कुल आय और कर की गणना',
            'फॉर्म 26AS, AIS और TIS समीक्षा',
            'सही आईटीआर फॉर्म भरना (ITR-1 से ITR-7)',
            'नोटिस और स्क्रूटनी समर्थन'
          ],
          details: {
            desc: "अपना आयकर रिटर्न समय पर और सटीक रूप से भरना केवल एक कानूनी आवश्यकता नहीं है; यह ऋण, वीजा और सरकारी निविदाओं को अनलॉक करता है। बायलेंस दस्तावेज़ संग्रह से लेकर नोटिस प्रतिक्रियाओं तक सब कुछ संभालता है।",
            whyTitle: "सटीक आईटीआर फाइलिंग क्यों महत्वपूर्ण है",
            whyDesc: "एक गलत आईटीआर फॉर्म या अधूरा शेड्यूल धारा 139(9) के तहत दोषपूर्ण रिटर्न नोटिस को ट्रिगर कर सकता है, जिससे जुर्माना और गंभीर मामलों में अभियोजन तक हो सकता है। हमारी टीम फाइलिंग से पहले फॉर्म 26AS, AIS और बैंक स्टेटमेंट में आपकी आय का मिलान करती है ताकि आपका रिटर्न पूरी तरह सुरक्षित रहे।\n\nहम हर साल आपके टैक्स आउटगो को कम करने के लिए धारा 80C, 80D, 80G, HRA और LTA के तहत कानूनी कटौतियों पर भी सलाह देते हैं।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "वेतनभोगी व्यक्ति (फॉर्म 16 धारक)",
              "स्व-नियोजित पेशेवर (डॉक्टर, वकील, सलाहकार)",
              "व्यवसाय के मालिक और प्रोपराइटर",
              "घरेलू या विदेशी आय वाले फ्रीलांसर",
              "HUF और पार्टनरशिप फर्म",
              "कंपनियां और LLP"
            ]
          }
        },
        { 
          title: 'जीएसटी सेवाएं', 
          text: 'आपके व्यवसाय को टैक्स-अनुपालन रखने के लिए पूर्ण जीएसटी अनुपालन और फाइलिंग सेवाएं।',
          features: [
            'जीएसटी पंजीकरण',
            'GSTR-1, 3B, 9 फाइलिंग',
            'जीएसटी इनपुट क्रेडिट मिलान (2B बनाम बुक्स)',
            'ई-चालान और ई-वे बिल अनुपालन',
            'विलंब शुल्क और जुर्माना समाधान'
          ],
          details: {
            desc: "गुड्स एंड सर्विसेज टैक्स नियमों का पूरी तरह पालन करें। पंजीकरण से लेकर मासिक/वार्षिक फाइलिंग और समाधान तक, हम आपके जीएसटी जीवनचक्र के हर पहलू को संभालते हैं ताकि आप कभी भी समय सीमा न चूकें या इनपुट क्रेडिट न खोएं।",
            whyTitle: "समय पर जीएसटी फाइलिंग क्यों महत्वपूर्ण है",
            whyDesc: "देरी से या गलत जीएसटी फाइलिंग पर प्रति रिटर्न ₹200/दिन तक का जुर्माना लगता है और यह आपके ग्राहकों को इनपुट टैक्स क्रेडिट का दावा करने से रोक सकता है, जिससे व्यावसायिक संबंध खराब हो सकते हैं। बायलेंस हर समय सीमा से पहले आपके रिटर्न को सटीक रूप से फाइल करता है और मासिक रूप से आपके खरीद रिकॉर्ड के विरुद्ध GSTR-2B का मिलान करता है।\n\nहम जीएसटीएन पोर्टल नोटिस और सलाहकारी संचार को भी ट्रैक करते हैं ताकि कुछ भी छूट न जाए।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "₹40 लाख से अधिक वार्षिक टर्नओवर वाले व्यवसाय",
              "ई-कॉमर्स विक्रेता और मार्केटप्लेस विक्रेता",
              "निर्यात और आयात करने वाले",
              "जीएसटी सीमा पार करने वाले सेवा प्रदाता",
              "कंपोजिशन से नियमित योजना में स्विच करने वाले व्यवसाय"
            ]
          }
        },
        { 
          title: 'टीडीएस सेवाएं', 
          text: 'आपके व्यवसाय के लिए व्यापक टीडीएस प्रबंधन और फाइलिंग सेवाएं।',
          features: [
            'टैन (TAN) आवेदन',
            'फॉर्म 24Q, 26Q की फाइलिंग',
            'अग्रिम कर और चालान प्रबंधन',
            'फॉर्म 16/16A जनरेशन',
            'टीडीएस डिफॉल्ट और डिमांड समाधान'
          ],
          details: {
            desc: "स्रोत पर कर कटौती (TDS) का निर्बाध प्रबंधन। हम टीडीएस गणना, अनुपालन और फाइलिंग संभालते हैं, यह सुनिश्चित करते हुए कि आपका व्यवसाय कानून के सही पक्ष में रहे।",
            whyTitle: "अनुपालन न करने की लागत",
            whyDesc: "टीडीएस चूक से महंगा ब्याज शुल्क (1.5% प्रति माह तक) लग सकता है और आयकर विभाग द्वारा खर्चों की अमान्यता हो सकती है। हमारा व्यवस्थित टीडीएस प्रबंधन बिना किसी गलती के समय पर चालान भुगतान और त्रैमासिक रिटर्न फाइलिंग सुनिश्चित करता है।\n\nहम स्वचालित फॉर्म 16/16A जनरेशन प्रदान करते हैं और किसी भी पिछले टीडीएस डिफॉल्ट का समाधान करते हैं।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "विक्रेताओं को नियमित भुगतान करने वाले व्यवसाय",
              "पेरोल वाली कंपनियां",
              "किराया भुगतान करने वाले व्यावसायिक किरायेदार",
              "सब-कॉन्ट्रैक्टर भुगतान करने वाले पेशेवर"
            ]
          }
        },
        { 
          title: 'पेरोल सेवाएं', 
          text: 'सटीक गणना और वैधानिक अनुपालन के साथ पूर्ण पेरोल प्रबंधन।',
          features: [
            'कर्मचारी मास्टर डेटा प्रबंधन',
            'पगार संरचना और मासिक गणना',
            'सटीक Payslips और पेरोल रजिस्टर',
            'सैलरी पर टीडीएस और फॉर्म 16/16A',
            'PF/ESI/PT/EDLI पंजीकरण और रिटर्न फाइलिंग',
            'पूर्ण और अंतिम निपटान'
          ],
          details: {
            desc: "समय पर और सटीक पेरोल प्रबंधन। वेतन गणना से लेकर पीएफ, ईएसआई और व्यावसायिक कर जैसे वैधानिक अनुपालन तक, हम सब कुछ सटीकता के साथ संभालते हैं।",
            whyTitle: "पेरोल आउटसोर्स क्यों करें?",
            whyDesc: "पेरोल त्रुटियों से कर्मचारियों में असंतोष और कंपनी के लिए कानूनी उत्तरदायित्व पैदा होते हैं। बायलेंस त्रुटि-मुक्त पे-स्लिप प्रदान करता है और सभी जटिल अनुपालन फाइलिंग (PF, ESI, LWF) को संभालता है।\n\nहम सुनिश्चित करते हैं कि आपकी वेतन संरचनाएं वर्तमान श्रम कानूनों का पालन करते हुए आपके कर्मचारियों के लिए कर-अनुकूल हों।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "बढ़ती टीमों वाले स्टार्टअप",
              "10+ कर्मचारियों वाले MSME",
              "आउटसोर्स एचआर अनुपालन की आवश्यकता वाली कंपनियां",
              "कई कर्मचारियों वाले सलाहकार"
            ]
          }
        },
        { 
          title: 'एम्प्लॉयर ऑफ रिकॉर्ड (EOR India)', 
          text: 'बिना भारतीय इकाई स्थापित किए भारत में रिमोट कर्मचारियों को कानूनी रूप से काम पर रखें। हम पेरोल, पीएफ, ईएसआई, टीडीएस और रोजगार अनुबंध संभालते हैं।',
          features: [
            'Byalance कॉर्पोरेट कोड के तहत 100% कानूनी रूप से अनुपालन अनुबंध',
            'सपाट $89/कर्मचारी/माह पारदर्शी शुल्क (USD में बिल किया गया)',
            'पूर्ण मासिक पेरोल गणना और INR में बैंक हस्तांतरण',
            'वैधानिक पीएफ, ईएसआई और व्यावसायिक कर मासिक फाइलिंग',
            'अपने विदेशी व्यवसाय को सह-रोजगार और कर जोखिमों से बचाएं',
            'ग्राहकों और कर्मचारियों के लिए समर्पित व्हाट्सएप-आधारित सहायता डेस्क'
          ],
          details: {
            desc: "भारत में रिमोट डेवलपर्स, डिज़ाइनरों या सपोर्ट टीमों को नियुक्त करके अपनी वैश्विक उपस्थिति बढ़ाएं। हम स्थानीय श्रम कानूनों के पूर्ण अनुपालन में नियोक्ता की कानूनी भूमिका निभाते हैं।",
            whyTitle: "भारतीय नियुक्ति को आउटसोर्स क्यों करें?",
            whyDesc: "एक भारतीय सहायक कंपनी स्थापित करने में महीनों लगते हैं, हजारों डॉलर खर्च होते हैं और स्थायी विनियामक बोझ बनता है। बायलेंस आपको 3 दिनों में नियुक्ति शुरू करने की अनुमति देता है। हम अपनी संस्था के माध्यम से सीधे पीएफ/ईएसआई पंजीकरण, मासिक चालान, कर कटौती (TDS) और कर्मचारी निपटान की देखभाल करते हैं।\n\nसब कुछ पूरी तरह से संरचित और कानूनी रूप से पृथक है ताकि आप बिना किसी बाधा के नियुक्ति कर सकें।",
            whoTitle: "यह किसके लिए है?",
            whoItems: [
              "भारत में सॉफ्टवेयर डेवलपर्स को काम पर रखने वाले विदेशी स्टार्टअप",
              "स्थानीय कर्मचारियों को काम पर रखने वाली रिमोट-फर्स्ट वैश्विक कंपनियां",
              "कानूनी रूप से 1–10 भारतीय कर्मचारियों को नियुक्त करने वाले छोटे व्यवसाय",
              "विकास या सहायता को आउटसोर्स करने वाली वैश्विक एजेंसियां"
            ]
          }
        }
      ],
      ctaTitle: 'कस्टम प्रोक्योरमेंट और अनुपालन वर्कफ़्लो',
      ctaText: 'क्या आपको अपनी विशिष्ट व्यावसायिक आवश्यकताओं के लिए तैयार कस्टम ग्लोबल सोर्सिंग, इम्पोर्ट क्लियरेंस या सहायक अकाउंटिंग और अनुपालन ढांचे की आवश्यकता है? विशेष व्यावसायिक समाधानों के लिए सीधे हमसे संपर्क करें।',
      ctaButton: 'सीधे हमसे संपर्क करें',
      keyDeliverables: 'मुख्य सेवाएं और कार्यक्षेत्र',
      deliverablesScope: 'सेवाएं और कार्यक्षेत्र',
      serviceDetails: 'सेवा विवरण',
      fullDetails: 'पूरा विवरण',
    },
    features: {
      title: 'BYALANCE क्यों चुनें?',
      description: 'पूरे भारत में स्टार्टअप्स, लैब्स और बढ़ते व्यवसायों के लिए तैयार एंड-टू-एंड ग्लोबल प्रोक्योरमेंट, कस्टम्स क्लियरेंस और जीएसटी-अनुपालित डिलीवरी सेवाएं।',
      items: [
        { title: 'पारदर्शी मूल्य निर्धारण', text: 'बिना किसी छिपे कस्टम शुल्क या फॉरेक्स मार्कअप के स्पष्ट और अग्रिम INR लैंडेड लागत कोटेशन।' },
        { title: 'स्थानीय भाषा समर्थन', text: 'अपनी पसंदीदा भाषा में संवाद करें। हम स्थानीय व्यावसायिक जरूरतों को समझते हैं।' },
        { title: 'शुरू से अंत तक अनुपालन', text: 'सप्लायर सोर्सिंग और बिल ऑफ एंट्री से लेकर जीएसटी टैक्स चालान तक पूर्ण आयात और वैधानिक अनुपालन प्रबंधन।' },
        { title: 'स्टार्टअप और MSME अनुकूल', text: 'सिंगल R&D प्रोटोटाइप से लेकर नियमित व्यावसायिक शिपमेंट तक लचीली सोर्सिंग। आत्मविश्वास के साथ बढ़ें।' }
      ]
    },
    pricing: {
      title: 'पारदर्शी मूल्य निर्धारण',
      description: 'वह योजना चुनें जो आपके व्यवसाय की आवश्यकताओं के अनुरूप हो। सरल, स्पष्ट और प्रभावी।',
      starter: 'स्टार्टर प्लान',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/महीना',
      starterFeatures: ['जीएसटी रिटर्न', 'बेसिक बुककीपिंग', 'बिक्री और खरीद प्रविष्टियां', 'मासिक वित्तीय रिपोर्ट'],
      recommended: 'अनुशंसित',
      growth: 'ग्रोथ प्लान',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['जीएसटी रिटर्न और अनुपालन', 'टीडीएस रिटर्न और फाइलिंग', 'पूर्ण अकॉउंटिंग और बुककीपिंग', 'बैंक समाधान', 'वित्तीय रिपोर्ट (P&L, बैलेंस शीट)'],
      pro: 'प्रो प्लान',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['जीएसटी और टीडीएस पूर्ण प्रबंधन', 'पेरोल प्रोसेसिंग', 'पूर्ण अकॉउंटिंग सेवाएं', 'उन्नत वित्तीय रिपोर्ट', 'प्राथमिकता सहायता'],
      notIdeal: 'आदर्श मूल्य निर्धारण नहीं?',
      notIdealDesc: "एक कस्टम समाधान की आवश्यकता है? आइए अपनी विशिष्ट आवश्यकताओं पर चर्चा करें।",
      plans: [
        { name: 'स्टार्टर प्लान', price: '₹1,999 – ₹6,999', period: '/महीना', features: ['जीएसटी रिटर्न', 'बेसिक बुककीपिंग', 'बिक्री और खरीद प्रविष्टियां', 'मासिक वित्तीय रिपोर्ट'] },
        { name: 'ग्रोथ प्लान', price: '₹7,499 – ₹14,999', period: '/महीना', features: ['जीएसटी रिटर्न और अनुपालन', 'टीडीएस रिटर्न और फाइलिंग', 'पूर्ण अकॉउंटिंग और बुककीपिंग', 'बैंक समाधान', 'वित्तीय रिपोर्ट (P&L, बैलेंस शीट)'] },
        { name: 'प्रो प्लान', price: '₹15,499 – ₹20,000+', period: '/महीना', features: ['जीएसटी और टीडीएस पूर्ण प्रबंधन', 'पेरोल प्रोसेसिंग', 'पूर्ण अकॉउंटिंग सेवाएं', 'उन्नत वित्तीय रिपोर्ट', 'प्राथमिकता सहायता'] }
      ],
      button: 'योजना चुनें',
      customButton: 'संपर्क करें',
    },
    cta: {
      choosePlan: 'चुनें',
      chooseStarter: 'स्टार्टर चुनें',
      chooseGrowth: 'ग्रोथ चुनें',
      choosePro: 'प्रो चुनें',
      contactCustom: 'कस्टम मूल्य निर्धारण के लिए संपर्क करें',
    },
    contact: {
      badge: 'विशेषज्ञ परामर्श',
      title: 'अपनी ग्लोबल प्रोक्योरमेंट और अनुपालन प्रक्रिया को सरल बनाने के लिए तैयार हैं?',
      description: 'आज ही हमारे प्रोक्योरमेंट और अनुपालन विशेषज्ञों से बात करें। स्पष्ट लैंडेड लागत और सुचारू निष्पादन के लिए अपना BOM या पूछताछ साझा करें।',
      phone: 'हमें कॉल करें',
      email: 'हमें ईमेल करें',
      location: 'हमसे मिलने आएं',
      locationAddress: 'चौथा फेज़, जेपी नगर, बेंगलुरु, कर्नाटक 560078',
      formTitle: 'सीधी पूछताछ',
      name: 'पूरा नाम',
      emailLabel: 'ईमेल पता',
      message: 'आपका संदेश',
      send: 'संदेश भेजें',
      dpdpConsentBefore: 'मैं DPDP Act, 2023 के तहत ',
      dpdpPrivacyLink: 'गोपनीयता नीति',
      dpdpConsentAfter: ' के अनुसार इस पूछताछ हेतु Byalance द्वारा मेरे डेटा के प्रसंस्करण की सहमति देता/देती हूं।',
      sending: 'भेजा जा रहा है...',
      successMessage: 'फ़ॉर्म सफलतापूर्वक सबमिट हो गया! हम जल्द ही आपसे संपर्क करेंगे।',
      errorTitle: 'सबमिशन विफल रहा',
      errorHint: 'कृपया कुछ समय बाद पुनः प्रयास करें।',
      errorServerStatus: 'सर्वर ने त्रुटि स्थिति लौटाई।',
      errorServerNoDesc: 'बिना विस्तृत विवरण के सर्वर त्रुटि हुई।',
      errorNetwork: 'नेटवर्क, ऑफ़लाइन या ब्राउज़र कनेक्टिविटी समस्या।',
    },
    footer: {
      about: 'अकाउंटिंग, टैक्स, पेरोल और EOR अनुपालन के साथ एंड-टू-एंड ग्लोबल प्रोक्योरमेंट और इम्पोर्ट अनुपालन।',
      resources: 'संसाधन',
      expertise: 'प्रमुख विशेषज्ञता',
      headquarters: 'मुख्यालय',
      addressLine1: 'चौथा फेज़, जेपी नगर',
      addressLine2: 'बेंगलुरु, कर्नाटक 560078',
      privacy: 'गोपनीयता नीति',
      data: 'डेटा हैंडलिंग नीति',
      refund: 'रिफंड और रद्दीकरण नीति',
      rights: '© 2027 Byalance. सर्वाधिकार सुरक्षित।',
    },
    faqs: {
      title: faqTitles.home.hi,
      items: homeFAQsByLang.hi,
    },
    common: {
      learnMore: 'और जानें',
      businessHours: 'कामकाज के घंटे',
      businessHoursValue: 'सोम - शनि, सुबह 9:00 - शाम 5:30',
      instantResponse: 'त्वरित प्रतिक्रिया',
      whatsappDesk: 'हमारा व्हाट्सएप डेस्क त्वरित लैंडेड कोटेशन और मार्गदर्शन के लिए प्रोक्योरमेंट और अनुपालन विशेषज्ञों द्वारा संचालित है।',
      messageNow: 'अभी संदेश भेजें',
      enterName: 'अपना नाम दर्ज करें',
      mobileNumber: 'मोबाइल नंबर',
      enterMobile: 'अपना मोबाइल नंबर दर्ज करें',
      emailId: 'ईमेल आईडी',
      enterEmail: 'अपनी ईमेल आईडी दर्ज करें',
      businessType: 'व्यापार का प्रकार',
      selectBusinessType: 'अपने व्यवसाय का प्रकार चुनें',
      businessTypes: [
        'व्यक्तिगत / स्वामित्व',
        'साझेदारी / एलएलपी',
        'प्राइवेट लिमिटेड कंपनी',
        'स्टार्टअप (पंजीकृत)',
        'रिटेलर / ई-कॉमर्स',
        'सेवा प्रदाता',
        'अन्य'
      ],
      accountingNeeds: 'अपना प्रोडक्ट लिंक, BOM या आवश्यकताएं साझा करें...',
      gstinPending: 'GSTIN: लंबित',
      whatsIncluded: "क्या शामिल है",
      getStartedToday: 'आज ही शुरू करें',
      chatWhatsapp: 'व्हाट्सएप पर चैट करें',
      sendEnquiry: 'पूछताछ भेजें',
      relatedServices: 'संबंधित सेवाएं',
      backToServices: 'सेवाओं पर वापस जाएं',
      loadingResources: 'सुरक्षित संसाधन लोड हो रहे हैं...',
    },
    servicePage: {
      badge: 'उत्कृष्ट सेवा',
      framework: 'अनुपालन ढांचा',
      description: 'हम आधुनिक व्यवसायों के लिए तैयार किए गए विशेषज्ञ {{title}} समाधान प्रदान करते हैं। हमारी पद्धति तकनीक-संचालित दक्षता के साथ सख्त अनुपालन मानकों को जोड़ती है।',
      features: [
        { t: 'विशेषज्ञ ऑडिट', d: 'वरिष्ठ विशेषज्ञों द्वारा सहकर्मी-समीक्षित फाइलिंग।' },
        { t: 'समय सीमा की मुहर', d: 'वैधानिक समय सीमा के साथ सुनिश्चित अनुपालन।' },
        { t: 'डिजिटल वॉल्ट', d: 'सभी वित्तीय रिकॉर्ड का सुरक्षित, एन्क्रिप्टेड स्टोरेज।' },
        { t: 'रणनीतिक परामर्श', d: 'वरिष्ठ कर सलाहकारों तक सीधी पहुंच।' },
      ],
      ctaTitle: 'ऑनबोर्डिंग शुरू करें',
      ctaText: 'उन 200+ व्यवसायों में शामिल हों जो अपने परिचालन और अनुपालन के लिए Byalance पर भरोसा करते हैं। अपने सेवा स्तर को अनुकूलित करने के लिए ऑनबोर्डिंग विशेषज्ञ से बात करें।',
      ctaButton: 'व्हाट्सएप के माध्यम से जुड़ें',
    },
    serviceDetail: {
      accounting: {
        title: "अकाउंटिंग और बुककीपिंग",
        desc: "सटीक और समय पर लेखांकन हर स्वस्थ व्यवसाय की नींव है। हम आपके पूरे लेखा चक्र का प्रबंधन करते हैं - दैनिक प्रविष्टियों से लेकर साल के अंत में समापन तक - ताकि आपके पास हमेशा एक स्पष्ट वित्तीय तस्वीर हो।",
        ctaDesc: "नि:शुल्क परामर्श बुक करें। हम आपके मौजूदा सेटअप की समीक्षा करेंगे और सही योजना की सिफारिश करेंगे।",
        features: [
          "बिक्री, खरीद और व्यय प्रविष्टियां",
          "बैंक समाधान (मासिक)",
          "कैश बुक और पेटी कैश रखरखाव",
          "जर्नल प्रविष्टियां और मूल्यह्रास अनुसूची",
          "लेज़र और विक्रेता समाधान",
          "ट्रायल बैलेंस, पी एंड एल और बैलेंस शीट",
          "प्राप्य और देय ट्रैकिंग",
          "डेटा सेटअप, सफाई और माइग्रेशन",
          "महीने के अंत और साल के अंत में समापन सहायता",
        ],
        whyTitle: "यह क्यों महत्वपूर्ण है",
        whyDesc: "सटीक बहीखाते के बिना, आप अंधेरे में काम कर रहे हैं। विलंबित या गलत खातों का मतलब है कर कटौती का नुकसान, गलत जीएसटी फाइलिंग और नकदी प्रवाह की कोई दृश्यता नहीं। बायलेंस मासिक अंतराल पर आपके रिकॉर्ड को साफ रखता है ताकि कुछ भी छूट न जाए।\n\nहम Tally, Zoho Books, QuickBooks और Excel के साथ काम करते हैं, और आपकी टीम पहले से जो उपयोग करती है उसी के अनुरूप ढल जाते हैं। आपके वर्कफ़्लो में कोई व्यवधान नहीं।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "रिटेल और ट्रेडिंग व्यवसाय",
          "स्टार्टअप और शुरुआती चरण की कंपनियां",
          "सेवा प्रदाता और सलाहकार",
          "MSME और छोटे निर्माता",
          "ई-कॉमर्स विक्रेता",
        ]
      },
      gst: {
        title: "जीएसटी सेवाएं",
        desc: "गुड्स एंड सर्विसेज टैक्स नियमों का पूरी तरह पालन करें। पंजीकरण से लेकर मासिक/वार्षिक फाइलिंग और समाधान तक, हम आपके जीएसटी जीवनचक्र के हर पहलू को संभालते हैं ताकि आप कभी भी समय सीमा न चूकें या इनपुट क्रेडिट न खोएं।",
        ctaDesc: "नि:शुल्क परामर्श बुक करें। हम आपकी मौजूदा जीएसटी स्थिति का ऑडिट करेंगे और एक स्पष्ट अनुपालन कैलेंडर तैयार करेंगे।",
        features: [
          "जीएसटी पंजीकरण (नियमित और कंपोजिशन)",
          "GSTR-1 फाइलिंग (मासिक / त्रैमासिक)",
          "GSTR-3B फाइलिंग (मासिक)",
          "GSTR-9 वार्षिक रिटर्न फाइलिंग",
          "जीएसटी इनपुट क्रेडिट मिलान (2B बनाम बुक्स)",
          "ई-चालान और ई-वे बिल अनुपालन",
          "जीएसटी संशोधन और समाधान",
          "विलंब शुल्क और जुर्माना समाधान",
        ],
        whyTitle: "समय पर जीएसटी फाइलिंग क्यों महत्वपूर्ण है",
        whyDesc: "देरी से या गलत जीएसटी फाइलिंग पर प्रति रिटर्न ₹200/दिन तक का जुर्माना लगता है और यह आपके ग्राहकों को इनपुट टैक्स क्रेडिट का दावा करने से रोक सकता है, जिससे व्यावसायिक संबंध खराब हो सकते हैं। बायलेंस हर समय सीमा से पहले आपके रिटर्न को सटीक रूप से फाइल करता है और मासिक रूप से आपके खरीद रिकॉर्ड के विरुद्ध GSTR-2B का मिलान करता है।\n\nहम जीएसटीएन पोर्टल नोटिस और सलाहकारी संचार को भी ट्रैक करते हैं ताकि कुछ भी छूट न जाए।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "₹40 लाख से अधिक वार्षिक टर्नओवर वाले व्यवसाय",
          "ई-कॉमर्स विक्रेता और मार्केटप्लेस विक्रेता",
          "निर्यात और आयात करने वाले",
          "जीएसटी सीमा पार करने वाले सेवा प्रदाता",
          "कंपोजिशन से नियमित योजना में स्विच करने वाले व्यवसाय",
        ]
      },
      itr: {
        title: "आईटीआर सेवाएं",
        desc: "अपना आयकर रिटर्न समय पर और सटीक रूप से भरना केवल एक कानूनी आवश्यकता नहीं है - यह ऋण, वीजा और सरकारी निविदाओं को अनलॉक करता है। बायलेंस दस्तावेज़ संग्रह से लेकर नोटिस प्रतिक्रियाओं तक सब कुछ संभालता है।",
        ctaDesc: "अपना फॉर्म 16 या आय विवरण साझा करें। बाकी काम हम संभालेंगे और समय सीमा से पहले रिटर्न फाइल करेंगे।",
        features: [
          "प्रयोज्यता जांच (अनिवार्य बनाम स्वैच्छिक फाइलिंग)",
          "पैन-आधार लिंकिंग सत्यापन",
          "कुल आय और कर देयता की गणना",
          "फॉर्म 26AS, AIS और TIS समीक्षा",
          "आय और कटौती दस्तावेज़ीकरण (फॉर्म 16, बैंक स्टेटमेंट)",
          "सही आईटीआर फॉर्म भरना (ITR-1 से ITR-7)",
          "संशोधित रिटर्न फाइलिंग",
          "नोटिस और स्क्रूटनी समर्थन (143(1), 139(9), 143(2) प्रतिक्रियाएं)",
          "कर योजना और अग्रिम कर सलाह",
        ],
        whyTitle: "सटीक आईटीआर फाइलिंग क्यों महत्वपूर्ण है",
        whyDesc: "एक गलत आईटीआर फॉर्म या अधूरा शेड्यूल धारा 139(9) के तहत दोषपूर्ण रिटर्न नोटिस को ट्रिगर कर सकता है, जिससे जुर्माना और गंभीर मामलों में अभियोजन तक हो सकता है। हमारी टीम फाइलिंग से पहले फॉर्म 26AS, AIS और बैंक स्टेटमेंट में आपकी आय का मिलान करती है ताकि आपका रिटर्न पूरी तरह सुरक्षित रहे।\n\nहम हर साल आपके टैक्स आउटगो को कम करने के लिए धारा 80C, 80D, 80G, HRA और LTA के तहत कानूनी कटौतियों पर भी सलाह देते हैं।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "वेतनभोगी व्यक्ति (फॉर्म 16 धारक)",
          "स्व-नियोजित पेशेवर (डॉक्टर, वकील, सलाहकार)",
          "व्यवसाय के मालिक और प्रोपराइटर",
          "घरेलू या विदेशी आय वाले फ्रीलांसर",
          "HUF और पार्टनरशिप फर्म",
          "कंपनियां और LLP",
        ]
      },
      tds: {
        title: "टीडीएस सेवाएं",
        desc: "स्रोत पर कर कटौती (TDS) का निर्बाध प्रबंधन। हम टीडीएस गणना, अनुपालन और फाइलिंग संभालते हैं, यह सुनिश्चित करते हुए कि आपका व्यवसाय कानून के सही पक्ष में रहे।",
        ctaDesc: "नि:शुल्क परामर्श बुक करें। हम आपके मौजूदा टीडीएस दायित्वों की समीक्षा करेंगे और चूक से बचने की व्यवस्था स्थापित करेंगे।",
        features: [
          "टैन (TAN) आवेदन",
          "फॉर्म 24Q, 26Q की फाइलिंग",
          "अग्रिम कर और चालान प्रबंधन",
          "फॉर्म 16/16A जनरेशन",
          "टीडीएस डिफॉल्ट और डिमांड समाधान",
        ],
        whyTitle: "अनुपालन न करने की लागत",
        whyDesc: "टीडीएस चूक से महंगा ब्याज शुल्क (1.5% प्रति माह तक) लग सकता है और आयकर विभाग द्वारा खर्चों की अमान्यता हो सकती है। हमारा व्यवस्थित टीडीएस प्रबंधन बिना किसी गलती के समय पर चालान भुगतान और त्रैमासिक रिटर्न फाइलिंग सुनिश्चित करता है।\n\nहम स्वचालित फॉर्म 16/16A जनरेशन प्रदान करते हैं और किसी भी पिछले टीडीएस डिफॉल्ट का समाधान करते हैं।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "विक्रेताओं को नियमित भुगतान करने वाले व्यवसाय",
          "पेरोल वाली कंपनियां",
          "किराया भुगतान करने वाले व्यावसायिक किरायेदार",
          "सब-कॉन्ट्रैक्टर भुगतान करने वाले पेशेवर",
        ]
      },
      payroll: {
        title: "पेरोल सेवाएं",
        desc: "समय पर और सटीक पेरोल प्रबंधन। वेतन गणना से लेकर पीएफ, ईएसआई और व्यावसायिक कर जैसे वैधानिक अनुपालन तक, हम सब कुछ सटीकता के साथ संभालते हैं।",
        ctaDesc: "अपने कर्मचारियों की संख्या और CTC विवरण साझा करें। हम आपका पेरोल ढांचा तैयार करेंगे और पहले ही महीने से संचालन संभालेंगे।",
        features: [
          "कर्मचारी मास्टर डेटा प्रबंधन",
          "पगार संरचना और मासिक गणना",
          "सटीक पे-स्लिप और पेरोल रजिस्टर",
          "सैलरी पर टीडीएस और फॉर्म 16/16A",
          "PF/ESI/PT/EDLI पंजीकरण और रिटर्न फाइलिंग",
          "पूर्ण और अंतिम निपटान",
        ],
        whyTitle: "पेरोल आउटसोर्स क्यों करें?",
        whyDesc: "पेरोल त्रुटियों से कर्मचारियों में असंतोष और कंपनी के लिए कानूनी उत्तरदायित्व पैदा होते हैं। बायलेंस त्रुटि-मुक्त पे-स्लिप प्रदान करता है और सभी जटिल अनुपालन फाइलिंग (PF, ESI, LWF) को संभालता है।\n\nहम सुनिश्चित करते हैं कि आपकी वेतन संरचनाएं वर्तमान श्रम कानूनों का पालन करते हुए आपके कर्मचारियों के लिए कर-अनुकूल हों।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "बढ़ती टीमों वाले स्टार्टअप",
          "10+ कर्मचारियों वाले MSME",
          "आउटसोर्स एचआर अनुपालन की आवश्यकता वाली कंपनियां",
          "कई कर्मचारियों वाले सलाहकार",
        ]
      },
      eor: {
        title: "एम्प्लॉयर ऑफ रिकॉर्ड (EOR India)",
        desc: "स्थानीय इकाई स्थापित किए बिना भारत में रिमोट कर्मचारियों को कानूनी रूप से काम पर रखें। हम शून्य स्थायी संस्थागत जोखिम के साथ पेरोल, पीएफ, ईएसआई, टीडीएस और रोजगार अनुबंध संभालते हैं।",
        ctaDesc: "अपनी काम पर रखने की आवश्यकताएं साझा करें। हम केवल 3-5 व्यावसायिक दिनों में आपकी अनुपालित भारतीय टीम स्थापित करेंगे।",
        features: [
          "Byalance कॉर्पोरेट कोड के तहत 100% कानूनी रूप से अनुपालन अनुबंध",
          "सपाट $89/कर्मचारी/माह पारदर्शी शुल्क (USD में बिल किया गया)",
          "पूर्ण मासिक पेरोल गणना और INR में बैंक हस्तांतरण",
          "वैधानिक पीएफ, ईएसआई और व्यावसायिक कर मासिक फाइलिंग",
          "अपने विदेशी व्यवसाय को सह-रोजगार और कर जोखिमों से बचाएं",
          "ग्राहकों और कर्मचारियों के लिए समर्पित व्हाट्सएप-आधारित सहायता डेस्क"
        ],
        whyTitle: "भारतीय नियुक्ति को आउटसोर्स क्यों करें?",
        whyDesc: "एक भारतीय सहायक कंपनी स्थापित करने में महीनों लगते हैं, हजारों डॉलर खर्च होते हैं और स्थायी विनियामक बोझ बनता है। बायलेंस आपको 3 दिनों में नियुक्ति शुरू करने की अनुमति देता है। हम अपनी संस्था के माध्यम से सीधे पीएफ/ईएसआई पंजीकरण, मासिक चालान, कर कटौती (TDS) और कर्मचारी निपटान की देखभाल करते हैं।\n\nसब कुछ पूरी तरह से संरचित और कानूनी रूप से पृथक है ताकि आप बिना किसी बाधा के नियुक्ति कर सकें।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "भारत में सॉफ्टवेयर डेवलपर्स को काम पर रखने वाले विदेशी स्टार्टअप",
          "स्थानीय कर्मचारियों को काम पर रखने वाली रिमोट-फर्स्ट वैश्विक कंपनियां",
          "कानूनी रूप से 1-10 भारतीय कर्मचारियों को नियुक्त करने वाले छोटे व्यवसाय",
          "विकास या सहायता को आउटसोर्स करने वाली वैश्विक एजेंसियां"
        ]
      },
      procurement: {
        title: "खरीद एवं आयात अनुपालन",
        desc: "Byalance अपने स्वयं के व्यवसाय के माध्यम से भारत के बाहर से उत्पाद खरीदता और आयात करता है, कस्टम्स निकासी संभालता है, और पारदर्शी शुल्क लेकर भारतीय स्टार्टअप्स, आरएंडडी प्रयोगशालाओं, निर्माताओं और एमएसएमई को डिलीवर करता है।",
        ctaDesc: "व्हाट्सएप पर अपना उत्पाद लिंक, बीओएम या पार्ट नंबर साझा करें। हम आपको आईएनआर में एक संपूर्ण लैंडेड लागत उद्धरण भेजेंगे।",
        features: [
          "वैश्विक आपूर्तिकर्ता सोर्सिंग और आरएफक्यू प्रबंधन",
          "अंतर्राष्ट्रीय आपूर्तिकर्ता विदेशी मुद्रा (Forex) भुगतान",
          "आयात दस्तावेज़ीकरण और HSN वर्गीकरण",
          "लैंडेड लागत अनुमान और सीमा शुल्क अनुपालन",
          "DHL / FedEx / UPS एक्सप्रेस समन्वय",
          "आयात शुल्क और बिल ऑफ एंट्री प्रबंधन",
          "जीएसटी दस्तावेज़ीकरण और जीएसटी टैक्स चालान",
          "भारत में कहीं भी डोरस्टेप डिलीवरी"
        ],
        whyTitle: "वैश्विक खरीद आउटसोर्स क्यों करें?",
        whyDesc: "भारत में इलेक्ट्रॉनिक्स, घटक या विशेष उपकरणों का आयात करने में जटिल सीमा शुल्क घोषणाएं, HSN वर्गीकरण, फॉरेक्स भुगतान, बिल ऑफ एंट्री फाइलिंग और DHL या FedEx जैसे कैरियर के साथ लॉजिस्टिक्स बाधाएं शामिल हैं। बायलेंस आपकी समर्पित आयात और खरीद संचालन टीम के रूप में काम करता है, सुचारू निकासी सुनिश्चित करता है और इनपुट टैक्स क्रेडिट के लिए अनुपालित जीएसटी टैक्स चालान के साथ सीधे आपके दरवाजे तक डिलीवरी करता है।",
        whoTitle: "यह किसके लिए है?",
        whoItems: [
          "स्टार्टअप और हार्डवेयर इनोवेटर्स",
          "आरएंडडी लैब्स और उत्पाद विकास केंद्र",
          "रोबोटिक्स और मेकाट्रॉनिक्स कंपनियां",
          "इलेक्ट्रॉनिक्स निर्माता और असेंबलर",
          "औद्योगिक स्वचालन कंपनियां",
          "विश्वविद्यालय और इंजीनियरिंग टीमें",
          "एमएसएमई और छोटे निर्माता"
        ]
      }
    }
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      services: 'ಸೇವೆಗಳು',
      pricing: 'ದರ ಪಟ್ಟಿ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      procureOverview: 'ಅವಲೋಕನ',
      procureWhatWeImport: 'ನಾವು ಏನು ಆಮದು ಮಾಡುತ್ತೇವೆ',
      procureLandedCost: 'ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ',
      procureLandedCostFull: 'ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ವಿವರ',
      procureHowItWorks: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      procureFaqs: 'ಪ್ರಶ್ನೋತ್ತರಗಳು',
      procureMainWebsite: 'ಮುಖ್ಯ ವೆಬ್‌ಸೈಟ್',
      selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      whatsappButton: 'ವಾಟ್ಸಾಪ್',
      brandHome: 'Byalance ಮುಖಪುಟ',
      toggleMenu: 'ಮೆನು ಟಾಗಲ್ ಮಾಡಿ',
    },
    hero: {
      subtitle: 'ಅನುಸರಣೆಯನ್ನು ಸರಳಗೊಳಿಸುವುದು, ಬೆಳವಣಿಗೆಗೆ ಶಕ್ತಿ ನೀಡುವುದು.',
      description: 'ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ, ಪೇರೋಲ್ ಮತ್ತು EOR ಅನುಸರಣೆಯ ಬೆಂಬಲದೊಂದಿಗೆ ಎಂಡ್-ಟು-ಎಂಡ್ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ.',
      bookConsultation: 'ಉಚಿತ ಸಮಾಲೋಚನೆ ಪಡೆಯಿರಿ',
      whatsappNow: 'ಈಗಲೇ ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    },
    sections: {
      pricing: 'ಸರಳ, ಪಾರದರ್ಶಕ ದರ ಪಟ್ಟಿ',
      pricingSubtitle: 'ನಿಮ್ಮ ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳಿಗೆ ಸರಿಹೊಂದುವ ಯೋಜನೆಯನ್ನು ಆರಿಸಿ. ಸರಳ, ಸ್ಪಷ್ಟ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ.',
    },
    about: {
      badge: 'ಕಾರ್ಯಾಚರಣೆಯ ಶ್ರೇಷ್ಠತೆ',
      title: 'Byalance ಮಾನದಂಡ',
      p1: 'Byalance ಎಂಬುದು ಭಾರತದ ಮೆಟ್ರೋ ಕೇಂದ್ರಗಳು ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ ವಾಣಿಜ್ಯ ಕಾರಿಡಾರ್‌ಗಳಲ್ಲಿ ನಾವೀನ್ಯತೆಯ ಹೊಸ ಅಲೆಯನ್ನು ಮುನ್ನಡೆಸುತ್ತಿರುವ ಹಾರ್ಡ್‌ವೇರ್ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ತಯಾರಕರು ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾದ ಆಧುನಿಕ ಜಾಗತಿಕ ಖರೀದಿ (Procurement), ಆಮದು ಅನುಸರಣೆ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆಯ ಪಾಲುದಾರ ಸಂಸ್ಥೆಯಾಗಿದೆ.',
      p2: 'ನಾವು ಸಂಕೀರ್ಣ ಕಸ್ಟಮ್ಸ್ ಮತ್ತು ನಿಯಂತ್ರಕ ನಿಯಮಗಳು ಹಾಗೂ ವೇಗದ ಕಾರ್ಯಾಚರಣೆಯ ನಡುವಿನ ಅಂತರವನ್ನು ಸೇತುವೆಯಂತೆ ಬೆಸೆಯುತ್ತೇವೆ. ಜಾಗತಿಕ ಹಾರ್ಡ್‌ವೇರ್ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆಯಿಂದ ಹಿಡಿದು ಪೂರಕ ಬುಕ್‌ಕೀಪಿಂಗ್, ಜಿಎಸ್‌ಟಿ, ಟಿಡಿಎಸ್, ಪೇರೋಲ್ ಮತ್ತು ಎಂಪ್ಲಾಯರ್ ಆಫ್ ರೆಕಾರ್ಡ್ (EOR India) ವರೆಗೆ, Byalance ಯಾವುದೇ ಹಳೆಯ ಆಡಳಿತಾತ್ಮಕ ಹೊರೆಯಿಲ್ಲದೆ ಸಂಪೂರ್ಣ ಕಾರ್ಯಾಚರಣೆಯ ನಿಖರತೆಯನ್ನು ನೀಡುತ್ತದೆ.',
      missionBadge: 'ನಮ್ಮ ಮಿಷನ್',
      missionTitle: 'ಬೆಳವಣಿಗೆ ಮತ್ತು ಅನುಸರಣೆಯನ್ನು ಬೆಸೆಯುವುದು',
      missionText: '"ಭಾರತದಲ್ಲಿ ಮತ್ತು ಜಾಗತಿಕವಾಗಿ ಪ್ರತಿಯೊಂದು ಉದ್ಯಮಕ್ಕೂ ನಿಯಮಗಳ ಪಾಲನೆಯನ್ನು ಸರಳಗೊಳಿಸುವುದು ಮತ್ತು ಬೆಳವಣಿಗೆಗೆ ಶಕ್ತಿ ನೀಡುವುದು."',
      stats: {
        trusted: 'ವಿಶ್ವಾಸಾರ್ಹ ಪಾಲುದಾರ',
        trustedText: 'ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಪೂರ್ಣ ಶಾಸನಬದ್ಧ ಅನುಸರಣೆಯ ಆಧಾರದ ಮೇಲೆ ನಮ್ಮ ಗ್ರಾಹಕರೊಂದಿಗೆ ದೀರ್ಘಕಾಲದ ಕಾರ್ಯಾಚರಣೆಯ ಪಾಲುದಾರಿಕೆಯನ್ನು ನಿರ್ಮಿಸುವುದು.',
        growth: 'ಬೆಳವಣಿಗೆ ಕೇಂದ್ರಿತ',
        growthText: 'ಮೊದಲ ಹಾರ್ಡ್‌ವೇರ್ ಪ್ರೊಟೊಟೈಪ್ ಖರೀದಿಯಿಂದ ಹಿಡಿದು ಬಹು-ರಾಜ್ಯ ವಾಣಿಜ್ಯ ಕಾರ್ಯಾಚರಣೆಗಳವರೆಗೆ, ವ್ಯವಹಾರಗಳ ಬೆಳವಣಿಗೆಯ ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಬೆಂಬಲ ನೀಡುವುದು.',
        timely: 'ಸಮಯೋಚಿತ ಕಾರ್ಯಗತಗೊಳಿಸುವಿಕೆ',
        timelyText: 'ಯಾವುದೇ ಕಾರ್ಯಾಚರಣೆಯ ಅಡೆತಡೆಗಳಿಲ್ಲದೆ ಎಲ್ಲಾ ಕಡ್ಡಾಯ ಗಡುವುಗಳನ್ನು ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್‌ಗಳನ್ನು ಪೂರೈಸುವುದು.',
      }
    },
    services: {
      title: 'ನಮ್ಮ ಕಾರ್ಯನಿರ್ವಾಹಕ ಕಾರ್ಯಾಚರಣೆಗಳು ಮತ್ತು ಸೇವೆಗಳು',
      description: 'ಪ್ರಮುಖವಾಗಿ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ, ಜಿಎಸ್‌ಟಿ, ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ, ಪೇರೋಲ್ ಮತ್ತು EOR ಸೇವೆಗಳ ಬೆಂಬಲದೊಂದಿಗೆ',
      items: [
        { 
          title: 'ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ', 
          text: 'ನಿಮ್ಮ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಕಾರ್ಯಾಚರಣೆಯ ತಂಡ. ಎಂಡ್-ಟು-ಎಂಡ್ ಆಮದು ಅನುಸರಣೆ ಮತ್ತು ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಪ್ರಪಂಚದಾದ್ಯಂತ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಲು ನಾವು ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, ಆರ್‌ಎಂಡಿ ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಸಣ್ಣ ವ್ಯವಹಾರಗಳಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.',
          features: [
            'ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರ ಮೂಲ ಮತ್ತು RFQ ನಿರ್ವಹಣೆ',
            'ಅಂತರರಾಷ್ಟ್ರೀಯ ಪೂರೈಕೆದಾರರ ವಿದೇಶಿ ವಿನಿಮಯ (Forex) ಪಾವತಿಗಳು',
            'ಆಮದು ದಾಖಲೆಗಳು ಮತ್ತು HSN ವರ್ಗೀಕರಣ',
            'ಕಸ್ಟಮ್ಸ್ ಅನುಸರಣೆ ಮತ್ತು ಸುಂಕ ನಿರ್ವಹಣೆ',
            'DHL / FedEx / UPS ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಸಮನ್ವಯ',
            'ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ದೇಶೀಯ ಮನೆಬಾಗಿಲಿಗೆ ವಿತರಣೆ'
          ],
          details: {
            desc: "Byalance ತನ್ನದೇ ಆದ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಪಾರದರ್ಶಕ ಶುಲ್ಕದೊಂದಿಗೆ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ತಯಾರಕರು ಮತ್ತು SMEಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ. ಗ್ರಾಹಕರು ಪೂರೈಕೆದಾರರು, ಕೊರಿಯರ್‌ಗಳು, ಕಸ್ಟಮ್ಸ್ ಅಥವಾ ಆಮದು ದಾಖಲೆಗಳೊಂದಿಗೆ ವ್ಯವಹರಿಸಬೇಕಾಗಿಲ್ಲ. ಅವರು ಕೇವಲ ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಕಳುಹಿಸಿದರೆ ಸಾಕು, ಉಳಿದುದೆಲ್ಲವನ್ನೂ ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ಜಾಗತಿಕ ಖರೀದಿಯನ್ನು ಹೊರಗುತ್ತಿಗೆ ಏಕೆ ನೀಡಬೇಕು?",
            whyDesc: "ಭಾರತಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಬಿಡಿಭಾಗಗಳು ಅಥವಾ ವಿಶೇಷ ಉಪಕರಣಗಳನ್ನು ಆಮದು ಮಾಡಿಕೊಳ್ಳುವುದು ಸಂಕೀರ್ಣ ಕಸ್ಟಮ್ಸ್ ಘೋಷಣೆಗಳು, HSN ವರ್ಗೀಕರಣ, ಫೊರೆಕ್ಸ್ ಪಾವತಿಗಳು, ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು DHL ಅಥವಾ FedEx ನಂತಹ ಕ್ಯಾರಿಯರ್‌ಗಳೊಂದಿಗೆ ಸಾರಿಗೆ ಸಮಸ್ಯೆಗಳನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. Byalance ನಿಮ್ಮ ಮೀಸಲಾದ ಆಮದು ಮತ್ತು ಖರೀದಿ ಕಾರ್ಯಾಚರಣೆ ತಂಡವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ, ತಡೆರಹಿತ ಕ್ಲಿಯರೆನ್ಸ್ ಖಚಿತಪಡಿಸುತ್ತದೆ ಮತ್ತು ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್‌ಗಾಗಿ ಮಾನ್ಯ ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತದೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ನಾವೀನ್ಯಕಾರರು",
              "ಆರ್‌ಎಂಡಿ ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳು",
              "ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಕಂಪನಿಗಳು",
              "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ತಯಾರಕರು ಮತ್ತು ಅಸೆಂಬ್ಲರ್‌ಗಳು",
              "ಔದ್ಯೋಗಿಕ ಆಟೊಮೇಷನ್ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಸಂಸ್ಥೆಗಳು",
              "ವಿಶ್ವವಿದ್ಯಾನಿಲಯಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಂಶೋಧನಾ ಲ್ಯಾಬ್‌ಗಳು",
              "ಪ್ರೊಟೊಟೈಪ್ ಅಥವಾ ಬಿಡಿಭಾಗಗಳನ್ನು ಆಮದು ಮಾಡುವ MSMEಗಳು"
            ]
          }
        },
        { 
          title: 'ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್', 
          text: 'ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ನಿಖರವಾಗಿ ಮತ್ತು ನವೀಕೃತವಾಗಿರಿಸಲು ಸಮಗ್ರ ಅಕೌಂಟಿಂಗ್ ಸೇವೆಗಳು.',
          features: [
            'ಮಾರಾಟ, ಖರೀದಿ, ವೆಚ್ಚದ ನಮೂದುಗಳು',
            'ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ (Bank Reconciliation)',
            'ನಗದು ಪುಸ್ತಕ ನಿರ್ವಹಣೆ',
            'ಜರ್ನಲ್ ನಮೂದುಗಳು ಮತ್ತು ಸವಕಳಿ',
            'ಲೆಡ್ಜರ್‌ಗಳು/ಮಾರಾಟಗಾರರ ಸಮನ್ವಯ',
            'ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್, ಪಿ&ಎಲ್, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್',
            'ಸ್ವೀಕರಿಸಬಹುದಾದ ಮತ್ತು ಪಾವತಿಸಬೇಕಾದ ಟ್ರ್ಯಾಕಿಂಗ್',
            'ಡೇಟಾ ಸೆಟಪ್ ಮತ್ತು ಕ್ಲೀನಪ್',
            'ತಿಂಗಳ ಅಂತ್ಯ ಮತ್ತು ವರ್ಷದ ಅಂತ್ಯದ ಕ್ಲೋಸಿಂಗ್ ಬೆಂಬಲ'
          ],
          details: {
            desc: "ನಿಖರವಾದ ಮತ್ತು ಸಮಯೋಚಿತ ಪುಸ್ತಕಗಳು ಪ್ರತಿಯೊಂದು ಆರೋಗ್ಯಕರ ವ್ಯವಹಾರದ ಅಡಿಪಾಯವಾಗಿದೆ. ನಾವು ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಜೀವನಚಕ್ರವನ್ನು ದೈನಂದಿನ ನಮೂದುಗಳಿಂದ ಹಿಡಿದು ವರ್ಷದ ಅಂತ್ಯದ ಮುಕ್ತಾಯದವರೆಗೆ ನಿರ್ವಹಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನೀವು ಯಾವಾಗಲೂ ಸ್ಪಷ್ಟ ಹಣಕಾಸಿನ ಚಿತ್ರಣವನ್ನು ಹೊಂದಿರುತ್ತೀರಿ.",
            whyTitle: "ಇದು ಏಕೆ ಮುಖ್ಯ?",
            whyDesc: "ನಿಖರವಾದ ಪುಸ್ತಕಗಳಿಲ್ಲದೆ, ನೀವು ಸರಿಯಾದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ. ವಿಳಂಬವಾದ ಅಥವಾ ತಪ್ಪಾದ ಖಾತೆಗಳು ಎಂದರೆ ತೆರಿಗೆ ಕಡಿತಗಳು ಕೈತಪ್ಪುವುದು, ತಪ್ಪಾದ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ನಗದು ಹರಿವಿನ ಬಗ್ಗೆ ಅಸ್ಪಷ್ಟತೆ ಎಂದರ್ಥ. Byalance ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಪ್ರತಿ ತಿಂಗಳು ವ್ಯವಸ್ಥಿತವಾಗಿ ಇರಿಸುತ್ತದೆ, ಇದರಿಂದ ಯಾವುದೂ ತಪ್ಪಿಹೋಗುವುದಿಲ್ಲ.\n\nನಾವು Tally, Zoho Books, QuickBooks ಮತ್ತು Excel ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ, ನಿಮ್ಮ ತಂಡ ಈಗಾಗಲೇ ಬಳಸುವ ಸಾಫ್ಟ್‌ವೇರ್‌ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ. ನಿಮ್ಮ ಕೆಲಸದ ಹರಿವಿಗೆ ಯಾವುದೇ ಅಡ್ಡಿಯಾಗುವುದಿಲ್ಲ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಚಿಲ್ಲರೆ ಮತ್ತು ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಗಳು",
              "ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು ಮತ್ತು ಆರಂಭಿಕ ಹಂತದ ಕಂಪನಿಗಳು",
              "ಸೇವಾ ಪೂರೈಕೆದಾರರು ಮತ್ತು ಸಲಹೆಗಾರರು",
              "ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ಕೈಗಾರಿಕೆಗಳು (MSMEs)",
              "ಇ-ಕಾಮರ್ಸ್ ಮಾರಾಟಗಾರರು"
            ]
          }
        },
        { 
          title: 'ಐಟಿಆರ್ ಸೇವೆಗಳು', 
          text: 'ವ್ಯಕ್ತಿಗಳು ಮತ್ತು ವ್ಯವಹಾರಗಳಿಗೆ ತಜ್ಞ ಐಟಿಆರ್ ಫೈಲಿಂಗ್ ಸೇವೆಗಳು.',
          features: [
            'ಅನ್ವಯಿಸುವಿಕೆ ಪರಿಶೀಲನೆ (ಕಡ್ಡಾಯ/ಸ್ವಯಂಪ್ರೇರಿತ)',
            'ಪ್ಯಾನ್-ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡುವ ಪರಿಶೀಲನೆ',
            'ಒಟ್ಟು ಆದಾಯ ಮತ್ತು ತೆರಿಗೆಯ ಲೆಕ್ಕಾಚಾರ',
            'ಫಾರ್ಮ್ 26AS, AIS ಮತ್ತು TIS ವಿಮರ್ಶೆ',
            'ಸರಿಯಾದ ಐಟಿಆರ್ ಫಾರ್ಮ್ ಫೈಲಿಂಗ್ (ITR-1 ರಿಂದ ITR-7)',
            'ನೋಟಿಸ್ ಮತ್ತು ಪರಿಶೀಲನೆ ಬೆಂಬಲ'
          ],
          details: {
            desc: "ನಿಮ್ಮ ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ ಅನ್ನು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಮತ್ತು ನಿಖರವಾಗಿ ಫೈಲ್ ಮಾಡುವುದು ಕೇವಲ ಕಾನೂನು ಅವಶ್ಯಕತೆಯಲ್ಲ; ಇದು ಸಾಲಗಳು, ವೀಸಾಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಟೆಂಡರ್‌ಗಳಿಗೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ. ಡಾಕ್ಯುಮೆಂಟ್ ಸಂಗ್ರಹಣೆಯಿಂದ ನೋಟಿಸ್ ಪ್ರತಿಕ್ರಿಯೆಗಳವರೆಗೆ ನಾವು ಎಲ್ಲವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ನಿಖರ ಐಟಿಆರ್ ಫೈಲಿಂಗ್ ಏಕೆ ಮುಖ್ಯ?",
            whyDesc: "ತಪ್ಪಾದ ಐಟಿಆರ್ ಫಾರ್ಮ್ ಅಥವಾ ತಪ್ಪಿದ ಶೆಡ್ಯೂಲ್ ಸೆಕ್ಷನ್ 139(9) ಅಡಿಯಲ್ಲಿ ದೋಷಪೂರಿತ ರಿಟರ್ನ್ ನೋಟಿಸ್‌ಗೆ ಕಾರಣವಾಗಬಹುದು, ಇದು ದಂಡ ಮತ್ತು ತೀವ್ರ ಪ್ರಕರಣಗಳಲ್ಲಿ ಕಾನೂನು ಕ್ರಮಕ್ಕೂ ದಾರಿ ಮಾಡಿಕೊಡಬಹುದು. ನಮ್ಮ ತಂಡವು ಫೈಲಿಂಗ್ ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ಆದಾಯವನ್ನು ಫಾರ್ಮ್ 26AS, AIS ಮತ್ತು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳೊಂದಿಗೆ ಮ್ಯಾಚ್ ಮಾಡುತ್ತದೆ.\n\nನಿಮ್ಮ ತೆರಿಗೆ ಹೊರೆಯನ್ನು ಪ್ರತಿ ವರ್ಷ ಕಡಿಮೆ ಮಾಡಲು ನಾವು ಸೆಕ್ಷನ್ 80C, 80D, 80G, HRA ಮತ್ತು LTA ಅಡಿಯಲ್ಲಿ ಕಾನೂನುಬದ್ಧ ಕಡಿತಗಳ ಬಗ್ಗೆ ಸಲಹೆ ನೀಡುತ್ತೇವೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಸಂಬಳ ಪಡೆಯುವ ವ್ಯಕ್ತಿಗಳು (Form 16)",
              "ಸ್ವಯಂ ಉದ್ಯೋಗಿ ವೃತ್ತಿಪರರು (ವೈದ್ಯರು, ವಕೀಲರು, ಸಲಹೆಗಾರರು)",
              "ವ್ಯವಹಾರ ಮಾಲೀಕರು ಮತ್ತು ಪ್ರೊಪ್ರೈಟರ್‌ಗಳು",
              "ದೇಶೀಯ ಅಥವಾ ವಿದೇಶಿ ಆದಾಯ ಹೊಂದಿರುವ ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು",
              "HUF ಮತ್ತು ಪಾಲುದಾರಿಕೆ ಸಂಸ್ಥೆಗಳು",
              "ಕಂಪನಿಗಳು ಮತ್ತು LLPಗಳು"
            ]
          }
        },
        { 
          title: 'ಜಿಎಸ್ಟಿ ಸೇವೆಗಳು', 
          text: 'ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ತೆರಿಗೆ-ಅನುಸರಣೆಯಲ್ಲಿಡಲು ಸಂಪೂರ್ಣ ಜಿಎಸ್ಟಿ ಫೈಲಿಂಗ್ ಸೇವೆಗಳು.',
          features: [
            'ಜಿಎಸ್ಟಿ ನೋಂದಣಿ',
            'GSTR-1, 3B, 9 ಫೈಲಿಂಗ್',
            'ಜಿಎಸ್ಟಿ ಇನ್‌ಪುಟ್ ಕ್ರೆಡಿಟ್ ಹೊಂದಾಣಿಕೆ',
            'ಇ-ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಇ-ವೇ ಬಿಲ್ ಅನುಸರಣೆ',
            'ವಿಳಂಬ ಶುಲ್ಕ ಮತ್ತು ದಂಡ ಪರಿಹಾರ'
          ],
          details: {
            desc: "ಸರಕು ಮತ್ತು ಸೇವಾ ತೆರಿಗೆ (GST) ನಿಯಮಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಅನುಸರಣೆಯಲ್ಲಿರಿ. ನೋಂದಣಿಯಿಂದ ಹಿಡಿದು ಮಾಸಿಕ/ವಾರ್ಷಿಕ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ಸಮನ್ವಯದವರೆಗೆ, ನಾವು ನಿಮ್ಮ ಜಿಎಸ್‌ಟಿ ಜೀವನಚಕ್ರದ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ಸಕಾಲಿಕ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್ ಏಕೆ ಮುಖ್ಯ?",
            whyDesc: "ತಡವಾದ ಅಥವಾ ತಪ್ಪಾದ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್‌ಗಳು ಪ್ರತಿ ರಿಟರ್ನ್‌ಗೆ ದಿನಕ್ಕೆ ₹200 ವರೆಗೆ ದಂಡವನ್ನು ಆಕರ್ಷಿಸುತ್ತವೆ ಮತ್ತು ನಿಮ್ಮ ಗ್ರಾಹಕರು ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ ಪಡೆಯುವುದನ್ನು ತಡೆಯಬಹುದು, ಇದರಿಂದ ವ್ಯಾಪಾರ ಸಂಬಂಧಗಳಿಗೆ ಹಾನಿಯಾಗಬಹುದು. Byalance ಪ್ರತಿ ಗಡುವಿನ ಮೊದಲು ನಿಮ್ಮ ರಿಟರ್ನ್ಸ್‌ಗಳನ್ನು ನಿಖರವಾಗಿ ಫೈಲ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಖರೀದಿ ದಾಖಲೆಗಳೊಂದಿಗೆ GSTR-2B ಅನ್ನು ಸಮನ್ವಯಗೊಳಿಸುತ್ತದೆ.\n\nಯಾವುದೂ ತಪ್ಪಿಹೋಗದಂತೆ ನಾವು ಜಿಎಸ್‌ಟಿಎನ್ ಪೋರ್ಟಲ್ ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಸಹ ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತೇವೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "₹40 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಾರ್ಷಿಕ ವಹಿವಾಟು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳು",
              "ಇ-ಕಾಮರ್ಸ್ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಮಾರಾಟಗಾರರು",
              "ರಫ್ತುದಾರರು ಮತ್ತು ಆಮದುದಾರರು",
              "ಜಿಎಸ್‌ಟಿ ಮಿತಿ ಮೀರಿದ ಸೇವಾ ಪೂರೈಕೆದಾರರು",
              "ಕಂಪೋಸಿಷನ್‌ನಿಂದ ರೆಗ್ಯುಲರ್ ಸ್ಕೀಮ್‌ಗೆ ಬದಲಾಗುವವರು"
            ]
          }
        },
        { 
          title: 'ಟಿಡಿಎಸ್ ಸೇವೆಗಳು', 
          text: 'ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕಾಗಿ ಸಮಗ್ರ ಟಿಡಿಎಸ್ ನಿರ್ವಹಣೆ ಮತ್ತು ಫೈಲಿಂಗ್ ಸೇವೆಗಳು.',
          features: [
            'ಟ್ಯಾನ್ (TAN) ಅರ್ಜಿ',
            'ಫಾರ್ಮ್ 24Q, 26Q ಫೈಲಿಂಗ್',
            'ಮುಂಗಡ ತೆರಿಗೆ ಮತ್ತು ಚಲನ್ ನಿರ್ವಹಣೆ',
            'ಫಾರ್ಮ್ 16/16A ರಚನೆ',
            'ಟಿಡಿಎಸ್ ಡಿಫಾಲ್ಟ್ ಡಿಮ್ಯಾಂಡ್ ಪರಿಹಾರ'
          ],
          details: {
            desc: "ಮೂಲದಲ್ಲಿ ಕಡಿತಗೊಳಿಸಿದ ತೆರಿಗೆ (TDS) ಯ ತಡೆರಹಿತ ನಿರ್ವಹಣೆ. ನಿಮ್ಮ ವ್ಯವಹಾರವು ಕಾನೂನಿನ ಚೌಕಟ್ಟಿನೊಳಗೆ ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಾವು ಟಿಡಿಎಸ್ ಲೆಕ್ಕಾಚಾರ, ಅನುಸರಣೆ ಮತ್ತು ಫೈಲಿಂಗ್ ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ಅನುಸರಣೆ ಮಾಡದಿರುವ ವೆಚ್ಚ",
            whyDesc: "ಟಿಡಿಎಸ್ ಲೋಪಗಳು ದುಬಾರಿ ಬಡ್ಡಿ ಶುಲ್ಕಗಳಿಗೆ (ತಿಂಗಳಿಗೆ 1.5% ವರೆಗೆ) ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ ಇಲಾಖೆಯಿಂದ ವೆಚ್ಚಗಳ ಅನರ್ಹತೆಗೆ ಕಾರಣವಾಗಬಹುದು. ನಮ್ಮ ವ್ಯವಸ್ಥಿತ ಟಿಡಿಎಸ್ ನಿರ್ವಹಣೆಯು ತಪ್ಪುಗಳಿಲ್ಲದೆ ಸಮಯೋಚಿತ ಚಲನ್ ಪಾವತಿ ಮತ್ತು ತ್ರೈಮಾಸಿಕ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್ ಅನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.\n\nನಾವು ಸ್ವಯಂಚಾಲಿತ ಫಾರ್ಮ್ 16/16A ರಚನೆಯನ್ನು ಒದಗಿಸುತ್ತೇವೆ ಮತ್ತು ಯಾವುದೇ ಹಿಂದಿನ ಟಿಡಿಎಸ್ ಬಾಕಿಗಳನ್ನು ಪರಿಹರಿಸುತ್ತೇವೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಮಾರಾಟಗಾರರಿಗೆ ನಿಯಮಿತ ಪಾವತಿ ಮಾಡುವ ವ್ಯವಹಾರಗಳು",
              "ಪೇರೋಲ್ ಹೊಂದಿರುವ ಕಂಪನಿಗಳು",
              "ಬಾಡಿಗೆ ಪಾವತಿಸುವ ವಾಣಿಜ್ಯ ಬಾಡಿಗೆದಾರರು",
              "ಉಪ-ಗುತ್ತಿಗೆದಾರರಿಗೆ ಪಾವತಿ ಮಾಡುವ ವೃತ್ತಿಪರರು"
            ]
          }
        },
        { 
          title: 'ಪೇರೋಲ್ ಸೇವೆಗಳು', 
          text: 'ನಿಖರವಾದ ಲೆಕ್ಕಾಚಾರಗಳು ಮತ್ತು ಶಾಸನಬದ್ಧ ನಿಯಮಗಳ ಪಾಲನೆಯೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಪೇರೋಲ್ ನಿರ್ವಹಣೆ.',
          features: [
            'ಉದ್ಯೋಗಿ ಮಾಸ್ಟರ್ ಡೇಟಾ ನಿರ್ವಹಣೆ',
            'ಸಂಬಳ ರಚನೆ ಮತ್ತು ಮಾಸಿಕ ಲೆಕ್ಕಾಚಾರಗಳು',
            'ನಿಖರವಾದ ಪೇ-ಸ್ಲಿಪ್‌ಗಳು ಮತ್ತು ಪೇರೋಲ್ ರಿಜಿಸ್ಟರ್',
            'ಸಂಬಳದ ಮೇಲೆ ಟಿಡಿಎಸ್ ಮತ್ತು ಫಾರ್ಮ್ 16/16A',
            'PF/ESI/PT/EDLI ನೋಂದಣಿ ಮತ್ತು ರಿಟರ್ನ್ ಫೈಲಿಂಗ್',
            'ಪೂರ್ಣ ಮತ್ತು ಅಂತಿಮ ಸೆಟಲ್ಮೆಂಟ್'
          ],
          details: {
            desc: "ಸಮಯೋಚಿತ ಮತ್ತು ನಿಖರವಾದ ಪೇರೋಲ್ ನಿರ್ವಹಣೆ. ಸಂಬಳದ ಲೆಕ್ಕಾಚಾರದಿಂದ ಹಿಡಿದು PF, ESI ಮತ್ತು ವೃತ್ತಿಪರ ತೆರಿಗೆಯಂತಹ ಶಾಸನಬದ್ಧ ಅನುಸರಣೆಗಳವರೆಗೆ ನಾವು ಎಲ್ಲವನ್ನೂ ನಿಖರತೆಯಿಂದ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ಪೇರೋಲ್ ಔಟ್‌ಸೋರ್ಸ್ ಏಕೆ ಮಾಡಬೇಕು?",
            whyDesc: "ಪೇರೋಲ್ ತಪ್ಪುಗಳು ಉದ್ಯೋಗಿಗಳ ಅಸಮಾಧಾನಕ್ಕೆ ಮತ್ತು ಕಂಪನಿಗೆ ಕಾನೂನುಬದ್ಧ ಹೊಣೆಗಾರಿಕೆಗಳಿಗೆ ಕಾರಣವಾಗುತ್ತವೆ. Byalance ದೋಷರಹಿತ ಪೇ-ಸ್ಲಿಪ್‌ಗಳನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಾ ಸಂಕೀರ್ಣ ಅನುಸರಣಾ ಫೈಲಿಂಗ್‌ಗಳನ್ನು (PF, ESI, LWF) ನಿರ್ವಹಿಸುತ್ತದೆ.\n\nಪ್ರಸ್ತುತ ಕಾರ್ಮಿಕ ಕಾನೂನುಗಳಿಗೆ ಅನುಸಾರವಾಗಿ ನಿಮ್ಮ ಉದ್ಯೋಗಿಗಳಿಗೆ ನಿಮ್ಮ ಸಂಬಳ ರಚನೆಗಳು ತೆರಿಗೆ-ಸ್ನೇಹಿಯಾಗಿರುವುದನ್ನು ನಾವು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಬೆಳೆಯುತ್ತಿರುವ ತಂಡಗಳನ್ನು ಹೊಂದಿರುವ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
              "10+ ಉದ್ಯೋಗಿಗಳನ್ನು ಹೊಂದಿರುವ MSMEಗಳು",
              "ಔಟ್‌ಸೋರ್ಸ್ HR ಅನುಸರಣೆ ಅಗತ್ಯವಿರುವ ಕಂಪನಿಗಳು",
              "ಹಲವು ಸಿಬ್ಬಂದಿಗಳನ್ನು ಹೊಂದಿರುವ ಸಲಹೆಗಾರರು"
            ]
          }
        },
        { 
          title: 'ಎಂಪ್ಲಾಯರ್ ಆಫ್ ರೆಕಾರ್ಡ್ (EOR India)', 
          text: 'ಭಾರತದಲ್ಲಿ ಸ್ಥಳೀಯ ಕಂಪನಿ ಸ್ಥಾಪಿಸದೆ ಕಾನೂನುಬದ್ಧವಾಗಿ ನೌಕರರನ್ನು ನೇಮಿಸಿ. ಸಂಬಳ, ಪಿಎಫ್, ಇಎಸ್ಐ, ಟಿಡಿಎಸ್ ಮತ್ತು ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳನ್ನು ನಾವು ನಿರ್ವಹಿಸುತ್ತೇವೆ.',
          features: [
            'Byalance ಕಾರ್ಪೊರೇಟ್ ಕೋಡ್ ಅಡಿಯಲ್ಲಿ 100% ಕಾನೂನುಬದ್ಧ ಒಪ್ಪಂದಗಳು',
            'ಪ್ರತಿ ನೌಕರನಿಗೆ ಮಾಸಿಕ $89 ರ ಫ್ಲಾಟ್ ಶುಲ್ಕ (USD ನಲ್ಲಿ ಬಿಲ್ ಮಾಡಲಾಗುತ್ತದೆ)',
            'ಮಾಸಿಕ ಸಂಬಳ ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ಐಎನ್‌ಆರ್ (INR) ನಲ್ಲಿ ನೇರ ಪಾವತಿ',
            'ಪಿಎಫ್, ಇಎಸ್ಐ ಮತ್ತು ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮಾಸಿಕ ಫೈಲಿಂಗ್',
            'ವಿದೇಶಿ ವ್ಯವಹಾರವನ್ನು ಸ್ಥಳೀಯ ತೆರಿಗೆ ಮತ್ತು ಕಾನೂನು ಅಪಾಯಗಳಿಂದ ರಕ್ಷಿಸಿ',
            'ಗ್ರಾಹಕರು ಮತ್ತು ಉದ್ಯೋಗಿಗಳಿಗೆ ಮೀಸಲಾದ ವಾಟ್ಸಾಪ್ ಬೆಂಬಲ'
          ],
          details: {
            desc: "ಭಾರತದಲ್ಲಿ ರಿಮೋಟ್ ಡೆವಲಪರ್‌ಗಳು, ಡಿಸೈನರ್‌ಗಳು ಅಥವಾ ಸಪೋರ್ಟ್ ತಂಡಗಳನ್ನು ನೇಮಿಸಿಕೊಳ್ಳುವ ಮೂಲಕ ನಿಮ್ಮ ಜಾಗತಿಕ ವ್ಯಾಪ್ತಿಯನ್ನು ವಿಸ್ತರಿಸಿ. ಸ್ಥಳೀಯ ಕಾರ್ಮಿಕ ಕಾನೂನುಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನಾವು ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರ ಪಾತ್ರವನ್ನು ವಹಿಸುತ್ತೇವೆ.",
            whyTitle: "ಭಾರತೀಯ ನೇಮಕಾತಿಯನ್ನು ಹೊರಗುತ್ತಿಗೆ ಏಕೆ ನೀಡಬೇಕು?",
            whyDesc: "ಭಾರತೀಯ ಅಂಗಸಂಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸಲು ತಿಂಗಳುಗಳು, ಸಾವಿರಾರು ಡಾಲರ್‌ಗಳು ಬೇಕಾಗುತ್ತವೆ ಮತ್ತು ಶಾಶ್ವತ ನಿಯಂತ್ರಕ ಹೊರೆ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ. Byalance 3 ದಿನಗಳಲ್ಲಿ ನೇಮಕಾತಿ ಪ್ರಾರಂಭಿಸಲು ನಿಮಗೆ ಅವಕಾಶ ನೀಡುತ್ತದೆ. ನಮ್ಮ ಸಂಸ್ಥೆಯ ಮೂಲಕವೇ PF/ESI ನೋಂದಣಿ, ಮಾಸಿಕ ಚಲನ್‌ಗಳು, ತೆರಿಗೆ ಕಡಿತ (TDS) ಮತ್ತು ಉದ್ಯೋಗಿ ಸೆಟಲ್‌ಮೆಂಟ್‌ಗಳನ್ನು ನಾವು ನೇರವಾಗಿ ನಿರ್ವಹಿಸುತ್ತೇವೆ.\n\nನೀವು ಯಾವುದೇ ಅಡೆತಡೆಯಿಲ್ಲದೆ ನೇಮಕ ಮಾಡಿಕೊಳ್ಳಲು ಎಲ್ಲವೂ ಸಂಪೂರ್ಣವಾಗಿ ವ್ಯವಸ್ಥಿತ ಮತ್ತು ಕಾನೂನುಬದ್ಧವಾಗಿ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ.",
            whoTitle: "ಇದು ಯಾರಿಗೆ?",
            whoItems: [
              "ಭಾರತದಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್‌ಗಳನ್ನು ನೇಮಿಸಿಕೊಳ್ಳುವ ವಿದೇಶಿ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
              "ಸ್ಥಳೀಯ ಸಿಬ್ಬಂದಿಯನ್ನು ನೇಮಿಸಿಕೊಳ್ಳುವ ಜಾಗತಿಕ ಕಂಪನಿಗಳು",
              "1-10 ಭಾರತೀಯ ಉದ್ಯೋಗಿಗಳನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಿಕೊಳ್ಳಲು ಬಯಸುವ ಸಣ್ಣ ಉದ್ದಿಮೆಗಳು",
              "ಡೆವಲಪ್‌ಮೆಂಟ್ ಅಥವಾ ಬೆಂಬಲವನ್ನು ಹೊರಗುತ್ತಿಗೆ ನೀಡುವ ಜಾಗತಿಕ ಏಜೆನ್ಸಿಗಳು"
            ]
          }
        }
      ],
      ctaTitle: 'ಕಸ್ಟಮ್ ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ಕಾರ್ಯವಿಧಾನ',
      ctaText: 'ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳಿಗಾಗಿ ಕಸ್ಟಮ್ ಜಾಗತಿಕ ಸೋರ್ಸಿಂಗ್, ಆಮದು ಕ್ಲಿಯರೆನ್ಸ್ ಅಥವಾ ಪೂರಕ ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಅನುಸರಣೆ ಚೌಕಟ್ಟಿನ ಅಗತ್ಯವಿದೆಯೇ? ವಿಶೇಷ ವ್ಯಾಪಾರ ಪರಿಹಾರಗಳಿಗಾಗಿ ನೇರವಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      ctaButton: 'ನೇರವಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      keyDeliverables: 'ಪ್ರಮುಖ ಸೇವೆಗಳು ಮತ್ತು ವ್ಯಾಪ್ತಿ',
      deliverablesScope: 'ಸೇವೆಗಳು ಮತ್ತು ವ್ಯಾಪ್ತಿ',
      serviceDetails: 'ಸೇವೆಯ ವಿವರಗಳು',
      fullDetails: 'ಪೂರ್ಣ ವಿವರಗಳು',
    },
    features: {
      title: 'BYALANCE ಅನ್ನು ಏಕೆ ಆರಿಸಬೇಕು?',
      description: 'ಭಾರತದಾದ್ಯಂತ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ವಿಶೇಷವಾಗಿ ರೂಪಿಸಲಾದ ಜಾಗತಿಕ ಖರೀದಿ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಮತ್ತು ಜಿಎಸ್‌ಟಿ ವಿತರಣಾ ಸೇವೆಗಳು.',
      items: [
        { title: 'ಪಾರದರ್ಶಕ ಬೆಲೆ', text: 'ಯಾವುದೇ ಗುಪ್ತ ಕಸ್ಟಮ್ಸ್ ಸುಂಕ ಅಥವಾ ಫೊರೆಕ್ಸ್ ವೆಚ್ಚವಿಲ್ಲದೆ ಸ್ಪಷ್ಟ, ಮುಂಗಡ INR ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ಕೋಟ್.' },
        { title: 'ಸ್ಥಳೀಯ ಭಾಷಾ ಬೆಂಬಲ', text: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯಲ್ಲಿ ಸಂವಹನ ನಡೆಸಿ. ನಾವು ಸ್ಥಳೀಯ ವ್ಯವಹಾರ ಅಗತ್ಯಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ.' },
        { title: 'ಸಂಪೂರ್ಣ ನಿಯಮಗಳ ಪಾಲನೆ', text: 'ಪೂರೈಕೆದಾರರ ಸೋರ್ಸಿಂಗ್ ಮತ್ತು ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿಯಿಂದ ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ವರೆಗೆ ಸಂಪೂರ್ಣ ಆಮದು ಮತ್ತು ಶಾಸನಬದ್ಧ ಅನುಸರಣೆ.' },
        { title: 'ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಮತ್ತು MSME ಸ್ನೇಹಿ', text: 'ಒಂದು R&D ಪ್ರೊಟೊಟೈಪ್‌ನಿಂದ ನಿಯಮಿತ ವಾಣಿಜ್ಯ ಸಾಗಣೆಯವರೆಗೆ ಸುಲಭ ಖರೀದಿ. ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಬೆಳೆಯಿರಿ.' }
      ]
    },
    pricing: {
      title: 'ಪಾರದರ್ಶಕ ದರಗಳು',
      description: 'ನಿಮ್ಮ ವ್ಯವಹಾರದ ಅಗತ್ಯಗಳಿಗೆ ಸರಿಹೊಂದುವ ಯೋಜನೆಯನ್ನು ಆರಿಸಿ. ಸರಳ, ಸ್ಪಷ್ಟ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ.',
      starter: 'ಸ್ಟಾರ್ಟರ್ ಪ್ಲಾನ್',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/ತಿಂಗಳು',
      starterFeatures: ['ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ಸ್‌', 'ಮೂಲ ಲೆಕ್ಕಪತ್ರ ನಿರ್ವಹಣೆ', 'ಮಾರಾಟ ಮತ್ತು ಖರೀದಿ ದಾಖಲೆಗಳು', 'ಮಾಸಿಕ ಜಿಎಸ್‌ಟಿ ಸಾರಾಂಶ ಮತ್ತು ಹೊಣೆಗಾರಿಕೆ ವರದಿ'],
      recommended: 'ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ',
      growth: 'ಗ್ರೋತ್ ಪ್ಲಾನ್',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ಸ್‌ ಮತ್ತು ಕಂಪ್ಲೈಯನ್ಸ್', 'ಟಿಡಿಎಸ್ ರಿಟರ್ನ್ಸ್‌ ಮತ್ತು ಫೈಲಿಂಗ್', 'ಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್', 'ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ', 'ಹಣಕಾಸು ವರದಿಗಳು (P&L, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್)'],
      pro: 'ಪ್ರೊ ಪ್ಲಾನ್',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಟಿಡಿಎಸ್ ಪೂರ್ಣ ನಿರ್ವಹಣೆ', 'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ', 'ಸಂಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಸೇವೆಗಳು', 'ಸುಧಾರಿತ ಹಣಕಾಸು ವರದಿಗಳು', 'ಆದ್ಯತೆಯ ಬೆಂಬಲ'],
      notIdeal: 'ಸೂಕ್ತ ಬೆಲೆ ಅಲ್ಲವೇ?',
      notIdealDesc: 'ಕಸ್ಟಮ್ ಪರಿಹಾರ ಬೇಕೇ? ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಅವಶ್ಯಕತೆಗಳನ್ನು ಚರ್ಚಿಸೋಣ.',
      plans: [
        { name: 'ಸ್ಟಾರ್ಟರ್ ಪ್ಲಾನ್', price: '₹1,999 – ₹6,999', period: '/ತಿಂಗಳು', features: ['ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ಸ್‌', 'ಬೇಸಿಕ್ ಬುಕ್ಕೀಪಿಂಗ್', 'ಸೇಲ್ಸ್ ಮತ್ತು ಪರ್ಚೇಸ್ ಎಂಟ್ರಿಗಳು', 'ಮಾಸಿಕ ಹಣಕಾಸು ವರದಿಗಳು'] },
        { name: 'ಗ್ರೋತ್ ಪ್ಲಾನ್', price: '₹7,499 – ₹14,999', period: '/ತಿಂಗಳು', features: ['ಜಿಎಸ್‌ಟಿ ರಿಟರ್ನ್ಸ್‌ ಮತ್ತು ಕಂಪ್ಲೈಯನ್ಸ್', 'ಟಿಡಿಎಸ್ ರಿಟರ್ನ್ಸ್‌ ಮತ್ತು ಫೈಲಿಂಗ್', 'ಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್', 'ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ', 'ಹಣಕಾಸು ವರದಿಗಳು (P&L, ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್)'] },
        { name: 'ಪ್ರೊ ಪ್ಲಾನ್', price: '₹15,499 – ₹20,000+', period: '/ತಿಂಗಳು', features: ['ಜಿಎಸ್‌ಟಿ ಮತ್ತು ಟಿಡಿಎಸ್ ಪೂರ್ಣ ನಿರ್ವಹಣೆ', 'ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ', 'ಸಂಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಸೇವೆಗಳು', 'ಸುಧಾರಿತ ಹಣಕಾಸು ವರದಿಗಳು', 'ಆದ್ಯತೆಯ ಬೆಂಬಲ'] }
      ],
      button: 'ಯೋಜನೆಯನ್ನು ಆರಿಸಿ',
      customButton: 'ಸಂಪರ್ಕಿಸಿ',
    },
    cta: {
      choosePlan: 'ಆರಿಸಿ',
      chooseStarter: 'ಸ್ಟಾರ್ಟರ್ ಆಯ್ಕೆಮಾಡಿ',
      chooseGrowth: 'ಗ್ರೋತ್ ಆಯ್ಕೆಮಾಡಿ',
      choosePro: 'ಪ್ರೊ ಆಯ್ಕೆಮಾಡಿ',
      contactCustom: 'ಕಸ್ಟಮ್ ಬೆಲೆಗಾಗಿ ಸಂಪರ್ಕಿಸಿ',
    },
    contact: {
      badge: 'ತಜ್ಞರ ಸಮಾಲೋಚನೆ',
      title: 'ನಿಮ್ಮ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆಯನ್ನು ಸರಳಗೊಳಿಸಲು ನೀವು ಸಿದ್ಧರಿದ್ದೀರಾ?',
      description: 'ಇಂದೇ ನಮ್ಮ ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ. ಸ್ಪಷ್ಟ ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಮತ್ತು ಸುಗಮ ಕಾರ್ಯನಿರ್ವಹಣೆಗಾಗಿ ನಿಮ್ಮ BOM ಅಥವಾ ವಿಚಾರಣೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
      phone: 'ನಮಗೆ ಕರೆ ಮಾಡಿ',
      email: 'ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ',
      location: 'ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ',
      locationAddress: '4ನೇ ಹಂತ, ಜೆಪಿ ನಗರ, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ 560078',
      formTitle: 'ನೇರ ವಿಚಾರಣೆಗಳು',
      name: 'ಪೂರ್ಣ ಹೆಸರು',
      emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
      message: 'ನಿಮ್ಮ ಸಂದೇಶ',
      send: 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
      dpdpConsentBefore: 'DPDP Act, 2023 ಅಡಿಯಲ್ಲಿ, ',
      dpdpPrivacyLink: 'ಗೌಪ್ಯತಾ ನೀತಿ',
      dpdpConsentAfter: 'ಯ ಪ್ರಕಾರ ಈ ವಿಚಾರಣೆಗಾಗಿ Byalance ನನ್ನ ಡೇಟಾವನ್ನು ಸಂಸ್ಕರಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.',
      sending: 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
      successMessage: 'ಫಾರ್ಮ್ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಕೆಯಾಗಿದೆ! ನಾವು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
      errorTitle: 'ಸಲ್ಲಿಕೆ ವಿಫಲವಾಗಿದೆ',
      errorHint: 'ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      errorServerStatus: 'ಸರ್ವರ್ ದೋಷ ಸ್ಥಿತಿಯನ್ನು ಮರಳಿಸಿದೆ.',
      errorServerNoDesc: 'ವಿವರಗಳಿಲ್ಲದೆ ಸರ್ವರ್ ದೋಷ ಸಂಭವಿಸಿದೆ.',
      errorNetwork: 'ನೆಟ್‌ವರ್ಕ್, ಆಫ್‌ಲೈನ್ ಅಥವಾ ಬ್ರೌಸರ್ ಸಂಪರ್ಕದ ಸಮಸ್ಯೆ.',
    },
    footer: {
      about: 'ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ, ಪೇರೋಲ್ ಮತ್ತು EOR ಅನುಸರಣೆಯ ಬೆಂಬಲದೊಂದಿಗೆ ಎಂಡ್-ಟು-ಎಂಡ್ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ.',
      resources: 'ಸಂಪನ್ಮೂಲಗಳು',
      expertise: 'ನಮ್ಮ ಪರಿಣತಿ',
      headquarters: 'ಪ್ರಧಾನ ಕಚೇರಿ',
      addressLine1: '4ನೇ ಹಂತ, ಜೆಪಿ ನಗರ',
      addressLine2: 'ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ 560078',
      privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
      data: 'ಡೇಟಾ ನಿರ್ವಹಣೆ ನೀತಿ',
      refund: 'ಮರುಪಾವತಿ ಮತ್ತು ರದ್ದತಿ ನೀತಿ',
      rights: '© 2027 Byalance. ಸರ್ವ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    faqs: {
      title: faqTitles.home.kn,
      items: homeFAQsByLang.kn,
    },
    common: {
      learnMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ',
      businessHours: 'ಕೆಲಸದ ಸಮಯ',
      businessHoursValue: 'ಸೋಮ - ಶನಿ, ಬೆಳಿಗ್ಗೆ 9:00 - ಸಂಜೆ 5:30',
      instantResponse: 'ತ್ವರಿತ ಪ್ರತಿಕ್ರಿಯೆ',
      whatsappDesk: 'ತ್ವರಿತ ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್‌ಗಳು ಮತ್ತು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನಮ್ಮ ವಾಟ್ಸಾಪ್ ಡೆಸ್ಕ್ ಖರೀದಿ ಮತ್ತು ಅನುಸರಣೆ ತಜ್ಞರಿಂದ ನಿರ್ವಹಿಸಲ್ಪಡುತ್ತದೆ.',
      messageNow: 'ಈಗಲೇ ಸಂದೇಶ ಕಳುಹಿಸಿ',
      enterName: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
      mobileNumber: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      enterMobile: 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
      emailId: 'ಇಮೇಲ್ ಐಡಿ',
      enterEmail: 'ನಿಮ್ಮ ಇಮೇಲ್ ಐಡಿಯನ್ನು ನಮೂದಿಸಿ',
      businessType: 'ವ್ಯವಹಾರದ ಪ್ರಕಾರ',
      selectBusinessType: 'ನಿಮ್ಮ ವ್ಯವಹಾರದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      businessTypes: [
        'ವೈಯಕ್ತಿಕ / ಮಾಲೀಕತ್ವ',
        'ಪಾಲುದಾರಿಕೆ / ಎಲ್‌ಎಲ್‌ಪಿ',
        'ಪ್ರೈವೇಟ್ ಲಿಮಿಟೆಡ್ ಕಂಪನಿ',
        'ಸ್ಟಾರ್ಟ್ಅಪ್ (ನೋಂದಾಯಿತ)',
        'ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿ / ಇ-ಕಾಮರ್ಸ್',
        'ಸೇವಾ ಪೂರೈಕೆದಾರ',
        'ಇತರ'
      ],
      accountingNeeds: 'ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಅಗತ್ಯಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ...',
      gstinPending: 'GSTIN: ಬಾಕಿ ಇದೆ',
      whatsIncluded: "ಏನು ಒಳಗೊಂಡಿದೆ",
      getStartedToday: 'ಇಂದೇ ಪ್ರಾರಂಭಿಸಿ',
      chatWhatsapp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ',
      sendEnquiry: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
      relatedServices: 'ಸಂಬಂಧಿತ ಸೇವೆಗಳು',
      backToServices: 'ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
      loadingResources: 'ಸುರಕ್ಷಿತ ಸಂಪನ್ಮೂಲಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...',
    },
    servicePage: {
      badge: 'ಸೇವಾ ಶ್ರೇಷ್ಠತೆ',
      framework: 'ಅನುಸರಣೆ ಚೌಕಟ್ಟು',
      description: 'ನಾವು ಆಧುನಿಕ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ವಿಶೇಷ {{title}} ಪರಿಹಾರಗಳನ್ನು ಒದಗಿಸುತ್ತೇವೆ. ನಮ್ಮ ಕಾರ್ಯವಿಧಾನವು ತಂತ್ರಜ್ಞಾನ-ಚಾಲಿತ ದಕ್ಷತೆಯೊಂದಿಗೆ ಕಟ್ಟುನಿಟ್ಟಾದ ಅನುಸರಣೆ ಮಾನದಂಡಗಳನ್ನು ಸಂಯೋಜಿಸುತ್ತದೆ.',
      features: [
        { t: 'ತಜ್ಞರ ಆಡಿಟ್', d: 'ಹಿರಿಯ ತಜ್ಞರಿಂದ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟ ಫೈಲಿಂಗ್‌ಗಳು.' },
        { t: 'ಗಡುವು ಗ್ಯಾರಂಟಿ', d: 'ಶಾಸನಬದ್ಧ ಗಡುವುಗಳೊಂದಿಗೆ ಖಚಿತವಾದ ಅನುಸರಣೆ.' },
        { t: 'ಡಿಜಿಟಲ್ ವಾಲ್ಟ್', d: 'ಎಲ್ಲಾ ಹಣಕಾಸು ದಾಖಲೆಗಳ ಸುರಕ್ಷಿತ, ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಸಂಗ್ರಹಣೆ.' },
        { t: 'ಕಾರ್ಯತಂತ್ರದ ಸಲಹೆ', d: 'ಹಿರಿಯ ತೆರಿಗೆ ಸಲಹೆಗಾರರಿಗೆ ನೇರ ಪ್ರವೇಶ.' },
      ],
      ctaTitle: 'ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
      ctaText: 'ತಮ್ಮ ಕಾರ್ಯಾಚರಣೆ ಮತ್ತು ಅನುಸರಣೆಗಾಗಿ Byalance ಅನ್ನು ನಂಬುವ 200+ ವ್ಯವಹಾರಗಳೊಂದಿಗೆ ಸೇರಿ. ನಿಮ್ಮ ಸೇವಾ ಮಟ್ಟವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಲು ಆನ್‌ಬೋರ್ಡಿಂಗ್ ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
      ctaButton: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ',
    },
    serviceDetail: {
      accounting: {
        title: "ಅಕೌಂಟಿಂಗ್ ಮತ್ತು ಬುಕ್ಕೀಪಿಂಗ್",
        desc: "ನಿಖರವಾದ ಮತ್ತು ಸಮಯೋಚಿತ ಪುಸ್ತಕಗಳು ಪ್ರತಿಯೊಂದು ಆರೋಗ್ಯಕರ ವ್ಯವಹಾರದ ಅಡಿಪಾಯವಾಗಿದೆ. ನಾವು ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಅಕೌಂಟಿಂಗ್ ಜೀವನಚಕ್ರವನ್ನು ದೈನಂದಿನ ನಮೂದುಗಳಿಂದ ಹಿಡಿದು ವರ್ಷದ ಅಂತ್ಯದ ಮುಕ್ತಾಯದವರೆಗೆ ನಿರ್ವಹಿಸುತ್ತೇವೆ, ಇದರಿಂದ ನೀವು ಯಾವಾಗಲೂ ಸ್ಪಷ್ಟ ಹಣಕಾಸಿನ ಚಿತ್ರಣವನ್ನು ಹೊಂದಿರುತ್ತೀರಿ.",
        ctaDesc: "ಉಚಿತ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವ್ಯವಸ್ಥೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸೂಕ್ತ ಯೋಜನೆಯನ್ನು ನಾವು ಶಿಫಾರಸು ಮಾಡುತ್ತೇವೆ.",
        features: [
          "ಮಾರಾಟ, ಖರೀದಿ ಮತ್ತು ವೆಚ್ಚದ ನಮೂದುಗಳು",
          "ಬ್ಯಾಂಕ್ ಸಮನ್ವಯ (ಮಾಸಿಕ)",
          "ನಗದು ಪುಸ್ತಕ ಮತ್ತು ಪೆಟ್ಟಿ ಕ್ಯಾಶ್ ನಿರ್ವಹಣೆ",
          "ಜರ್ನಲ್ ಎಂಟ್ರಿಗಳು ಮತ್ತು ಸವಕಳಿ ವೇಳಾಪಟ್ಟಿಗಳು",
          "ಲೆಡ್ಜರ್ ಮತ್ತು ಮಾರಾಟಗಾರರ ಸಮನ್ವಯ",
          "ಟ್ರಯಲ್ ಬ್ಯಾಲೆನ್ಸ್, P&L ಮತ್ತು ಬ್ಯಾಲೆನ್ಸ್ ಶೀಟ್",
          "ಸ್ವೀಕೃತಿಗಳು ಮತ್ತು ಪಾವತಿಗಳ ಟ್ರ್ಯಾಕಿಂಗ್",
          "ಡೇಟಾ ಸೆಟಪ್, ಶುಚಿಗೊಳಿಸುವಿಕೆ ಮತ್ತು ವಲಸೆ",
          "ತಿಂಗಳ ಅಂತ್ಯದ ಮತ್ತು ವರ್ಷದ ಅಂತ್ಯದ ಮುಕ್ತಾಯ ಬೆಂಬಲ",
        ],
        whyTitle: "ಇದು ಏಕೆ ಮುಖ್ಯ?",
        whyDesc: "ನಿಖರವಾದ ಪುಸ್ತಕಗಳಿಲ್ಲದೆ, ನೀವು ಸರಿಯಾದ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗುವುದಿಲ್ಲ. ವಿಳಂಬವಾದ ಅಥವಾ ತಪ್ಪಾದ ಖಾತೆಗಳು ಎಂದರೆ ತೆರಿಗೆ ಕಡಿತಗಳು ಕೈತಪ್ಪುವುದು, ತಪ್ಪಾದ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ನಗದು ಹರಿವಿನ ಬಗ್ಗೆ ಅಸ್ಪಷ್ಟತೆ ಎಂದರ್ಥ. Byalance ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಪ್ರತಿ ತಿಂಗಳು ವ್ಯವಸ್ಥಿತವಾಗಿ ಇರಿಸುತ್ತದೆ, ಇದರಿಂದ ಯಾವುದೂ ತಪ್ಪಿಹೋಗುವುದಿಲ್ಲ.\n\nನಾವು Tally, Zoho Books, QuickBooks ಮತ್ತು Excel ಜೊತೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ, ನಿಮ್ಮ ತಂಡ ಈಗಾಗಲೇ ಬಳಸುವ ಸಾಫ್ಟ್‌ವೇರ್‌ಗೆ ಹೊಂದಿಕೊಳ್ಳುತ್ತೇವೆ. ನಿಮ್ಮ ಕೆಲಸದ ಹರಿವಿಗೆ ಯಾವುದೇ ಅಡ್ಡಿಯಾಗುವುದಿಲ್ಲ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಚಿಲ್ಲರೆ ಮತ್ತು ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಗಳು",
          "ಸ್ಟಾರ್ಟ್ಅಪ್‌ಗಳು ಮತ್ತು ಆರಂಭಿಕ ಹಂತದ ಕಂಪನಿಗಳು",
          "ಸೇವಾ ಪೂರೈಕೆದಾರರು ಮತ್ತು ಸಲಹೆಗಾರರು",
          "ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ಕೈಗಾರಿಕೆಗಳು (MSMEs)",
          "ಇ-ಕಾಮರ್ಸ್ ಮಾರಾಟಗಾರರು",
        ]
      },
      gst: {
        title: "ಜಿಎಸ್‌ಟಿ ಸೇವೆಗಳು",
        desc: "ಸರಕು ಮತ್ತು ಸೇವಾ ತೆರಿಗೆ (GST) ನಿಯಮಗಳೊಂದಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಅನುಸರಣೆಯಲ್ಲಿರಿ. ನೋಂದಣಿಯಿಂದ ಹಿಡಿದು ಮಾಸಿಕ/ವಾರ್ಷಿಕ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು ಸಮನ್ವಯದವರೆಗೆ, ನಾವು ನಿಮ್ಮ ಜಿಎಸ್‌ಟಿ ಜೀವನಚಕ್ರದ ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        ctaDesc: "ಉಚಿತ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಜಿಎಸ್‌ಟಿ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸ್ವಚ್ಛವಾದ ಅನುಸರಣಾ ಕ್ಯಾಲೆಂಡರ್ ಅನ್ನು ನಾವು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.",
        features: [
          "ಜಿಎಸ್‌ಟಿ ನೋಂದಣಿ (Regular & Composition)",
          "GSTR-1 ಫೈಲಿಂಗ್ (ಮಾಸಿಕ / ತ್ರೈಮಾಸಿಕ)",
          "GSTR-3B ಫೈಲಿಂಗ್ (ಮಾಸಿಕ)",
          "GSTR-9 ವಾರ್ಷಿಕ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್",
          "ಜಿಎಸ್‌ಟಿ ಇನ್‌ಪುಟ್ ಕ್ರೆಡಿಟ್ ಮ್ಯಾಚಿಂಗ್ (2B vs Books)",
          "ಇ-ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಇ-ವೇ ಬಿಲ್ ಅನುಸರಣೆ",
          "ಜಿಎಸ್‌ಟಿ ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ಸಮನ್ವಯ",
          "ವಿಳಂಬ ಶುಲ್ಕ ಮತ್ತು ದಂಡದ ಪರಿಹಾರ",
        ],
        whyTitle: "ಸಕಾಲಿಕ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್ ಏಕೆ ಮುಖ್ಯ?",
        whyDesc: "ತಡವಾದ ಅಥವಾ ತಪ್ಪಾದ ಜಿಎಸ್‌ಟಿ ಫೈಲಿಂಗ್‌ಗಳು ಪ್ರತಿ ರಿಟರ್ನ್‌ಗೆ ದಿನಕ್ಕೆ ₹200 ವರೆಗೆ ದಂಡವನ್ನು ಆಕರ್ಷಿಸುತ್ತವೆ ಮತ್ತು ನಿಮ್ಮ ಗ್ರಾಹಕರು ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ ಪಡೆಯುವುದನ್ನು ತಡೆಯಬಹುದು, ಇದರಿಂದ ವ್ಯಾಪಾರ ಸಂಬಂಧಗಳಿಗೆ ಹಾನಿಯಾಗಬಹುದು. Byalance ಪ್ರತಿ ಗಡುವಿನ ಮೊದಲು ನಿಮ್ಮ ರಿಟರ್ನ್ಸ್‌ಗಳನ್ನು ನಿಖರವಾಗಿ ಫೈಲ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಖರೀದಿ ದಾಖಲೆಗಳೊಂದಿಗೆ GSTR-2B ಅನ್ನು ಸಮನ್ವಯಗೊಳಿಸುತ್ತದೆ.\n\nಯಾವುದೂ ತಪ್ಪಿಹೋಗದಂತೆ ನಾವು ಜಿಎಸ್‌ಟಿಎನ್ ಪೋರ್ಟಲ್ ನೋಟಿಸ್‌ಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಸಹ ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತೇವೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "₹40 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಾರ್ಷಿಕ ವಹಿವಾಟು ಹೊಂದಿರುವ ವ್ಯವಹಾರಗಳು",
          "ಇ-ಕಾಮರ್ಸ್ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಮಾರಾಟಗಾರರು",
          "ರಫ್ತುದಾರರು ಮತ್ತು ಆಮದುದಾರರು",
          "ಜಿಎಸ್‌ಟಿ ಮಿತಿ ಮೀರಿದ ಸೇವಾ ಪೂರೈಕೆದಾರರು",
          "ಕಂಪೋಸಿಷನ್‌ನಿಂದ ರೆಗ್ಯುಲರ್ ಸ್ಕೀಮ್‌ಗೆ ಬದಲಾಗುವವರು",
        ]
      },
      itr: {
        title: "ಐಟಿಆರ್ ಸೇವೆಗಳು",
        desc: "ನಿಮ್ಮ ಆದಾಯ ತೆರಿಗೆ ರಿಟರ್ನ್ ಅನ್ನು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಫೈಲ್ ಮಾಡುವುದು ಕೇವಲ ಕಾನೂನು ಅವಶ್ಯಕತೆಯಲ್ಲ; ಇದು ಸಾಲಗಳು, ವೀಸಾಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ಟೆಂಡರ್‌ಗಳಿಗೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ. ಡಾಕ್ಯುಮೆಂಟ್ ಸಂಗ್ರಹಣೆಯಿಂದ ನೋಟಿಸ್ ಪ್ರತಿಕ್ರಿಯೆಗಳವರೆಗೆ ನಾವು ಎಲ್ಲವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        ctaDesc: "ನಿಮ್ಮ ಫಾರ್ಮ್ 16 ಅಥವಾ ಆದಾಯದ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಉಳಿದುದನ್ನು ನಾವು ನಿರ್ವಹಿಸಿ ಗಡುವಿನೊಳಗೆ ಫೈಲ್ ಮಾಡುತ್ತೇವೆ.",
        features: [
          "ಅನ್ವಯಿಸುವಿಕೆ ಪರಿಶೀಲನೆ (ಕಡ್ಡಾಯ ವರ್ಸಸ್ ಸ್ವಯಂಪ್ರೇರಿತ)",
          "ಪಾನ್-ಆಧಾರ್ ಲಿಂಕ್ ಮಾಡುವ ಪರಿಶೀಲನೆ",
          "ಒಟ್ಟು ಆದಾಯ ಮತ್ತು ತೆರಿಗೆ ಹೊಣೆಗಾರಿಕೆಯ ಲೆಕ್ಕಾಚಾರ",
          "ಫಾರ್ಮ್ 26AS, AIS ಮತ್ತು TIS ಪರಿಶೀಲನೆ",
          "ಆದಾಯ ಮತ್ತು ಕಡಿತ ದಾಖಲಾತಿ (Form 16, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು)",
          "ಸರಿಯಾದ ಐಟಿಆರ್ ಫಾರ್ಮ್ ಫೈಲಿಂಗ್ (ITR-1 ರಿಂದ ITR-7)",
          "ಪರಿಷ್ಕೃತ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್",
          "ನೋಟಿಸ್ ಮತ್ತು ಸ್ಕ್ರುಟಿನಿ ಬೆಂಬಲ (143(1), 139(9), 143(2) ಪ್ರತಿಕ್ರಿಯೆಗಳು)",
          "ತೆರಿಗೆ ಯೋಜನೆ ಮತ್ತು ಮುಂಗಡ ತೆರಿಗೆ ಸಲಹೆ",
        ],
        whyTitle: "ನಿಖರ ಐಟಿಆರ್ ಫೈಲಿಂಗ್ ಏಕೆ ಮುಖ್ಯ?",
        whyDesc: "ತಪ್ಪಾದ ಐಟಿಆರ್ ಫಾರ್ಮ್ ಅಥವಾ ತಪ್ಪಿದ ಶೆಡ್ಯೂಲ್ ಸೆಕ್ಷನ್ 139(9) ಅಡಿಯಲ್ಲಿ ದೋಷಪೂರಿತ ರಿಟರ್ನ್ ನೋಟಿಸ್‌ಗೆ ಕಾರಣವಾಗಬಹುದು, ಇದು ದಂಡ ಮತ್ತು ತೀವ್ರ ಪ್ರಕರಣಗಳಲ್ಲಿ ಕಾನೂನು ಕ್ರಮಕ್ಕೂ ದಾರಿ ಮಾಡಿಕೊಡಬಹುದು. ನಮ್ಮ ತಂಡವು ಫೈಲಿಂಗ್ ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ಆದಾಯವನ್ನು ಫಾರ್ಮ್ 26AS, AIS ಮತ್ತು ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳೊಂದಿಗೆ ಮ್ಯಾಚ್ ಮಾಡುತ್ತದೆ.\n\nನಿಮ್ಮ ತೆರಿಗೆ ಹೊರೆಯನ್ನು ಪ್ರತಿ ವರ್ಷ ಕಡಿಮೆ ಮಾಡಲು ನಾವು ಸೆಕ್ಷನ್ 80C, 80D, 80G, HRA ಮತ್ತು LTA ಅಡಿಯಲ್ಲಿ ಕಾನೂನುಬದ್ಧ ಕಡಿತಗಳ ಬಗ್ಗೆ ಸಲಹೆ ನೀಡುತ್ತೇವೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಸಂಬಳ ಪಡೆಯುವ ವ್ಯಕ್ತಿಗಳು (Form 16)",
          "ಸ್ವಯಂ ಉದ್ಯೋಗಿ ವೃತ್ತಿಪರರು (ವೈದ್ಯರು, ವಕೀಲರು, ಸಲಹೆಗಾರರು)",
          "ವ್ಯವಹಾರ ಮಾಲೀಕರು ಮತ್ತು ಪ್ರೊಪ್ರೈಟರ್‌ಗಳು",
          "ದೇಶೀಯ ಅಥವಾ ವಿದೇಶಿ ಆದಾಯ ಹೊಂದಿರುವ ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು",
          "HUF ಮತ್ತು ಪಾಲುದಾರಿಕೆ ಸಂಸ್ಥೆಗಳು",
          "ಕಂಪನಿಗಳು ಮತ್ತು LLPಗಳು",
        ]
      },
      tds: {
        title: "ಟಿಡಿಎಸ್ ಸೇವೆಗಳು",
        desc: "ಮೂಲದಲ್ಲಿ ಕಡಿತಗೊಳಿಸಿದ ತೆರಿಗೆ (TDS) ಯ ತಡೆರಹಿತ ನಿರ್ವಹಣೆ. ನಿಮ್ಮ ವ್ಯವಹಾರವು ಕಾನೂನಿನ ಚೌಕಟ್ಟಿನೊಳಗೆ ಇರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಾವು ಟಿಡಿಎಸ್ ಲೆಕ್ಕಾಚಾರ, ಅನುಸರಣೆ ಮತ್ತು ಫೈಲಿಂಗ್ ಅನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        ctaDesc: "ಉಚಿತ ಸಮಾಲೋಚನೆ ಬುಕ್ ಮಾಡಿ. ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಟಿಡಿಎಸ್ ಬಾಧ್ಯತೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಬಾಕಿ/ದೋಷಗಳನ್ನು ತಪ್ಪಿಸಲು ನಾವು ವ್ಯವಸ್ಥೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.",
        features: [
          "TAN ಅರ್ಜಿ",
          "ಫಾರ್ಮ್ 24Q, 26Q ಫೈಲಿಂಗ್",
          "ಮುಂಗಡ ತೆರಿಗೆ ಮತ್ತು ಚಲನ್ ನಿರ್ವಹಣೆ",
          "ಫಾರ್ಮ್ 16/16A ರಚನೆ",
          "ಟಿಡಿಎಸ್ ಡಿಫಾಲ್ಟ್ ಮತ್ತು ಡಿಮ್ಯಾಂಡ್ ಪರಿಹಾರ",
        ],
        whyTitle: "ಅನುಸರಣೆ ಮಾಡದಿರುವ ವೆಚ್ಚ",
        whyDesc: "ಟಿಡಿಎಸ್ ಲೋಪಗಳು ದುಬಾರಿ ಬಡ್ಡಿ ಶುಲ್ಕಗಳಿಗೆ (ತಿಂಗಳಿಗೆ 1.5% ವರೆಗೆ) ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ ಇಲಾಖೆಯಿಂದ ವೆಚ್ಚಗಳ ಅನರ್ಹತೆಗೆ ಕಾರಣವಾಗಬಹುದು. ನಮ್ಮ ವ್ಯವಸ್ಥಿತ ಟಿಡಿಎಸ್ ನಿರ್ವಹಣೆಯು ತಪ್ಪುಗಳಿಲ್ಲದೆ ಸಮಯೋಚಿತ ಚಲನ್ ಪಾವತಿ ಮತ್ತು ತ್ರೈಮಾಸಿಕ ರಿಟರ್ನ್ ಫೈಲಿಂಗ್ ಅನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.\n\nನಾವು ಸ್ವಯಂಚಾಲಿತ ಫಾರ್ಮ್ 16/16A ರಚನೆಯನ್ನು ಒದಗಿಸುತ್ತೇವೆ ಮತ್ತು ಯಾವುದೇ ಹಿಂದಿನ ಟಿಡಿಎಸ್ ಬಾಕಿಗಳನ್ನು ಪರಿಹರಿಸುತ್ತೇವೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಮಾರಾಟಗಾರರಿಗೆ ನಿಯಮಿತ ಪಾವತಿ ಮಾಡುವ ವ್ಯವಹಾರಗಳು",
          "ಪೇರೋಲ್ ಹೊಂದಿರುವ ಕಂಪನಿಗಳು",
          "ಬಾಡಿಗೆ ಪಾವತಿಸುವ ವಾಣಿಜ್ಯ ಬಾಡಿಗೆದಾರರು",
          "ಉಪ-ಗುತ್ತಿಗೆದಾರರಿಗೆ ಪಾವತಿ ಮಾಡುವ ವೃತ್ತಿಪರರು",
        ]
      },
      payroll: {
        title: "ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ",
        desc: "ಸಮಯೋಚಿತ ಮತ್ತು ನಿಖರವಾದ ಪೇರೋಲ್ ನಿರ್ವಹಣೆ. ಸಂಬಳದ ಲೆಕ್ಕಾಚಾರದಿಂದ ಹಿಡಿದು PF, ESI ಮತ್ತು ವೃತ್ತಿಪರ ತೆರಿಗೆಯಂತಹ ಶಾಸನಬದ್ಧ ಅನುಸರಣೆಗಳವರೆಗೆ ನಾವು ಎಲ್ಲವನ್ನೂ ನಿಖರತೆಯಿಂದ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        ctaDesc: "ನಿಮ್ಮ ಉದ್ಯೋಗಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು CTC ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಮೊದಲ ತಿಂಗಳಿನಿಂದಲೇ ನಾವು ನಿಮ್ಮ ಪೇರೋಲ್ ರಚನೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        features: [
          "ಉದ್ಯೋಗಿ ಮಾಸ್ಟರ್ ಡೇಟಾ ನಿರ್ವಹಣೆ",
          "ಸಂಬಳ ರಚನೆ ಮತ್ತು ಮಾಸಿಕ ಲೆಕ್ಕಾಚಾರಗಳು",
          "ನಿಖರವಾದ ಪೇ-ಸ್ಲಿಪ್‌ಗಳು ಮತ್ತು ಪೇರೋಲ್ ರಿಜಿಸ್ಟರ್",
          "ಸಂಬಳದ ಮೇಲೆ ಟಿಡಿಎಸ್ ಮತ್ತು ಫಾರ್ಮ್ 16/16A",
          "PF/ESI/PT/EDLI ನೋಂದಣಿ ಮತ್ತು ರಿಟರ್ನ್ ಫೈಲಿಂಗ್",
          "ಪೂರ್ಣ ಮತ್ತು ಅಂತಿಮ ಸೆಟಲ್ಮೆಂಟ್",
        ],
        whyTitle: "ಪೇರೋಲ್ ಔಟ್‌ಸೋರ್ಸ್ ಏಕೆ ಮಾಡಬೇಕು?",
        whyDesc: "ಪೇರೋಲ್ ತಪ್ಪುಗಳು ಉದ್ಯೋಗಿಗಳ ಅಸಮಾಧಾನಕ್ಕೆ ಮತ್ತು ಕಂಪನಿಗೆ ಕಾನೂನುಬದ್ಧ ಹೊಣೆಗಾರಿಕೆಗಳಿಗೆ ಕಾರಣವಾಗುತ್ತವೆ. Byalance ದೋಷರಹಿತ ಪೇ-ಸ್ಲಿಪ್‌ಗಳನ್ನು ನೀಡುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಾ ಸಂಕೀರ್ಣ ಅನುಸರಣಾ ಫೈಲಿಂಗ್‌ಗಳನ್ನು (PF, ESI, LWF) ನಿರ್ವಹಿಸುತ್ತದೆ.\n\nಪ್ರಸ್ತುತ ಕಾರ್ಮಿಕ ಕಾನೂನುಗಳಿಗೆ ಅನುಸಾರವಾಗಿ ನಿಮ್ಮ ಉದ್ಯೋಗಿಗಳಿಗೆ ನಿಮ್ಮ ಸಂಬಳ ರಚನೆಗಳು ತೆರಿಗೆ-ಸ್ನೇಹಿಯಾಗಿರುವುದನ್ನು ನಾವು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಬೆಳೆಯುತ್ತಿರುವ ತಂಡಗಳನ್ನು ಹೊಂದಿರುವ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
          "10+ ಉದ್ಯೋಗಿಗಳನ್ನು ಹೊಂದಿರುವ MSMEಗಳು",
          "ಔಟ್‌ಸೋರ್ಸ್ HR ಅನುಸರಣೆ ಅಗತ್ಯವಿರುವ ಕಂಪನಿಗಳು",
          "ಹಲವು ಸಿಬ್ಬಂದಿಗಳನ್ನು ಹೊಂದಿರುವ ಸಲಹೆಗಾರರು",
        ]
      },
      eor: {
        title: "ಎಂಪ್ಲಾಯರ್ ಆಫ್ ರೆಕಾರ್ಡ್ (EOR India)",
        desc: "ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸದೆ ಭಾರತದಲ್ಲಿ ಉದ್ಯೋಗಿಗಳನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಿಕೊಳ್ಳಿ. ಶೂನ್ಯ ಶಾಶ್ವತ ಸಂಸ್ಥೆಯ ಅಪಾಯದೊಂದಿಗೆ ನಾವು ಪೇರೋಲ್, PF, ESI, TDS ಮತ್ತು ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
        ctaDesc: "ನಿಮ್ಮ ನೇಮಕಾತಿ ಅಗತ್ಯಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. 3-5 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ನಾವು ನಿಮ್ಮ ತಂಡವನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ.",
        features: [
          "Byalance ಕಾರ್ಪೊರೇಟ್ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ 100% ಕಾನೂನುಬದ್ಧ ಒಪ್ಪಂದಗಳು",
          "ತಿಂಗಳಿಗೆ $89/ಉದ್ಯೋಗಿ ನಿಗದಿತ ಪಾರದರ್ಶಕ ಶುಲ್ಕ (USD ನಲ್ಲಿ)",
          "ಮಾಸಿಕ ಪೇರೋಲ್ ಲೆಕ್ಕಾಚಾರಗಳು ಮತ್ತು INR ನಲ್ಲಿ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ",
          "ಶಾಸನಬದ್ಧ PF, ESI ಮತ್ತು ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮಾಸಿಕ ಫೈಲಿಂಗ್‌ಗಳು",
          "ನಿಮ್ಮ ವಿದೇಶಿ ವ್ಯವಹಾರವನ್ನು ಸಹ-ಉದ್ಯೋಗ ಮತ್ತು ಶಾಶ್ವತ ತೆರಿಗೆ ಅಪಾಯಗಳಿಂದ ರಕ್ಷಿಸಿ",
          "ಗ್ರಾಹಕರು ಮತ್ತು ಉದ್ಯೋಗಿಗಳಿಗೆ ಮೀಸಲಾದ ವಾಟ್ಸಾಪ್ ಬೆಂಬಲ"
        ],
        whyTitle: "ಭಾರತೀಯ ನೇಮಕಾತಿಯನ್ನು ಹೊರಗುತ್ತಿಗೆ ಏಕೆ ನೀಡಬೇಕು?",
        whyDesc: "ಭಾರತೀಯ ಅಂಗಸಂಸ್ಥೆಯನ್ನು ಸ್ಥಾಪಿಸಲು ತಿಂಗಳುಗಳು, ಸಾವಿರಾರು ಡಾಲರ್‌ಗಳು ಬೇಕಾಗುತ್ತವೆ ಮತ್ತು ಶಾಶ್ವತ ನಿಯಂತ್ರಕ ಹೊರೆ ಸೃಷ್ಟಿಯಾಗುತ್ತದೆ. Byalance 3 ದಿನಗಳಲ್ಲಿ ನೇಮಕಾತಿ ಪ್ರಾರಂಭಿಸಲು ನಿಮಗೆ ಅವಕಾಶ ನೀಡುತ್ತದೆ. ನಮ್ಮ ಸಂಸ್ಥೆಯ ಮೂಲಕವೇ PF/ESI ನೋಂದಣಿ, ಮಾಸಿಕ ಚಲನ್‌ಗಳು, ತೆರಿಗೆ ಕಡಿತ (TDS) ಮತ್ತು ಉದ್ಯೋಗಿ ಸೆಟಲ್‌ಮೆಂಟ್‌ಗಳನ್ನು ನಾವು ನೇರವಾಗಿ ನಿರ್ವಹಿಸುತ್ತೇವೆ.\n\nನೀವು ಯಾವುದೇ ಅಡೆತಡೆಯಿಲ್ಲದೆ ನೇಮಕ ಮಾಡಿಕೊಳ್ಳಲು ಎಲ್ಲವೂ ಸಂಪೂರ್ಣವಾಗಿ ವ್ಯವಸ್ಥಿತ ಮತ್ತು ಕಾನೂನುಬದ್ಧವಾಗಿ ಪ್ರತ್ಯೇಕವಾಗಿರುತ್ತದೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಭಾರತದಲ್ಲಿ ಸಾಫ್ಟ್‌ವೇರ್ ಡೆವಲಪರ್‌ಗಳನ್ನು ನೇಮಿಸಿಕೊಳ್ಳುವ ವಿದೇಶಿ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು",
          "ಸ್ಥಳೀಯ ಸಿಬ್ಬಂದಿಯನ್ನು ನೇಮಿಸಿಕೊಳ್ಳುವ ರಿಮೋಟ್-ಫಸ್ಟ್ ಜಾಗತಿಕ ಕಂಪನಿಗಳು",
          "1-10 ಭಾರತೀಯ ಉದ್ಯೋಗಿಗಳನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಿಕೊಳ್ಳಲು ಬಯಸುವ ಸಣ್ಣ ಉದ್ದಿಮೆಗಳು",
          "ಡೆವಲಪ್‌ಮೆಂಟ್ ಅಥವಾ ಬೆಂಬಲವನ್ನು ಹೊರಗುತ್ತಿಗೆ ನೀಡುವ ಜಾಗತಿಕ ಏಜೆನ್ಸಿಗಳು"
        ]
      },
      procurement: {
        title: "ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ",
        desc: "Byalance ತನ್ನದೇ ಆದ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ, ಕಸ್ಟಮ್ಸ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಪಾರದರ್ಶಕ ಶುಲ್ಕದೊಂದಿಗೆ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, ಆರ್‌ಎಂಡಿ ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಸಣ್ಣ ವ್ಯವಹಾರಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ.",
        ctaDesc: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಳ್ಳಿ. ನಾವು ನಿಮಗೆ INR ನಲ್ಲಿ ಸಂಪೂರ್ಣ ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ಕೋಟ್ ಕಳುಹಿಸುತ್ತೇವೆ.",
        features: [
          "ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರ ಮೂಲ ಮತ್ತು RFQ ನಿರ್ವಹಣೆ",
          "ಅಂತರರಾಷ್ಟ್ರೀಯ ಪೂರೈಕೆದಾರರ ಫೊರೆಕ್ಸ್ (Forex) ಪಾವತಿಗಳು",
          "ಆಮದು ದಾಖಲೆಗಳು ಮತ್ತು HSN ವರ್ಗೀಕರಣ",
          "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ಅಂದಾಜು ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಅನುಸರಣೆ",
          "DHL / FedEx / UPS ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಸಮನ್ವಯ",
          "ಆಮದು ಸುಂಕ ನಿರ್ವಹಣೆ ಮತ್ತು ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ನಿರ್ವಹಣೆ",
          "ಜಿಎಸ್‌ಟಿ ದಾಖಲೆಗಳು ಮತ್ತು ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್",
          "ಭಾರತದಾದ್ಯಂತ ಮನೆಬಾಗಿಲಿಗೆ ವಿತರಣೆ"
        ],
        whyTitle: "ಜಾಗತಿಕ ಖರೀದಿಯನ್ನು ಹೊರಗುತ್ತಿಗೆ ಏಕೆ ನೀಡಬೇಕು?",
        whyDesc: "ಭಾರತಕ್ಕೆ ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್, ಬಿಡಿಭಾಗಗಳು ಅಥವಾ ವಿಶೇಷ ಉಪಕರಣಗಳನ್ನು ಆಮದು ಮಾಡಿಕೊಳ್ಳುವುದು ಸಂಕೀರ್ಣ ಕಸ್ಟಮ್ಸ್ ಘೋಷಣೆಗಳು, HSN ವರ್ಗೀಕರಣ, ಫೊರೆಕ್ಸ್ ಪಾವತಿಗಳು, ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ಫೈಲಿಂಗ್‌ಗಳು ಮತ್ತು DHL ಅಥವಾ FedEx ನಂತಹ ಕ್ಯಾರಿಯರ್‌ಗಳೊಂದಿಗೆ ಸಾರಿಗೆ ಸಮಸ್ಯೆಗಳನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ. Byalance ನಿಮ್ಮ ಮೀಸಲಾದ ಆಮದು ಮತ್ತು ಖರೀದಿ ಕಾರ್ಯಾಚರಣೆ ತಂಡವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ, ತಡೆರಹಿತ ಕ್ಲಿಯರೆನ್ಸ್ ಖಚಿತಪಡಿಸುತ್ತದೆ ಮತ್ತು ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್‌ಗಾಗಿ ಮಾನ್ಯ ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತದೆ.",
        whoTitle: "ಇದು ಯಾರಿಗೆ?",
        whoItems: [
          "ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ನಾವೀನ್ಯಕಾರರು",
          "ಆರ್‌ಎಂಡಿ ಲ್ಯಾಬ್‌ಗಳು ಮತ್ತು ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿ ಕೇಂದ್ರಗಳು",
          "ರೋಬೋಟಿಕ್ಸ್ ಮತ್ತು ಮೆಕಾಟ್ರಾನಿಕ್ಸ್ ಕಂಪನಿಗಳು",
          "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ತಯಾರಕರು ಮತ್ತು ಅಸೆಂಬ್ಲರ್‌ಗಳು",
          "ಔದ್ಯೋಗಿಕ ಆಟೊಮೇಷನ್ ಕಂಪನಿಗಳು",
          "ವಿಶ್ವವಿದ್ಯಾನಿಲಯಗಳು ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡಗಳು",
          "ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ವ್ಯವಹಾರಗಳು (MSMEs)"
        ]
      }
    }
  },
  te: {
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      services: 'సేవలు',
      pricing: 'ధరలు',
      contact: 'సంప్రదించండి',
      procureOverview: 'అవలోకనం',
      procureWhatWeImport: 'మేము ఏమి దిగుమతి చేస్తాము',
      procureLandedCost: 'ల్యాండెడ్ ఖర్చు',
      procureLandedCostFull: 'ల్యాండెడ్ ఖర్చు వివరణ',
      procureHowItWorks: 'ఇది ఎలా పనిచేస్తుంది',
      procureFaqs: 'ప్రశ్నోత్తరాలు',
      procureMainWebsite: 'ప్రధాన వెబ్‌సైట్',
      selectLanguage: 'భాషను ఎంచుకోండి',
      whatsappButton: 'వాట్సాప్',
      brandHome: 'Byalance హోమ్',
      toggleMenu: 'మెనూ టోగుల్ చేయండి',
    },
    hero: {
      subtitle: 'సమ్మతిని సరళీకృతం చేయడం, వృద్ధిని పెంచడం.',
      description: 'అకౌంటింగ్, ట్యాక్స్, పేరోల్ మరియు EOR సమ్మతి మద్దతుతో ఎండ్-టు-ఎండ్ గ్లోబల్ ప్రొక్యూర్మెంట్ & దిగుమతి సమ్మతి.',
      bookConsultation: 'ఉచిత సంప్రదింపు బుక్ చేయండి',
      whatsappNow: 'వాట్సాప్ చేయండి',
    },
    sections: {
      pricing: 'సాధారణ, పారదర్శక ధరలు',
      pricingSubtitle: 'మీ వ్యాపార అవసరాలకు సరిపోయే ప్లాన్‌ను ఎంచుకోండి. సరళమైనది, స్పష్టమైనది మరియు సమర్థవంతమైనది.',
    },
    about: {
      badge: 'ఆపరేషనల్ ఎక్సలెన్స్',
      title: 'Byalance ప్రమాణం',
      p1: 'Byalance అనేది భారతదేశంలోని మెట్రో కేంద్రాలు మరియు ఎదుగుతున్న వాణిజ్య కారిడార్లలో నూతన ఆవిష్కరణలను నడిపించే హార్డ్‌వేర్ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, తయారీదారులు మరియు అభివృద్ధి చెందుతున్న వ్యాపారాల కోసం నిర్మించబడిన ఆధునిక గ్లోబల్ ప్రోక్యూర్మెంట్, దిగుమతి సమ్మతి మరియు ఆపరేషన్స్ భాగస్వామి.',
      p2: 'మేము సంక్లిష్టమైన కస్టమ్స్ మరియు నియంత్రణ నిబంధనలు అలాగే వేగవంతమైన ఆపరేషన్ల మధ్య అంతరాన్ని తొలగిస్తాము. గ్లోబల్ హార్డ్‌వేర్ ప్రోక్యూర్మెంట్ & దిగుమతి కంప్లైయన్స్ నుండి సహాయక బుక్ కీపింగ్, జీఎస్టీ, టీడీఎస్, పేరోల్ మరియు ఎంప్లాయర్ ఆఫ్ రికార్డ్ (EOR India) వరకు, Byalance పాతకాలపు భారం లేకుండా పూర్తి కార్యాచరణ ఖచ్చితత్వాన్ని అందిస్తుంది.',
      missionBadge: 'మా మిషన్',
      missionTitle: 'వృద్ధి మరియు కంప్లైన్స్‌ను అనుసంధానించడం',
      missionText: '"భారతదేశంలో మరియు ప్రపంచవ్యాప్తంగా ప్రతి వ్యాపారానికి కంప్లైన్స్‌ను సరళీకృతం చేయడం మరియు వృద్ధికి శక్తినివ్వడం."',
      stats: {
        trusted: 'నమ్మకమైన భాగస్వామి',
        trustedText: 'పారదర్శకత మరియు సంపూర్ణ నియంత్రణ కంప్లైన్స్ ఆధారంగా మా క్లయింట్లతో దీర్ఘకాలిక భాగస్వామ్యాలను నిర్మించడం.',
        growth: 'వృద్ధి కేంద్రిత',
        growthText: 'మొదటి హార్డ్‌వేర్ ప్రోటోటైప్ సోర్సింగ్ నుండి బహుళ-రాష్ట్ర వాణిజ్య కార్యకలాపాల వరకు ప్రతి దశలోనూ వ్యాపారాలకు మద్దతు ఇవ్వడం.',
        timely: 'సమయానుకూల నిర్వహణ',
        timelyText: 'ఎలాంటి ఆపరేషనల్ అంతరాయాలు లేకుండా కస్టమ్స్ క్లియరెన్స్‌లు మరియు అన్ని రకాల నిబంధనల గడువులను పూర్తి చేయడం.',
      }
    },
    services: {
      title: 'మా ఎగ్జిక్యూటివ్ ఆపరేషన్స్ & సేవలు',
      description: 'ప్రధానంగా గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి సమ్మతి, జీఎస్టీ, అకౌంటింగ్, ట్యాక్స్, పేరోల్ మరియు EOR సేవల మద్దతుతో',
      items: [
        { 
          title: 'కొనుగోలు & దిగుమతి నిబంధనల పాటింపు', 
          text: 'మీ అవుట్‌సోర్స్ గ్లోబల్ ప్రోక్యూర్మెంట్ & ఇంపోర్ట్ టీమ్. ఎండ్-టు-ఎండ్ ఇంపోర్ట్ కంప్లయన్స్ మరియు జీఎస్టీ టాక్స్ ఇన్వాయిస్‌తో ప్రపంచవ్యాప్తంగా ఉత్పత్తులను కొనుగోలు చేయడానికి మేము భారతీయ స్టార్టప్‌లు, ఆర్ అండ్ డి ల్యాబ్‌లు మరియు సంస్థలకు సహాయం చేస్తాము.',
          features: [
            'గ్లోబల్ సప్లయర్ సోర్సింగ్ & RFQ మేనేజ్‌మెంట్',
            'అంతర్జాతీయ సరఫరాదారుల ఫారెక్స్ (Forex) చెల్లింపులు',
            'దిగుమతి డాక్యుమెంటేషన్ & HSN వర్గీకరణ',
            'కస్టమ్స్ క్లియరెన్స్ & డ్యూటీ నిర్వహణ',
            'DHL / FedEx / UPS ఎక్స్‌ప్రెస్ కోఆర్డినేషన్',
            'జీఎస్టీ టాక్స్ ఇన్వాయిస్‌తో దేశీయ డోర్‌స్టెప్ డెలివరీ'
          ],
          details: {
            desc: "Byalance తన స్వంత వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేస్తుంది, కస్టమ్స్ క్లియరెన్స్ పూర్తి చేసి, పారదర్శక ఫీజుతో భారతీయ స్టార్టప్‌లు, ఆర్‌అండ్‌డి ల్యాబ్‌లు, తయారీదారులు మరియు MSMEలకు డెలివరీ చేస్తుంది. కస్టమర్లు సప్లయర్లు, కొరియర్లు, కస్టమ్స్ లేదా దిగుమతి పేపర్‌వర్క్‌తో వ్యవహరించాల్సిన అవసరం లేదు. వారు కేవలం ప్రొడక్ట్ లింక్ పంపితే చాలు, మేము అన్నీ చూసుకుంటాము.",
            whyTitle: "గ్లోబల్ ప్రొక్యూర్మెంట్‌ను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
            whyDesc: "భారతదేశంలోకి ఎలక్ట్రానిక్స్, విడిభాగాలు లేదా ప్రత్యేక పరికరాలను దిగుమతి చేసుకోవడం అంటే సంక్లిష్టమైన కస్టమ్స్ డిక్లరేషన్లు, HSN వర్గీకరణ, ఫారెక్స్ చెల్లింపులు, బిల్ ఆఫ్ ఎంట్రీ ఫైలింగ్‌లు మరియు DHL లేదా FedEx వంటి కొరియర్‌లతో లాజిస్టిక్స్ సమస్యలతో కూడుకున్నది. Byalance మీ అంకితమైన దిగుమతి మరియు కొనుగోలు బృందంగా పనిచేసి, సజావుగా క్లియరెన్స్ పూర్తి చేసి ఇన్‌పుట్ టాక్స్ క్రెడిట్ కోసం చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో నేరుగా మీ వద్దకు డెలివరీ చేస్తుంది.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "స్టార్టప్‌లు & హార్డ్‌వేర్ ఆవిష్కర్తలు",
              "R&D ల్యాబ్‌లు & ప్రోడక్ట్ డెవలప్‌మెంట్ సెంటర్‌లు",
              "రోబోటిక్స్ & మెకాట్రానిక్స్ కంపెనీలు",
              "ఎలక్ట్రానిక్స్ తయారీదారులు & అసెంబ్లర్లు",
              "ఇండస్ట్రియల్ ఆటోమేషన్ & ఇంజనీరింగ్ సంస్థలు",
              "యూనివర్సిటీలు & అకడమిక్ రీసెర్చ్ ల్యాబ్‌లు",
              "ప్రోటోటైప్‌లు లేదా విడిభాగాలను దిగుమతి చేసే MSMEలు"
            ]
          }
        },
        { 
          title: 'అకౌంటింగ్ & బుక్ కీపింగ్', 
          text: 'మీ రికార్డులను ఖచ్చితంగా మరియు తాజాగా ఉంచడానికి సమగ్ర అకౌంటింగ్ సేవలు.',
          features: [
            'సేల్స్, పర్చేజ్, ఎక్స్‌పెన్స్ ఎంట్రీలు',
            'బ్యాంక్ రికన్సిలియేషన్',
            'క్యాష్ బుక్ మెయింటెనెన్స్',
            'జర్నల్ ఎంట్రీలు & డిప్రిసియేషన్',
            'లెడ్జర్స్/వెండర్స్ రికన్సిలియేషన్',
            'ట్రయల్ బ్యాలెన్స్, P&L, బ్యాలెన్స్ షీట్',
            'రిసీవబుల్స్ & పేయబుల్స్ ట్రాకింగ్',
            'డేటా సెటప్ & క్లీనప్',
            'నెలవారీ & వార్షిక క్లోజింగ్ సపోర్ట్'
          ],
          details: {
            desc: "ఖచ్చితమైన మరియు సమయానుకూలమైన అకౌంటింగ్ రికార్డులు ప్రతి ఆరోగ్యకరమైన వ్యాపారానికి పునాది. మేము మీ పూర్తి అకౌంటింగ్ జీవితచక్రాన్ని, రోజువారీ ఎంట్రీల నుండి సంవత్సరం ముగింపు వరకు నిర్వహిస్తాము, తద్వారా మీరు ఎల్లప్పుడూ స్పష్టమైన ఆర్థిక చిత్రాన్ని కలిగి ఉంటారు.",
            whyTitle: "అకౌంటింగ్ ఎందుకు ముఖ్యం?",
            whyDesc: "ఖచ్చితమైన బుక్ కీపింగ్ లేకపోతే, మీ వ్యాపార పరిస్థితిపై మీకు స్పష్టత ఉండదు. ఆలస్యమైన లేదా తప్పు అకౌంట్స్ వల్ల పన్ను తగ్గింపులు కోల్పోవడం, తప్పుడు జీఎస్టీ ఫైలింగ్ మరియు నగదు ప్రవాహం (cash flow) పై స్పష్టత లేకపోవడానికి దారితీస్తుంది. ఏదీ తప్పిపోకుండా ఉండటానికి Byalance మీ రికార్డులను ప్రతి నెలా క్రమపద్ధతిలో ఉంచుతుంది.\n\nమేము Tally, Zoho Books, QuickBooks మరియు Excel తో పనిచేస్తాము, మీ టీమ్ ఇప్పటికే వాడుతున్న వాటితోనే కలిసి పనిచేస్తాము. మీ పని విధానానికి ఎలాంటి ఆటంకం ఉండదు.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "రిటైల్ మరియు ట్రేడింగ్ వ్యాపారాలు",
              "స్టార్టప్‌లు మరియు ప్రారంభ దశ కంపెనీలు",
              "సర్వీస్ ప్రొవైడర్లు మరియు కన్సల్టెంట్లు",
              "MSMEలు మరియు చిన్న తయారీదారులు",
              "ఈ-కామర్స్ విక్రేతలు"
            ]
          }
        },
        { 
          title: 'ఐటీఆర్ సేవలు', 
          text: 'వ్యక్తులు మరియు వ్యాపారాల కోసం నిపుణుల ఐటీఆర్ ఫైలింగ్ సేవలు.',
          features: [
            'వర్తించే పరిశీలన (తప్పనిసరి/స్వచ్ఛంద)',
            'పాన్-ఆధార్ లింకింగ్ వెరిఫికేషన్',
            'మొత్తం ఆదాయం & పన్ను లెక్కింపు',
            'ఫారమ్ 26AS, AIS & TIS రివ్యూ',
            'సరైన ఐటీఆర్ ఫారమ్ ఫైలింగ్ (ITR-1 నుండి ITR-7)',
            'నోటీసు & విచారణ మద్దతు'
          ],
          details: {
            desc: "మీ ఆదాయపు పన్ను రిటర్న్ (ITR) ను సమయానికి మరియు ఖచ్చితంగా ఫైల్ చేయడం కేవలం చట్టపరమైన అవసరం మాత్రమే కాదు; ఇది రుణాలు, వీసాలు మరియు ప్రభుత్వ టెండర్లకు దారి తీస్తుంది. డాక్యుమెంట్ల సేకరణ నుండి నోటీసుల సమాధానాల వరకు మేము ప్రతిదీ నిర్వహిస్తాము.",
            whyTitle: "ఖచ్చితమైన ఐటీఆర్ ఫైలింగ్ ఎందుకు ముఖ్యం?",
            whyDesc: "తప్పుడు ఐటీఆర్ ఫారమ్ లేదా తప్పిపోయిన షెడ్యూల్ సెక్షన్ 139(9) కింద లోపభూయిష్ట రిటర్న్ నోటీసుకు దారితీయవచ్చు, దీనివల్ల జరిమానాలు మరియు తీవ్రమైన సందర్భాల్లో విచారణ కూడా ఎదుర్కోవలసి రావచ్చు. ఫైలింగ్ చేయడానికి ముందే మా బృందం మీ ఆదాయాన్ని ఫారమ్ 26AS, AIS మరియు బ్యాంక్ స్టేట్‌మెంట్‌లతో సరిపోలుస్తుంది.\n\nప్రతి సంవత్సరం మీ పన్ను భారాన్ని తగ్గించడానికి మేము సెక్షన్లు 80C, 80D, 80G, HRA మరియు LTA కింద చట్టబద్ధమైన పన్ను తగ్గింపుల గురించి కూడా సలహా ఇస్తాము.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "జీతాలు తీసుకునే వ్యక్తులు (Form 16 హోల్డర్స్)",
              "స్వయం ఉపాధి నిపుణులు (వైద్యులు, లాయర్లు, కన్సల్టెంట్లు)",
              "వ్యాపార యజమానులు మరియు ప్రొప్రైటర్లు",
              "దేశీయ లేదా విదేశీ ఆదాయం ఉన్న ఫ్రీలాన్సర్లు",
              "భాగస్వామ్య సంస్థలు మరియు HUFలు",
              "కంపెనీలు మరియు LLPలు"
            ]
          }
        },
        { 
          title: 'జీఎస్టీ సేవలు', 
          text: 'మీ వ్యాపారాన్ని పన్ను-కంప్లైంట్‌గా ఉంచడానికి పూర్తి జీఎస్టీ సేవలు.',
          features: [
            'జీఎస్టీ రిజిస్ట్రేషన్',
            'GSTR-1, 3B, 9 ఫైలింగ్',
            'జీఎస్టీ ఇన్‌పుట్ క్రెడిట్ మ్యాచింగ్',
            'ఈ-ఇన్వాయిస్ & ఈ-వే బిల్ కంప్లయెన్స్',
            'లేట్ ఫీజు మరియు పెనాల్టీ పరిష్కారం'
          ],
          details: {
            desc: "వస్తు మరియు సేవల పన్ను (GST) నిబంధనలతో పూర్తి కంప్లైంట్‌లో ఉండండి. రిజిస్ట్రేషన్ నుండి నెలవారీ/వార్షిక ఫైలింగ్ మరియు రికన్సిలియేషన్ వరకు, మేము మీ జీఎస్టీ జీవితచక్రంలోని ప్రతి అంశాన్ని నిర్వహిస్తాము.",
            whyTitle: "సమయానుకూల జీఎస్టీ ఫైలింగ్ ఎందుకు ముఖ్యం?",
            whyDesc: "ఆలస్యమైన లేదా తప్పుడు జీఎస్టీ ఫైలింగ్‌ల వల్ల ప్రతి రిటర్న్‌కు రోజుకు ₹200 వరకు జరిమానా పడవచ్చు మరియు మీ కస్టమర్లు ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ పొందకుండా అడ్డుకుని వ్యాపార సంబంధాలను దెబ్బతీయవచ్చు. Byalance ప్రతి గడువు కంటే ముందే మీ రిటర్న్స్‌ను ఖచ్చితంగా ఫైల్ చేస్తుంది మరియు ప్రతి నెలా కొనుగోలు రికార్డులతో GSTR-2B ను సరిపోలుస్తుంది.\n\nఏదీ తప్పిపోకుండా మేము జీఎస్టీఎన్ (GSTN) పోర్టల్ నోటీసులు మరియు సలహాలను కూడా ట్రాక్ చేస్తాము.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "వార్షిక టర్నోవర్ ₹40 లక్షల కంటే ఎక్కువ ఉన్న వ్యాపారాలు",
              "ఈ-కామర్స్ విక్రేతలు & మార్కెట్‌ప్లేస్ వెండర్లు",
              "ఎగుమతిదారులు & దిగుమతిదారులు",
              "జీఎస్టీ పరిమితి దాటిన సర్వీస్ ప్రొవైడర్లు",
              "కంపోజిషన్ నుండి రెగ్యులర్ స్కీమ్‌కు మారే వ్యాపారాలు"
            ]
          }
        },
        { 
          title: 'టీడీఎస్ సేవలు', 
          text: 'మీ వ్యాపారం కోసం సమగ్ర టీడీఎస్ నిర్వహణ మరియు ఫైలింగ్ సేవలు.',
          features: [
            'టాన్ (TAN) అప్లికేషన్',
            'ఫారమ్ 24Q, 26Q ఫైలింగ్',
            'అడ్వాన్స్ టాక్స్ & చలాన్ మేనేజ్‌మెంట్',
            'ఫారమ్ 16/16A జనరేషన్',
            'టీడీఎస్ డిఫాల్ట్ & డిమాండ్ పరిష్కారం'
          ],
          details: {
            desc: "మూలం వద్ద పన్ను కోత (TDS) యొక్క సులభతర నిర్వహణ. మీ వ్యాపారం చట్టబద్ధంగా ఉండేలా మేము టీడీఎస్ లెక్కింపు, సమ్మతి మరియు ఫైలింగ్‌ను నిర్వహిస్తాము.",
            whyTitle: "కంప్లైన్స్ లేకపోతే జరిగే నష్టం",
            whyDesc: "టీడీఎస్ లోపాల వల్ల ఖరీదైన వడ్డీ ఛార్జీలు (నెలకు 1.5% వరకు) మరియు ఆదాయపు పన్ను శాఖ ద్వారా ఖర్చుల తిరస్కరణకు దారితీయవచ్చు. మా క్రమబద్ధమైన టీడీఎస్ నిర్వహణ ఎటువంటి లోపాలు లేకుండా సకాలంలో చలాన్ చెల్లింపులు మరియు త్రైమాసిక రిటర్న్ ఫైలింగ్‌లను నిర్ధారిస్తుంది.\n\nమేము ఆటోమేటెడ్ ఫారమ్ 16/16A జనరేషన్‌ను అందిస్తాము మరియు గత TDS బకాయిలను పరిష్కరిస్తాము.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "వెండర్లకు క్రమం తప్పకుండా చెల్లింపులు చేసే వ్యాపారాలు",
              "పేరోల్ ఉన్న కంపెనీలు",
              "అద్దె చెల్లించే వాణిజ్య అద్దెదారులు",
              "సబ్-కాంట్రాక్టర్ చెల్లింపులు చేసే నిపుణులు"
            ]
          }
        },
        { 
          title: 'పేరోల్ సేవలు', 
          text: 'ఖచ్చితమైన లెక్కలు మరియు చట్టబద్ధమైన నియమాల పాటింపుతో పూర్తి పేరోల్ నిర్వహణ.',
          features: [
            'ఉద్యోగి మాస్టర్ డేటా మేనేజ్‌మెంట్',
            'శాలరీ స్ట్రక్చరింగ్ & మంత్లీ కాలిక్యులేషన్స్',
            'ఖచ్చితమైన పే-స్లిప్స్ & పేరోల్ రిజిస్టర్',
            'శాలరీపై టీడీఎస్ & ఫారమ్ 16/16A',
            'PF/ESI/PT/EDLI రిజిస్ట్రేషన్ & రిటర్న్ ఫైలింగ్',
            'పూర్తి & తుది సెటిల్‌మెంట్'
          ],
          details: {
            desc: "సమయానుకూలమైన మరియు ఖచ్చితమైన పేరోల్ నిర్వహణ. జీతాల లెక్కింపు నుండి PF, ESI మరియు ప్రొఫెషనల్ టాక్స్ వంటి చట్టబద్ధమైన సమ్మతుల వరకు, మేము ప్రతిదీ ఖచ్చితత్వంతో నిర్వహిస్తాము.",
            whyTitle: "పేరోల్‌ను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
            whyDesc: "పేరోల్ లోపాలు ఉద్యోగులలో అసంతృప్తికి మరియు కంపెనీకి చట్టపరమైన బాధ్యతలకు దారితీస్తాయి. Byalance లోపాలు లేని పే-స్లిప్‌లను అందిస్తుంది మరియు అన్ని సంక్లిష్ట సమ్మతి ఫైలింగ్‌లను (PF, ESI, LWF) నిర్వహిస్తుంది.\n\nప్రస్తుత కార్మిక చట్టాలకు అనుగుణంగా ఉంటూనే మీ ఉద్యోగులకు పన్ను ప్రయోజనం కలిగేలా మీ జీతాల నిర్మాణం ఉండేలా మేము చూస్తాము.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "పెరుగుతున్న బృందాలు ఉన్న స్టార్టప్‌లు",
              "10+ ఉద్యోగులు ఉన్న MSMEలు",
              "అవుట్‌సోర్స్డ్ HR సమ్మతి అవసరమైన కంపెనీలు",
              "పలువురు సిబ్బంది ఉన్న కన్సల్టెంట్లు"
            ]
          }
        },
        { 
          title: 'ఎంప్లాయర్ ఆఫ్ రికార్డ్ (EOR India)', 
          text: 'భారతదేశంలో స్థానిక సంస్థను స్థాపించకుండా చట్టబద్ధంగా ఉద్యోగులను నియమించుకోండి. శాలరీ, పిఎఫ్, ఈఎస్ఐ, టీడీఎస్ మరియు ఉపాధి ఒప్పందాలను మేము నిర్వహిస్తాము.',
          features: [
            'Byalance కార్పొరేట్ కోడ్ కింద 100% చట్టబద్ధమైన ఒప్పందాలు',
            'ప్రతి ఉద్యోగికి నెలవారీ $89 ఫ్లాట్ ఫీజు (USD లో బిల్ చేయబడుతుంది)',
            'నెలవారీ శాలరీ లెక్కింపులు మరియు ఐఎన్‌ఆర్ (INR) లో నేరుగా బ్యాంక్ బదిలీ',
            'పిఎఫ్, ఈఎస్ఐ మరియు ప్రొఫెషనల్ టాక్స్ నెలవారీ ఫైలింగ్',
            'విదేశీ వ్యాపారాన్ని స్థానిక పన్ను మరియు ఉపాధి చట్టాల నుండి రక్షించండి',
            'క్లయింట్లు మరియు ఉద్యోగుల కోసం ప్రత్యేక వాట్సాప్ మద్దతు'
          ],
          details: {
            desc: "భారతదేశంలో రిమోట్ డెవలపర్లు, డిజైనర్లు లేదా సపోర్ట్ టీమ్‌లను నియమించుకోవడం ద్వారా మీ గ్లోబల్ ఉనికిని విస్తరించండి. స్థానిక కార్మిక చట్టాలకు పూర్తిగా లోబడి మేము చట్టబద్ధమైన యజమాని పాత్రను నిర్వహిస్తాము.",
            whyTitle: "భారతీయ నియామకాలను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
            whyDesc: "భారతీయ అనుబంధ సంస్థను (subsidiary) ఏర్పాటు చేయడానికి నెలల సమయం, వేలాది డాలర్లు ఖర్చవుతాయి మరియు శాశ్వత నియంత్రణ భారం ఏర్పడుతుంది. Byalance మీకు 3 రోజుల్లో నియామకాలను ప్రారంభించడానికి అనుమతిస్తుంది. మేము మా సంస్థ ద్వారా నేరుగా PF/ESI రిజిస్ట్రేషన్, నెలవారీ చలానాలు, పన్ను మినహాయింపులు (TDS) మరియు ఉద్యోగుల సెటిల్‌మెంట్లను నిర్వహిస్తాము.\n\nమీరు ఎలాంటి ఆటంకం లేకుండా నియామకాలు జరిపేలా అన్నీ పూర్తిగా క్రమబద్ధీకరించబడి మరియు చట్టపరంగా వేరుగా ఉంటాయి.",
            whoTitle: "ఇది ఎవరి కోసం?",
            whoItems: [
              "భారతదేశంలో సాఫ్ట్‌వేర్ డెవలపర్‌లను నియమించుకునే విదేశీ స్టార్టప్‌లు",
              "స్థానిక సిబ్బందిని నియమించుకునే రిమోట్-ఫస్ట్ గ్లోబల్ కంపెనీలు",
              "1-10 మంది భారతీయ ఉద్యోగులను చట్టబద్ధంగా నియమించుకోవాలనుకునే చిన్న వ్యాపారాలు",
              "డెవలప్‌మెంట్ లేదా సపోర్ట్ అవుట్‌సోర్సింగ్ చేసే గ్లోబల్ ఏజెన్సీలు"
            ]
          }
        }
      ],
      keyDeliverables: 'ప్రధాన అంశాలు & పరిధి',
      deliverablesScope: 'అందించే సేవలు & పరిధి',
      serviceDetails: 'సేవ వివరాలు',
      fullDetails: 'పూర్తి వివరాలు',
      ctaTitle: 'కస్టమ్ ప్రొక్యూర్మెంట్ & సమ్మతి వర్క్‌ఫ్లోలు',
      ctaText: 'మీ నిర్దిష్ట వ్యాపార అవసరాల కోసం రూపొందించిన గ్లోబల్ సోర్సింగ్, దిగుమతి క్లియరెన్స్ లేదా సహాయక అకౌంటింగ్ మరియు సమ్మతి ఫ్రేమ్‌వర్క్ అవసరమా? ప్రత్యేక వ్యాపార పరిష్కారాల కోసం నేరుగా మమ్మల్ని సంప్రదించండి.',
      ctaButton: 'నేరుగా సంప్రదించండి',
    },
    features: {
      title: 'BYALANCE ను ఎందుకు ఎంచుకోవాలి?',
      description: 'భారతదేశవ్యాప్తంగా ఉన్న స్టార్టప్‌లు, ల్యాబ్‌లు మరియు అభివృద్ధి చెందుతున్న వ్యాపారాల కోసం ప్రత్యేకంగా రూపొందించిన గ్లోబల్ ప్రొక్యూర్మెంట్, కస్టమ్స్ క్లియరెన్స్ మరియు GST డెలివరీ సేవలు.',
      items: [
        { title: 'పారదర్శక ధరలు', text: 'దాచిన కస్టమ్స్ సుంకాలు లేదా ఫారెక్స్ ఛార్జీలు లేకుండా స్పష్టమైన, ముందస్తు INR ల్యాండెడ్ ధర కోట్‌లు.' },
        { title: 'స్థానిక భాషా మద్దతు', text: 'మీకు నచ్చిన భాషలో సంభాషించండి. మేము స్థానిక వ్యాపార అవసరాలను అర్థం చేసుకుంటాము.' },
        { title: 'సంపూర్ణ నిబంధనల పాలన', text: 'సప్లయర్ సోర్సింగ్ మరియు బిల్ ఆఫ్ ఎంట్రీ నుండి GST టాక్స్ ఇన్వాయిస్ వరకు సంపూర్ణ దిగుమతి మరియు చట్టబద్ధమైన నిర్వహణ.' },
        { title: 'స్టార్టప్ & MSME అనుకూలం', text: 'ఒక్క R&D ప్రోటోటైప్ నుండి నిరంతర వాణిజ్య షిప్‌మెంట్‌ల వరకు సౌకర్యవంతమైన కొనుగోలు సేవలు. నమ్మకంగా వృద్ధి చెందండి.' }
      ]
    },
    pricing: {
      title: 'పారదర్శక ధరలు',
      description: 'మీ వ్యాపార అవసరాలకు సరిపోయే ప్లాన్‌ను ఎంచుకోండి. సరళమైనది, స్పష్టమైనది మరియు సమర్థవంతమైనది.',
      starter: 'స్టార్టర్ ప్లాన్',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/నెల',
      starterFeatures: ['జీఎస్టీ రిటర్న్స్', 'బేసిక్ బుక్ కీపింగ్', 'సేల్స్ & పర్చేజ్ ఎంట్రీలు', 'నెలవారీ ఆర్థిక నివేదికలు'],
      recommended: 'సిఫార్సు చేయబడింది',
      growth: 'గ్రోత్ ప్లాన్',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['జీఎస్టీ రిటర్న్స్ & కంప్లైయన్స్', 'టీడీఎస్ రిటర్న్స్ & ఫైలింగ్', 'పూర్తి అకౌంటింగ్ & బుక్ కీపింగ్', 'బ్యాంక్ రికన్సిలియేషన్', 'ఆర్థిక నివేదికలు (P&L, బ్యాలెన్స్ షీట్)'],
      pro: 'ప్రో ప్లాన్',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['జీఎస్టీ & టీడీఎస్ పూర్తి నిర్వహణ', 'పేరోల్ ప్రాసెసింగ్', 'పూర్తి అకౌంటింగ్ సేవలు', 'అడ్వాన్స్‌డ్ ఆర్థిక నివేదికలు', 'ప్రాధాన్యత మద్దతు'],
      notIdeal: 'సరైన ధర కాదా?',
      notIdealDesc: 'కస్టమ్ పరిష్కారం కావాలా? మీ నిర్దిష్ట అవసరాలను చర్చిద్దాం.',
      plans: [
        { name: 'స్టార్టర్ ప్లాన్', price: '₹1,999 – ₹6,999', period: '/నెల', features: ['జీఎస్టీ రిటర్న్స్', 'బేసిక్ బుక్ కీపింగ్', 'సేల్స్ & పర్చేజ్ ఎంట్రీలు', 'నెలవారీ ఆర్థిక నివేదికలు'] },
        { name: 'గ్రోత్ ప్లాన్', price: '₹7,499 – ₹14,999', period: '/నెల', features: ['జీఎస్టీ రిటర్న్స్ & కంప్లైయన్స్', 'టీడీఎస్ రిటర్న్స్ & ఫైలింగ్', 'పూర్తి అకౌంటింగ్ & బుక్ కీపింగ్', 'బ్యాంక్ రికన్సిలియేషన్', 'ఆర్థిక నివేదికలు (P&L, బ్యాలెన్స్ షీట్)'] },
        { name: 'ప్రో ప్లాన్', price: '₹15,499 – ₹20,000+', period: '/నెల', features: ['జీఎస్టీ & టీడీఎస్ పూర్తి నిర్వహణ', 'పేరోల్ ప్రాసెసింగ్', 'పూర్తి అకౌంటింగ్ సేవలు', 'అడ్వాన్స్‌డ్ ఆర్థిక నివేదికలు', 'ప్రాధాన్యత మద్దతు'] }
      ],
      button: 'ప్లాన్‌ను ఎంచుకోండి',
      customButton: 'సంప్రదించండి',
    },
    cta: {
      choosePlan: 'ఎంచుకోండి',
      chooseStarter: 'స్టార్టర్ ఎంచుకోండి',
      chooseGrowth: 'గ్రోత్ ఎంచుకోండి',
      choosePro: 'ప్రో ఎంచుకోండి',
      contactCustom: 'కస్టమ్ ధర కోసం సంప్రదించండి',
    },
    contact: {
      badge: 'నిపుణుల సంప్రదింపులు',
      title: 'మీ గ్లోబల్ ప్రోక్యూర్మెంట్ & సమ్మతిని సులభతరం చేయడానికి మీరు సిద్ధంగా ఉన్నారా?',
      description: 'ఈరోజే మా ప్రోక్యూర్మెంట్ మరియు సమ్మతి నిపుణులతో మాట్లాడండి. స్పష్టమైన ల్యాండెడ్ ధరలు మరియు సులభమైన నిర్వహణ కోసం మీ BOM లేదా విచారణను పంపండి.',
      phone: 'మాకు కాల్ చేయండి',
      email: 'మాకు ఇమెయిల్ చేయండి',
      location: 'మమ్మల్ని సందర్శించండి',
      locationAddress: '4వ ఫేజ్, జెపి నగర్, బెంగళూరు, కర్ణాటక 560078',
      formTitle: 'నేరుగా సంప్రదించండి',
      name: 'పూర్తి పేరు',
      emailLabel: 'ఇమెయిల్ చిరునామా',
      message: 'మీ సందేశం',
      send: 'సంప్రదించండి',
      dpdpConsentBefore: 'DPDP Act, 2023 ప్రకారం, ',
      dpdpPrivacyLink: 'గోప్యతా విధానం',
      dpdpConsentAfter: ' అనుసరించి ఈ విచారణ కోసం Byalance నా డేటాను ప్రాసెస్ చేయడానికి నేను సమ్మతిస్తున్నాను.',
      sending: 'పంపబడుతోంది...',
      successMessage: 'ఫారమ్ విజయవంతంగా సమర్పించబడింది! మేము త్వరలో మిమ్మల్ని సంప్రదిస్తాము.',
      errorTitle: 'సమర్పణ విఫలమైంది',
      errorHint: 'దయచేసి కొంత సమయం తర్వాత మళ్ళీ ప్రయత్నించండి.',
      errorServerStatus: 'సర్వర్ లోపం స్థితిని చూపింది.',
      errorServerNoDesc: 'వివరాలు లేకుండా సర్వర్ లోపం సంభవించింది.',
      errorNetwork: 'నెట్‌వర్క్, ఆఫ్‌లైన్ లేదా బ్రౌజర్ కనెక్టివిటీ సమస్య.',
    },
    footer: {
      about: 'అకౌంటింగ్, ట్యాక్స్, పేరోల్ మరియు EOR సమ్మతి మద్దతుతో ఎండ్-టు-ఎండ్ గ్లోబల్ ప్రొక్యూర్మెంట్ & దిగుమతి సమ్మతి.',
      resources: 'వనరులు',
      expertise: 'ముఖ్య నైపుణ్యం',
      headquarters: 'ప్రధాన కార్యాలయం',
      addressLine1: '4వ ఫేజ్, జెపి నగర్',
      addressLine2: 'బెంగళూరు, కర్ణాటక 560078',
      privacy: 'గోప్యతా విధానం',
      data: 'డేటా హ్యాండ్లింగ్ విధానం',
      refund: 'రీఫండ్ మరియు రద్దు విధానం',
      rights: '© 2027 Byalance. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.',
    },
    faqs: {
      title: faqTitles.home.te,
      items: homeFAQsByLang.te,
    },
    common: {
      learnMore: 'మరింత తెలుసుకోండి',
      businessHours: 'పని వేళలు',
      businessHoursValue: 'సోమ - శని, ఉదయం 9:00 - సాయంత్రం 5:30',
      instantResponse: 'తక్షణ స్పందన',
      whatsappDesk: 'త్వరిత ల్యాండెడ్ కోట్‌లు మరియు మార్గదర్శకత్వం కోసం మా వాట్సాప్ డెస్క్ ప్రోక్యూర్మెంట్ మరియు సమ్మతి నిపుణులచే నిర్వహించబడుతుంది.',
      messageNow: 'ఇప్పుడే సందేశం పంపండి',
      enterName: 'మీ పేరు నమోదు చేయండి',
      mobileNumber: 'మొబైల్ సంఖ్య',
      enterMobile: 'మీ మొబైల్ సంఖ్యను నమోదు చేయండి',
      emailId: 'ఇమెయిల్ ఐడి',
      enterEmail: 'మీ ఇమెయిల్ ఐడిని నమోదు చేయండి',
      businessType: 'వ్యాపార రకం',
      selectBusinessType: 'మీ వ్యాపార రకాన్ని ఎంచుకోండి',
      businessTypes: [
        'వ్యక్తిగత / యాజమాన్యం',
        'భాగస్వామ్యం / ఎల్‌ఎల్‌పి',
        'ప్రైవేట్ లిమిటెడ్ కంపెనీ',
        'స్టార్టప్ (నమోదిత)',
        'రిటైలర్ / ఈ-కామర్స్',
        'సేవా ప్రదాత',
        'ఇతర'
      ],
      accountingNeeds: 'మీ ప్రొడక్ట్ లింక్, BOM లేదా అవసరాల గురించి తెలియజేయండి...',
      gstinPending: 'GSTIN: పెండింగ్‌లో ఉంది',
      whatsIncluded: "ఏమి చేర్చబడింది",
      getStartedToday: 'ఈరోజే ప్రారంభించండి',
      chatWhatsapp: 'వాట్సాప్‌లో చాట్ చేయండి',
      sendEnquiry: 'విచారణ పంపండి',
      relatedServices: 'సంబంధిత సేవలు',
      backToServices: 'సేవలకు తిరిగి వెళ్ళండి',
      loadingResources: 'సురక్షిత వనరులు లోడ్ అవుతున్నాయి...',
    },
    servicePage: {
      badge: 'సేవా శ్రేష్ఠత',
      framework: 'కంప్లైన్స్ ఫ్రేమ్‌వర్క్',
      description: 'ఆధునిక వ్యాపారాల కోసం ప్రత్యేకంగా రూపొందించబడిన నిపుణుల {{title}} పరిష్కారాలను మేము అందిస్తాము. మా విధానం సాంకేతిక సామర్థ్యంతో కఠినమైన సమ్మతి ప్రమాణాలను అనుసంధానిస్తుంది.',
      features: [
        { t: 'నిపుణుల ఆడిట్', d: 'సీనియర్ నిపుణులచే సమీక్షించబడిన ఫైలింగ్‌లు.' },
        { t: 'డెడ్‌లైన్ గ్యారెంటీ', d: 'చట్టబద్ధమైన గడువుల ప్రకారం ఖచ్చితమైన కంప్లైన్స్.' },
        { t: 'డిజిటల్ వాల్ట్', d: 'అన్ని ఆర్థిక రికార్డుల సురక్షిత మరియు ఎన్‌క్రిప్టెడ్ స్టోరేజ్.' },
        { t: 'వ్యూహాత్మక సలహా', d: 'సీనియర్ టాక్స్ అడ్వైజర్లకు ప్రత్యక్ష ప్రాప్తి.' },
      ],
      ctaTitle: 'ఆన్‌బోర్డింగ్ ప్రారంభించండి',
      ctaText: 'తమ కార్యకలాపాలు మరియు సమ్మతి కోసం Byalance ను నమ్ముతున్న 200+ వ్యాపారాలలో చేరండి. మీ సేవా స్థాయిలను అనుకూలీకరించడానికి ఆన్‌బోర్డింగ్ నిపుణుడితో మాట్లాడండి.',
      ctaButton: 'వాట్సాప్ ద్వారా సంప్రదించండి',
    },
    serviceDetail: {
      accounting: {
        title: "అకౌంటింగ్ & బుక్ కీపింగ్",
        desc: "ఖచ్చితమైన మరియు సమయానుకూలమైన అకౌంటింగ్ రికార్డులు ప్రతి ఆరోగ్యకరమైన వ్యాపారానికి పునాది. మేము మీ పూర్తి అకౌంటింగ్ జీవితచక్రాన్ని, రోజువారీ ఎంట్రీల నుండి సంవత్సరం ముగింపు వరకు నిర్వహిస్తాము, తద్వారా మీరు ఎల్లప్పుడూ స్పష్టమైన ఆర్థిక చిత్రాన్ని కలిగి ఉంటారు.",
        ctaDesc: "ఉచిత సంప్రదింపు బుక్ చేయండి. మేము మీ ప్రస్తుత సెటప్‌ను సమీక్షించి సరైన ప్లాన్‌ను సిఫార్సు చేస్తాము.",
        features: [
          "సేల్స్, పర్చేజ్ & ఎక్స్‌పెన్స్ ఎంట్రీలు",
          "బ్యాంక్ రికన్సిలియేషన్ (నెలవారీ)",
          "క్యాష్ బుక్ & పెట్టీ క్యాష్ మెయింటెనెన్స్",
          "జర్నల్ ఎంట్రీలు & డిప్రిసియేషన్ షెడ్యూల్స్",
          "లెడ్జర్ & వెండర్ రికన్సిలియేషన్",
          "ట్రయల్ బ్యాలెన్స్, P&L & బ్యాలెన్స్ షీట్",
          "రిసీవబుల్స్ & పేయబుల్స్ ట్రాకింగ్",
          "డేటా సెటప్, క్లీనప్ & మైగ్రేషన్",
          "మంత్-ఎండ్ & ఇయర్-ఎండ్ క్లోజింగ్ సపోర్ట్",
        ],
        whyTitle: "అకౌంటింగ్ ఎందుకు ముఖ్యం?",
        whyDesc: "ఖచ్చితమైన బుక్ కీపింగ్ లేకపోతే, మీ వ్యాపార పరిస్థితిపై మీకు స్పష్టత ఉండదు. ఆలస్యమైన లేదా తప్పు అకౌంట్స్ వల్ల పన్ను తగ్గింపులు కోల్పోవడం, తప్పుడు జీఎస్టీ ఫైలింగ్ మరియు నగదు ప్రవాహం (cash flow) పై స్పష్టత లేకపోవడానికి దారితీస్తుంది. ఏదీ తప్పిపోకుండా ఉండటానికి Byalance మీ రికార్డులను ప్రతి నెలా క్రమపద్ధతిలో ఉంచుతుంది.\n\nమేము Tally, Zoho Books, QuickBooks మరియు Excel తో పనిచేస్తాము, మీ టీమ్ ఇప్పటికే వాడుతున్న వాటితోనే కలిసి పనిచేస్తాము. మీ పని విధానానికి ఎలాంటి ఆటంకం ఉండదు.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "రిటైల్ మరియు ట్రేడింగ్ వ్యాపారాలు",
          "స్టార్టప్‌లు మరియు ప్రారంభ దశ కంపెనీలు",
          "సర్వీస్ ప్రొవైడర్లు మరియు కన్సల్టెంట్లు",
          "MSMEలు మరియు చిన్న తయారీదారులు",
          "ఈ-కామర్స్ విక్రేతలు",
        ]
      },
      gst: {
        title: "జీఎస్టీ సేవలు",
        desc: "వస్తు మరియు సేవల పన్ను (GST) నిబంధనలతో పూర్తి కంప్లైంట్‌లో ఉండండి. రిజిస్ట్రేషన్ నుండి నెలవారీ/వార్షిక ఫైలింగ్ మరియు రికన్సిలియేషన్ వరకు, మేము మీ జీఎస్టీ జీవితచక్రంలోని ప్రతి అంశాన్ని నిర్వహిస్తాము.",
        ctaDesc: "ఉచిత సంప్రదింపు బుక్ చేయండి. మేము మీ ప్రస్తుత GST స్థితిని ఆడిట్ చేసి స్పష్టమైన సమ్మతి క్యాలెండర్‌ను సెట్ చేస్తాము.",
        features: [
          "జీఎస్టీ రిజిస్ట్రేషన్ (Regular & Composition)",
          "GSTR-1 ఫైలింగ్ (నెలవారీ / త్రైమాసిక)",
          "GSTR-3B ఫైలింగ్ (నెలవారీ)",
          "GSTR-9 వార్షిక రిటర్న్ ఫైలింగ్",
          "జీఎస్టీ ఇన్‌పుట్ క్రెడిట్ మ్యాచింగ్ (2B vs Books)",
          "ఈ-ఇన్వాయిస్ & ఈ-వే బిల్ కంప్లయెన్స్",
          "జీఎస్టీ సవరణలు & రికన్సిలియేషన్",
          "లేట్ ఫీజు & పెనాల్టీ పరిష్కారం",
        ],
        whyTitle: "సమయానుకూల జీఎస్టీ ఫైలింగ్ ఎందుకు ముఖ్యం?",
        whyDesc: "ఆలస్యమైన లేదా తప్పుడు జీఎస్టీ ఫైలింగ్‌ల వల్ల ప్రతి రిటర్న్‌కు రోజుకు ₹200 వరకు జరిమానా పడవచ్చు మరియు మీ కస్టమర్లు ఇన్‌పుట్ ట్యాక్స్ క్రెడిట్ పొందకుండా అడ్డుకుని వ్యాపార సంబంధాలను దెబ్బతీయవచ్చు. Byalance ప్రతి గడువు కంటే ముందే మీ రిటర్న్స్‌ను ఖచ్చితంగా ఫైల్ చేస్తుంది మరియు ప్రతి నెలా కొనుగోలు రికార్డులతో GSTR-2B ను సరిపోలుస్తుంది.\n\nఏదీ తప్పిపోకుండా మేము జీఎస్టీఎన్ (GSTN) పోర్టల్ నోటీసులు మరియు సలహాలను కూడా ట్రాక్ చేస్తాము.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "వార్షిక టర్నోవర్ ₹40 లక్షల కంటే ఎక్కువ ఉన్న వ్యాపారాలు",
          "ఈ-కామర్స్ విక్రేతలు & మార్కెట్‌ప్లేస్ వెండర్లు",
          "ఎగుమతిదారులు & దిగుమతిదారులు",
          "జీఎస్టీ పరిమితి దాటిన సర్వీస్ ప్రొవైడర్లు",
          "కంపోజిషన్ నుండి రెగ్యులర్ స్కీమ్‌కు మారే వ్యాపారాలు",
        ]
      },
      itr: {
        title: "ఐటీఆర్ సేవలు",
        desc: "మీ ఆదాయపు పన్ను రిటర్న్ (ITR) ను సమయానికి మరియు ఖచ్చితంగా ఫైల్ చేయడం కేవలం చట్టపరమైన అవసరం మాత్రమే కాదు; ఇది రుణాలు, వీసాలు మరియు ప్రభుత్వ టెండర్లకు దారి తీస్తుంది. డాక్యుమెంట్ల సేకరణ నుండి నోటీసుల సమాధానాల వరకు మేము ప్రతిదీ నిర్వహిస్తాము.",
        ctaDesc: "మీ Form 16 లేదా ఆదాయ వివరాలను షేర్ చేయండి. మిగిలినది మేము చూసుకుని గడువులోపు ఫైల్ చేస్తాము.",
        features: [
          "వర్తించే పరిశీలన (తప్పనిసరి వర్సెస్ స్వచ్ఛంద ఫైలింగ్)",
          "పాన్–ఆధార్ లింకింగ్ వెరిఫికేషన్",
          "మొత్తం ఆదాయం & పన్ను బాధ్యత లెక్కింపు",
          "ఫారమ్ 26AS, AIS & TIS రివ్యూ",
          "ఆదాయం & డిడక్షన్ డాక్యుమెంటేషన్ (Form 16, బ్యాంక్ స్టేట్‌మెంట్లు)",
          "సరైన ఐటీఆర్ ఫారమ్ ఫైలింగ్ (ITR-1 నుండి ITR-7)",
          "రివైజ్డ్ రిటర్న్ ఫైలింగ్",
          "నోటీసు & విచారణ మద్దతు (143(1), 139(9), 143(2) సమాధానాలు)",
          "టాక్స్ ప్లానింగ్ & అడ్వాన్స్ టాక్స్ సలహా",
        ],
        whyTitle: "ఖచ్చితమైన ఐటీఆర్ ఫైలింగ్ ఎందుకు ముఖ్యం?",
        whyDesc: "తప్పుడు ఐటీఆర్ ఫారమ్ లేదా తప్పిపోయిన షెడ్యూల్ సెక్షన్ 139(9) కింద లోపభూయిష్ట రిటర్న్ నోటీసుకు దారితీయవచ్చు, దీనివల్ల జరిమానాలు మరియు తీవ్రమైన సందర్భాల్లో విచారణ కూడా ఎదుర్కోవలసి రావచ్చు. ఫైలింగ్ చేయడానికి ముందే మా బృందం మీ ఆదాయాన్ని ఫారమ్ 26AS, AIS మరియు బ్యాంక్ స్టేట్‌మెంట్‌లతో సరిపోలుస్తుంది.\n\nప్రతి సంవత్సరం మీ పన్ను భారాన్ని తగ్గించడానికి మేము సెక్షన్లు 80C, 80D, 80G, HRA మరియు LTA కింద చట్టబద్ధమైన పన్ను తగ్గింపుల గురించి కూడా సలహా ఇస్తాము.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "జీతాలు తీసుకునే వ్యక్తులు (Form 16 హోల్డర్స్)",
          "స్వయం ఉపాధి నిపుణులు (వైద్యులు, లాయర్లు, కన్సల్టెంట్లు)",
          "వ్యాపార యజమానులు మరియు ప్రొప్రైటర్లు",
          "దేశీయ లేదా విదేశీ ఆదాయం ఉన్న ఫ్రీలాన్సర్లు",
          "భాగస్వామ్య సంస్థలు మరియు HUFలు",
          "కంపెనీలు మరియు LLPలు",
        ]
      },
      tds: {
        title: "టీడీఎస్ సేవలు",
        desc: "మూలం వద్ద పన్ను కోత (TDS) యొక్క సులభతర నిర్వహణ. మీ వ్యాపారం చట్టబద్ధంగా ఉండేలా మేము టీడీఎస్ లెక్కింపు, సమ్మతి మరియు ఫైలింగ్‌ను నిర్వహిస్తాము.",
        ctaDesc: "ఉచిత సంప్రదింపు బుక్ చేయండి. మేము మీ ప్రస్తుత TDS బాధ్యతలను సమీక్షించి డిఫాల్ట్‌లను నివారించే విధానాన్ని సెట్ చేస్తాము.",
        features: [
          "టాన్ (TAN) అప్లికేషన్",
          "ఫారమ్ 24Q, 26Q ఫైలింగ్",
          "అడ్వాన్స్ టాక్స్ & చలాన్ మేనేజ్‌మెంట్",
          "ఫారమ్ 16/16A జనరేషన్",
          "టీడీఎస్ డిఫాల్ట్ & డిమాండ్ పరిష్కారం",
        ],
        whyTitle: "కంప్లైన్స్ లేకపోతే జరిగే నష్టం",
        whyDesc: "టీడీఎస్ లోపాల వల్ల ఖరీదైన వడ్డీ ఛార్జీలు (నెలకు 1.5% వరకు) మరియు ఆదాయపు పన్ను శాఖ ద్వారా ఖర్చుల తిరస్కరణకు దారితీయవచ్చు. మా క్రమబద్ధమైన టీడీఎస్ నిర్వహణ ఎటువంటి లోపాలు లేకుండా సకాలంలో చలాన్ చెల్లింపులు మరియు త్రైమాసిక రిటర్న్ ఫైలింగ్‌లను నిర్ధారిస్తుంది.\n\nమేము ఆటోమేటెడ్ ఫారమ్ 16/16A జనరేషన్‌ను అందిస్తాము మరియు గత TDS బకాయిలను పరిష్కరిస్తాము.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "వెండర్లకు క్రమం తప్పకుండా చెల్లింపులు చేసే వ్యాపారాలు",
          "పేరోల్ ఉన్న కంపెనీలు",
          "అద్దె చెల్లించే వాణిజ్య అద్దెదారులు",
          "సబ్-కాంట్రాక్టర్ చెల్లింపులు చేసే నిపుణులు",
        ]
      },
      payroll: {
        title: "పేరోల్ ప్రాసెసింగ్",
        desc: "సమయానుకూలమైన మరియు ఖచ్చితమైన పేరోల్ నిర్వహణ. జీతాల లెక్కింపు నుండి PF, ESI మరియు ప్రొఫెషనల్ టాక్స్ వంటి చట్టబద్ధమైన సమ్మతుల వరకు, మేము ప్రతిదీ ఖచ్చితత్వంతో నిర్వహిస్తాము.",
        ctaDesc: "మీ ఉద్యోగుల సంఖ్య మరియు CTC వివరాలను షేర్ చేయండి. మేము మీ పేరోల్ స్ట్రక్చర్‌ను సెట్ చేసి మొదటి నెల నుండే నిర్వహిస్తాము.",
        features: [
          "ఉద్యోగి మాస్టర్ డేటా మేనేజ్‌మెంట్",
          "శాలరీ స్ట్రక్చరింగ్ & నెలవారీ లెక్కలు",
          "ఖచ్చితమైన పే-స్లిప్స్ & పేరోల్ రిజిస్టర్",
          "శాలరీపై టీడీఎస్ & ఫారమ్ 16/16A",
          "PF/ESI/PT/EDLI రిజిస్ట్రేషన్ & రిటర్న్ ఫైలింగ్",
          "పూర్తి & తుది సెటిల్‌మెంట్",
        ],
        whyTitle: "పేరోల్‌ను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
        whyDesc: "పేరోల్ లోపాలు ఉద్యోగులలో అసంతృప్తికి మరియు కంపెనీకి చట్టపరమైన బాధ్యతలకు దారితీస్తాయి. Byalance లోపాలు లేని పే-స్లిప్‌లను అందిస్తుంది మరియు అన్ని సంక్లిష్ట సమ్మతి ఫైలింగ్‌లను (PF, ESI, LWF) నిర్వహిస్తుంది.\n\nప్రస్తుత కార్మిక చట్టాలకు అనుగుణంగా ఉంటూనే మీ ఉద్యోగులకు పన్ను ప్రయోజనం కలిగేలా మీ జీతాల నిర్మాణం ఉండేలా మేము చూస్తాము.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "పెరుగుతున్న బృందాలు ఉన్న స్టార్టప్‌లు",
          "10+ ఉద్యోగులు ఉన్న MSMEలు",
          "అవుట్‌సోర్స్డ్ HR సమ్మతి అవసరమైన కంపెనీలు",
          "పలువురు సిబ్బంది ఉన్న కన్సల్టెంట్లు",
        ]
      },
      eor: {
        title: "ఎంప్లాయర్ ఆఫ్ రికార్డ్ (EOR India)",
        desc: "స్థానిక సంస్థను ఏర్పాటు చేయకుండా భారతదేశంలో ఉద్యోగులను చట్టబద్ధంగా నియమించుకోండి. శాశ్వత సంస్థాగత ప్రమాదం లేకుండా మేము పేరోల్, PF, ESI, TDS మరియు ఉపాధి ఒప్పందాలను నిర్వహిస్తాము.",
        ctaDesc: "మీ నియామక అవసరాలను పంచుకోండి. 3-5 పని దినాలలో మేము మీ బృందాన్ని సిద్ధం చేస్తాము.",
        features: [
          "Byalance కార్పొరేట్ కోడ్‌ల కింద 100% చట్టబద్ధమైన ఒప్పందాలు",
          "నెలకు $89/ఉద్యోగి పారదర్శక రుసుము (USD లో)",
          "నెలవారీ పేరోల్ లెక్కింపులు మరియు INR లో బ్యాంక్ బదిలీ",
          "చట్టబద్ధమైన PF, ESI మరియు ప్రొఫెషనల్ టాక్స్ ఫైలింగ్‌లు",
          "మీ విదేశీ వ్యాపారాన్ని సహ-ఉపాధి మరియు శాశ్వత పన్ను ప్రమాదాల నుండి రక్షించండి",
          "క్లయింట్లు మరియు ఉద్యోగుల కోసం వాట్సాప్ మద్దతు"
        ],
        whyTitle: "భారతీయ నియామకాలను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
        whyDesc: "భారతీయ అనుబంధ సంస్థను (subsidiary) ఏర్పాటు చేయడానికి నెలల సమయం, వేలాది డాలర్లు ఖర్చవుతాయి మరియు శాశ్వత నియంత్రణ భారం ఏర్పడుతుంది. Byalance మీకు 3 రోజుల్లో నియామకాలను ప్రారంభించడానికి అనుమతిస్తుంది. మేము మా సంస్థ ద్వారా నేరుగా PF/ESI రిజిస్ట్రేషన్, నెలవారీ చలానాలు, పన్ను మినహాయింపులు (TDS) మరియు ఉద్యోగుల సెటిల్‌మెంట్లను నిర్వహిస్తాము.\n\nమీరు ఎలాంటి ఆటంకం లేకుండా నియామకాలు జరిపేలా అన్నీ పూర్తిగా క్రమబద్ధీకరించబడి మరియు చట్టపరంగా వేరుగా ఉంటాయి.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "భారతదేశంలో సాఫ్ట్‌వేర్ డెవలపర్‌లను నియమించుకునే విదేశీ స్టార్టప్‌లు",
          "స్థానిక సిబ్బందిని నియమించుకునే రిమోట్-ఫస్ట్ గ్లోబల్ కంపెనీలు",
          "1-10 మంది భారతీయ ఉద్యోగులను చట్టబద్ధంగా నియమించుకోవాలనుకునే చిన్న వ్యాపారాలు",
          "డెవలప్‌మెంట్ లేదా సపోర్ట్ అవుట్‌సోర్సింగ్ చేసే గ్లోబల్ ఏజెన్సీలు"
        ]
      },
      procurement: {
        title: "ప్రొక్యూర్మెంట్ & దిగుమతి సమ్మతి",
        desc: "Byalance తన స్వంత వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేసుకుంటుంది, కస్టమ్స్ క్లియరెన్స్ పూర్తి చేసి, పారదర్శక ఫీజుతో భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు మరియు చిన్న పరిశ్రమలకు డెలివరీ చేస్తుంది.",
        ctaDesc: "వాట్సాప్‌లో మీ ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ షేర్ చేయండి. మేము మీకు INR లో సంపూర్ణ ల్యాండెడ్ కోట్ పంపుతాము.",
        features: [
          "గ్లోబల్ సప్లయర్ సోర్సింగ్ & RFQ నిర్వహణ",
          "అంతర్జాతీయ సప్లయర్ ఫారెక్స్ (Forex) చెల్లింపులు",
          "దిగుమతి డాక్యుమెంటేషన్ & HSN వర్గీకరణ",
          "ల్యాండెడ్ కాస్ట్ అంచనా & కస్టమ్స్ నిబంధనల పాటింపు",
          "DHL / FedEx / UPS ఎక్స్‌ప్రెస్ సమన్వయం",
          "దిగుమతి సుంకాల నిర్వహణ & బిల్ ఆఫ్ ఎంట్రీ నిర్వహణ",
          "GST డాక్యుమెంటేషన్ & GST టాక్స్ ఇన్వాయిస్",
          "భారతదేశం అంతటా ఇంటింటికీ డెలివరీ"
        ],
        whyTitle: "గ్లోబల్ ప్రొక్యూర్మెంట్‌ను ఎందుకు అవుట్‌సోర్స్ చేయాలి?",
        whyDesc: "భారతదేశంలోకి ఎలక్ట్రానిక్స్, విడిభాగాలు లేదా ప్రత్యేక పరికరాలను దిగుమతి చేసుకోవడం అంటే సంక్లిష్టమైన కస్టమ్స్ డిక్లరేషన్లు, HSN వర్గీకరణ, విదేశీ మారకం చెల్లింపులు, బిల్ ఆఫ్ ఎంట్రీ ఫైలింగ్‌లు మరియు DHL లేదా FedEx వంటి క్యారియర్‌లతో లాజిస్టిక్స్ సమస్యలతో కూడుకున్నది. Byalance మీ అంకితమైన దిగుమతి మరియు కొనుగోలు బృందంగా పనిచేసి, సజావుగా క్లియరెన్స్ పూర్తి చేసి ఇన్‌పుట్ టాక్స్ క్రెడిట్ కోసం చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో నేరుగా మీ వద్దకు డెలివరీ చేస్తుంది.",
        whoTitle: "ఇది ఎవరి కోసం?",
        whoItems: [
          "స్టార్టప్‌లు & హార్డ్‌వేర్ ఆవిష్కర్తలు",
          "R&D ల్యాబ్‌లు & ప్రోడక్ట్ డెవలప్‌మెంట్ సెంటర్‌లు",
          "రోబోటిక్స్ & మెకాట్రానిక్స్ కంపెనీలు",
          "ఎలక్ట్రానిక్స్ తయారీదారులు & అసెంబ్లర్లు",
          "ఇండస్ట్రియల్ ఆటోమేషన్ కంపెనీలు",
          "యూనివర్సిటీలు & ఇంజనీరింగ్ బృందాలు",
          "MSME లు & చిన్న తయారీదారులు"
        ]
      }
    }
  },
  mr: {
    nav: {
      home: 'होम',
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      pricing: 'दर',
      contact: 'संपर्क',
      procureOverview: 'आढावा',
      procureWhatWeImport: 'आम्ही काय आयात करतो',
      procureLandedCost: 'लँडेड कॉस्ट',
      procureLandedCostFull: 'लँडेड कॉस्ट विश्लेषण',
      procureHowItWorks: 'प्रक्रिया',
      procureFaqs: 'प्रश्नोत्तरे',
      procureMainWebsite: 'मुख्य वेबसाइट',
      selectLanguage: 'भाषा निवडा',
      whatsappButton: 'व्हॉट्सॲप',
      brandHome: 'Byalance होम',
      toggleMenu: 'मेनू टॉगल करा',
    },
    hero: {
      subtitle: 'अनुपालन सुलभ करणे, विकासाला चालना देणे.',
      description: 'अकाउंटिंग, टॅक्स, पेरोल आणि EOR अनुपालनाच्या पाठबळासह एंड-टू-एंड ग्लोबल प्रोक्युअरमेंट आणि इम्पोर्ट अनुपालन.',
      bookConsultation: 'मोफत सल्ला घ्या',
      whatsappNow: 'व्हॉट्सॲप करा',
    },
    sections: {
      pricing: 'सोपे, पारदर्शक दर',
      pricingSubtitle: 'तुमच्या व्यवसायाच्या गरजा पूर्ण करणारी योजना निवडा. साधी, स्पष्ट आणि प्रभावी.',
    },
    about: {
      badge: 'परिचालन उत्कृष्टता',
      title: 'Byalance मानक',
      p1: 'Byalance ही एक आधुनिक ग्लोबल प्रोक्युअरमेंट, आयात अनुपालन आणि बिझनेस ऑपरेशन्स भागीदार संस्था आहे, जी मेट्रो केंद्रांमध्ये आणि उदयोन्मुख व्यावसायिक कॉरिडॉरमध्ये भारताच्या नाविन्याच्या पुढील लाटेला गती देणाऱ्या हार्डवेअर स्टार्टअप्स, R&D लॅब्स, उत्पादक आणि वाढत्या व्यवसायांसाठी विशेषतः तयार केली आहे.',
      p2: 'आम्ही गुंतागुंतीचे सीमा शुल्क व नियामक नियम आणि जलद परिचालन अंमलबजावणी यातील दरी सांधतो. जागतिक हार्डवेअर खरेदी व आयात अनुपालनापासून ते पूरक बुककीपिंग, जीएसटी, टीडीएस, पेरोल आणि एम्प्लॉयर ऑफ रेकॉर्ड (EOR India) पर्यंत, Byalance जुन्या अनावश्यक खर्चाशिवाय संपूर्ण परिचालन अचूकता प्रदान करते.',
      missionBadge: 'आमचे ध्येय',
      missionTitle: 'विकास आणि कंप्लायन्स जोडणे',
      missionText: '"भारतात आणि जागतिक स्तरावर प्रत्येक दूरदर्शी उद्योगासाठी कंप्लायन्स सुलभ करणे आणि विकासाला गती देणे."',
      stats: {
        trusted: 'विश्वसनीय भागीदार',
        trustedText: 'पारदर्शकता आणि पूर्ण वैधानिक अनुपालनावर आधारित दीर्घकालीन परिचालन भागीदारी निर्माण करणे.',
        growth: 'विकास केंद्रित',
        growthText: 'पहिल्या हार्डवेअर प्रोटोटाइप सोर्सिंगपासून ते बहु-राज्य व्यावसायिक कामकाजापर्यंत, विकासाच्या प्रत्येक टप्प्यावर व्यवसायांना पाठबळ देणे.',
        timely: 'वेळेवर अंमलबजावणी',
        timelyText: 'शून्य परिचालन अडथळ्यांसह कठोर सीमा शुल्क क्लिअरन्स आणि वैधानिक नियामक मुदती पूर्ण करणे.',
      }
    },
    services: {
      title: 'आमच्या कार्यकारी ऑपरेशन्स आणि सेवा',
      description: 'मुख्यत्वे ग्लोबल प्रोक्युअरमेंट आणि आयात अनुपालन, जीएसटी, अकाउंटिंग, टॅक्स, पेरोल आणि EOR अनुपालनाच्या पाठबळासह',
      items: [
        { 
          title: 'खरेदी आणि आयात अनुपालन', 
          text: 'तुमची आउटसोर्स केलेली जागतिक खरेदी आणि आयात टीम. आम्ही भारतीय स्टार्टअप्स, R&D लॅब्स, उत्पादक आणि MSMEs ना पूर्ण आयात अनुपालन आणि जीएसटी टॅक्स इनव्हॉइससह जगभरातून उत्पादने खरेदी करण्यात मदत करतो.',
          features: [
            'जागतिक पुरवठादार सोर्सिंग आणि RFQ व्यवस्थापन',
            'आंतरराष्ट्रीय पुरवठादार परकीय चलन (Forex) देयके',
            'आयात दस्तऐवजीकरण आणि HSN वर्गीकरण',
            'सीमा शुल्क (Customs) अनुपालन आणि शुल्क हाताळणी',
            'DHL / FedEx / UPS एक्सप्रेस समन्वय',
            'जीएसटी टॅक्स इनव्हॉइससह देशांतर्गत डोअरस्टेप डिलिव्हरी'
          ],
          details: {
            desc: "Byalance स्वतःच्या व्यावसायिक संस्थेमार्फत भारताबाहेरून उत्पादने खरेदी करून आयात करते, सीमा शुल्क क्लिअरन्स करते आणि पारदर्शक शुल्कासह भारतीय स्टार्टअप्स, R&D लॅब्स, उत्पादक आणि MSMEs ला वितरित करते. ग्राहकांना पुरवठादार, कुरिअर, कस्टम्स किंवा आयात कागदपत्रांशी व्यवहार करावा लागत नाही. ते फक्त आम्हाला उत्पादनाची लिंक पाठवतात आणि आम्ही सर्व काही हाताळतो.",
            whyTitle: "जागतिक खरेदी आउटसोर्स का करावी?",
            whyDesc: "भारतात इलेक्ट्रॉनिक्स, सुटे भाग किंवा विशेष उपकरणे आयात करताना जटिल सीमा शुल्क घोषणा, HSN वर्गीकरण, फॉरेक्स देयके, बिल ऑफ एंट्री (Bill of Entry) फाइलिंग आणि DHL किंवा FedEx सारख्या वाहकांसह लॉजिस्टिक्स अडचणींचा समावेश असतो. Byalance तुमची समर्पित आयात आणि खरेदी संचालन टीम म्हणून कार्य करते, अखंड क्लिअरन्स सुनिश्चित करते आणि इनपुट टॅक्स क्रेडिटसाठी अनुपालन केलेल्या जीएसटी टॅक्स इनव्हॉइससह थेट तुमच्या दारापर्यंत पोहोचवते.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "स्टार्टअप्स आणि हार्डवेअर इनोव्हेटर्स",
              "R&D लॅब्स आणि उत्पादन विकास केंद्रे",
              "रोबोटिक्स आणि मेकॅट्रॉनिक्स कंपन्या",
              "इलेक्ट्रॉनिक्स उत्पादक आणि असेंबलर्स",
              "औद्योगिक ऑटोमेशन आणि अभियांत्रिकी कंपन्या",
              "विद्यापीठे आणि शैक्षणिक संशोधन प्रयोगशाळा",
              "प्रोटोटाइप किंवा सुटे भाग आयात करणारे MSMEs"
            ]
          }
        },
        { 
          title: 'अकाउंटिंग आणि बुककीपिंग', 
          text: 'तुमची खाती अचूक आणि अद्ययावत ठेवण्यासाठी व्यापक लेखांकन सेवा.',
          features: [
            'विक्री, खरेदी, खर्च नोंदी',
            'बँक समाधान (Bank Reconciliation)',
            'कॅश बुक व्यवस्थापन',
            'जर्नल नोंदी आणि घसारा',
            'लेजर/विक्रेता समाधान',
            'ट्रायल बॅलन्स, पी अँड एल, बॅलन्स शीट',
            'प्राप्य आणि देय ट्रॅकिंग',
            'डेटा सेटअप आणि साफसफाई',
            'महिन्याच्या शेवटी आणि वर्षाच्या शेवटी क्लोजिंग सपोर्ट'
          ],
          details: {
            desc: "अचूक आणि वेळेवर केलेले लेखांकन प्रत्येक निरोगी व्यवसायाचा पाया आहे. आम्ही तुमच्या व्यवसायाचे संपूर्ण लेखांकन चक्र, रोजच्या नोंदींपासून ते वर्षाच्या अखेरपर्यंत सांभाळतो, जेणेकरून तुम्हाला नेहमीच व्यवसायाची स्पष्ट आर्थिक स्थिती समजेल.",
            whyTitle: "हे महत्त्वाचे का आहे?",
            whyDesc: "अचूक हिशोबाशिवाय तुम्ही अंदाजाने काम करत असता. विलंबित किंवा चुकीच्या खात्यांमुळे कर वजावट सुटू शकते, चुकीचे जीएसटी फायलिंग होऊ शकते आणि रोख प्रवाहाची स्पष्टता राहात नाही. Byalance तुमचे रेकॉर्ड्स दरमहा स्वच्छ ठेवते जेणेकरून काहीही सुटणार नाही.\n\nआम्ही Tally, Zoho Books, QuickBooks आणि Excel सह काम करतो, तुमची टीम जे वापरते त्याच्याशी जुळवून घेतो. तुमच्या कामात कोणताही अडथळा येणार नाही.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "रिटेल आणि ट्रेडिंग व्यवसाय",
              "स्टार्टअप्स आणि सुरुवातीच्या टप्प्यातील कंपन्या",
              "सेवा पुरवठादार आणि सल्लागार",
              "MSMEs आणि छोटे उत्पादक",
              "ई-कॉमर्स विक्रेते"
            ]
          }
        },
        { 
          title: 'आयटीआर सेवा', 
          text: 'व्यक्ती आणि व्यवसायांसाठी तज्ञ आयटीआर फाइलिंग सेवा.',
          features: [
            'प्रयोज्यता तपासणी (अनिवार्य/स्वैच्छिक)',
            'पॅन-आधार लिंकिंग पडताळणी',
            'एकूण उत्पन्न आणि कराची गणना',
            'फॉर्म 26AS, AIS आणि TIS पुनरावलोकन',
            'योग्य आयटीआर फॉर्म भरणे (ITR-1 ते ITR-7)',
            'नोटीस आणि छाननी समर्थन'
          ],
          details: {
            desc: "इन्कम टॅक्स रिटर्न (ITR) वेळेवर आणि अचूकपणे भरणे ही केवळ कायदेशीर गरज नाही; तर यामुळे कर्ज, व्हिसा आणि सरकारी निविदा मिळणे सोपे होते. दस्तऐवज गोळा करण्यापासून ते नोटिसांना उत्तरे देण्यापर्यंत Byalance सर्व काही सांभाळते, तणावमुक्त अनुपालनाची खात्री देते.",
            whyTitle: "अचूक आयटीआर फायलिंग का महत्त्वाचे?",
            whyDesc: "चुकीचा आयटीआर फॉर्म किंवा चुकलेल्या वेळापत्रकामुळे कलम 139(9) अंतर्गत सदोष रिटर्न नोटीस येऊ शकते, ज्यामुळे दंड आणि गंभीर प्रकरणांमध्ये खटला देखील होऊ शकतो. आमची टीम फायलिंग करण्यापूर्वी तुमचे उत्पन्न Form 26AS, AIS आणि बँक स्टेटमेंटशी जुळवते जेणेकरून तुमचे रिटर्न पूर्णपणे अचूक राहील.\n\nतुमचा वार्षिक कर खर्च कमी करण्यासाठी आम्ही कलम 80C, 80D, 80G, HRA आणि LTA अंतर्गत कायदेशीर वजावटीबद्दलही सल्ला देतो.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "पगारदार व्यक्ती (Form 16 धारक)",
              "स्वयंरोजगार व्यावसायिक (डॉक्टर, वकील, सल्लागार)",
              "व्यवसाय मालक आणि प्रोप्रायटर",
              "देशांतर्गत किंवा परदेशी उत्पन्न असलेले फ्रीलान्सर्स",
              "HUF आणि पार्टनरशिप फर्म",
              "कंपन्या आणि LLP"
            ]
          }
        },
        { 
          title: 'जीएसटी सेवा', 
          text: 'तुमचा व्यवसाय टॅक्स-कंप्लायंट ठेवण्यासाठी पूर्ण जीएसटी अनुपालन आणि फाइलिंग सेवा.',
          features: [
            'जीएसटी नोंदणी',
            'GSTR-1, 3B, 9 फाइलिंग',
            'जीएसटी इनपुट क्रेडिट जुळणी (2B vs Books)',
            'ई-चालान आणि ई-वे बिल अनुपालन',
            'विलंब शुल्क आणि दंड निवारण'
          ],
          details: {
            desc: "वस्तू आणि सेवा कर (GST) नियमांचे पूर्णपणे पालन करा. नोंदणीपासून ते मासिक/वार्षिक फायलिंग आणि रिकॉन्सिलीएशनपर्यंत, आम्ही तुमच्या GST चक्राचा प्रत्येक पैलू हाताळतो जेणेकरून तुमची मुदत कधीही चुकणार नाही आणि इनपुट क्रेडिट वाया जाणार नाही.",
            whyTitle: "वेळेवर जीएसटी फायलिंग का महत्त्वाचे?",
            whyDesc: "जीएसटी फायलिंगला उशीर झाल्यास किंवा ते चुकीचे असल्यास प्रति रिटर्न दररोज ₹200 पर्यंत दंड आकारला जाऊ शकतो आणि तुमच्या ग्राहकांना इनपुट टॅक्स क्रेडिट मिळण्यापासून रोखले जाऊ शकते, ज्यामुळे व्यावसायिक संबंध खराब होऊ शकतात. Byalance प्रत्येक मुदतीपूर्वी तुमचे रिटर्न अचूकपणे फाईल करते आणि दरमहा तुमच्या खरेदी नोंदींशी GSTR-2B ची जुळणी करते.\n\nकाहीही सुटू नये म्हणून आम्ही GSTN पोर्टलवरील नोटिसा आणि सल्लागार संप्रेषणांचाही मागोवा ठेवतो.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "40 लाखांपेक्षा जास्त वार्षिक उलाढाल असलेले व्यवसाय",
              "ई-कॉमर्स विक्रेते आणि मार्केटप्लेस विक्रेते",
              "निर्यातदार आणि आयातदार",
              "जीएसटी मर्यादा ओलांडणारे सेवा पुरवठादार",
              "कंपोझिशनमधून रेग्युलर स्कीममध्ये जाणारे व्यवसाय"
            ]
          }
        },
        { 
          title: 'टीडीएस सेवा', 
          text: 'तुमच्या व्यवसायासाठी व्यापक टीडीएस व्यवस्थापन आणि फाइलिंग सेवा.',
          features: [
            'टॅन (TAN) अर्ज',
            'फॉर्म 24Q, 26Q फाइलिंग',
            'अॅडव्हान्स टॅक्स आणि चलन व्यवस्थापन',
            'फॉर्म 16/16A जनरेशन',
            'टीडीएस डिफॉल्ट आणि डिमांड निवारण'
          ],
          details: {
            desc: "सहज टीडीएस (Tax Deducted at Source) व्यवस्थापन. आम्ही टीडीएस गणना, अनुपालन आणि फाइलिंग हाताळतो, ज्यामुळे तुमचा व्यवसाय नेहमी कायद्याच्या चौकटीत राहतो.",
            whyTitle: "अनुपालन न केल्यास होणारा खर्च",
            whyDesc: "टीडीएस त्रुटींमुळे महागडे व्याज दर (दरमहा 1.5% पर्यंत) लागू शकतात आणि आयकर विभागाकडून खर्च अमान्य केला जाऊ शकतो. आमचे पद्धतशीर टीडीएस व्यवस्थापन चुकांशिवाय वेळेवर चलन भरणा आणि त्रैमासिक रिटर्न फाइलिंग सुनिश्चित करते.\n\nआम्ही स्वयंचलित फॉर्म 16/16A जनरेशन प्रदान करतो आणि मागील कोणतीही टीडीएस थकबाकी सोडवतो.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "विक्रेत्यांना नियमित पेमेंट करणारे व्यवसाय",
              "पेरोल असणाऱ्या कंपन्या",
              "भाडे भरणारे व्यावसायिक भाडेकरू",
              "सब-कॉन्ट्रॅक्टरला पेमेंट करणारे व्यावसायिक"
            ]
          }
        },
        { 
          title: 'पेरोल सेवा', 
          text: 'अचूक गणना आणि वैधानिक अनुपालनासह पूर्ण पेरोल व्यवस्थापन.',
          features: [
            'कर्मचारी मास्टर डेटा व्यवस्थापन',
            'पगार रचना आणि मासिक गणना',
            'अचूक पे-स्लिप आणि पेरोल रजिस्टर',
            'पगारावर टीडीएस आणि फॉर्म 16/16A',
            'PF/ESI/PT/EDLI नोंदणी आणि रिटर्न फाइलिंग',
            'पूर्ण आणि अंतिम सेटलमेंट'
          ],
          details: {
            desc: "वेळेवर आणि अचूक पेरोल व्यवस्थापन. पगाराच्या गणनेपासून ते PF, ESI आणि प्रोफेशनल टॅक्स यांसारख्या वैधानिक अनुपालनांपर्यंत सर्व काही आम्ही अचूकतेने हाताळतो.",
            whyTitle: "पेरोल आउटसोर्स का करावे?",
            whyDesc: "पेरोलमधील चुकांमुळे कर्मचाऱ्यांमध्ये असंतोष निर्माण होतो आणि कंपनीवर कायदेशीर जबाबदारी येते. Byalance त्रुटीरहित पे-स्लिप प्रदान करते आणि सर्व गुंतागुंतीचे अनुपालन फाइलिंग (PF, ESI, LWF) हाताळते.\n\nप्रचलित कामगार कायद्यांचे पालन करतानाच तुमच्या कर्मचाऱ्यांसाठी कर वाचवण्याकरिता पगाराची रचना अनुकूलित केली जाईल याची आम्ही खात्री करतो.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "वाढत्या टीम असलेले स्टार्टअप्स",
              "10+ कर्मचारी असलेले MSMEs",
              "आउटसोर्स केलेले HR अनुपालन आवश्यक असणाऱ्या कंपन्या",
              "अनेक कर्मचारी असलेले सल्लागार"
            ]
          }
        },
        { 
          title: 'एम्प्लॉयर ऑफ रेकॉर्ड (EOR India)', 
          text: 'भारतात स्थानिक संस्था स्थापन न करता कायदेशीररित्या कर्मचाऱ्यांना कामावर ठेवा. आम्ही पेरोल, पीएफ, ईएसआय, टीडीएस आणि रोजगार करार व्यवस्थापित करतो.',
          features: [
            'Byalance कॉर्पोरेट कोडच्या अंतर्गत 100% कायदेशीर करार',
            'प्रति कर्मचारी सपाट $89/महिना पारदर्शक फी (USD मध्ये बिल)',
            'पूर्ण मासिक पेरोल गणना आणि थेट आयएनआर (INR) मध्ये बँक ट्रान्सफर',
            'वैधानिक पीएफ, ईएसआय आणि प्रोफेशनल टॅक्स मासिक फाइलिंग',
            'तुमच्या परदेशी व्यवसायाला सह-रोजगार आणि कायमस्वरूपी कर जोखमींपासून वाचवा',
            'क्लायंट आणि कर्मचाऱ्यांसाठी समर्पित व्हॉट्सॲप सपोर्ट डेस्क'
          ],
          details: {
            desc: "भारतात रिमोट डेव्हलपर्स, डिझायनर्स किंवा सपोर्ट टीम्सना कामावर ठेवून तुमचा जागतिक विस्तार करा. आम्ही एम्प्लॉयरची कायदेशीर भूमिका घेतो आणि स्थानिक कामगार कायद्यांच्या पूर्ण अनुपालनात सर्व काही व्यवस्थापित करतो.",
            whyTitle: "भारतीय भरती आउटसोर्स का करावी?",
            whyDesc: "भारतीय उपकंपनी सुरू करण्यासाठी महिने लागतात, हजारो डॉलर्स खर्च होतात आणि कायमस्वरूपी नियामक भार निर्माण होतो. Byalance तुम्हाला 3 दिवसांत भरती सुरू करू देते. आम्ही आमच्या संस्थेमार्फत थेट PF/ESI नोंदणी, मासिक चलन, कर कपात (TDS) आणि कर्मचारी सेटलमेंट हाताळतो.\n\nसर्व काही पूर्णपणे संरचित आणि कायदेशीररित्या स्वतंत्र ठेवले जाते जेणेकरून तुम्ही कोणत्याही अडचणीशिवाय भरती करू शकाल.",
            whoTitle: "हे कोणासाठी आहे?",
            whoItems: [
              "भारतात सॉफ्टवेअर डेव्हलपर्सना कामावर घेणारे परदेशी स्टार्टअप्स",
              "स्थानिक कर्मचाऱ्यांना कामावर घेणाऱ्या रिमोट-फर्स्ट जागतिक कंपन्या",
              "1-10 भारतीय कर्मचाऱ्यांना कायदेशीररित्या कामावर घेऊ इच्छिणारे लघु उद्योग",
              "डेव्हलपमेंट किंवा सपोर्ट आउटसोर्स करणाऱ्या जागतिक एजन्सी"
            ]
          }
        }
      ],
      keyDeliverables: 'मुख्य सेवा आणि कार्यक्षेत्र',
      deliverablesScope: 'समाविष्ट सेवा आणि कार्यक्षेत्र',
      serviceDetails: 'सेवेचा तपशील',
      fullDetails: 'संपूर्ण तपशील',
      ctaTitle: 'कस्टम प्रोक्युअरमेंट आणि अनुपालन कार्यपद्धती',
      ctaText: 'तुमच्या विशिष्ट व्यावसायिक गरजांसाठी डिझाइन केलेल्या कस्टम ग्लोबल सोर्सिंग, कस्टम्स इम्पोर्ट किंवा पूरक अकाउंटिंग व अनुपालन कार्यपद्धतीची आवश्यकता आहे का? विशेष व्यावसायिक उपायांसाठी थेट आमच्याशी संपर्क साधा.',
      ctaButton: 'थेट संपर्क साधा',
    },
    features: {
      title: 'BYALANCE का निवडावे?',
      description: 'संपूर्ण भारतातील स्टार्टअप्स, लॅब्स आणि वाढत्या व्यवसायांसाठी खास डिझाइन केलेल्या ग्लोबल प्रोक्युअरमेंट, इम्पोर्ट क्लिअरन्स आणि GST-अनुपालित डिलिव्हरी सेवा.',
      items: [
        { title: 'पारदर्शक दर', text: 'कोणत्याही छुप्या कस्टम शुल्काशिवाय किंवा फॉरेक्स मार्कअपशिवाय स्पष्ट, आगाऊ INR लँडेड खर्च कोट.' },
        { title: 'स्थानिक भाषा समर्थन', text: 'आपल्या पसंतीच्या भाषेत संवाद साधा. आम्ही स्थानिक व्यवसायांच्या गरजा समजतो.' },
        { title: 'एंड-टू-एंड अनुपालन', text: 'पुरवठादार सोर्सिंग आणि बिल ऑफ एंट्रीपासून जीएसटी टॅक्स इनव्हॉइसपर्यंत पूर्ण आयात व वैधानिक अनुपालन.' },
        { title: 'स्टार्टअप आणि MSME अनुकूल', text: 'एकल R&D प्रोटोटाइपपासून नियमित व्यावसायिक शिपमेंटपर्यंत लवचिक सोर्सिंग. आत्मविश्वासाने वाढा.' }
      ]
    },
    pricing: {
      title: 'पारदर्शक दर',
      description: 'तुमच्या व्यवसायाच्या गरजा पूर्ण करणारी योजना निवडा. साधी, स्पष्ट आणि प्रभावी.',
      starter: 'स्टार्टर प्लान',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/महिना',
      starterFeatures: ['जीएसटी रिटर्न', 'बेसिक बुककीपिंग', 'विक्री आणि खरेदी प्रविष्ट्या', 'मासिक आर्थिक अहवाल'],
      recommended: 'शिफारस केलेले',
      growth: 'ग्रोथ प्लान',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['जीएसटी रिटर्न आणि अनुपालन', 'टीडीएस रिटर्न आणि फाइलिंग', 'पूर्ण अकाउंटिंग आणि बुककीपिंग', 'बँक समाधान', 'आर्थिक अहवाल (P&L, बॅलेन्स शीट)'],
      pro: 'प्रो प्लान',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['जीएसटी आणि टीडीएस पूर्ण व्यवस्थापन', 'पेरोल प्रक्रिया', 'पूर्ण अकाउंटिंग सेवा', 'प्रगत आर्थिक अहवाल', 'प्राधान्य समर्थन'],
      notIdeal: 'आदर्श मूल्य निर्धारण नाही?',
      notIdealDesc: "सानुकूल समाधान हवे आहे का? तुमच्या विशिष्ट गरजांवर चर्चा करूया.",
      plans: [
        { name: 'स्टार्टर प्लान', price: '₹1,999 – ₹6,999', period: '/महिना', features: ['जीएसटी रिटर्न', 'बेसिक बुककीपिंग', 'विक्री आणि खरेदी प्रविष्ट्या', 'मासिक आर्थिक अहवाल'] },
        { name: 'ग्रोथ प्लान', price: '₹7,499 – ₹14,999', period: '/महिना', features: ['जीएसटी रिटर्न आणि अनुपालन', 'टीडीएस रिटर्न आणि फाइलिंग', 'पूर्ण अकाउंटिंग आणि बुककीपिंग', 'बँक समाधान', 'आर्थिक अहवाल (P&L, बॅलेन्स शीट)'] },
        { name: 'प्रो प्लान', price: '₹15,499 – ₹20,000+', period: '/महिना', features: ['जीएसटी आणि टीडीएस पूर्ण व्यवस्थापन', 'पेरोल प्रक्रिया', 'पूर्ण अकाउंटिंग सेवा', 'प्रगत आर्थिक अहवाल', 'प्राधान्य समर्थन'] }
      ],
      button: 'योजना निवडा',
      customButton: 'संपर्क साधा',
    },
    cta: {
      choosePlan: 'निवडा',
      chooseStarter: 'स्टार्टर निवडा',
      chooseGrowth: 'ग्रोथ निवडा',
      choosePro: 'प्रो निवडा',
      contactCustom: 'सानुकूल दरासाठी संपर्क साधा',
    },
    contact: {
      badge: 'तज्ञ सल्ला',
      title: 'तुमची ग्लोबल प्रोक्युअरमेंट आणि अनुपालन प्रक्रिया सुलभ करण्यास तुम्ही तयार आहात का?',
      description: 'आजच आमच्या प्रोक्युअरमेंट आणि अनुपालन तज्ञांशी बोला. स्पष्ट लँडेड खर्चासाठी आणि सुरळीत अंमलबजावणीसाठी तुमचे BOM किंवा चौकशी पाठवा.',
      phone: 'आम्हाला कॉल करा',
      email: 'आम्हाला ईमेल करा',
      location: 'आम्हाला भेट द्या',
      locationAddress: '4था टप्पा, जेपी नगर, बेंगळुरू, कर्नाटक 560078',
      formTitle: 'थेट चौकशी',
      name: 'पूर्ण नाव',
      emailLabel: 'ईमेल पत्ता',
      message: 'तुमचा संदेश',
      send: 'संदेश पाठवा',
      dpdpConsentBefore: 'DPDP Act, 2023 अंतर्गत, ',
      dpdpPrivacyLink: 'गोपनीयता धोरण',
      dpdpConsentAfter: 'नुसार या चौकशीसाठी Byalance ने माझा डेटा प्रक्रिया करण्यास मी संमती देत आहे.',
      sending: 'पाठवत आहे...',
      successMessage: 'फॉर्म यशस्वीरित्या सबमिट केला गेला! आम्ही लवकरच तुमच्याशी संपर्क साधू.',
      errorTitle: 'सबमिशन अयशस्वी झाले',
      errorHint: 'कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
      errorServerStatus: 'सर्व्हरने त्रुटी स्थिती दर्शवली.',
      errorServerNoDesc: 'तपशीलवार वर्णनाशिवाय सर्व्हरने त्रुटी दर्शवली.',
      errorNetwork: 'नेटवर्क, ऑफलाइन किंवा ब्राउझर कनेक्टिव्हिटी समस्या.',
    },
    footer: {
      about: 'अकाउंटिंग, टॅक्स, पेरोल आणि EOR अनुपालनाच्या पाठबळासह एंड-टू-एंड ग्लोबल प्रोक्युअरमेंट आणि इम्पोर्ट अनुपालन.',
      resources: 'संसाधने',
      expertise: 'मुख्य कौशल्य',
      headquarters: 'मुख्यालय',
      addressLine1: '4था टप्पा, जेपी नगर',
      addressLine2: 'बेंगळुरू, कर्नाटक 560078',
      privacy: 'गोपनीयता धोरण',
      data: 'डेटा हाताळणी धोरण',
      refund: 'रिफंड आणि रद्दीकरण धोरण',
      rights: '© 2027 Byalance. सर्व हक्क राखीव.',
    },
    faqs: {
      title: faqTitles.home.mr,
      items: homeFAQsByLang.mr,
    },
    common: {
      learnMore: 'अधिक जाणून घ्या',
      businessHours: 'व्यवसाय वेळ',
      businessHoursValue: 'सोम - शनि, सकाळी 9:00 - सायं. 5:30',
      instantResponse: 'त्वरित प्रतिसाद',
      whatsappDesk: 'त्वरित लँडेड कोट्स आणि मार्गदर्शनासाठी आमचे व्हॉट्सॲप डेस्क प्रोक्युअरमेंट आणि अनुपालन तज्ञांद्वारे चालवले जाते.',
      messageNow: 'आता संदेश पाठवा',
      enterName: 'तुमचे नाव प्रविष्ट करा',
      mobileNumber: 'मोबाईल नंबर',
      enterMobile: 'तुमचा मोबाईल नंबर प्रविष्ट करा',
      emailId: 'ईमेल आयडी',
      enterEmail: 'तुमचा ईमेल आयडी प्रविष्ट करा',
      businessType: 'व्यवसाय प्रकार',
      selectBusinessType: 'तुमचा व्यवसाय प्रकार निवडा',
      businessTypes: [
        'वैयक्तिक / मालकी',
        'भागीदारी / एलएलपी',
        'प्रायव्हेट लिमिटेड कंपनी',
        'स्टार्टअप (नोंदणीकृत)',
        'रिटेलर / ई-कॉमर्स',
        'सेवा प्रदाता',
        'इतर'
      ],
      accountingNeeds: 'तुमची उत्पादन लिंक, BOM किंवा अनुपालन गरजा शेअर करा...',
      gstinPending: 'GSTIN: प्रलंबित',
      whatsIncluded: "काय समाविष्ट आहे",
      getStartedToday: 'आजच सुरुवात करा',
      chatWhatsapp: 'व्हॉट्सॲपवर चॅट करा',
      sendEnquiry: 'चौकशी पाठवा',
      relatedServices: 'संबंधित सेवा',
      backToServices: 'सेवांकडे परत जा',
      loadingResources: 'सुरक्षित संसाधने लोड होत आहेत...',
    },
    servicePage: {
      badge: 'सेवा उत्कृष्टता',
      framework: 'कंप्लायन्स फ्रेमवर्क',
      description: 'आधुनिक व्यवसायांसाठी तयार केलेले तज्ञ {{title}} उपाय आम्ही प्रदान करतो. आमची कार्यपद्धती तंत्रज्ञान-सक्षम कार्यक्षमतेसह काटेकोर अनुपालन मानकांची सांगड घालते.',
      features: [
        { t: 'तज्ञ ऑडिट', d: 'वरिष्ठ तज्ञांद्वारे पुनरावलोकन केलेले फाइलिंग.' },
        { t: 'डेडलाइन सील', d: 'वैधानिक मुदतींचे खात्रीशीर पालन.' },
        { t: 'डिजिटल वॉल्ट', d: 'सर्व आर्थिक रेकॉर्डचे सुरक्षित, एनक्रिप्टेड स्टोरेज.' },
        { t: 'धोरणात्मक सल्ला', d: 'वरिष्ठ टॅक्स सल्लागारांशी थेट संपर्क.' },
      ],
      ctaTitle: 'ऑनबोर्डिंग सुरू करा',
      ctaText: 'त्या 200+ व्यवसायांमध्ये सामील व्हा जे त्यांच्या परिचालन अखंडतेसाठी Byalance वर विश्वास ठेवतात. तुमच्या सेवा स्तर सानुकूलित करण्यासाठी ऑनबोर्डिंग तज्ञाशी बोला.',
      ctaButton: 'व्हॉट्सॲपद्वारे संपर्क साधा',
    },
    serviceDetail: {
      accounting: {
        title: "लेखांकन आणि बुककीपिंग",
        desc: "अचूक आणि वेळेवर केलेले लेखांकन प्रत्येक निरोगी व्यवसायाचा पाया आहे. आम्ही तुमच्या व्यवसायाचे संपूर्ण लेखांकन चक्र, रोजच्या नोंदींपासून ते वर्षाच्या अखेरपर्यंत सांभाळतो, जेणेकरून तुम्हाला नेहमीच व्यवसायाची स्पष्ट आर्थिक स्थिती समजेल.",
        ctaDesc: "मोफत सल्लामसलत बुक करा. आम्ही तुमच्या सध्याच्या सेटअपचे पुनरावलोकन करू आणि योग्य प्लॅन सुचवू.",
        features: [
          "विक्री, खरेदी आणि खर्चाच्या नोंदी",
          "बँक रिकॉन्सिलीएशन (मासिक)",
          "कॅश बुक आणि पेटी कॅश देखभाल",
          "जर्नल एंट्री आणि घसारा (Depreciation) वेळापत्रक",
          "लेजर आणि वेंडर रिकॉन्सिलीएशन",
          "ट्रायल बॅलन्स, P&L आणि बॅलन्स शीट",
          "येणे आणि देणे (Receivables/Payables) ट्रॅकिंग",
          "डेटा सेटअप, साफसफाई आणि मायग्रेशन",
          "महिना अखेर आणि वर्ष अखेर क्लोजिंग सपोर्ट",
        ],
        whyTitle: "हे महत्त्वाचे का आहे?",
        whyDesc: "अचूक हिशोबाशिवाय तुम्ही व्यवसायाचे योग्य निर्णय घेऊ शकत नाही. विलंबित किंवा चुकीच्या खात्यांमुळे टॅक्स डिडक्शन सुटू शकतात, चुकीचे जीएसटी फायलिंग होऊ शकते आणि कॅश फ्लोचा अंदाज येत नाही. Byalance तुमचे रेकॉर्ड्स दरमहा स्वच्छ ठेवते जेणेकरून काहीही सुटणार नाही.\n\nआम्ही Tally, Zoho Books, QuickBooks आणि Excel सह काम करतो, तुमची टीम जे वापरते त्याच्याशी जुळवून घेतो. तुमच्या कामात कोणताही अडथळा येणार नाही.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "रिटेल आणि ट्रेडिंग व्यवसाय",
          "स्टार्टअप्स आणि सुरुवातीच्या टप्प्यातील कंपन्या",
          "सेवा पुरवठादार आणि सल्लागार",
          "MSMEs आणि छोटे उत्पादक",
          "ई-कॉमर्स विक्रेते",
        ]
      },
      gst: {
        title: "जीएसटी सेवा",
        desc: "वस्तू आणि सेवा कर (GST) नियमांचे पूर्णपणे पालन करा. नोंदणीपासून ते मासिक/वार्षिक फायलिंग आणि रिकॉन्सिलीएशनपर्यंत, आम्ही तुमच्या जीएसटी चक्राचा प्रत्येक पैलू हाताळतो जेणेकरून तुमची मुदत कधीही चुकणार नाही आणि इनपुट क्रेडिट वाया जाणार नाही.",
        ctaDesc: "मोफत सल्लामसलत बुक करा. आम्ही तुमच्या सध्याच्या GST स्थितीचे ऑडिट करू आणि एक स्वच्छ अनुपालन वेळापत्रक तयार करू.",
        features: [
          "जीएसटी नोंदणी (Regular & Composition)",
          "GSTR-1 फायलिंग (मासिक / त्रैमासिक)",
          "GSTR-3B फायलिंग (मासिक)",
          "GSTR-9 वार्षिक रिटर्न फायलिंग",
          "जीएसटी इनपुट क्रेडिट मॅचिंग (2B vs Books)",
          "ई-इनव्हॉइस आणि ई-वे बिल पालन",
          "जीएसटी दुरुस्ती आणि रिकॉन्सिलीएशन",
          "विलंब शुल्क आणि दंड निवारण",
        ],
        whyTitle: "वेळेवर जीएसटी फायलिंग का महत्त्वाचे?",
        whyDesc: "जीएसटी फायलिंगला उशीर झाल्यास किंवा ते चुकीचे असल्यास प्रति रिटर्न दररोज ₹200 पर्यंत दंड आकारला जाऊ शकतो आणि तुमच्या ग्राहकांना इनपुट टॅक्स क्रेडिट मिळण्यापासून रोखले जाऊ शकते, ज्यामुळे व्यावसायिक संबंध खराब होऊ शकतात. Byalance प्रत्येक मुदतीपूर्वी तुमचे रिटर्न अचूकपणे फाईल करते आणि दरमहा तुमच्या खरेदी नोंदींशी GSTR-2B ची जुळणी करते.\n\nकाहीही सुटू नये म्हणून आम्ही GSTN पोर्टलवरील नोटिसा आणि सल्लागार संप्रेषणांचाही मागोवा ठेवतो.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "₹40 लाखांपेक्षा जास्त वार्षिक उलाढाल असलेले व्यवसाय",
          "ई-कॉमर्स विक्रेते आणि मार्केटप्लेस विक्रेते",
          "निर्यातदार आणि आयातदार",
          "जीएसटी मर्यादा ओलांडणारे सेवा पुरवठादार",
          "कंपोझिशनमधून रेग्युलर स्कीममध्ये जाणारे व्यवसाय",
        ]
      },
      itr: {
        title: "आयटीआर सेवा",
        desc: "इन्कम टॅक्स रिटर्न (ITR) वेळेवर आणि अचूकपणे भरणे केवळ कायदेशीर गरज नाही, तर यामुळे कर्ज, व्हिसा आणि सरकारी टेंडर मिळणे सोपे होते. दस्तऐवज गोळा करण्यापासून ते नोटिसांना उत्तरे देण्यापर्यंत Byalance सर्व काही सांभाळते, तणावमुक्त अनुपालनाची खात्री देते.",
        ctaDesc: "तुमचा Form 16 किंवा उत्पन्नाचा तपशील शेअर करा. बाकी सर्व आम्ही सांभाळू आणि मुदतीपूर्वी रिटर्न भरू.",
        features: [
          "लागू होण्याची तपासणी (अनिवार्य विरुद्ध ऐच्छिक फायलिंग)",
          "पॅन-आधार लिंकिंग पडताळणी",
          "एकूण उत्पन्न आणि टॅक्स जबाबदारी मोजणी",
          "Form 26AS, AIS आणि TIS रिव्ह्यू",
          "उत्पन्न आणि वजावट दस्तऐवजीकरण (Form 16, बँक स्टेटमेंट्स)",
          "योग्य आयटीआर फॉर्म फायलिंग (ITR-1 ते ITR-7)",
          "सुधारित (Revised) रिटर्न फायलिंग",
          "नोटीस आणि छाननी (Scrutiny) मदत (143(1), 139(9), 143(2) उत्तरे)",
          "टॅक्स प्लॅनिंग आणि ॲडव्हान्स टॅक्स सल्ला",
        ],
        whyTitle: "अचूक आयटीआर फायलिंग का महत्त्वाचे?",
        whyDesc: "चुकीचा आयटीआर फॉर्म किंवा अपूर्ण वेळापत्रकामुळे कलम 139(9) अंतर्गत सदोष रिटर्न नोटीस येऊ शकते, ज्यामुळे दंड आणि गंभीर प्रकरणांमध्ये खटला देखील होऊ शकतो. आमची टीम फायलिंग करण्यापूर्वी तुमचे उत्पन्न Form 26AS, AIS आणि बँक स्टेटमेंटशी जुळवते जेणेकरून तुमचे रिटर्न पूर्णपणे अचूक राहील.\n\nतुमचा वार्षिक कर खर्च कमी करण्यासाठी आम्ही कलम 80C, 80D, 80G, HRA आणि LTA अंतर्गत कायदेशीर वजावटीबद्दलही सल्ला देतो.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "पगारदार व्यक्ती (Form 16 धारक)",
          "स्वयंरोजगार व्यावसायिक (डॉक्टर, वकील, सल्लागार)",
          "व्यवसाय मालक आणि प्रोप्रायटर",
          "देशांतर्गत किंवा परदेशी उत्पन्न असलेले फ्रीलान्सर्स",
          "HUF आणि पार्टनरशिप फर्म",
          "कंपन्या आणि LLP",
        ]
      },
      tds: {
        title: "टीडीएस सेवा",
        desc: "सहज टीडीएस (Tax Deducted at Source) व्यवस्थापन. आम्ही टीडीएस गणना, अनुपालन आणि फायलिंग हाताळतो, ज्यामुळे तुमचा व्यवसाय नेहमी कायद्याच्या चौकटीत राहतो.",
        ctaDesc: "मोफत सल्लामसलत बुक करा. आम्ही तुमच्या सध्याच्या TDS दायित्वांचे पुनरावलोकन करू आणि त्रुटी टाळण्यासाठी प्रणाली सेट करू.",
        features: [
          "TAN अर्ज",
          "फॉर्म 24Q, 26Q फायलिंग",
          "ॲडव्हान्स टॅक्स आणि चलन व्यवस्थापन",
          "फॉर्म 16/16A जनरेशन",
          "टीडीएस डिफॉल्ट आणि मागणी निराकरण",
        ],
        whyTitle: "अनुपालन न केल्यास होणारा खर्च",
        whyDesc: "टीडीएस त्रुटींमुळे महागडे व्याज दर (दरमहा 1.5% पर्यंत) लागू शकतात आणि आयकर विभागाकडून खर्च अमान्य केला जाऊ शकतो. आमचे पद्धतशीर टीडीएस व्यवस्थापन चुकांशिवाय वेळेवर चलन भरणा आणि त्रैमासिक रिटर्न फायलिंग सुनिश्चित करते.\n\nआम्ही स्वयंचलित फॉर्म 16/16A जनरेशन प्रदान करतो आणि मागील कोणतीही टीडीएस थकबाकी सोडवतो.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "विक्रेत्यांना नियमित पेमेंट करणारे व्यवसाय",
          "पेरोल असणाऱ्या कंपन्या",
          "भाडे भरणारे व्यावसायिक भाडेकरू",
          "सब-कॉन्ट्रॅक्टरला पेमेंट करणारे व्यावसायिक",
        ]
      },
      payroll: {
        title: "पेरोल प्रक्रिया",
        desc: "वेळेवर आणि अचूक पेरोल व्यवस्थापन. पगाराच्या गणनेपासून ते PF, ESI आणि प्रोफेशनल टॅक्स यांसारख्या वैधानिक अनुपालनांपर्यंत सर्व काही आम्ही अचूकतेने हाताळतो.",
        ctaDesc: "तुमच्या कर्मचाऱ्यांची संख्या आणि CTC तपशील शेअर करा. आम्ही तुमची पेरोल रचना सेट करू आणि पहिल्या महिन्यापासून संपूर्ण जबाबदारी घेऊ.",
        features: [
          "कर्मचारी मास्टर डेटा व्यवस्थापन",
          "पगार रचना आणि मासिक गणना",
          "अचूक पे-स्लिप आणि पेरोल रजिस्टर",
          "पगारावर टीडीएस आणि फॉर्म 16/16A",
          "PF/ESI/PT/EDLI नोंदणी आणि रिटर्न फायलिंग",
          "पूर्ण आणि अंतिम (Full & Final) सेटलमेंट",
        ],
        whyTitle: "पेरोल आउटसोर्स का करावे?",
        whyDesc: "पेरोलमधील चुकांमुळे कर्मचाऱ्यांमध्ये असंतोष निर्माण होतो आणि कंपनीवर कायदेशीर जबाबदारी येते. Byalance त्रुटीरहित पे-स्लिप प्रदान करते आणि सर्व गुंतागुंतीचे अनुपालन फायलिंग (PF, ESI, LWF) हाताळते.\n\nप्रचलित कामगार कायद्यांचे पालन करतानाच तुमच्या कर्मचाऱ्यांसाठी कर वाचवण्याकरिता पगाराची रचना अनुकूलित केली जाईल याची आम्ही खात्री करतो.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "वाढत्या टीम असलेले स्टार्टअप्स",
          "10+ कर्मचारी असलेले MSMEs",
          "आउटसोर्स केलेले HR अनुपालन आवश्यक असणाऱ्या कंपन्या",
          "अनेक कर्मचारी असलेले सल्लागार",
        ]
      },
      eor: {
        title: "एम्प्लॉयर ऑफ रेकॉर्ड (EOR India)",
        desc: "स्थानिक अस्तित्व स्थापन न करता भारतात कर्मचाऱ्यांना कायदेशीररित्या कामावर घ्या. शून्य स्थायी आस्थापना (permanent establishment) जोखमीसह आम्ही पेरोल, पीएफ, ईएसआय, टीडीएस आणि रोजगार करार हाताळतो.",
        ctaDesc: "तुमच्या भरती आवश्यकता शेअर करा. आम्ही फक्त 3-5 कामकाजाच्या दिवसांत तुमची अनुपालन करणारी भारतीय टीम तयार करू.",
        features: [
          "Byalance कॉर्पोरेट कोड अंतर्गत 100% कायदेशीर करार",
          "फ्लॅट $89/कर्मचारी/महिना पारदर्शक शुल्क (USD मध्ये बिल)",
          "पूर्ण मासिक पेरोल गणना आणि INR मध्ये बँक ट्रान्सफर",
          "वैधानिक पीएफ, ईएसआय आणि प्रोफेशनल टॅक्स मासिक फाइलिंग",
          "तुमचा परदेशी व्यवसाय सह-रोजगार आणि कायमस्वरूपी कर धोक्यांपासून सुरक्षित ठेवा",
          "ग्राहक आणि कर्मचाऱ्यांसाठी समर्पित व्हॉट्सॲप सपोर्ट डेस्क"
        ],
        whyTitle: "भारतीय भरती आउटसोर्स का करावी?",
        whyDesc: "भारतीय उपकंपनी सुरू करण्यासाठी महिने लागतात, हजारो डॉलर्स खर्च होतात आणि कायमस्वरूपी नियामक भार निर्माण होतो. Byalance तुम्हाला 3 दिवसांत भरती सुरू करू देते. आम्ही आमच्या संस्थेमार्फत थेट PF/ESI नोंदणी, मासिक चलन, कर कपात (TDS) आणि कर्मचारी सेटलमेंट हाताळतो.\n\nसर्व काही पूर्णपणे संरचित आणि कायदेशीररित्या स्वतंत्र ठेवले जाते जेणेकरून तुम्ही कोणत्याही अडचणीशिवाय भरती करू शकाल.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "भारतात सॉफ्टवेअर डेव्हलपर्सना कामावर घेणारे परदेशी स्टार्टअप्स",
          "स्थानिक कर्मचाऱ्यांना कामावर घेणाऱ्या रिमोट-फर्स्ट जागतिक कंपन्या",
          "1-10 भारतीय कर्मचाऱ्यांना कायदेशीररित्या कामावर घेऊ इच्छिणारे लघु उद्योग",
          "डेव्हलपमेंट किंवा सपोर्ट आउटसोर्स करणाऱ्या जागतिक एजन्सी"
        ]
      },
      procurement: {
        title: "खरेदी आणि आयात अनुपालन",
        desc: "Byalance स्वतःच्या व्यवसायाद्वारे भारताबाहेरून उत्पादने खरेदी करून आयात करते, सीमा शुल्क प्रक्रिया हाताळते आणि पारदर्शक सेवा शुल्कासह भारतीय स्टार्टअप्स, R&D लॅब्स, उत्पादक व लघु उद्योगांना डिलिव्हरी देते.",
        ctaDesc: "व्हॉट्सॲपवर तुमची उत्पादन लिंक, BOM किंवा पार्ट नंबर शेअर करा. आम्ही तुम्हाला INR मध्ये संपूर्ण लँडेड कॉस्ट कोटेशन पाठवू.",
        features: [
          "जागतिक पुरवठादार सोर्सिंग आणि RFQ व्यवस्थापन",
          "आंतरराष्ट्रीय पुरवठादार परदेशी चलनातील (Forex) देयके",
          "आयात दस्तऐवजीकरण आणि HSN वर्गीकरण",
          "लँडेड कॉस्ट अंदाज आणि कस्टम्स अनुपालन",
          "DHL / FedEx / UPS एक्सप्रेस समन्वय",
          "आयात शुल्क हाताळणी आणि बिल ऑफ एंट्री व्यवस्थापन",
          "जीएसटी दस्तऐवजीकरण आणि जीएसटी टॅक्स इनव्हॉइस",
          "भारतात कुठेही दारात घरगुती डिलिव्हरी"
        ],
        whyTitle: "जागतिक खरेदी आउटसोर्स का करावी?",
        whyDesc: "भारतात इलेक्ट्रॉनिक्स, सुटे भाग किंवा विशेष उपकरणे आयात करताना जटिल सीमा शुल्क घोषणा, HSN वर्गीकरण, फॉरेक्स देयके, बिल ऑफ एंट्री (Bill of Entry) फाइलिंग आणि DHL किंवा FedEx सारख्या वाहकांसह लॉजिस्टिक्स अडचणींचा समावेश असतो. Byalance तुमची समर्पित आयात आणि खरेदी संचालन टीम म्हणून कार्य करते, अखंड क्लिअरन्स सुनिश्चित करते आणि इनपुट टॅक्स क्रेडिटसाठी अनुपालन केलेल्या जीएसटी टॅक्स इनव्हॉइससह थेट तुमच्या दारापर्यंत पोहोचवते.",
        whoTitle: "हे कोणासाठी आहे?",
        whoItems: [
          "स्टार्टअप्स आणि हार्डवेअर इनोव्हेटर्स",
          "R&D लॅब्स आणि उत्पादन विकास केंद्रे",
          "रोबोटिक्स आणि मेकॅट्रॉनिक्स कंपन्या",
          "इलेक्ट्रॉनिक्स उत्पादक आणि असेंबलर्स",
          "औद्योगिक ऑटोमेशन कंपन्या",
          "विद्यापीठे आणि अभियांत्रिकी टीम्स",
          "लघु आणि मध्यम उद्योग (MSMEs) आणि छोटे उत्पादक"
        ]
      }
    }
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      about: 'எங்களைப் பற்றி',
      services: 'சேவைகள்',
      pricing: 'விலை',
      contact: 'தொடர்பு',
      procureOverview: 'கண்ணோட்டம்',
      procureWhatWeImport: 'நாம் இறக்குமதி செய்பவை',
      procureLandedCost: 'லேண்டட் செலவு',
      procureLandedCostFull: 'லேண்டட் செலவு விவரம்',
      procureHowItWorks: 'செயல்முறை',
      procureFaqs: 'கேள்வி-பதில்',
      procureMainWebsite: 'முதன்மை இணையதளம்',
      selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
      whatsappButton: 'வாட்ஸ்அப்',
      brandHome: 'Byalance முகப்பு',
      toggleMenu: 'பட்டியலை நிலைமாற்று',
    },
    hero: {
      subtitle: 'இணக்கத்தை எளிதாக்குவது, வளர்ச்சியைத் தூண்டுவது.',
      description: 'கணக்கியல், வரி, பேரோல் மற்றும் EOR இணக்கத்தின் ஆதரவுடன் முழுமையான உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி இணக்கம்.',
      bookConsultation: 'இலவச ஆலோசனை பெறவும்',
      whatsappNow: 'வாட்ஸ்அப் செய்யவும்',
    },
    sections: {
      pricing: 'எளிமையான, வெளிப்படையான விலை',
      pricingSubtitle: 'உங்கள் வணிகத் தேவைகளுக்குப் பொருந்தும் திட்டத்தைத் தேர்ந்தெடுக்கவும். எளிமையானது, தெளிவானது மற்றும் பயனுள்ளது.',
    },
    about: {
      badge: 'செயல்பாட்டு சிறப்பு',
      title: 'Byalance தரம்',
      p1: 'Byalance என்பது பெருநகர மையங்கள் மற்றும் வளர்ந்து வரும் வணிகப் பகுதிகளில் இந்தியாவின் அடுத்தகட்ட புதுமைகளை முன்னெடுத்துச் செல்லும் வன்பொருள் ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் வளர்ந்து வரும் வணிகங்களுக்காக உருவாக்கப்பட்ட ஒரு நவீன உலகளாவிய கொள்முதல், இறக்குமதி இணக்கம் மற்றும் செயல்பாட்டு கூட்டாளராகும்.',
      p2: 'சிக்கலான சுங்க மற்றும் ஒழுங்குமுறை விதிகளுக்கும் விரைவான செயல்பாட்டு நிறைவேற்றத்திற்கும் இடையிலான இடைவெளியை நாங்கள் நிரப்புகிறோம். உலகளாவிய வன்பொருள் கொள்முதல் மற்றும் இறக்குமதி இணக்கம் முதல் துணை கணக்குப்பதிவு, ஜிஎஸ்டி, டிடிஎஸ், ஊதியப்பட்டியல் மற்றும் ஈஓஆர் (EOR India) வரை தேவையற்ற பழைய சுமைகள் இன்றி Byalance முழுமையான செயல்பாட்டுத் துல்லியத்தை வழங்குகிறது.',
      missionBadge: 'எங்கள் நோக்கம்',
      missionTitle: 'வளர்ச்சி மற்றும் இணக்கத்தை இணைத்தல்',
      missionText: '"இந்தியாவிலும் உலகளவிலும் உள்ள ஒவ்வொரு தொலைநோக்கு வணிகத்திற்கும் இணக்கத்தை எளிதாக்குவது மற்றும் வளர்ச்சியைத் தூண்டுவது."',
      stats: {
        trusted: 'நம்பகமான கூட்டாளர்',
        trustedText: 'வெளிப்படைத்தன்மை மற்றும் முழுமையான சட்ட இணக்கத்தின் அடிப்படையில் நீண்டகால செயல்பாட்டு கூட்டாண்மைகளை உருவாக்குதல்.',
        growth: 'வளர்ச்சி சார்ந்த',
        growthText: 'முதல் வன்பொருள் மாதிரி கொள்முதல் முதல் பல மாநில வணிக செயல்பாடுகள் வரை வளர்ச்சியின் ஒவ்வொரு கட்டத்திலும் வணிகங்களுக்கு ஆதரவளித்தல்.',
        timely: 'துல்லியமான செயல்பாடுகள்',
        timelyText: 'எந்தவித செயல்பாட்டு தடங்கலுமின்றி கடுமையான சுங்க அனுமதிகள் மற்றும் சட்டரீதியான ஒழுங்குமுறை காலக்கெடுவை சரியாக நிறைவு செய்தல்.',
      }
    },
    services: {
      title: 'எங்கள் செயல்பாட்டு நிர்வாகம் மற்றும் சேவைகள்',
      description: 'முதன்மையாக உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி இணக்கம், ஜிஎஸ்டி, கணக்கியல், வரி, பேரோல் மற்றும் EOR இணக்க சேவைகளின் ஆதரவுடன்',
      items: [
        { 
          title: 'கொள்முதல் மற்றும் இறக்குமதி இணக்கம்', 
          text: 'உங்கள் அவுட்சோர்ஸ் செய்யப்பட்ட உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி குழு. முழுமையான இறக்குமதி இணக்கம் மற்றும் ஜிஎஸ்டி வரி இன்வாய்ஸுடன் உலகம் முழுவதிலும் இருந்து தயாரிப்புகளைப் பெற இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் MSMEகளுக்கு நாங்கள் உதவுகிறோம்.',
          features: [
            'உலகளாவிய விநியோகஸ்தர் ஆதாரம் மற்றும் RFQ நிர்வாகம்',
            'சர்வதேச விநியோகஸ்தர் அந்நிய செலாவணி (Forex) கொடுப்பனவுகள்',
            'இறக்குமதி ஆவணங்கள் மற்றும் HSN வகைப்பாடு',
            'சுங்க இணக்கம் மற்றும் வரி கையாளுதல்',
            'DHL / FedEx / UPS எக்ஸ்பிரஸ் ஒருங்கிணைப்பு',
            'ஜிஎஸ்டி வரி இன்வாய்ஸுடன் உள்நாட்டு வீட்டு விநியோகம்'
          ],
          details: {
            desc: "Byalance தனது சொந்த வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து தயாரிப்புகளை வாங்கி இறக்குமதி செய்து, சுங்க அனுமதியை முடித்து, வெளிப்படையான கட்டணத்தில் இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் MSMEகளுக்கு விநியோகிக்கிறது. வாடிக்கையாளர்கள் விநியோகஸ்தர்கள், கூரியர், சுங்கம் அல்லது இறக்குமதி ஆவணங்களைக் கையாளத் தேவையில்லை. தயாரிப்பு லிங்க்கை மட்டும் எங்களுக்கு அனுப்பினால் போதும், அனைத்தையும் நாங்கள் கையாளுவோம்.",
            whyTitle: "உலகளாவிய கொள்முதலை ஏன் அவுட்சோர்ஸ் செய்ய வேண்டும்?",
            whyDesc: "இந்தியாவில் எலக்ட்ரானிக்ஸ், உதிரிபாகங்கள் அல்லது சிறப்பு உபகரணங்களை இறக்குமதி செய்வது சிக்கலான சுங்க அறிவிப்புகள், HSN வகைப்பாடு, அந்நிய செலாவணி கொடுப்பனவுகள், பில் ஆஃப் என்ட்ரி (Bill of Entry) தாக்கல் மற்றும் DHL அல்லது FedEx போன்ற நிறுவனங்களுடனான சரக்கு போக்குவரத்து சிக்கல்களை உள்ளடக்கியது. Byalance உங்கள் பிரத்யேக இறக்குமதி மற்றும் கொள்முதல் செயல்பாட்டுக் குழுவாக செயல்பட்டு, தடையற்ற அனுமதியை உறுதிசெய்து இன்புட் டேக்ஸ் கிரெடிட்டிற்கான (Input Tax Credit) சரியான ஜிஎஸ்டி வரி இன்வாய்ஸுடன் நேரடியாக உங்கள் வீட்டு வாசலில் டெலிவரி செய்கிறது.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "ஸ்டார்ட்அப்கள் & வன்பொருள் கண்டுபிடிப்பாளர்கள்",
              "R&D ஆய்வகங்கள் & தயாரிப்பு மேம்பாட்டு மையங்கள்",
              "ரோபாட்டிக்ஸ் & மெகாட்ரானிக்ஸ் நிறுவனங்கள்",
              "எலக்ட்ரானிக்ஸ் உற்பத்தியாளர்கள் & அசெம்பிளர்கள்",
              "தொழில்துறை ஆட்டோமேஷன் & பொறியியல் நிறுவனங்கள்",
              "பல்கலைக்கழகங்கள் & கல்வி ஆராய்ச்சி ஆய்வகங்கள்",
              "மாதிரிகள் அல்லது உதிரிபாகங்களை இறக்குமதி செய்யும் MSMEகள்"
            ]
          }
        },
        { 
          title: 'கணக்கியல் மற்றும் கணக்குப்பதிவு', 
          text: 'உங்கள் கணக்குகளை துல்லியமாகவும் புதுப்பித்த நிலையிலும் வைத்திருக்க விரிவான கணக்கியல் சேவைகள்.',
          features: [
            'விற்பனை, கொள்முதல், செலவு பதிவுகள்',
            'வங்கி கணக்கு சரிபார்ப்பு (Reconciliation)',
            'ரொக்கப் புத்தக மேலாண்மை',
            'குறிப்பேடு பதிவுகள் மற்றும் தேய்மானம்',
            'பேரேடு/விற்பனையாளர் கணக்கு சரிபார்ப்பு',
            'இருப்பு ஆய்வு, இலாப நட்டக் கணக்கு, இருப்புநிலை',
            'வர வேண்டிய மற்றும் செலுத்த வேண்டியவை கண்காணிப்பு',
            'தரவு அமைப்பு மற்றும் சரிசெய்தல்',
            'மாத இறுதி மற்றும் ஆண்டு இறுதி கணக்கு முடிப்பு ஆதரவு'
          ],
          details: {
            desc: "துல்லியமான மற்றும் சரியான நேர கணக்குப்பதிவு ஒவ்வொரு ஆரோக்கியமான வணிகத்தின் அடித்தளமாகும். தினசரிப் பதிவுகள் முதல் ஆண்டின் இறுதி வரை உங்கள் முழு கணக்கியல் சுழற்சியையும் நாங்கள் நிர்வகிக்கிறோம், இதனால் நீங்கள் எப்போதும் தெளிவான நிதி நிலையைப் பெற முடியும்.",
            whyTitle: "இது ஏன் முக்கியமானது?",
            whyDesc: "துல்லியமான கணக்குகள் இல்லாமல், நீங்கள் இருட்டில் பயணிப்பது போன்றது. தாமதமான அல்லது தவறான கணக்குகள் என்பது வரி சலுகைகளை இழப்பது, தவறான ஜிஎஸ்டி தாக்கல் மற்றும் பணப்புழக்கம் பற்றிய தெளிவு இல்லாததைக் குறிக்கும். Byalance ஒவ்வொரு மாதமும் உங்கள் பதிவுகளைச் சுத்தமாக வைத்திருக்க உதவுகிறது, இதனால் எதுவும் விடுபடாமல் இருக்கும்.\n\nநாங்கள் Tally, Zoho Books, QuickBooks மற்றும் Excel ஆகியவற்றுடன் வேலை செய்கிறோம்; உங்கள் குழு ஏற்கனவே எதைப் பயன்படுத்துகிறதோ அதிலேயே பணியாற்றுகிறோம். உங்கள் பணிப்பாய்வில் எந்த தடையும் இருக்காது.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "சில்லறை மற்றும் வர்த்தக வணிகங்கள்",
              "தொடக்க நிறுவனங்கள் (Startups) மற்றும் ஆரம்ப கட்ட நிறுவனங்கள்",
              "சேவை வழங்குநர்கள் மற்றும் ஆலோசகர்கள்",
              "MSMEகள் மற்றும் சிறு உற்பத்தியாளர்கள்",
              "மின்-வணிக (E-commerce) விற்பனையாளர்கள்"
            ]
          }
        },
        { 
          title: 'ஐடிஆர் சேவைகள்', 
          text: 'தனிநபர்கள் மற்றும் வணிகங்களுக்கான நிபுணர் ஐடிஆர் தாக்கல் சேவைகள்.',
          features: [
            'பயன்பாட்டு சரிபார்ப்பு (கட்டாயம்/விருப்பம்)',
            'பான்-ஆதார் இணைப்பு சரிபார்ப்பு',
            'மொத்த வருமானம் மற்றும் வரி கணக்கீடு',
            'படிவம் 26AS, AIS மற்றும் TIS மதிப்பாய்வு',
            'சரியான ஐடிஆர் படிவம் தாக்கல் (ITR-1 முதல் ITR-7 வரை)',
            'அறிவிப்பு மற்றும் விசாரணை ஆதரவு'
          ],
          details: {
            desc: "உங்கள் வருமான வரித் தாக்கலை (ITR) சரியான நேரத்தில் மற்றும் துல்லியமாகத் தாக்கல் செய்வது சட்டரீதியான தேவை மட்டுமல்ல; இது கடன்கள், விசாக்கள் மற்றும் அரசாங்க ஒப்பந்தங்களைப் பெற உதவுகிறது. ஆவண சேகரிப்பு முதல் அறிவிப்பு பதில்கள் வரை அனைத்தையும் Byalance கையாண்டு, மன அழுத்தமில்லாத இணக்கத்தை உறுதி செய்கிறது.",
            whyTitle: "துல்லியமான ஐடிஆர் தாக்கல் ஏன் முக்கியம்?",
            whyDesc: "தவறான ஐடிஆர் படிவம் அல்லது தவறவிட்ட அட்டவணை பிரிவு 139(9)-இன் கீழ் குறைபாடுள்ள தாக்கல் அறிவிப்பைத் தூண்டலாம், இது அபராதங்களுக்கும் தீவிர நிகழ்வுகளில் சட்ட நடவடிக்கைக்கும் வழிவகுக்கும். எங்களது குழு தாக்கல் செய்வதற்கு முன் படிவம் 26AS, AIS மற்றும் வங்கி அறிக்கைகளுடன் உங்கள் வருமானத்தைப் பொருத்திப் பார்க்கிறது, இதனால் உங்கள் தாக்கல் முழுமையாகப் பாதுகாப்பாக இருக்கும்.\n\nஒவ்வொரு ஆண்டும் உங்கள் வரிச் செலவைக் குறைக்க பிரிவுகள் 80C, 80D, 80G, HRA மற்றும் LTA ஆகியவற்றின் கீழ் சட்டப்பூர்வ வரி விலக்குகள் குறித்தும் நாங்கள் ஆலோசனை வழங்குகிறோம்.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "சம்பளம் பெறுபவர்கள் (படிவம் 16 வைத்திருப்பவர்கள்)",
              "சுயதொழில் செய்பவர்கள் (மருத்துவர்கள், வழக்கறிஞர்கள், ஆலோசகர்கள்)",
              "வணிக உரிமையாளர்கள் மற்றும் நிறுவன உரிமையாளர்கள்",
              "உள்நாட்டு அல்லது வெளிநாட்டு வருமானம் கொண்ட ஃப்ரீலான்ஸர்கள்",
              "HUFகள் மற்றும் கூட்டு நிறுவனங்கள்",
              "நிறுவனங்கள் மற்றும் LLPகள்"
            ]
          }
        },
        { 
          title: 'ஜிஎஸ்டி சேவைகள்', 
          text: 'உங்கள் வணிகத்தை வரி-இணக்கத்துடன் வைத்திருக்க முழுமையான ஜிஎஸ்டி இணக்கம் மற்றும் தாக்கல் சேவைகள்.',
          features: [
            'ஜிஎஸ்டி பதிவு',
            'GSTR-1, 3B, 9 தாக்கல்',
            'ஜிஎஸ்டி உள்ளீட்டு வரி வரவு பொருத்தம் (2B vs Books)',
            'இ-இன்வாய்ஸ் மற்றும் இ-வே பில் இணக்கம்',
            'தாமதக் கட்டணம் மற்றும் அபராதத் தீர்வு'
          ],
          details: {
            desc: "பண்டங்கள் மற்றும் சேவைகள் வரி (GST) விதிமுறைகளுடன் முழுமையாக இணங்கி இருங்கள். பதிவு முதல் மாதாந்திர/ஆண்டுத் தாக்கல் மற்றும் சமரசம் வரை, நாங்கள் உங்கள் ஜிஎஸ்டி சுழற்சியின் ஒவ்வொரு அம்சத்தையும் கையாளுகிறோம்; இதனால் நீங்கள் ஒருபோதும் காலக்கெடுவைத் தவறவிட மாட்டீர்கள் அல்லது உள்ளீட்டு வரிச் சலுகையை இழக்க மாட்டீர்கள்.",
            whyTitle: "சரியான நேரத்தில் ஜிஎஸ்டி தாக்கல் ஏன் முக்கியம்?",
            whyDesc: "தாமதமான அல்லது தவறான ஜிஎஸ்டி தாக்கல்கள் ஒரு நாளைக்கு ஒரு ரிட்டர்னுக்கு ₹200 வரை அபராதத்தை ஈர்க்கும் மற்றும் உங்கள் வாடிக்கையாளர்கள் உள்ளீட்டு வரிச் சலுகையைப் பெறுவதைத் தடுத்து வணிக உறவுகளைப் பாதிக்கலாம். Byalance ஒவ்வொரு காலக்கெடுவிற்கும் முன்பாக உங்கள் தாக்கல்களைத் துல்லியமாகச் செய்கிறது மற்றும் மாதந்தோறும் கொள்முதல் பதிவுகளுடன் GSTR-2B ஐ ஒப்பிட்டுச் சரிபார்க்கிறது.\n\nஎதுவும் விடுபடாமல் இருக்க ஜிஎஸ்டிஎன் போர்டல் அறிவிப்புகள் மற்றும் ஆலோசனைத் தொடர்புகளையும் நாங்கள் கண்காணிக்கிறோம்.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "ஆண்டு விற்றுமுதல் ₹40 லட்சத்திற்கு மேல் உள்ள வணிகங்கள்",
              "மின்-வணிக விற்பனையாளர்கள் & சந்தை விற்பனையாளர்கள்",
              "ஏற்றுமதியாளர்கள் மற்றும் இறக்குமதியாளர்கள்",
              "ஜிஎஸ்டி வரம்பைக் கடக்கும் சேவை வழங்குநர்கள்",
              "கலவை திட்டத்திலிருந்து வழக்கமான திட்டத்திற்கு மாறும் வணிகங்கள்"
            ]
          }
        },
        { 
          title: 'டிடிஎஸ் சேவைகள்', 
          text: 'உங்கள் வணிகத்திற்கான விரிவான டிடிஎஸ் மேலாண்மை மற்றும் தாக்கல் சேவைகள்.',
          features: [
            'டான் (TAN) விண்ணப்பம்',
            'படிவம் 24Q, 26Q தாக்கல்',
            'முன்கூட்டிய வரி மற்றும் சாலாண் மேலாண்மை',
            'படிவம் 16/16A உருவாக்கம்',
            'டிடிஎஸ் நிலுவை மற்றும் கோரிக்கை தீர்வு'
          ],
          details: {
            desc: "தடையற்ற மூலத்தில் வரி பிடித்தம் (TDS) மேலாண்மை. உங்கள் வணிகம் எப்போதும் சட்டத்தின் சரியான பக்கத்தில் இருப்பதை உறுதிசெய்து, டிடிஎஸ் கணக்கீடு, இணக்கம் மற்றும் தாக்கல் ஆகியவற்றை நாங்கள் கையாளுகிறோம்.",
            whyTitle: "இணக்கமின்மையின் செலவு",
            whyDesc: "டிடிஎஸ் நிலுவைகள் அதிக வட்டி கட்டணங்களுக்கும் (மாதத்திற்கு 1.5% வரை) வருமான வரித் துறையால் செலவுகள் அனுமதிக்கப்படாத நிலைக்கும் வழிவகுக்கும். எங்கள் முறையான டிடிஎஸ் மேலாண்மை பிழைகள் இல்லாமல் சரியான நேரத்தில் சலான் செலுத்துதலையும் காலாண்டு தாக்கல்களையும் உறுதி செய்கிறது.\n\nநாங்கள் தானியங்கி படிவம் 16/16A உருவாக்கத்தை வழங்குகிறோம் மற்றும் முந்தைய டிடிஎஸ் நிலுவைகளைத் தீர்த்து வைக்கிறோம்.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "விற்பனையாளர்களுக்கு வழக்கமாகப் பணம் செலுத்தும் வணிகங்கள்",
              "ஊதியப்பட்டியல் (Payroll) உள்ள நிறுவனங்கள்",
              "வாடகை செலுத்தும் வணிக வாடகைதாரர்கள்",
              "துணை ஒப்பந்ததாரர்களுக்குப் பணம் செலுத்தும் தொழில் வல்லுநர்கள்"
            ]
          }
        },
        { 
          title: 'ஊதிய மேலாண்மை', 
          text: 'துல்லியமான கணக்கீடுகள் மற்றும் சட்டரீதியான இணக்கத்துடன் முழுமையான ஊதிய மேலாண்மை.',
          features: [
            'பணியாளர் முதன்மை தரவு மேலாண்மை',
            'சம்பள அமைப்பு மற்றும் மாதாந்திர கணக்கீடு',
            'துல்லியமான ஊதியச் சீட்டுகள் மற்றும் ஊதியப் பதிவு',
            'சம்பளத்திற்கான டிடிஎஸ் மற்றும் படிவம் 16/16A',
            'PF/ESI/PT/EDLI பதிவு மற்றும் வருவாய் தாக்கல்',
            'முழுமையான மற்றும் இறுதித் தீர்வு'
          ],
          details: {
            desc: "சரியான நேரத்தில் மற்றும் துல்லியமான ஊதிய மேலாண்மை. சம்பளக் கணக்கீடு முதல் PF, ESI மற்றும் தொழில்முறை வரி போன்ற சட்டரீதியான இணக்கங்கள் வரை அனைத்தையும் நாங்கள் துல்லியமாகக் கையாளுகிறோம்.",
            whyTitle: "ஏன் ஊதியப்பட்டியலை அவுட்சோர்ஸ் செய்ய வேண்டும்?",
            whyDesc: "ஊதியப்பட்டியல் பிழைகள் பணியாளர் அதிருப்திக்கும் நிறுவனத்திற்கான சட்ட ரீதியான பொறுப்புகளுக்கும் வழிவகுக்கும். Byalance பிழையற்ற சம்பளச் சீட்டுகளை வழங்குகிறது மற்றும் அனைத்து சிக்கலான இணக்கத் தாக்கல்களையும் (PF, ESI, LWF) கையாளுகிறது.\n\nதற்போதைய தொழிலாளர் சட்டங்களுக்கு இணங்கும் அதே வேளையில் உங்கள் ஊழியர்களுக்கு வரிச் சேமிப்பிற்காக உங்கள் சம்பள கட்டமைப்புகள் மேம்படுத்தப்படுவதை நாங்கள் உறுதி செய்கிறோம்.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "வளர்ந்து வரும் குழுக்களைக் கொண்ட தொடக்க நிறுவனங்கள்",
              "10+ ஊழியர்களைக் கொண்ட MSMEகள்",
              "அவுட்சோர்ஸ் செய்யப்பட்ட HR இணக்கம் தேவைப்படும் நிறுவனங்கள்",
              "பல ஊழியர்களைக் கொண்ட ஆலோசகர்கள்"
            ]
          }
        },
        { 
          title: 'எம்ப்ளாயர் ஆஃப் ரெக்கார்ட் (EOR India)', 
          text: 'இந்தியாவில் உள்ளூர் நிறுவனம் எதையும் தொடங்காமல் சட்டப்பூர்வமாக ஊழியர்களைப் பணியமர்த்துங்கள். சம்பளம், பிஎஃப், இஎஸ்ஐ, டிடிஎஸ் மற்றும் வேலைவாய்ப்பு ஒப்பந்தங்களை நாங்கள் நிர்வகிக்கிறோம்.',
          features: [
            'Byalance கார்ப்பரேட் குறியீட்டின் கீழ் 100% சட்டப்பூர்வ இணக்கமான ஒப்பந்தங்கள்',
            'ஒரு ஊழியருக்கு மாதத்திற்கு $89 நிலையான கட்டணம் (USD இல் பில் செய்யப்படுகிறது)',
            'முழுமையான மாதாந்திர சம்பளக் கணக்கீடு மற்றும் நேரடி ஐஎன்ஆர் (INR) வங்கி பரிமாற்றம்',
            'சட்டப்பூர்வ பிஎஃப், இஎஸ்ஐ மற்றும் தொழில்முறை வரி மாதாந்திர தாக்கல்',
            'உங்கள் வெளிநாட்டு வணிகத்தை இணை வேலைவாய்ப்பு மற்றும் நிரந்தர வரி அபாயங்களிலிருந்து பாதுகாக்கவும்',
            'வாடிக்கையாளர்கள் மற்றும் ஊழியர்களுக்கான பிரத்யேக வாட்ஸ்அப் ஆதரவு மையம்'
          ],
          details: {
            desc: "இந்தியாவில் தொலைதூர மென்பொருள் உருவாக்குநர்கள், வடிவமைப்பாளர்கள் அல்லது ஆதரவு குழுக்களை பணியமர்த்துவதன் மூலம் உங்கள் உலகளாவிய வரம்பை விரிவாக்குங்கள். உள்ளூர் தொழிலாளர் சட்டங்களுக்கு முழுமையாக இணங்கி அனைத்தையும் நிர்வகிக்கும் பணியமர்த்துநரின் சட்டப் பொறுப்பை நாங்கள் ஏற்கிறோம்.",
            whyTitle: "இந்திய ஆட்சேர்ப்பை ஏன் அவுட்சோர்ஸ் செய்ய வேண்டும்?",
            whyDesc: "இந்தியாவில் துணை நிறுவனத்தைத் தொடங்குவதற்கு மாதக் கணக்காகும், ஆயிரக்கணக்கான டாலர்கள் செலவாகும் மற்றும் நிரந்தர ஒழுங்குமுறை சுமையை உருவாக்குகிறது. Byalance 3 நாட்களில் பணியமர்த்தலைத் தொடங்க உங்களை அனுமதிக்கிறது. PF/ESI பதிவு, மாதாந்திர சலான்கள், வரிப் பிடித்தங்கள் (TDS) மற்றும் பணியாளர் இறுதித் தீர்வுகளை எங்கள் நிறுவனம் மூலம் நாங்கள் நேரடியாகக் கையாளுகிறோம்.\n\nஎந்தத் தடையுமின்றி நீங்கள் பணியமர்த்துவதற்கு அனைத்தும் முழுமையாகக் கட்டமைக்கப்பட்டு சட்டப்பூர்வமாகத் தனிமைப்படுத்தப்பட்டுள்ளன.",
            whoTitle: "இது யாருக்கானது?",
            whoItems: [
              "இந்தியாவில் மென்பொருள் உருவாக்குநர்களை நியமிக்கும் வெளிநாட்டு ஸ்டார்ட்அப்கள்",
              "உள்ளூர் ஊழியர்களை நியமிக்கும் தொலைதூர-முதன்மை (Remote-first) உலகளாவிய நிறுவனங்கள்",
              "1–10 இந்திய ஊழியர்களை சட்டப்பூர்வமாக நியமிக்க விரும்பும் சிறு தொழில்கள்",
              "வளர்ச்சி அல்லது ஆதரவை அவுட்சோர்ஸ் செய்யும் உலகளாவிய முகமைகள்"
            ]
          }
        }
      ],
      keyDeliverables: 'முக்கிய சேவைகள் & வரம்பு',
      deliverablesScope: 'வழங்கப்படும் சேவைகள் & வரம்பு',
      serviceDetails: 'சேவை விவரங்கள்',
      fullDetails: 'முழு விவரங்கள்',
      ctaTitle: 'தனிப்பயன் கொள்முதல் மற்றும் இணக்க செயல்முறைகள்',
      ctaText: 'உங்கள் குறிப்பிட்ட வணிகத் தேவைகளுக்காக வடிவமைக்கப்பட்ட உலகளாவிய கொள்முதல், சுங்க இறக்குமதி அல்லது துணை கணக்கியல் மற்றும் இணக்க செயல்முறை தேவையா? பிரத்யேக வணிகத் தீர்வுகளுக்கு எங்களை நேரடியாகத் தொடர்பு கொள்ளவும்.',
      ctaButton: 'நேரடியாக தொடர்பு கொள்ள',
    },
    features: {
      title: 'ஏன் BYALANCE ஐ தேர்வு செய்ய வேண்டும்?',
      description: 'இந்தியா முழுவதும் உள்ள ஸ்டார்ட்அப்கள், ஆய்வகங்கள் மற்றும் வளர்ந்து வரும் வணிகங்களுக்கான முழுமையான உலகளாவிய கொள்முதல், இறக்குமதி அனுமதி மற்றும் ஜிஎஸ்டி-இணக்க டெலிவரி சேவைகள்.',
      items: [
        { title: 'வெளிப்படையான விலை', text: 'மறைமுக சுங்க வரிகள் அல்லது அந்நிய செலாவணி கட்டணங்கள் இல்லாத தெளிவான, முன்கூட்டிய INR லேண்டட் விலை.' },
        { title: 'உள்ளூர் மொழி ஆதரவு', text: 'உங்களுக்கு விருப்பமான மொழியில் தொடர்புகொள்ளுங்கள். உள்ளூர் வணிகத் தேவைகளை நாங்கள் புரிந்துகொள்கிறோம்.' },
        { title: 'முழுமையான இணக்கம்', text: 'விநியோகஸ்தர் ஆதாரம் மற்றும் பில் ஆஃப் என்ட்ரி முதல் ஜிஎஸ்டி வரி இன்வாய்ஸ் வரை முழுமையான இறக்குமதி மற்றும் சட்ட இணக்க மேலாண்மை.' },
        { title: 'ஸ்டார்ட்அப் மற்றும் MSME ஏற்றது', text: 'ஒரு R&D மாதிரியிலிருந்து வழக்கமான வணிக ஏற்றுமதி வரை நெகிழ்வான கொள்முதல். நம்பிக்கையுடன் வளருங்கள்.' }
      ]
    },
    pricing: {
      title: 'வெளிப்படையான விலை',
      description: 'உங்கள் வணிகத் தேவைகளுக்குப் பொருந்தும் திட்டத்தைத் தேர்ந்தெடுக்கவும். எளிமையானது, தெளிவானது மற்றும் பயனுள்ளது.',
      starter: 'ஸ்டார்ட்டர் திட்டம்',
      starterPrice: '₹1,999 – ₹6,999',
      perMonth: '/மாதம்',
      starterFeatures: ['ஜிஎஸ்டி கணக்குகள்', 'அடிப்படை கணக்குப்பதிவு', 'விற்பனை மற்றும் கொள்முதல் பதிவுகள்', 'மாதாந்திர நிதி அறிக்கைகள்'],
      recommended: 'பரிந்துரைக்கப்படுகிறது',
      growth: 'வளர்ச்சித் திட்டம்',
      growthPrice: '₹7,499 – ₹14,999',
      growthFeatures: ['ஜிஎஸ்டி கணக்குகள் மற்றும் இணக்கம்', 'டிடிஎஸ் கணக்குகள் மற்றும் தாக்கல்', 'முழுமையான கணக்கியல் மற்றும் கணக்குப்பதிவு', 'வங்கி கணக்கு சரிபார்ப்பு', 'நிதி அறிக்கைகள் (P&L, இருப்புநிலை)'],
      pro: 'புரோ திட்டம்',
      proPrice: '₹15,499 – ₹20,000+',
      proFeatures: ['ஜிஎஸ்டி மற்றும் டிடிஎஸ் முழுமையான மேலாண்மை', 'ஊதியச் செயலாக்கம்', 'முழுமையான கணக்கியல் சேவைகள்', 'மேம்பட்ட நிதி அறிக்கைகள்', 'முன்னுரிமை ஆதரவு'],
      notIdeal: 'சிறந்த விலை இல்லையா?',
      notIdealDesc: 'தனிப்பயனாக்கப்பட்ட தீர்வு வேண்டுமா? உங்கள் குறிப்பிட்ட தேவைகளைப் பற்றி விவாதிப்போம்.',
      plans: [
        { name: 'ஸ்டார்ட்டர் திட்டம்', price: '₹1,999 – ₹6,999', period: '/மாதம்', features: ['ஜிஎஸ்டி கணக்குகள்', 'அடிப்படை கணக்குப்பதிவு', 'விற்பனை மற்றும் கொள்முதல் பதிவுகள்', 'மாதாந்திர நிதி அறிக்கைகள்'] },
        { name: 'வளர்ச்சித் திட்டம்', price: '₹7,499 – ₹14,999', period: '/மாதம்', features: ['ஜிஎஸ்டி கணக்குகள் மற்றும் இணக்கம்', 'டிடிஎஸ் கணக்குகள் மற்றும் தாக்கல்', 'முழுமையான கணக்கியல் மற்றும் கணக்குப்பதிவு', 'வங்கி கணக்கு சரிபார்ப்பு', 'நிதி அறிக்கைகள் (P&L, இருப்புநிலை)'] },
        { name: 'புரோ திட்டம்', price: '₹15,499 – ₹20,000+', period: '/மாதம்', features: ['ஜிஎஸ்டி மற்றும் டிடிஎஸ் முழுமையான மேலாண்மை', 'ஊதியச் செயலாக்கம்', 'முழுமையான கணக்கியல் சேவைகள்', 'மேம்பட்ட நிதி அறிக்கைகள்', 'முன்னுரிமை ஆதரவு'] }
      ],
      button: 'திட்டத்தைத் தேர்ந்தெடு',
      customButton: 'தொடர்பு கொள்ளவும்',
    },
    cta: {
      choosePlan: 'தேர்ந்தெடு',
      chooseStarter: 'ஸ்டார்ட்டர் தேர்ந்தெடு',
      chooseGrowth: 'வளர்ச்சி தேர்ந்தெடு',
      choosePro: 'புரோ தேர்ந்தெடு',
      contactCustom: 'தனிப்பயன் விலைக்காக தொடர்பு கொள்ளவும்',
    },
    contact: {
      badge: 'நிபுணர் ஆலோசனை',
      title: 'உங்கள் உலகளாவிய கொள்முதல் மற்றும் இணக்கத்தை எளிதாக்க நீங்கள் தயாரா?',
      description: 'இன்றே எங்கள் கொள்முதல் மற்றும் இணக்க நிபுணர்களுடன் பேசுங்கள். தெளிவான லேண்டட் விலை மற்றும் தடையற்ற செயல்பாட்டிற்கு உங்கள் BOM அல்லது விசாரணையை அனுப்பவும்.',
      phone: 'எங்களை அழையுங்கள்',
      email: 'மின்னஞ்சல் அனுப்புங்கள்',
      location: 'எங்களை சந்திக்கவும்',
      locationAddress: '4வது கட்டம், ஜேபி நகர், பெங்களூரு, கர்நாடகா 560078',
      formTitle: 'நேரடி விசாரணைகள்',
      name: 'முழு பெயர்',
      emailLabel: 'மின்னஞ்சல் முகவரி',
      message: 'உங்கள் செய்தி',
      send: 'செய்தி அனுப்பு',
      dpdpConsentBefore: 'DPDP Act, 2023 இன் கீழ், ',
      dpdpPrivacyLink: 'தனியுரிமைக் கொள்கை',
      dpdpConsentAfter: 'யின் படி இந்த விசாரணைக்காக Byalance எனது தரவைச் செயலாக்க நான் ஒப்புக்கொள்கிறேன்.',
      sending: 'அனுப்பப்படுகிறது...',
      successMessage: 'படிவம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது! நாங்கள் விரைவில் உங்களைத் தொடர்பு கொள்வோம்.',
      errorTitle: 'சமர்ப்பிப்பு தோல்வியடைந்தது',
      errorHint: 'தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.',
      errorServerStatus: 'சர்வர் பிழை நிலையைக் காட்டியது.',
      errorServerNoDesc: 'விரிவான விளக்கமின்றி சர்வர் பிழையைக் காட்டியது.',
      errorNetwork: 'நெட்வொர்க், ஆஃப்லைன் அல்லது உலாவி இணைப்புச் சிக்கல்.',
    },
    footer: {
      about: 'கணக்கியல், வரி, பேரோல் மற்றும் EOR இணக்கத்தின் ஆதரவுடன் முழுமையான உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி இணக்கம்.',
      resources: 'ஆதாரங்கள்',
      expertise: 'முக்கிய நிபுணத்துவம்',
      headquarters: 'தலைமையகம்',
      addressLine1: '4வது கட்டம், ஜேபி நகர்',
      addressLine2: 'பெங்களூரு, கர்நாடகா 560078',
      privacy: 'தனியுரிமைக் கொள்கை',
      data: 'தரவு கையாளுதல் கொள்கை',
      refund: 'பணத்தைத் திரும்பப்பெறுதல் மற்றும் ரத்துசெய்கை கொள்கை',
      rights: '© 2027 Byalance. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    faqs: {
      title: faqTitles.home.ta,
      items: homeFAQsByLang.ta,
    },
    common: {
      learnMore: 'மேலும் அறிய',
      businessHours: 'வணிக நேரம்',
      businessHoursValue: 'திங்கள் - சனி, காலை 9:00 - மாலை 5:30',
      instantResponse: 'உடனடி பதில்',
      whatsappDesk: 'விரைவான லேண்டட் விலைப்பட்டியல் மற்றும் வழிகாட்டுதலுக்கு எங்கள் வாட்ஸ்அப் டெஸ்க் கொள்முதல் மற்றும் இணக்க நிபுணர்களால் நிர்வகிக்கப்படுகிறது.',
      messageNow: 'இப்போது செய்தி அனுப்புங்கள்',
      enterName: 'உங்கள் பெயரை உள்ளிடவும்',
      mobileNumber: 'மொபைல் எண்',
      enterMobile: 'உங்கள் மொபைல் எண்ணை உள்ளிடவும்',
      emailId: 'மின்னஞ்சல் ஐடி',
      enterEmail: 'உங்கள் மின்னஞ்சல் ஐடியை உள்ளிடவும்',
      businessType: 'வணிக வகை',
      selectBusinessType: 'உங்கள் வணிக வகையைத் தேர்ந்தெடுக்கவும்',
      businessTypes: [
        'தனிநபர் / உரிமையாளர்',
        'கூட்டுரிமை / எல்எல்பி',
        'தனியார் லிமிடெட் நிறுவனம்',
        'ஸ்டார்ட்அப் (பதிவு செய்யப்பட்டது)',
        'சில்லறை விற்பனையாளர் / இ-காமர்ஸ்',
        'சேவை வழங்குநர்',
        'இதர'
      ],
      accountingNeeds: 'உங்கள் தயாரிப்பு லிங்க், BOM அல்லது இணக்கத் தேவைகளைப் பகிரவும்...',
      gstinPending: 'GSTIN: நிலுவையில் உள்ளது',
      whatsIncluded: "என்ன சேர்க்கப்பட்டுள்ளது",
      getStartedToday: 'இன்றே தொடங்குங்கள்',
      chatWhatsapp: 'வாட்ஸ்அப்பில் அரட்டையடிக்கவும்',
      sendEnquiry: 'விசாரணை அனுப்பவும்',
      relatedServices: 'தொடர்புடைய சேவைகள்',
      backToServices: 'சேவைகளுக்குத் திரும்புக',
      loadingResources: 'பாதுகாப்பான ஆதாரங்கள் ஏற்றப்படுகின்றன...',
    },
    servicePage: {
      badge: 'சிறந்த சேவை',
      framework: 'இணக்க கட்டமைப்பு',
      description: 'நவீன வணிகங்களுக்காக வடிவமைக்கப்பட்ட பிரத்யேக {{title}} தீர்வுகளை நாங்கள் வழங்குகிறோம். எங்களது வழிமுறை தொழில்நுட்பத்தால் இயங்கும் செயல்திறனுடன் கடுமையான இணக்கத் தரங்களை ஒருங்கிணைக்கிறது.',
      features: [
        { t: 'நிபுணர் தணிக்கை', d: 'மூத்த நிபுணர்களால் மதிப்பாய்வு செய்யப்பட்ட தாக்கல்.' },
        { t: 'காலக்கெடு முத்திரை', d: 'சட்டரீதியான காலக்கெடுவுடன் உத்தரவாதம் அளிக்கப்பட்ட இணக்கம்.' },
        { t: 'டிஜிட்டல் வால்ட்', d: 'அனைத்து நிதி பதிவுகளின் பாதுகாப்பான, குறியாக்கம் செய்யப்பட்ட சேமிப்பு.' },
        { t: 'மூலோபாய ஆலோசனை', d: 'மூத்த வரி ஆலோசகர்களுடன் நேரடி தொடர்பு.' },
      ],
      ctaTitle: 'ஆன்போர்டிங்கைத் தொடங்குங்கள்',
      ctaText: 'தங்கள் செயல்பாட்டு நேர்மைக்காக Byalance ஐ நம்பும் 200+ வணிகங்களில் இணையுங்கள். உங்கள் சேவை நிலைகளைத் தனிப்பயனாக்க ஆன்போர்டிங் நிபுணரிடம் பேசுங்கள்.',
      ctaButton: 'வாட்ஸ்அப் மூலம் இணையுங்கள்',
    },
    serviceDetail: {
      accounting: {
        title: "கணக்கியல் மற்றும் கணக்குப்பதிவு",
        desc: "துல்லியமான மற்றும் சரியான நேர கணக்குப்பதிவு ஒவ்வொரு ஆரோக்கியமான வணிகத்தின் அடித்தளமாகும். தினசரிப் பதிவுகள் முதல் ஆண்டின் இறுதி வரை உங்கள் முழு கணக்கியல் சுழற்சியையும் நாங்கள் நிர்வகிக்கிறோம், இதனால் நீங்கள் எப்போதும் தெளிவான நிதி நிலையைப் பெற முடியும்.",
        ctaDesc: "இலவச ஆலோசனையை முன்பதிவு செய்யுங்கள். உங்கள் தற்போதைய அமைப்பை மதிப்பாய்வு செய்து சரியான திட்டத்தை நாங்கள் பரிந்துரைப்போம்.",
        features: [
          "விற்பனை, கொள்முதல் மற்றும் செலவுப் பதிவுகள்",
          "வங்கி சமரசம் (மாதாந்திரம்)",
          "ரொக்கப் புத்தகம் மற்றும் சில்லறை செலவு பராமரிப்பு",
          "ஜர்னல் பதிவுகள் மற்றும் தேய்மான அட்டவணைகள்",
          "பேரேடு மற்றும் விற்பனையாளர் சமரசம்",
          "ட்ரையல் பேலன்ஸ், P&L மற்றும் இருப்புநிலை குறிப்பு",
          "பணம் வர வேண்டியவை மற்றும் செலுத்த வேண்டியவை கண்காணிப்பு",
          "தரவு அமைப்பு, சுத்தம் மற்றும் இடம்பெயர்வு",
          "மாதாந்திர மற்றும் ஆண்டு இறுதி கணக்கு முடிப்பு ஆதரவு",
        ],
        whyTitle: "இது ஏன் முக்கியமானது?",
        whyDesc: "துல்லியமான கணக்குகள் இல்லாமல், நீங்கள் இருட்டில் பயணிப்பது போன்றது. தாமதமான அல்லது தவறான கணக்குகள் என்பது வரி சலுகைகளை இழப்பது, தவறான ஜிஎஸ்டி தாக்கல் மற்றும் பணப்புழக்கம் பற்றிய தெளிவு இல்லாததைக் குறிக்கும். Byalance ஒவ்வொரு மாதமும் உங்கள் பதிவுகளைச் சுத்தமாக வைத்திருக்க உதவுகிறது, இதனால் எதுவும் விடுபடாமல் இருக்கும்.\n\nநாங்கள் Tally, Zoho Books, QuickBooks மற்றும் Excel ஆகியவற்றுடன் வேலை செய்கிறோம்; உங்கள் குழு ஏற்கனவே எதைப் பயன்படுத்துகிறதோ அதிலேயே பணியாற்றுகிறோம். உங்கள் பணிப்பாய்வில் எந்த தடையும் இருக்காது.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "சில்லறை மற்றும் வர்த்தக வணிகங்கள்",
          "தொடக்க நிறுவனங்கள் (Startups) மற்றும் ஆரம்ப கட்ட நிறுவனங்கள்",
          "சேவை வழங்குநர்கள் மற்றும் ஆலோசகர்கள்",
          "MSMEகள் மற்றும் சிறு உற்பத்தியாளர்கள்",
          "மின்-வணிக (E-commerce) விற்பனையாளர்கள்",
        ]
      },
      gst: {
        title: "ஜிஎஸ்டி சேவைகள்",
        desc: "பண்டங்கள் மற்றும் சேவைகள் வரி (GST) விதிமுறைகளுடன் முழுமையாக இணங்கி இருங்கள். பதிவு முதல் மாதாந்திர/ஆண்டுத் தாக்கல் மற்றும் சமரசம் வரை, நாங்கள் உங்கள் ஜிஎஸ்டி சுழற்சியின் ஒவ்வொரு அம்சத்தையும் கையாளுகிறோம்; இதனால் நீங்கள் ஒருபோதும் காலக்கெடுவைத் தவறவிட மாட்டீர்கள் அல்லது உள்ளீட்டு வரிச் சலுகையை இழக்க மாட்டீர்கள்.",
        ctaDesc: "இலவச ஆலோசனையை முன்பதிவு செய்யுங்கள். உங்கள் தற்போதைய ஜிஎஸ்டி நிலையைத் தணிக்கை செய்து தெளிவான இணக்க அட்டவணையை அமைப்போம்.",
        features: [
          "ஜிஎஸ்டி பதிவு (வழக்கமான & கலவை)",
          "GSTR-1 தாக்கல் (மாதாந்திரம் / காலாண்டு)",
          "GSTR-3B தாக்கல் (மாதாந்திரம்)",
          "GSTR-9 ஆண்டுத் தாக்கல்",
          "ஜிஎஸ்டி உள்ளீட்டு வரிச் சலுகை பொருத்தம் (2B vs ஏடுகள்)",
          "இ-இன்வாய்ஸ் & இ-வே பில் இணக்கம்",
          "ஜிஎஸ்டி திருத்தங்கள் மற்றும் சமரசம்",
          "தாமதக் கட்டணம் மற்றும் அபராதம் தீர்வு",
        ],
        whyTitle: "சரியான நேரத்தில் ஜிஎஸ்டி தாக்கல் ஏன் முக்கியம்?",
        whyDesc: "தாமதமான அல்லது தவறான ஜிஎஸ்டி தாக்கல்கள் ஒரு நாளைக்கு ஒரு ரிட்டர்னுக்கு ₹200 வரை அபராதத்தை ஈர்க்கும் மற்றும் உங்கள் வாடிக்கையாளர்கள் உள்ளீட்டு வரிச் சலுகையைப் பெறுவதைத் தடுத்து வணிக உறவுகளைப் பாதிக்கலாம். Byalance ஒவ்வொரு காலக்கெடுவிற்கும் முன்பாக உங்கள் தாக்கல்களைத் துல்லியமாகச் செய்கிறது மற்றும் மாதந்தோறும் கொள்முதல் பதிவுகளுடன் GSTR-2B ஐ ஒப்பிட்டுச் சரிபார்க்கிறது.\n\nஎதுவும் விடுபடாமல் இருக்க ஜிஎஸ்டிஎன் போர்டல் அறிவிப்புகள் மற்றும் ஆலோசனைத் தொடர்புகளையும் நாங்கள் கண்காணிக்கிறோம்.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "ஆண்டு விற்றுமுதல் ₹40 லட்சத்திற்கு மேல் உள்ள வணிகங்கள்",
          "மின்-வணிக விற்பனையாளர்கள் & சந்தை விற்பனையாளர்கள்",
          "ஏற்றுமதியாளர்கள் மற்றும் இறக்குமதியாளர்கள்",
          "ஜிஎஸ்டி வரம்பைக் கடக்கும் சேவை வழங்குநர்கள்",
          "கலவை திட்டத்திலிருந்து வழக்கமான திட்டத்திற்கு மாறும் வணிகங்கள்",
        ]
      },
      itr: {
        title: "ஐடிஆர் சேவைகள்",
        desc: "உங்கள் வருமான வரித் தாக்கலை (ITR) சரியான நேரத்தில் மற்றும் துல்லியமாகத் தாக்கல் செய்வது சட்டரீதியான தேவை மட்டுமல்ல; இது கடன்கள், விசாக்கள் மற்றும் அரசாங்க ஒப்பந்தங்களைப் பெற உதவுகிறது. ஆவண சேகரிப்பு முதல் அறிவிப்பு பதில்கள் வரை அனைத்தையும் Byalance கையாண்டு, மன அழுத்தமில்லாத இணக்கத்தை உறுதி செய்கிறது.",
        ctaDesc: "உங்கள் Form 16 அல்லது வருமான விவரங்களைப் பகிருங்கள். மீதமுள்ளவற்றை நாங்கள் கையாண்டு காலக்கெடுவிற்கு முன்பாகத் தாக்கல் செய்வோம்.",
        features: [
          "பொருந்தக்கூடிய சரிபார்ப்பு (கட்டாயமா அல்லது விருப்பமான தாக்கலா)",
          "பான்–ஆதார் இணைப்பு சரிபார்ப்பு",
          "மொத்த வருமானம் மற்றும் வரிப் பொறுப்பு கணக்கீடு",
          "படிவம் 26AS, AIS & TIS மதிப்பாய்வு",
          "வருமானம் மற்றும் விலக்கு ஆவணங்கள் (படிவம் 16, வங்கி அறிக்கைகள்)",
          "சரியான ஐடிஆர் படிவத்தைத் தாக்கல் செய்தல் (ITR-1 முதல் ITR-7 வரை)",
          "திருத்தப்பட்ட வருமான வரித் தாக்கல்",
          "அறிவிப்பு மற்றும் விசாரணை ஆதரவு (143(1), 139(9), 143(2) பதில்கள்)",
          "வரித் திட்டமிடல் மற்றும் முன்கூட்டிய வரி ஆலோசனை",
        ],
        whyTitle: "துல்லியமான ஐடிஆர் தாக்கல் ஏன் முக்கியம்?",
        whyDesc: "தவறான ஐடிஆர் படிவம் அல்லது தவறவிட்ட அட்டவணை பிரிவு 139(9)-இன் கீழ் குறைபாடுள்ள தாக்கல் அறிவிப்பைத் தூண்டலாம், இது அபராதங்களுக்கும் தீவிர நிகழ்வுகளில் சட்ட நடவடிக்கைக்கும் வழிவகுக்கும். எங்களது குழு தாக்கல் செய்வதற்கு முன் படிவம் 26AS, AIS மற்றும் வங்கி அறிக்கைகளுடன் உங்கள் வருமானத்தைப் பொருத்திப் பார்க்கிறது, இதனால் உங்கள் தாக்கல் முழுமையாகப் பாதுகாப்பாக இருக்கும்.\n\nஒவ்வொரு ஆண்டும் உங்கள் வரிச் செலவைக் குறைக்க பிரிவுகள் 80C, 80D, 80G, HRA மற்றும் LTA ஆகியவற்றின் கீழ் சட்டப்பூர்வ வரி விலக்குகள் குறித்தும் நாங்கள் ஆலோசனை வழங்குகிறோம்.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "சம்பளம் பெறுபவர்கள் (படிவம் 16 வைத்திருப்பவர்கள்)",
          "சுயதொழில் செய்பவர்கள் (மருத்துவர்கள், வழக்கறிஞர்கள், ஆலோசகர்கள்)",
          "வணிக உரிமையாளர்கள் மற்றும் நிறுவன உரிமையாளர்கள்",
          "உள்நாட்டு அல்லது வெளிநாட்டு வருமானம் கொண்ட ஃப்ரீலான்ஸர்கள்",
          "HUFகள் மற்றும் கூட்டு நிறுவனங்கள்",
          "நிறுவனங்கள் மற்றும் LLPகள்",
        ]
      },
      tds: {
        title: "டிடிஎஸ் சேவைகள்",
        desc: "தடையற்ற மூலத்தில் வரி பிடித்தம் (TDS) மேலாண்மை. உங்கள் வணிகம் எப்போதும் சட்டத்தின் சரியான பக்கத்தில் இருப்பதை உறுதிசெய்து, டிடிஎஸ் கணக்கீடு, இணக்கம் மற்றும் தாக்கல் ஆகியவற்றை நாங்கள் கையாளுகிறோம்.",
        ctaDesc: "இலவச ஆலோசனையை முன்பதிவு செய்யுங்கள். உங்கள் தற்போதைய TDS பொறுப்புகளை மதிப்பாய்வு செய்து நிலுவைகளைத் தவிர்க்க ஒரு அமைப்பை உருவாக்குவோம்.",
        features: [
          "TAN விண்ணப்பம்",
          "படிவம் 24Q, 26Q தாக்கல்",
          "முன்கூட்டிய வரி & சலான் மேலாண்மை",
          "படிவம் 16/16A உருவாக்கம்",
          "டிடிஎஸ் நிலுவை மற்றும் தேவைத் தீர்வு",
        ],
        whyTitle: "இணக்கமின்மையின் செலவு",
        whyDesc: "டிடிஎஸ் நிலுவைகள் அதிக வட்டி கட்டணங்களுக்கும் (மாதத்திற்கு 1.5% வரை) வருமான வரித் துறையால் செலவுகள் அனுமதிக்கப்படாத நிலைக்கும் வழிவகுக்கும். எங்கள் முறையான டிடிஎஸ் மேலாண்மை பிழைகள் இல்லாமல் சரியான நேரத்தில் சலான் செலுத்துதலையும் காலாண்டு தாக்கல்களையும் உறுதி செய்கிறது.\n\nநாங்கள் தானியங்கி படிவம் 16/16A உருவாக்கத்தை வழங்குகிறோம் மற்றும் முந்தைய டிடிஎஸ் நிலுவைகளைத் தீர்த்து வைக்கிறோம்.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "விற்பனையாளர்களுக்கு வழக்கமாகப் பணம் செலுத்தும் வணிகங்கள்",
          "ஊதியப்பட்டியல் (Payroll) உள்ள நிறுவனங்கள்",
          "வாடகை செலுத்தும் வணிக வாடகைதாரர்கள்",
          "துணை ஒப்பந்ததாரர்களுக்குப் பணம் செலுத்தும் தொழில் வல்லுநர்கள்",
        ]
      },
      payroll: {
        title: "ஊதியப்பட்டியல் செயலாக்கம்",
        desc: "சரியான நேரத்தில் மற்றும் துல்லியமான ஊதிய மேலாண்மை. சம்பளக் கணக்கீடு முதல் PF, ESI மற்றும் தொழில்முறை வரி போன்ற சட்டரீதியான இணக்கங்கள் வரை அனைத்தையும் நாங்கள் துல்லியமாகக் கையாளுகிறோம்.",
        ctaDesc: "உங்கள் பணியாளர் எண்ணிக்கை மற்றும் CTC விவரங்களைப் பகிருங்கள். உங்கள் ஊதியப்பட்டியல் அமைப்பை உருவாக்கி முதல் மாதத்திலிருந்தே நாங்கள் பொறுப்பேற்போம்.",
        features: [
          "பணியாளர் முதன்மைத் தரவு மேலாண்மை",
          "சம்பள அமைப்பு மற்றும் மாதாந்திர கணக்கீடுகள்",
          "துல்லியமான சம்பளச் சீட்டுகள் மற்றும் ஊதியப்பட்டியல் பதிவேடு",
          "சம்பளத்தின் மீதான டிடிஎஸ் மற்றும் படிவம் 16/16A",
          "PF/ESI/PT/EDLI பதிவு மற்றும் வருவாய் தாக்கல்",
          "முழு மற்றும் இறுதித் தீர்வு (Full & Final Settlement)",
        ],
        whyTitle: "ஏன் ஊதியப்பட்டியலை அவுட்சோர்ஸ் செய்ய வேண்டும்?",
        whyDesc: "ஊதியப்பட்டியல் பிழைகள் பணியாளர் அதிருப்திக்கும் நிறுவனத்திற்கான சட்ட ரீதியான பொறுப்புகளுக்கும் வழிவகுக்கும். Byalance பிழையற்ற சம்பளச் சீட்டுகளை வழங்குகிறது மற்றும் அனைத்து சிக்கலான இணக்கத் தாக்கல்களையும் (PF, ESI, LWF) கையாளுகிறது.\n\nதற்போதைய தொழிலாளர் சட்டங்களுக்கு இணங்கும் அதே வேளையில் உங்கள் ஊழியர்களுக்கு வரிச் சேமிப்பிற்காக உங்கள் சம்பள கட்டமைப்புகள் மேம்படுத்தப்படுவதை நாங்கள் உறுதி செய்கிறோம்.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "வளர்ந்து வரும் குழுக்களைக் கொண்ட தொடக்க நிறுவனங்கள்",
          "10+ ஊழியர்களைக் கொண்ட MSMEகள்",
          "அவுட்சோர்ஸ் செய்யப்பட்ட HR இணக்கம் தேவைப்படும் நிறுவனங்கள்",
          "பல ஊழியர்களைக் கொண்ட ஆலோசகர்கள்",
        ]
      },
      eor: {
        title: "எம்ப்ளாயர் ஆஃப் ரெக்கார்ட் (EOR India)",
        desc: "இந்தியாவில் ஒரு நிறுவனத்தை உருவாக்காமல் சட்டப்பூர்வமாக பணியாளர்களை நியமிக்கவும். பூஜ்ஜிய நிரந்தர நிறுவன (permanent establishment) அபாயத்துடன் ஊதியப்பட்டியல், PF, ESI, TDS மற்றும் வேலைவாய்ப்பு ஒப்பந்தங்களை நாங்கள் கையாளுகிறோம்.",
        ctaDesc: "உங்கள் ஆட்சேர்ப்பு தேவைகளைப் பகிரவும். 3-5 வேலை நாட்களில் இணக்கமான உங்கள் இந்தியக் குழுவை நாங்கள் அமைப்போம்.",
        features: [
          "Byalance கார்ப்பரேட் குறியீடுகளின் கீழ் 100% சட்டப்பூர்வ ஒப்பந்தங்கள்",
          "மாதத்திற்கு $89/பணியாளர் வெளிப்படையான கட்டணம் (USD இல் பில் செய்யப்படுகிறது)",
          "முழுமையான மாதாந்திர ஊதியக் கணக்கீடுகள் & INR இல் வங்கிப் பரிமாற்றம்",
          "சட்டப்பூர்வ PF, ESI மற்றும் தொழில்முறை வரி மாதாந்திர தாக்கல்கள்",
          "உங்கள் வெளிநாட்டு வணிகத்தை இணை வேலைவாய்ப்பு மற்றும் நிரந்தர வரி அபாயங்களிலிருந்து பாதுகாக்கவும்",
          "வாடிக்கையாளர்கள் மற்றும் ஊழியர்களுக்கான பிரத்யேக வாட்ஸ்அப் உதவி மையம்"
        ],
        whyTitle: "இந்திய ஆட்சேர்ப்பை ஏன் அவுட்சோர்ஸ் செய்ய வேண்டும்?",
        whyDesc: "இந்தியாவில் துணை நிறுவனத்தைத் தொடங்குவதற்கு மாதக் கணக்காகும், ஆயிரக்கணக்கான டாலர்கள் செலவாகும் மற்றும் நிரந்தர ஒழுங்குமுறை சுமையை உருவாக்குகிறது. Byalance 3 நாட்களில் பணியமர்த்தலைத் தொடங்க உங்களை அனுமதிக்கிறது. PF/ESI பதிவு, மாதாந்திர சலான்கள், வரிப் பிடித்தங்கள் (TDS) மற்றும் பணியாளர் இறுதித் தீர்வுகளை எங்கள் நிறுவனம் மூலம் நாங்கள் நேரடியாகக் கையாளுகிறோம்.\n\nஎந்தத் தடையுமின்றி நீங்கள் பணியமர்த்துவதற்கு அனைத்தும் முழுமையாகக் கட்டமைக்கப்பட்டு சட்டப்பூர்வமாகத் தனிமைப்படுத்தப்பட்டுள்ளன.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "இந்தியாவில் மென்பொருள் உருவாக்குநர்களை நியமிக்கும் வெளிநாட்டு ஸ்டார்ட்அப்கள்",
          "உள்ளூர் ஊழியர்களை நியமிக்கும் தொலைதூர-முதன்மை உலகளாவிய நிறுவனங்கள்",
          "1–10 இந்திய ஊழியர்களை சட்டப்பூர்வமாக நியமிக்க விரும்பும் சிறு தொழில்கள்",
          "வளர்ச்சி அல்லது ஆதரவை அவுட்சோர்ஸ் செய்யும் உலகளாவிய முகமைகள்"
        ]
      },
      procurement: {
        title: "கொள்முதல் மற்றும் இறக்குமதி இணக்கம்",
        desc: "Byalance தனது சொந்த வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து தயாரிப்புகளை வாங்கி இறக்குமதி செய்கிறது, சுங்க அனுமதியை கையாண்டு, வெளிப்படையான சேவைக் கட்டணத்துடன் இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் சிறு தொழில்களுக்கு விநியோகிக்கிறது.",
        ctaDesc: "வாட்ஸ்அப்பில் உங்கள் தயாரிப்பு லிங்க், BOM அல்லது பார்ட் எண்ணைப் பகிரவும். INR இல் முழுமையான லேண்டட் செலவு மதிப்பீட்டை நாங்கள் அனுப்புவோம்.",
        features: [
          "உலகளாவிய விநியோகஸ்தர் ஆதாரம் & RFQ நிர்வாகம்",
          "சர்வதேச விநியோகஸ்தர் அந்நிய செலாவணி (Forex) கொடுப்பனவுகள்",
          "இறக்குமதி ஆவணங்கள் & HSN வகைப்பாடு",
          "லேண்டட் செலவு மதிப்பீடு & சுங்க இணக்கம்",
          "DHL / FedEx / UPS எக்ஸ்பிரஸ் ஒருங்கிணைப்பு",
          "இறக்குமதி வரி கையாளுதல் & பில் ஆஃப் என்ட்ரி நிர்வாகம்",
          "ஜிஎஸ்டி ஆவணங்கள் & ஜிஎஸ்டி வரி இன்வாய்ஸ்",
          "இந்தியா முழுவதும் எங்கும் வீட்டு வாசலில் உள்நாட்டு டெலிவரி"
        ],
        whyTitle: "உலகளாவிய கொள்முதலை ஏன் அவுட்சோர்ஸ் செய்ய வேண்டும்?",
        whyDesc: "இந்தியாவில் எலக்ட்ரானிக்ஸ், உதிரிபாகங்கள் அல்லது சிறப்பு உபகரணங்களை இறக்குமதி செய்வது சிக்கலான சுங்க அறிவிப்புகள், HSN வகைப்பாடு, அந்நிய செலாவணி கொடுப்பனவுகள், பில் ஆஃப் என்ட்ரி (Bill of Entry) தாக்கல் மற்றும் DHL அல்லது FedEx போன்ற நிறுவனங்களுடனான சரக்கு போக்குவரத்து சிக்கல்களை உள்ளடக்கியது. Byalance உங்கள் பிரத்யேக இறக்குமதி மற்றும் கொள்முதல் செயல்பாட்டுக் குழுவாக செயல்பட்டு, தடையற்ற அனுமதியை உறுதிசெய்து இன்புட் டேக்ஸ் கிரெடிட்டிற்கான (Input Tax Credit) சரியான ஜிஎஸ்டி வரி இன்வாய்ஸுடன் நேரடியாக உங்கள் வீட்டு வாசலில் டெலிவரி செய்கிறது.",
        whoTitle: "இது யாருக்கானது?",
        whoItems: [
          "ஸ்டார்ட்அப்கள் & வன்பொருள் கண்டுபிடிப்பாளர்கள்",
          "R&D ஆய்வகங்கள் & தயாரிப்பு மேம்பாட்டு மையங்கள்",
          "ரோபாட்டிக்ஸ் & மெகாட்ரானிக்ஸ் நிறுவனங்கள்",
          "எலக்ட்ரானிக்ஸ் உற்பத்தியாளர்கள் & அசெம்பிளர்கள்",
          "தொழில்துறை ஆட்டோமேஷன் நிறுவனங்கள்",
          "பல்கலைக்கழகங்கள் & பொறியியல் குழுக்கள்",
          "சிறு மற்றும் நடுத்தர தொழில்கள் (MSMEs) & சிறு உற்பத்தியாளர்கள்"
        ]
      }
    }
  },
};

function deepMergeFallback<T>(base: T, target: any): T {
  if (!target) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(target)) return base;
    if (base.every(item => typeof item === 'string')) {
      return (target.length > 0 ? target : base) as any;
    }
    return base.map((item, index) => {
      if (target[index] !== undefined) {
        if (typeof item === 'object' && item !== null) {
          return deepMergeFallback(item, target[index]);
        }
        return target[index];
      }
      return item;
    }) as any;
  }
  if (typeof base === 'object' && base !== null) {
    const result: any = { ...base };
    for (const key of Object.keys(base)) {
      if (target[key] !== undefined) {
        if (typeof (base as any)[key] === 'object' && (base as any)[key] !== null) {
          result[key] = deepMergeFallback((base as any)[key], target[key]);
        } else {
          result[key] = target[key];
        }
      }
    }
    return result;
  }
  return target;
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('byalance_language');
        if (saved && ['en', 'hi', 'kn', 'te', 'mr', 'ta'].includes(saved)) {
          return saved as Language;
        }
      } catch (e) {
        console.warn('Unable to access localStorage for language preference:', e);
      }
    }
    return 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('byalance_language', lang);
      } catch (e) {
        console.warn('Unable to save language preference to localStorage:', e);
      }
    }
  };

  const t = React.useMemo(() => {
    if (language === 'en') return translations.en;
    const langObj = (translations as any)[language];
    return deepMergeFallback(translations.en, langObj);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
