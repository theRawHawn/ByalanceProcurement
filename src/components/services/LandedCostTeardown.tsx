import { Check, X, TrendingDown, ArrowRight } from "lucide-react";
import { useLanguage, type Language } from "../../context/LanguageContext";

/**
 * LANDED-COST BREAKDOWN & COMPARISON
 * ---------------------------------------------------------------
 * Shows the same import order priced two ways: through a traditional
 * Indian trading company / reseller vs. through Byalance's transparent
 * direct import & doorstep delivery model.
 */

const UNITS = 500;

interface TeardownRow {
  label: string;
  value: string;
  note?: string;
}

interface TeardownI18n {
  badge: string;
  title: string;
  desc: string;
  traderTitle: string;
  traderRows: TeardownRow[];
  traderLandedLabel: string;
  traderSummary: string;
  byalanceTitle: string;
  bestOptionLabel: string;
  byalanceRows: TeardownRow[];
  byalanceLandedLabel: string;
  byalanceSummary: string;
  savingsUnit: string;
  savingsPct: string;
  savingsTotal: string;
  savingsSavePrefix: string;
  savingsBatchSuffix: string;
  quoteButton: string;
  disclaimer: string;
}

const teardownI18n: Record<Language, TeardownI18n> = {
  en: {
    badge: "Landed Cost Breakdown",
    title: "Same order. Priced twice.",
    desc: "One overseas factory, one 500-unit batch of CNC-machined aluminium enclosures. See how middleman markups inflate your customs duty versus transparent direct procurement.",
    traderTitle: "Through a Traditional Trader / Reseller",
    traderRows: [
      { label: "Factory Price (FOB)", value: "₹735", note: "Original $8.50 invoice hidden from you" },
      { label: "Trader markup, baked in (+22%)", value: "₹897" },
      { label: "Forex & conversion spread (+1.5%)", value: "₹910" },
      { label: "Customs: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "Duty charged on marked-up price" },
    ],
    traderLandedLabel: "Landed cost / unit",
    traderSummary: "500 units · ₹5,81,000 total. You pay customs duty on their margin, and the original supplier invoice is withheld.",
    byalanceTitle: "Byalance · Transparent Direct Import",
    bestOptionLabel: "Best Option",
    byalanceRows: [
      { label: "Factory Price (FOB)", value: "₹735", note: "Original factory invoice passed through" },
      { label: "Customs: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "Assessed on actual ₹735 factory value" },
      { label: "International freight, customs clearance, GST billing & fee", value: "+₹135", note: "Transparent line item, no hidden charges" },
    ],
    byalanceLandedLabel: "Doorstep delivered / unit",
    byalanceSummary: "500 units · ₹5,37,000 total. Single Indian PO, 100% GST Tax Invoice (claim ITC), customs duty paid on actual factory price.",
    savingsUnit: "₹88/unit",
    savingsPct: "8%",
    savingsTotal: "₹44,000 saved",
    savingsSavePrefix: "You save",
    savingsBatchSuffix: "on this batch.",
    quoteButton: "Get Landed Cost Quote",
    disclaimer: "Illustrative comparison for Indian businesses. Customs duty shown as Basic Customs Duty (BCD 7.5%) + Social Welfare Surcharge (SWS) + IGST 18%, computed per Indian Customs & CBIC rules. Exact landed cost depends on your 8-digit HSN code and origin."
  },
  hi: {
    badge: "लैंडेड कॉस्ट विश्लेषण",
    title: "एक ही ऑर्डर। दो अलग कीमतें।",
    desc: "एक विदेशी फ़ैक्टरी, CNC-मशीन्ड एल्यूमीनियम एनक्लोज़र का 500-यूनिट बैच। देखें कि बिचौलियों का मार्जिन आपके सीमा शुल्क (Customs Duty) को कैसे बढ़ाता है, जबकि Byalance पारदर्शी सीधी खरीद प्रदान करता है।",
    traderTitle: "पारंपरिक ट्रेडर / पुनर्विक्रेता के माध्यम से",
    traderRows: [
      { label: "फ़ैक्टरी मूल्य (FOB)", value: "₹735", note: "मूल $8.50 का इनवॉइस आपसे छुपाया गया" },
      { label: "ट्रेडर का मार्जिन (+22%)", value: "₹897" },
      { label: "फॉरेक्स और रूपांतरण स्प्रेड (+1.5%)", value: "₹910" },
      { label: "सीमा शुल्क: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "बढ़े हुए मूल्य पर ड्यूटी लगाई गई" },
    ],
    traderLandedLabel: "लैंडेड लागत / यूनिट",
    traderSummary: "500 यूनिट्स · कुल ₹5,81,000। आप ट्रेडर के मुनाफ़े पर भी सीमा शुल्क देते हैं और मूल सप्लायर इनवॉइस नहीं देख पाते।",
    byalanceTitle: "Byalance · पारदर्शी प्रत्यक्ष आयात",
    bestOptionLabel: "सर्वश्रेष्ठ विकल्प",
    byalanceRows: [
      { label: "फ़ैक्टरी मूल्य (FOB)", value: "₹735", note: "वास्तविक फ़ैक्टरी इनवॉइस आपके सामने" },
      { label: "सीमा शुल्क: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "मूल ₹735 फ़ैक्टरी मूल्य पर ही ड्यूटी की गणना" },
      { label: "अंतर्राष्ट्रीय माल ढुलाई, कस्टम्स निकासी, जीएसटी बिलिंग व शुल्क", value: "+₹135", note: "पारदर्शी लाइन आइटम, कोई छिपा शुल्क नहीं" },
    ],
    byalanceLandedLabel: "घर तक डिलीवरी / यूनिट",
    byalanceSummary: "500 यूनिट्स · कुल ₹5,37,000। एकल भारतीय PO, 100% जीएसटी टैक्स इनवॉइस (ITC क्लेम करें), वास्तविक फ़ैक्टरी मूल्य पर टैक्स।",
    savingsUnit: "₹88/यूनिट",
    savingsPct: "8%",
    savingsTotal: "₹44,000 की बचत",
    savingsSavePrefix: "आपकी बचत",
    savingsBatchSuffix: "इस बैच पर।",
    quoteButton: "लैंडेड कॉस्ट कोटेशन प्राप्त करें",
    disclaimer: "भारतीय व्यवसायों के लिए उदाहरणात्मक तुलना। सीमा शुल्क की गणना भारतीय सीमा शुल्क एवं CBIC नियमों के अनुसार BCD (7.5%) + SWS + IGST (18%) के आधार पर की गई है। सटीक लागत 8-अंकीय HSN कोड और उत्पत्ति देश पर निर्भर करती है।"
  },
  kn: {
    badge: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ವಿಶ್ಲೇಷಣೆ",
    title: "ಒಂದೇ ಆರ್ಡರ್. ಎರಡು ವಿಭಿನ್ನ ಬೆಲೆಗಳು.",
    desc: "ಒಂದೇ ವಿದೇಶಿ ಕಾರ್ಖಾನೆ, CNC-ಮೆಷಿನ್ಡ್ ಅಲ್ಯೂಮಿನಿಯಂ ಎನ್‌ಕ್ಲೋಸರ್‌ಗಳ 500-ಯೂನಿಟ್ ಬ್ಯಾಚ್. ಪಾರದರ್ಶಕ ನೇರ ಖರೀದಿಗೆ ಹೋಲಿಸಿದರೆ ಮಧ್ಯವರ್ತಿಗಳ ಮಾರ್ಜಿನ್ ನಿಮ್ಮ ಕಸ್ಟಮ್ಸ್ ಸುಂಕವನ್ನು ಹೇಗೆ ಹೆಚ್ಚಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ನೋಡಿ.",
    traderTitle: "ಸಾಂಪ್ರದಾಯಿಕ ವ್ಯಾಪಾರಿ / ಮರುಮಾರಾಟಗಾರರ ಮೂಲಕ",
    traderRows: [
      { label: "ಕಾರ್ಖಾನೆಯ ಬೆಲೆ (FOB)", value: "₹735", note: "ಮೂಲ $8.50 ಇನ್‌ವಾಯ್ಸ್ ನಿಮ್ಮಿಂದ ಮುಚ್ಚಿಡಲಾಗಿದೆ" },
      { label: "ವ್ಯಾಪಾರಿಯ ಲಾಭಾಂಶ (+22%)", value: "₹897" },
      { label: "ಫಾರೆಕ್ಸ್ ಮತ್ತು ಕರೆನ್ಸಿ ಶುಲ್ಕ (+1.5%)", value: "₹910" },
      { label: "ಕಸ್ಟಮ್ಸ್: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "ಹೆಚ್ಚಿಸಲಾದ ಬೆಲೆಯ ಮೇಲೆ ಕಸ್ಟಮ್ಸ್ ಸುಂಕ" },
    ],
    traderLandedLabel: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ / ಯೂನಿಟ್‌ಗೆ",
    traderSummary: "500 ಯೂನಿಟ್‌ಗಳು · ಒಟ್ಟು ₹5,81,000. ನೀವು ಅವರ ಲಾಭಾಂಶದ ಮೇಲೂ ಸುಂಕ ಪಾವತಿಸುತ್ತೀರಿ ಮತ್ತು ಮೂಲ ಇನ್‌ವಾಯ್ಸ್ ಸಿಗುವುದಿಲ್ಲ.",
    byalanceTitle: "Byalance · ಪಾರದರ್ಶಕ ನೇರ ಆಮದು",
    bestOptionLabel: "ಅತ್ಯುತ್ತಮ ಆಯ್ಕೆ",
    byalanceRows: [
      { label: "ಕಾರ್ಖಾನೆಯ ಬೆಲೆ (FOB)", value: "₹735", note: "ಅಸಲಿ ಕಾರ್ಖಾನೆ ಇನ್‌ವಾಯ್ಸ್ ನೇರ ವರ್ಗಾವಣೆ" },
      { label: "ಕಸ್ಟಮ್ಸ್: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "ಅಸಲಿ ₹735 ಕಾರ್ಖಾನೆ ಮೌಲ್ಯದ ಮೇಲೆ ಸುಂಕ ಲೆಕ್ಕಾಚಾರ" },
      { label: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಸರಕು ಸಾಗಣೆ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, ಜಿಎಸ್‌ಟಿ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಶುಲ್ಕ", value: "+₹135", note: "ಸ್ಪಷ್ಟ ಶುಲ್ಕ, ಯಾವುದೇ ಗುಪ್ತ ವೆಚ್ಚಗಳಿಲ್ಲ" },
    ],
    byalanceLandedLabel: "ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸಿದ ವೆಚ್ಚ / ಯೂನಿಟ್‌ಗೆ",
    byalanceSummary: "500 ಯೂನಿಟ್‌ಗಳು · ಒಟ್ಟು ₹5,37,000. ಒಂದೇ ಭಾರತೀಯ PO, 100% ಜಿಎಸ್‌ಟಿ ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್ (ITC ಪಡೆಯಿರಿ), ನೈಜ ಬೆಲೆಯ ಮೇಲೆ ಸುಂಕ.",
    savingsUnit: "₹88/ಯೂನಿಟ್",
    savingsPct: "8%",
    savingsTotal: "₹44,000 ಉಳಿತಾಯ",
    savingsSavePrefix: "ನಿಮ್ಮ ಉಳಿತಾಯ",
    savingsBatchSuffix: "ಈ ಬ್ಯಾಚ್‌ನಲ್ಲಿ.",
    quoteButton: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚದ ಕೋಟ್ ಪಡೆಯಿರಿ",
    disclaimer: "ಭಾರತೀಯ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ವಿವರಣಾತ್ಮಕ ಹೋಲಿಕೆ. ಕಸ್ಟಮ್ಸ್ ಸುಂಕವನ್ನು BCD (7.5%) + SWS + IGST (18%) ಅಡಿಯಲ್ಲಿ ಭಾರತೀಯ ಕಸ್ಟಮ್ಸ್ ಮತ್ತು CBIC ನಿಯಮಗಳಂತೆ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ. ನಿಖರವಾದ ವೆಚ್ಚವು 8-ಅಂಕಿಯ HSN ಕೋಡ್ ಮತ್ತು ಮೂಲ ದೇಶವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ."
  },
  te: {
    badge: "ల్యాండెడ్ కాస్ట్ విశ్లేషణ",
    title: "ఒకే ఆర్డర్. రెండు వేర్వేరు ధరలు.",
    desc: "ఒకే విదేశీ ఫ్యాక్టరీ, CNC-మెషిన్డ్ అల్యూమినియం ఎన్‌క్లోజర్‌ల 500-యూనిట్ల బ్యాచ్. పారదర్శక ప్రత్యక్ష కొనుగోలుతో పోలిస్తే మధ్యవర్తులు మీ కస్టమ్స్ డ్యూటీని ఎలా పెంచుతారో చూడండి.",
    traderTitle: "సాంప్రదాయ వ్యాపారి / పునఃవిక్రేత ద్వారా",
    traderRows: [
      { label: "ఫ్యాక్టరీ ధర (FOB)", value: "₹735", note: "అసలు $8.50 ఇన్వాయిస్ మీ నుండి దాచబడింది" },
      { label: "ట్రేడర్ మార్జిన్ (+22%)", value: "₹897" },
      { label: "ఫారెక్స్ & కరెన్సీ ఛార్జీ (+1.5%)", value: "₹910" },
      { label: "కస్టమ్స్: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "పెంచిన ధరపై కస్టమ్స్ డ్యూటీ విధించబడింది" },
    ],
    traderLandedLabel: "ల్యాండెడ్ ఖర్చు / యూనిట్",
    traderSummary: "500 యూనిట్లు · మొత్తం ₹5,81,000. మీరు వారి లాభంపై కూడా సుంకం చెల్లిస్తారు మరియు అసలు ఇన్వాయిస్ చూడలేరు.",
    byalanceTitle: "Byalance · పారదర్శక ప్రత్యక్ష దిగుమతి",
    bestOptionLabel: "ఉత్తమ ఎంపిక",
    byalanceRows: [
      { label: "ఫ్యాక్టరీ ధర (FOB)", value: "₹735", note: "వాస్తవ ఫ్యాక్టరీ ఇన్వాయిస్ మీకు నేరుగా అందుతుంది" },
      { label: "కస్టమ్స్: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "నిజమైన ₹735 ఫ్యాక్టరీ విలువపై మాత్రమే డ్యూటీ లెక్కింపు" },
      { label: "అంతర్జాతీయ రవాణా, కస్టమ్స్ క్లియరెన్స్, జీఎస్టీ బిల్లింగ్ & ఫీజు", value: "+₹135", note: "పారదర్శక అంశాలు, ఎటువంటి దాచిన ఛార్జీలు లేవు" },
    ],
    byalanceLandedLabel: "డోర్‌స్టెప్ డెలివరీ / యూనిట్",
    byalanceSummary: "500 యూనిట్లు · మొత్తం ₹5,37,000. ఒకే భారతీయ PO, 100% జీఎస్టీ టాక్స్ ఇన్వాయిస్ (ITC క్లెయిమ్ చేయండి), నిజమైన ధరపై పన్ను.",
    savingsUnit: "₹88/యూనిట్",
    savingsPct: "8%",
    savingsTotal: "₹44,000 ఆదా",
    savingsSavePrefix: "మీ ఆదా",
    savingsBatchSuffix: "ఈ బ్యాచ్‌పై.",
    quoteButton: "ల్యాండెడ్ కాస్ట్ కొటేషన్ పొందండి",
    disclaimer: "భారతీయ వ్యాపారాల కోసం ఉదాహరణ పోలిక. కస్టమ్స్ డ్యూటీ BCD (7.5%) + SWS + IGST (18%) తో భారతీయ కస్టమ్స్ మరియు CBIC నిబంధనల ప్రకారం లెక్కించబడింది. ఖచ్చితమైన ఖర్చు 8-అంకెల HSN కోడ్ మరియు మూల దేశంపై ఆధారపడి ఉంటుంది."
  },
  mr: {
    badge: "लँडेड कॉस्ट विश्लेषण",
    title: "एकच ऑर्डर. दोन वेगवेगळ्या किमती.",
    desc: "एकच विदेशी फॅक्टरी, CNC-मशीन्ड ॲल्युमिनियम एनक्लोजरची 500-युनिट बॅच. पारदर्शक थेट खरेदीच्या तुलनेत मध्यस्थांचे कमिशन तुमच्या कस्टम्स ड्युटीवर कसा भार टाकते ते पहा.",
    traderTitle: "पारंपारिक ट्रेडर / पुनर्विक्रेत्यामार्फत",
    traderRows: [
      { label: "फॅक्टरी किंमत (FOB)", value: "₹735", note: "मूळ $8.50 इनव्हॉइस तुमच्यापासून लपवले जाते" },
      { label: "ट्रेडरचे मार्जिन (+22%)", value: "₹897" },
      { label: "फॉरेक्स आणि चलन रूपांतरण (+1.5%)", value: "₹910" },
      { label: "कस्टम्स: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "वाढवलेल्या किमतीवर कस्टम्स ड्युटी आकारली जाते" },
    ],
    traderLandedLabel: "लँडेड खर्च / युनिट",
    traderSummary: "500 युनिट्स · एकूण ₹5,81,000. तुम्ही त्यांच्या नफ्यावरही सीमाशुल्क भरता आणि मूळ सप्लायर इनव्हॉइस मिळत नाही.",
    byalanceTitle: "Byalance · पारदर्शक थेट आयात",
    bestOptionLabel: "सर्वोत्तम पर्याय",
    byalanceRows: [
      { label: "फॅक्टरी किंमत (FOB)", value: "₹735", note: "मूळ फॅक्टरी इनव्हॉइस थेट तुमच्यासाठी" },
      { label: "कस्टम्स: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "वास्तविक ₹735 फॅक्टरी किमतीवरच ड्युटीची गणना" },
      { label: "आंतरराष्ट्रीय मालवाहतूक, कस्टम्स क्लिअरन्स, जीएसटी बिलिंग आणि फी", value: "+₹135", note: "पारदर्शक दर, कोणतेही छुपे शुल्क नाही" },
    ],
    byalanceLandedLabel: "थेट घरपोच डिलिव्हरी / युनिट",
    byalanceSummary: "500 युनिट्स · एकूण ₹5,37,000. एकच भारतीय PO, 100% जीएसटी टॅक्स इनव्हॉइस (ITC क्लेम करा), योग्य मूल्यावर ड्युटी.",
    savingsUnit: "₹88/युनिट",
    savingsPct: "8%",
    savingsTotal: "₹44,000 ची बचत",
    savingsSavePrefix: "तुमची बचत",
    savingsBatchSuffix: "या बॅचवर.",
    quoteButton: "लँडेड कॉस्ट कोट मिळवा",
    disclaimer: "भारतीय व्यवसायांसाठी मार्गदर्शक तुलना. सीमाशुल्क भारतीय सीमाशुल्क आणि CBIC नियमांनुसार BCD (7.5%) + SWS + IGST (18%) नुसार मोजले आहे. अचूक खर्च 8-अंकी HSN कोड आणि मूळ देशावर अवलंबून असतो."
  },
  ta: {
    badge: "இறக்குமதி செலவு விவரம்",
    title: "ஒரே ஆர்டர். இரண்டு விதமான விலைகள்.",
    desc: "ஒரே வெளிநாட்டு தொழிற்சாலை, CNC-மெஷின்டு அலுமினியம் உறைகளின் 500-யூனிட் தொகுதி. வெளிப்படையான நேரடி கொள்முதலுடன் ஒப்பிடுகையில் இடைத்தரகர்கள் உங்கள் சுங்க வரியை எவ்வாறு அதிகரிக்கிறார்கள் என்பதைப் பாருங்கள்.",
    traderTitle: "பாரம்பரிய வர்த்தகர் / மறுவிற்பனையாளர் மூலம்",
    traderRows: [
      { label: "தொழிற்சாலை விலை (FOB)", value: "₹735", note: "அசல் $8.50 இன்வாய்ஸ் உங்களிடமிருந்து மறைக்கப்பட்டது" },
      { label: "வர்த்தகரின் கூடுதல் லாபம் (+22%)", value: "₹897" },
      { label: "அந்நிய செலாவணி கட்டணம் (+1.5%)", value: "₹910" },
      { label: "சுங்க வரி: BCD 7.5% + SWS + IGST 18%", value: "+₹252", note: "கூடுதல் விலையின் மீது சுங்க வரி விதிக்கப்படுகிறது" },
    ],
    traderLandedLabel: "இறக்குமதி செலவு / யூனிட்",
    traderSummary: "500 யூனிட்கள் · மொத்தம் ₹5,81,000. நீங்கள் அவர்களின் லாபத்திற்கும் வரி செலுத்துகிறீர்கள், அசல் இன்வாய்ஸ் மறைக்கப்படுகிறது.",
    byalanceTitle: "Byalance · வெளிப்படையான நேரடி இறக்குமதி",
    bestOptionLabel: "சிறந்த தேர்வு",
    byalanceRows: [
      { label: "தொழிற்சாலை விலை (FOB)", value: "₹735", note: "அசல் தொழிற்சாலை இன்வாய்ஸ் நேரடியாகக் காட்டப்படுகிறது" },
      { label: "சுங்க வரி: BCD 7.5% + SWS + IGST 18%", value: "+₹204", note: "உண்மையான ₹735 தொழிற்சாலை விலையில் சுங்க வரி கணக்கீடு" },
      { label: "சர்வதேச சரக்கு, சுங்க அனுமதி, ஜிஎஸ்டி பில்லிங் & கட்டணம்", value: "+₹135", note: "வெளிப்படையான கட்டணம், மறைமுக செலவுகள் இல்லை" },
    ],
    byalanceLandedLabel: "வீட்டு வாசலில் விநியோகம் / யூனிட்",
    byalanceSummary: "500 யூனிட்கள் · மொத்தம் ₹5,37,000. ஒரே இந்திய PO, 100% ஜிஎஸ்டி வரி இன்வாய்ஸ் (ITC பெறலாம்), உண்மையான விலைக்கு மட்டுமே வரி.",
    savingsUnit: "₹88/யூனிட்",
    savingsPct: "8%",
    savingsTotal: "₹44,000 சேமிப்பு",
    savingsSavePrefix: "உங்கள் சேமிப்பு",
    savingsBatchSuffix: "இந்த தொகுதியில்.",
    quoteButton: "இறக்குமதி விலை விவரம் பெறவும்",
    disclaimer: "இந்திய வணிகங்களுக்கான மாதிரி ஒப்பீடு. சுங்க வரி BCD (7.5%) + SWS + IGST (18%) ஆகியவற்றுடன் இந்திய சுங்கம் மற்றும் CBIC விதிமுறைகளின்படி கணக்கிடப்பட்டுள்ளது. சரியான செலவு 8-இலக்க HSN குறியீடு மற்றும் தோற்ற நாட்டைப் பொறுத்தது."
  }
};

const traderLanded = "₹1,162";
const byalanceLanded = "₹1,074";
const perUnitSaving = 1162 - 1074;
const totalSaving = `₹${(perUnitSaving * UNITS).toLocaleString("en-IN")}`;

const teardownDoodleTooltips: Record<Language, {
  forex: string;
  hsn: string;
  container: string;
  padlock: string;
}> = {
  en: {
    forex: "Direct Foreign Currency Remittance",
    hsn: "8-Digit HSN Customs Classification",
    container: "Transparent Freight & Container Logistics",
    padlock: "DGFT & ICEGATE Duty Protection"
  },
  hi: {
    forex: "प्रत्यक्ष विदेशी मुद्रा प्रेषण (Forex)",
    hsn: "8-अंकीय HSN कस्टम्स वर्गीकरण",
    container: "पारदर्शी माल ढुलाई व कंटेनर लॉजिस्टिक्स",
    padlock: "DGFT एवं ICEGATE कस्टम ड्यूटी सुरक्षा"
  },
  kn: {
    forex: "ನೇರ ವಿದೇಶಿ ಕರೆನ್ಸಿ ಪಾವತಿ (Forex)",
    hsn: "8-ಅಂಕಿಯ HSN ಕಸ್ಟಮ್ಸ್ ವರ್ಗೀಕರಣ",
    container: "ಪಾರದರ್ಶಕ ಸರಕು ಮತ್ತು ಕಂಟೈನರ್ ಲಾಜಿಸ್ಟಿಕ್ಸ್",
    padlock: "DGFT ಮತ್ತು ICEGATE ಸುಂಕ ಸುರಕ್ಷತೆ"
  },
  te: {
    forex: "ప్రత్యక్ష విదేశీ కరెన్సీ చెల్లింపు (Forex)",
    hsn: "8-అంకెల HSN కస్టమ్స్ వర్గీకరణ",
    container: "పారదర్శక సరుకు & కంటైనర్ లాజిస్టిక్స్",
    padlock: "DGFT & ICEGATE సుంకం రక్షణ"
  },
  mr: {
    forex: "थेट विदेशी चलन प्रेषण (Forex)",
    hsn: "8-अंकी HSN कस्टम्स वर्गीकरण",
    container: "पारदर्शक मालवाहतूक आणि कंटेनर लॉजिस्टिक्स",
    padlock: "DGFT आणि ICEGATE कस्टम ड्युटी संरक्षण"
  },
  ta: {
    forex: "நேரடி அந்நிய செலாவணி பணம் அனுப்புதல்",
    hsn: "8-இலக்க HSN சுங்க வகைப்பாடு",
    container: "வெளிப்படையான சரக்கு மற்றும் கன்டெய்னர் லாஜிஸ்டிக்ஸ்",
    padlock: "DGFT & ICEGATE சுங்க வரி பாதுகாப்பு"
  }
};

export default function LandedCostTeardown() {
  const { language } = useLanguage();
  const currentLang = (language as Language) in teardownI18n ? (language as Language) : 'en';
  const t = teardownI18n[currentLang];
  const tips = teardownDoodleTooltips[currentLang];

  return (
    <section className="py-16 md:py-24 bg-white border-y border-slate-100 relative overflow-hidden" id="landed-cost-teardown">
      {/* Unique Procurement Edge Doodles */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Top-Left: Multi-Currency Forex Conversion ($ / € -> ₹) */}
        <div className="hidden lg:block absolute left-[2.5%] top-[8%] animate-float-1 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.forex}>
          <svg viewBox="0 0 110 100" className="w-16 h-14 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="33" cy="35" r="20" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="33" cy="35" r="15" fill="currentColor" fillOpacity="0.1" />
            <text x="33" y="41" fontFamily="sans-serif" fontWeight="900" fontSize="16" fill="currentColor" textAnchor="middle">$</text>
            <circle cx="76" cy="64" r="22" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="76" cy="64" r="16" fill="currentColor" fillOpacity="0.12" />
            <text x="76" y="71" fontFamily="sans-serif" fontWeight="900" fontSize="18" fill="currentColor" textAnchor="middle">₹</text>
            <path d="M56,30 C68,30 74,34 75,38" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="3 3" />
            <path d="M71,35 L75,39 L79,34" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50,68 C38,68 33,64 32,59" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="3 3" />
            <path d="M28,63 L32,58 L36,63" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Top-Right: HSN Barcode Tag */}
        <div className="hidden lg:block absolute right-[2.5%] top-[8%] animate-float-3 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.hsn}>
          <svg viewBox="0 0 110 86" className="w-16 h-13 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="10" width="94" height="66" rx="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
            <rect x="14" y="16" width="82" height="36" rx="5" fill="#FFFFFF" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
            <line x1="22" y1="22" x2="22" y2="46" stroke="currentColor" strokeWidth="2.4" />
            <line x1="29" y1="22" x2="29" y2="46" stroke="currentColor" strokeWidth="1.2" />
            <line x1="36" y1="22" x2="36" y2="46" stroke="currentColor" strokeWidth="2.8" />
            <line x1="44" y1="22" x2="44" y2="46" stroke="currentColor" strokeWidth="1.3" />
            <line x1="52" y1="22" x2="52" y2="46" stroke="currentColor" strokeWidth="2.4" />
            <line x1="60" y1="22" x2="60" y2="46" stroke="currentColor" strokeWidth="1.2" />
            <line x1="67" y1="22" x2="67" y2="46" stroke="currentColor" strokeWidth="2.6" />
            <line x1="76" y1="22" x2="76" y2="46" stroke="currentColor" strokeWidth="1.3" />
            <line x1="84" y1="22" x2="84" y2="46" stroke="currentColor" strokeWidth="2.2" />
            <line x1="16" y1="34" x2="94" y2="34" stroke="currentColor" strokeWidth="1.3" strokeDasharray="3 3" />
            <text x="55" y="67" fontFamily="sans-serif" fontWeight="900" fontSize="9" fill="currentColor" textAnchor="middle">HSN CODE</text>
          </svg>
        </div>

        {/* Bottom-Left: Corrugated Steel Freight Container */}
        <div className="hidden lg:block absolute left-[2.5%] bottom-[8%] animate-float-2 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.container}>
          <svg viewBox="0 0 120 80" className="w-20 h-14 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="16" width="104" height="48" rx="6" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.9" />
            <rect x="16" y="23" width="62" height="34" rx="3" fill="#FFFFFF" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
            <line x1="26" y1="26" x2="26" y2="54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="36" y1="26" x2="36" y2="54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="46" y1="26" x2="46" y2="54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="56" y1="26" x2="56" y2="54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="66" y1="26" x2="66" y2="54" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="86" y1="16" x2="86" y2="64" stroke="currentColor" strokeWidth="1.7" />
            <line x1="95" y1="23" x2="95" y2="57" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="103" y1="23" x2="103" y2="57" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom-Right: DGFT / IEC Customs Security Padlock */}
        <div className="hidden lg:block absolute right-[2.5%] bottom-[8%] animate-float-4 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.padlock}>
          <svg viewBox="0 0 100 100" className="w-15 h-15 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
            <path d="M32,44 L32,30 C32,19 40,12 50,12 C60,12 68,19 68,30 L68,44" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="20" y="44" width="60" height="42" rx="10" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.9" />
            <circle cx="50" cy="60" r="6" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
            <line x1="50" y1="66" x2="50" y2="73" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <text x="50" y="82" fontFamily="sans-serif" fontWeight="900" fontSize="6.5" fill="currentColor" textAnchor="middle">IEC · DGFT</text>
          </svg>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
            <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
            <svg viewBox="0 0 20 20" className="w-4 h-4 text-amber-600 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M10 3V16.5M6 16.5H14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M3.5 6.5H16.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M4.5 6.5L2.5 11.5C2.5 12.88 3.62 14 5 14C6.38 14 7.5 12.88 7.5 11.5L5.5 6.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M14.5 6.5L12.5 11.5C12.5 12.88 13.62 14 15 14C16.38 14 17.5 12.88 17.5 11.5L15.5 6.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <span>{t.badge}</span>
            <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-black text-slate-900 tracking-tight mb-4">
            {t.title}
          </h2>
          <p className="text-slate-600 text-base md:text-lg">
            {t.desc}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-stretch">
          {/* THROUGH A TRADITIONAL TRADER */}
          <div className="bg-slate-50/90 border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-rose-100/80 text-rose-600 flex items-center justify-center shrink-0">
                <X className="w-4 h-4" strokeWidth={3} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{t.traderTitle}</span>
            </div>

            <ul className="space-y-3.5 mb-6 flex-1">
              {t.traderRows.map((row, idx) => (
                <li key={idx} className="border-b border-slate-200/80 pb-3.5">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-semibold text-slate-700 tabular-nums shrink-0">{row.value}</span>
                  </div>
                  {row.note && <p className="text-xs text-slate-400 mt-1">{row.note}</p>}
                </li>
              ))}
            </ul>

            <div className="bg-slate-100/90 border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-slate-600">{t.traderLandedLabel}</span>
              <span className="text-2xl font-display font-bold text-slate-600 tabular-nums">{traderLanded}</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mt-3.5">
              {t.traderSummary}
            </p>
          </div>

          {/* BYALANCE DIRECT IMPORT */}
          <div className="bg-gradient-to-b from-emerald-50/60 via-white to-white border-2 border-emerald-500 rounded-3xl p-6 sm:p-8 flex flex-col shadow-xl shadow-emerald-900/[0.07] ring-4 ring-emerald-500/10">
            <div className="flex items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-200">
                  <Check className="w-4 h-4" strokeWidth={3} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">{t.byalanceTitle}</span>
              </div>
              <span className="text-xs font-bold text-emerald-700 whitespace-nowrap shrink-0">
                {t.bestOptionLabel}
              </span>
            </div>

            <ul className="space-y-3.5 mb-6 flex-1">
              {t.byalanceRows.map((row, idx) => (
                <li key={idx} className="border-b border-emerald-100 pb-3.5">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-slate-700 font-medium">{row.label}</span>
                    <span className="font-bold text-slate-900 tabular-nums shrink-0">{row.value}</span>
                  </div>
                  {row.note && <p className="text-xs text-emerald-700/90 font-medium mt-1">{row.note}</p>}
                </li>
              ))}
            </ul>

            <div className="bg-emerald-50/90 border border-emerald-200 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <span className="text-sm font-bold text-emerald-950">{t.byalanceLandedLabel}</span>
              <span className="text-3xl font-display font-black text-emerald-700 tabular-nums tracking-tight">{byalanceLanded}</span>
            </div>
            <p className="text-xs text-slate-600 font-medium leading-relaxed mt-3.5">
              {t.byalanceSummary}
            </p>
          </div>
        </div>

        {/* SAVINGS STRIP */}
        <div className="mt-6 md:mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <p className="text-sm sm:text-base font-semibold text-emerald-900">
              {t.savingsSavePrefix} <span className="font-black">{t.savingsUnit} ({t.savingsPct})</span>: <span className="font-black">{totalSaving} ({t.savingsTotal})</span> {t.savingsBatchSuffix}
            </p>
          </div>
          <a
            href="https://wa.me/917406296116?text=Hi%20Byalance%2C%20I%20want%20a%20landed-cost%20estimate%20for%20importing%20components%20to%20India."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow transition-all shrink-0 whitespace-nowrap"
          >
            {t.quoteButton} <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-center text-xs text-slate-400 mt-4">
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
}
