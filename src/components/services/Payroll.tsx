import SEO from '../SEO';
import React from 'react';
import { Users, Check, ArrowRight, Award, CirclePercent, ArrowLeft } from "lucide-react";
import { useLanguage, translations, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';

const payrollSvgI18n: Record<Language, {
  payslipTitle: string;
  grossEarnings: string;
  empPf: string;
  ptSlab: string;
  tdsSec192: string;
  netSalary: string;
  epfTitle: string;
  empShare: string;
  erShare: string;
  epsPension: string;
  included: string;
  totalEcr: string;
  esiTitle: string;
  empContrib: string;
  erContrib: string;
  esiStatus: string;
  processed: string;
  ptTitle: string;
  slab1: string;
  nilExempt: string;
  slab2: string;
  perMonth150: string;
  slab3: string;
  perMonth200: string;
  statesMatched: string;
  fullyOk: string;
  dispatchTitle: string;
  batchLabel: string;
  completedBatch: string;
  volumeLabel: string;
  secCodeLabel: string;
  dispatchFooter: string;
  aria1: string;
  aria2: string;
  aria3: string;
  aria4: string;
}> = {
  en: {
    payslipTitle: "Salary Payslip Summary",
    grossEarnings: "Gross Earnings (Basic + HRA)",
    empPf: "Employee PF Contribution (12%)",
    ptSlab: "Professional Tax (PT Slab)",
    tdsSec192: "Statutory TDS (Sec 192)",
    netSalary: "Net Disbursed Take-home Salary",
    epfTitle: "EPF (Provident Fund)",
    empShare: "Employee share",
    erShare: "Employer share",
    epsPension: "Pension funds (EPS)",
    included: "Included",
    totalEcr: "Total ECR Filed",
    esiTitle: "ESI (Health Scheme)",
    empContrib: "Employee Share",
    erContrib: "Employer Share",
    esiStatus: "ESI Challan Status",
    processed: "PROCESSED ✓",
    ptTitle: "PT State Slabs (Monthly Earnings)",
    slab1: "Earnings ≤ ₹15,000",
    nilExempt: "Nil (exempt)",
    slab2: "Earnings ₹15,001 - ₹25,000",
    perMonth150: "₹150 / month",
    slab3: "Earnings > ₹25,000",
    perMonth200: "₹200 / month ✓",
    statesMatched: "Maharashtra / Karnataka Slabs matched",
    fullyOk: "Fully OK",
    dispatchTitle: "Direct Remittance Ledger (HDFC Corporate)",
    batchLabel: "Remittance Batch",
    completedBatch: "COMPLETED (24 Cleared)",
    volumeLabel: "Processed Volume",
    secCodeLabel: "Verification Code",
    dispatchFooter: "✓ Form 16, EPF matched & Bank salary wire completed.",
    aria1: "Salary Breakdown slip",
    aria2: "EPF Contributions breakdown",
    aria3: "Professional Tax state scales",
    aria4: "Bank Salary remittance status"
  },
  hi: {
    payslipTitle: "वेतन पर्ची सारांश",
    grossEarnings: "सकल आय (Basic + HRA)",
    empPf: "कर्मचारी PF योगदान (12%)",
    ptSlab: "व्यावसायिक कर (PT स्लैब)",
    tdsSec192: "वैधानिक TDS (धारा 192)",
    netSalary: "शुद्ध वितरित वेतन",
    epfTitle: "EPF (भविष्य निधि)",
    empShare: "कर्मचारी हिस्सा",
    erShare: "नियोक्ता हिस्सा",
    epsPension: "पेंशन फंड (EPS)",
    included: "शामिल",
    totalEcr: "कुल ECR दाखिल",
    esiTitle: "ESI (स्वास्थ्य योजना)",
    empContrib: "कर्मचारी हिस्सा",
    erContrib: "नियोक्ता हिस्सा",
    esiStatus: "ESI चालान स्थिति",
    processed: "पूर्ण ✓",
    ptTitle: "राज्य PT स्लैब (मासिक आय)",
    slab1: "आय ≤ ₹15,000",
    nilExempt: "शून्य (छूट)",
    slab2: "आय ₹15,001 - ₹25,000",
    perMonth150: "₹150 / माह",
    slab3: "आय > ₹25,000",
    perMonth200: "₹200 / माह ✓",
    statesMatched: "महाराष्ट्र / कर्नाटक स्लैब मिलान",
    fullyOk: "पूरी तरह सही",
    dispatchTitle: "प्रत्यक्ष वेतन भुगतान खाता (HDFC कॉर्पोरेट)",
    batchLabel: "भुगतान बैच",
    completedBatch: "पूर्ण (24 स्वीकृत)",
    volumeLabel: "कुल संसाधित राशि",
    secCodeLabel: "सत्यापन कोड",
    dispatchFooter: "✓ फॉर्म 16, EPF मिलान और बैंक वेतन हस्तांतरण पूर्ण।",
    aria1: "वेतन विवरण पर्ची",
    aria2: "EPF योगदान विवरण",
    aria3: "व्यावसायिक कर राज्य स्लैब",
    aria4: "बैंक वेतन भुगतान स्थिति"
  },
  kn: {
    payslipTitle: "ವೇತನ ಪತ್ರದ ಸಾರಾಂಶ",
    grossEarnings: "ಒಟ್ಟು ಗಳಿಕೆ (Basic + HRA)",
    empPf: "ಉದ್ಯೋಗಿ PF ಕೊಡುಗೆ (12%)",
    ptSlab: "ವೃತ್ತಿಪರ ತೆರಿಗೆ (PT ಸ್ಲ್ಯಾಬ್)",
    tdsSec192: "ಶಾಸನಬದ್ಧ TDS (ಸೆಕ್ಷನ್ 192)",
    netSalary: "ನಿವ್ವಳ ವಿತರಿಸಿದ ವೇತನ",
    epfTitle: "EPF (ಭವಿಷ್ಯ ನಿಧಿ)",
    empShare: "ಉದ್ಯೋಗಿ ಪಾಲು",
    erShare: "ಉದ್ಯೋಗದಾತ ಪಾಲು",
    epsPension: "ಪಿಂಚಣಿ ನಿಧಿ (EPS)",
    included: "ಒಳಗೊಂಡಿದೆ",
    totalEcr: "ಒಟ್ಟು ECR ಸಲ್ಲಿಕೆ",
    esiTitle: "ESI (ಆರೋಗ್ಯ ಯೋಜನೆ)",
    empContrib: "ಉದ್ಯೋಗಿ ಪಾಲು",
    erContrib: "ಉದ್ಯೋಗದಾತ ಪಾಲು",
    esiStatus: "ESI ಚಲನ್ ಸ್ಥಿತಿ",
    processed: "ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣ ✓",
    ptTitle: "ರಾಜ್ಯ PT ಸ್ಲ್ಯಾಬ್‌ಗಳು (ಮಾಸಿಕ ಗಳಿಕೆ)",
    slab1: "ಗಳಿಕೆ ≤ ₹15,000",
    nilExempt: "ಶೂನ್ಯ (ವಿನಾಯಿತಿ)",
    slab2: "ಗಳಿಕೆ ₹15,001 - ₹25,000",
    perMonth150: "₹150 / ತಿಂಗಳು",
    slab3: "ಗಳಿಕೆ > ₹25,000",
    perMonth200: "₹200 / ತಿಂಗಳು ✓",
    statesMatched: "ಮಹಾರಾಷ್ಟ್ರ / ಕರ್ನಾಟಕ ಸ್ಲ್ಯಾಬ್ ಹೊಂದಾಣಿಕೆ",
    fullyOk: "ಸಂಪೂರ್ಣ ಸರಿ",
    dispatchTitle: "ನೇರ ರವಾನೆ ಲೆಡ್ಜರ್ (HDFC ಕಾರ್ಪೊರೇಟ್)",
    batchLabel: "ಪಾವತಿ ಬ್ಯಾಚ್",
    completedBatch: "ಪೂರ್ಣಗೊಂಡಿದೆ (24 ಕ್ಲಿಯರ್ ಆಗಿದೆ)",
    volumeLabel: "ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಿದ ಮೊತ್ತ",
    secCodeLabel: "ದೃಢೀಕರಣ ಕೋಡ್",
    dispatchFooter: "✓ ಫಾರ್ಮ್ 16, EPF ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾವತಿ ಪೂರ್ಣ.",
    aria1: "ವೇತನ ವಿವರ ಪತ್ರ",
    aria2: "EPF ಕೊಡುಗೆಗಳ ವಿವರ",
    aria3: "ವೃತ್ತಿಪರ ತೆರಿಗೆ ರಾಜ್ಯ ಶ್ರೇಣಿಗಳು",
    aria4: "ಬ್ಯಾಂಕ್ ವೇತನ ರವಾನೆ ಸ್ಥಿತಿ"
  },
  te: {
    payslipTitle: "జీతం పేస్లిప్ సారాంశం",
    grossEarnings: "మొత్తం ఆదాయం (Basic + HRA)",
    empPf: "ఉద్యోగి PF వాటా (12%)",
    ptSlab: "వృత్తి పన్ను (PT శ్లాబ్)",
    tdsSec192: "చట్టబద్ధమైన TDS (సెక్షన్ 192)",
    netSalary: "నికరంగా చెల్లించిన జీతం",
    epfTitle: "EPF (ప్రావిడెంట్ ఫండ్)",
    empShare: "ఉద్యోగి వాటా",
    erShare: "సంస్థ వాటా",
    epsPension: "పెన్షన్ ఫండ్ (EPS)",
    included: "కలిపి ఉంది",
    totalEcr: "మొత్తం ECR దాఖలు",
    esiTitle: "ESI (ఆరోగ్య పథకం)",
    empContrib: "ఉద్యోగి వాటా",
    erContrib: "సంస్థ వాటా",
    esiStatus: "ESI చలాన్ స్థితి",
    processed: "పూర్తయింది ✓",
    ptTitle: "రాష్ట్ర PT శ్లాబ్‌లు (నెలవారీ ఆదాయం)",
    slab1: "ఆదాయం ≤ ₹15,000",
    nilExempt: "సున్నా (మినహాయింపు)",
    slab2: "ఆదాయం ₹15,001 - ₹25,000",
    perMonth150: "₹150 / నెల",
    slab3: "ఆదాయం > ₹25,000",
    perMonth200: "₹200 / నెల ✓",
    statesMatched: "మహారాష్ట్ర / కర్ణాటక శ్లాబ్ సరిపోలింది",
    fullyOk: "పూర్తిగా సరే",
    dispatchTitle: "నేరుగా చెల్లింపు లెడ్జర్ (HDFC కార్పొరేట్)",
    batchLabel: "చెల్లింపు బ్యాచ్",
    completedBatch: "పూర్తయింది (24 క్లియర్ అయ్యాయి)",
    volumeLabel: "ప్రాసెస్ చేసిన మొత్తం",
    secCodeLabel: "ధృవీకరణ కోడ్",
    dispatchFooter: "✓ ఫారమ్ 16, EPF సరిపోలిక & బ్యాంక్ బదిలీ పూర్తయింది.",
    aria1: "జీతం వివరాల స్లిప్",
    aria2: "EPF సహకార వివరాలు",
    aria3: "వృత్తి పన్ను రాష్ట్ర శ్రేణులు",
    aria4: "బ్యాంక్ జీతం చెల్లింపు స్థితి"
  },
  mr: {
    payslipTitle: "पगार पावती सारांश",
    grossEarnings: "एकूण उत्पन्न (Basic + HRA)",
    empPf: "कर्मचारी PF योगदान (12%)",
    ptSlab: "व्यवसाय कर (PT स्लॅब)",
    tdsSec192: "वैधानिक TDS (कलम 192)",
    netSalary: "निव्वळ हाती येणारा पगार",
    epfTitle: "EPF (भविष्य निर्वाह निधी)",
    empShare: "कर्मचारी हिस्सा",
    erShare: "नियोक्ता हिस्सा",
    epsPension: "पेन्शन निधी (EPS)",
    included: "समाविष्ट",
    totalEcr: "एकूण ECR दाखल",
    esiTitle: "ESI (आरोग्य योजना)",
    empContrib: "कर्मचारी हिस्सा",
    erContrib: "नियोक्ता हिस्सा",
    esiStatus: "ESI चलन स्थिती",
    processed: "प्रक्रिया पूर्ण ✓",
    ptTitle: "राज्य PT स्लॅब (मासिक उत्पन्न)",
    slab1: "उत्पन्न ≤ ₹15,000",
    nilExempt: "शून्य (सूट)",
    slab2: "उत्पन्न ₹15,001 - ₹25,000",
    perMonth150: "₹150 / महिना",
    slab3: "उत्पन्न > ₹25,000",
    perMonth200: "₹200 / महिना ✓",
    statesMatched: "महाराष्ट्र / कर्नाटक स्लॅब जुळलेले",
    fullyOk: "पूर्णपणे योग्य",
    dispatchTitle: "थेट वितरण खातेवही (HDFC कॉर्पोरेट)",
    batchLabel: "वितरण बॅच",
    completedBatch: "पूर्ण (24 पगार मंजूर)",
    volumeLabel: "प्रक्रिया केलेली रक्कम",
    secCodeLabel: "पडताळणी कोड",
    dispatchFooter: "✓ फॉर्म 16, EPF जुळवणी व बँक पगार हस्तांतरण पूर्ण.",
    aria1: "पगार तपशील पावती",
    aria2: "EPF योगदान तपशील",
    aria3: "व्यवसाय कर राज्य स्तर",
    aria4: "बँक पगार वितरण स्थिती"
  },
  ta: {
    payslipTitle: "சம்பள சீட்டு சுருக்கம்",
    grossEarnings: "மொத்த வருமானம் (Basic + HRA)",
    empPf: "ஊழியர் PF பங்களிப்பு (12%)",
    ptSlab: "தொழில் வரி (PT அடுக்கு)",
    tdsSec192: "சட்டரீதியான TDS (பிரிவு 192)",
    netSalary: "நிகர கைக்கு வரும் சம்பளம்",
    epfTitle: "EPF (வருங்கால வைப்பு நிதி)",
    empShare: "ஊழியர் பங்கு",
    erShare: "நிறுவன பங்கு",
    epsPension: "ஓய்வூதிய நிதி (EPS)",
    included: "சேர்க்கப்பட்டது",
    totalEcr: "மொத்த ECR தாக்கல்",
    esiTitle: "ESI (மருத்துவ திட்டம்)",
    empContrib: "ஊழியர் பங்கு",
    erContrib: "நிறுவன பங்கு",
    esiStatus: "ESI சலான் நிலை",
    processed: "செயலாக்கப்பட்டது ✓",
    ptTitle: "மாநில PT அடுக்குகள் (மாதாந்திர வருமானம்)",
    slab1: "வருமானம் ≤ ₹15,000",
    nilExempt: "இல்லை (விலக்கு)",
    slab2: "வருமானம் ₹15,001 - ₹25,000",
    perMonth150: "₹150 / மாதம்",
    slab3: "வருமானம் > ₹25,000",
    perMonth200: "₹200 / மாதம் ✓",
    statesMatched: "மகாராஷ்டிரா / கர்நாடகா அடுக்குகள் பொருந்தின",
    fullyOk: "முழுவதும் சரி",
    dispatchTitle: "நேரடி பரிமாற்றப் பேரேடு (HDFC கார்ப்பரேட்)",
    batchLabel: "பரிமாற்ற தொகுதி",
    completedBatch: "முடிந்தது (24 தீர்க்கப்பட்டது)",
    volumeLabel: "செயலாக்கப்பட்ட தொகை",
    secCodeLabel: "சரிபார்ப்பு குறியீடு",
    dispatchFooter: "✓ படிவம் 16, EPF சரிபார்ப்பு & வங்கி பரிமாற்றம் முடிந்தது.",
    aria1: "சம்பள விவரச் சீட்டு",
    aria2: "EPF பங்களிப்பு விவரம்",
    aria3: "தொழில் வரி மாநில அளவுகள்",
    aria4: "வங்கி சம்பள பரிமாற்ற நிலை"
  }
};

function PayrollIllustration({ lang }: { lang: Language }) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const svgText = payrollSvgI18n[lang] || payrollSvgI18n.en;

  const slides = [
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria1}>
          <rect width="440" height="220" rx="16" fill="#ECFDF5" />
          
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#047857" />
            <text x="15" y="19" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{svgText.payslipTitle}</text>
            
            <g transform="translate(15, 45)" fontSize="7.2" fill="#334155">
              <rect width="380" height="18" rx="4" fill="#E6F4EA" />
              <text x="8" y="12" fontWeight="bold" fill="#065F46">{svgText.grossEarnings}</text>
              <text x="372" y="12" fontWeight="extrabold" fill="#047857" textAnchor="end">₹1,12,000</text>

              <text x="8" y="32" fill="#475569">{svgText.empPf}</text>
              <text x="372" y="32" fontWeight="bold" fill="#EF4444" textAnchor="end">- ₹1,800</text>
              <line x1="8" y1="38" x2="372" y2="38" stroke="#F1F5F9" />

              <text x="8" y="48" fill="#475569">{svgText.ptSlab}</text>
              <text x="372" y="48" fontWeight="bold" fill="#EF4444" textAnchor="end">- ₹200</text>
              <line x1="8" y1="54" x2="372" y2="54" stroke="#F1F5F9" />

              <text x="8" y="64" fill="#475569">{svgText.tdsSec192}</text>
              <text x="372" y="64" fontWeight="bold" fill="#EF4444" textAnchor="end">- ₹3,500</text>
              
              <rect y="75" width="380" height="22" rx="4" fill="#ECFDF5" />
              <text x="8" y="89" fontSize="8.5" fontWeight="extrabold" fill="#047857">{svgText.netSalary}</text>
              <text x="372" y="89" fontSize="9.5" fontWeight="black" fill="#047857" textAnchor="end">₹1,06,500 ✓</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria2}>
          <rect width="440" height="220" rx="16" fill="#F8FAFC" />
          
          <g transform="translate(40, 30)">
            <rect width="160" height="150" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect width="160" height="30" rx="12" fill="#0F172A" />
            <text x="15" y="19" fontSize="8.5" fontWeight="bold" fill="#FFFFFF">{svgText.epfTitle}</text>
            
            <g transform="translate(15, 45)" fontSize="7.5" fill="#475569">
              <text x="0" y="15">{svgText.empShare}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold">₹24,800</text>
              <line x1="0" y1="22" x2="130" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.erShare}</text>
              <text x="130" y="38" textAnchor="end" fontWeight="bold">₹24,800</text>
              <line x1="0" y1="45" x2="130" y2="45" stroke="#F1F5F9" />

              <text x="0" y="61">{svgText.epsPension}</text>
              <text x="130" y="61" textAnchor="end" fontWeight="bold" fill="#059669">{svgText.included}</text>
              
              <rect y="74" width="130" height="22" rx="4" fill="#EFF6FF" />
              <text x="6" y="88" fontSize="7.2" fontWeight="bold" fill="#1E40AF">{svgText.totalEcr}</text>
              <text x="124" y="88" fontSize="8" fontWeight="black" fill="#1E40AF" textAnchor="end">₹49,600</text>
            </g>
          </g>

          <g transform="translate(240, 30)">
            <rect width="160" height="150" rx="12" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1" />
            <rect width="160" height="30" rx="12" fill="#059669" />
            <text x="15" y="19" fontSize="8.5" fontWeight="bold" fill="#FFFFFF">{svgText.esiTitle}</text>
            
            <g transform="translate(15, 45)" fontSize="7.5" fill="#475569">
              <text x="0" y="15">{svgText.empContrib}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold">₹1,450</text>
              <line x1="0" y1="22" x2="130" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.erContrib}</text>
              <text x="130" y="38" textAnchor="end" fontWeight="bold">₹6,280</text>
              <line x1="0" y1="45" x2="130" y2="45" stroke="#F1F5F9" />

              <rect y="60" width="130" height="36" rx="4" fill="#ECFDF5" />
              <text x="10" y="75" fontSize="7" fontWeight="bold" fill="#065F46">{svgText.esiStatus}</text>
              <text x="10" y="86" fontSize="7.5" fontWeight="black" fill="#047857">{svgText.processed}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria3}>
          <rect width="440" height="220" rx="16" fill="#F0FDF4" />
          
          <g transform="translate(60, 35)">
            <rect width="320" height="142" rx="12" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1" />
            <text x="20" y="25" fontSize="9.5" fontWeight="bold" fill="#111827">{svgText.ptTitle}</text>
            
            <g transform="translate(20, 42)" fontSize="8" fill="#374151">
              <text x="0" y="15">{svgText.slab1}</text>
              <text x="280" y="15" textAnchor="end" fontWeight="bold">{svgText.nilExempt}</text>
              <line x1="0" y1="21" x2="280" y2="21" stroke="#F1F5F9" />

              <text x="0" y="35">{svgText.slab2}</text>
              <text x="280" y="35" textAnchor="end" fontWeight="bold">{svgText.perMonth150}</text>
              <line x1="0" y1="41" x2="280" y2="41" stroke="#F1F5F9" />

              <text x="0" y="55">{svgText.slab3}</text>
              <text x="280" y="55" textAnchor="end" fontWeight="bold" fill="#059669">{svgText.perMonth200}</text>
              <line x1="0" y1="61" x2="280" y2="61" stroke="#F1F5F9" />

              <text x="0" y="75" fontSize="7.2" fontWeight="bold" fill="#047857">{svgText.statesMatched}</text>
              <text x="280" y="75" fontSize="7.5" textAnchor="end" fontWeight="bold" fill="#047857">{svgText.fullyOk}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria4}>
          <rect width="440" height="220" rx="16" fill="#F0FDF4" />
          
          <g transform="translate(50, 30)">
            <rect width="340" height="160" rx="14" fill="#FFFFFF" stroke="#34D399" strokeWidth="1.2" />
            <rect width="340" height="32" rx="14" fill="#059669" />
            <text x="20" y="20" fontSize="10" fontWeight="bold" fill="#FFFFFF">{svgText.dispatchTitle}</text>
            
            <g transform="translate(20, 52)" fontSize="8" fill="#334155">
              <text x="0" y="15">{svgText.batchLabel}</text>
              <text x="300" y="15" fontWeight="bold" textAnchor="end" fill="#059669">{svgText.completedBatch}</text>
              <line x1="0" y1="22" x2="300" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.volumeLabel}</text>
              <text x="300" y="38" fontWeight="bold" textAnchor="end">₹18,44,200</text>
              <line x1="0" y1="45" x2="300" y2="45" stroke="#F1F5F9" />

              <text x="0" y="61">{svgText.secCodeLabel}</text>
              <text x="300" y="61" fontWeight="mono" textAnchor="end">HDFCPAY230626K72</text>
              <line x1="0" y1="68" x2="300" y2="68" stroke="#F1F5F9" />

              <rect y="78" width="300" height="22" rx="4" fill="#ECFDF5" />
              <text x="150" y="92" fontSize="7.2" fontWeight="bold" fill="#047857" textAnchor="middle">{svgText.dispatchFooter}</text>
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

