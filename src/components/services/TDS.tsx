import SEO from '../SEO';
import React from 'react';
import { Receipt, Check, ArrowRight, ShieldAlert, CheckCircle, ArrowLeft } from "lucide-react";
import { useLanguage, translations, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';

const tdsSvgI18n: Record<Language, {
  form24Q: string;
  salariedDed: string;
  form26Q: string;
  vendorDed: string;
  invPay: string;
  cut2Pct: string;
  netVendor: string;
  panTitle: string;
  deducteePan: string;
  validBadge: string;
  secMatch: string;
  matchOk: string;
  penalFlag: string;
  noInvalid: string;
  passBadge: string;
  panFooter: string;
  challanTitle: string;
  sectionDues: string;
  paidAmt: string;
  cinLabel: string;
  nsdlFooter: string;
  tracesTitle: string;
  qPdf: string;
  q1Verified: string;
  activeBadge: string;
  form16aGen: string;
  certsExported: string;
  tracesFooter: string;
  aria1: string;
  aria2: string;
  aria3: string;
  aria4: string;
}> = {
  en: {
    form24Q: "Form 24Q",
    salariedDed: "Salaried Deductions",
    form26Q: "Form 26Q",
    vendorDed: "Non-Salaried Vendor",
    invPay: "Invoice payment",
    cut2Pct: "Cut @ 2%",
    netVendor: "Net vendor pay",
    panTitle: "PAN Validation & Deductee Status",
    deducteePan: "Deductee PAN",
    validBadge: "VALID ✓",
    secMatch: "Bilateral Section match",
    matchOk: "MATCH OK",
    penalFlag: "Penal Flag check (Sec 206AA)",
    noInvalid: "No Invalid profiles",
    passBadge: "PASS ✓",
    panFooter: "✓ Validated successfully. 0 accounts marked for penal rate.",
    challanTitle: "Challan ITNS-281 Confirmation",
    sectionDues: "Filing Section dues",
    paidAmt: "Paid Amount",
    cinLabel: "Challan Identification (CIN)",
    nsdlFooter: "✓ Tax credit deposited to Central NSDL network.",
    tracesTitle: "TRACES Portal Link",
    qPdf: "Quarterly PDF Downloads",
    q1Verified: "Q1 Returns Verified",
    activeBadge: "Active ✓",
    form16aGen: "Form 16A PDF Generation",
    certsExported: "24 Certificates Exported",
    tracesFooter: "✓ All TRACES certificates digitally signed & ready.",
    aria1: "PAN rate engine matching",
    aria2: "PAN Validation ledger",
    aria3: "TDS Challan Receipt",
    aria4: "TRACES Certificate Extraction"
  },
  hi: {
    form24Q: "फॉर्म 24Q",
    salariedDed: "वेतन कटौती",
    form26Q: "फॉर्म 26Q",
    vendorDed: "गैर-वेतन विक्रेता",
    invPay: "चालान भुगतान",
    cut2Pct: "कटौती @ 2%",
    netVendor: "शुद्ध विक्रेता भुगतान",
    panTitle: "PAN सत्यापन और कटौतीकर्ता स्थिति",
    deducteePan: "कटौतीकर्ता PAN",
    validBadge: "मान्य ✓",
    secMatch: "द्विपक्षीय धारा मिलान",
    matchOk: "मिलान सही",
    penalFlag: "दंड जांच (धारा 206AA)",
    noInvalid: "कोई अमान्य प्रोफ़ाइल नहीं",
    passBadge: "पास ✓",
    panFooter: "✓ सफलतापूर्वक सत्यापित। 0 खातों पर दंड दर।",
    challanTitle: "चालान ITNS-281 पुष्टिकरण",
    sectionDues: "दाखिल धारा देयता",
    paidAmt: "भुगतान की गई राशि",
    cinLabel: "चालान पहचान संख्या (CIN)",
    nsdlFooter: "✓ कर क्रेडिट केंद्रीय NSDL नेटवर्क में जमा।",
    tracesTitle: "TRACES पोर्टल लिंक",
    qPdf: "तिमाही PDF डाउनलोड",
    q1Verified: "Q1 रिटर्न सत्यापित",
    activeBadge: "सक्रिय ✓",
    form16aGen: "फॉर्म 16A PDF जनरेशन",
    certsExported: "24 प्रमाणपत्र निर्यात किए गए",
    tracesFooter: "✓ सभी TRACES प्रमाणपत्र डिजिटल रूप से हस्ताक्षरित।",
    aria1: "PAN दर मिलान इंजन",
    aria2: "PAN सत्यापन खाता",
    aria3: "TDS चालान रसीद",
    aria4: "TRACES प्रमाणपत्र निष्कर्षण"
  },
  kn: {
    form24Q: "ಫಾರ್ಮ್ 24Q",
    salariedDed: "ವೇತನ ಕಡಿತಗಳು",
    form26Q: "ಫಾರ್ಮ್ 26Q",
    vendorDed: "ವೇತನೇತರ ಪೂರೈಕೆದಾರ",
    invPay: "ಇನ್‌ವಾಯ್ಸ್ ಪಾವತಿ",
    cut2Pct: "ಕಡಿತ @ 2%",
    netVendor: "ನಿವ್ವಳ ಪೂರೈಕೆದಾರ ಪಾವತಿ",
    panTitle: "PAN ದೃಢೀಕರಣ ಮತ್ತು ಕಡಿತದಾರರ ಸ್ಥಿತಿ",
    deducteePan: "ಕಡಿತದಾರರ PAN",
    validBadge: "ಮಾನ್ಯ ✓",
    secMatch: "ದ್ವಿಪಕ್ಷೀಯ ಸೆಕ್ಷನ್ ಹೊಂದಾಣಿಕೆ",
    matchOk: "ಸರಿ ಇದೆ",
    penalFlag: "ದಂಡ ಪರಿಶೀಲನೆ (ಸೆಕ್ಷನ್ 206AA)",
    noInvalid: "ಅಮಾನ್ಯ ಪ್ರೊಫೈಲ್‌ಗಳಿಲ್ಲ",
    passBadge: "ಪಾಸ್ ✓",
    panFooter: "✓ ಯಶಸ್ವಿಯಾಗಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. 0 ಖಾತೆಗಳು ದಂಡ ದರಕ್ಕೆ ಗುರುತಿಸಲ್ಪಟ್ಟಿವೆ.",
    challanTitle: "ಚಲನ್ ITNS-281 ದೃಢೀಕರಣ",
    sectionDues: "ಫೈಲಿಂಗ್ ಸೆಕ್ಷನ್ ಬಾಕಿ",
    paidAmt: "ಪಾವತಿಸಿದ ಮೊತ್ತ",
    cinLabel: "ಚಲನ್ ಗುರುತು (CIN)",
    nsdlFooter: "✓ ತೆರಿಗೆ ಕ್ರೆಡಿಟ್ NSDL ನೆಟ್‌ವರ್ಕ್‌ಗೆ ಜಮೆಯಾಗಿದೆ.",
    tracesTitle: "TRACES ಪೋರ್ಟಲ್ ಲಿಂಕ್",
    qPdf: "ತ್ರೈಮಾಸಿಕ PDF ಡೌನ್‌ಲೋಡ್",
    q1Verified: "Q1 ರಿಟರ್ನ್‌ಗಳು ದೃಢೀಕೃತ",
    activeBadge: "ಸಕ್ರಿಯ ✓",
    form16aGen: "ಫಾರ್ಮ್ 16A PDF ರಚನೆ",
    certsExported: "24 ಪ್ರಮಾಣಪತ್ರಗಳು ರಫ್ತಾಗಿವೆ",
    tracesFooter: "✓ ಎಲ್ಲಾ TRACES ಪ್ರಮಾಣಪತ್ರಗಳು ಡಿಜಿಟಲ್ ಸಹಿ ಹೊಂದಿವೆ.",
    aria1: "PAN ದರ ಎಂಜಿನ್ ಹೊಂದಾಣಿಕೆ",
    aria2: "PAN ದೃಢೀಕರಣ ಲೆಡ್ಜರ್",
    aria3: "TDS ಚಲನ್ ರಸೀದಿ",
    aria4: "TRACES ಪ್ರಮಾಣಪತ್ರ ಡೌನ್‌ಲೋಡ್"
  },
  te: {
    form24Q: "ఫారమ్ 24Q",
    salariedDed: "జీతం కోతలు",
    form26Q: "ఫారమ్ 26Q",
    vendorDed: "జీతేతర వెండర్",
    invPay: "ఇన్వాయిస్ చెల్లింపు",
    cut2Pct: "కోత @ 2%",
    netVendor: "నికర వెండర్ చెల్లింపు",
    panTitle: "PAN ధృవీకరణ & డిడక్టీ స్థితి",
    deducteePan: "డిడక్టీ PAN",
    validBadge: "చెల్లుబాటు ✓",
    secMatch: "ద్వైపాక్షిక సెక్షన్ సరిపోలిక",
    matchOk: "సరిపోయింది",
    penalFlag: "పెనాల్టీ తనిఖీ (సెక్షన్ 206AA)",
    noInvalid: "చెల్లని ప్రొఫైల్‌లు లేవు",
    passBadge: "పాస్ ✓",
    panFooter: "✓ విజయవంతంగా ధృవీకరించబడింది. 0 ఖాతాలు పెనాల్టీ రేటుకు గుర్తించబడ్డాయి.",
    challanTitle: "చలాన్ ITNS-281 నిర్ధారణ",
    sectionDues: "ఫైలింగ్ సెక్షన్ బకాయిలు",
    paidAmt: "చెల్లించిన మొత్తం",
    cinLabel: "చలాన్ గుర్తింపు (CIN)",
    nsdlFooter: "✓ పన్ను క్రೆడిట్ NSDL నెట్‌వర్క్‌కు జమ అయింది.",
    tracesTitle: "TRACES పోర్టల్ లింక్",
    qPdf: "త్రైమాసిక PDF డౌన్‌లోడ్‌లు",
    q1Verified: "Q1 రిటర్న్‌లు ధృవీకరించబడ్డాయి",
    activeBadge: "యాక్టివ్ ✓",
    form16aGen: "ఫారమ్ 16A PDF తయారీ",
    certsExported: "24 సర్టిఫికేట్లు ఎగుమతి చేయబడ్డాయి",
    tracesFooter: "✓ అన్ని TRACES సర్టిఫికేట్లు డిజిటల్ సంతకంతో సిద్ధంగా ఉన్నాయి.",
    aria1: "PAN రేటు ఇంజిన్ సరిపోలిక",
    aria2: "PAN ధృవీకరణ లెడ్జర్",
    aria3: "TDS చలాన్ రసీదు",
    aria4: "TRACES సర్టిఫికేట్ సేకరణ"
  },
  mr: {
    form24Q: "फॉर्म 24Q",
    salariedDed: "पगार कपात",
    form26Q: "फॉर्म 26Q",
    vendorDed: "बिगर-पगारदार पुरवठादार",
    invPay: "बिल पेमेंट",
    cut2Pct: "कपात @ 2%",
    netVendor: "निव्वळ पुरवठादार पेमेंट",
    panTitle: "PAN पडताळणी व कपातधारक स्थिती",
    deducteePan: "कपातधारक PAN",
    validBadge: "वैध ✓",
    secMatch: "द्विपक्षीय कलम जुळवणी",
    matchOk: "जुळले",
    penalFlag: "दंड तपासणी (कलम 206AA)",
    noInvalid: "अवैध प्रोफाइल नाहीत",
    passBadge: "पास ✓",
    panFooter: "✓ यशस्वीरित्या प्रमाणित. 0 दंड दर खाती.",
    challanTitle: "चलन ITNS-281 पुष्टीकरण",
    sectionDues: "फायलिंग कलम देयके",
    paidAmt: "भरलेली रक्कम",
    cinLabel: "चलन ओळख क्रमांक (CIN)",
    nsdlFooter: "✓ कर जमा केंद्रीय NSDL नेटवर्कवर नोंदवली.",
    tracesTitle: "TRACES पोर्टल लिंक",
    qPdf: "तिमाही PDF डाउनलोड",
    q1Verified: "Q1 रिटर्न्स प्रमाणित",
    activeBadge: "सक्रिय ✓",
    form16aGen: "फॉर्म 16A PDF निर्मिती",
    certsExported: "24 प्रमाणपत्रे निर्यात केली",
    tracesFooter: "✓ सर्व TRACES प्रमाणपत्रे डिजिटल स्वाक्षरीसह तयार.",
    aria1: "PAN दर इंजिन जुळवणी",
    aria2: "PAN पडताळणी खातेवही",
    aria3: "TDS चलन पावती",
    aria4: "TRACES प्रमाणपत्र डाउनलोड"
  },
  ta: {
    form24Q: "படிவம் 24Q",
    salariedDed: "சம்பளப் பிடித்தம்",
    form26Q: "படிவம் 26Q",
    vendorDed: "சம்பளமற்ற விற்பனையாளர்",
    invPay: "இன்வாய்ஸ் தொகை",
    cut2Pct: "பிடித்தம் @ 2%",
    netVendor: "நிகர விற்பனையாளர் தொகை",
    panTitle: "PAN சரிபார்ப்பு மற்றும் பெறுநர் நிலை",
    deducteePan: "பெறுநர் PAN",
    validBadge: "செல்லும் ✓",
    secMatch: "இருதரப்பு பிரிவு பொருத்தம்",
    matchOk: "பொருந்தியது",
    penalFlag: "அபராத சோதனை (பிரிவு 206AA)",
    noInvalid: "தவறான சுயவிவரங்கள் இல்லை",
    passBadge: "தேர்ச்சி ✓",
    panFooter: "✓ வெற்றிகரமாக சரிபார்க்கப்பட்டது. 0 அபராத கணக்குகள்.",
    challanTitle: "சலான் ITNS-281 உறுதிப்படுத்தல்",
    sectionDues: "தாக்கல் பிரிவு நிலுவை",
    paidAmt: "செலுத்திய தொகை",
    cinLabel: "சலான் எண் (CIN)",
    nsdlFooter: "✓ வரி வரவு மத்திய NSDL வலையமைப்பில் செலுத்தப்பட்டது.",
    tracesTitle: "TRACES இணையதள இணைப்பு",
    qPdf: "காலாண்டு PDF பதிவிறக்கம்",
    q1Verified: "Q1 ரிட்டர்ன்கள் சரிபார்க்கப்பட்டன",
    activeBadge: "செயலில் ✓",
    form16aGen: "படிவம் 16A PDF உருவாக்கம்",
    certsExported: "24 சான்றிதழ்கள் ஏற்றுமதி செய்யப்பட்டன",
    tracesFooter: "✓ அனைத்து TRACES சான்றிதழ்களும் டிஜிட்டல் கையொப்பத்துடன் தயார்.",
    aria1: "PAN விகிதப் பொருத்தம்",
    aria2: "PAN சரிபார்ப்புப் பேரேடு",
    aria3: "TDS சலான் ரசீது",
    aria4: "TRACES சான்றிதழ் பதிவிறக்கம்"
  }
};

function TdsIllustration({ lang }: { lang: Language }) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const svgText = tdsSvgI18n[lang] || tdsSvgI18n.en;

  const slides = [
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria1}>
          <rect width="440" height="220" rx="16" fill="#FFF1F2" />
          
          <g transform="translate(15, 20)">
            <rect width="410" height="180" rx="12" fill="#FFFFFF" stroke="#FFE4E6" strokeWidth="1" />
            
            <g transform="translate(25, 20)">
              <rect width="165" height="54" rx="8" fill="#FFFBFB" stroke="#FFE4E6" strokeWidth="1" />
              <text x="15" y="24" fontSize="10" fontWeight="bold" fill="#B91C1C">{svgText.form24Q}</text>
              <text x="15" y="38" fontSize="7.5" fill="#4B5563">{svgText.salariedDed}</text>
              <rect x="115" y="16" width="40" height="15" rx="4" fill="#FEE2E2" />
              <text x="135" y="26" fontSize="7.5" fontWeight="bold" fill="#991B1B" textAnchor="middle">Sec 192</text>
            </g>

            <g transform="translate(220, 20)">
              <rect width="165" height="54" rx="8" fill="#FFFBFB" stroke="#FFE4E6" strokeWidth="1" />
              <text x="15" y="24" fontSize="10" fontWeight="bold" fill="#0F172A">{svgText.form26Q}</text>
              <text x="15" y="38" fontSize="7.5" fill="#4B5563">{svgText.vendorDed}</text>
              <rect x="112" y="16" width="44" height="15" rx="4" fill="#F3F4F6" />
              <text x="134" y="26" fontSize="7.5" fontWeight="bold" fill="#374151" textAnchor="middle">Sec 194C</text>
            </g>

            <g transform="translate(15, 95)">
              <rect width="380" height="60" rx="10" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1" />
              
              <circle cx="30" cy="30" r="14" fill="#2563EB" />
              <text x="30" y="34.5" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">₹</text>
              <text x="55" y="28" fontSize="8" fontWeight="bold" fill="#1E293B">{svgText.invPay}</text>
              <text x="55" y="40" fontSize="7.5" fill="#4B5563">₹1,00,000</text>

              <line x1="145" y1="30" x2="235" y2="30" stroke="#E11D48" strokeWidth="2" strokeDasharray="3 3" />
              <text x="190" y="24" fontSize="8" fontWeight="bold" fill="#E11D48" textAnchor="middle">{svgText.cut2Pct}</text>

              <circle cx="350" cy="30" r="14" fill="#10B981" />
              <text x="350" y="34.5" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">₹</text>
              <text x="325" y="28" fontSize="8" fontWeight="bold" fill="#1E293B" textAnchor="end">{svgText.netVendor}</text>
              <text x="325" y="40" fontSize="7.5" fill="#4B5563" textAnchor="end">₹98,000</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria2}>
          <rect width="440" height="220" rx="16" fill="#F8FAFC" />
          
          <g transform="translate(45, 30)">
            <rect width="350" height="155" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <rect width="350" height="32" rx="12" fill="#0F172A" />
            <text x="15" y="20" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{svgText.panTitle}</text>
            
            <g transform="translate(15, 48)" fontSize="8" fill="#334155">
              <text x="0" y="15">{svgText.deducteePan}</text>
              <text x="190" y="15" fontWeight="mono" fill="#0F172A">*****1828K</text>
              <text x="320" y="15" fontWeight="bold" fill="#10B981" textAnchor="end">{svgText.validBadge}</text>
              <line x1="0" y1="21" x2="320" y2="21" stroke="#F1F5F9" />

              <text x="0" y="35">{svgText.secMatch}</text>
              <text x="190" y="35" fill="#0F172A">Section 194J (10%)</text>
              <text x="320" y="35" fontWeight="bold" fill="#10B981" textAnchor="end">{svgText.matchOk}</text>
              <line x1="0" y1="41" x2="320" y2="41" stroke="#F1F5F9" />

              <text x="0" y="55">{svgText.penalFlag}</text>
              <text x="190" y="55" fill="#64748B">{svgText.noInvalid}</text>
              <text x="320" y="55" fontWeight="bold" fill="#10B981" textAnchor="end">{svgText.passBadge}</text>
              
              <rect y="72" width="320" height="24" rx="4" fill="#ECFDF5" />
              <text x="160" y="87" fontSize="7.2" fontWeight="bold" fill="#047857" textAnchor="middle">{svgText.panFooter}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria3}>
          <rect width="440" height="220" rx="16" fill="#FFF1F2" />
          
          <g transform="translate(60, 25)">
            <rect width="320" height="170" rx="14" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="1" />
            <path d="M 0 14 Q 0 0 14 0 L 306 0 Q 320 0 320 14 L 320 38 L 0 38 Z" fill="#E11D48" />
            <text x="20" y="24" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{svgText.challanTitle}</text>
            
            <g transform="translate(20, 55)" fontSize="8" fill="#334155">
              <text x="0" y="15">{svgText.sectionDues}</text>
              <text x="280" y="15" fontWeight="bold" textAnchor="end">Section 194C / 194J</text>
              <line x1="0" y1="22" x2="280" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.paidAmt}</text>
              <text x="280" y="38" fontWeight="black" fill="#111827" textAnchor="end">₹18,440</text>
              <line x1="0" y1="45" x2="280" y2="45" stroke="#F1F5F9" />

              <text x="0" y="61">{svgText.cinLabel}</text>
              <text x="280" y="61" fontWeight="mono" fill="#B91C1C" textAnchor="end">0281482200626084K</text>
              <line x1="0" y1="68" x2="280" y2="68" stroke="#F1F5F9" />

              <rect y="76" width="280" height="24" rx="4" fill="#ECFDF5" />
              <text x="140" y="91" fontSize="7.2" fontWeight="bold" fill="#047857" textAnchor="middle">{svgText.nsdlFooter}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria4}>
          <rect width="440" height="220" rx="16" fill="#FFF5F5" />
          
          <g transform="translate(80, 25)">
            <rect width="280" height="170" rx="12" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1" />
            <text x="20" y="24" fontSize="9.5" fontWeight="bold" fill="#111827">{svgText.tracesTitle}</text>
            
            <g transform="translate(20, 42)" fontSize="7.5">
              <rect width="240" height="34" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              <text x="10" y="16" fontWeight="bold" fill="#1E293B">{svgText.qPdf}</text>
              <text x="10" y="26" fontSize="6.8" fill="#64748B">{svgText.q1Verified}</text>
              <text x="230" y="22" textAnchor="end" fontWeight="black" fill="#10B981">{svgText.activeBadge}</text>

              <rect y="44" width="240" height="34" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
              <text x="10" y="60" fontWeight="bold" fill="#1E293B">{svgText.form16aGen}</text>
              <text x="10" y="70" fontSize="6.8" fill="#64748B">{svgText.certsExported}</text>
              <text x="230" y="66" textAnchor="end" fontWeight="black" fill="#10B981">{svgText.activeBadge}</text>

              <rect y="84" width="240" height="24" rx="4" fill="#FFF1F2" />
              <text x="120" y="99" fontSize="6.8" fontWeight="bold" fill="#E11D48" textAnchor="middle">{svgText.tracesFooter}</text>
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

