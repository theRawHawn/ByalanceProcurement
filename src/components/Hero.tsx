import React, { useState, useEffect } from 'react';
import { useLanguage, Language } from '../context/LanguageContext';

const heroDoodleTooltips: Record<Language, {
  calculations: string;
  gst: string;
  ledgers: string;
  taxWealth: string;
  tds: string;
  payroll: string;
  airFreight: string;
  importBox: string;
  hardwareBom: string;
  seaCargo: string;
  customsCleared: string;
}> = {
  en: {
    calculations: "Calculations",
    gst: "GST Compliance",
    ledgers: "Ledgers & Books",
    taxWealth: "Tax & Wealth",
    tds: "TDS Compliance",
    payroll: "Payroll Processing",
    airFreight: "Global Air Freight",
    importBox: "Doorstep Import Delivery",
    hardwareBom: "Hardware & BOM Sourcing",
    seaCargo: "Global Ocean Freight",
    customsCleared: "Customs Cleared"
  },
  hi: {
    calculations: "गणनाएं",
    gst: "GST अनुपालन",
    ledgers: "बहीखाते और लेजर",
    taxWealth: "कर और संपत्ति",
    tds: "TDS अनुपालन",
    payroll: "पेरोल प्रसंस्करण",
    airFreight: "वैश्विक एयर फ्रेट",
    importBox: "डोरस्टेप आयात डिलीवरी",
    hardwareBom: "हार्डवेयर और BOM सोर्सिंग",
    seaCargo: "वैश्विक समुद्री माल ढुलाई",
    customsCleared: "कस्टम्स क्लियर्ड"
  },
  kn: {
    calculations: "ಲೆಕ್ಕಾಚಾರಗಳು",
    gst: "GST ಅನುಸರಣೆ",
    ledgers: "ಲೆಡ್ಜರ್ ಮತ್ತು ಪುಸ್ತಕಗಳು",
    taxWealth: "ತೆರಿಗೆ ಮತ್ತು ಸಂಪತ್ತು",
    tds: "TDS ಅನುಸರಣೆ",
    payroll: "ಪೇರೋಲ್ ಪ್ರಕ್ರಿಯೆ",
    airFreight: "ಜಾಗತಿಕ ಏರ್ ಫ್ರೈಟ್",
    importBox: "ಮನೆಬಾಗಿಲಿಗೆ ಆಮದು ವಿತರಣೆ",
    hardwareBom: "ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು BOM ಸೋರ್ಸಿಂಗ್",
    seaCargo: "ಜಾಗತಿಕ ಸಮುದ್ರ ಸಾಗಣೆ",
    customsCleared: "ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರ್"
  },
  te: {
    calculations: "లెక్కలు",
    gst: "GST పాటింపు",
    ledgers: "లెడ్జర్లు & ఖాతాలు",
    taxWealth: "పన్ను & సంపద",
    tds: "TDS పాటింపు",
    payroll: "పేరోల్ ప్రాసెసింగ్",
    airFreight: "గ్లోబల్ ఎయిర్ ఫ్రైట్",
    importBox: "డోర్‌స్టెప్ దిగుమతి డెలివరీ",
    hardwareBom: "హార్డ్‌వేర్ & BOM సోర్సింగ్",
    seaCargo: "గ్లోబల్ సముద్ర రవాణా",
    customsCleared: "కస్టమ్స్ క్లియర్డ్"
  },
  mr: {
    calculations: "मोजमाप आणि गणना",
    gst: "GST अनुपालन",
    ledgers: "खतावणी आणि हिशोब",
    taxWealth: "कर आणि संपत्ती",
    tds: "TDS अनुपालन",
    payroll: "पेरोल प्रक्रिया",
    airFreight: "जागतिक एअर फ्रेट",
    importBox: "दारोदारी आयात डिलिव्हरी",
    hardwareBom: "हार्डवेअर आणि BOM सोर्सिंग",
    seaCargo: "जागतिक सागरी वाहतूक",
    customsCleared: "कस्टम्स क्लिअर्ड"
  },
  ta: {
    calculations: "கணக்கீடுகள்",
    gst: "GST இணக்கம்",
    ledgers: "பேரேடுகள் மற்றும் கணக்குகள்",
    taxWealth: "வரி மற்றும் செல்வம்",
    tds: "TDS இணக்கம்",
    payroll: "சம்பளப் பட்டியல்",
    airFreight: "உலகளாவிய விமான சரக்கு",
    importBox: "வீட்டு வாசலில் இறக்குமதி விநியோகம்",
    hardwareBom: "வன்பொருள் மற்றும் BOM சோர்சிங்",
    seaCargo: "உலகளாவிய கடல் சரக்கு",
    customsCleared: "சுங்க அனுமதி பெற்றது"
  }
};

