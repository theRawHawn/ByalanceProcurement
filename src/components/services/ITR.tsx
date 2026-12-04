import SEO from '../SEO';
import React from 'react';
import { FileText, Check, ArrowRight, TrendingDown, Percent, Sparkles, ArrowLeft } from "lucide-react";
import { useLanguage, translations, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';

const itrSvgI18n: Record<Language, {
  oldRegime: string;
  licPf: string;
  healthPremium: string;
  homeInterest: string;
  estTax: string;
  newRegime: string;
  claims: string;
  disallowed: string;
  stdDeduction: string;
  progSlabs: string;
  lowerSlabs: string;
  saveBadge: string;
  earningsBreakdown: string;
  salariedIncome: string;
  capitalGains: string;
  interestDiv: string;
  grossIncome: string;
  form26as: string;
  tdsEmployer: string;
  tdsBank: string;
  tdsRent: string;
  aisTitle: string;
  salaryMatch: string;
  fdMatch: string;
  rentMatch: string;
  itrVTitle: string;
  ayLabel: string;
  eFilingDate: string;
  ackNo: string;
  verifiedOtp: string;
  aria1: string;
  aria2: string;
  aria3: string;
  aria4: string;
}> = {
  en: {
    oldRegime: "Old Regime",
    licPf: "80C LIC & PF",
    healthPremium: "80D Health Premiums",
    homeInterest: "Sec 24b Home Interest",
    estTax: "Est. Tax Payable",
    newRegime: "New Regime",
    claims: "Claims (80C, 80D)",
    disallowed: "₹0 (Disallowed)",
    stdDeduction: "Standard Deduction",
    progSlabs: "Progressive Slabs",
    lowerSlabs: "Lower Tax Slabs",
    saveBadge: "Save ₹28.6K!",
    earningsBreakdown: "Earnings Breakdown",
    salariedIncome: "💼 Salaried Income",
    capitalGains: "📈 Capital Gains (STCG)",
    interestDiv: "💰 Interest & Dividends",
    grossIncome: "Gross Income",
    form26as: "Form 26AS Records",
    tdsEmployer: "TDS (Employer)",
    tdsBank: "TDS (HDFC Bank)",
    tdsRent: "TDS (Rental Broker)",
    aisTitle: "Annual Statement (AIS)",
    salaryMatch: "Salary matching",
    fdMatch: "FD Interest matching",
    rentMatch: "Rent received matching",
    itrVTitle: "INCOME TAX ACKNOWLEDGMENT (ITR-V)",
    ayLabel: "Assessment Year (AY)",
    eFilingDate: "e-Filing Date & Time",
    ackNo: "Acknowledgment No.",
    verifiedOtp: "✓ Verified via Aadhaar OTP (EVC Code Generated)",
    aria1: "Old vs New Regime Selection",
    aria2: "Income Source Breakdown",
    aria3: "AIS verification matching",
    aria4: "ITR Filing success receipt"
  },
  hi: {
    oldRegime: "पुरानी कर व्यवस्था",
    licPf: "80C LIC और PF",
    healthPremium: "80D स्वास्थ्य बीमा",
    homeInterest: "धारा 24b होम लोन ब्याज",
    estTax: "अनुमानित देय कर",
    newRegime: "नई कर व्यवस्था",
    claims: "कटौती (80C, 80D)",
    disallowed: "₹0 (अस्वीकृत)",
    stdDeduction: "मानक कटौती",
    progSlabs: "प्रगतिशील स्लैब",
    lowerSlabs: "कम कर स्लैब",
    saveBadge: "₹28.6K बचत!",
    earningsBreakdown: "आय का विवरण",
    salariedIncome: "💼 वेतन आय",
    capitalGains: "📈 पूंजीगत लाभ (STCG)",
    interestDiv: "💰 ब्याज और लाभांश",
    grossIncome: "कुल आय",
    form26as: "फॉर्म 26AS रिकॉर्ड",
    tdsEmployer: "TDS (नियोक्ता)",
    tdsBank: "TDS (HDFC बैंक)",
    tdsRent: "TDS (किराया ब्रोकर)",
    aisTitle: "वार्षिक विवरण (AIS)",
    salaryMatch: "वेतन मिलान",
    fdMatch: "FD ब्याज मिलान",
    rentMatch: "प्राप्त किराया मिलान",
    itrVTitle: "आयकर पावती (ITR-V)",
    ayLabel: "निर्धारण वर्ष (AY)",
    eFilingDate: "ई-फाइलिंग तिथि व समय",
    ackNo: "पावती संख्या",
    verifiedOtp: "✓ आधार OTP द्वारा सत्यापित (EVC कोड जनरेट हुआ)",
    aria1: "पुरानी बनाम नई कर व्यवस्था चयन",
    aria2: "आय स्रोत विवरण",
    aria3: "AIS सत्यापन मिलान",
    aria4: "ITR फाइलिंग सफलता रसीद"
  },
  kn: {
    oldRegime: "ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿ",
    licPf: "80C LIC ಮತ್ತು PF",
    healthPremium: "80D ಆರೋಗ್ಯ ವಿಮೆ",
    homeInterest: "ಸೆಕ್ಷನ್ 24b ಗೃಹ ಬಡ್ಡಿ",
    estTax: "ಅಂದಾಜು ತೆರಿಗೆ ಪಾವತಿ",
    newRegime: "ಹೊಸ ತೆರಿಗೆ ಪದ್ಧತಿ",
    claims: "ಕ್ಲೈಮ್‌ಗಳು (80C, 80D)",
    disallowed: "₹0 (ಅನುಮತಿ ಇಲ್ಲ)",
    stdDeduction: "ಸ್ಟ್ಯಾಂಡರ್ಡ್ ಕಡಿತ",
    progSlabs: "ಪ್ರಗತಿಪರ ಸ್ಲ್ಯಾಬ್‌ಗಳು",
    lowerSlabs: "ಕಡಿಮೆ ತೆರಿಗೆ ಸ್ಲ್ಯಾಬ್‌ಗಳು",
    saveBadge: "₹28.6K ಉಳಿತಾಯ!",
    earningsBreakdown: "ಆದಾಯದ ವಿವರ",
    salariedIncome: "💼 ವೇತನ ಆದಾಯ",
    capitalGains: "📈 ಬಂಡವಾಳ ಲಾಭ (STCG)",
    interestDiv: "💰 ಬಡ್ಡಿ & ಡಿವಿಡೆಂಡ್",
    grossIncome: "ಒಟ್ಟು ಆದಾಯ",
    form26as: "ಫಾರ್ಮ್ 26AS ದಾಖಲೆಗಳು",
    tdsEmployer: "TDS (ಉದ್ಯೋಗದಾತ)",
    tdsBank: "TDS (HDFC ಬ್ಯಾಂಕ್)",
    tdsRent: "TDS (ಬಾಡಿಗೆ ಬ್ರೋಕರ್)",
    aisTitle: "ವಾರ್ಷಿಕ ಹೇಳಿಕೆ (AIS)",
    salaryMatch: "ವೇತನ ಹೊಂದಾಣಿಕೆ",
    fdMatch: "FD ಬಡ್ಡಿ ಹೊಂದಾಣಿಕೆ",
    rentMatch: "ಪಡೆದ ಬಾಡಿಗೆ ಹೊಂದಾಣಿಕೆ",
    itrVTitle: "ಆದಾಯ ತೆರಿಗೆ ಸ್ವೀಕೃತಿ (ITR-V)",
    ayLabel: "ಮೌಲ್ಯಮಾಪನ ವರ್ಷ (AY)",
    eFilingDate: "ಇ-ಫೈಲಿಂಗ್ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
    ackNo: "ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ",
    verifiedOtp: "✓ ಆಧಾರ್ OTP ಮೂಲಕ ದೃಢೀಕರಿಸಲಾಗಿದೆ (EVC ಕೋಡ್ ರಚಿಸಲಾಗಿದೆ)",
    aria1: "ಹಳೆಯ ಮತ್ತು ಹೊಸ ತೆರಿಗೆ ಪದ್ಧತಿ ಆಯ್ಕೆ",
    aria2: "ಆದಾಯದ ಮೂಲ ವಿವರ",
    aria3: "AIS ಪರಿಶೀಲನೆ ಹೊಂದಾಣಿಕೆ",
    aria4: "ITR ಫೈಲಿಂಗ್ ಯಶಸ್ವಿ ರಸೀದಿ"
  },
  te: {
    oldRegime: "పాత పన్ను విధానం",
    licPf: "80C LIC & PF",
    healthPremium: "80D హెల్త్ ప్రీమియం",
    homeInterest: "సెక్షన్ 24b గృహ వడ్డీ",
    estTax: "అంచనా పన్ను",
    newRegime: "కొత్త పన్ను విధానం",
    claims: "క్లెయిమ్‌లు (80C, 80D)",
    disallowed: "₹0 (అనుమతి లేదు)",
    stdDeduction: "స్టాండర్డ్ డిడక్షన్",
    progSlabs: "ప్రోగ్రెసివ్ శ్లాబ్‌లు",
    lowerSlabs: "తక్కువ పన్ను శ్లాబ్‌లు",
    saveBadge: "₹28.6K ఆదా!",
    earningsBreakdown: "ఆదాయ వివరాలు",
    salariedIncome: "💼 జీతం ఆదాయం",
    capitalGains: "📈 క్యాపిటల్ గెయిన్స్ (STCG)",
    interestDiv: "💰 వడ్డీ & డివిడెండ్లు",
    grossIncome: "మొత్తం ఆదాయం",
    form26as: "ఫారమ్ 26AS రికార్డులు",
    tdsEmployer: "TDS (యజమాని)",
    tdsBank: "TDS (HDFC బ్యాంక్)",
    tdsRent: "TDS (అద్దె బ్రోకర్)",
    aisTitle: "వార్షిక నివేదిక (AIS)",
    salaryMatch: "జీతం సరిపోలిక",
    fdMatch: "FD వడ్డీ సరిపోలిక",
    rentMatch: "అందుకున్న అద్దె సరిపోలిక",
    itrVTitle: "ఆదాయపు పన్ను రసీదు (ITR-V)",
    ayLabel: "అసెస్‌మెంట్ సంవత్సరం (AY)",
    eFilingDate: "ఇ-ఫైలింగ్ తేదీ & సమయం",
    ackNo: "రసీదు సంఖ్య",
    verifiedOtp: "✓ ఆధార్ OTP ద్వారా ధృవీకరించబడింది (EVC కోడ్ జనరేట్ అయింది)",
    aria1: "పాత వర్సెస్ కొత్త పన్ను విధానం ఎంపిక",
    aria2: "ఆదాయ వనరుల వివరాలు",
    aria3: "AIS ధృవీకరణ సరిపోలిక",
    aria4: "ITR ఫైలింగ్ విజయవంతమైన రసీదు"
  },
  mr: {
    oldRegime: "जुनी कर प्रणाली",
    licPf: "80C LIC व PF",
    healthPremium: "80D आरोग्य विमा",
    homeInterest: "कलम 24b गृहकर्ज व्याज",
    estTax: "अंदाजे देय कर",
    newRegime: "नवीन कर प्रणाली",
    claims: "दावे (80C, 80D)",
    disallowed: "₹0 (परवानगी नाही)",
    stdDeduction: "स्टँडर्ड डिडक्शन",
    progSlabs: "प्रगतीशील स्लॅब",
    lowerSlabs: "कमी कर स्लॅब",
    saveBadge: "₹28.6K बचत!",
    earningsBreakdown: "उत्पन्नाचा तपशील",
    salariedIncome: "💼 पगार उत्पन्न",
    capitalGains: "📈 भांडवली नफा (STCG)",
    interestDiv: "💰 व्याज व लाभांश",
    grossIncome: "एकूण उत्पन्न",
    form26as: "फॉर्म 26AS नोंदी",
    tdsEmployer: "TDS (नियोक्ता)",
    tdsBank: "TDS (HDFC बँक)",
    tdsRent: "TDS (भाडे ब्रोकर)",
    aisTitle: "वार्षिक विवरण (AIS)",
    salaryMatch: "पगार जुळवणी",
    fdMatch: "FD व्याज जुळवणी",
    rentMatch: "मिळालेले भाडे जुळवणी",
    itrVTitle: "आयकर पोचपावती (ITR-V)",
    ayLabel: "निर्धारण वर्ष (AY)",
    eFilingDate: "ई-फायलिंग तारीख व वेळ",
    ackNo: "पोचपावती क्रमांक",
    verifiedOtp: "✓ आधार OTP द्वारे प्रमाणित (EVC कोड तयार झाला)",
    aria1: "जुनी विरुद्ध नवीन कर प्रणाली निवड",
    aria2: "उत्पन्नाच्या स्रोताचा तपशील",
    aria3: "AIS पडताळणी जुळवणी",
    aria4: "ITR फायलिंग यशस्वी पावती"
  },
  ta: {
    oldRegime: "பழைய வரி முறை",
    licPf: "80C LIC & PF",
    healthPremium: "80D மருத்துவ காப்பீடு",
    homeInterest: "பிரிவு 24b வீட்டு வட்டி",
    estTax: "மதிப்பிடப்பட்ட வரி",
    newRegime: "புதிய வரி முறை",
    claims: "விலக்குகள் (80C, 80D)",
    disallowed: "₹0 (அனுமதி இல்லை)",
    stdDeduction: "நிலையான கழிவு",
    progSlabs: "படிப்படியான வரி அடுக்குகள்",
    lowerSlabs: "குறைந்த வரி அடுக்குகள்",
    saveBadge: "₹28.6K சேமிப்பு!",
    earningsBreakdown: "வருமான விவரம்",
    salariedIncome: "💼 சம்பள வருமானம்",
    capitalGains: "📈 மூலதன ஆதாயம் (STCG)",
    interestDiv: "💰 வட்டி & ஈவுத்தொகை",
    grossIncome: "மொத்த வருமானம்",
    form26as: "படிவம் 26AS பதிவுகள்",
    tdsEmployer: "TDS (நிறுவனம்)",
    tdsBank: "TDS (HDFC வங்கி)",
    tdsRent: "TDS (வாடகை புரோக்கர்)",
    aisTitle: "ஆண்டு அறிக்கை (AIS)",
    salaryMatch: "சம்பளம் சரிபார்ப்பு",
    fdMatch: "FD வட்டி சரிபார்ப்பு",
    rentMatch: "பெற்ற வாடகை சரிபார்ப்பு",
    itrVTitle: "வருமான வரி ஒப்புகை (ITR-V)",
    ayLabel: "மதிப்பீட்டு ஆண்டு (AY)",
    eFilingDate: "மின்-தாக்கல் தேதி & நேரம்",
    ackNo: "ஒப்புகை எண்",
    verifiedOtp: "✓ ஆதார் OTP மூலம் சரிபார்க்கப்பட்டது (EVC குறியீடு உருவாக்கப்பட்டது)",
    aria1: "பழைய மற்றும் புதிய வரி முறை தேர்வு",
    aria2: "வருமான ஆதார விவரம்",
    aria3: "AIS சரிபார்ப்பு பொருத்தம்",
    aria4: "ITR தாக்கல் வெற்றி ரசீது"
  }
};

function ItrIllustration({ lang }: { lang: Language }) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const svgText = itrSvgI18n[lang] || itrSvgI18n.en;

  const slides = [
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria1}>
          <rect width="440" height="220" rx="16" fill="#FBF9FF" />

          <g transform="translate(15, 20)">
            <rect width="195" height="180" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect width="195" height="28" rx="12" fill="#64748B" />
            <text x="15" y="18" fontSize="9" fontWeight="bold" fill="#FFFFFF">{svgText.oldRegime}</text>
            
            <g transform="translate(15, 42)" fill="#374151" fontSize="7.2">
              <text x="0" y="10">{svgText.licPf}</text>
              <text x="165" y="10" textAnchor="end" fontWeight="bold" fill="#EF4444">- ₹1,50,000</text>
              <line x1="0" y1="14" x2="165" y2="14" stroke="#F1F5F9" />

              <text x="0" y="26">{svgText.healthPremium}</text>
              <text x="165" y="26" textAnchor="end" fontWeight="bold" fill="#EF4444">- ₹25,000</text>
              <line x1="0" y1="30" x2="165" y2="30" stroke="#F1F5F9" />

              <text x="0" y="42">{svgText.homeInterest}</text>
              <text x="165" y="42" textAnchor="end" fontWeight="bold" fill="#EF4444">- ₹2,00,000</text>
              
              <rect y="54" width="165" height="42" rx="4" fill="#FEF2F2" />
              <text x="10" y="67" fontSize="7" fontWeight="bold" fill="#991B1B">{svgText.estTax}</text>
              <text x="10" y="82" fontSize="11" fontWeight="black" fill="#B91C1C">₹1,14,400</text>
            </g>
          </g>

          <g transform="translate(230, 20)">
            <rect width="195" height="180" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
            <rect width="195" height="28" rx="12" fill="#4F46E5" />
            <text x="15" y="18" fontSize="9" fontWeight="extrabold" fill="#FFFFFF">{svgText.newRegime}</text>

            <g transform="translate(15, 42)" fill="#374151" fontSize="7.2">
              <text x="0" y="10">{svgText.claims}</text>
              <text x="165" y="10" textAnchor="end" fontWeight="bold" fill="#64748B">{svgText.disallowed}</text>
              <line x1="0" y1="14" x2="165" y2="14" stroke="#F1F5F9" />

              <text x="0" y="26">{svgText.stdDeduction}</text>
              <text x="165" y="26" textAnchor="end" fontWeight="bold" fill="#059669">- ₹75,000</text>
              <line x1="0" y1="30" x2="165" y2="30" stroke="#F1F5F9" />

              <text x="0" y="42">{svgText.progSlabs}</text>
              <text x="165" y="42" textAnchor="end" fontWeight="bold" fill="#4F46E5">{svgText.lowerSlabs}</text>

              <rect y="54" width="165" height="42" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="0.5" />
              <text x="10" y="67" fontSize="7" fontWeight="black" fill="#065F46">{svgText.estTax}</text>
              <text x="10" y="84" fontSize="12" fontWeight="black" fill="#047857">₹85,800 ✓</text>
              <text x="155" y="81" fontSize="6.5" fontWeight="black" fill="#047857" textAnchor="end">{svgText.saveBadge}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria2}>
          <rect width="440" height="220" rx="16" fill="#F8FAFC" />
          
          <g transform="translate(30, 30)">
            <rect width="175" height="150" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M 0 32 L 175 32" stroke="#F1F5F9" />
            <text x="15" y="20" fontSize="9.5" fontWeight="bold" fill="#0F172A">{svgText.earningsBreakdown}</text>
            
            <g transform="translate(15, 45)" fontSize="7.5" fill="#334155">
              <text x="0" y="15">{svgText.salariedIncome}</text>
              <text x="145" y="15" textAnchor="end" fontWeight="bold">₹15,40,000</text>
              <line x1="0" y1="22" x2="145" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.capitalGains}</text>
              <text x="145" y="38" textAnchor="end" fontWeight="bold">₹1,85,000</text>
              <line x1="0" y1="45" x2="145" y2="45" stroke="#F1F5F9" />

              <text x="0" y="61">{svgText.interestDiv}</text>
              <text x="145" y="61" textAnchor="end" fontWeight="bold">₹42,500</text>
              <line x1="0" y1="68" x2="145" y2="68" stroke="#F1F5F9" />

              <text x="0" y="84" fontWeight="bold" fill="#4F46E5">{svgText.grossIncome}</text>
              <text x="145" y="84" textAnchor="end" fontWeight="black" fill="#4F46E5">₹17,67,500</text>
            </g>
          </g>

          <g transform="translate(245, 35)">
            <circle cx="80" cy="70" r="50" fill="none" stroke="#E2E8F0" strokeWidth="20" />
            <circle cx="80" cy="70" r="50" fill="none" stroke="#4F46E5" strokeWidth="20" strokeDasharray="314" strokeDashoffset="45" />
            <circle cx="80" cy="70" r="50" fill="none" stroke="#06B6D4" strokeWidth="20" strokeDasharray="314" strokeDashoffset="260" />
            <circle cx="80" cy="70" r="50" fill="none" stroke="#10B981" strokeWidth="20" strokeDasharray="314" strokeDashoffset="300" />
            
            <text x="80" y="74" fontSize="11" fontWeight="black" fill="#0F172A" textAnchor="middle">₹17.67L</text>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria3}>
          <rect width="440" height="220" rx="16" fill="#F0FDF4" />
          
          <g transform="translate(30, 35)">
            <rect width="160" height="140" rx="12" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1" />
            <text x="15" y="22" fontSize="9" fontWeight="bold" fill="#065F46">{svgText.form26as}</text>
            
            <g transform="translate(15, 42)" fontSize="7.5" fill="#334155">
              <text x="0" y="15">{svgText.tdsEmployer}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold" fill="#059669">₹1,18,400</text>
              <line x1="0" y1="21" x2="130" y2="21" stroke="#F1F5F9" />

              <text x="0" y="35">{svgText.tdsBank}</text>
              <text x="130" y="35" textAnchor="end" fontWeight="bold" fill="#059669">₹8,500</text>
              <line x1="0" y1="41" x2="130" y2="41" stroke="#F1F5F9" />

              <text x="0" y="55">{svgText.tdsRent}</text>
              <text x="130" y="55" textAnchor="end" fontWeight="bold" fill="#059669">₹24,000</text>
            </g>
          </g>

          <g transform="translate(250, 35)">
            <rect width="160" height="140" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.2" />
            <text x="15" y="22" fontSize="9" fontWeight="bold" fill="#1E1B4B">{svgText.aisTitle}</text>
            
            <g transform="translate(15, 42)" fontSize="7.2" fill="#334155">
              <text x="0" y="15" fill="#4F46E5" fontWeight="bold">{svgText.salaryMatch}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold" fill="#4F46E5">₹1,18,400</text>
              <line x1="0" y1="21" x2="130" y2="21" stroke="#EEF2FF" />

              <text x="0" y="35" fill="#4F46E5" fontWeight="bold">{svgText.fdMatch}</text>
              <text x="130" y="35" textAnchor="end" fontWeight="bold" fill="#4F46E5">₹8,500</text>
              <line x1="0" y1="41" x2="130" y2="41" stroke="#EEF2FF" />

              <text x="0" y="55" fill="#4F46E5" fontWeight="bold">{svgText.rentMatch}</text>
              <text x="130" y="55" textAnchor="end" fontWeight="bold" fill="#4F46E5">₹24,000</text>
            </g>
          </g>

          <circle cx="220" cy="100" r="14" fill="#10B981" />
          <path d="M 215 100 L 219 104 L 226 96" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria4}>
          <rect width="440" height="220" rx="16" fill="#F5F3FF" />
          
          <g transform="translate(70, 25)">
            <rect width="300" height="170" rx="14" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1" />
            <path d="M 0 14 Q 0 0 14 0 L 286 0 Q 300 0 300 14 L 300 38 L 0 38 Z" fill="#4F46E5" />
            <text x="15" y="23" fontSize="9" fontWeight="bold" fill="#FFFFFF">{svgText.itrVTitle}</text>
            
            <g transform="translate(18, 55)" fontSize="7.5" fill="#334155">
              <text x="0" y="15">{svgText.ayLabel}</text>
              <text x="264" y="15" fontWeight="black" textAnchor="end">2026 - 2027</text>
              <line x1="0" y1="21" x2="264" y2="21" stroke="#F1F5F9" />

              <text x="0" y="35">{svgText.eFilingDate}</text>
              <text x="264" y="35" fontWeight="bold" textAnchor="end">23-Jun-2026 11:24 AM</text>
              <line x1="0" y1="41" x2="264" y2="41" stroke="#F1F5F9" />

              <text x="0" y="55">{svgText.ackNo}</text>
              <text x="264" y="55" fontWeight="mono" fill="#4F46E5" textAnchor="end">294018269018442</text>
              <line x1="0" y1="61" x2="264" y2="61" stroke="#F1F5F9" />

              <rect y="75" width="264" height="26" rx="4" fill="#ECFDF5" />
              <text x="132" y="91" fontSize="7" fontWeight="bold" fill="#047857" textAnchor="middle">{svgText.verifiedOtp}</text>
            </g>
          </g>
        </svg>
      )
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="w-full max-w-[480px] mx-auto overflow-hidden rounded-2xl flex items-center justify-center">
      <motion.div
        key={activeSlide}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full h-auto"
      >
        {slides[activeSlide].svg}
      </motion.div>
    </div>
  );
}

