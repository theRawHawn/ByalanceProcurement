import React from 'react';
import { motion } from 'motion/react';
import { UserPlus, FileUp, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useLanguage, Language } from '../context/LanguageContext';

const processContent: Record<Language, {
  badge: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  steps: Array<{
    title: string;
    description: string;
  }>;
}> = {
  en: {
    badge: 'Our Process',
    stepLabel: 'Step',
    title: 'How We Work',
    subtitle: 'A streamlined workflow built for Global Procurement, Import Compliance, and ongoing Accounting, Tax, Payroll & EOR operations.',
    steps: [
      {
        title: 'Share Requirements or Onboard',
        description: 'Send a product link or BOM for global procurement, or onboard in 10 minutes with a dedicated specialist for accounting, tax, payroll, or EOR.'
      },
      {
        title: 'Sourcing, Docs & Customs Setup',
        description: 'We arrange landed-cost INR quotes, supplier forex, and customs paperwork, or collect monthly invoices, bank statements, and payroll data.'
      },
      {
        title: 'Compliance & Quality Verification',
        description: 'Our team verifies HSN codes, ICEGATE clearances, and supplier compliance alongside ledger checks, GSTR-2B matching, and TDS accuracy.'
      },
      {
        title: 'Doorstep Delivery & Timely Filings',
        description: 'Receive imported goods at your door with a compliant GST Tax Invoice, plus on-time GST, TDS, ITR filings, payroll, and EOR execution.'
      }
    ]
  },
  hi: {
    badge: 'हमारी प्रक्रिया',
    stepLabel: 'चरण',
    title: 'हम कैसे काम करते हैं',
    subtitle: 'ग्लोबल प्रोक्योरमेंट, इम्पोर्ट अनुपालन और नियमित अकाउंटिंग, टैक्स, पेरोल व EOR संचालन के लिए एक सुव्यवस्थित कार्यप्रणाली।',
    steps: [
      {
        title: 'आवश्यकता साझा करें या ऑनबोर्ड हों',
        description: 'वैश्विक खरीद के लिए उत्पाद लिंक या BOM भेजें, या अकाउंटिंग, टैक्स, पेरोल या EOR के लिए समर्पित विशेषज्ञ के साथ 10 मिनट में जुड़ें।'
      },
      {
        title: 'सोर्सिंग, दस्तावेज और कस्टम्स सेटअप',
        description: 'हम INR में लैंडेड कोटेशन, विदेशी मुद्रा भुगतान और कस्टम कागजात संभालते हैं, या मासिक चालान, बैंक स्टेटमेंट और पेरोल डेटा एकत्र करते हैं।'
      },
      {
        title: 'अनुपालन और गुणवत्ता सत्यापन',
        description: 'हमारी टीम लेजर जांच, GSTR-2B मिलान और टीडीएस सटीकता के साथ HSN कोड, ICEGATE क्लीयरेंस और सप्लायर अनुपालन की जांच करती है।'
      },
      {
        title: 'डोरस्टेप डिलीवरी और समय पर फाइलिंग',
        description: 'वैध GST टैक्स चालान के साथ दरवाजे पर आयातित सामान प्राप्त करें, साथ ही समय पर GST, TDS, ITR फाइलिंग, पेरोल और EOR निष्पादन पाएं।'
      }
    ]
  },
  kn: {
    badge: 'ನಮ್ಮ ಪ್ರಕ್ರಿಯೆ',
    stepLabel: 'ಹಂತ',
    title: 'ನಮ್ಮ ಕೆಲಸದ ವಿಧಾನ',
    subtitle: 'ಜಾಗತಿಕ ಖರೀದಿ (Procurement), ಆಮದು ಅನುಸರಣೆ ಮತ್ತು ನಿಯಮಿತ ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ, ಪೇರೋಲ್ ಹಾಗೂ EOR ಸೇವೆಗಳಿಗಾಗಿ ಸುಗಮ ಕಾರ್ಯವಿಧಾನ.',
    steps: [
      {
        title: 'ಅಗತ್ಯಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಆನ್‌ಬೋರ್ಡ್ ಆಗಿ',
        description: 'ಜಾಗತಿಕ ಖರೀದಿಗಾಗಿ ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಅಥವಾ BOM ಕಳುಹಿಸಿ, ಅಥವಾ ಅಕೌಂಟಿಂಗ್, ತೆರಿಗೆ, ಪೇರೋಲ್ ಮತ್ತು EOR ಗಾಗಿ 10 ನಿಮಿಷಗಳಲ್ಲಿ ತಜ್ಞರೊಂದಿಗೆ ಸೇರಿಕೊಳ್ಳಿ.'
      },
      {
        title: 'ಸೋರ್ಸಿಂಗ್, ದಾಖಲೆ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ಸಿದ್ಧತೆ',
        description: 'ನಾವು INR ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್, ಫೊರೆಕ್ಸ್ ಪಾವತಿ ಮತ್ತು ಕಸ್ಟಮ್ಸ್ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತೇವೆ, ಅಥವಾ ಮಾಸಿಕ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು, ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್‌ಗಳು ಮತ್ತು ಪೇರೋಲ್ ಡೇಟಾ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ.'
      },
      {
        title: 'ಅನುಸರಣೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ',
        description: 'ನಮ್ಮ ತಂಡವು ಲೆಡ್ಜರ್ ಪರಿಶೀಲನೆ, GSTR-2B ಹೊಂದಾಣಿಕೆ ಮತ್ತು TDS ನಿಖರತೆಯೊಂದಿಗೆ HSN ಕೋಡ್‌ಗಳು, ICEGATE ಅನುಮೋದನೆ ಹಾಗೂ ಪೂರೈಕೆದಾರರ ಅನುಸರಣೆಯನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.'
      },
      {
        title: 'ಮನೆಬಾಗಿಲಿಗೆ ವಿತರಣೆ ಮತ್ತು ಸಕಾಲಿಕ ಫೈಲಿಂಗ್',
        description: 'ಮಾನ್ಯ GST ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಬಾಗಿಲಿಗೆ ಆಮದು ಸರಕು ಪಡೆಯಿರಿ, ಜೊತೆಗೆ ಸಕಾಲಿಕ GST, TDS, ITR ಫೈಲಿಂಗ್, ಪೇರೋಲ್ ಮತ್ತು EOR ಸೇವೆ ಪಡೆಯಿರಿ.'
      }
    ]
  },
  te: {
    badge: 'మా ప్రక్రియ',
    stepLabel: 'దశ',
    title: 'మేము ఎలా పని చేస్తాం',
    subtitle: 'గ్లోబల్ ప్రోక్యూర్మెంట్, దిగుమతి సమ్మతి మరియు రెగ్యులర్ అకౌంటింగ్, ట్యాక్స్, పేరోల్ & EOR సేవల కోసం సులభమైన ప్రక్రియ.',
    steps: [
      {
        title: 'వివరాలు పంపండి లేదా ఆన్‌బోర్డ్ అవ్వండి',
        description: 'గ్లోబల్ ప్రోక్యూర్మెంట్ కోసం ప్రొడక్ట్ లింక్ లేదా BOM పంపండి, లేదా అకౌంటింగ్, ట్యాక్స్, పేరోల్ మరియు EOR కోసం 10 నిమిషాల్లో చేరండి.'
      },
      {
        title: 'సోర్సింగ్, డాక్యుమెంట్లు & కస్టమ్స్ ఏర్పాట్లు',
        description: 'మేము INR ల్యాండెడ్ కోట్, ఫారెక్స్ చెల్లింపులు మరియు కస్టమ్స్ పత్రాలను సిద్ధం చేస్తాము, లేదా నెలవారీ ఇన్వాయిస్‌లు, బ్యాంక్ స్టేట్‌మెంట్‌లు మరియు పేరోల్ డేటా సేకరిస్తాము.'
      },
      {
        title: 'సమ్మతి & నాణ్యత పరిశీలన',
        description: 'మా బృందం లెడ్జర్ తనిఖీలు, GSTR-2B మ్యాచింగ్ మరియు TDS ఖచ్చితత్వంతో పాటు HSN కోడ్‌లు, ICEGATE క్లియరెన్స్ మరియు సరఫరాదారు సమ్మతిని సరిచూస్తుంది.'
      },
      {
        title: 'డోర్‌స్టెప్ డెలివరీ & సమయానుకూల ఫైలింగ్',
        description: 'చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో మీ వద్దకే దిగుమతి వస్తువులు పొందండి, అలాగే సకాలంలో GST, TDS, ITR, పేరోల్ & EOR సేవలు పొందండి.'
      }
    ]
  },
  mr: {
    badge: 'आमची प्रक्रिया',
    stepLabel: 'टप्पा',
    title: 'आम्ही कसे काम करतो',
    subtitle: 'ग्लोबल प्रोक्युअरमेंट, आयात अनुपालन आणि नियमित अकाउंटिंग, टॅक्स, पेरोल व EOR कामकाजासाठी एक सुलभ कार्यपद्धती.',
    steps: [
      {
        title: 'गरजा शेअर करा किंवा ऑनबोर्ड व्हा',
        description: 'जागतिक खरेदीसाठी उत्पादनाची लिंक किंवा BOM पाठवा, किंवा अकाउंटिंग, टॅक्स, पेरोल आणि EOR साठी समर्पित तज्ञासह 10 मिनिटांत जोडून घ्या.'
      },
      {
        title: 'सोर्सिंग, कागदपत्रे आणि कस्टम्स तयारी',
        description: 'आम्ही INR लँडेड कोट, फॉरेक्स पेमेंट आणि कस्टम्स कागदपत्रे हाताळतो, किंवा मासिक बिले, बँक स्टेटमेंट व पेरोल डेटा संकलित करतो.'
      },
      {
        title: 'अनुपालन आणि गुणवत्ता पडताळणी',
        description: 'आमची टीम खाते तपासणी, GSTR-2B जुळणी आणि TDS अचूकतेसोबत HSN कोड्स, ICEGATE क्लिअरन्स आणि पुरवठादार अनुपालनाची खात्री करते.'
      },
      {
        title: 'दारात डिलिव्हरी आणि वेळेवर फायलिंग',
        description: 'वैध GST टॅक्स इनव्हॉइससह दारात आयात माल मिळवा, तसेच वेळेवर GST, TDS, ITR फायलिंग, पेरोल आणि EOR सेवा मिळवा.'
      }
    ]
  },
  ta: {
    badge: 'எங்கள் செயல்முறை',
    stepLabel: 'படி',
    title: 'நாங்கள் செயல்படும் விதம்',
    subtitle: 'உலகளாவிய கொள்முதல், இறக்குமதி இணக்கம் மற்றும் வழக்கமான கணக்கியல், வரி, பேரோல் & EOR செயல்பாடுகளுக்கான எளிய செயல்முறை.',
    steps: [
      {
        title: 'தேவைகளைப் பகிரவும் அல்லது இணையவும்',
        description: 'உலகளாவிய கொள்முதலுக்கு தயாரிப்பு லிங்க் அல்லது BOM அனுப்புங்கள், அல்லது கணக்கியல், வரி, பேரோல், EOR-க்கு 10 நிமிடங்களில் இணையுங்கள்.'
      },
      {
        title: 'சோர்சிங், ஆவணங்கள் & சுங்க ஏற்பாடு',
        description: 'நாங்கள் INR லேண்டட் விலை, அந்நிய செலாவணி மற்றும் சுங்க ஆவணங்களைக் கையாளுகிறோம், அல்லது மாதாந்திர இன்வாய்ஸ்கள், வங்கி அறிக்கைகள் மற்றும் பேரோல் தரவைப் பெறுகிறோம்.'
      },
      {
        title: 'இணக்கம் மற்றும் தரச் சரிபார்ப்பு',
        description: 'எங்கள் குழு கணக்குப் பதிவுகள், GSTR-2B பொருத்தம், TDS துல்லியத்துடன் HSN குறியீடுகள், ICEGATE அனுமதி மற்றும் சப்ளையர் இணக்கத்தைச் சரிபார்க்கிறது.'
      },
      {
        title: 'வீட்டு விநியோகம் & சரியான நேர தாக்கல்',
        description: 'செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் இறக்குமதிப் பொருட்களைப் பெறுங்கள், மேலும் சரியான நேரத்தில் GST, TDS, ITR, பேரோல் & EOR சேவைகளைப் பெறுங்கள்.'
      }
    ]
  }
};

