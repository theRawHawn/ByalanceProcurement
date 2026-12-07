import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { motion } from 'motion/react';
import { useLanguage, Language } from '../context/LanguageContext';
import { useState, ChangeEvent, FormEvent } from 'react';

const contactDoodleTooltips: Record<Language, {
  callWhatsapp: string;
  location: string;
  email: string;
  deadline: string;
  delivery: string;
  safe: string;
}> = {
  en: {
    callWhatsapp: "Call or WhatsApp Us",
    location: "JP Nagar, Bengaluru",
    email: "Email Us",
    deadline: "Never Miss a Deadline",
    delivery: "Doorstep Delivery Across India",
    safe: "Your Data is Safe"
  },
  hi: {
    callWhatsapp: "कॉल या व्हाट्सएप करें",
    location: "जेपी नगर, बेंगलुरु",
    email: "हमें ईमेल करें",
    deadline: "समय सीमा न चूकें",
    delivery: "पूरे भारत में डोरस्टेप डिलीवरी",
    safe: "आपका डेटा सुरक्षित है"
  },
  kn: {
    callWhatsapp: "ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ",
    location: "ಜೆಪಿ ನಗರ, ಬೆಂಗಳೂರು",
    email: "ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ",
    deadline: "ಗಡುವು ತಪ್ಪಿಸಿಕೊಳ್ಳಬೇಡಿ",
    delivery: "ಭಾರತದಾದ್ಯಂತ ಮನೆಬಾಗಿಲಿಗೆ ವಿತರಣೆ",
    safe: "ನಿಮ್ಮ ಡೇಟಾ ಸುರಕ್ಷಿತವಾಗಿದೆ"
  },
  te: {
    callWhatsapp: "కాల్ లేదా వాట్సాప్ చేయండి",
    location: "జెపి నగర్, బెంగళూరు",
    email: "మాకు ఈమెయిల్ చేయండి",
    deadline: "గడువును మిస్ అవ్వకండి",
    delivery: "భారతదేశవ్యాప్తంగా డోర్‌స్టెప్ డెలివరీ",
    safe: "మీ డేటా సురక్షితం"
  },
  mr: {
    callWhatsapp: "कॉल किंवा व्हॉट्सॲप करा",
    location: "जेपी नगर, बेंगळुरू",
    email: "आम्हाला ईमेल करा",
    deadline: "मुदत चुकवू नका",
    delivery: "भारतभर दारापर्यंत डिलिव्हरी",
    safe: "तुमचा डेटा सुरक्षित आहे"
  },
  ta: {
    callWhatsapp: "அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்",
    location: "ஜேபி நகர், பெங்களூரு",
    email: "மின்னஞ்சல் அனுப்பவும்",
    deadline: "கடைசி நாளை தவறவிடாதீர்கள்",
    delivery: "இந்தியா முழுவதும் வீட்டு வாசலில் விநியோகம்",
    safe: "உங்கள் தரவு பாதுகாப்பானது"
  }
};