const ITR = () => {
  const { t, language } = useLanguage();
  const data = t.serviceDetail?.itr || translations.en.serviceDetail.itr;
  const common = t.common || translations.en.common;
  const backText = common.backToServices || 'Back to Services';
  const faqs = getLocalizedFAQs('itr', language);
  const faqTitle = getLocalizedFAQTitle('itr', language);

  return (
    <>
      <SEO
        title="ITR Filing Services in India | Income Tax Return | Byalance"
        description="File your Income Tax Return accurately and on time with Byalance. Expert ITR filing for salaried individuals, freelancers, businesses, and companies across India. Starting ₹999."
        keywords="ITR filing India, income tax return filing, ITR services Bengaluru, file ITR online, ITR for salaried, ITR for freelancers, Form 26AS, income tax notice response, Section 80C deductions, old vs new tax regime"
        canonical="https://byalance.in/services/itr-services"
        ogType="article"
        noindex={true}
        robots="noindex, follow"
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: "/" },
          { name: data.title || "ITR Filing Services", url: "/services/itr-services" }
        ]}
      />
      <div className="min-h-screen bg-gray-50 pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-12 md:py-16">
          <ServiceBackgroundDoodle service="itr" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 md:mb-8">
              <Link
                to="/#itr-services"
                className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-700 bg-blue-50/70 hover:bg-blue-100/70 rounded-xl transition-all shadow-sm hover:shadow"
                aria-label={backText}
                title={backText}
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-600 rounded-xl text-white">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600 uppercase tracking-wide">{t.nav?.services || 'Services'}</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{data.title}</h1>
                  </div>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mt-4">{data.desc}</p>
              </div>
              <div className="block md:block"><ItrIllustration lang={language as Language} /></div>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{common.whatsIncluded}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {data.features.map((f: string) => (
                  <div key={f} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{data.whyTitle}</h2>
              {data.whyDesc.split('\n\n').map((para: string, i: number) => (
                <p key={i} className="text-gray-600 mb-4 last:mb-0">{para}</p>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-8 shadow-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{data.whoTitle}</h2>
              <ul className="space-y-3">
                {data.whoItems.map((w: string) => (
                  <li key={w} className="flex items-center gap-3 text-gray-700">
                    <ArrowRight className="w-4 h-4 text-blue-600 flex-shrink-0" />{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border-2 border-blue-600 p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{common.getStartedToday}</h3>
              <p className="text-gray-600 text-sm mb-4">{data.ctaDesc}</p>
              <a href="https://wa.me/917406296116" target="_blank" rel="noopener noreferrer"
                className="block w-full text-center bg-green-500 text-white px-4 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors mb-3">
                {common.chatWhatsapp}
              </a>
              <a href="/#contact"
                className="block w-full text-center border border-blue-600 text-blue-600 px-4 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                {common.sendEnquiry}
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-md">
              <h3 className="text-lg font-bold text-gray-900 mb-3">{common.relatedServices}</h3>
              <ul className="space-y-2">
                {[
                  { label: t.serviceDetail?.accounting?.title || "Accounting & Bookkeeping", to: "/services/accounting-bookkeeping" },
                  { label: t.serviceDetail?.gst?.title || "GST Services", to: "/services/gst-services" },
                  { label: t.serviceDetail?.tds?.title || "TDS Return Filing", to: "/services/tds-services" },
                  { label: t.serviceDetail?.payroll?.title || "Payroll & Statutory Compliance", to: "/services/payroll-processing" },
                ].map(({ label, to }) => (
                  <li key={to}>
                    <a href={to} className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />{label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <FAQSchema faqs={faqs} title={faqTitle} />
        </div>
      </div>
    </>
  );
};

export default ITR;
