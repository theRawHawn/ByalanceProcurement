import SEO from '../SEO';
import React from 'react';
import { FileText, Check, ArrowRight, ShieldCheck, RefreshCw, ArrowLeft } from "lucide-react";
import { useLanguage, translations, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';

const gstSvgI18n: Record<Language, {
  salesRegistry: string;
  gstr1Draft: string;
  b2bInvoices: string;
  recordsSynced: string;
  exportTaxes: string;
  recordSelected: string;
  purchasesLedger: string;
  rawMaterial: string;
  officeAssets: string;
  serverHosting: string;
  autoDrafted: string;
  matchedFiled: string;
  itcComplete: string;
  outputTax: string;
  itcUtilized: string;
  rcm: string;
  netPayable: string;
  eFilingTitle: string;
  filingStatus: string;
  successStatus: string;
  arnLabel: string;
  dateLabel: string;
  filedSuccess: string;
  aria1: string;
  aria2: string;
  aria3: string;
  aria4: string;
}> = {
  en: {
    salesRegistry: "Sales Invoice Registry",
    gstr1Draft: "GSTR-1 Return Draft",
    b2bInvoices: "B2B Core Invoices",
    recordsSynced: "3 Records Synced",
    exportTaxes: "Export Taxes (0-rated)",
    recordSelected: "1 Record Selected",
    purchasesLedger: "Purchases Ledger",
    rawMaterial: "Raw Material A",
    officeAssets: "Office Assets",
    serverHosting: "Server Hosting",
    autoDrafted: "Auto-Drafted (GSTR-2B)",
    matchedFiled: "Matched (Supplier Filed)",
    itcComplete: "✓ 100% ITC Reconciliation Complete",
    outputTax: "Forward tax dues (Output Tax)",
    itcUtilized: "Input credit utilized (ITC)",
    rcm: "Reverse Charge Claim (RCM)",
    netPayable: "Net GST Payable",
    eFilingTitle: "GST e-Filing Success Transcript",
    filingStatus: "Filing Status",
    successStatus: "SUCCESS (ARN ACTIVE)",
    arnLabel: "Application Reference (ARN)",
    dateLabel: "Date of Submission",
    filedSuccess: "✓ Filed successfully. GSTR-3B matching completed.",
    aria1: "GSTR1 Sales Entry",
    aria2: "GSTR-2B ITC Matching",
    aria3: "GSTR3B tax offset computation",
    aria4: "ARN Receipt confirmation"
  },
  hi: {
    salesRegistry: "बिक्री चालान रजिस्टर",
    gstr1Draft: "GSTR-1 रिटर्न ड्राफ्ट",
    b2bInvoices: "B2B मुख्य चालान",
    recordsSynced: "3 रिकॉर्ड सिंक किए गए",
    exportTaxes: "निर्यात कर (0-दर)",
    recordSelected: "1 रिकॉर्ड चयनित",
    purchasesLedger: "खरीद बही-खाता",
    rawMaterial: "कच्चा माल A",
    officeAssets: "कार्यालय संपत्ति",
    serverHosting: "सर्वर होस्टिंग",
    autoDrafted: "ऑटो-ड्राफ्टेड (GSTR-2B)",
    matchedFiled: "मिलान (आपूर्तिकर्ता द्वारा दाखिल)",
    itcComplete: "✓ 100% ITC मिलान पूर्ण",
    outputTax: "आउटपुट टैक्स देयता",
    itcUtilized: "उपयोग किया गया इनपुट क्रेडिट (ITC)",
    rcm: "रिवर्स चार्ज क्लेम (RCM)",
    netPayable: "शुद्ध देय जीएसटी",
    eFilingTitle: "जीएसटी ई-फाइलिंग सफलता रसीद",
    filingStatus: "फाइलिंग स्थिति",
    successStatus: "सफल (ARN सक्रिय)",
    arnLabel: "आवेदन संदर्भ (ARN)",
    dateLabel: "जमा करने की तिथि",
    filedSuccess: "✓ सफलतापूर्वक दाखिल। GSTR-3B मिलान पूर्ण।",
    aria1: "GSTR1 बिक्री प्रविष्टि",
    aria2: "GSTR-2B ITC मिलान",
    aria3: "GSTR3B कर समायोजन गणना",
    aria4: "ARN रसीद पुष्टिकरण"
  },
  kn: {
    salesRegistry: "ಮಾರಾಟ ಇನ್‌ವಾಯ್ಸ್ ಪಟ್ಟಿ",
    gstr1Draft: "GSTR-1 ರಿಟರ್ನ್ ಡ್ರಾಫ್ಟ್",
    b2bInvoices: "B2B ಮುಖ್ಯ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು",
    recordsSynced: "3 ದಾಖಲೆಗಳು ಸಿಂಕ್ ಆಗಿವೆ",
    exportTaxes: "ರಫ್ತು ತೆರಿಗೆ (0-ದರ)",
    recordSelected: "1 ದಾಖಲೆ ಆಯ್ಕೆ",
    purchasesLedger: "ಖರೀದಿ ಖಾತೆ",
    rawMaterial: "ಕಚ್ಚಾ ವಸ್ತು A",
    officeAssets: "ಕಚೇರಿ ಆಸ್ತಿಗಳು",
    serverHosting: "ಸರ್ವರ್ ಹೋಸ್ಟಿಂಗ್",
    autoDrafted: "ಆಟೋ-ಡ್ರಾಫ್ಟ್ (GSTR-2B)",
    matchedFiled: "ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ (ಪೂರೈಕೆದಾರ ಸಲ್ಲಿಕೆ)",
    itcComplete: "✓ 100% ITC ಹೊಂದಾಣಿಕೆ ಪೂರ್ಣ",
    outputTax: "ಔಟ್‌ಪುಟ್ ತೆರಿಗೆ ಬಾಕಿ",
    itcUtilized: "ಬಳಸಿದ ಇನ್‌ಪುಟ್ ಕ್ರೆಡಿಟ್ (ITC)",
    rcm: "ರಿವರ್ಸ್ ಚಾರ್ಜ್ ಕ್ಲೈಮ್ (RCM)",
    netPayable: "ನಿವ್ವಳ ಪಾವತಿಸಬೇಕಾದ ಜಿಎಸ್‌ಟಿ",
    eFilingTitle: "ಜಿಎಸ್‌ಟಿ ಇ-ಫೈಲಿಂಗ್ ಯಶಸ್ವಿ ರಸೀದಿ",
    filingStatus: "ಫೈಲಿಂಗ್ ಸ್ಥಿತಿ",
    successStatus: "ಯಶಸ್ವಿ (ARN ಸಕ್ರಿಯ)",
    arnLabel: "ಅರ್ಜಿ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ (ARN)",
    dateLabel: "ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ",
    filedSuccess: "✓ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. GSTR-3B ಹೊಂದಾಣಿಕೆ ಪೂರ್ಣ.",
    aria1: "GSTR1 ಮಾರಾಟ ನಮೂದು",
    aria2: "GSTR-2B ITC ಹೊಂದಾಣಿಕೆ",
    aria3: "GSTR3B ತೆರಿಗೆ ಹೊಂದಾಣಿಕೆ ಲೆಕ್ಕಾಚಾರ",
    aria4: "ARN ರಸೀದಿ ದೃಢೀಕರಣ"
  },
  te: {
    salesRegistry: "విక్రయ ఇన్వాయిస్ రిజిస్టర్",
    gstr1Draft: "GSTR-1 రిటర్న్ డ్రాఫ్ట్",
    b2bInvoices: "B2B ప్రధాన ఇన్వాయిస్‌లు",
    recordsSynced: "3 రికార్డులు సింక్ అయ్యాయి",
    exportTaxes: "ఎగుమతి పన్నులు (0-రేట్)",
    recordSelected: "1 రికార్డు ఎంచుకోబడింది",
    purchasesLedger: "కొనుగోలు ఖాతా",
    rawMaterial: "ముడి సరుకు A",
    officeAssets: "ఆఫీసు ఆస్తులు",
    serverHosting: "సర్వర్ హోస్ಟಿంగ్",
    autoDrafted: "ఆటో-డ్రాఫ్టెడ్ (GSTR-2B)",
    matchedFiled: "సరిపోలింది (సరఫరాదారు దాఖలు)",
    itcComplete: "✓ 100% ITC సయోధ్య పూర్తయింది",
    outputTax: "అవుట్‌పుట్ పన్ను బకాయి",
    itcUtilized: "వినియోగించిన ఇన్‌పుట్ క్రెడిట్ (ITC)",
    rcm: "రివర్స్ ఛార్జ్ క్లెయిమ్ (RCM)",
    netPayable: "చెల్లించాల్సిన నికర జీఎస్టీ",
    eFilingTitle: "జీఎస్టీ ఇ-ఫైలింగ్ విజయ రసీదు",
    filingStatus: "ఫైలింగ్ స్థితి",
    successStatus: "విజయవంతం (ARN యాక్టివ్)",
    arnLabel: "దరఖాస్తు సంఖ్య (ARN)",
    dateLabel: "సమర్పణ తేదీ",
    filedSuccess: "✓ విజయవంతంగా దాఖలైంది. GSTR-3B సరిపోలిక పూర్తి.",
    aria1: "GSTR1 విక్రయ నమోదు",
    aria2: "GSTR-2B ITC సరిపోలిక",
    aria3: "GSTR3B పన్ను సర్దుబాటు లెక్కింపు",
    aria4: "ARN రసీదు నిర్ధారణ"
  },
  mr: {
    salesRegistry: "विक्री बीजक नोंदणी",
    gstr1Draft: "GSTR-1 रिटर्न मसुदा",
    b2bInvoices: "B2B मुख्य बिले",
    recordsSynced: "3 नोंदी सिंक केल्या",
    exportTaxes: "निर्यात कर (0-दर)",
    recordSelected: "1 नोंद निवडली",
    purchasesLedger: "खरेदी खातेवही",
    rawMaterial: "कच्चा माल A",
    officeAssets: "कार्यालय मालमत्ता",
    serverHosting: "सर्व्हर होस्टिंग",
    autoDrafted: "स्वयं-मसुदा (GSTR-2B)",
    matchedFiled: "जुळलेले (पुरवठादार दाखल)",
    itcComplete: "✓ 100% ITC जुळवणी पूर्ण",
    outputTax: "आउटपुट कर देयक",
    itcUtilized: "वापरलेले इनपुट क्रेडिट (ITC)",
    rcm: "रिव्हर्स चार्ज क्लेम (RCM)",
    netPayable: "निव्वळ देय जीएसटी",
    eFilingTitle: "जीएसटी ई-फायलिंग यश पावती",
    filingStatus: "फायलिंग स्थिती",
    successStatus: "यशस्वी (ARN सक्रिय)",
    arnLabel: "अर्ज संदर्भ क्रमांक (ARN)",
    dateLabel: "सादर करण्याची तारीख",
    filedSuccess: "✓ यशस्वीरित्या दाखल. GSTR-3B जुळवणी पूर्ण.",
    aria1: "GSTR1 विक्री नोंद",
    aria2: "GSTR-2B ITC जुळवणी",
    aria3: "GSTR3B कर समायोजन गणना",
    aria4: "ARN पावती पुष्टीकरण"
  },
  ta: {
    salesRegistry: "விற்பனை இன்வாய்ஸ் பதிவேடு",
    gstr1Draft: "GSTR-1 ரிட்டர்ன் வரைவு",
    b2bInvoices: "B2B முக்கிய இன்வாய்ஸ்கள்",
    recordsSynced: "3 பதிவுகள் இணைக்கப்பட்டன",
    exportTaxes: "ஏற்றுமதி வரி (0-விகிதம்)",
    recordSelected: "1 பதிவு தேர்வு",
    purchasesLedger: "கொள்முதல் கணக்கு",
    rawMaterial: "மூலப்பொருள் A",
    officeAssets: "அலுவலக சொத்துகள்",
    serverHosting: "சர்வர் ஹோஸ்டிங்",
    autoDrafted: "தானியங்கி வரைவு (GSTR-2B)",
    matchedFiled: "பொருந்தியது (சப்ளையர் தாக்கல்)",
    itcComplete: "✓ 100% ITC சரிபார்ப்பு முடிந்தது",
    outputTax: "வெளியீட்டு வரி நிலுவை",
    itcUtilized: "பயன்படுத்திய உள்ளீட்டு வரி (ITC)",
    rcm: "ரிவர்ஸ் சார்ஜ் கோரிக்கை (RCM)",
    netPayable: "செலுத்த வேண்டிய நிகர ஜிஎஸ்டி",
    eFilingTitle: "ஜிஎஸ்டி மின்-தாக்கல் வெற்றி ரசீது",
    filingStatus: "தாக்கல் நிலை",
    successStatus: "வெற்றி (ARN செயலில்)",
    arnLabel: "விண்ணப்ப எண் (ARN)",
    dateLabel: "சமர்ப்பித்த தேதி",
    filedSuccess: "✓ வெற்றிகரமாக தாக்கல் செய்யப்பட்டது. GSTR-3B சரிபார்க்கப்பட்டது.",
    aria1: "GSTR1 விற்பனை பதிவு",
    aria2: "GSTR-2B ITC பொருத்தம்",
    aria3: "GSTR3B வரி ஈடுசெய்தல் கணக்கீடு",
    aria4: "ARN ரசீது உறுதிப்படுத்தல்"
  }
};

function GstIllustration({ lang }: { lang: Language }) {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const svgText = gstSvgI18n[lang] || gstSvgI18n.en;

  const slides = [
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria1}>
          <rect width="440" height="220" rx="16" fill="#F0F9FF" />
          
          <g transform="translate(40, 30)">
            <rect width="160" height="150" rx="12" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1" />
            <rect width="160" height="32" rx="12" fill="#0284C7" />
            <text x="15" y="20" fontSize="9" fontWeight="bold" fill="#FFFFFF">{svgText.salesRegistry}</text>
            
            <g transform="translate(15, 45)" fontSize="8.5" fill="#334155">
              <text x="0" y="15" fontWeight="bold">INV-928 (GSTR-1)</text>
              <text x="130" y="15" textAnchor="end" fontWeight="extrabold" fill="#0284C7">₹1,45,000</text>
              <line x1="0" y1="22" x2="130" y2="22" stroke="#F1F5F9" strokeWidth="1" />

              <text x="0" y="38" fontWeight="bold">INV-929 (GSTR-1)</text>
              <text x="130" y="38" textAnchor="end" fontWeight="extrabold" fill="#0284C7">₹82,400</text>
              <line x1="0" y1="45" x2="130" y2="45" stroke="#F1F5F9" strokeWidth="1" />

              <text x="0" y="61" fontWeight="bold">INV-930 (GSTR-1)</text>
              <text x="130" y="61" textAnchor="end" fontWeight="extrabold" fill="#0284C7">₹2,10,000</text>
              <line x1="0" y1="68" x2="130" y2="68" stroke="#F1F5F9" strokeWidth="1" />
            </g>
          </g>

          <g transform="translate(240, 30)">
            <rect width="160" height="150" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <rect width="160" height="32" rx="12" fill="#0F172A" />
            <text x="15" y="20" fontSize="9" fontWeight="bold" fill="#FFFFFF">{svgText.gstr1Draft}</text>
            
            <g transform="translate(15, 52)" fontSize="8" fill="#1e293b">
              <rect width="130" height="36" rx="6" fill="#F0F9FF" stroke="#E2E8F0" strokeWidth="1" />
              <text x="8" y="16" fontSize="7" fontWeight="bold">{svgText.b2bInvoices}</text>
              <text x="8" y="26" fontSize="6.5" fill="#64748B">{svgText.recordsSynced}</text>
              <text x="122" y="22" textAnchor="end" fontWeight="black" fill="#0F172A">₹4.37L</text>

              <rect y="46" width="130" height="36" rx="6" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" strokeDasharray="2 2" />
              <text x="8" y="62" fontSize="7" fontWeight="bold" fill="#065F46">{svgText.exportTaxes}</text>
              <text x="8" y="72" fontSize="6.5" fill="#047857">{svgText.recordSelected}</text>
              <text x="122" y="68" textAnchor="end" fontWeight="black" fill="#047857">₹1.10L</text>
            </g>
          </g>

          <path d="M 206 100 L 234 100" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3 3" />
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria2}>
          <rect width="440" height="220" rx="16" fill="#F0FDF4" />
          
          <g transform="translate(30, 40)">
            <rect width="160" height="110" rx="12" fill="#FFFFFF" stroke="#BBF7D0" strokeWidth="1" />
            <text x="15" y="22" fontSize="9" fontWeight="bold" fill="#14532D">{svgText.purchasesLedger}</text>
            
            <g transform="translate(15, 38)" fontSize="7.5" fill="#1E293B">
              <text x="0" y="15">{svgText.rawMaterial}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold">₹18,000</text>
              <line x1="0" y1="21" x2="130" y2="21" stroke="#F1F5F9" />

              <text x="0" y="35">{svgText.officeAssets}</text>
              <text x="130" y="35" textAnchor="end" fontWeight="bold">₹6,200</text>
              <line x1="0" y1="41" x2="130" y2="41" stroke="#F1F5F9" />

              <text x="0" y="55">{svgText.serverHosting}</text>
              <text x="130" y="55" textAnchor="end" fontWeight="bold">₹2,400</text>
            </g>
          </g>

          <g transform="translate(250, 40)">
            <rect width="160" height="110" rx="12" fill="#FFFFFF" stroke="#34D399" strokeWidth="1.5" />
            <text x="15" y="22" fontSize="9" fontWeight="bold" fill="#064E3B">{svgText.autoDrafted}</text>
            
            <g transform="translate(15, 38)" fontSize="6.8" fill="#0F172A">
              <text x="0" y="15" fill="#047857" fontWeight="medium">{svgText.matchedFiled}</text>
              <text x="130" y="15" textAnchor="end" fontWeight="bold" fill="#10B981">₹18,000</text>
              <line x1="0" y1="21" x2="130" y2="21" stroke="#E8F5E9" />

              <text x="0" y="35" fill="#047857" fontWeight="medium">{svgText.matchedFiled}</text>
              <text x="130" y="35" textAnchor="end" fontWeight="bold" fill="#10B981">₹6,200</text>
              <line x1="0" y1="41" x2="130" y2="41" stroke="#E8F5E9" />

              <text x="0" y="55" fill="#047857" fontWeight="medium">{svgText.matchedFiled}</text>
              <text x="130" y="55" textAnchor="end" fontWeight="bold" fill="#10B981">₹2,400</text>
            </g>
          </g>

          <path d="M 195 95 L 245 95" stroke="#10B981" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="220" cy="95" r="12" fill="#10B981" />
          <path d="M 215 95 L 218 98 L 225 91" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          
          <text x="220" y="175" fontSize="9" fontWeight="black" fill="#15803D" textAnchor="middle">{svgText.itcComplete}</text>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria3}>
          <rect width="440" height="220" rx="16" fill="#F8FAFC" />
          
          <g transform="translate(80, 30)">
            <rect width="280" height="150" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            
            <g transform="translate(20, 20)" fontSize="8" fill="#111827">
              <text x="0" y="15" fontWeight="medium" fill="#4B5563">{svgText.outputTax}</text>
              <text x="240" y="15" textAnchor="end" fontWeight="bold">₹64,800</text>
              <line x1="0" y1="24" x2="240" y2="24" stroke="#F1F5F9" />

              <text x="0" y="42" fontWeight="medium" fill="#4B5563">{svgText.itcUtilized}</text>
              <text x="240" y="42" textAnchor="end" fontWeight="bold" fill="#10B981">- ₹26,600</text>
              <line x1="0" y1="51" x2="240" y2="51" stroke="#F1F5F9" />

              <text x="0" y="69" fontWeight="medium" fill="#4B5563">{svgText.rcm}</text>
              <text x="240" y="69" textAnchor="end" fontWeight="bold">₹0</text>
              
              <rect y="84" width="240" height="34" rx="6" fill="#EFF6FF" />
              <text x="15" y="104" fontSize="9" fontWeight="extrabold" fill="#1E40AF">{svgText.netPayable}</text>
              <text x="225" y="104" fontSize="11" fontWeight="black" fill="#1E40AF" textAnchor="end">₹38,200</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={svgText.aria4}>
          <rect width="440" height="220" rx="16" fill="#F0F9FF" />
          
          <g transform="translate(60, 25)">
            <rect width="320" height="170" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1" />
            <path d="M 0 14 Q 0 0 14 0 L 306 0 Q 320 0 320 14 L 320 38 L 0 38 Z" fill="#0284C7" />
            <text x="20" y="24" fontSize="9.5" fontWeight="bold" fill="#FFFFFF">{svgText.eFilingTitle}</text>
            
            <g transform="translate(20, 55)" fontSize="8" fill="#334155">
              <text x="0" y="15">{svgText.filingStatus}</text>
              <text x="280" y="15" fontWeight="bold" fill="#10B981" textAnchor="end">{svgText.successStatus}</text>
              <line x1="0" y1="22" x2="280" y2="22" stroke="#F1F5F9" />

              <text x="0" y="38">{svgText.arnLabel}</text>
              <text x="280" y="38" fontWeight="mono" fill="#0F172A" textAnchor="end">AA290626084920K</text>
              <line x1="0" y1="45" x2="280" y2="45" stroke="#F1F5F9" />

              <text x="0" y="61">{svgText.dateLabel}</text>
              <text x="280" y="61" fontWeight="bold" textAnchor="end">23-June-2026</text>
              <line x1="0" y1="68" x2="280" y2="68" stroke="#F1F5F9" />

              <rect y="76" width="280" height="24" rx="4" fill="#ECFDF5" />
              <text x="140" y="91" fontSize="7.2" fontWeight="bold" fill="#047857" textAnchor="middle">{svgText.filedSuccess}</text>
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