const cyclingTexts = [
  { text: "Your Compliance Partner", lang: "English" },
  { text: "ನಿಮ್ಮ ಅನುಸರಣಾ ಪಾಲುದಾರರು", lang: "Kannada" },
  { text: "आपके अनुपालन भागीदार", lang: "Hindi" },
  { text: "మీ సమ్మతి భాగస్వామి", lang: "Telugu" },
  { text: "तुमचे अनुपालन भागीदार", lang: "Marathi" },
  { text: "உங்கள் இணக்க கூட்டாளி", lang: "Tamil" },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language, t } = useLanguage();
  const tips = heroDoodleTooltips[language] || heroDoodleTooltips.en;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % cyclingTexts.length);
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const currentItem = cyclingTexts[currentIndex];

  return (
    <section className="bg-white pt-24 md:pt-32 md:pb-12 relative overflow-hidden">
      {/* Hand-Drawn Accounting & Procurement Graphics Backdrop */}
      <div className="absolute inset-x-0 top-20 bottom-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Left Side Floaters (Accounting + Procurement) */}
        {/* 1. Calculator + Coins Stack (Accounting) */}
        <div className="absolute left-[3%] sm:left-[5%] top-[8%] sm:top-[10%] block animate-float-1 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.calculations}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-16 md:h-16 text-slate-700 fill-none">
            <path d="M25,20 C25,18 28,15 30,15 L70,15 C72,15 75,18 75,20 L75,80 C75,82 72,85 70,85 L30,85 C28,85 25,82 25,80 Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M32,25 L68,25 C70,25 70,25 70,27 L70,38 C70,40 70,40 68,40 L32,40 C30,40 30,40 30,38 L30,27 C30,25 30,25 32,25" stroke="currentColor" strokeWidth="2" />
            <circle cx="38" cy="48" r="3" fill="currentColor" />
            <circle cx="50" cy="48" r="3" fill="currentColor" />
            <circle cx="62" cy="48" r="3" fill="currentColor" />
            <circle cx="38" cy="60" r="3" fill="currentColor" />
            <circle cx="50" cy="60" r="3" fill="currentColor" />
            <circle cx="62" cy="60" r="3" fill="currentColor" />
            <rect x="34" y="70" width="18" height="6" rx="1" stroke="currentColor" strokeWidth="2" />
            <circle cx="62" cy="73" r="3" fill="currentColor" />
            <ellipse cx="78" cy="85" rx="12" ry="5" stroke="currentColor" strokeWidth="2" fill="white" />
            <ellipse cx="78" cy="80" rx="12" ry="5" stroke="currentColor" strokeWidth="2" fill="white" />
          </svg>
        </div>

        {/* 2. Spiral ledger book with a pencil (Accounting) */}
        <div className="absolute left-[15%] sm:left-[19%] top-[5%] hidden md:block animate-float-3 opacity-15 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.ledgers}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <path d="M22,25 C20,25 20,28 22,28 M22,35 C20,35 20,38 22,38 M22,45 C20,45 20,48 22,48 M22,55 C20,55 20,58 22,58 M22,65 C20,65 20,68 22,68 M22,75 C20,75 20,78 22,78" stroke="currentColor" strokeWidth="2.5" />
            <rect x="25" y="20" width="45" height="63" rx="3" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <path d="M78,25 L83,30 L65,75 L58,75 L58,68 Z" stroke="currentColor" strokeWidth="2" fill="white" />
            <line x1="33" y1="35" x2="60" y2="35" stroke="currentColor" strokeWidth="1.5" />
            <line x1="33" y1="48" x2="60" y2="48" stroke="currentColor" strokeWidth="1.5" />
            <line x1="33" y1="61" x2="60" y2="61" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        {/* 3. Hand-drawn Air Freight Plane & Route (Procurement) */}
        <div className="absolute left-[3%] sm:left-[4.5%] top-[44%] block animate-float-2 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.airFreight}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <path d="M10,88 Q18,80 23,76" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
            <path d="M82,18 L58,36 L28,22 L23,27 L45,45 L34,56 L20,52 L16,56 L28,65 L26,74 L35,72 L44,84 L48,80 L44,66 L55,55 L73,77 L78,72 L64,42 Z" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="white" />
          </svg>
        </div>

        {/* 4. Hand-drawn GST list Clipboard (Accounting / Tax) */}
        <div className="absolute left-[3%] sm:left-[8%] bottom-[10%] sm:bottom-[15%] block animate-float-2 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.gst}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-16 md:h-16 text-slate-700 fill-none">
            <rect x="26" y="18" width="48" height="68" rx="5" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <rect x="39" y="12" width="22" height="10" rx="2" stroke="currentColor" strokeWidth="2" fill="white" />
            <text x="50" y="41" fontFamily="sans-serif" fontWeight="900" fontSize="13" fill="currentColor" textAnchor="middle">GST</text>
            <line x1="34" y1="47" x2="66" y2="47" stroke="currentColor" strokeWidth="1.5" />
            <path d="M35,58 L39,62 L46,54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="51" y1="59" x2="65" y2="59" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M35,72 L39,76 L46,68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="51" y1="73" x2="65" y2="73" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 5. Sealed Import Parcel Box (Procurement) */}
        <div className="absolute left-[14%] sm:left-[20%] bottom-[8%] sm:bottom-[10%] block animate-float-3 opacity-15 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.importBox}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <path d="M18,32 L50,18 L82,32 L82,70 L50,84 L18,70 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <path d="M18,32 L50,46 L82,32" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <line x1="50" y1="46" x2="50" y2="84" stroke="currentColor" strokeWidth="2" />
            <path d="M34,25 L66,39" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="57" y="54" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="61" y1="59" x2="71" y2="59" stroke="currentColor" strokeWidth="1.5" />
            <line x1="61" y1="63" x2="68" y2="63" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Right Side Floaters (Accounting + Procurement) */}
        {/* 6. Rupee Symbol with magical stars (Accounting) */}
        <div className="absolute right-[3%] sm:right-[6%] top-[8%] sm:top-[10%] block animate-float-2 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.taxWealth}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-16 md:h-16 text-slate-700 fill-none">
            <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <text x="35" y="65" fontFamily="sans-serif" fontWeight="bold" fontSize="42" fill="currentColor" transform="rotate(-6 50 50)">₹</text>
            <path d="M15,25 L21,25 M18,22 L18,28" stroke="currentColor" strokeWidth="1.5" />
            <path d="M75,70 L81,70 M78,67 L78,73" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="78" cy="25" r="3" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </div>

        {/* 7. Hardware IC Microchip / BOM Component (Procurement) */}
        <div className="absolute right-[15%] sm:right-[19%] top-[5%] hidden md:block animate-float-1 opacity-15 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.hardwareBom}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <rect x="28" y="28" width="44" height="44" rx="5" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <rect x="38" y="38" width="24" height="24" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <line x1="38" y1="16" x2="38" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="16" x2="50" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="62" y1="16" x2="62" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="38" y1="72" x2="38" y2="84" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="72" x2="50" y2="84" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="62" y1="72" x2="62" y2="84" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="38" x2="28" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="50" x2="28" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="62" x2="28" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="72" y1="38" x2="84" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="72" y1="50" x2="84" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="72" y1="62" x2="84" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 8. Hand-drawn Container Ship on Waves (Procurement) */}
        <div className="absolute right-[3%] sm:right-[4.5%] top-[44%] block animate-float-3 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.seaCargo}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <rect x="26" y="34" width="16" height="12" stroke="currentColor" strokeWidth="2" fill="white" />
            <rect x="44" y="34" width="16" height="12" stroke="currentColor" strokeWidth="2" fill="white" />
            <rect x="35" y="22" width="16" height="12" stroke="currentColor" strokeWidth="2" fill="white" />
            <rect x="64" y="28" width="10" height="18" stroke="currentColor" strokeWidth="2" fill="white" />
            <path d="M12,48 L88,48 L78,68 L22,68 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <path d="M10,76 Q22,70 34,76 T58,76 T82,76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 9. Hand-drawn TDS checklist layout (Accounting / Tax) */}
        <div className="absolute right-[3%] sm:right-[8%] bottom-[10%] sm:bottom-[17%] block animate-float-3 opacity-20 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.tds}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-16 md:h-16 text-slate-700 fill-none">
            <path d="M25,18 L65,15 C68,15 70,17 71,20 L75,80 C76,83 73,85 70,85 L30,85 C27,85 25,83 25,80 Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="white" />
            <text x="35" y="38" fontFamily="sans-serif" fontWeight="900" fontSize="14" fill="currentColor" transform="rotate(-4 35 38)">TDS</text>
            <path d="M30,50 L34,54 L44,44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50,49 L68,49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M30,66 L34,70 L44,60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50,65 L68,65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 10. Hand-drawn Payroll Ticket Tag (Accounting / Payroll) */}
        <div className="absolute right-[12%] sm:right-[22%] bottom-[8%] sm:bottom-[15%] block animate-float-1 opacity-15 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.payroll}>
          <svg viewBox="0 0 100 100" className="w-9 h-9 md:w-14 md:h-14 text-slate-700 fill-none">
            <rect x="15" y="25" width="70" height="42" rx="4" stroke="currentColor" strokeWidth="2.5" transform="rotate(3 50 45)" fill="white" />
            <text x="24" y="50" fontFamily="sans-serif" fontWeight="bold" fontSize="11" fill="currentColor" transform="rotate(3 50 45)">PAYROLL</text>
            <circle cx="50" cy="74" r="9" stroke="currentColor" strokeWidth="2" fill="white" />
            <path d="M46,74 L49,77 L54,71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* 11. Customs Cleared Stamp Badge (Procurement) */}
        <div className="absolute right-[14%] bottom-[6%] hidden lg:block animate-float-2 opacity-15 hover:opacity-100 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.customsCleared}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="2.2" strokeDasharray="5 3" fill="white" />
            <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.5" />
            <rect x="18" y="40" width="64" height="20" rx="3" stroke="currentColor" strokeWidth="2" fill="white" transform="rotate(-8 50 50)" />
            <text x="50" y="53" fontFamily="sans-serif" fontWeight="900" fontSize="9.5" fill="currentColor" textAnchor="middle" transform="rotate(-8 50 50)">IMPORT OK</text>
          </svg>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="font-bold text-slate-900 mb-2 md:mb-6 h-[8rem] md:h-[10.5rem] flex items-center justify-center">
            <span
              key={currentIndex}
              className="animate-fade-in-up px-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight"
            >
              {currentItem.text}.
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-8 max-w-xs sm:max-w-none mx-auto">
            {t.hero.subtitle}
          </h2>

          <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto">
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors shadow-xl shadow-blue-100"
            >
              {t.hero.bookConsultation}
            </button>
            <a
              href="https://wa.me/917406296116"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-green-700 transition-colors inline-flex items-center justify-center shadow-xl shadow-green-100"
            >
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
              </svg>
              {t.hero.whatsappNow}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