export default function Contact() {
  const { language, t } = useLanguage();
  const tips = contactDoodleTooltips[language] || contactDoodleTooltips.en;
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    businessType: '',
    message: '',
    message_subject: '', // Invisible honeypot field
  });
  const [formStatus, setFormStatus] = useState('');
  const [errorDetail, setErrorDetail] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const contactInfo = [
    { icon: Phone, title: t.contact.phone, text: '+91 74062 96116, +91 96111 93492' },
    { icon: Mail, title: t.contact.email, text: 'contact@byalance.in' },
    { icon: MapPin, title: t.contact.location, text: (t.contact as any).locationAddress || '4th Phase, JP Nagar, Bengaluru, KA 560078' },
    { icon: Clock, title: t.common.businessHours, text: (t.common as any).businessHoursValue || 'Mon - Sat, 9:00 AM - 5:30 PM' },
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!dpdpConsent) {
      setConsentError(true);
      return;
    }
    setConsentError(false);
    setFormStatus('sending');
    setErrorDetail('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, dpdpConsent }),
      });
      if (response.ok) {
        setFormStatus('success');
        setDpdpConsent(false);
        setConsentError(false);
        setFormData({
          name: '',
          mobile: '',
          email: '',
          businessType: '',
          message: '',
          message_subject: '',
        });
      } else {
        // Log the actual server error so it's visible in browser DevTools → Console
        try {
          const errData = await response.json();
          console.error('[Byalance] Form submission error:', errData);
          setErrorDetail(errData.detail || errData.message || (t.contact as any).errorServerStatus || 'Server returned an error status.');
        } catch {
          setErrorDetail((t.contact as any).errorServerNoDesc || 'Server returned an error without a detailed description.');
        }
        setFormStatus('error');
      }
    } catch (error: any) {
      console.error('Network or client-side error:', error);
      setErrorDetail(error.message || (t.contact as any).errorNetwork || 'Network, offline, or browser connectivity issue.');
      setFormStatus('error');
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-zinc-50 overflow-hidden relative">
      {/* Contact Section - Full Background Doodles */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">

        {/* ── ROW 1: TOP ── */}
        {/* Mobile phone - edge left */}
        <div className="absolute left-[3.5%] top-[7%] hidden md:block animate-float-2 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.callWhatsapp}>
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none">
            <rect x="28" y="10" width="44" height="80" rx="8" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <line x1="28" y1="24" x2="72" y2="24" stroke="currentColor" strokeWidth="1.5" />
            <line x1="28" y1="76" x2="72" y2="76" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="50" cy="85" r="3.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="42" y1="17" x2="58" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <rect x="36" y="34" width="28" height="34" rx="3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        {/* Paper plane - inner left top */}
        <div className="absolute left-[22%] top-[7%] hidden lg:block animate-float-4 opacity-[0.08]" style={{animationDelay:'1.1s'}}>
          <svg viewBox="0 0 100 100" className="w-12 h-12 text-slate-700 fill-none">
            <path d="M12,50 L88,14 L60,88 L46,58 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <line x1="46" y1="58" x2="88" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M46,58 L52,74 L60,88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* Rupee coin - center top */}
        <div className="absolute left-[44%] top-[6%] hidden lg:block animate-float-3 opacity-[0.07]" style={{animationDelay:'0.5s'}}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="50" cy="50" r="29" stroke="currentColor" strokeWidth="1.5" />
            <text x="34" y="62" fontFamily="sans-serif" fontWeight="900" fontSize="28" fill="currentColor">₹</text>
          </svg>
        </div>
        {/* Chat bubble - inner right top */}
        <div className="absolute right-[21%] top-[7%] hidden lg:block animate-float-5 opacity-[0.08]" style={{animationDelay:'2.7s'}}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <path d="M18,16 L82,16 C85,16 88,19 88,22 L88,58 C88,61 85,64 82,64 L56,64 L44,82 L44,64 L18,64 C15,64 12,61 12,58 L12,22 C12,19 15,16 18,16 Z" stroke="currentColor" strokeWidth="2.5" fill="white" strokeLinejoin="round" />
            <line x1="28" y1="32" x2="72" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="28" y1="46" x2="62" y2="46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        {/* Location pin - edge right */}
        <div className="absolute right-[3.5%] top-[8%] hidden md:block animate-float-1 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.location}>
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none">
            <ellipse cx="50" cy="86" rx="18" ry="5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
            <path d="M50,14 C34,14 22,26 22,40 C22,58 50,84 50,84 C50,84 78,58 78,40 C78,26 66,14 50,14 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <circle cx="50" cy="40" r="11" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="40" r="4" fill="currentColor" />
          </svg>
        </div>

        {/* ── ROW 2: MIDDLE ── */}
        {/* Envelope - edge left */}
        <div className="absolute left-[3.5%] top-[42%] hidden md:block animate-float-1 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.email}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <rect x="12" y="26" width="76" height="54" rx="5" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <path d="M12,26 L50,56 L88,26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="12" y1="80" x2="36" y2="56" stroke="currentColor" strokeWidth="1.5" />
            <line x1="88" y1="80" x2="64" y2="56" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        {/* Clock - inner left mid */}
        <div className="absolute left-[24%] top-[44%] hidden lg:block animate-float-3 opacity-[0.08]" style={{animationDelay:'1.6s'}}>
          <svg viewBox="0 0 100 100" className="w-12 h-12 text-slate-700 fill-none">
            <circle cx="50" cy="52" r="34" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <line x1="50" y1="52" x2="50" y2="30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="50" y1="52" x2="66" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="38" y1="14" x2="46" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="62" y1="14" x2="54" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        {/* BOM / RFQ Quote Document - center mid (Procurement) */}
        <div className="absolute left-[43%] top-[45%] hidden lg:block animate-float-4 opacity-[0.08] rotate-2" style={{animationDelay:'0.8s'}}>
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none">
            <rect x="18" y="10" width="64" height="80" rx="4" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <text x="50" y="27" fontFamily="sans-serif" fontWeight="900" fontSize="9.5" fill="currentColor" textAnchor="middle">RFQ / BOM</text>
            <line x1="18" y1="33" x2="82" y2="33" stroke="currentColor" strokeWidth="1.5" />
            <rect x="25" y="42" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="40" y1="47" x2="73" y2="47" stroke="currentColor" strokeWidth="1.5" />
            <rect x="25" y="58" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="40" y1="63" x2="68" y2="63" stroke="currentColor" strokeWidth="1.5" />
            <rect x="25" y="74" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="40" y1="79" x2="71" y2="79" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        {/* Sealed Import Parcel Box - inner right mid (Procurement) */}
        <div className="absolute right-[22%] top-[43%] hidden lg:block animate-float-2 opacity-[0.08]" style={{animationDelay:'3.1s'}}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <path d="M18,32 L50,18 L82,32 L82,70 L50,84 L18,70 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <path d="M18,32 L50,46 L82,32" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <line x1="50" y1="46" x2="50" y2="84" stroke="currentColor" strokeWidth="2" />
            <path d="M34,25 L66,39" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="57" y="54" width="18" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        {/* Calendar - edge right */}
        <div className="absolute right-[3.5%] top-[40%] hidden md:block animate-float-5 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.deadline}>
          <svg viewBox="0 0 100 100" className="w-14 h-14 text-slate-700 fill-none">
            <rect x="16" y="24" width="68" height="58" rx="6" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <line x1="16" y1="42" x2="84" y2="42" stroke="currentColor" strokeWidth="2" />
            <line x1="34" y1="14" x2="34" y2="34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="66" y1="14" x2="66" y2="34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="57" r="4" fill="currentColor" />
            <circle cx="50" cy="57" r="4" fill="currentColor" />
            <circle cx="68" cy="57" r="4" fill="currentColor" />
            <circle cx="32" cy="72" r="4" fill="currentColor" />
            <circle cx="50" cy="72" r="4" fill="currentColor" />
          </svg>
        </div>

        {/* ── ROW 3: BOTTOM ── */}
        {/* Express Delivery Van - edge left (Procurement) */}
        <div className="absolute left-[3.5%] bottom-[7%] hidden md:block animate-float-4 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.delivery}>
          <svg viewBox="0 0 120 80" className="w-20 h-14 text-slate-700 fill-none">
            <rect x="10" y="18" width="62" height="40" rx="4" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <path d="M72,30 L96,30 L108,44 L108,58 L72,58 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="white" />
            <path d="M78,36 L93,36 L100,44 L78,44 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="32" cy="62" r="9" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <circle cx="90" cy="62" r="9" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <line x1="22" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="22" y1="42" x2="46" y2="42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>
        {/* Form 16 - inner left bottom (Accounting) */}
        <div className="absolute left-[22%] bottom-[7%] hidden lg:block animate-float-2 opacity-[0.08]" style={{animationDelay:'2.5s'}}>
          <svg viewBox="0 0 100 100" className="w-12 h-12 text-slate-700 fill-none">
            <rect x="18" y="10" width="64" height="80" rx="4" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <text x="22" y="27" fontFamily="sans-serif" fontWeight="900" fontSize="9" fill="currentColor">FORM 16</text>
            <line x1="18" y1="33" x2="82" y2="33" stroke="currentColor" strokeWidth="1.5" />
            <line x1="26" y1="44" x2="74" y2="44" stroke="currentColor" strokeWidth="1.5" />
            <line x1="26" y1="54" x2="74" y2="54" stroke="currentColor" strokeWidth="1.5" />
            <line x1="26" y1="64" x2="60" y2="64" stroke="currentColor" strokeWidth="1.5" />
            <line x1="26" y1="74" x2="68" y2="74" stroke="currentColor" strokeWidth="1.5" />
            <path d="M28,82 L33,87 L44,76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* Customs Cleared Stamp - inner right bottom (Procurement) */}
        <div className="absolute right-[22%] bottom-[7%] hidden lg:block animate-float-3 opacity-[0.08]" style={{animationDelay:'0.9s'}}>
          <svg viewBox="0 0 100 100" className="w-13 h-13 text-slate-700 fill-none">
            <circle cx="50" cy="50" r="34" stroke="currentColor" strokeWidth="2.2" strokeDasharray="5 3" fill="white" />
            <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="1.5" />
            <rect x="18" y="40" width="64" height="20" rx="3" stroke="currentColor" strokeWidth="2" fill="white" transform="rotate(-8 50 50)" />
            <text x="50" y="53" fontFamily="sans-serif" fontWeight="900" fontSize="9.5" fill="currentColor" textAnchor="middle" transform="rotate(-8 50 50)">CLEARED</text>
          </svg>
        </div>
        {/* Safe/vault - edge right */}
        <div className="absolute right-[3.5%] bottom-[7%] hidden md:block animate-float-1 opacity-[0.13] hover:opacity-[0.35] transition-opacity duration-300 pointer-events-auto cursor-pointer" title={tips.safe}>
          <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none">
            <rect x="14" y="12" width="72" height="72" rx="5" stroke="currentColor" strokeWidth="2.5" fill="white" />
            <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="2" />
            <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="2" />
            <line x1="50" y1="32" x2="50" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="58" x2="50" y2="68" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="32" y1="50" x2="42" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="58" y1="50" x2="68" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="14" y1="80" x2="86" y2="80" stroke="currentColor" strokeWidth="1.5" />
            <rect x="72" y="45" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="2" fill="white" />
          </svg>
        </div>

      </div>
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-600 mb-4 md:mb-6">{t.contact.badge}</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-6 md:mb-8 leading-tight">{t.contact.title}</h3>
            <p className="text-slate-600 text-base md:text-lg mb-8 md:mb-12 font-medium leading-relaxed max-w-md">
              {t.contact.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-10">
              {contactInfo.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white border border-slate-100 rounded-2xl flex items-center justify-center shadow-sm text-indigo-600">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">{item.title}</h4>
                    <div className="text-slate-900 font-bold text-sm leading-relaxed">
                      {item.text.split(', ').map((line, idx) => (
                        <div key={idx}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16 p-6 sm:p-10 bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-xl shadow-slate-200 border border-slate-100 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 text-slate-500 group-hover:scale-110 transition-transform">
                <WhatsAppIcon className="w-32 h-32" />
              </div>
              <h3 className="text-xl font-display font-bold mb-4 relative z-10 text-slate-900">{t.common.instantResponse}</h3>
              <p className="text-slate-600 mb-8 text-sm relative z-10 max-w-xs">{t.common.whatsappDesk}</p>
              <a
                href="https://wa.me/917406296116"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-3.5 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-green-600 transition-all shadow-lg shadow-green-500/20 relative z-10"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t.common.messageNow}</span>
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-6 sm:p-10 md:p-14 rounded-[2rem] sm:rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-50"
          >
            <h3 className="text-2xl font-display font-bold mb-10 text-slate-900">{t.contact.formTitle}</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Anti-spam honeypot field - completely hidden from human users */}
              <div className="hidden sr-only absolute opacity-0 pointer-events-none" aria-hidden="true">
                <label htmlFor="message_subject">Do not fill this field if you are human</label>
                <input
                  id="message_subject"
                  type="text"
                  name="message_subject"
                  value={formData.message_subject}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">{t.contact.name} *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} maxLength={120} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all outline-none font-medium text-slate-900" placeholder={t.common.enterName} required />
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">{t.common.mobileNumber} *</label>
                  <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} minLength={6} maxLength={25} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all outline-none font-medium text-slate-900" placeholder={t.common.enterMobile} required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">{t.contact.emailLabel} *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} maxLength={254} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all outline-none font-medium text-slate-900" placeholder={t.common.enterEmail} required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">{t.common.businessType}</label>
                <div className="relative">
                  <select name="businessType" value={formData.businessType} onChange={handleChange} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all outline-none appearance-none font-medium text-slate-900">
                    <option value="" disabled>{t.common.selectBusinessType}</option>
                    {t.common.businessTypes.map((type: string) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <Send size={14} className="rotate-90" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 ml-1">{t.contact.message}</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows={4} maxLength={2000} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all outline-none resize-none font-medium text-slate-900" placeholder={t.common.accountingNeeds}></textarea>
              </div>

              <div
                className={`flex items-start gap-2.5 p-3 rounded-2xl border transition-all ${
                  consentError
                    ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/30'
                    : 'bg-slate-50 border-slate-100'
                }`}
              >
                <input
                  id="dpdp-consent"
                  name="dpdpConsent"
                  type="checkbox"
                  checked={dpdpConsent}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setDpdpConsent(checked);
                    if (checked) setConsentError(false);
                  }}
                  className={`mt-0.5 h-4 w-4 shrink-0 rounded cursor-pointer accent-indigo-600 transition-all ${
                    consentError
                      ? 'border-rose-500 ring-2 ring-rose-500 ring-offset-1'
                      : 'border-slate-300 text-indigo-600 focus:ring-indigo-600'
                  }`}
                />
                <label htmlFor="dpdp-consent" className="text-[11px] leading-snug text-slate-600 font-medium cursor-pointer select-none">
                  {t.contact.dpdpConsentBefore}
                  <Link
                    to="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 font-semibold underline hover:text-indigo-700"
                  >
                    {t.contact.dpdpPrivacyLink}
                  </Link>
                  {t.contact.dpdpConsentAfter} <span className="text-rose-500 font-bold">*</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={formStatus === 'sending'}
                aria-disabled={!dpdpConsent}
                onClick={() => {
                  if (!dpdpConsent) setConsentError(true);
                }}
                className={`w-full py-5 rounded-2xl font-bold uppercase text-[11px] tracking-[0.3em] transition-all flex items-center justify-center gap-3 ${
                  dpdpConsent
                    ? 'bg-indigo-600 text-white hover:bg-slate-900 shadow-xl shadow-indigo-100 cursor-pointer'
                    : 'bg-slate-300 text-slate-500 hover:bg-slate-300 shadow-none cursor-not-allowed'
                }`}
              >
                {formStatus === 'sending' ? ((t.contact as any).sending || 'Sending...') : t.contact.send}
              </button>
              {formStatus === 'success' && (
                <p className="text-emerald-600 text-center font-semibold text-sm bg-emerald-50 py-3 px-4 rounded-xl border border-emerald-100 animate-fade-in">
                  {(t.contact as any).successMessage || 'Form submitted successfully! We will get back to you soon.'}
                </p>
              )}
              {formStatus === 'error' && (
                <div className="text-rose-600 text-center text-xs bg-rose-50 py-4 px-5 rounded-xl border border-rose-100 space-y-2 animate-fade-in">
                  <p className="font-bold uppercase tracking-wider">{(t.contact as any).errorTitle || 'Submission Failed'}</p>
                  <p className="opacity-90 leading-relaxed font-medium break-all">{errorDetail}</p>
                  <p className="text-[10px] text-slate-500 font-normal mt-2 leading-relaxed">
                    {(t.contact as any).errorHint || 'Please try again after sometime.'}
                  </p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