const GST = () => {
  const { t, language } = useLanguage();
  const data = t.serviceDetail?.gst || translations.en.serviceDetail.gst;
  const common = t.common || translations.en.common;
  const backText = common.backToServices || 'Back to Services';
  const faqs = getLocalizedFAQs('gst', language);
  const faqTitle = getLocalizedFAQTitle('gst', language);

  return (
    <>
      <SEO
        title="GST Services in India | GST Filing & Compliance | Byalance"
        description="Complete GST compliance for Indian businesses: registration, GSTR-1, GSTR-3B, GSTR-9 filing, ITC reconciliation, e-invoicing, and notice resolution. Expert GST services in Bengaluru and across India."
        keywords="GST services India, GST filing Bengaluru, GSTR-1 GSTR-3B filing, GST registration India, input tax credit reconciliation, e-invoicing setup, GST annual return GSTR-9, GST notice response, GST compliance Karnataka, Remote GST consultant India"
        canonical="https://byalance.in/services/gst-services"
        ogType="article"
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: "/" },
          { name: data.title || "GST Services", url: "/services/gst-services" }
        ]}
      />
      <div className="min-h-screen bg-gray-50 pt-20">
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-12 md:py-16">
          <ServiceBackgroundDoodle service="gst" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-6 md:mb-8">
              <Link
                to="/#gst-services"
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
              <div className="block md:block"><GstIllustration lang={language as Language} /></div>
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
                  { label: t.serviceDetail?.tds?.title || "TDS Return Filing", to: "/services/tds-services" },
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

export default GST;
