import SEO from '../SEO';
import React, { useState } from 'react';
import { ShieldCheck, Check, DollarSign, ArrowLeft, Building2, HelpCircle, ChevronDown } from "lucide-react";
import { useLanguage, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';

type EorLocale = {
  backToServices: string;
  breadcrumbName: string;
  heroBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDesc: string;
  feeLabel: string;
  feeDesc: string;
  slaValue: string;
  slaLabel: string;
  slaDesc: string;
  calloutBadge: string;
  calloutQuotePrefix: string;
  calloutQuoteHighlight: string;
  calloutQuoteSuffix: string;
  calloutCta: string;
  howTitle: string;
  howDesc: string;
  howSteps: { title: string; desc: string }[];
  pricingBadge: string;
  pricingTitle: string;
  pricingDescPrefix: string;
  pricingDescHighlight: string;
  pricingDescSuffix: string;
  clientFundsCard: {
    title: string;
    subtitle: string;
    items: string[];
    footerLabel: string;
    footerValue: string;
  };
  includedCard: {
    badge: string;
    title: string;
    subtitle: string;
    items: string[];
    footerLabel: string;
    footerValue: string;
  };
  faqBadge: string;
  faqTitle: string;
  faqDesc: string;
  ctaTitle: string;
  ctaDesc: string;
  chatWhatsapp: string;
  sendEnquiry: string;
  footerTag: string;
  stepLabel: string;
  illustrationSteps: { title: string; desc: string; stageLabel: string }[];
  diagram: {
    clientEntity: string;
    preFunds: string;
    netCtc: string;
    statMatch: string;
    flatFee: string;
    usdTransfer: string;
    byalanceAc: string;
    heldUsd: string;
    clearedLocal: string;
    forCompliance: string;
    securePortal: string;
    legalEmployer: string;
    convNode: string;
    usdToInr: string;
    bankRates: string;
    taxCompliant: string;
    disburseInr: string;
    indianEmployee: string;
    onTime: string;
    directWire: string;
    smsTrig: string;
    payslipSent: string;
    byalanceComp: string;
    deductFiles: string;
    epfLabel: string;
    esicLabel: string;
    tdsPtLabel: string;
    portalReturns: string;
    govtIndia: string;
    govtPortals1: string;
    govtPortals2: string;
    challanGen: string;
  };
};

const eorI18n: Record<Language, EorLocale> = {
  en: {
    backToServices: "Back to Services",
    breadcrumbName: "EOR Services for India",
    heroBadge: "Compliant Remote Hiring",
    heroTitle: "Hire & Pay in India Legally ",
    heroTitleHighlight: "Without an Indian Entity",
    heroDesc: "Byalance acts as your trusted Employer of Record (EOR) in India. We legally onboard your talent, register them under our statutory compliance codes, and handle monthly PF, ESI, PT, and TDS filings. You retain complete operational control, while we shoulder 100% of the local employer liability.",
    feeLabel: "Flat Service Fee",
    feeDesc: "per employee / month (USD)",
    slaValue: "3-5 Days",
    slaLabel: "Onboarding SLA",
    slaDesc: "fast, smooth, digital setup",
    calloutBadge: "Competitive Positioning",
    calloutQuotePrefix: "\"Typical global EOR platforms charge upwards of $299 to $599/month with rigid, automated support. Byalance delivers identical compliance safety for a flat ",
    calloutQuoteHighlight: "$89/month",
    calloutQuoteSuffix: ", paired with dedicated, hands-on WhatsApp support.\"",
    calloutCta: "Consult with EOR Expert",
    howTitle: "How Our EOR Fund & Compliance Flow Works",
    howDesc: "To guarantee bulletproof tax compliance and legal liability insulation, Indian law mandates that all payroll funds must flow directly through the legal employer. Here is our seamless 6-step flow:",
    howSteps: [
      { title: "Structure the CTC", desc: "We customize the employee's Cost-to-Company (CTC) parameters, breaking down Basic, HRA, PF allowances, Professional Tax, and TDS variables strictly optimized for Indian labor code compliance." },
      { title: "Onboard & Sign", desc: "Byalance signs the Master Services Agreement (MSA) with you, and a localized, fully compliant employment contract is signed directly between Byalance and the employee in India." },
      { title: "Refundable Deposit", desc: "We require a refundable security deposit (equivalent to 1-2 months of employee CTC). This acts as a buffer to secure salary timelines against international banking and wire settlement lags." },
      { title: "Client Funds (USD)", desc: "Each month, in advance, the client wires the full monthly cost (Employee Net Salary + Employer PF/ESI matches + our $89 EOR service fee) to Byalance's corporate business account in USD." },
      { title: "Salary & Tax Remittance", desc: "Byalance acts as the legal employer, converts the currency, disburses the net take-home salary to the employee's bank account, and deposits taxes and PF/ESI to government departments under our codes." },
      { title: "Compliant Records", desc: "Each month, you receive a complete payroll register, government challans, and salary payslips to maintain seamless corporate records and demonstrate absolute compliance." }
    ],
    pricingBadge: "Transparent Service Fee",
    pricingTitle: "EOR India Pricing & Transparent Cost Breakdown",
    pricingDescPrefix: "Flat ",
    pricingDescHighlight: "$89 / employee / month",
    pricingDescSuffix: " (billed in USD). You pay the exact cost of your employee plus our flat service fee, with zero markup on salaries or statutory contributions.",
    clientFundsCard: {
      title: "What you fund as the Client",
      subtitle: "Pass-through direct costs",
      items: [
        "Employee Net Take-Home Salary (negotiated with candidate).",
        "Employer-side PF contributions (12% of basic salary).",
        "Employer-side ESI, Professional Tax, and LWF (if applicable).",
        "Any performance bonuses, appraisals, or hardware allowances."
      ],
      footerLabel: "COMMITTED TO",
      footerValue: "100% direct pass-through at cost"
    },
    includedCard: {
      badge: "Flat $89 / Month",
      title: "What is included in our Service Fee",
      subtitle: "Fully covered administration",
      items: [
        "Drafting compliant employment contracts in line with Indian state codes.",
        "Monthly payroll computation, gross salary, and TDS deductions on salary.",
        "Filing and processing of EPF, ESIC, and State Professional Taxes under our codes.",
        "Form 16 generation, annual tax declarations, and employee query help desk.",
        "Dedicated support desk for both client HR and the local employees over WhatsApp."
      ],
      footerLabel: "NO TERMINATION FEE",
      footerValue: "Cancel any time with 30-day notice"
    },
    faqBadge: "Answering your Queries",
    faqTitle: "Frequently Asked Questions: India EOR Services",
    faqDesc: "Clear, direct answers to common compliance, timeline, and deposit questions.",
    ctaTitle: "Ready to Hire Your Indian Team Legally?",
    ctaDesc: "Don't spend thousands of dollars and months of delay setting up a local entity. Get up and running in 3 days under Byalance EOR for just $89/employee/month. Our onboarding experts will walk you through the contracts and CTC calculations.",
    chatWhatsapp: "Chat on WhatsApp",
    sendEnquiry: "Send an Enquiry",
    footerTag: "★ NO INITIAL OBLIGATION • CHAT DIRECTLY WITH AN ACCOUNTANT",
    stepLabel: "Step",
    illustrationSteps: [
      { title: "1. Client Funds in USD", desc: "Client transfers net salary + statutory contributions (PF/ESI/PT) + $89 fee to Byalance's business account in USD.", stageLabel: "Stage 1: International Payout Funding" },
      { title: "2. Compliant Disbursement", desc: "Byalance acts as the legal employer, converting funds to INR and disbursing net salary directly to the employee.", stageLabel: "Stage 2: Compliant Local Salary Release" },
      { title: "3. Direct Government Filing", desc: "Byalance directly deposits PF, ESI, Professional Tax, and TDS with government departments under our own codes.", stageLabel: "Stage 3: Direct Tax & Statutory Deposits" }
    ],
    diagram: {
      clientEntity: "Client (Foreign Entity)",
      preFunds: "Pre-funds Monthly:",
      netCtc: "• Employee Net CTC",
      statMatch: "• Statutory Matches",
      flatFee: "• Flat EOR Fee ($89)",
      usdTransfer: "USD Transfer",
      byalanceAc: "Byalance Secure A/C",
      heldUsd: "Funds held in USD",
      clearedLocal: "and legally cleared",
      forCompliance: "for local compliance",
      securePortal: "SECURE BANK PORTAL",
      legalEmployer: "Byalance (Legal Employer)",
      convNode: "CONVERSION NODE",
      usdToInr: "USD converted to INR",
      bankRates: "using official bank rates",
      taxCompliant: "100% Tax Compliant",
      disburseInr: "Disburse Net (INR)",
      indianEmployee: "Indian Employee",
      onTime: "Receives salary on-time",
      directWire: "via direct bank wire.",
      smsTrig: "• Bank SMS Triggered",
      payslipSent: "• Compliant Payslip Sent",
      byalanceComp: "Byalance Compliance",
      deductFiles: "Deducts & Files monthly:",
      epfLabel: "• EPF (Provident Fund)",
      esicLabel: "• ESIC (Health Insurance)",
      tdsPtLabel: "• TDS (Tax) & PT (State)",
      portalReturns: "Portal Returns",
      govtIndia: "Government of India",
      govtPortals1: "EPFO, ESIC, NSDL, and",
      govtPortals2: "state revenue portals.",
      challanGen: "CHALLAN GENERATED ✓"
    }
  },
  hi: {
    backToServices: "सेवाओं पर वापस जाएं",
    breadcrumbName: "भारत के लिए EOR सेवाएं",
    heroBadge: "अनुपालित रिमोट हायरिंग",
    heroTitle: "भारतीय कंपनी बनाए बिना ",
    heroTitleHighlight: "भारत में कानूनी रूप से नियुक्ति और भुगतान करें",
    heroDesc: "Byalance भारत में आपके विश्वसनीय Employer of Record (EOR) के रूप में काम करता है। हम कानूनी रूप से आपकी प्रतिभा को ऑनबोर्ड करते हैं, उन्हें अपने वैधानिक अनुपालन कोड के तहत पंजीकृत करते हैं और मासिक PF, ESI, PT तथा TDS फाइलिंग संभालते हैं।",
    feeLabel: "निश्चित सेवा शुल्क",
    feeDesc: "प्रति कर्मचारी / माह (USD)",
    slaValue: "3-5 दिन",
    slaLabel: "ऑनबोर्डिंग SLA",
    slaDesc: "तेज़, सहज, डिजिटल सेटअप",
    calloutBadge: "प्रतिस्पर्धी स्थिति",
    calloutQuotePrefix: "\"सामान्य वैश्विक EOR प्लेटफॉर्म सख्त सपोर्ट के साथ $299 से $599/माह तक शुल्क लेते हैं। Byalance एक निश्चित ",
    calloutQuoteHighlight: "$89/माह",
    calloutQuoteSuffix: " पर समान अनुपालन सुरक्षा और समर्पित व्हाट्सएप सपोर्ट प्रदान करता है।\"",
    calloutCta: "EOR विशेषज्ञ से परामर्श करें",
    howTitle: "हमारा EOR फंड और अनुपालन प्रवाह कैसे काम करता है",
    howDesc: "सटीक कर अनुपालन और कानूनी सुरक्षा सुनिश्चित करने के लिए, भारतीय कानून के अनुसार सभी पेरोल फंड कानूनी नियोक्ता के माध्यम से जाने चाहिए। यहां हमारी 6-चरण प्रक्रिया है:",
    howSteps: [
      { title: "CTC संरचना तैयार करें", desc: "हम भारतीय श्रम कानूनों के अनुसार Basic, HRA, PF भत्ते, प्रोफेशनल टैक्स और TDS के साथ कर्मचारी का CTC तैयार करते हैं।" },
      { title: "ऑनबोर्ड और हस्ताक्षर", desc: "Byalance आपके साथ MSA पर हस्ताक्षर करता है और भारत में कर्मचारी के साथ एक पूर्ण अनुपालित रोजगार अनुबंध किया जाता है।" },
      { title: "वापसी योग्य जमा राशि", desc: "हमें 1-2 महीने के CTC के बराबर वापसी योग्य सुरक्षा जमा की आवश्यकता होती है ताकि अंतर्राष्ट्रीय बैंकिंग देरी से वेतन प्रभावित न हो।" },
      { title: "क्लाइंट फंडिंग (USD)", desc: "हर महीने अग्रिम रूप से क्लाइंट पूरा मासिक खर्च (नेट वेतन + नियोक्ता PF/ESI + $89 शुल्क) USD में Byalance के व्यवसाय खाते में भेजता है।" },
      { title: "वेतन और कर प्रेषण", desc: "Byalance कानूनी नियोक्ता के रूप में मुद्रा परिवर्तित करता है, कर्मचारी को वेतन देता है और हमारे कोड के तहत सरकारी विभागों में कर व PF/ESI जमा करता है।" },
      { title: "अनुपालन रिकॉर्ड", desc: "प्रत्येक माह आपको संपूर्ण पेरोल रजिस्टर, सरकारी चालान और सैलरी स्लिप प्राप्त होती हैं ताकि आपके रिकॉर्ड हमेशा पूर्ण रहें।" }
    ],
    pricingBadge: "पारदर्शी सेवा शुल्क",
    pricingTitle: "भारत EOR मूल्य निर्धारण और पारदर्शी लागत विवरण",
    pricingDescPrefix: "निश्चित ",
    pricingDescHighlight: "$89 / कर्मचारी / माह",
    pricingDescSuffix: " (USD में बिल)। आप केवल कर्मचारी की वास्तविक लागत और हमारा निश्चित शुल्क देते हैं, वेतन या वैधानिक योगदान पर कोई मार्कअप नहीं।",
    clientFundsCard: {
      title: "क्लाइंट के रूप में आप क्या फंड करते हैं",
      subtitle: "सीधी पास-थ्रू लागतें",
      items: [
        "कर्मचारी का शुद्ध वेतन (उम्मीदवार के साथ तय किया गया)।",
        "नियोक्ता पक्ष का PF योगदान (बेसिक वेतन का 12%)।",
        "नियोक्ता पक्ष का ESI, प्रोफेशनल टैक्स और LWF (यदि लागू हो)।",
        "कोई भी प्रदर्शन बोनस, मूल्यांकन या हार्डवेयर भत्ता।"
      ],
      footerLabel: "प्रतिबद्धता",
      footerValue: "लागत पर 100% सीधा पास-थ्रू"
    },
    includedCard: {
      badge: "निश्चित $89 / माह",
      title: "हमारे सेवा शुल्क में क्या शामिल है",
      subtitle: "पूर्ण प्रशासनिक कवरेज",
      items: [
        "भारतीय राज्य श्रम नियमों के अनुसार रोजगार अनुबंध तैयार करना।",
        "मासिक पेरोल गणना, सकल वेतन और वेतन पर TDS कटौती।",
        "हमारे कोड के तहत EPF, ESIC और प्रोफेशनल टैक्स दाखिल करना।",
        "फॉर्म 16 जनरेशन, वार्षिक कर घोषणाएं और कर्मचारी सहायता डेस्क।",
        "व्हाट्सएप पर क्लाइंट HR और स्थानीय कर्मचारियों दोनों के लिए समर्पित सपोर्ट।"
      ],
      footerLabel: "कोई समाप्ति शुल्क नहीं",
      footerValue: "30-दिन के नोटिस पर कभी भी रद्द करें"
    },
    faqBadge: "आपके प्रश्नों के उत्तर",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न: भारत EOR सेवाएं",
    faqDesc: "अनुपालन, समयसीमा और सुरक्षा जमा से जुड़े सामान्य प्रश्नों के स्पष्ट उत्तर।",
    ctaTitle: "कानूनी रूप से अपनी भारतीय टीम नियुक्त करने के लिए तैयार हैं?",
    ctaDesc: "स्थानीय कंपनी खोलने में हजारों डॉलर और महीनों का समय खर्च न करें। केवल $89/कर्मचारी/माह में 3 दिनों के भीतर Byalance EOR के साथ शुरुआत करें।",
    chatWhatsapp: "व्हाट्सएप पर चैट करें",
    sendEnquiry: "पूछताछ भेजें",
    footerTag: "★ कोई प्रारंभिक बाध्यता नहीं • सीधे लेखाकार से बात करें",
    stepLabel: "चरण",
    illustrationSteps: [
      { title: "1. USD में क्लाइंट फंडिंग", desc: "क्लाइंट नेट वेतन + वैधानिक योगदान (PF/ESI/PT) + $89 शुल्क USD में Byalance खाते में भेजता है।", stageLabel: "चरण 1: अंतर्राष्ट्रीय भुगतान फंडिंग" },
      { title: "2. अनुपालित वेतन वितरण", desc: "Byalance कानूनी नियोक्ता के रूप में राशि को INR में बदलकर सीधे कर्मचारी के खाते में वेतन भेजता है।", stageLabel: "चरण 2: स्थानीय वेतन वितरण" },
      { title: "3. प्रत्यक्ष सरकारी फाइलिंग", desc: "Byalance सीधे सरकारी विभागों में अपने कोड के तहत PF, ESI, प्रोफेशनल टैक्स और TDS जमा करता है।", stageLabel: "चरण 3: कर और वैधानिक जमा" }
    ],
    diagram: {
      clientEntity: "क्लाइंट (विदेशी कंपनी)",
      preFunds: "मासिक अग्रिम फंड:",
      netCtc: "• कर्मचारी नेट CTC",
      statMatch: "• वैधानिक योगदान",
      flatFee: "• निश्चित EOR शुल्क ($89)",
      usdTransfer: "USD ट्रांसफर",
      byalanceAc: "Byalance सुरक्षित खाता",
      heldUsd: "राशि USD में रखी जाती है",
      clearedLocal: "और स्थानीय अनुपालन के",
      forCompliance: "लिए कानूनी रूप से स्वीकृत",
      securePortal: "सुरक्षित बैंक पोर्टल",
      legalEmployer: "Byalance (कानूनी नियोक्ता)",
      convNode: "मुद्रा परिवर्तन केंद्र",
      usdToInr: "आधिकारिक बैंक दरों पर",
      bankRates: "USD से INR रूपांतरण",
      taxCompliant: "100% कर अनुपालन",
      disburseInr: "वेतन भुगतान (INR)",
      indianEmployee: "भारतीय कर्मचारी",
      onTime: "समय पर वेतन प्राप्ति",
      directWire: "सीधे बैंक ट्रांसफर द्वारा।",
      smsTrig: "• बैंक SMS अलर्ट",
      payslipSent: "• वैध पेस्लिप भेजी गई",
      byalanceComp: "Byalance अनुपालन",
      deductFiles: "मासिक कटौती व फाइलिंग:",
      epfLabel: "• EPF (भविष्य निधि)",
      esicLabel: "• ESIC (स्वास्थ्य बीमा)",
      tdsPtLabel: "• TDS और राज्य PT",
      portalReturns: "पोर्टल रिटर्न",
      govtIndia: "भारत सरकार",
      govtPortals1: "EPFO, ESIC, NSDL और",
      govtPortals2: "राज्य राजस्व पोर्टल।",
      challanGen: "चालान जनरेट ✓"
    }
  },
  kn: {
    backToServices: "ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
    breadcrumbName: "ಭಾರತಕ್ಕಾಗಿ EOR ಸೇವೆಗಳು",
    heroBadge: "ನಿಯಮಬದ್ಧ ರಿಮೋಟ್ ನೇಮಕಾತಿ",
    heroTitle: "ಭಾರತೀಯ ಕಂಪನಿ ಇಲ್ಲದೆಯೇ ",
    heroTitleHighlight: "ಭಾರತದಲ್ಲಿ ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಿ & ಪಾವತಿಸಿ",
    heroDesc: "Byalance ಭಾರತದಲ್ಲಿ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ Employer of Record (EOR) ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಾವು ನಿಮ್ಮ ಉದ್ಯೋಗಿಗಳನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ಆನ್‌ಬೋರ್ಡ್ ಮಾಡಿ ಮಾಸಿಕ PF, ESI, PT ಮತ್ತು TDS ಫೈಲಿಂಗ್ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
    feeLabel: "ನಿಶ್ಚಿತ ಸೇವಾ ಶುಲ್ಕ",
    feeDesc: "ಪ್ರತಿ ಉದ್ಯೋಗಿ / ತಿಂಗಳಿಗೆ (USD)",
    slaValue: "3-5 ದಿನಗಳು",
    slaLabel: "ಆನ್‌ಬೋರ್ಡಿಂಗ್ SLA",
    slaDesc: "ವೇಗದ, ಸುಲಭ ಡಿಜಿಟಲ್ ಸೆಟಪ್",
    calloutBadge: "ಸ್ಪರ್ಧಾತ್ಮಕ ಅನುಕೂಲ",
    calloutQuotePrefix: "\"ಸಾಮಾನ್ಯ ಜಾಗತಿಕ EOR ವೇದಿಕೆಗಳು $299 ರಿಂದ $599/ತಿಂಗಳು ಶುಲ್ಕ ವಿಧಿಸುತ್ತವೆ. Byalance ಕೇವಲ ",
    calloutQuoteHighlight: "$89/ತಿಂಗಳು",
    calloutQuoteSuffix: " ಶುಲ್ಕದಲ್ಲಿ ಸಂಪೂರ್ಣ ಕಾನೂನು ಸುರಕ್ಷತೆ ಮತ್ತು ವಾಟ್ಸಾಪ್ ಬೆಂಬಲ ನೀಡುತ್ತದೆ.\"",
    calloutCta: "EOR ತಜ್ಞರೊಂದಿಗೆ ಸಮಾಲೋಚಿಸಿ",
    howTitle: "ನಮ್ಮ EOR ನಿಧಿ ಮತ್ತು ಅನುಸರಣಾ ಪ್ರಕ್ರಿಯೆ",
    howDesc: "ಸಂಪೂರ್ಣ ತೆರಿಗೆ ಅನುಸರಣೆಗಾಗಿ, ಭಾರತೀಯ ಕಾನೂನಿನ ಪ್ರಕಾರ ವೇತನ ನಿಧಿಗಳು ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರ ಮೂಲಕವೇ ಹರಿಯಬೇಕು. ನಮ್ಮ 6 ಹಂತಗಳು ಹೀಗಿವೆ:",
    howSteps: [
      { title: "CTC ರಚನೆ", desc: "ಭಾರತೀಯ ಕಾರ್ಮಿಕ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ Basic, HRA, PF, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು TDS ವಿಭಜನೆಯೊಂದಿಗೆ CTC ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ." },
      { title: "ಆನ್‌ಬೋರ್ಡ್ ಮತ್ತು ಒಪ್ಪಂದ", desc: "Byalance ನಿಮ್ಮೊಂದಿಗೆ MSA ಸಹಿ ಮಾಡುತ್ತದೆ ಮತ್ತು ಭಾರತೀಯ ಉದ್ಯೋಗಿಯೊಂದಿಗೆ ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗ ಒಪ್ಪಂದ ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ." },
      { title: "ಮರುಪಾವತಿಸಬಹುದಾದ ಠೇವಣಿ", desc: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಬ್ಯಾಂಕ್ ವಿಳಂಬದಿಂದ ವೇತನ ತಡವಾಗದಂತೆ ತಡೆಯಲು 1-2 ತಿಂಗಳ CTC ಗೆ ಸಮನಾದ ಸುರಕ್ಷತಾ ಠೇವಣಿ ಇರಿಸಲಾಗುತ್ತದೆ." },
      { title: "ಕ್ಲೈಂಟ್ ಪಾವತಿ (USD)", desc: "ಪ್ರತಿ ತಿಂಗಳು ಮುಂಚಿತವಾಗಿ ಕ್ಲೈಂಟ್ ವೇತನ, PF/ESI ಮತ್ತು $89 ಸೇವಾ ಶುಲ್ಕವನ್ನು USD ನಲ್ಲಿ Byalance ಖಾತೆಗೆ ಕಳುಹಿಸುತ್ತಾರೆ." },
      { title: "ವೇತನ & ತೆರಿಗೆ ಪಾವತಿ", desc: "Byalance ಕಾನೂನು ಉದ್ಯೋಗದಾತರಾಗಿ INR ಗೆ ಪರಿವರ್ತಿಸಿ ಉದ್ಯೋಗಿಗೆ ವೇತನ ನೀಡಿ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ತೆರಿಗೆ ಪಾವತಿಸುತ್ತದೆ." },
      { title: "ನಿಯಮಬದ್ಧ ದಾಖಲೆಗಳು", desc: "ಪ್ರತಿ ತಿಂಗಳು ನಿಮಗೆ ಪೇ‌ರೋಲ್ ರಿಜಿಸ್ಟರ್, ಸರ್ಕಾರಿ ಚಲನ್‌ಗಳು ಮತ್ತು ಪೇಸ್ಲಿಪ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತವೆ." }
    ],
    pricingBadge: "ಪಾರದರ್ಶಕ ಸೇವಾ ಶುಲ್ಕ",
    pricingTitle: "ಭಾರತ EOR ದರ ಮತ್ತು ಪಾರದರ್ಶಕ ವೆಚ್ಚದ ವಿವರ",
    pricingDescPrefix: "ನಿಶ್ಚಿತ ",
    pricingDescHighlight: "$89 / ಉದ್ಯೋಗಿ / ತಿಂಗಳು",
    pricingDescSuffix: " (USD ನಲ್ಲಿ). ಉದ್ಯೋಗಿಯ ನಿಜವಾದ ವೆಚ್ಚ ಮತ್ತು ನಮ್ಮ ಶುಲ್ಕವನ್ನು ಮಾತ್ರ ಪಾವತಿಸಿ, ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಮಾರ್ಕ್‌ಅಪ್ ಇಲ್ಲ.",
    clientFundsCard: {
      title: "ಕ್ಲೈಂಟ್ ಆಗಿ ನೀವು ಭರಿಸುವ ವೆಚ್ಚ",
      subtitle: "ನೇರ ಪಾಸ್-ಥ್ರೂ ವೆಚ್ಚಗಳು",
      items: [
        "ಉದ್ಯೋಗಿಯ ನಿವ್ವಳ ವೇತನ.",
        "ಉದ್ಯೋಗದಾತರ PF ಕೊಡುಗೆ (ಬೇಸಿಕ್ ವೇತನದ 12%).",
        "ESI, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು LWF (ಅನ್ವಯವಾದರೆ).",
        "ಬೋನಸ್, ಮೌಲ್ಯಮಾಪನ ಅಥವಾ ಹಾರ್ಡ್‌ವೇರ್ ಭತ್ಯೆಗಳು."
      ],
      footerLabel: "ಬದ್ಧತೆ",
      footerValue: "100% ನೇರ ಪಾಸ್-ಥ್ರೂ ವೆಚ್ಚ"
    },
    includedCard: {
      badge: "ನಿಶ್ಚಿತ $89 / ತಿಂಗಳು",
      title: "ನಮ್ಮ ಸೇವಾ ಶುಲ್ಕದಲ್ಲಿ ಏನು ಒಳಗೊಂಡಿದೆ",
      subtitle: "ಸಂಪೂರ್ಣ ಆಡಳಿತ ನಿರ್ವಹಣೆ",
      items: [
        "ಭಾರತೀಯ ರಾಜ್ಯ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಉದ್ಯೋಗ ಒಪ್ಪಂದ ರಚನೆ.",
        "ಮಾಸಿಕ ವೇತನ ಲೆಕ್ಕಾಚಾರ ಮತ್ತು TDS ಕಡಿತ.",
        "ನಮ್ಮ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ EPF, ESIC ಮತ್ತು PT ಫೈಲಿಂಗ್.",
        "ಫಾರ್ಮ್ 16 ರಚನೆ ಮತ್ತು ಉದ್ಯೋಗಿ ಸಹಾಯ ಕೇಂದ್ರ.",
        "ವಾಟ್ಸಾಪ್ ಮೂಲಕ HR ಮತ್ತು ಉದ್ಯೋಗಿಗಳಿಗೆ ನಿರಂತರ ಬೆಂಬಲ."
      ],
      footerLabel: "ರದ್ದತಿ ಶುಲ್ಕವಿಲ್ಲ",
      footerValue: "30 ದಿನಗಳ ಸೂಚನೆಯೊಂದಿಗೆ ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದುಮಾಡಿ"
    },
    faqBadge: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು",
    faqTitle: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: ಭಾರತ EOR ಸೇವೆಗಳು",
    faqDesc: "ನಿಯಮಾವಳಿ, ಸಮಯಾವಧಿ ಮತ್ತು ಠೇವಣಿ ಕುರಿತ ಸ್ಪಷ್ಟ ಉತ್ತರಗಳು.",
    ctaTitle: "ನಿಮ್ಮ ಭಾರತೀಯ ತಂಡವನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    ctaDesc: "ಸ್ಥಳೀಯ ಕಂಪನಿ ಸ್ಥಾಪಿಸಲು ತಿಂಗಳುಗಟ್ಟಲೆ ಕಾಯಬೇಡಿ. ಕೇವಲ $89/ತಿಂಗಳಿಗೆ 3 ದಿನಗಳಲ್ಲಿ Byalance EOR ನೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ.",
    chatWhatsapp: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
    sendEnquiry: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    footerTag: "★ ಯಾವುದೇ ಆರಂಭಿಕ ಬದ್ಧತೆಯಿಲ್ಲ • ನೇರವಾಗಿ ಲೆಕ್ಕಪರಿಶೋಧಕರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    stepLabel: "ಹಂತ",
    illustrationSteps: [
      { title: "1. USD ನಲ್ಲಿ ನಿಧಿ", desc: "ಕ್ಲೈಂಟ್ ವೇತನ + PF/ESI/PT + $89 ಶುಲ್ಕವನ್ನು USD ನಲ್ಲಿ Byalance ಖಾತೆಗೆ ವರ್ಗಾಯಿಸುತ್ತಾರೆ.", stageLabel: "ಹಂತ 1: ಅಂತರರಾಷ್ಟ್ರೀಯ ವೇತನ ನಿಧಿ" },
      { title: "2. ನಿಯಮಬದ್ಧ ವಿತರಣೆ", desc: "Byalance INR ಗೆ ಪರಿವರ್ತಿಸಿ ನೇರವಾಗಿ ಉದ್ಯೋಗಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವೇತನ ಕಳುಹಿಸುತ್ತದೆ.", stageLabel: "ಹಂತ 2: ಸ್ಥಳೀಯ ವೇತನ ಬಿಡುಗಡೆ" },
      { title: "3. ಸರ್ಕಾರಿ ಸಲ್ಲಿಕೆ", desc: "Byalance ನಮ್ಮ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ PF, ESI, PT ಮತ್ತು TDS ಅನ್ನು ನೇರವಾಗಿ ಜಮೆ ಮಾಡುತ್ತದೆ.", stageLabel: "ಹಂತ 3: ತೆರಿಗೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ಜಮೆ" }
    ],
    diagram: {
      clientEntity: "ಕ್ಲೈಂಟ್ (ವಿದೇಶಿ ಸಂಸ್ಥೆ)",
      preFunds: "ಮಾಸಿಕ ಮುಂಗಡ ಪಾವತಿ:",
      netCtc: "• ಉದ್ಯೋಗಿ ನಿವ್ವಳ CTC",
      statMatch: "• ಶಾಸನಬದ್ಧ ಕೊಡುಗೆ",
      flatFee: "• ನಿಶ್ಚಿತ EOR ಶುಲ್ಕ ($89)",
      usdTransfer: "USD ವರ್ಗಾವಣೆ",
      byalanceAc: "Byalance ಸುರಕ್ಷಿತ ಖಾತೆ",
      heldUsd: "ನಿಧಿ USD ನಲ್ಲಿದೆ",
      clearedLocal: "ಮತ್ತು ಸ್ಥಳೀಯ ಅನುಸರಣೆಗೆ",
      forCompliance: "ಕಾನೂನುಬದ್ಧವಾಗಿ ಸಿದ್ಧ",
      securePortal: "ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕ್ ಪೋರ್ಟಲ್",
      legalEmployer: "Byalance (ಕಾನೂನು ಉದ್ಯೋಗದಾತ)",
      convNode: "ವಿನಿಮಯ ಕೇಂದ್ರ",
      usdToInr: "ಅಧಿಕೃತ ದರದಲ್ಲಿ USD",
      bankRates: "ನಿಂದ INR ಗೆ ಪರಿವರ್ತನೆ",
      taxCompliant: "100% ತೆರಿಗೆ ನಿಯಮಬದ್ಧ",
      disburseInr: "ವೇತನ ಪಾವತಿ (INR)",
      indianEmployee: "ಭಾರತೀಯ ಉದ್ಯೋಗಿ",
      onTime: "ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ವೇತನ",
      directWire: "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ.",
      smsTrig: "• ಬ್ಯಾಂಕ್ SMS ರವಾನೆ",
      payslipSent: "• ಪೇಸ್ಲಿಪ್ ಕಳುಹಿಸಲಾಗಿದೆ",
      byalanceComp: "Byalance ಅನುಸರಣೆ",
      deductFiles: "ಮಾಸಿಕ ಕಡಿತ & ಫೈಲಿಂಗ್:",
      epfLabel: "• EPF (ಭವಿಷ್ಯ ನಿಧಿ)",
      esicLabel: "• ESIC (ಆರೋಗ್ಯ ವಿಮೆ)",
      tdsPtLabel: "• TDS ಮತ್ತು ರಾಜ್ಯ PT",
      portalReturns: "ಪೋರ್ಟಲ್ ರಿಟರ್ನ್",
      govtIndia: "ಭಾರತ ಸರ್ಕಾರ",
      govtPortals1: "EPFO, ESIC, NSDL ಮತ್ತು",
      govtPortals2: "ರಾಜ್ಯ ತೆರಿಗೆ ಪೋರ್ಟಲ್.",
      challanGen: "ಚಲನ್ ಸೃಷ್ಟಿಯಾಗಿದೆ ✓"
    }
  },
  te: {
    backToServices: "సేవలకు తిరిగి వెళ్ళండి",
    breadcrumbName: "భారతదేశం కోసం EOR సేవలు",
    heroBadge: "చట్టబద్ధమైన రిమోట్ హైరింగ్",
    heroTitle: "భారతీయ సంస్థ లేకుండానే ",
    heroTitleHighlight: "భారతదేశంలో చట్టబద్ధంగా నియమించి చెల్లించండి",
    heroDesc: "Byalance భారతదేశంలో మీ నమ్మకమైన Employer of Record (EOR) గా పనిచేస్తుంది. మేము మీ ఉద్యోగులను చట్టబద్ధంగా ఆన్‌బోర్డ్ చేసి నెలవారీ PF, ESI, PT మరియు TDS దాఖలాలను నిర్వహిస్తాము.",
    feeLabel: "స్థిర సేవా రుసుము",
    feeDesc: "ఒక ఉద్యోగికి / నెలకు (USD)",
    slaValue: "3-5 రోజులు",
    slaLabel: "ఆన్‌బోర్డింగ్ SLA",
    slaDesc: "వేగవంతమైన డిజిటల్ సెటప్",
    calloutBadge: "పోటీతత్వ ప్రయోజనం",
    calloutQuotePrefix: "\"సాధారణ గ్లోబల్ EOR ప్లాట్‌ఫారమ్‌లు నెలకు $299 నుండి $599 వసూలు చేస్తాయి. Byalance కేవలం ",
    calloutQuoteHighlight: "$89/నెల",
    calloutQuoteSuffix: " స్థిర రుసుముతో పూర్తి చట్టపరమైన భద్రత మరియు WhatsApp సపోర్ట్ అందిస్తుంది.\"",
    calloutCta: "EOR నిపుణుడితో మాట్లాడండి",
    howTitle: "మా EOR ఫండ్ & కంప్లైయన్స్ విధానం",
    howDesc: "ఖచ్చితమైన పన్ను పాటింపు కోసం భారతీయ చట్టం ప్రకారం పేరోల్ నిధులు చట్టపరమైన యజమాని ద్వారానే వెళ్ళాలి. మా 6-దశల విధానం:",
    howSteps: [
      { title: "CTC నిర్మాణం", desc: "భారతీయ కార్మిక చట్టాలకు అనుగుణంగా Basic, HRA, PF, ప్రొఫెషనల్ టాక్స్ మరియు TDS తో CTC రూపొందిస్తాము." },
      { title: "ఆన్‌బోర్డ్ & ఒప్పందం", desc: "Byalance మీతో MSAపై సంతకం చేస్తుంది మరియు భారతీయ ఉద్యోగితో చట్టబద్ధమైన ఉద్యోగ ఒప్పందం కుదుర్చుకుంటుంది." },
      { title: "తిరిగి చెల్లించే డిపాజిట్", desc: "అంతర్జాతీయ బ్యాంకింగ్ ఆలస్యాల వల్ల జీతాలు ఆగకుండా 1-2 నెలల CTCకి సమానమైన సెక్యూరిటీ డిపాజిట్ తీసుకుంటాము." },
      { title: "క్లయింట్ నిధులు (USD)", desc: "ప్రతి నెలా ముందుగానే క్లయింట్ పూర్తి ఖర్చును (నెట్ జీతం + PF/ESI + $89 ఫీజు) USD లో Byalance ఖాతాకు పంపుతారు." },
      { title: "జీతం & పన్ను చెల్లింపు", desc: "Byalance చట్టపరమైన యజమానిగా INR లోకి మార్చి ఉద్యోగికి జీతం పంపి, ప్రభుత్వ పోర్టల్స్‌లో పన్నులు జమ చేస్తుంది." },
      { title: "నియమబద్ధమైన రికార్డులు", desc: "ప్రతి నెలా మీకు పూర్తి పేరోల్ రిజిస్టర్, ప్రభుత్వ చలాన్లు మరియు పేస్లిప్‌లు అందుతాయి." }
    ],
    pricingBadge: "పారదర్శక సేవా రుసుము",
    pricingTitle: "ఇండియా EOR ధర & పారదర్శక ఖర్చుల వివరణ",
    pricingDescPrefix: "స్థిర ",
    pricingDescHighlight: "$89 / ఉద్యోగి / నెలకు",
    pricingDescSuffix: " (USD లో బిల్లు). ఉద్యోగి అసలు ఖర్చు మరియు మా స్థిర ఫీజు మాత్రమే చెల్లించండి.",
    clientFundsCard: {
      title: "క్లయింట్‌గా మీరు చెల్లించేవి",
      subtitle: "నేరుగా పాస్-త్రూ ఖర్చులు",
      items: [
        "ఉద్యోగి నికర జీతం.",
        "సంస్థ PF వాటా (బేసిక్ జీతంలో 12%).",
        "ESI, ప్రొఫెషనల్ టాక్స్ మరియు LWF (వర్తిస్తే).",
        "బోనస్‌లు లేదా హార్డ్‌వేర్ అలవెన్సులు."
      ],
      footerLabel: "నిబద్ధత",
      footerValue: "100% అసలు ఖర్చు ప్రకారం పాస్-త్రూ"
    },
    includedCard: {
      badge: "స్థిర $89 / నెల",
      title: "మా సేవా రుసుములో చేర్చబడినవి",
      subtitle: "పూర్తి పరిపాలన కవర్ చేయబడింది",
      items: [
        "భారతీయ రాష్ట్ర చట్టాల ప్రకారం ఉద్యోగ ఒప్పందాల తయారీ.",
        "నెలవారీ పేరోల్ లెక్కింపు మరియు జీతంపై TDS కోతలు.",
        "మా కోడ్‌ల క్రింద EPF, ESIC మరియు PT దాఖలు.",
        "ఫారమ్ 16 జారీ మరియు ఉద్యోగుల సహాయ డెస్క్.",
        "WhatsApp ద్వారా HR మరియు ఉద్యోగులకు ప్రత్యేక సపోర్ట్."
      ],
      footerLabel: "రద్దు రుసుము లేదు",
      footerValue: "30 రోజుల నోటీసుతో ఎప్పుడైనా రద్దు చేయండి"
    },
    faqBadge: "మీ ప్రశ్నలకు సమాధానాలు",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు: ఇండియా EOR సేవలు",
    faqDesc: "కంప్లైయన్స్, సమయం మరియు డిపాజిట్ ప్రశ్నలకు స్పష్టమైన సమాధానాలు.",
    ctaTitle: "మీ భారతీయ బృందాన్ని చట్టబద్ధంగా నియమించడానికి సిద్ధంగా ఉన్నారా?",
    ctaDesc: "స్థానిక సంస్థను ఏర్పాటు చేయడానికి నెలలు వేచి ఉండకండి. కేవలం $89/నెలకు 3 రోజుల్లో Byalance EOR తో ప్రారంభించండి.",
    chatWhatsapp: "వాట్సాప్‌లో చాట్ చేయండి",
    sendEnquiry: "విచారణ పంపండి",
    footerTag: "★ ముందస్తు బాధ్యత లేదు • అకౌంటెంట్‌తో నేరుగా మాట్లాడండి",
    stepLabel: "దశ",
    illustrationSteps: [
      { title: "1. USD లో క్లయింట్ నిధులు", desc: "క్లయింట్ జీతం + PF/ESI/PT + $89 ఫీజును USD లో Byalance ఖాతాకు బదిలీ చేస్తారు.", stageLabel: "దశ 1: అంతర్జాతీయ నిధుల బదిలీ" },
      { title: "2. చట్టబద్ధమైన పంపిణీ", desc: "Byalance INR లోకి మార్చి నేరుగా ఉద్యోగి బ్యాంక్ ఖాతాకు జీతం పంపుతుంది.", stageLabel: "దశ 2: స్థానిక జీతం విడుదల" },
      { title: "3. ప్రభుత్వ దాఖలు", desc: "Byalance మా కోడ్‌ల క్రింద PF, ESI, PT మరియు TDS ను నేరుగా ప్రభుత్వ ఖాతాలో జమ చేస్తుంది.", stageLabel: "దశ 3: పన్ను & చట్టబద్ధమైన జమ" }
    ],
    diagram: {
      clientEntity: "క్లయింట్ (విదేశీ సంస్థ)",
      preFunds: "నెలవారీ ముందస్తు నిధులు:",
      netCtc: "• ఉద్యోగి నెట్ CTC",
      statMatch: "• చట్టబద్ధమైన వాటా",
      flatFee: "• స్థిర EOR ఫీజు ($89)",
      usdTransfer: "USD బదిలీ",
      byalanceAc: "Byalance సురక్షిత ఖాతా",
      heldUsd: "నిధులు USD లో ఉంటాయి",
      clearedLocal: "మరియు స్థానిక నియమాలకు",
      forCompliance: "చట్టబద్ధంగా సిద్ధం",
      securePortal: "సురక్షిత బ్యాంక్ పోర్టల్",
      legalEmployer: "Byalance (చట్టపరమైన యజమాని)",
      convNode: "మార్పిడి కేంద్రం",
      usdToInr: "అధికారిక రేట్లలో USD",
      bankRates: "నుండి INR కి మార్పిడి",
      taxCompliant: "100% పన్ను నిబంధన",
      disburseInr: "జీతం చెల్లింపు (INR)",
      indianEmployee: "భారతీయ ఉద్యోగి",
      onTime: "సమయానికి జీతం వస్తుంది",
      directWire: "నేరుగా బ్యాంక్ ఖాతాలోకి.",
      smsTrig: "• బ్యాంక్ SMS అలర్ట్",
      payslipSent: "• పేస్లిప్ పంపబడింది",
      byalanceComp: "Byalance కంప్లైయన్స్",
      deductFiles: "నెలవారీ కోత & దాఖలు:",
      epfLabel: "• EPF (ప్రావిడెంట్ ఫండ్)",
      esicLabel: "• ESIC (ఆరోగ్య బీమా)",
      tdsPtLabel: "• TDS & రాష్ట్ర PT",
      portalReturns: "పోర్టల్ రిటర్న్",
      govtIndia: "భారత ప్రభుత్వం",
      govtPortals1: "EPFO, ESIC, NSDL మరియు",
      govtPortals2: "రాష్ట్ర రెవెన్యూ పోర్టల్స్.",
      challanGen: "చలాన్ సిద్ధం ✓"
    }
  },
  mr: {
    backToServices: "सेवांवर परत जा",
    breadcrumbName: "भारतासाठी EOR सेवा",
    heroBadge: "अनुपालित रिमोट नियुक्ती",
    heroTitle: "भारतीय कंपनी स्थापन न करता ",
    heroTitleHighlight: "भारतात कायदेशीररित्या नियुक्ती आणि पगार द्या",
    heroDesc: "Byalance भारतात तुमचा विश्वासार्ह Employer of Record (EOR) म्हणून काम करते. आम्ही तुमच्या कर्मचाऱ्यांना कायदेशीररित्या ऑनबोर्ड करतो आणि मासिक PF, ESI, PT व TDS फाइलिंग सांभाळतो.",
    feeLabel: "निश्चित सेवा शुल्क",
    feeDesc: "प्रति कर्मचारी / महिना (USD)",
    slaValue: "3-5 दिवस",
    slaLabel: "ऑनबोर्डिंग SLA",
    slaDesc: "जलद, सुलभ डिजिटल सेटअप",
    calloutBadge: "स्पर्धात्मक स्थान",
    calloutQuotePrefix: "\"सामान्य जागतिक EOR प्लॅटफॉर्म $299 ते $599/महिना शुल्क आकारतात. Byalance फक्त ",
    calloutQuoteHighlight: "$89/महिना",
    calloutQuoteSuffix: " दराने समान कायदेशीर सुरक्षितता आणि व्हॉट्सॲप सपोर्ट देते.\"",
    calloutCta: "EOR तज्ञाशी सल्लामसलत करा",
    howTitle: "आमची EOR निधी आणि अनुपालन प्रक्रिया कशी चालते",
    howDesc: "पूर्ण कर अनुपालनासाठी भारतीय कायद्यानुसार सर्व पगार निधी कायदेशीर नियोक्त्यामार्फत जाणे आवश्यक आहे. आमचे 6 टप्पे:",
    howSteps: [
      { title: "CTC रचना तयार करणे", desc: "भारतीय कामगार कायद्यानुसार Basic, HRA, PF, व्यवसाय कर आणि TDS सह CTC तयार केला जातो." },
      { title: "ऑनबोर्ड आणि करार", desc: "Byalance तुमच्यासोबत MSA करते आणि भारतीय कर्मचाऱ्यासोबत कायदेशीर रोजगार करार करते." },
      { title: "परतावा योग्य ठेव", desc: "आंतरराष्ट्रीय बँक विलंबामुळे पगार थांबू नये म्हणून 1-2 महिन्यांच्या CTC इतकी सुरक्षा ठेव घेतली जाते." },
      { title: "क्लायंट निधी (USD)", desc: "दरमहा आगाऊ क्लायंट संपूर्ण खर्च (निव्वळ पगार + PF/ESI + $89 शुल्क) USD मध्ये Byalance खात्यात पाठवतात." },
      { title: "पगार व कर भरणा", desc: "Byalance कायदेशीर नियोक्ता म्हणून INR मध्ये रूपांतर करून पगार देते आणि शासकीय खात्यात कर जमा करते." },
      { title: "अनुपालन नोंदी", desc: "दरमहा तुम्हाला संपूर्ण पेरोल रजिस्टर, शासकीय चलने आणि सॅलरी स्लिप मिळतात." }
    ],
    pricingBadge: "पारदर्शक सेवा शुल्क",
    pricingTitle: "भारत EOR दर आणि पारदर्शक खर्च तपशील",
    pricingDescPrefix: "निश्चित ",
    pricingDescHighlight: "$89 / कर्मचारी / महिना",
    pricingDescSuffix: " (USD मध्ये बिल). फक्त कर्मचाऱ्याचा मूळ खर्च आणि आमचे निश्चित शुल्क भरा, कोणताही अतिरिक्त नफा नाही.",
    clientFundsCard: {
      title: "क्लायंट म्हणून तुम्ही काय भरता",
      subtitle: "थेट पास-थ्रू खर्च",
      items: [
        "कर्मचाऱ्याचा निव्वळ पगार.",
        "नियोक्त्याचा PF हिस्सा (मूळ पगाराच्या 12%).",
        "ESI, व्यवसाय कर आणि LWF (लागू असल्यास).",
        "बोनस किंवा हार्डवेअर भत्ते."
      ],
      footerLabel: "वचनबद्धता",
      footerValue: "100% मूळ खर्चावर आधारित पास-थ्रू"
    },
    includedCard: {
      badge: "निश्चित $89 / महिना",
      title: "आमच्या सेवा शुल्कात काय समाविष्ट आहे",
      subtitle: "संपूर्ण प्रशासन समाविष्ट",
      items: [
        "भारतीय राज्य कायद्यांनुसार रोजगार करार तयार करणे.",
        "मासिक पेरोल गणना आणि पगारावरील TDS कपात.",
        "आमच्या कोडअंतर्गत EPF, ESIC आणि PT भरणे.",
        "फॉर्म 16 निर्मिती आणि कर्मचारी मदत डेस्क.",
        "व्हॉट्सॲपवर HR आणि कर्मचाऱ्यांसाठी समर्पित सपोर्ट."
      ],
      footerLabel: "रद्द शुल्क नाही",
      footerValue: "30 दिवसांच्या सूचनेवर कधीही रद्द करा"
    },
    faqBadge: "तुमच्या प्रश्नांची उत्तरे",
    faqTitle: "सतत विचारले जाणारे प्रश्न: भारत EOR सेवा",
    faqDesc: "अनुपालन, कालावधी आणि ठेवीसंबंधी प्रश्नांची स्पष्ट उत्तरे.",
    ctaTitle: "कायदेशीररित्या तुमची भारतीय टीम नियुक्त करण्यास तयार आहात?",
    ctaDesc: "स्थानिक कंपनी सुरू करण्यात महिने घालवू नका. फक्त $89/महिना दराने 3 दिवसांत Byalance EOR सह सुरुवात करा.",
    chatWhatsapp: "व्हॉट्सॲपवर चॅट करा",
    sendEnquiry: "चौकशी पाठवा",
    footerTag: "★ कोणतीही पूर्व अट नाही • थेट लेखापालाशी बोला",
    stepLabel: "टप्पा",
    illustrationSteps: [
      { title: "1. USD मध्ये निधी", desc: "क्लायंट निव्वळ पगार + PF/ESI/PT + $89 शुल्क USD मध्ये Byalance खात्यात पाठवतात.", stageLabel: "टप्पा 1: आंतरराष्ट्रीय निधी हस्तांतरण" },
      { title: "2. अनुपालित पगार वाटप", desc: "Byalance INR मध्ये रूपांतर करून थेट कर्मचाऱ्याच्या बँक खात्यात पगार जमा करते.", stageLabel: "टप्पा 2: स्थानिक पगार वितरण" },
      { title: "3. थेट शासकीय भरणा", desc: "Byalance आमच्या कोडअंतर्गत PF, ESI, PT आणि TDS थेट सरकारकडे जमा करते.", stageLabel: "टप्पा 3: कर व वैधानिक भरणा" }
    ],
    diagram: {
      clientEntity: "क्लायंट (परदेशी कंपनी)",
      preFunds: "मासिक आगाऊ निधी:",
      netCtc: "• कर्मचारी निव्वळ CTC",
      statMatch: "• वैधानिक हिस्सा",
      flatFee: "• निश्चित EOR शुल्क ($89)",
      usdTransfer: "USD ट्रान्सफर",
      byalanceAc: "Byalance सुरक्षित खाते",
      heldUsd: "निधी USD मध्ये ठेवला जातो",
      clearedLocal: "आणि स्थानिक नियमांसाठी",
      forCompliance: "कायदेशीररित्या मंजूर",
      securePortal: "सुरक्षित बँक पोर्टल",
      legalEmployer: "Byalance (कायदेशीर नियोक्ता)",
      convNode: "चलन रूपांतरण केंद्र",
      usdToInr: "अधिकृत दराने USD चे",
      bankRates: "INR मध्ये रूपांतरण",
      taxCompliant: "100% कर अनुपालित",
      disburseInr: "पगार वितरण (INR)",
      indianEmployee: "भारतीय कर्मचारी",
      onTime: "वेळेवर पगार प्राप्त",
      directWire: "थेट बँक खात्यात.",
      smsTrig: "• बँक SMS अलर्ट",
      payslipSent: "• पगार पावती पाठवली",
      byalanceComp: "Byalance अनुपालन",
      deductFiles: "मासिक कपात व फाइलिंग:",
      epfLabel: "• EPF (भविष्य निधी)",
      esicLabel: "• ESIC (आरोग्य विमा)",
      tdsPtLabel: "• TDS आणि राज्य PT",
      portalReturns: "पोर्टल रिटर्न",
      govtIndia: "भारत सरकार",
      govtPortals1: "EPFO, ESIC, NSDL व",
      govtPortals2: "राज्य महसूल पोर्टल्स.",
      challanGen: "चलन तयार ✓"
    }
  },
  ta: {
    backToServices: "சேவைகளுக்குத் திரும்பு",
    breadcrumbName: "இந்தியாவிற்கான EOR சேவைகள்",
    heroBadge: "சட்டபூர்வமான ரிமோட் பணியமர்த்தல்",
    heroTitle: "இந்திய நிறுவனம் தொடங்காமலேயே ",
    heroTitleHighlight: "இந்தியாவில் சட்டபூர்வமாக பணியமர்த்தி ஊதியம் வழங்கவும்",
    heroDesc: "Byalance இந்தியாவில் உங்கள் நம்பகமான Employer of Record (EOR) ஆக செயல்படுகிறது. நாங்கள் உங்கள் பணியாளர்களை சட்டபூர்வமாக இணைத்து மாதாந்திர PF, ESI, PT மற்றும் TDS தாக்கல்களை நிர்வகிக்கிறோம்.",
    feeLabel: "நிலையான சேவைக் கட்டணம்",
    feeDesc: "ஒரு ஊழியருக்கு / மாதம் (USD)",
    slaValue: "3-5 நாட்கள்",
    slaLabel: "இணைப்பு SLA",
    slaDesc: "விரைவான டிஜிட்டல் அமைப்பு",
    calloutBadge: "போட்டி நிலை",
    calloutQuotePrefix: "\"பொதுவான உலகளாவிய EOR தளங்கள் மாதம் $299 முதல் $599 வரை கட்டணம் வசூலிக்கின்றன. Byalance வெறும் ",
    calloutQuoteHighlight: "$89/மாதம்",
    calloutQuoteSuffix: " கட்டணத்தில் அதே சட்டப் பாதுகாப்பையும் வாட்ஸ்அப் ஆதரவையும் வழங்குகிறது.\"",
    calloutCta: "EOR நிபுணரிடம் ஆலோசிக்கவும்",
    howTitle: "எங்கள் EOR நிதி மற்றும் இணக்க செயல்முறை",
    howDesc: "முழு வரி இணக்கத்திற்காக இந்திய சட்டத்தின்படி அனைத்து சம்பள நிதியும் சட்டப்பூர்வ முதலாளி மூலமாகவே செல்ல வேண்டும். எங்கள் 6 படிகள்:",
    howSteps: [
      { title: "CTC கட்டமைப்பு", desc: "இந்திய தொழிலாளர் சட்டங்களுக்கு ஏற்ப Basic, HRA, PF, தொழில் வரி மற்றும் TDS ஆகியவற்றுடன் CTC தயாரிக்கிறோம்." },
      { title: "இணைப்பு & ஒப்பந்தம்", desc: "Byalance உங்களுடன் MSA கையொப்பமிட்டு இந்தியப் பணியாளருடன் சட்டப்பூர்வ வேலை ஒப்பந்தம் செய்கிறது." },
      { title: "திரும்பப் பெறும் வைப்பு", desc: "சர்வதேச வங்கி தாமதங்களால் சம்பளம் தாமதமாகாமல் இருக்க 1-2 மாத CTC அளவுக்கு பாதுகாப்பு வைப்பு வைக்கப்படுகிறது." },
      { title: "வாடிக்கையாளர் நிதி (USD)", desc: "மாதந்தோறும் முன்கூட்டியே முழு செலவையும் (சம்பளம் + PF/ESI + $89 கட்டணம்) USD இல் Byalance கணக்கிற்கு அனுப்புகிறீர்கள்." },
      { title: "சம்பளம் & வரி செலுத்தல்", desc: "Byalance சட்டப்பூர்வ முதலாளியாக INR ஆக மாற்றி ஊழியருக்கு சம்பளம் வழங்கி அரசு போர்ட்டல்களில் வரி செலுத்துகிறது." },
      { title: "சட்டபூர்வ ஆவணங்கள்", desc: "மாதந்தோறும் முழு சம்பளப் பதிவேடு, அரசு சலான்கள் மற்றும் சம்பளச் சீட்டுகள் உங்களுக்குக் கிடைக்கும்." }
    ],
    pricingBadge: "வெளிப்படையான சேவைக் கட்டணம்",
    pricingTitle: "இந்தியா EOR விலை மற்றும் செலவு விவரம்",
    pricingDescPrefix: "நிலையான ",
    pricingDescHighlight: "$89 / ஊழியர் / மாதம்",
    pricingDescSuffix: " (USD இல்). ஊழியரின் உண்மையான செலவும் எங்கள் நிலையான கட்டணமும் மட்டும் செலுத்தினால் போதும்.",
    clientFundsCard: {
      title: "வாடிக்கையாளராக நீங்கள் செலுத்துபவை",
      subtitle: "நேரடி செலவுகள்",
      items: [
        "ஊழியரின் நிகர சம்பளம்.",
        "நிறுவன PF பங்கு (அடிப்படை சம்பளத்தில் 12%).",
        "ESI, தொழில் வரி மற்றும் LWF (பொருந்தினால்).",
        "போனஸ் அல்லது சாதனப் படிகள்."
      ],
      footerLabel: "உறுதிமொழி",
      footerValue: "100% நேரடி செலவில் மாற்றம்"
    },
    includedCard: {
      badge: "நிலையான $89 / மாதம்",
      title: "எங்கள் சேவைக் கட்டணத்தில் அடங்கியவை",
      subtitle: "முழு நிர்வாகமும் உள்ளடக்கியது",
      items: [
        "இந்திய மாநில சட்டங்களுக்கு ஏற்ப வேலை ஒப்பந்தங்கள் தயாரித்தல்.",
        "மாதாந்திர சம்பள கணக்கீடு மற்றும் TDS பிடித்தம்.",
        "எங்கள் குறியீடுகளின் கீழ் EPF, ESIC மற்றும் PT தாக்கல்.",
        "படிவம் 16 தயாரிப்பு மற்றும் ஊழியர் உதவி மையம்.",
        "வாட்ஸ்அப்பில் HR மற்றும் ஊழியர்களுக்கான நேரடி ஆதரவு."
      ],
      footerLabel: "ரத்து கட்டணம் இல்லை",
      footerValue: "30 நாட்கள் அறிவிப்புடன் எப்போது வேண்டுமானாலும் ரத்து செய்யலாம்"
    },
    faqBadge: "உங்கள் கேள்விகளுக்கு பதில்கள்",
    faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்: இந்தியா EOR சேவைகள்",
    faqDesc: "இணக்கம், கால அளவு மற்றும் வைப்பு பற்றிய தெளிவான பதில்கள்.",
    ctaTitle: "உங்கள் இந்தியக் குழுவை சட்டபூர்வமாக பணியமர்த்த தயாரா?",
    ctaDesc: "உள்ளூர் நிறுவனம் தொடங்க மாதக்கணக்கில் காத்திருக்க வேண்டாம். வெறும் $89/மாதம் கட்டணத்தில் 3 நாட்களில் Byalance EOR உடன் தொடங்குங்கள்.",
    chatWhatsapp: "வாட்ஸ்அப்பில் அரட்டை அடிக்கவும்",
    sendEnquiry: "விசாரணை அனுப்பவும்",
    footerTag: "★ ஆரம்ப கட்டாயம் இல்லை • கணக்காளருடன் நேரடியாகப் பேசுங்கள்",
    stepLabel: "படி",
    illustrationSteps: [
      { title: "1. USD இல் நிதி", desc: "வாடிக்கையாளர் சம்பளம் + PF/ESI/PT + $89 கட்டணத்தை USD இல் Byalance கணக்கிற்கு அனுப்புகிறார்.", stageLabel: "படி 1: சர்வதேச நிதி பரிமாற்றம்" },
      { title: "2. சட்டபூர்வ வழங்கல்", desc: "Byalance INR ஆக மாற்றி நேரடியாக ஊழியரின் வங்கிக் கணக்கில் சம்பளம் செலுத்துகிறது.", stageLabel: "படி 2: உள்ளூர் சம்பள வழங்கல்" },
      { title: "3. அரசு தாக்கல்", desc: "Byalance எங்கள் குறியீடுகளின் கீழ் PF, ESI, PT மற்றும் TDS ஆகியவற்றை நேரடியாக அரசுக்குச் செலுத்துகிறது.", stageLabel: "படி 3: வரி மற்றும் சட்டபூர்வ வைப்பு" }
    ],
    diagram: {
      clientEntity: "வாடிக்கையாளர் (வெளிநாட்டு நிறுவனம்)",
      preFunds: "மாதாந்திர முன் நிதி:",
      netCtc: "• ஊழியர் நிகர CTC",
      statMatch: "• சட்டபூர்வ பங்கு",
      flatFee: "• நிலையான EOR கட்டணம் ($89)",
      usdTransfer: "USD பரிமாற்றம்",
      byalanceAc: "Byalance பாதுகாப்பான கணக்கு",
      heldUsd: "நிதி USD இல் உள்ளது",
      clearedLocal: "மற்றும் உள்ளூர் விதிகளுக்கு",
      forCompliance: "சட்டபூர்வமாக தயார்",
      securePortal: "பாதுகாப்பான வங்கி போர்டல்",
      legalEmployer: "Byalance (சட்டப்பூர்வ முதலாளி)",
      convNode: "மாற்று மையம்",
      usdToInr: "அதிகாரப்பூர்வ விகிதத்தில்",
      bankRates: "USD இலிருந்து INR மாற்றம்",
      taxCompliant: "100% வரி இணக்கம்",
      disburseInr: "சம்பளம் வழங்கல் (INR)",
      indianEmployee: "இந்தியப் பணியாளர்",
      onTime: "நேரத்திற்குச் சம்பளம்",
      directWire: "நேரடி வங்கிப் பரிமாற்றம்.",
      smsTrig: "• வங்கி SMS அனுப்பப்பட்டது",
      payslipSent: "• சம்பளச் சீட்டு அனுப்பப்பட்டது",
      byalanceComp: "Byalance இணக்கம்",
      deductFiles: "மாதாந்திர பிடித்தம் & தாக்கல்:",
      epfLabel: "• EPF (வருங்கால வைப்பு நிதி)",
      esicLabel: "• ESIC (மருத்துவ காப்பீடு)",
      tdsPtLabel: "• TDS & மாநில PT",
      portalReturns: "போர்டல் ரிட்டர்ன்",
      govtIndia: "இந்திய அரசு",
      govtPortals1: "EPFO, ESIC, NSDL மற்றும்",
      govtPortals2: "மாநில வருவாய் போர்ட்டல்கள்.",
      challanGen: "சலான் உருவாக்கப்பட்டது ✓"
    }
  }
};

function EORIllustration({ lang }: { lang: Language }) {
  const [activeStep, setActiveStep] = useState(0);
  const data = eorI18n[lang] || eorI18n.en;
  const d = data.diagram;
  const stepMeta = data.illustrationSteps;

  const steps = [
    {
      title: stepMeta[0].title,
      desc: stepMeta[0].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label="EOR USD Funding Flow">
          <rect width="440" height="220" rx="16" fill="#EFF6FF" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#1D4ED8" />
            <text x="15" y="19" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{stepMeta[0].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="8" y="20" fontWeight="bold" fill="#1D4ED8" fontSize="8.2">{d.clientEntity}</text>
              <text x="8" y="45" fill="#64748B" fontSize="7.5">{d.preFunds}</text>
              <text x="8" y="60" fontWeight="bold" fontSize="7.5">{d.netCtc}</text>
              <text x="8" y="75" fontWeight="bold" fontSize="7.5">{d.statMatch}</text>
              <text x="8" y="90" fontWeight="bold" fontSize="7.5">{d.flatFee}</text>

              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#10B981" />
                <text x="34" y="0" fontSize="7" fontWeight="black" fill="#10B981" textAnchor="middle">{d.usdTransfer}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="238" y="20" fontWeight="bold" fill="#1E40AF" fontSize="8.2">{d.byalanceAc}</text>
              <text x="238" y="45" fill="#475569" fontSize="7.5">{d.heldUsd}</text>
              <text x="238" y="63" fill="#475569" fontSize="7.5">{d.clearedLocal}</text>
              <text x="238" y="78" fill="#475569" fontSize="7.5">{d.forCompliance}</text>
              <rect x="240" y="90" width="120" height="14" rx="3" fill="#3B82F6" />
              <text x="300" y="100" fontSize="6.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">{d.securePortal}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      title: stepMeta[1].title,
      desc: stepMeta[1].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label="EOR INR Disbursement Flow">
          <rect width="440" height="220" rx="16" fill="#ECFDF5" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#047857" />
            <text x="15" y="19" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{stepMeta[1].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="8" y="20" fontWeight="bold" fill="#065F46" fontSize="8">{d.legalEmployer}</text>
              <text x="8" y="45" fill="#34D399" fontSize="7.2" fontWeight="bold">{d.convNode}</text>
              <text x="8" y="63" fill="#475569" fontSize="7.5">{d.usdToInr}</text>
              <text x="8" y="78" fill="#475569" fontSize="7.5">{d.bankRates}</text>
              <text x="8" y="95" fontWeight="bold" fill="#047857" fontSize="7.5">{d.taxCompliant}</text>

              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#059669" />
                <text x="34" y="0" fontSize="7" fontWeight="black" fill="#059669" textAnchor="middle">{d.disburseInr}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="238" y="20" fontWeight="bold" fill="#1E293B" fontSize="8.2">{d.indianEmployee}</text>
              <text x="238" y="45" fill="#475569" fontSize="7.5">{d.onTime}</text>
              <text x="238" y="60" fill="#475569" fontSize="7.5">{d.directWire}</text>
              <text x="238" y="77" fontWeight="bold" fill="#059669" fontSize="7.2">{d.smsTrig}</text>
              <text x="238" y="92" fontWeight="bold" fill="#059669" fontSize="7.2">{d.payslipSent}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      title: stepMeta[2].title,
      desc: stepMeta[2].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label="EOR Statutory Filings Flow">
          <rect width="440" height="220" rx="16" fill="#FFFBEB" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#FEF3C7" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#D97706" />
            <text x="15" y="19" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{stepMeta[2].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
              <text x="8" y="20" fontWeight="bold" fill="#B45309" fontSize="8.2">{d.byalanceComp}</text>
              <text x="8" y="45" fill="#64748B" fontSize="7.5">{d.deductFiles}</text>
              <text x="8" y="60" fontWeight="bold" fill="#D97706" fontSize="7.2">{d.epfLabel}</text>
              <text x="8" y="75" fontWeight="bold" fill="#D97706" fontSize="7.2">{d.esicLabel}</text>
              <text x="8" y="90" fontWeight="bold" fill="#D97706" fontSize="7.2">{d.tdsPtLabel}</text>

              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#D97706" />
                <text x="34" y="0" fontSize="6.8" fontWeight="black" fill="#D97706" textAnchor="middle">{d.portalReturns}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="238" y="20" fontWeight="bold" fill="#1E293B" fontSize="8.2">{d.govtIndia}</text>
              <text x="238" y="45" fill="#475569" fontSize="7.5">{d.govtPortals1}</text>
              <text x="238" y="60" fill="#475569" fontSize="7.5">{d.govtPortals2}</text>
              <rect x="240" y="75" width="120" height="24" rx="4" fill="#D97706" />
              <text x="300" y="89" fontSize="7" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">{d.challanGen}</text>
            </g>
          </g>
        </svg>
      )
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [steps.length]);

  return (
    <div className="w-full max-w-[480px] mx-auto bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden p-4">
      <div className="mb-4">
        {steps[activeStep].svg}
      </div>
      <div className="px-2 pb-2 text-center md:text-left">
        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`px-3 py-1 text-[10px] font-bold rounded-full transition-all uppercase tracking-wider ${
                idx === activeStep 
                  ? "bg-blue-600 text-white shadow" 
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {data.stepLabel} {idx + 1}
            </button>
          ))}
        </div>
        <h4 className="text-sm font-bold text-slate-900 mb-1">{steps[activeStep].title}</h4>
        <p className="text-xs text-slate-500 leading-relaxed h-[40px] overflow-hidden">{steps[activeStep].desc}</p>
      </div>
    </div>
  );
}

export default function EOR() {
  const { language, t } = useLanguage();
  const currentLang = (language as Language) in eorI18n ? (language as Language) : 'en';
  const data = eorI18n[currentLang];
  const backText = t.common?.backToServices || data.backToServices;
  const faqs = getLocalizedFAQs('eor', currentLang);
  const faqTitle = getLocalizedFAQTitle('eor', currentLang);

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <>
      <SEO
        title="EOR Services for India | Employer of Record India | Byalance"
        description="Hire software engineers, product managers, and remote staff in India legally without an Indian entity. Byalance manages payroll, PF, ESI, TDS, and employment compliance. Flat $89/employee/month."
        keywords="Employer of Record India, EOR India services, hire remote employees in India legally, payroll compliance India EOR, global PEO India, professional employer organization Bengaluru, remote staff hiring India, Byalance EOR"
        canonical="https://byalance.in/services/eor-services-india"
        ogType="article"
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: "/" },
          { name: data.breadcrumbName, url: "/services/eor-services-india" }
        ]}
      />
      
      <div className="min-h-screen bg-slate-50/50 pt-20">
        
        {/* HERO HEADER */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50/50 pt-8 pb-16 md:pt-10 md:pb-24 border-b border-slate-100">
          <ServiceBackgroundDoodle service="eor" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 md:mb-5">
              <Link
                to="/#services"
                className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-700 bg-white border border-slate-100 hover:bg-slate-50 rounded-xl transition-all shadow-sm hover:shadow-md"
                aria-label={backText}
                title={backText}
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-5">
                  <ShieldCheck className="w-3.5 h-3.5" /> {data.heroBadge}
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight leading-none mb-6">
                  {data.heroTitle} <br className="hidden md:inline" />
                  <span className="text-blue-600">{data.heroTitleHighlight}</span>
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {data.heroDesc}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-stretch max-w-xl">
                  <div className="sm:flex-1 bg-white px-5 py-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <span className="text-2xl md:text-3xl font-black text-slate-900 shrink-0">$89</span>
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">{data.feeLabel}</p>
                      <p className="text-xs text-slate-500 font-medium">{data.feeDesc}</p>
                    </div>
                  </div>
                  <div className="sm:flex-1 bg-white px-5 py-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <span className="text-2xl md:text-3xl font-black text-green-600 shrink-0">{data.slaValue}</span>
                    <div className="text-left">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">{data.slaLabel}</p>
                      <p className="text-xs text-slate-500 font-medium">{data.slaDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <EORIllustration lang={currentLang} />
              </div>
            </div>
          </div>
        </section>

        {/* COMPARISON CALLOUT */}
        <section className="py-8 bg-slate-900 text-white relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400">{data.calloutBadge}</span>
              <p className="text-lg font-medium text-slate-200 mt-1">
                {data.calloutQuotePrefix}
                <span className="text-green-400 font-extrabold">{data.calloutQuoteHighlight}</span>
                {data.calloutQuoteSuffix}
              </p>
            </div>
            <a
              href="https://wa.me/917406296116"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold uppercase text-[10px] tracking-[0.2em] px-8 py-3.5 rounded-xl shadow-lg hover:shadow-green-500/20 transition-all shrink-0 text-center"
            >
              {data.calloutCta}
            </a>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
              {data.howTitle}
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg mb-16">
              {data.howDesc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {data.howSteps.map((step, idx) => (
                <div key={idx} className="bg-slate-50/50 rounded-2xl border border-slate-100 p-6 relative">
                  <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mt-2 mb-3">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT YOU FUND vs WHAT WE DO */}
        <section id="pricing" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200 mb-3">
                <DollarSign className="w-3.5 h-3.5 text-blue-600" /> {data.pricingBadge}
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
                {data.pricingTitle}
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base">
                {data.pricingDescPrefix}
                <span className="font-extrabold text-blue-600">{data.pricingDescHighlight}</span>
                {data.pricingDescSuffix}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              {/* CLIENT FUNDS CARD */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-6 border border-orange-100">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{data.clientFundsCard.title}</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">{data.clientFundsCard.subtitle}</p>
                  
                  <ul className="space-y-4">
                    {data.clientFundsCard.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </div>
                        <span className="text-slate-600 text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-400">{data.clientFundsCard.footerLabel}</p>
                  <p className="text-sm font-bold text-slate-700">{data.clientFundsCard.footerValue}</p>
                </div>
              </div>

              {/* INCLUDED IN SERVICE FEE CARD */}
              <div className="bg-white rounded-2xl border-2 border-blue-600 p-8 shadow-md relative flex flex-col justify-between">
                <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow">
                  {data.includedCard.badge}
                </div>
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 border border-blue-100">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{data.includedCard.title}</h3>
                  <p className="text-xs text-blue-500 font-bold uppercase tracking-wider mb-6">{data.includedCard.subtitle}</p>
                  
                  <ul className="space-y-4">
                    {data.includedCard.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        </div>
                        <span className="text-slate-600 text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <p className="text-xs font-semibold text-blue-500">{data.includedCard.footerLabel}</p>
                  <p className="text-sm font-bold text-slate-700">{data.includedCard.footerValue}</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQS - SEO & AI Bot optimized */}
        <section className="py-16 md:py-24 bg-white border-t border-slate-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100 mb-3">
                <HelpCircle className="w-3.5 h-3.5" /> {data.faqBadge}
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                {data.faqTitle}
              </h2>
              <p className="text-slate-500 text-sm mt-3">
                {data.faqDesc}
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-150 rounded-2xl overflow-hidden bg-slate-50/20 hover:border-blue-100 transition-all"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left focus:outline-none focus:ring-2 focus:ring-blue-500/10"
                    >
                      <span className="font-display font-bold text-slate-900 text-base md:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-white">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,58,138,0.2),transparent_50%)] pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-none mb-6 text-white">
              {data.ctaTitle}
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg mb-10 leading-relaxed">
              {data.ctaDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/917406296116"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 rounded-xl shadow-lg transition-all text-center"
              >
                {data.chatWhatsapp}
              </a>
              <a
                href="/#contact"
                className="w-full sm:w-auto bg-transparent border-2 border-white/20 hover:border-white hover:bg-white/5 text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 rounded-xl transition-all text-center"
              >
                {data.sendEnquiry}
              </a>
            </div>
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-6">
              {data.footerTag}
            </p>
          </div>
        </section>

      </div>
      
      {/* Dynamic JSON-LD structured data for indexers and crawlers */}
      <FAQSchema faqs={faqs} title={faqTitle} />
    </>
  );
}
