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
    aria1: string;
    aria2: string;
    aria3: string;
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
      challanGen: "CHALLAN GENERATED ✓",
      aria1: "EOR USD Funding Flow",
      aria2: "EOR INR Disbursement Flow",
      aria3: "EOR Statutory Filings Flow"
    }
  },
  hi: {
    backToServices: "सेवाओं पर वापस जाएं",
    breadcrumbName: "भारत के लिए EOR सेवाएं",
    heroBadge: "अनुपालित रिमोट हायरिंग",
    heroTitle: "भारतीय कंपनी बनाए बिना ",
    heroTitleHighlight: "भारत में कानूनी रूप से नियुक्ति और भुगतान करें",
    heroDesc: "Byalance भारत में आपके विश्वसनीय Employer of Record (EOR) के रूप में काम करता है। हम कानूनी रूप से आपकी प्रतिभा को ऑनबोर्ड करते हैं, उन्हें अपने वैधानिक अनुपालन कोड के तहत पंजीकृत करते हैं और मासिक PF, ESI, PT तथा TDS फाइलिंग संभालते हैं। आप पूर्ण परिचालन नियंत्रण बनाए रखते हैं, जबकि हम स्थानीय नियोक्ता की 100% देनदारी अपने ऊपर लेते हैं।",
    feeLabel: "निश्चित सेवा शुल्क",
    feeDesc: "प्रति कर्मचारी / माह (USD)",
    slaValue: "3-5 दिन",
    slaLabel: "ऑनबोर्डिंग SLA",
    slaDesc: "तेज़, सहज, डिजिटल सेटअप",
    calloutBadge: "प्रतिस्पर्धी स्थिति",
    calloutQuotePrefix: "\"सामान्य वैश्विक EOR प्लेटफॉर्म सख्त, स्वचालित सपोर्ट के साथ $299 से $599/माह या उससे अधिक शुल्क लेते हैं। Byalance एक निश्चित ",
    calloutQuoteHighlight: "$89/माह",
    calloutQuoteSuffix: " पर समान अनुपालन सुरक्षा, समर्पित और व्यावहारिक व्हाट्सएप सपोर्ट के साथ प्रदान करता है।\"",
    calloutCta: "EOR विशेषज्ञ से परामर्श करें",
    howTitle: "हमारा EOR फंड और अनुपालन प्रवाह कैसे काम करता है",
    howDesc: "सटीक कर अनुपालन और कानूनी देनदारी से सुरक्षा सुनिश्चित करने के लिए, भारतीय कानून के अनुसार सभी पेरोल फंड सीधे कानूनी नियोक्ता के माध्यम से जाने चाहिए। यहां हमारी सहज 6-चरण प्रक्रिया है:",
    howSteps: [
      { title: "CTC संरचना तैयार करें", desc: "हम भारतीय श्रम कानूनों के पूर्ण अनुपालन के लिए Basic, HRA, PF भत्ते, प्रोफेशनल टैक्स और TDS घटकों का विभाजन करते हुए कर्मचारी के CTC मानदंड अनुकूलित करते हैं।" },
      { title: "ऑनबोर्ड और हस्ताक्षर", desc: "Byalance आपके साथ Master Services Agreement (MSA) पर हस्ताक्षर करता है और भारत में कर्मचारी के साथ एक स्थानीयकृत, पूर्णतः अनुपालित रोजगार अनुबंध पर सीधे हस्ताक्षर किए जाते हैं।" },
      { title: "वापसी योग्य जमा राशि", desc: "हमें 1-2 महीने के कर्मचारी CTC के बराबर वापसी योग्य सुरक्षा जमा की आवश्यकता होती है। यह अंतर्राष्ट्रीय बैंकिंग और वायर सेटलमेंट में देरी से वेतन समयसीमा को सुरक्षित रखने के लिए एक बफर के रूप में कार्य करता है।" },
      { title: "क्लाइंट फंडिंग (USD)", desc: "हर महीने अग्रिम रूप से क्लाइंट पूरा मासिक खर्च (कर्मचारी का नेट वेतन + नियोक्ता PF/ESI योगदान + हमारा $89 EOR सेवा शुल्क) USD में Byalance के कॉर्पोरेट व्यवसाय खाते में भेजता है।" },
      { title: "वेतन और कर प्रेषण", desc: "Byalance कानूनी नियोक्ता के रूप में मुद्रा परिवर्तित करता है, कर्मचारी के बैंक खाते में नेट वेतन वितरित करता है और हमारे कोड के तहत सरकारी विभागों में कर व PF/ESI जमा करता है।" },
      { title: "अनुपालन रिकॉर्ड", desc: "प्रत्येक माह आपको संपूर्ण पेरोल रजिस्टर, सरकारी चालान और सैलरी पेस्लिप प्राप्त होती हैं ताकि कॉर्पोरेट रिकॉर्ड सुचारू बने रहें और पूर्ण अनुपालन प्रमाणित हो सके।" }
    ],
    pricingBadge: "पारदर्शी सेवा शुल्क",
    pricingTitle: "भारत EOR मूल्य निर्धारण और पारदर्शी लागत विवरण",
    pricingDescPrefix: "निश्चित ",
    pricingDescHighlight: "$89 / कर्मचारी / माह",
    pricingDescSuffix: " (USD में बिल)। आप केवल कर्मचारी की सटीक लागत और हमारा निश्चित सेवा शुल्क देते हैं, वेतन या वैधानिक योगदान पर शून्य मार्कअप के साथ।",
    clientFundsCard: {
      title: "क्लाइंट के रूप में आप क्या फंड करते हैं",
      subtitle: "सीधी पास-थ्रू लागतें",
      items: [
        "कर्मचारी का शुद्ध टेक-होम वेतन (उम्मीदवार के साथ तय किया गया)।",
        "नियोक्ता पक्ष का PF योगदान (बेसिक वेतन का 12%)।",
        "नियोक्ता पक्ष का ESI, प्रोफेशनल टैक्स और LWF (यदि लागू हो)।",
        "कोई भी प्रदर्शन बोनस, मूल्यांकन (अप्रेजल) या हार्डवेयर भत्ता।"
      ],
      footerLabel: "प्रतिबद्धता",
      footerValue: "लागत पर 100% सीधा पास-थ्रू"
    },
    includedCard: {
      badge: "निश्चित $89 / माह",
      title: "हमारे सेवा शुल्क में क्या शामिल है",
      subtitle: "पूर्ण प्रशासनिक कवरेज",
      items: [
        "भारतीय राज्य श्रम नियमों के अनुसार अनुपालित रोजगार अनुबंध तैयार करना।",
        "मासिक पेरोल गणना, सकल वेतन और वेतन पर TDS कटौती।",
        "हमारे कोड के तहत EPF, ESIC और राज्य प्रोफेशनल टैक्स दाखिल व प्रोसेस करना।",
        "फॉर्म 16 जनरेशन, वार्षिक कर घोषणाएं और कर्मचारी प्रश्न सहायता डेस्क।",
        "व्हाट्सएप पर क्लाइंट HR और स्थानीय कर्मचारियों दोनों के लिए समर्पित सपोर्ट डेस्क।"
      ],
      footerLabel: "कोई समाप्ति शुल्क नहीं",
      footerValue: "30-दिन के नोटिस पर कभी भी रद्द करें"
    },
    faqBadge: "आपके प्रश्नों के उत्तर",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न: भारत EOR सेवाएं",
    faqDesc: "अनुपालन, समयसीमा और सुरक्षा जमा से जुड़े सामान्य प्रश्नों के स्पष्ट व सीधे उत्तर।",
    ctaTitle: "कानूनी रूप से अपनी भारतीय टीम नियुक्त करने के लिए तैयार हैं?",
    ctaDesc: "स्थानीय कंपनी खोलने में हजारों डॉलर और महीनों की देरी खर्च न करें। केवल $89/कर्मचारी/माह में 3 दिनों के भीतर Byalance EOR के साथ शुरुआत करें। हमारे ऑनबोर्डिंग विशेषज्ञ आपको अनुबंधों और CTC गणनाओं की पूरी जानकारी देंगे।",
    chatWhatsapp: "व्हाट्सएप पर चैट करें",
    sendEnquiry: "पूछताछ भेजें",
    footerTag: "★ कोई प्रारंभिक बाध्यता नहीं • सीधे लेखाकार से बात करें",
    stepLabel: "चरण",
    illustrationSteps: [
      { title: "1. USD में क्लाइंट फंडिंग", desc: "क्लाइंट नेट वेतन + वैधानिक योगदान (PF/ESI/PT) + $89 शुल्क USD में Byalance के व्यवसाय खाते में भेजता है।", stageLabel: "चरण 1: अंतर्राष्ट्रीय भुगतान फंडिंग" },
      { title: "2. अनुपालित वेतन वितरण", desc: "Byalance कानूनी नियोक्ता के रूप में राशि को INR में बदलकर सीधे कर्मचारी के खाते में नेट वेतन भेजता है।", stageLabel: "चरण 2: अनुपालित स्थानीय वेतन वितरण" },
      { title: "3. प्रत्यक्ष सरकारी फाइलिंग", desc: "Byalance सीधे सरकारी विभागों में अपने कोड के तहत PF, ESI, प्रोफेशनल टैक्स और TDS जमा करता है।", stageLabel: "चरण 3: प्रत्यक्ष कर और वैधानिक जमा" }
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
      disburseInr: "नेट भुगतान (INR)",
      indianEmployee: "भारतीय कर्मचारी",
      onTime: "समय पर वेतन प्राप्ति",
      directWire: "सीधे बैंक वायर द्वारा।",
      smsTrig: "• बैंक SMS अलर्ट",
      payslipSent: "• वैध पेस्लिप भेजी गई",
      byalanceComp: "Byalance अनुपालन",
      deductFiles: "मासिक कटौती व फाइलिंग:",
      epfLabel: "• EPF (भविष्य निधि)",
      esicLabel: "• ESIC (स्वास्थ्य बीमा)",
      tdsPtLabel: "• TDS (कर) और राज्य PT",
      portalReturns: "पोर्टल रिटर्न",
      govtIndia: "भारत सरकार",
      govtPortals1: "EPFO, ESIC, NSDL और",
      govtPortals2: "राज्य राजस्व पोर्टल।",
      challanGen: "चालान जनरेट ✓",
      aria1: "EOR USD फंडिंग प्रवाह",
      aria2: "EOR INR वेतन वितरण प्रवाह",
      aria3: "EOR वैधानिक फाइलिंग प्रवाह"
    }
  },
  kn: {
    backToServices: "ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
    breadcrumbName: "ಭಾರತಕ್ಕಾಗಿ EOR ಸೇವೆಗಳು",
    heroBadge: "ನಿಯಮಬದ್ಧ ರಿಮೋಟ್ ನೇಮಕಾತಿ",
    heroTitle: "ಭಾರತೀಯ ಕಂಪನಿ ಇಲ್ಲದೆಯೇ ",
    heroTitleHighlight: "ಭಾರತದಲ್ಲಿ ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಿ & ಪಾವತಿಸಿ",
    heroDesc: "Byalance ಭಾರತದಲ್ಲಿ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ Employer of Record (EOR) ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. ನಾವು ನಿಮ್ಮ ಪ್ರತಿಭಾವಂತ ಉದ್ಯೋಗಿಗಳನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ಆನ್‌ಬೋರ್ಡ್ ಮಾಡಿ, ನಮ್ಮ ಶಾಸನಬದ್ಧ ಅನುಸರಣಾ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ ನೋಂದಾಯಿಸಿ ಮಾಸಿಕ PF, ESI, PT ಮತ್ತು TDS ಫೈಲಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ. ನೀವು ಸಂಪೂರ್ಣ ಕಾರ್ಯಾಚರಣೆಯ ನಿಯಂತ್ರಣವನ್ನು ಹೊಂದಿರುತ್ತೀರಿ ಮತ್ತು ಸ್ಥಳೀಯ ಉದ್ಯೋಗದಾತರ 100% ಹೊಣೆಗಾರಿಕೆಯನ್ನು ನಾವು ವಹಿಸಿಕೊಳ್ಳುತ್ತೇವೆ.",
    feeLabel: "ನಿಶ್ಚಿತ ಸೇವಾ ಶುಲ್ಕ",
    feeDesc: "ಪ್ರತಿ ಉದ್ಯೋಗಿ / ತಿಂಗಳಿಗೆ (USD)",
    slaValue: "3-5 ದಿನಗಳು",
    slaLabel: "ಆನ್‌ಬೋರ್ಡಿಂಗ್ SLA",
    slaDesc: "ವೇಗದ, ಸುಗಮ ಡಿಜಿಟಲ್ ಸೆಟಪ್",
    calloutBadge: "ಸ್ಪರ್ಧಾತ್ಮಕ ಅನುಕೂಲ",
    calloutQuotePrefix: "\"ಸಾಮಾನ್ಯ ಜಾಗತಿಕ EOR ವೇದಿಕೆಗಳು ಕಠಿಣ, ಸ್ವಯಂಚಾಲಿತ ಬೆಂಬಲದೊಂದಿಗೆ ತಿಂಗಳಿಗೆ $299 ರಿಂದ $599 ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚು ಶುಲ್ಕ ವಿಧಿಸುತ್ತವೆ. Byalance ನಿಶ್ಚಿತ ",
    calloutQuoteHighlight: "$89/ತಿಂಗಳು",
    calloutQuoteSuffix: " ಶುಲ್ಕದಲ್ಲಿ ಸಮಾನ ಅನುಸರಣಾ ಸುರಕ್ಷತೆಯನ್ನು ಮತ್ತು ಸಮರ್ಪಿತ, ನೇರ ವಾಟ್ಸಾಪ್ ಬೆಂಬಲವನ್ನು ನೀಡುತ್ತದೆ.\"",
    calloutCta: "EOR ತಜ್ಞರೊಂದಿಗೆ ಸಮಾಲೋಚಿಸಿ",
    howTitle: "ನಮ್ಮ EOR ನಿಧಿ ಮತ್ತು ಅನುಸರಣಾ ಪ್ರಕ್ರಿಯೆ ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    howDesc: "ಸಂಪೂರ್ಣ ತೆರಿಗೆ ಅನುಸರಣೆ ಮತ್ತು ಕಾನೂನು ಹೊಣೆಗಾರಿಕೆಯ ರಕ್ಷಣೆಗಾಗಿ, ಭಾರತೀಯ ಕಾನೂನಿನ ಪ್ರಕಾರ ಎಲ್ಲಾ ವೇತನ ನಿಧಿಗಳು ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರ ಮೂಲಕವೇ ಹರಿಯಬೇಕು. ನಮ್ಮ ಸುಗಮ 6-ಹಂತಗಳ ಪ್ರಕ್ರಿಯೆ ಇಲ್ಲಿದೆ:",
    howSteps: [
      { title: "CTC ರಚನೆ", desc: "ಭಾರತೀಯ ಕಾರ್ಮಿಕ ನಿಯಮಗಳ ಕಟ್ಟುನಿಟ್ಟಾದ ಅನುಸರಣೆಗಾಗಿ Basic, HRA, PF ಭತ್ಯೆಗಳು, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು TDS ಅಂಶಗಳನ್ನು ವಿಭಜಿಸಿ ಉದ್ಯೋಗಿಯ CTC ಮಾನದಂಡಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ." },
      { title: "ಆನ್‌ಬೋರ್ಡ್ ಮತ್ತು ಸಹಿ", desc: "Byalance ನಿಮ್ಮೊಂದಿಗೆ Master Services Agreement (MSA) ಗೆ ಸಹಿ ಮಾಡುತ್ತದೆ ಮತ್ತು ಭಾರತದಲ್ಲಿನ ಉದ್ಯೋಗಿಯೊಂದಿಗೆ ಸ್ಥಳೀಯವಾದ, ಸಂಪೂರ್ಣ ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗ ಒಪ್ಪಂದಕ್ಕೆ ನೇರವಾಗಿ ಸಹಿ ಹಾಕಲಾಗುತ್ತದೆ." },
      { title: "ಮರುಪಾವತಿಸಬಹುದಾದ ಠೇವಣಿ", desc: "ನಮಗೆ 1-2 ತಿಂಗಳ ಉದ್ಯೋಗಿ CTC ಗೆ ಸಮನಾದ ಮರುಪಾವತಿಸಬಹುದಾದ ಸುರಕ್ಷತಾ ಠೇವಣಿ ಅಗತ್ಯವಿದೆ. ಅಂತರರಾಷ್ಟ್ರೀಯ ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ವೈರ್ ಸೆಟಲ್‌ಮೆಂಟ್ ವಿಳಂಬಗಳಿಂದ ವೇತನದ ಸಮಯಕ್ಕೆ ಧಕ್ಕೆಯಾಗದಂತೆ ಇದು ರಕ್ಷಣಾ ಬಫರ್ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ." },
      { title: "ಕ್ಲೈಂಟ್ ನಿಧಿ (USD)", desc: "ಪ್ರತಿ ತಿಂಗಳು ಮುಂಚಿತವಾಗಿ ಕ್ಲೈಂಟ್ ಸಂಪೂರ್ಣ ಮಾಸಿಕ ವೆಚ್ಚವನ್ನು (ಉದ್ಯೋಗಿಯ ನಿವ್ವಳ ವೇತನ + ಉದ್ಯೋಗದಾತರ PF/ESI ಕೊಡುಗೆಗಳು + ನಮ್ಮ $89 EOR ಸೇವಾ ಶುಲ್ಕ) USD ನಲ್ಲಿ Byalance ಕಾರ್ಪೊರೇಟ್ ಖಾತೆಗೆ ವರ್ಗಾಯಿಸುತ್ತಾರೆ." },
      { title: "ವೇತನ & ತೆರಿಗೆ ಪಾವತಿ", desc: "Byalance ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರಾಗಿ ಕರೆನ್ಸಿಯನ್ನು ಪರಿವರ್ತಿಸಿ, ಉದ್ಯೋಗಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನಿವ್ವಳ ವೇತನವನ್ನು ವಿತರಿಸುತ್ತದೆ ಮತ್ತು ನಮ್ಮ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಿಗೆ ತೆರಿಗೆಗಳು ಹಾಗೂ PF/ESI ಅನ್ನು ಜಮೆ ಮಾಡುತ್ತದೆ." },
      { title: "ನಿಯಮಬದ್ಧ ದಾಖಲೆಗಳು", desc: "ನಿರಂತರ ಕಾರ್ಪೊರೇಟ್ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಮತ್ತು ಸಂಪೂರ್ಣ ಅನುಸರಣೆಯನ್ನು ಸಾಬೀತುಪಡಿಸಲು ಪ್ರತಿ ತಿಂಗಳು ನಿಮಗೆ ಸಂಪೂರ್ಣ ಪೇ‌ರೋಲ್ ರಿಜಿಸ್ಟರ್, ಸರ್ಕಾರಿ ಚಲನ್‌ಗಳು ಮತ್ತು ವೇತನ ಪೇಸ್ಲಿಪ್‌ಗಳು ಲಭ್ಯವಾಗುತ್ತವೆ." }
    ],
    pricingBadge: "ಪಾರದರ್ಶಕ ಸೇವಾ ಶುಲ್ಕ",
    pricingTitle: "ಭಾರತ EOR ದರ ಮತ್ತು ಪಾರದರ್ಶಕ ವೆಚ್ಚದ ವಿವರ",
    pricingDescPrefix: "ನಿಶ್ಚಿತ ",
    pricingDescHighlight: "$89 / ಉದ್ಯೋಗಿ / ತಿಂಗಳು",
    pricingDescSuffix: " (USD ನಲ್ಲಿ ಬಿಲ್ ಮಾಡಲಾಗುತ್ತದೆ). ಉದ್ಯೋಗಿಯ ನಿಖರ ವೆಚ್ಚ ಮತ್ತು ನಮ್ಮ ನಿಶ್ಚಿತ ಸೇವಾ ಶುಲ್ಕವನ್ನು ಮಾತ್ರ ಪಾವತಿಸಿ, ವೇತನ ಅಥವಾ ಶಾಸನಬದ್ಧ ಕೊಡುಗೆಗಳ ಮೇಲೆ ಶೂನ್ಯ ಮಾರ್ಕ್‌ಅಪ್.",
    clientFundsCard: {
      title: "ಕ್ಲೈಂಟ್ ಆಗಿ ನೀವು ಭರಿಸುವ ವೆಚ್ಚ",
      subtitle: "ನೇರ ಪಾಸ್-ಥ್ರೂ ವೆಚ್ಚಗಳು",
      items: [
        "ಉದ್ಯೋಗಿಯ ನಿವ್ವಳ ಟೇಕ್-ಹೋಮ್ ವೇತನ (ಅಭ್ಯರ್ಥಿಯೊಂದಿಗೆ ಒಪ್ಪಂದ ಮಾಡಿಕೊಂಡಂತೆ).",
        "ಉದ್ಯೋಗದಾತರ ಕಡೆಯ PF ಕೊಡುಗೆ (ಬೇಸಿಕ್ ವೇತನದ 12%).",
        "ಉದ್ಯೋಗದಾತರ ಕಡೆಯ ESI, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು LWF (ಅನ್ವಯವಾದರೆ).",
        "ಯಾವುದೇ ಕಾರ್ಯಕ್ಷಮತೆಯ ಬೋನಸ್‌ಗಳು, ಮೌಲ್ಯಮಾಪನಗಳು (ಅಪ್ರೈಸಲ್) ಅಥವಾ ಹಾರ್ಡ್‌ವೇರ್ ಭತ್ಯೆಗಳು."
      ],
      footerLabel: "ಬದ್ಧತೆ",
      footerValue: "ವೆಚ್ಚದ ಮೇಲೆ 100% ನೇರ ಪಾಸ್-ಥ್ರೂ"
    },
    includedCard: {
      badge: "ನಿಶ್ಚಿತ $89 / ತಿಂಗಳು",
      title: "ನಮ್ಮ ಸೇವಾ ಶುಲ್ಕದಲ್ಲಿ ಏನು ಒಳಗೊಂಡಿದೆ",
      subtitle: "ಸಂಪೂರ್ಣ ಆಡಳಿತ ನಿರ್ವಹಣೆ",
      items: [
        "ಭಾರತೀಯ ರಾಜ್ಯ ಕಾರ್ಮಿಕ ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗ ಒಪ್ಪಂದಗಳನ್ನು ರಚಿಸುವುದು.",
        "ಮಾಸಿಕ ವೇತನ ಲೆಕ್ಕಾಚಾರ, ಒಟ್ಟು ವೇತನ (Gross Salary) ಮತ್ತು ವೇತನದ ಮೇಲಿನ TDS ಕಡಿತಗಳು.",
        "ನಮ್ಮ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ EPF, ESIC ಮತ್ತು ರಾಜ್ಯ ವೃತ್ತಿಪರ ತೆರಿಗೆಗಳ ಫೈಲಿಂಗ್ ಮತ್ತು ಪ್ರಕ್ರಿಯೆ.",
        "ಫಾರ್ಮ್ 16 ರಚನೆ, ವಾರ್ಷಿಕ ತೆರಿಗೆ ಘೋಷಣೆಗಳು ಮತ್ತು ಉದ್ಯೋಗಿ ಪ್ರಶ್ನೆ ಸಹಾಯ ಕೇಂದ್ರ.",
        "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕ್ಲೈಂಟ್ HR ಮತ್ತು ಸ್ಥಳೀಯ ಉದ್ಯೋಗಿಗಳಿಬ್ಬರಿಗೂ ಸಮರ್ಪಿತ ಬೆಂಬಲ ಕೇಂದ್ರ."
      ],
      footerLabel: "ರದ್ದತಿ ಶುಲ್ಕವಿಲ್ಲ",
      footerValue: "30 ದಿನಗಳ ಸೂಚನೆಯೊಂದಿಗೆ ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದುಮಾಡಿ"
    },
    faqBadge: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು",
    faqTitle: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: ಭಾರತ EOR ಸೇವೆಗಳು",
    faqDesc: "ನಿಯಮಾವಳಿ, ಸಮಯಾವಧಿ ಮತ್ತು ಠೇವಣಿ ಕುರಿತ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸ್ಪಷ್ಟ, ನೇರ ಉತ್ತರಗಳು.",
    ctaTitle: "ನಿಮ್ಮ ಭಾರತೀಯ ತಂಡವನ್ನು ಕಾನೂನುಬದ್ಧವಾಗಿ ನೇಮಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    ctaDesc: "ಸ್ಥಳೀಯ ಕಂಪನಿಯನ್ನು ಸ್ಥಾಪಿಸಲು ಸಾವಿರಾರು ಡಾಲರ್‌ಗಳನ್ನು ಮತ್ತು ತಿಂಗಳುಗಟ್ಟಲೆ ವಿಳಂಬವನ್ನು ವ್ಯಯಿಸಬೇಡಿ. ಪ್ರತಿ ಉದ್ಯೋಗಿಗೆ ತಿಂಗಳಿಗೆ ಕೇವಲ $89 ರಂತೆ Byalance EOR ಅಡಿಯಲ್ಲಿ 3 ದಿನಗಳಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ. ನಮ್ಮ ಆನ್‌ಬೋರ್ಡಿಂಗ್ ತಜ್ಞರು ಒಪ್ಪಂದಗಳು ಮತ್ತು CTC ಲೆಕ್ಕಾಚಾರಗಳ ಮೂಲಕ ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ.",
    chatWhatsapp: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
    sendEnquiry: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
    footerTag: "★ ಯಾವುದೇ ಆರಂಭಿಕ ಬದ್ಧತೆಯಿಲ್ಲ • ನೇರವಾಗಿ ಲೆಕ್ಕಪರಿಶೋಧಕರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    stepLabel: "ಹಂತ",
    illustrationSteps: [
      { title: "1. USD ನಲ್ಲಿ ಕ್ಲೈಂಟ್ ನಿಧಿ", desc: "ಕ್ಲೈಂಟ್ ನಿವ್ವಳ ವೇತನ + ಶಾಸನಬದ್ಧ ಕೊಡುಗೆಗಳು (PF/ESI/PT) + $89 ಶುಲ್ಕವನ್ನು USD ನಲ್ಲಿ Byalance ವ್ಯವಹಾರ ಖಾತೆಗೆ ವರ್ಗಾಯಿಸುತ್ತಾರೆ.", stageLabel: "ಹಂತ 1: ಅಂತರರಾಷ್ಟ್ರೀಯ ಪಾವತಿ ನಿಧಿ" },
      { title: "2. ನಿಯಮಬದ್ಧ ವಿತರಣೆ", desc: "Byalance ಕಾನೂನುಬದ್ಧ ಉದ್ಯೋಗದಾತರಾಗಿ ನಿಧಿಯನ್ನು INR ಗೆ ಪರಿವರ್ತಿಸಿ ನೇರವಾಗಿ ಉದ್ಯೋಗಿಗೆ ನಿವ್ವಳ ವೇತನವನ್ನು ವಿತರಿಸುತ್ತದೆ.", stageLabel: "ಹಂತ 2: ನಿಯಮಬದ್ಧ ಸ್ಥಳೀಯ ವೇತನ ಬಿಡುಗಡೆ" },
      { title: "3. ನೇರ ಸರ್ಕಾರಿ ಸಲ್ಲಿಕೆ", desc: "Byalance ನಮ್ಮದೇ ಕೋಡ್‌ಗಳ ಅಡಿಯಲ್ಲಿ PF, ESI, ವೃತ್ತಿಪರ ತೆರಿಗೆ ಮತ್ತು TDS ಅನ್ನು ನೇರವಾಗಿ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳಿಗೆ ಜಮೆ ಮಾಡುತ್ತದೆ.", stageLabel: "ಹಂತ 3: ನೇರ ತೆರಿಗೆ ಮತ್ತು ಶಾಸನಬದ್ಧ ಜಮೆ" }
    ],
    diagram: {
      clientEntity: "ಕ್ಲೈಂಟ್ (ವಿದೇಶಿ ಸಂಸ್ಥೆ)",
      preFunds: "ಮಾಸಿಕ ಮುಂಗಡ ಪಾವತಿ:",
      netCtc: "• ಉದ್ಯೋಗಿ ನಿವ್ವಳ CTC",
      statMatch: "• ಶಾಸನಬದ್ಧ ಕೊಡುಗೆ",
      flatFee: "• ನಿಶ್ಚಿತ EOR ಶುಲ್ಕ ($89)",
      usdTransfer: "USD ವರ್ಗಾವಣೆ",
      byalanceAc: "Byalance ಸುರಕ್ಷಿತ ಖಾತೆ",
      heldUsd: "ನಿಧಿ USD ನಲ್ಲಿರುತ್ತದೆ",
      clearedLocal: "ಮತ್ತು ಸ್ಥಳೀಯ ಅನುಸರಣೆಗೆ",
      forCompliance: "ಕಾನೂನುಬದ್ಧವಾಗಿ ಸಿದ್ಧ",
      securePortal: "ಸುರಕ್ಷಿತ ಬ್ಯಾಂಕ್ ಪೋರ್ಟಲ್",
      legalEmployer: "Byalance (ಕಾನೂನು ಉದ್ಯೋಗದಾತ)",
      convNode: "ವಿನಿಮಯ ಕೇಂದ್ರ",
      usdToInr: "ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ದರದಲ್ಲಿ",
      bankRates: "USD ನಿಂದ INR ಪರಿವರ್ತನೆ",
      taxCompliant: "100% ತೆರಿಗೆ ನಿಯಮಬದ್ಧ",
      disburseInr: "ನಿವ್ವಳ ಪಾವತಿ (INR)",
      indianEmployee: "ಭಾರತೀಯ ಉದ್ಯೋಗಿ",
      onTime: "ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ವೇತನ",
      directWire: "ನೇರ ಬ್ಯಾಂಕ್ ವೈರ್ ಮೂಲಕ.",
      smsTrig: "• ಬ್ಯಾಂಕ್ SMS ರವಾನೆ",
      payslipSent: "• ನಿಯಮಬದ್ಧ ಪೇಸ್ಲಿಪ್ ಕಳುಹಿಸಲಾಗಿದೆ",
      byalanceComp: "Byalance ಅನುಸರಣೆ",
      deductFiles: "ಮಾಸಿಕ ಕಡಿತ & ಫೈಲಿಂಗ್:",
      epfLabel: "• EPF (ಭವಿಷ್ಯ ನಿಧಿ)",
      esicLabel: "• ESIC (ಆರೋಗ್ಯ ವಿಮೆ)",
      tdsPtLabel: "• TDS (ತೆರಿಗೆ) & ರಾಜ್ಯ PT",
      portalReturns: "ಪೋರ್ಟಲ್ ರಿಟರ್ನ್",
      govtIndia: "ಭಾರತ ಸರ್ಕಾರ",
      govtPortals1: "EPFO, ESIC, NSDL ಮತ್ತು",
      govtPortals2: "ರಾಜ್ಯ ಕಂದಾಯ ಪೋರ್ಟಲ್‌ಗಳು.",
      challanGen: "ಚಲನ್ ಸೃಷ್ಟಿಯಾಗಿದೆ ✓",
      aria1: "EOR USD ನಿಧಿ ಹರಿವು",
      aria2: "EOR INR ವೇತನ ವಿತರಣಾ ಹರಿವು",
      aria3: "EOR ಶಾಸನಬದ್ಧ ಫೈಲಿಂಗ್ ಹರಿವು"
    }
  },
  te: {
    backToServices: "సేవలకు తిరిగి వెళ్ళండి",
    breadcrumbName: "భారతదేశం కోసం EOR సేవలు",
    heroBadge: "చట్టబద్ధమైన రిమోట్ హైరింగ్",
    heroTitle: "భారతీయ సంస్థ లేకుండానే ",
    heroTitleHighlight: "భారతదేశంలో చట్టబద్ధంగా నియమించి చెల్లించండి",
    heroDesc: "Byalance భారతదేశంలో మీ నమ్మకమైన Employer of Record (EOR) గా పనిచేస్తుంది. మేము మీ ఉద్యోగులను చట్టబద్ధంగా ఆన్‌బోర్డ్ చేసి, మా చట్టబద్ధమైన కంప్లైయన్స్ కోడ్‌ల క్రింద నమోదు చేస్తాము మరియు నెలవారీ PF, ESI, PT మరియు TDS దాఖలాలను నిర్వహిస్తాము. మీకు పూర్తి కార్యాచరణ నియంత్రణ ఉంటుంది, అదే సమయంలో స్థానిక యజమాని బాధ్యతను మేము 100% తీసుకుంటాము.",
    feeLabel: "స్థిర సేవా రుసుము",
    feeDesc: "ఒక ఉద్యోగికి / నెలకు (USD)",
    slaValue: "3-5 రోజులు",
    slaLabel: "ఆన్‌బోర్డింగ్ SLA",
    slaDesc: "వేగవంతమైన, సులభ డిజిటల్ సెటప్",
    calloutBadge: "పోటీతత్వ ప్రయోజనం",
    calloutQuotePrefix: "\"సాధారణ గ్లోబల్ EOR ప్లాట్‌ఫారమ్‌లు కఠినమైన, ఆటోమేటెడ్ సపోర్ట్‌తో నెలకు $299 నుండి $599 పైగా వసూలు చేస్తాయి. Byalance స్థిరమైన ",
    calloutQuoteHighlight: "$89/నెల",
    calloutQuoteSuffix: " రుసుముతో అంకితమైన, ప్రత్యక్ష WhatsApp సపోర్ట్‌తో సమానమైన కంప్లైయన్స్ భద్రతను అందిస్తుంది.\"",
    calloutCta: "EOR నిపుణుడితో సంప్రదించండి",
    howTitle: "మా EOR ఫండ్ & కంప్లైయన్స్ విధానం ఎలా పనిచేస్తుంది",
    howDesc: "పూర్తి పన్ను నిబంధనల పాటింపు మరియు చట్టపరమైన బాధ్యత నుండి రక్షణ కోసం, భారతీయ చట్టం ప్రకారం అన్ని పేరోల్ నిధులు నేరుగా చట్టపరమైన యజమాని ద్వారానే వెళ్ళాలి. మా సులభ 6-దశల విధానం:",
    howSteps: [
      { title: "CTC నిర్మాణం", desc: "భారతీయ కార్మిక చట్టాలకు పూర్తిగా అనుగుణంగా Basic, HRA, PF అలవెన్సులు, ప్రొఫెషనల్ టాక్స్ మరియు TDS అంశాలను విభజిస్తూ ఉద్యోగి CTC ని రూపొందిస్తాము." },
      { title: "ఆన్‌బోర్డ్ & సంతకం", desc: "Byalance మీతో Master Services Agreement (MSA) పై సంతకం చేస్తుంది మరియు భారతదేశంలోని ఉద్యోగితో స్థానికీకరించిన, పూర్తిగా చట్టబద్ధమైన ఉద్యోగ ఒప్పందం నేరుగా కుదుర్చుకుంటుంది." },
      { title: "తిరిగి చెల్లించే డిపాజిట్", desc: "1-2 నెలల ఉద్యోగి CTC కి సమానమైన తిరిగి చెల్లించగల సెక్యూరిటీ డిపాజిట్ అవసరం. అంతర్జాతీయ బ్యాంకింగ్ మరియు వైర్ సెటిల్‌మెంట్ ఆలస్యాల నుండి జీతాల సమయపాలనను రక్షించడానికి ఇది బఫర్‌గా పనిచేస్తుంది." },
      { title: "క్లయింట్ నిధులు (USD)", desc: "ప్రతి నెలా ముందుగానే క్లయింట్ పూర్తి నెలవారీ ఖర్చును (ఉద్యోగి నికర జీతం + యజమాని PF/ESI వాటా + మా $89 EOR సేవా రుసుము) USD లో Byalance కార్పొరేట్ వ్యాపార ఖాతాకు పంపుతారు." },
      { title: "జీతం & పన్ను చెల్లింపు", desc: "Byalance చట్టపరమైన యజమానిగా కరెన్సీని మార్చి, ఉద్యోగి బ్యాంకు ఖాతాకు నికర జీతాన్ని పంపిణీ చేస్తుంది మరియు మా కోడ్‌ల క్రింద ప్రభుత్వ విభాగాలకు పన్నులు మరియు PF/ESI ని జమ చేస్తుంది." },
      { title: "నియమబద్ధమైన రికార్డులు", desc: "సులభమైన కార్పొరేట్ రికార్డులను నిర్వహించడానికి మరియు పూర్తి కంప్లైయన్స్‌ను నిరూపించడానికి ప్రతి నెలా మీకు పూర్తి పేరోల్ రిజిస్టర్, ప్రభుత్వ చలాన్లు మరియు జీతం పేస్లిప్‌లు అందుతాయి." }
    ],
    pricingBadge: "పారదర్శక సేవా రుసుము",
    pricingTitle: "ఇండియా EOR ధర & పారదర్శక ఖర్చుల వివరణ",
    pricingDescPrefix: "స్థిర ",
    pricingDescHighlight: "$89 / ఉద్యోగి / నెలకు",
    pricingDescSuffix: " (USD లో బిల్లు). ఉద్యోగి ఖచ్చితమైన ఖర్చు మరియు మా స్థిర సేవా రుసుము మాత్రమే చెల్లించండి, జీతాలు లేదా చట్టబద్ధమైన చెల్లింపులపై ఎటువంటి అదనపు మార్కప్ లేదు.",
    clientFundsCard: {
      title: "క్లయింట్‌గా మీరు చెల్లించేవి",
      subtitle: "నేరుగా పాస్-త్రూ ఖర్చులు",
      items: [
        "ఉద్యోగి నికర టేక్-హోమ్ జీతం (అభ్యర్థితో నిర్ణయించినది).",
        "యజమాని వైపు PF వాటా (బేసిక్ జీతంలో 12%).",
        "యజమాని వైపు ESI, ప్రొఫెషనల్ టాక్స్ మరియు LWF (వర్తిస్తే).",
        "ఏవైనా పనితీరు బోనస్‌లు, అప్రైజల్స్ లేదా హార్డ్‌వేర్ అలవెన్సులు."
      ],
      footerLabel: "నిబద్ధత",
      footerValue: "ఖర్చుపై 100% నేరుగా పాస్-త్రూ"
    },
    includedCard: {
      badge: "స్థిర $89 / నెల",
      title: "మా సేవా రుసుములో చేర్చబడినవి",
      subtitle: "పూర్తి పరిపాలన కవర్ చేయబడింది",
      items: [
        "భారతీయ రాష్ట్ర కార్మిక చట్టాలకు అనుగుణంగా ఉద్యోగ ఒప్పందాలను రూపొందించడం.",
        "నెలవారీ పేరోల్ లెక్కింపు, స్థూల జీతం (Gross Salary) మరియు జీతంపై TDS కోతలు.",
        "మా కోడ్‌ల క్రింద EPF, ESIC మరియు రాష్ట్ర ప్రొఫెషనల్ టాక్స్ దాఖలు & ప్రాసెసింగ్.",
        "ఫారమ్ 16 తయారీ, వార్షిక పన్ను డిక్లరేషన్లు మరియు ఉద్యోగుల సందేహాల సహాయ డెస్క్.",
        "WhatsApp ద్వారా క్లయింట్ HR మరియు స్థానిక ఉద్యోగులిద్దరికీ ప్రత్యేక సపోర్ట్ డెస్క్."
      ],
      footerLabel: "రద్దు రుసుము లేదు",
      footerValue: "30 రోజుల నోటీసుతో ఎప్పుడైనా రద్దు చేయండి"
    },
    faqBadge: "మీ ప్రశ్నలకు సమాధానాలు",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు: ఇండియా EOR సేవలు",
    faqDesc: "కంప్లైయన్స్, సమయం మరియు డిపాజిట్ ప్రశ్నలకు స్పష్టమైన, నేరుగా సమాధానాలు.",
    ctaTitle: "మీ భారతీయ బృందాన్ని చట్టబద్ధంగా నియమించడానికి సిద్ధంగా ఉన్నారా?",
    ctaDesc: "స్థానిక సంస్థను ఏర్పాటు చేయడానికి వేలాది డాలర్లు మరియు నెలల తరబడి ఆలస్యాన్ని వృథా చేయకండి. ఒక్కో ఉద్యోగికి నెలకు కేవలం $89 తో Byalance EOR క్రింద 3 రోజుల్లో ప్రారంభించండి. మా ఆన్‌బోర్డింగ్ నిపుణులు ఒప్పందాలు మరియు CTC లెక్కలను మీకు వివరిస్తారు.",
    chatWhatsapp: "వాట్సాప్‌లో చాట్ చేయండి",
    sendEnquiry: "విచారణ పంపండి",
    footerTag: "★ ముందస్తు బాధ్యత లేదు • అకౌంటెంట్‌తో నేరుగా మాట్లాడండి",
    stepLabel: "దశ",
    illustrationSteps: [
      { title: "1. USD లో క్లయింట్ నిధులు", desc: "క్లయింట్ నికర జీతం + చట్టబద్ధమైన వాటాలు (PF/ESI/PT) + $89 ఫీజును USD లో Byalance వ్యాపార ఖాతాకు బదిలీ చేస్తారు.", stageLabel: "దశ 1: అంతర్జాతీయ చెల్లింపు నిధులు" },
      { title: "2. చట్టబద్ధమైన పంపిణీ", desc: "Byalance చట్టపరమైన యజమానిగా నిధులను INR లోకి మార్చి నేరుగా ఉద్యోగి ఖాతాకు నికర జీతం పంపిణీ చేస్తుంది.", stageLabel: "దశ 2: నియమబద్ధమైన స్థానిక జీతం విడుదల" },
      { title: "3. నేరుగా ప్రభుత్వ దాఖలు", desc: "Byalance మా స్వంత కోడ్‌ల క్రింద PF, ESI, ప్రొఫెషనల్ టాక్స్ మరియు TDS ను నేరుగా ప్రభుత్వ విభాగాలలో జమ చేస్తుంది.", stageLabel: "దశ 3: నేరుగా పన్ను & చట్టబద్ధమైన జమ" }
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
      usdToInr: "అధికారిక బ్యాంక్ రేట్లలో",
      bankRates: "USD నుండి INR మార్పిడి",
      taxCompliant: "100% పన్ను నిబంధన",
      disburseInr: "నికర చెల్లింపు (INR)",
      indianEmployee: "భారతీయ ఉద్యోగి",
      onTime: "సమయానికి జీతం వస్తుంది",
      directWire: "నేరుగా బ్యాంక్ వైర్ ద్వారా.",
      smsTrig: "• బ్యాంక్ SMS అలర్ట్",
      payslipSent: "• చట్టబద్ధ పేస్లిప్ పంపబడింది",
      byalanceComp: "Byalance కంప్లైయన్స్",
      deductFiles: "నెలవారీ కోత & దాఖలు:",
      epfLabel: "• EPF (ప్రావిడెంట్ ఫండ్)",
      esicLabel: "• ESIC (ఆరోగ్య బీమా)",
      tdsPtLabel: "• TDS (పన్ను) & రాష్ట్ర PT",
      portalReturns: "పోర్టల్ రిటర్న్",
      govtIndia: "భారత ప్రభుత్వం",
      govtPortals1: "EPFO, ESIC, NSDL మరియు",
      govtPortals2: "రాష్ట్ర రెవెన్యూ పోర్టల్స్.",
      challanGen: "చలాన్ సిద్ధం ✓",
      aria1: "EOR USD నిధుల ప్రవాహం",
      aria2: "EOR INR జీతం పంపిణీ ప్రవాహం",
      aria3: "EOR చట్టబద్ధమైన దాఖలు ప్రవాహం"
    }
  },
  mr: {
    backToServices: "सेवांवर परत जा",
    breadcrumbName: "भारतासाठी EOR सेवा",
    heroBadge: "अनुपालित रिमोट नियुक्ती",
    heroTitle: "भारतीय कंपनी स्थापन न करता ",
    heroTitleHighlight: "भारतात कायदेशीररित्या नियुक्ती आणि पगार द्या",
    heroDesc: "Byalance भारतात तुमचा विश्वासार्ह Employer of Record (EOR) म्हणून काम करते. आम्ही तुमच्या कर्मचाऱ्यांना कायदेशीररित्या ऑनबोर्ड करतो, आमच्या वैधानिक अनुपालन कोडअंतर्गत नोंदणी करतो आणि मासिक PF, ESI, PT व TDS फाइलिंग सांभाळतो. तुमचे पूर्ण परिचालन नियंत्रण राहते, तर स्थानिक नियोक्त्याची 100% जबाबदारी आम्ही स्वीकारतो.",
    feeLabel: "निश्चित सेवा शुल्क",
    feeDesc: "प्रति कर्मचारी / महिना (USD)",
    slaValue: "3-5 दिवस",
    slaLabel: "ऑनबोर्डिंग SLA",
    slaDesc: "जलद, सुरळीत, डिजिटल सेटअप",
    calloutBadge: "स्पर्धात्मक स्थान",
    calloutQuotePrefix: "\"सामान्य जागतिक EOR प्लॅटफॉर्म कठोर, स्वयंचलित सपोर्टसह दरमहा $299 ते $599 किंवा त्याहून अधिक शुल्क आकारतात. Byalance निश्चित ",
    calloutQuoteHighlight: "$89/महिना",
    calloutQuoteSuffix: " दराने तितकीच कायदेशीर सुरक्षितता आणि समर्पित, प्रत्यक्ष व्हॉट्सॲप सपोर्ट देते.\"",
    calloutCta: "EOR तज्ञाशी सल्लामसलत करा",
    howTitle: "आमची EOR निधी आणि अनुपालन प्रक्रिया कशी चालते",
    howDesc: "पूर्ण कर अनुपालन आणि कायदेशीर जबाबदारीपासून संरक्षण सुनिश्चित करण्यासाठी, भारतीय कायद्यानुसार सर्व पगार निधी थेट कायदेशीर नियोक्त्यामार्फत जाणे आवश्यक आहे. आमची सुटसुटीत 6-टप्प्यांची प्रक्रिया येथे आहे:",
    howSteps: [
      { title: "CTC रचना तयार करणे", desc: "भारतीय कामगार कायद्यांच्या काटेकोर अनुपालनासाठी Basic, HRA, PF भत्ते, व्यवसाय कर आणि TDS घटकांची विभागणी करून आम्ही कर्मचाऱ्याचे CTC पॅरामीटर्स कस्टमाइझ करतो." },
      { title: "ऑनबोर्ड आणि करार", desc: "Byalance तुमच्यासोबत Master Services Agreement (MSA) वर स्वाक्षरी करते आणि भारतातील कर्मचाऱ्यासोबत स्थानिकीकृत, पूर्णपणे अनुपालित रोजगार करारावर थेट स्वाक्षरी केली जाते." },
      { title: "परतावा योग्य ठेव", desc: "आम्हाला 1-2 महिन्यांच्या कर्मचारी CTC इतकी परतावा योग्य सुरक्षा ठेव आवश्यक असते. आंतरराष्ट्रीय बँकिंग आणि वायर सेटलमेंटमधील विलंबामुळे पगाराच्या वेळापत्रकावर परिणाम होऊ नये म्हणून हे बफर म्हणून काम करते." },
      { title: "क्लायंट निधी (USD)", desc: "दरमहा आगाऊ क्लायंट संपूर्ण मासिक खर्च (कर्मचाऱ्याचा निव्वळ पगार + नियोक्त्याचा PF/ESI हिस्सा + आमचे $89 EOR सेवा शुल्क) USD मध्ये Byalance च्या कॉर्पोरेट व्यवसाय खात्यात पाठवतात." },
      { title: "पगार व कर भरणा", desc: "Byalance कायदेशीर नियोक्ता म्हणून चलन रूपांतरित करते, कर्मचाऱ्याच्या बँक खात्यात निव्वळ पगार वितरित करते आणि आमच्या कोडअंतर्गत शासकीय विभागांमध्ये कर व PF/ESI जमा करते." },
      { title: "अनुपालन नोंदी", desc: "सुसंगत कॉर्पोरेट नोंदी ठेवण्यासाठी आणि पूर्ण अनुपालन सिद्ध करण्यासाठी दरमहा तुम्हाला संपूर्ण पेरोल रजिस्टर, शासकीय चलने आणि पगार पावत्या (पेस्लिप्स) मिळतात." }
    ],
    pricingBadge: "पारदर्शक सेवा शुल्क",
    pricingTitle: "भारत EOR दर आणि पारदर्शक खर्च तपशील",
    pricingDescPrefix: "निश्चित ",
    pricingDescHighlight: "$89 / कर्मचारी / महिना",
    pricingDescSuffix: " (USD मध्ये बिल). तुम्ही कर्मचाऱ्याचा अचूक खर्च आणि आमचे निश्चित सेवा शुल्कच भरता, पगार किंवा वैधानिक योगदानावर शून्य मार्कअप.",
    clientFundsCard: {
      title: "क्लायंट म्हणून तुम्ही काय भरता",
      subtitle: "थेट पास-थ्रू खर्च",
      items: [
        "कर्मचाऱ्याचा निव्वळ टेक-होम पगार (उमेदवाराशी ठरवल्यानुसार).",
        "नियोक्त्याचा PF हिस्सा (मूळ पगाराच्या 12%).",
        "नियोक्त्याचा ESI, व्यवसाय कर आणि LWF (लागू असल्यास).",
        "कोणतेही परफॉर्मन्स बोनस, मूल्यांकन (अप्रेझल) किंवा हार्डवेअर भत्ते."
      ],
      footerLabel: "वचनबद्धता",
      footerValue: "खर्चावर 100% थेट पास-थ्रू"
    },
    includedCard: {
      badge: "निश्चित $89 / महिना",
      title: "आमच्या सेवा शुल्कात काय समाविष्ट आहे",
      subtitle: "संपूर्ण प्रशासन समाविष्ट",
      items: [
        "भारतीय राज्य कामगार कायद्यांनुसार अनुपालित रोजगार करार तयार करणे.",
        "मासिक पेरोल गणना, एकूण पगार (Gross Salary) आणि पगारावरील TDS कपात.",
        "आमच्या कोडअंतर्गत EPF, ESIC आणि राज्य व्यवसाय कर भरणे व प्रक्रिया करणे.",
        "फॉर्म 16 निर्मिती, वार्षिक कर विवरणपत्रे (Declarations) आणि कर्मचारी प्रश्न मदत डेस्क.",
        "व्हॉट्सॲपवर क्लायंट HR आणि स्थानिक कर्मचाऱ्यांसाठी समर्पित सपोर्ट डेस्क."
      ],
      footerLabel: "रद्द शुल्क नाही",
      footerValue: "30 दिवसांच्या सूचनेवर कधीही रद्द करा"
    },
    faqBadge: "तुमच्या प्रश्नांची उत्तरे",
    faqTitle: "सतत विचारले जाणारे प्रश्न: भारत EOR सेवा",
    faqDesc: "अनुपालन, कालावधी आणि ठेवीसंबंधी सामान्य प्रश्नांची स्पष्ट, थेट उत्तरे.",
    ctaTitle: "कायदेशीररित्या तुमची भारतीय टीम नियुक्त करण्यास तयार आहात?",
    ctaDesc: "स्थानिक कंपनी सुरू करण्यात हजारो डॉलर्स आणि महिन्यांचा विलंब घालवू नका. प्रति कर्मचारी दरमहा फक्त $89 मध्ये Byalance EOR अंतर्गत 3 दिवसांत काम सुरू करा. आमचे ऑनबोर्डिंग तज्ज्ञ तुम्हाला करार आणि CTC गणितांची संपूर्ण माहिती देतील.",
    chatWhatsapp: "व्हॉट्सॲपवर चॅट करा",
    sendEnquiry: "चौकशी पाठवा",
    footerTag: "★ कोणतीही पूर्व अट नाही • थेट लेखापालाशी बोला",
    stepLabel: "टप्पा",
    illustrationSteps: [
      { title: "1. USD मध्ये क्लायंट निधी", desc: "क्लायंट निव्वळ पगार + वैधानिक योगदान (PF/ESI/PT) + $89 शुल्क USD मध्ये Byalance च्या व्यवसाय खात्यात पाठवतात.", stageLabel: "टप्पा 1: आंतरराष्ट्रीय पेमेंट निधी" },
      { title: "2. अनुपालित पगार वाटप", desc: "Byalance कायदेशीर नियोक्ता म्हणून निधी INR मध्ये रूपांतरित करून थेट कर्मचाऱ्याला निव्वळ पगार वितरित करते.", stageLabel: "टप्पा 2: अनुपालित स्थानिक पगार वितरण" },
      { title: "3. थेट शासकीय भरणा", desc: "Byalance आमच्या स्वतःच्या कोडअंतर्गत PF, ESI, व्यवसाय कर आणि TDS थेट शासकीय विभागांमध्ये जमा करते.", stageLabel: "टप्पा 3: थेट कर व वैधानिक भरणा" }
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
      usdToInr: "अधिकृत बँक दराने",
      bankRates: "USD चे INR मध्ये रूपांतरण",
      taxCompliant: "100% कर अनुपालित",
      disburseInr: "निव्वळ वितरण (INR)",
      indianEmployee: "भारतीय कर्मचारी",
      onTime: "वेळेवर पगार प्राप्त",
      directWire: "थेट बँक वायरद्वारे.",
      smsTrig: "• बँक SMS अलर्ट",
      payslipSent: "• अनुपालित पेस्लिप पाठवली",
      byalanceComp: "Byalance अनुपालन",
      deductFiles: "मासिक कपात व फाइलिंग:",
      epfLabel: "• EPF (भविष्य निधी)",
      esicLabel: "• ESIC (आरोग्य विमा)",
      tdsPtLabel: "• TDS (कर) आणि राज्य PT",
      portalReturns: "पोर्टल रिटर्न",
      govtIndia: "भारत सरकार",
      govtPortals1: "EPFO, ESIC, NSDL व",
      govtPortals2: "राज्य महसूल पोर्टल्स.",
      challanGen: "चलन तयार ✓",
      aria1: "EOR USD निधी प्रवाह",
      aria2: "EOR INR पगार वितरण प्रवाह",
      aria3: "EOR वैधानिक फाइलिंग प्रवाह"
    }
  },
  ta: {
    backToServices: "சேவைகளுக்குத் திரும்பு",
    breadcrumbName: "இந்தியாவிற்கான EOR சேவைகள்",
    heroBadge: "சட்டபூர்வமான ரிமோட் பணியமர்த்தல்",
    heroTitle: "இந்திய நிறுவனம் தொடங்காமலேயே ",
    heroTitleHighlight: "இந்தியாவில் சட்டபூர்வமாக பணியமர்த்தி ஊதியம் வழங்கவும்",
    heroDesc: "Byalance இந்தியாவில் உங்கள் நம்பகமான Employer of Record (EOR) ஆக செயல்படுகிறது. நாங்கள் உங்கள் பணியாளர்களை சட்டபூர்வமாக இணைத்து, எங்கள் சட்டப்பூர்வ இணக்கக் குறியீடுகளின் கீழ் பதிவு செய்து, மாதாந்திர PF, ESI, PT மற்றும் TDS தாக்கல்களை நிர்வகிக்கிறோம். முழு செயல்பாட்டுக் கட்டுப்பாட்டையும் நீங்களே வைத்திருக்கும்போது, உள்ளூர் முதலாளியின் 100% பொறுப்பையும் நாங்கள் ஏற்கிறோம்.",
    feeLabel: "நிலையான சேவைக் கட்டணம்",
    feeDesc: "ஒரு ஊழியருக்கு / மாதம் (USD)",
    slaValue: "3-5 நாட்கள்",
    slaLabel: "இணைப்பு SLA",
    slaDesc: "விரைவான, எளிய டிஜிட்டல் அமைப்பு",
    calloutBadge: "போட்டி நிலை",
    calloutQuotePrefix: "\"பொதுவான உலகளாவிய EOR தளங்கள் கடுமையான, தானியங்கி ஆதரவுடன் மாதம் $299 முதல் $599 வரை அல்லது அதற்கு மேல் கட்டணம் வசூலிக்கின்றன. Byalance நிலையான ",
    calloutQuoteHighlight: "$89/மாதம்",
    calloutQuoteSuffix: " கட்டணத்தில் அதே சட்டப் பாதுகாப்பை அர்ப்பணிக்கப்பட்ட, நேரடி வாட்ஸ்அப் ஆதரவுடன் வழங்குகிறது.\"",
    calloutCta: "EOR நிபுணரிடம் ஆலோசிக்கவும்",
    howTitle: "எங்கள் EOR நிதி மற்றும் இணக்க செயல்முறை எப்படி இயங்குகிறது",
    howDesc: "முழுமையான வரி இணக்கம் மற்றும் சட்டப் பொறுப்புப் பாதுகாப்பை உறுதி செய்ய, இந்தியச் சட்டப்படி அனைத்து சம்பள நிதியும் நேரடியாக சட்டப்பூர்வ முதலாளி மூலமாகவே செல்ல வேண்டும். எங்கள் எளிய 6-படி செயல்முறை இதோ:",
    howSteps: [
      { title: "CTC கட்டமைப்பு", desc: "இந்தியத் தொழிலாளர் சட்ட இணக்கத்திற்காக Basic, HRA, PF படிகள், தொழில் வரி மற்றும் TDS கூறுகளைப் பிரித்து ஊழியரின் CTC அளவுருக்களைத் தனிப்பயனாக்குகிறோம்." },
      { title: "இணைப்பு & ஒப்பந்தம்", desc: "Byalance உங்களுடன் Master Services Agreement (MSA) இல் கையொப்பமிடுகிறது, மேலும் இந்தியாவில் உள்ள ஊழியருடன் உள்ளூர்மயமாக்கப்பட்ட, முழுமையான இணக்கமான வேலை ஒப்பந்தம் நேரடியாகக் கையொப்பமிடப்படுகிறது." },
      { title: "திரும்பப் பெறும் வைப்பு", desc: "ஊழியரின் 1-2 மாத CTC க்கு சமமான திரும்பப் பெறக்கூடிய பாதுகாப்பு வைப்பு தேவை. சர்வதேச வங்கி மற்றும் பணப் பரிமாற்ற தாமதங்களிலிருந்து சம்பள நேரத்தைப் பாதுகாக்கும் கவசமாக இது செயல்படுகிறது." },
      { title: "வாடிக்கையாளர் நிதி (USD)", desc: "மாதந்தோறும் முன்கூட்டியே வாடிக்கையாளர் முழு மாதாந்திர செலவையும் (ஊழியரின் நிகர சம்பளம் + முதலாளி PF/ESI பங்கு + எங்கள் $89 EOR சேவைக் கட்டணம்) USD இல் Byalance நிறுவன வங்கிக் கணக்கிற்கு அனுப்புகிறார்." },
      { title: "சம்பளம் & வரி செலுத்தல்", desc: "Byalance சட்டப்பூர்வ முதலாளியாக நாணயத்தை மாற்றி, ஊழியரின் வங்கிக் கணக்கில் நிகர சம்பளத்தை வழங்கி, எங்கள் குறியீடுகளின் கீழ் அரசுத் துறைகளில் வரி மற்றும் PF/ESI ஐச் செலுத்துகிறது." },
      { title: "சட்டபூர்வ ஆவணங்கள்", desc: "சீரான நிறுவனப் பதிவுகளைப் பராமரிக்கவும் முழு இணக்கத்தை நிரூபிக்கவும் மாதந்தோறும் முழுமையான சம்பளப் பதிவேடு, அரசு சலான்கள் மற்றும் சம்பளச் சீட்டுகள் உங்களுக்குக் கிடைக்கும்." }
    ],
    pricingBadge: "வெளிப்படையான சேவைக் கட்டணம்",
    pricingTitle: "இந்தியா EOR விலை மற்றும் வெளிப்படையான செலவு விவரம்",
    pricingDescPrefix: "நிலையான ",
    pricingDescHighlight: "$89 / ஊழியர் / மாதம்",
    pricingDescSuffix: " (USD இல் பில் செய்யப்படும்). ஊழியரின் சரியான செலவும் எங்கள் நிலையான சேவைக் கட்டணமும் மட்டுமே செலுத்துகிறீர்கள்; சம்பளம் அல்லது சட்டப்பூர்வ பங்களிப்புகளில் எந்த கூடுதல் லாபமும் இல்லை.",
    clientFundsCard: {
      title: "வாடிக்கையாளராக நீங்கள் செலுத்துபவை",
      subtitle: "நேரடி செலவுகள்",
      items: [
        "ஊழியரின் நிகர கைக்கு வரும் சம்பளம் (வேட்பாளருடன் பேசப்பட்டபடி).",
        "முதலாளி தரப்பு PF பங்களிப்பு (அடிப்படை சம்பளத்தில் 12%).",
        "முதலாளி தரப்பு ESI, தொழில் வரி மற்றும் LWF (பொருந்தினால்).",
        "செயல்திறன் போனஸ், சம்பள உயர்வுகள் (Appraisals) அல்லது சாதனப் படிகள்."
      ],
      footerLabel: "உறுதிமொழி",
      footerValue: "செலவில் 100% நேரடி பரிமாற்றம்"
    },
    includedCard: {
      badge: "நிலையான $89 / மாதம்",
      title: "எங்கள் சேவைக் கட்டணத்தில் அடங்கியவை",
      subtitle: "முழு நிர்வாகமும் உள்ளடக்கியது",
      items: [
        "இந்திய மாநிலத் தொழிலாளர் சட்டங்களுக்கு ஏற்ப இணக்கமான வேலை ஒப்பந்தங்கள் தயாரித்தல்.",
        "மாதாந்திர சம்பள கணக்கீடு, மொத்த சம்பளம் (Gross Salary) மற்றும் சம்பளத்தின் மீதான TDS பிடித்தம்.",
        "எங்கள் குறியீடுகளின் கீழ் EPF, ESIC மற்றும் மாநில தொழில் வரி தாக்கல் மற்றும் செயலாக்கம்.",
        "படிவம் 16 தயாரிப்பு, வருடாந்திர வரி அறிவிப்புகள் (Declarations) மற்றும் ஊழியர் கேள்வி உதவி மையம்.",
        "வாட்ஸ்அப் வழியாக வாடிக்கையாளர் HR மற்றும் உள்ளூர் ஊழியர்கள் இருவருக்கும் பிரத்யேக ஆதரவு மையம்."
      ],
      footerLabel: "ரத்து கட்டணம் இல்லை",
      footerValue: "30 நாட்கள் அறிவிப்புடன் எப்போது வேண்டுமானாலும் ரத்து செய்யலாம்"
    },
    faqBadge: "உங்கள் கேள்விகளுக்கு பதில்கள்",
    faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்: இந்தியா EOR சேவைகள்",
    faqDesc: "இணக்கம், கால அளவு மற்றும் வைப்பு குறித்த பொதுவான கேள்விகளுக்கு தெளிவான, நேரடி பதில்கள்.",
    ctaTitle: "உங்கள் இந்தியக் குழுவை சட்டபூர்வமாக பணியமர்த்த தயாரா?",
    ctaDesc: "உள்ளூர் நிறுவனம் அமைக்க ஆயிரக்கணக்கான டாலர்களையும் மாதக்கணக்கான தாமதத்தையும் செலவிடாதீர்கள். ஒரு ஊழியருக்கு மாதம் வெறும் $89 கட்டணத்தில் Byalance EOR கீழ் 3 நாட்களில் தொடங்குங்கள். எங்கள் இணைப்பு நிபுணர்கள் ஒப்பந்தங்கள் மற்றும் CTC கணக்கீடுகளை உங்களுக்கு விளக்குவார்கள்.",
    chatWhatsapp: "வாட்ஸ்அப்பில் அரட்டை அடிக்கவும்",
    sendEnquiry: "விசாரணை அனுப்பவும்",
    footerTag: "★ ஆரம்ப கட்டாயம் இல்லை • கணக்காளருடன் நேரடியாகப் பேசுங்கள்",
    stepLabel: "படி",
    illustrationSteps: [
      { title: "1. USD இல் வாடிக்கையாளர் நிதி", desc: "வாடிக்கையாளர் நிகர சம்பளம் + சட்டப்பூர்வ பங்களிப்புகள் (PF/ESI/PT) + $89 கட்டணத்தை USD இல் Byalance வணிகக் கணக்கிற்கு அனுப்புகிறார்.", stageLabel: "படி 1: சர்வதேச கட்டண நிதி" },
      { title: "2. சட்டபூர்வ வழங்கல்", desc: "Byalance சட்டப்பூர்வ முதலாளியாக நிதியை INR ஆக மாற்றி நேரடியாக ஊழியருக்கு நிகர சம்பளத்தை வழங்குகிறது.", stageLabel: "படி 2: சட்டபூர்வ உள்ளூர் சம்பள வழங்கல்" },
      { title: "3. நேரடி அரசு தாக்கல்", desc: "Byalance எங்கள் சொந்த குறியீடுகளின் கீழ் PF, ESI, தொழில் வரி மற்றும் TDS ஆகியவற்றை நேரடியாக அரசுத் துறைகளில் செலுத்துகிறது.", stageLabel: "படி 3: நேரடி வரி மற்றும் சட்டப்பூர்வ வைப்பு" }
    ],
    diagram: {
      clientEntity: "வாடிக்கையாளர் (வெளிநாட்டு நிறுவனம்)",
      preFunds: "மாதாந்திர முன் நிதி:",
      netCtc: "• ஊழியர் நிகர CTC",
      statMatch: "• சட்டப்பூர்வ பங்கு",
      flatFee: "• நிலையான EOR கட்டணம் ($89)",
      usdTransfer: "USD பரிமாற்றம்",
      byalanceAc: "Byalance பாதுகாப்பான கணக்கு",
      heldUsd: "நிதி USD இல் உள்ளது",
      clearedLocal: "மற்றும் உள்ளூர் விதிகளுக்கு",
      forCompliance: "சட்டபூர்வமாக தயார்",
      securePortal: "பாதுகாப்பான வங்கி போர்டல்",
      legalEmployer: "Byalance (சட்டப்பூர்வ முதலாளி)",
      convNode: "மாற்று மையம்",
      usdToInr: "அதிகாரப்பூர்வ வங்கி விகிதத்தில்",
      bankRates: "USD இலிருந்து INR மாற்றம்",
      taxCompliant: "100% வரி இணக்கம்",
      disburseInr: "நிகர வழங்கல் (INR)",
      indianEmployee: "இந்தியப் பணியாளர்",
      onTime: "நேரத்திற்குச் சம்பளம்",
      directWire: "நேரடி வங்கிப் பரிமாற்றம் மூலம்.",
      smsTrig: "• வங்கி SMS அனுப்பப்பட்டது",
      payslipSent: "• இணக்கமான சம்பளச் சீட்டு",
      byalanceComp: "Byalance இணக்கம்",
      deductFiles: "மாதாந்திர பிடித்தம் & தாக்கல்:",
      epfLabel: "• EPF (வருங்கால வைப்பு நிதி)",
      esicLabel: "• ESIC (மருத்துவ காப்பீடு)",
      tdsPtLabel: "• TDS (வரி) & மாநில PT",
      portalReturns: "போர்டல் ரிட்டர்ன்",
      govtIndia: "இந்திய அரசு",
      govtPortals1: "EPFO, ESIC, NSDL மற்றும்",
      govtPortals2: "மாநில வருவாய் போர்ட்டல்கள்.",
      challanGen: "சலான் உருவாக்கப்பட்டது ✓",
      aria1: "EOR USD நிதிப் பாய்வு",
      aria2: "EOR INR சம்பள வழங்கல் பாய்வு",
      aria3: "EOR சட்டபூர்வ தாக்கல் பாய்வு"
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
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria1}>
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
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria2}>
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
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria3}>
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