const Payroll = () => {
  const { t, language } = useLanguage();
  const data = t.serviceDetail?.payroll || translations.en.serviceDetail.payroll;
  const common = t.common || translations.en.common;
  const backText = common.backToServices || 'Back to Services';
  const faqs = getLocalizedFAQs('payroll', language);
  const faqTitle = getLocalizedFAQTitle('payroll', language);

  return (
    <>
      <SEO
        title="Payroll Processing Services India | PF, ESI, PT | Byalance"
        description="Outsource your payroll to Byalance for accurate salary processing, PF/ESI/PT return filing, Form 16 generation, and full statutory compliance for growing businesses across India."
        keywords="payroll processing India, payroll services Bengaluru, PF ESI filing, professional tax Karnataka, salary processing outsourcing, payroll compliance MSME, EPF return filing, ESI return filing, Form 16 generation, payroll for startups India"
        canonical="https://byalance.in/services/payroll-processing"
        ogType="article"
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: "/" },
          { name: data.title || "Payroll Processing", url: "/services/payroll-processing" }
        ]}
      />
      <div className="min-h-screen bg-gray-50 pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-12 md:py-16">
          <ServiceBackgroundDoodle service="payroll" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 md:mb-8">
              <Link
                to="/#payroll-processing"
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
                    <Users className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600 uppercase tracking-wide">{t.nav?.services || 'Services'}</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{data.title}</h1>
                  </div>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mt-4">{data.desc}</p>
              </div>
              <div className="block md:block"><PayrollIllustration lang={language as Language} /></div>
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
                  { label: t.serviceDetail?.itr?.title || "Income Tax Return (ITR) Filing", to: "/services/itr-services" },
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

export default Payroll;