export default function Process() {
  const { language } = useLanguage();
  const currentLang: Language = (processContent[language] ? language : 'en') as Language;
  const content = processContent[currentLang] || processContent.en;

  const icons = [UserPlus, FileUp, ShieldAlert, CheckCircle2];
  const colors = [
    { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', hoverBorder: 'hover:border-blue-300' },
    { text: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', hoverBorder: 'hover:border-indigo-300' },
    { text: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-100', hoverBorder: 'hover:border-sky-300' },
    { text: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100', hoverBorder: 'hover:border-teal-300' },
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Absolute vectors for engineering-free craft feeling */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Floating circles */}
        <div className="absolute left-[5%] top-[15%] w-72 h-72 rounded-full bg-blue-100/20 blur-3xl animate-float-3"></div>
        <div className="absolute right-[5%] bottom-[15%] w-72 h-72 rounded-full bg-teal-100/20 blur-3xl animate-float-4" style={{ animationDelay: '1s' }}></div>
        
        {/* Decorative Line Doodles */}
        <div className="absolute left-[15%] top-[50%] opacity-[0.05] hidden xl:block">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
            <path d="M10,80 C50,20 150,180 190,40" stroke="currentColor" strokeWidth="3" className="text-slate-800" strokeDasharray="5 5" />
          </svg>
        </div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-blue-50 text-blue-600 border border-blue-100 mb-4"
          >
            {content.badge}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6 tracking-tight"
          >
            {content.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-zinc-600 text-lg leading-relaxed font-normal"
          >
            {content.subtitle}
          </motion.p>
        </div>

        {/* Process Roadmap Card System */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line for large screens */}
          <div className="hidden lg:block absolute top-[2.75rem] left-[10%] right-[10%] h-[2px] bg-slate-200 z-0"></div>

          {content.steps.map((step, index) => {
            const Icon = icons[index] || CheckCircle2;
            const style = colors[index] || colors[0];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`group relative flex flex-col items-start bg-white border border-slate-100/80 rounded-3xl p-8 shadow-md hover:shadow-xl ${style.hoverBorder} transition-all duration-300 z-10`}
              >
                {/* Step indicator pill */}
                <div className="absolute top-4 right-4 text-xs font-mono font-bold px-2.5 py-1 bg-slate-50 text-slate-400 border border-slate-100/60 rounded-full">
                  {content.stepLabel} 0{index + 1}
                </div>

                {/* Animated and styled icon container */}
                <div className={`w-14 h-14 ${style.bg} ${style.text} border ${style.border} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                  <Icon size={24} strokeWidth={2.2} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-500 font-medium text-xs md:text-sm leading-relaxed">
                  {step.description}
                </p>

                {/* Subtle bottom indicator */}
                <div className="mt-6 w-8 h-1 bg-slate-100 group-hover:w-16 group-hover:bg-blue-600 transition-all duration-300 rounded-full"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