const TDS = () => {
  const { t, language } = useLanguage();
  const data = t.serviceDetail?.tds || translations.en.serviceDetail.tds;
  const common = t.common || translations.en.common;
  const backText = common.backToServices || 'Back to Services';
  const faqs = getLocalizedFAQs('tds', language);
  const faqTitle = getLocalizedFAQTitle('tds', language);

  return (
    <>
      <SEO
        title="TDS Filing & Compliance Services India | Form 24Q | Byalance"
        description="Expert TDS compliance services for Indian businesses, including TAN registration, Form 24Q/26Q filing, Form 16/16A generation, and default resolution. Never miss a TDS deadline with Byalance."
        keywords="TDS services India, TDS filing Bengaluru, Form 24Q 26Q filing, TAN registration, Form 16 Form 16A, TDS default resolution, TRACES TDS, TDS on rent, TDS on contractor payment, TDS compliance India"
        canonical="https://byalance.in/services/tds-services"
        ogType="article"
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: "/" },
          { name: data.title || "TDS Return Filing", url: "/services/tds-services" }
        ]}
      />
      <div className="min-h-screen bg-gray-50 pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-12 md:py-16">
          <ServiceBackgroundDoodle service="tds" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 md:mb-8">
              <Link
                to="/#tds-services"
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
                    <Receipt className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600 uppercase tracking-wide">{t.nav?.services || 'Services'}</p>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{data.title}</h1>
                  </div>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mt-4">{data.desc}</p>
              </div>
              <div className="block md:block"><TdsIllustration lang={language as Language} /></div>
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
                  { label: t.serviceDetail?.itr?.title || "Income Tax Return (ITR) Filing", to: "/services/itr-services" },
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

export default TDS;
