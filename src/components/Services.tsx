import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calculator, FileText, Landmark, Users, Receipt, ShieldCheck, 
  Globe, ArrowRight, CheckCircle2, 
  ExternalLink, ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const [mobileExpandedIndex, setMobileExpandedIndex] = useState<number | null>(0);

  // 0: Procurement, 1: Accounting, 2: ITR, 3: GST, 4: TDS, 5: Payroll, 6: EOR
  const serviceIcons = [Globe, Calculator, FileText, Landmark, Receipt, Users, ShieldCheck];
  const serviceLinks = [
    '/services/procurement-import-compliance',
    '/services/accounting-bookkeeping',
    '/services/itr-services',
    '/services/gst-services',
    '/services/tds-services',
    '/services/payroll-processing',
    '/services/eor-services-india'
  ];

  const serviceStyles = [
    {
      themeColor: 'amber',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
      activeTabBg: 'bg-amber-50/90 border-amber-500 text-amber-950 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/25',
      accentBorder: 'border-amber-500',
      iconBg: 'bg-amber-100 text-amber-800',
      btnPrimary: 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-200',
      tagBg: 'bg-amber-50 text-amber-800 border-amber-100',
      dotBg: 'bg-amber-600',
      expandedCard: 'bg-amber-50/60 border-amber-500 shadow-[0_16px_36px_-10px_rgba(217,119,6,0.28)] ring-4 ring-amber-500/15',
      mobileCard: 'bg-white border-amber-500 shadow-lg shadow-amber-950/[0.06]',
      mobileHeader: 'bg-amber-50/75 border-b border-amber-200/70',
      accentBar: 'bg-amber-500',
      expandedHeader: 'bg-gradient-to-r from-amber-100/90 via-amber-50/80 to-amber-50/40',
      expandedIcon: 'bg-amber-600 text-white shadow-md shadow-amber-600/30',
      expandedChevron: 'bg-amber-600 text-white shadow-sm',
      drawerDivider: 'border-amber-200/90',
      drawerBg: 'bg-gradient-to-b from-amber-50/75 to-white',
      deliverablesBox: 'bg-white border-amber-200 shadow-sm',
      deliverablesTitle: 'text-amber-800',
      deliverablesIcon: 'text-amber-600',
      desktopStage: 'border-amber-300/90 shadow-xl shadow-amber-500/10 bg-gradient-to-br from-amber-50/50 via-white to-white',
      accentText: 'text-amber-700 hover:text-amber-900',
      accentArrow: 'text-amber-600',
    },
    {
      themeColor: 'blue',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      activeTabBg: 'bg-blue-50/90 border-blue-500 text-blue-950 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/25',
      accentBorder: 'border-blue-500',
      iconBg: 'bg-blue-100 text-blue-700',
      btnPrimary: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200',
      tagBg: 'bg-blue-50 text-blue-700 border-blue-100',
      dotBg: 'bg-blue-600',
      expandedCard: 'bg-blue-50/60 border-blue-500 shadow-[0_16px_36px_-10px_rgba(37,99,235,0.25)] ring-4 ring-blue-500/15',
      mobileCard: 'bg-white border-blue-500 shadow-lg shadow-blue-950/[0.06]',
      mobileHeader: 'bg-blue-50/75 border-b border-blue-200/70',
      accentBar: 'bg-blue-600',
      expandedHeader: 'bg-gradient-to-r from-blue-100/90 via-blue-50/80 to-blue-50/40',
      expandedIcon: 'bg-blue-600 text-white shadow-md shadow-blue-600/30',
      expandedChevron: 'bg-blue-600 text-white shadow-sm',
      drawerDivider: 'border-blue-200/90',
      drawerBg: 'bg-gradient-to-b from-blue-50/75 to-white',
      deliverablesBox: 'bg-white border-blue-200 shadow-sm',
      deliverablesTitle: 'text-blue-800',
      deliverablesIcon: 'text-blue-600',
      desktopStage: 'border-blue-300/90 shadow-xl shadow-blue-500/10 bg-gradient-to-br from-blue-50/50 via-white to-white',
      accentText: 'text-blue-700 hover:text-blue-900',
      accentArrow: 'text-blue-600',
    },
    {
      themeColor: 'indigo',
      badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      activeTabBg: 'bg-indigo-50/90 border-indigo-500 text-indigo-950 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/25',
      accentBorder: 'border-indigo-500',
      iconBg: 'bg-indigo-100 text-indigo-700',
      btnPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200',
      tagBg: 'bg-indigo-50 text-indigo-700 border-indigo-100',
      dotBg: 'bg-indigo-600',
      expandedCard: 'bg-indigo-50/60 border-indigo-500 shadow-[0_16px_36px_-10px_rgba(79,70,229,0.25)] ring-4 ring-indigo-500/15',
      mobileCard: 'bg-white border-indigo-500 shadow-lg shadow-indigo-950/[0.06]',
      mobileHeader: 'bg-indigo-50/75 border-b border-indigo-200/70',
      accentBar: 'bg-indigo-600',
      expandedHeader: 'bg-gradient-to-r from-indigo-100/90 via-indigo-50/80 to-indigo-50/40',
      expandedIcon: 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30',
      expandedChevron: 'bg-indigo-600 text-white shadow-sm',
      drawerDivider: 'border-indigo-200/90',
      drawerBg: 'bg-gradient-to-b from-indigo-50/75 to-white',
      deliverablesBox: 'bg-white border-indigo-200 shadow-sm',
      deliverablesTitle: 'text-indigo-800',
      deliverablesIcon: 'text-indigo-600',
      desktopStage: 'border-indigo-300/90 shadow-xl shadow-indigo-500/10 bg-gradient-to-br from-indigo-50/50 via-white to-white',
      accentText: 'text-indigo-700 hover:text-indigo-900',
      accentArrow: 'text-indigo-600',
    },
    {
      themeColor: 'sky',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      activeTabBg: 'bg-sky-50/90 border-sky-500 text-sky-950 shadow-lg shadow-sky-500/10 ring-1 ring-sky-500/25',
      accentBorder: 'border-sky-500',
      iconBg: 'bg-sky-100 text-sky-700',
      btnPrimary: 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-200',
      tagBg: 'bg-sky-50 text-sky-700 border-sky-100',
      dotBg: 'bg-sky-600',
      expandedCard: 'bg-sky-50/60 border-sky-500 shadow-[0_16px_36px_-10px_rgba(2,132,199,0.25)] ring-4 ring-sky-500/15',
      mobileCard: 'bg-white border-sky-500 shadow-lg shadow-sky-950/[0.06]',
      mobileHeader: 'bg-sky-50/75 border-b border-sky-200/70',
      accentBar: 'bg-sky-600',
      expandedHeader: 'bg-gradient-to-r from-sky-100/90 via-sky-50/80 to-sky-50/40',
      expandedIcon: 'bg-sky-600 text-white shadow-md shadow-sky-600/30',
      expandedChevron: 'bg-sky-600 text-white shadow-sm',
      drawerDivider: 'border-sky-200/90',
      drawerBg: 'bg-gradient-to-b from-sky-50/75 to-white',
      deliverablesBox: 'bg-white border-sky-200 shadow-sm',
      deliverablesTitle: 'text-sky-800',
      deliverablesIcon: 'text-sky-600',
      desktopStage: 'border-sky-300/90 shadow-xl shadow-sky-500/10 bg-gradient-to-br from-sky-50/50 via-white to-white',
      accentText: 'text-sky-700 hover:text-sky-900',
      accentArrow: 'text-sky-600',
    },
    {
      themeColor: 'teal',
      badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
      activeTabBg: 'bg-teal-50/90 border-teal-500 text-teal-950 shadow-lg shadow-teal-500/10 ring-1 ring-teal-500/25',
      accentBorder: 'border-teal-500',
      iconBg: 'bg-teal-100 text-teal-700',
      btnPrimary: 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-200',
      tagBg: 'bg-teal-50 text-teal-700 border-teal-100',
      dotBg: 'bg-teal-600',
      expandedCard: 'bg-teal-50/60 border-teal-500 shadow-[0_16px_36px_-10px_rgba(13,148,136,0.25)] ring-4 ring-teal-500/15',
      mobileCard: 'bg-white border-teal-500 shadow-lg shadow-teal-950/[0.06]',
      mobileHeader: 'bg-teal-50/75 border-b border-teal-200/70',
      accentBar: 'bg-teal-600',
      expandedHeader: 'bg-gradient-to-r from-teal-100/90 via-teal-50/80 to-teal-50/40',
      expandedIcon: 'bg-teal-600 text-white shadow-md shadow-teal-600/30',
      expandedChevron: 'bg-teal-600 text-white shadow-sm',
      drawerDivider: 'border-teal-200/90',
      drawerBg: 'bg-gradient-to-b from-teal-50/75 to-white',
      deliverablesBox: 'bg-white border-teal-200 shadow-sm',
      deliverablesTitle: 'text-teal-800',
      deliverablesIcon: 'text-teal-600',
      desktopStage: 'border-teal-300/90 shadow-xl shadow-teal-500/10 bg-gradient-to-br from-teal-50/50 via-white to-white',
      accentText: 'text-teal-700 hover:text-teal-900',
      accentArrow: 'text-teal-600',
    },
    {
      themeColor: 'violet',
      badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
      activeTabBg: 'bg-violet-50/90 border-violet-500 text-violet-950 shadow-lg shadow-violet-500/10 ring-1 ring-violet-500/25',
      accentBorder: 'border-violet-500',
      iconBg: 'bg-violet-100 text-violet-700',
      btnPrimary: 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-200',
      tagBg: 'bg-violet-50 text-violet-700 border-violet-100',
      dotBg: 'bg-violet-600',
      expandedCard: 'bg-violet-50/60 border-violet-500 shadow-[0_16px_36px_-10px_rgba(124,58,237,0.25)] ring-4 ring-violet-500/15',
      mobileCard: 'bg-white border-violet-500 shadow-lg shadow-violet-950/[0.06]',
      mobileHeader: 'bg-violet-50/75 border-b border-violet-200/70',
      accentBar: 'bg-violet-600',
      expandedHeader: 'bg-gradient-to-r from-violet-100/90 via-violet-50/80 to-violet-50/40',
      expandedIcon: 'bg-violet-600 text-white shadow-md shadow-violet-600/30',
      expandedChevron: 'bg-violet-600 text-white shadow-sm',
      drawerDivider: 'border-violet-200/90',
      drawerBg: 'bg-gradient-to-b from-violet-50/75 to-white',
      deliverablesBox: 'bg-white border-violet-200 shadow-sm',
      deliverablesTitle: 'text-violet-800',
      deliverablesIcon: 'text-violet-600',
      desktopStage: 'border-violet-300/90 shadow-xl shadow-violet-500/10 bg-gradient-to-br from-violet-50/50 via-white to-white',
      accentText: 'text-violet-700 hover:text-violet-900',
      accentArrow: 'text-violet-600',
    },
    {
      themeColor: 'emerald',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      activeTabBg: 'bg-emerald-50/90 border-emerald-500 text-emerald-950 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/25',
      accentBorder: 'border-emerald-500',
      iconBg: 'bg-emerald-100 text-emerald-700',
      btnPrimary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200',
      tagBg: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      dotBg: 'bg-emerald-600',
      expandedCard: 'bg-emerald-50/60 border-emerald-500 shadow-[0_16px_36px_-10px_rgba(5,150,105,0.25)] ring-4 ring-emerald-500/15',
      mobileCard: 'bg-white border-emerald-500 shadow-lg shadow-emerald-950/[0.06]',
      mobileHeader: 'bg-emerald-50/75 border-b border-emerald-200/70',
      accentBar: 'bg-emerald-600',
      expandedHeader: 'bg-gradient-to-r from-emerald-100/90 via-emerald-50/80 to-emerald-50/40',
      expandedIcon: 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30',
      expandedChevron: 'bg-emerald-600 text-white shadow-sm',
      drawerDivider: 'border-emerald-200/90',
      drawerBg: 'bg-gradient-to-b from-emerald-50/75 to-white',
      deliverablesBox: 'bg-white border-emerald-200 shadow-sm',
      deliverablesTitle: 'text-emerald-800',
      deliverablesIcon: 'text-emerald-600',
      desktopStage: 'border-emerald-300/90 shadow-xl shadow-emerald-500/10 bg-gradient-to-br from-emerald-50/50 via-white to-white',
      accentText: 'text-emerald-700 hover:text-emerald-900',
      accentArrow: 'text-emerald-600',
    }
  ];

  const allServices = t.services.items || [];
  const activeService = allServices[activeTab] || allServices[0];
  const activeStyle = serviceStyles[activeTab] || serviceStyles[0];
  const ActiveIcon = serviceIcons[activeTab] || Globe;

  const toggleMobileExpand = (idx: number) => {
    setMobileExpandedIndex(mobileExpandedIndex === idx ? null : idx);
    setActiveTab(idx);
  };

  return (
    <section id="services" className="py-14 sm:py-20 md:py-28 bg-white text-slate-900 relative overflow-hidden border-b border-slate-100">
      {/* Background Subtle Radial Glows */}
      <div className="absolute top-1/4 -left-32 w-80 md:w-96 h-80 md:h-96 bg-indigo-50/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 md:w-96 h-80 md:h-96 bg-amber-50/80 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-black tracking-tight text-slate-900 leading-tight">
            {t.services.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg mt-2.5 leading-relaxed">
            {t.services.description}
          </p>
        </div>

        {/* SERVICES HUB */}
        <div>
          {/* MOBILE & TABLET (< lg breakpoint): CLEAN ACCORDION DECK */}
          <div className="block lg:hidden space-y-3.5">
            {allServices.map((item: any, idx: number) => {
              const isExpanded = mobileExpandedIndex === idx;
              const IconComp = serviceIcons[idx] || Globe;
              const style = serviceStyles[idx] || serviceStyles[0];
              const link = serviceLinks[idx];

              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? `border-2 ${style.mobileCard}`
                      : 'border border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {/* ACCORDION HEADER TRIGGER */}
                  <button
                    onClick={() => toggleMobileExpand(idx)}
                    aria-expanded={isExpanded}
                    className={`w-full text-left p-4 sm:p-5 flex items-center justify-between gap-3.5 transition-colors duration-200 ${
                      isExpanded ? style.mobileHeader : 'hover:bg-slate-50/70 active:bg-slate-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isExpanded ? style.expandedIcon : 'bg-slate-100 text-slate-600'
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className={`text-sm sm:text-base leading-snug transition-colors ${
                        isExpanded ? 'text-slate-950 font-bold' : 'text-slate-800 font-semibold'
                      }`}>
                        {item.title}
                      </h3>
                    </div>

                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isExpanded ? `${style.iconBg} rotate-180` : 'text-slate-400'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* EXPANDED CONTENT DRAWER */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                      >
                        <div className="p-4 sm:p-6 bg-white space-y-5">
                          <p className="text-slate-600 text-sm leading-relaxed">
                            {item.text}
                          </p>

                          {/* Deliverables List (separated cleanly with hairline divider, no nested card) */}
                          {item.features && (
                            <div className="pt-4 border-t border-slate-100 space-y-3">
                              <span className={`text-xs font-semibold ${style.deliverablesTitle} flex items-center gap-1.5`}>
                                <CheckCircle2 className={`w-4 h-4 ${style.deliverablesIcon}`} />
                                {(t.services as any).keyDeliverables || 'Key Deliverables & Scope'}
                              </span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                                {item.features.map((feat: string, fIdx: number) => (
                                  <div key={fIdx} className="flex items-start gap-2.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${style.dotBg} mt-2 shrink-0`} />
                                    <span className="text-[13px] sm:text-sm text-slate-700 leading-snug">{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Action Link */}
                          <div className="pt-1">
                            <Link
                              to={link}
                              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all ${style.btnPrimary}`}
                            >
                              {(t.services as any).serviceDetails || 'Service Details'} <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* DESKTOP ONLY (>= lg breakpoint): DUAL COLUMN COMMAND HUB */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT TAB NAVIGATION */}
            <div className="lg:col-span-5 space-y-2.5">
              {allServices.map((item: any, idx: number) => {
                const isSelected = activeTab === idx;
                const IconComp = serviceIcons[idx] || Globe;
                const style = serviceStyles[idx] || serviceStyles[0];

                return (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`w-full text-left p-4 md:p-5 rounded-2xl transition-all duration-300 relative border-2 flex items-center justify-between group overflow-hidden ${
                      isSelected
                        ? style.activeTabBg
                        : 'bg-slate-50/70 border-slate-200/70 hover:bg-white hover:border-slate-300 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeTabIndicatorDesktop"
                        className={`absolute left-0 top-0 bottom-0 w-1.5 ${style.accentBar}`}
                      />
                    )}
                    
                    <div className="flex items-center gap-4 pl-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-bold transition-all ${
                        isSelected 
                          ? style.expandedIcon 
                          : 'bg-slate-200/60 text-slate-500 group-hover:text-slate-800'
                      }`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className={`font-bold text-base md:text-lg transition-colors ${
                          isSelected ? 'text-slate-950 font-extrabold' : 'text-slate-700'
                        }`}>
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${
                      isSelected ? `${style.accentArrow} translate-x-1` : 'text-slate-400 group-hover:text-slate-600'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* RIGHT SHOWCASE STAGE */}
            <div className={`lg:col-span-7 border-2 rounded-3xl p-6 md:p-10 relative min-h-[520px] flex flex-col justify-between transition-colors duration-300 ${activeStyle.desktopStage}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Top Bar */}
                  <div className={`flex items-center justify-between border-b ${activeStyle.drawerDivider} pb-4`}>
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${activeStyle.expandedIcon}`}>
                        <ActiveIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-sm font-bold text-slate-900 block">
                          {activeService.title}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={serviceLinks[activeTab]}
                      className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${activeStyle.accentText}`}
                    >
                      {(t.services as any).fullDetails || 'Full Details'} <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Service Title & Description */}
                  <div>
                    <h3 className="text-2xl md:text-3xl font-display font-black text-slate-900 tracking-tight mb-3">
                      {activeService.title}
                    </h3>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed font-normal">
                      {activeService.text}
                    </p>
                  </div>

                  {/* Highlights / Features Grid */}
                  {activeService.features && (
                    <div className={`${activeStyle.deliverablesBox} border rounded-2xl p-5 md:p-6 space-y-3`}>
                      <h4 className={`text-xs font-bold ${activeStyle.deliverablesTitle} uppercase tracking-wider mb-2 flex items-center gap-1.5`}>
                        <CheckCircle2 className={`w-4 h-4 ${activeStyle.deliverablesIcon}`} /> {(t.services as any).deliverablesScope || 'Deliverables & Scope'}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeService.features.map((feat: string, fIdx: number) => (
                          <div key={fIdx} className="flex items-start gap-2.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${activeStyle.dotBg} mt-2 shrink-0`} />
                            <span className="text-xs md:text-sm text-slate-700 font-medium leading-normal">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Bar */}
                  <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    <Link
                      to={serviceLinks[activeTab]}
                      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md ${activeStyle.btnPrimary}`}
                    >
                      {(t.services as any).serviceDetails || 'Service Details'} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 sm:mt-16 text-center max-w-2xl mx-auto border-t border-slate-100 pt-8 sm:pt-10">
          <h4 className="text-base sm:text-lg font-display font-bold text-slate-900 mb-2">{t.services.ctaTitle}</h4>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6">{t.services.ctaText}</p>
          <a
            href="https://wa.me/917406296116?text=Hi%20Byalance,%20I'd%20like%20to%20discuss%20a%20custom%20accounting%20and%20compliance%20package."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-[0.15em] transition-all shadow-lg shadow-indigo-100 gap-2 group"
          >
            {t.services.ctaButton} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

      </div>
    </section>
  );
}
