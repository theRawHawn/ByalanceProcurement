import SEO from '../SEO';
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  ArrowLeft, 
  ChevronDown, 
  Send, 
  MapPin,
  ArrowUpRight
} from "lucide-react";
import { useLanguage, Language } from "../../context/LanguageContext";
import FAQSchema from '../FAQSchema';
import ServiceSchema from '../ServiceSchema';
import { getLocalizedFAQs, getLocalizedFAQTitle } from '../../data/faqData';
import { Link } from 'react-router-dom';
import BreadcrumbSchema from '../BreadcrumbSchema';
import { ServiceBackgroundDoodle } from '../ServiceBackgroundDoodle';
import LandedCostTeardown from './LandedCostTeardown';
import ImportCategories from './ImportCategories';
import { isProcureSubdomain } from '../../utils/subdomain';

const procurementI18n: Record<Language, {
  backToServices: string;
  stepLabel: string;
  breadcrumbName: string;
  mainWebsite: string;
  mainWebsiteAria: string;
  itcBadge: string;
  trustedCities: string;
  flagshipBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroDesc: string;
  shareWhatsapp: string;
  requestQuote: string;
  diagram: {
    aria1: string;
    aria2: string;
    aria3: string;
    clientTitle: string;
    sharesLabel: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    urlBom: string;
    opsTitle: string;
    check1: string;
    check2: string;
    check3: string;
    calculating: string;
    breakdownTitle: string;
    noSurprises: string;
    cost1: string;
    cost2: string;
    cost3: string;
    payInr: string;
    orderConfirmed: string;
    forex1: string;
    forex2: string;
    badge1: string;
    badge2: string;
    customsTitle: string;
    cust1: string;
    cust2: string;
    cust3: string;
    compliantTag: string;
    doorstepArrow: string;
    deliveredTitle: string;
    deliv1: string;
    deliv2: string;
    gstInvoice: string;
  };
  steps: {
    title: string;
    desc: string;
    stageLabel: string;
  }[];
  positioning: {
    badge: string;
    title: string;
    titleHighlight?: string;
    titleNot?: string;
    desc: string;
    highlight: string;
    cta: string;
  };
  servicesScope: {
    badge: string;
    title: string;
    desc: string;
    items: { title: string; desc: string }[];
  };
  howItWorks: {
    badge: string;
    title: string;
    desc: string;
    stepPills: string[];
    stepFootnotes: string[];
    steps: { step: number; title: string; desc: string }[];
  };
  quickAction: {
    title: string;
    desc: string;
    button: string;
  };
  benefits: {
    badge: string;
    title: string;
    desc: string;
    items: string[];
  };
  targetCustomers: {
    cardTitle: string;
    cardDesc: string;
    footerPrompt: string;
    speakWithTeam: string;
    items: { title: string; desc: string }[];
  };
  faq: {
    badge: string;
    title: string;
    desc: string;
  };
  ctaSection: {
    badge: string;
    title: string;
    desc: string;
    chatWhatsapp: string;
    sendEnquiry: string;
    footerTag: string;
  };
}> = {
  en: {
    backToServices: "Back to Services",
    stepLabel: "Step",
    breadcrumbName: "Procurement & Import Compliance",
    mainWebsite: "Byalance Main Website",
    mainWebsiteAria: "Visit Byalance Main Site",
    itcBadge: "100% ITC Eligible GST Invoices",
    trustedCities: "Trusted by startups & labs in Bengaluru, Hyderabad, Pune, Chennai, Delhi-NCR, Mumbai & nationwide.",
    flagshipBadge: "Flagship Service",
    heroTitle: "Procurement & ",
    heroTitleHighlight: "Import Compliance",
    heroSubtitle: "Your Outsourced Global Procurement & Import Team",
    heroDesc: "Stop worrying about customs paperwork, international forex wires, DHL clearance delays, and complex import documentation. Simply send us a product link or Bill of Materials, and we handle global purchasing, customs clearance, and deliver directly to your door anywhere in India with a valid GST Tax Invoice.",
    shareWhatsapp: "Share Product Link on WhatsApp",
    requestQuote: "Request Landed Quote",
    diagram: {
      aria1: "Procurement Link Sharing Flow",
      aria2: "Landed Cost INR Payment Flow",
      aria3: "Customs Clearance & Doorstep Delivery Flow",
      clientTitle: "Client (Startup / R&D)",
      sharesLabel: "Shares Link or BOM:",
      bullet1: "• Global Supplier Links",
      bullet2: "• Part Numbers / Datasheets",
      bullet3: "• Target Quantities",
      urlBom: "URL / BOM",
      opsTitle: "Byalance Operations",
      check1: "Sourcing check",
      check2: "HSN classification",
      check3: "Landed cost estimation",
      calculating: "CALCULATING QUOTE",
      breakdownTitle: "Final Quote Breakdown",
      noSurprises: "NO HIDDEN SURPRISES",
      cost1: "• Global Component Cost",
      cost2: "• Import Duty & Customs",
      cost3: "• Freight + GST Invoice",
      payInr: "Pay INR",
      orderConfirmed: "Order Confirmed",
      forex1: "Forex wire initiated",
      forex2: "International supplier paid",
      badge1: "• Zero Forex Friction",
      badge2: "• Single Point Contact",
      customsTitle: "Customs & Compliance",
      cust1: "• Bill of Entry filed",
      cust2: "• Duties cleared",
      cust3: "• DHL/FedEx coordination",
      compliantTag: "100% Tax Compliant",
      doorstepArrow: "Doorstep Express",
      deliveredTitle: "Delivered in India",
      deliv1: "Product safely delivered",
      deliv2: "to lab / factory door.",
      gstInvoice: "GST TAX INVOICE ✓"
    },
    steps: [
      {
        title: "1. Share Link, BOM or Part No.",
        desc: "Send us your product link, part numbers, or Bill of Materials via WhatsApp or email.",
        stageLabel: "Stage 1: Link & Request Submission"
      },
      {
        title: "2. Receive Quote & Pay in INR",
        desc: "We provide an all-inclusive quote in INR (product, forex, customs duty, shipping, our fee, GST). You approve and pay in INR.",
        stageLabel: "Stage 2: Transparent Landed Quote in INR"
      },
      {
        title: "3. We Import, Clear & Deliver",
        desc: "We manage customs clearance, DHL/FedEx coordination, Bill of Entry, and deliver to your doorstep with a GST Tax Invoice.",
        stageLabel: "Stage 3: Customs Clearance & Doorstep Delivery"
      }
    ],
    positioning: {
      badge: "What Byalance Is",
      title: "Byalance is ",
      titleHighlight: "Your Outsourced Global Procurement Division",
      desc: "Byalance procures and imports products from outside India using our own business entity, handles customs clearance, and delivers to Indian startups, R&D labs, manufacturers, and SMEs for a transparent fee. No hidden trader markups; we operate as your outsourced procurement team.",
      highlight: "Customers don't deal with suppliers, couriers, Customs or import paperwork. They simply send us a product link, and we handle everything.",
      cta: "Send Product Link"
    },
    servicesScope: {
      badge: "Comprehensive Scope",
      title: "Services Included in Global Procurement & Import",
      desc: "14 specialized operational services packaged into one seamless, hassle-free workflow.",
      items: [
        { title: "Global Supplier Sourcing", desc: "Sourcing parts & equipment from any worldwide vendor or OEM." },
        { title: "Procurement Management", desc: "End-to-end purchasing lifecycle management from link to doorstep." },
        { title: "RFQ Management", desc: "Request for Quotation negotiation to secure optimum global pricing." },
        { title: "International Supplier Payments", desc: "Seamless forex wires and international payments to global suppliers." },
        { title: "Import Documentation", desc: "Complete preparation of customs forms, commercial invoices & packing lists." },
        { title: "HSN Classification", desc: "Accurate Harmonized System Code determination to ensure compliance." },
        { title: "Landed Cost Estimation", desc: "All-inclusive transparent INR quotes prior to order confirmation." },
        { title: "Customs Compliance", desc: "Zero-risk customs clearance adhering to Indian import laws & DGFT rules." },
        { title: "DHL/FedEx/UPS Coordination", desc: "Direct handling of clearance desks and courier port-of-entry issues." },
        { title: "Import Duty Handling", desc: "Computation, payment, and receipt management for customs duties." },
        { title: "Bill of Entry Management", desc: "Filing and archival of legal Bill of Entry documents." },
        { title: "GST Documentation", desc: "Proper alignment with Indian GST portal for input credit eligibility." },
        { title: "Domestic Delivery", desc: "Insured express transport directly to your lab, factory, or office." },
        { title: "GST Tax Invoice", desc: "Official tax invoice issued to enable 100% Input Tax Credit (ITC)." }
      ]
    },
    howItWorks: {
      badge: "6-Step Workflow",
      title: "How Global Procurement & Import Works",
      desc: "From international component selection to your Indian doorstep, completely effortless.",
      stepPills: [
        "01 • Share Link / BOM",
        "02 • Landed Cost",
        "03 • Pay in INR",
        "04 • Global Purchase",
        "05 • Customs Clearance",
        "06 • Doorstep Delivery"
      ],
      stepFootnotes: [
        "Supported: Digikey, Mouser, Alibaba, LCSC, OEMs & BOMs",
        "100% transparent INR landed price • Zero hidden duties",
        "Pay locally via RTGS/NEFT/UPI • No forex card needed",
        "Byalance completes international vendor forex settlement",
        "HSN classification, ICEGATE Bill of Entry & courier clearance",
        "Delivered to your lab/office with 100% ITC GST Tax Invoice"
      ],
      steps: [
        { step: 1, title: "Share Product Link, BOM or Part Number", desc: "Send us links from global suppliers and vendors, or attach your Bill of Materials." },
        { step: 2, title: "Receive Final Quote", desc: "We calculate all costs (forex, duty, shipping, our fee, GST) and send a single transparent quote in INR." },
        { step: 3, title: "Approve & Pay", desc: "Approve the quote and transfer payment locally in INR to Byalance." },
        { step: 4, title: "We Procure Globally", desc: "We procure and import the items from international suppliers through our own Indian business entity." },
        { step: 5, title: "We Handle Customs & Compliance", desc: "We manage HSN classification, customs declarations, duty payments, and carrier clearance desks." },
        { step: 6, title: "Delivered Anywhere in India", desc: "Your order arrives at your door with a valid GST Tax Invoice only, with no import documentation for you to handle." }
      ]
    },
    quickAction: {
      title: "Ready to start Step 1?",
      desc: "Share a product link or Bill of Materials to receive your all-inclusive landed quote in INR.",
      button: "Share Link on WhatsApp"
    },
    benefits: {
      badge: "Key Benefits",
      title: "Why Indian Companies Choose Byalance for Global Imports",
      desc: "Eliminate procedural bottlenecks, unexpected customs assessments, and international wire headaches. Focus on building products while Byalance manages your supply chain compliance.",
      items: [
        "No Import Experience Required",
        "No Customs Headaches",
        "No Supplier Communication",
        "No Documentation Hassle",
        "No DHL Coordination",
        "Single Point of Contact",
        "Transparent Pricing in INR",
        "Valid GST Tax Invoice (Claim ITC)",
        "Professional Import Operations Team"
      ]
    },
    targetCustomers: {
      cardTitle: "Who We Serve",
      cardDesc: "Tailored global procurement for teams that require rapid, compliant import of components, sensors, equipment, and prototypes into India.",
      footerPrompt: "Need custom components in India?",
      speakWithTeam: "Speak with Procurement Team",
      items: [
        { title: "Startups", desc: "Early-stage hardware & deeptech innovators" },
        { title: "R&D Labs", desc: "Corporate & private research centers" },
        { title: "Robotics Companies", desc: "Autonomous system & hardware builders" },
        { title: "Electronics Companies", desc: "PCB assemblers & IoT product teams" },
        { title: "Manufacturers", desc: "Industrial equipment & component plants" },
        { title: "Industrial Automation", desc: "PLC, sensor & robotics integrators" },
        { title: "Universities", desc: "Academic engineering & science faculties" },
        { title: "Engineering Teams", desc: "Prototyping & product development squads" },
        { title: "MSMEs", desc: "Growing small-to-medium businesses across India" }
      ]
    },
    faq: {
      badge: "Answering your Queries",
      title: "Frequently Asked Questions: Global Procurement & Import",
      desc: "Clear details on quotes, GST tax invoices, customs, and supported platforms."
    },
    ctaSection: {
      badge: "Outsource Global Procurement Today",
      title: "Ready to Procure Globally Without Customs Friction?",
      desc: "Send us your product link or Bill of Materials. We'll send you an all-inclusive landed quote in INR and handle the complete import process to your door with a GST Tax Invoice.",
      chatWhatsapp: "Chat on WhatsApp",
      sendEnquiry: "Send an Enquiry",
      footerTag: "★ NO IMPORT EXPERIENCE REQUIRED • ALL-INCLUSIVE INR LANDED PRICING"
    }
  },
  hi: {
    backToServices: "सेवाओं पर वापस जाएं",
    stepLabel: "चरण",
    breadcrumbName: "खरीद एवं आयात अनुपालन",
    mainWebsite: "Byalance मुख्य वेबसाइट",
    mainWebsiteAria: "Byalance मुख्य वेबसाइट पर जाएं",
    itcBadge: "100% ITC योग्य GST चालान",
    trustedCities: "बेंगलुरु, हैदराबाद, पुणे, चेन्नई, दिल्ली-NCR, मुंबई और देश भर के स्टार्टअप्स व लैब्स द्वारा विश्वसनीय।",
    flagshipBadge: "प्रमुख सेवा",
    heroTitle: "खरीद एवं ",
    heroTitleHighlight: "आयात अनुपालन",
    heroSubtitle: "आपकी आउटसोर्स की गई वैश्विक खरीद और आयात टीम",
    heroDesc: "सीमा शुल्क कागजी कार्रवाई, अंतर्राष्ट्रीय फॉरेक्स वायर ट्रांसफर, DHL क्लीयरेंस देरी और जटिल आयात दस्तावेजों की चिंता छोड़ें। बस हमें एक उत्पाद लिंक या बिल ऑफ मटेरियल्स भेजें, और हम वैश्विक खरीद, सीमा शुल्क निकासी संभालते हैं और मान्य GST टैक्स चालान के साथ भारत में कहीं भी सीधे आपके द्वार तक पहुंचाते हैं।",
    shareWhatsapp: "व्हाट्सएप पर उत्पाद लिंक साझा करें",
    requestQuote: "लैंडेड उद्धरण प्राप्त करें",
    diagram: {
      aria1: "खरीद लिंक साझा करने की प्रक्रिया",
      aria2: "लैंडेड लागत INR भुगतान प्रक्रिया",
      aria3: "सीमा शुल्क निकासी और डोरस्टेप डिलीवरी प्रक्रिया",
      clientTitle: "ग्राहक (स्टार्टअप / R&D)",
      sharesLabel: "लिंक या BOM साझा करें:",
      bullet1: "• वैश्विक आपूर्तिकर्ता लिंक",
      bullet2: "• पार्ट नंबर / डेटाशीट",
      bullet3: "• आवश्यक मात्रा",
      urlBom: "URL / BOM",
      opsTitle: "Byalance ऑपरेशंस",
      check1: "सोर्सिंग जांच",
      check2: "HSN वर्गीकरण",
      check3: "लैंडेड लागत अनुमान",
      calculating: "उद्धरण की गणना जारी",
      breakdownTitle: "अंतिम उद्धरण विवरण",
      noSurprises: "कोई छिपा शुल्क नहीं",
      cost1: "• वैश्विक उत्पाद लागत",
      cost2: "• आयात शुल्क व कस्टम्स",
      cost3: "• फ्रेट + GST चालान",
      payInr: "INR भुगतान",
      orderConfirmed: "ऑर्डर की पुष्टि",
      forex1: "फॉरेक्स वायर प्रारंभ",
      forex2: "अंतर्राष्ट्रीय भुगतान पूर्ण",
      badge1: "• शून्य फॉरेक्स झंझट",
      badge2: "• एकल संपर्क बिंदु",
      customsTitle: "कस्टम्स और अनुपालन",
      cust1: "• बिल ऑफ एंट्री दाखिल",
      cust2: "• शुल्क क्लियर",
      cust3: "• DHL/FedEx समन्वय",
      compliantTag: "100% कर अनुपालन",
      doorstepArrow: "डोरस्टेप एक्सप्रेस",
      deliveredTitle: "भारत में डिलीवरी पूर्ण",
      deliv1: "उत्पाद सुरक्षित रूप से",
      deliv2: "लैब / फ़ैक्टरी तक पहुंचा",
      gstInvoice: "GST टैक्स चालान ✓"
    },
    steps: [
      {
        title: "1. लिंक, BOM या पार्ट नंबर साझा करें",
        desc: "हमें व्हाट्सएप या ईमेल के माध्यम से अपना उत्पाद लिंक, पार्ट नंबर या बिल ऑफ मटेरियल्स भेजें।",
        stageLabel: "चरण 1: लिंक और अनुरोध जमा करना"
      },
      {
        title: "2. INR में उद्धरण प्राप्त करें और भुगतान करें",
        desc: "हम INR में सभी लागतों सहित उद्धरण (उत्पाद, फॉरेक्स, सीमा शुल्क, शिपिंग, हमारा शुल्क, GST) प्रदान करते हैं। आप स्वीकृति दें और INR में भुगतान करें।",
        stageLabel: "चरण 2: INR में पारदर्शी लैंडेड उद्धरण"
      },
      {
        title: "3. हम आयात, निकासी और डिलीवरी करते हैं",
        desc: "हम सीमा शुल्क निकासी, DHL/FedEx समन्वय, बिल ऑफ एंट्री संभालते हैं और GST टैक्स चालान के साथ आपके द्वार तक डिलीवरी करते हैं।",
        stageLabel: "चरण 3: सीमा शुल्क निकासी और डोरस्टेप डिलीवरी"
      }
    ],
    positioning: {
      badge: "Byalance क्या है",
      title: "Byalance है ",
      titleHighlight: "आपका आउटसोर्स वैश्विक खरीद प्रभाग",
      desc: "Byalance अपनी स्वयं की व्यावसायिक संस्था के माध्यम से भारत के बाहर से उत्पाद खरीदता और आयात करता है, सीमा शुल्क निकासी संभालता है, और पारदर्शी शुल्क लेकर भारतीय स्टार्टअप्स, R&D प्रयोगशालाओं, निर्माताओं और SMEs को डिलीवर करता है। कोई छिपा व्यापारी मार्कअप नहीं; हम आपकी आउटसोर्स खरीद टीम के रूप में काम करते हैं।",
      highlight: "ग्राहकों को आपूर्तिकर्ताओं, कूरियर, कस्टम्स या आयात कागजी कार्रवाई से निपटने की आवश्यकता नहीं है। वे केवल हमें एक उत्पाद लिंक भेजते हैं, और हम सब कुछ संभालते हैं।",
      cta: "उत्पाद लिंक भेजें"
    },
    servicesScope: {
      badge: "व्यापक कार्यक्षेत्र",
      title: "वैश्विक खरीद और आयात में शामिल सेवाएं",
      desc: "14 विशेष परिचालन सेवाएं एक निर्बाध, परेशानी मुक्त कार्यप्रवाह में पैक की गई हैं।",
      items: [
        { title: "वैश्विक आपूर्तिकर्ता सोर्सिंग", desc: "दुनिया भर के किसी भी विक्रेता या OEM से पुर्जे और उपकरण प्राप्त करना।" },
        { title: "खरीद प्रबंधन", desc: "उत्पाद लिंक से लेकर आपके द्वार तक एंड-टू-एंड खरीद जीवनचक्र प्रबंधन।" },
        { title: "RFQ प्रबंधन", desc: "सर्वोत्तम वैश्विक मूल्य सुरक्षित करने के लिए Request for Quotation वार्ता।" },
        { title: "अंतर्राष्ट्रीय आपूर्तिकर्ता भुगतान", desc: "वैश्विक आपूर्तिकर्ताओं को निर्बाध फॉरेक्स वायर और अंतर्राष्ट्रीय भुगतान।" },
        { title: "आयात दस्तावेज़ीकरण", desc: "सीमा शुल्क फॉर्म, वाणिज्यिक चालान और पैकिंग सूचियों की पूर्ण तैयारी।" },
        { title: "HSN वर्गीकरण", desc: "अनुपालन सुनिश्चित करने के लिए सटीक Harmonized System Code निर्धारण।" },
        { title: "लैंडेड लागत अनुमान", desc: "ऑर्डर की पुष्टि से पहले सभी लागतों को शामिल करने वाला पारदर्शी INR उद्धरण।" },
        { title: "सीमा शुल्क अनुपालन", desc: "भारतीय आयात कानूनों और DGFT नियमों का पालन करते हुए शून्य-जोखिम सीमा शुल्क निकासी।" },
        { title: "DHL/FedEx/UPS समन्वय", desc: "क्लीयरेंस डेस्क और कूरियर पोर्ट-ऑफ-एंट्री मुद्दों का सीधा प्रबंधन।" },
        { title: "आयात शुल्क प्रबंधन", desc: "सीमा शुल्क के लिए गणना, भुगतान और रसीद प्रबंधन।" },
        { title: "बिल ऑफ एंट्री प्रबंधन", desc: "कानूनी बिल ऑफ एंट्री दस्तावेजों की फाइलिंग और संग्रह।" },
        { title: "GST दस्तावेज़ीकरण", desc: "इनपुट क्रेडिट पात्रता के लिए भारतीय GST पोर्टल के साथ उचित तालमेल।" },
        { title: "घरेलू डिलीवरी", desc: "आपकी लैब, फ़ैक्टरी या कार्यालय में सीधे बीमित एक्सप्रेस परिवहन।" },
        { title: "GST टैक्स चालान", desc: "100% इनपुट टैक्स क्रेडिट (ITC) सक्षम करने के लिए जारी आधिकारिक टैक्स चालान।" }
      ]
    },
    howItWorks: {
      badge: "6-चरण कार्यप्रवाह",
      title: "वैश्विक खरीद और आयात कैसे काम करता है",
      desc: "अंतर्राष्ट्रीय घटक चयन से लेकर आपके भारतीय द्वार तक, पूरी तरह से आसान।",
      stepPills: [
        "01 • लिंक / BOM भेजें",
        "02 • लैंडेड लागत",
        "03 • INR में भुगतान",
        "04 • वैश्विक खरीद",
        "05 • कस्टम्स क्लियरेंस",
        "06 • डोरस्टेप डिलीवरी"
      ],
      stepFootnotes: [
        "समर्थित: Digikey, Mouser, Alibaba, LCSC, OEMs और BOMs",
        "100% पारदर्शी INR लैंडेड कीमत • कोई छिपा शुल्क नहीं",
        "RTGS/NEFT/UPI से स्थानीय भुगतान • फॉरेक्स कार्ड आवश्यक नहीं",
        "Byalance अंतर्राष्ट्रीय विक्रेता फॉरेक्स भुगतान पूरा करता है",
        "HSN वर्गीकरण, ICEGATE बिल ऑफ एंट्री और कूरियर क्लियरेंस",
        "100% ITC GST टैक्स चालान के साथ लैब/कार्यालय में डिलीवरी"
      ],
      steps: [
        { step: 1, title: "उत्पाद लिंक, BOM या पार्ट नंबर साझा करें", desc: "वैश्विक आपूर्तिकर्ताओं और विक्रेताओं से लिंक भेजें, या अपना बिल ऑफ मटेरियल्स संलग्न करें।" },
        { step: 2, title: "अंतिम उद्धरण प्राप्त करें", desc: "हम सभी लागतों (फॉरेक्स, ड्यूटी, शिपिंग, हमारा शुल्क, GST) की गणना करते हैं और INR में एकल पारदर्शी उद्धरण भेजते हैं।" },
        { step: 3, title: "स्वीकृति दें और भुगतान करें", desc: "उद्धरण को मंजूरी दें और भुगतान स्थानीय रूप से INR में Byalance को स्थानांतरित करें।" },
        { step: 4, title: "हम वैश्विक स्तर पर खरीद करते हैं", desc: "हम अपनी स्वयं की भारतीय व्यावसायिक संस्था के माध्यम से अंतर्राष्ट्रीय आपूर्तिकर्ताओं से आइटम खरीदते और आयात करते हैं।" },
        { step: 5, title: "हम सीमा शुल्क और अनुपालन संभालते हैं", desc: "हम HSN वर्गीकरण, सीमा शुल्क घोषणाएं, शुल्क भुगतान और कैरियर क्लीयरेंस डेस्क संभालते हैं।" },
        { step: 6, title: "भारत में कहीं भी डिलीवरी", desc: "आपका ऑर्डर केवल एक मान्य GST टैक्स चालान के साथ आपके द्वार पर पहुंचता है; आपको कोई आयात दस्तावेज संभालना नहीं होता।" }
      ]
    },
    quickAction: {
      title: "चरण 1 शुरू करने के लिए तैयार हैं?",
      desc: "INR में सभी लागतों सहित लैंडेड उद्धरण प्राप्त करने के लिए उत्पाद लिंक या बिल ऑफ मटेरियल्स साझा करें।",
      button: "व्हाट्सएप पर लिंक साझा करें"
    },
    benefits: {
      badge: "प्रमुख लाभ",
      title: "भारतीय कंपनियां वैश्विक आयात के लिए Byalance को क्यों चुनती हैं",
      desc: "प्रक्रियात्मक बाधाओं, अप्रत्याशित सीमा शुल्क आकलन और अंतर्राष्ट्रीय वायर झंझटों को खत्म करें। उत्पाद बनाने पर ध्यान दें जबकि Byalance आपकी आपूर्ति श्रृंखला अनुपालन का प्रबंधन करता है।",
      items: [
        "कोई आयात अनुभव आवश्यक नहीं",
        "सीमा शुल्क का कोई सिरदर्द नहीं",
        "आपूर्तिकर्ता से कोई संवाद नहीं",
        "दस्तावेजीकरण का कोई झंझट नहीं",
        "कोई DHL समन्वय नहीं",
        "संपर्क का एकल बिंदु",
        "INR में पारदर्शी मूल्य निर्धारण",
        "वैध GST टैक्स चालान (ITC का दावा करें)",
        "पेशेवर आयात परिचालन टीम"
      ]
    },
    targetCustomers: {
      cardTitle: "हम किनकी सेवा करते हैं",
      cardDesc: "उन टीमों के लिए विशेष रूप से तैयार वैश्विक खरीद, जिन्हें भारत में घटकों, सेंसरों, उपकरणों और प्रोटोटाइप के त्वरित, अनुपालित आयात की आवश्यकता होती है।",
      footerPrompt: "भारत में कस्टम पुर्जों की आवश्यकता है?",
      speakWithTeam: "खरीद टीम से बात करें",
      items: [
        { title: "स्टार्टअप्स", desc: "प्रारंभिक चरण के हार्डवेयर और डीपटेक इनोवेटर्स" },
        { title: "R&D प्रयोगशालाएं", desc: "कॉर्पोरेट और निजी अनुसंधान केंद्र" },
        { title: "रोबोटिक्स कंपनियां", desc: "स्वायत्त प्रणाली और हार्डवेयर निर्माता" },
        { title: "इलेक्ट्रॉनिक्स कंपनियां", desc: "PCB असेंबलर और IoT उत्पाद टीमें" },
        { title: "निर्माता", desc: "औद्योगिक उपकरण और घटक संयंत्र" },
        { title: "औद्योगिक स्वचालन", desc: "PLC, सेंसर और रोबोटिक्स इंटीग्रेटर्स" },
        { title: "विश्वविद्यालय", desc: "अकादमिक इंजीनियरिंग और विज्ञान संकाय" },
        { title: "इंजीनियरिंग टीमें", desc: "प्रोटोटाइपिंग और उत्पाद विकास दल" },
        { title: "MSMEs", desc: "पूरे भारत में बढ़ते छोटे और मध्यम व्यवसाय" }
      ]
    },
    faq: {
      badge: "आपके प्रश्नों के उत्तर",
      title: "अक्सर पूछे जाने वाले प्रश्न: वैश्विक खरीद और आयात",
      desc: "उद्धरण, GST टैक्स चालान, सीमा शुल्क और समर्थित प्लेटफॉर्म पर स्पष्ट विवरण।"
    },
    ctaSection: {
      badge: "आज ही वैश्विक खरीद आउटसोर्स करें",
      title: "बिना सीमा शुल्क बाधाओं के वैश्विक स्तर पर खरीदारी के लिए तैयार हैं?",
      desc: "हमें अपना उत्पाद लिंक या बिल ऑफ मटेरियल्स भेजें। हम आपको INR में सभी लागतों सहित लैंडेड उद्धरण भेजेंगे और GST टैक्स चालान के साथ आपके द्वार तक पूरी आयात प्रक्रिया संभालेंगे।",
      chatWhatsapp: "व्हाट्सएप पर चैट करें",
      sendEnquiry: "पूछताछ भेजें",
      footerTag: "★ कोई आयात अनुभव आवश्यक नहीं • सभी लागतों सहित INR लैंडेड मूल्य निर्धारण"
    }
  },
  kn: {
    backToServices: "ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
    stepLabel: "ಹಂತ",
    breadcrumbName: "ಖರೀದಿ ಮತ್ತು ಆಮದು ಅನುಸರಣೆ",
    mainWebsite: "Byalance ಮುಖ್ಯ ವೆಬ್‌ಸೈಟ್",
    mainWebsiteAria: "Byalance ಮುಖ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",
    itcBadge: "100% ITC ಅರ್ಹ GST ಇನ್‌ವಾಯ್ಸ್‌ಗಳು",
    trustedCities: "ಬೆಂಗಳೂರು, ಹೈದರಾಬಾದ್, ಪುಣೆ, ಚೆನ್ನೈ, ದೆಹಲಿ-NCR, ಮುಂಬೈ ಮತ್ತು ದೇಶಾದ್ಯಂತ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು ಮತ್ತು ಲ್ಯಾಬ್‌ಗಳಿಂದ ವಿಶ್ವಾಸಾರ್ಹ.",
    flagshipBadge: "ಮುಖ್ಯ ಸೇವೆ",
    heroTitle: "ಖರೀದಿ ಮತ್ತು ",
    heroTitleHighlight: "ಆಮದು ಅನುಸರಣೆ",
    heroSubtitle: "ನಿಮ್ಮ ಹೊರಗುತ್ತಿಗೆ ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ತಂಡ",
    heroDesc: "ಕಸ್ಟಮ್ಸ್ ದಾಖಲೆಗಳು, ಅಂತರರಾಷ್ಟ್ರೀಯ ಫೊರೆಕ್ಸ್ ಪಾವತಿಗಳು, DHL ಕ್ಲಿಯರೆನ್ಸ್ ವಿಳಂಬಗಳು ಮತ್ತು ಸಂಕೀರ್ಣ ಆಮದು ದಾಖಲೀಕರಣದ ಬಗ್ಗೆ ಚಿಂತಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ. ನಮಗೆ ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಅಥವಾ ಬಿಲ್ ಆಫ್ ಮೆಟೀರಿಯಲ್ಸ್ ಕಳುಹಿಸಿ, ನಾವು ಜಾಗತಿಕ ಖರೀದಿ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ನಿರ್ವಹಿಸಿ ಮಾನ್ಯ GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯಾದರೂ ನೇರವಾಗಿ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.",
    shareWhatsapp: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಉತ್ಪನ್ನ ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳಿ",
    requestQuote: "ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್ ವಿನಂತಿಸಿ",
    diagram: {
      aria1: "ಖರೀದಿ ಲಿಂಕ್ ಹಂಚಿಕೆ ಪ್ರಕ್ರಿಯೆ",
      aria2: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ INR ಪಾವತಿ ಪ್ರಕ್ರಿಯೆ",
      aria3: "ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಮತ್ತು ಮನೆಬಾಗಿಲು ವಿತರಣೆ ಪ್ರಕ್ರಿಯೆ",
      clientTitle: "ಗ್ರಾಹಕ (ಸ್ಟಾರ್ಟ್‌ಅಪ್ / R&D)",
      sharesLabel: "ಲಿಂಕ್ ಅಥವಾ BOM ಹಂಚಿಕೊಳ್ಳಿ:",
      bullet1: "• ಜಾಗತಿಕ ಪೂರೈಕೆದಾರ ಲಿಂಕ್‌ಗಳು",
      bullet2: "• ಪಾರ್ಟ್ ನಂಬರ್ / ಡೇಟಾಶೀಟ್",
      bullet3: "• ಅಗತ್ಯ ಪ್ರಮಾಣ",
      urlBom: "URL / BOM",
      opsTitle: "Byalance ಕಾರ್ಯಾಚರಣೆ",
      check1: "ಸೋರ್ಸಿಂಗ್ ಪರಿಶೀಲನೆ",
      check2: "HSN ವರ್ಗೀಕರಣ",
      check3: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಅಂದಾಜು",
      calculating: "ಕೋಟ್ ಲೆಕ್ಕಾಚಾರ ನಡೆಯುತ್ತಿದೆ",
      breakdownTitle: "ಅಂತಿಮ ಕೋಟ್ ವಿವರ",
      noSurprises: "ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕವಿಲ್ಲ",
      cost1: "• ಜಾಗತಿಕ ಬಿಡಿಭಾಗ ಬೆಲೆ",
      cost2: "• ಆಮದು ಸುಂಕ ಮತ್ತು ಕಸ್ಟಮ್ಸ್",
      cost3: "• ಸಾಗಣೆ + GST ಇನ್‌ವಾಯ್ಸ್",
      payInr: "INR ಪಾವತಿ",
      orderConfirmed: "ಆರ್ಡರ್ ದೃಢೀಕರಣ",
      forex1: "ಫೊರೆಕ್ಸ್ ವೈರ್ ಆರಂಭ",
      forex2: "ವಿದೇಶಿ ಪೂರೈಕೆದಾರರಿಗೆ ಪಾವತಿ",
      badge1: "• ಶೂನ್ಯ ಫೊರೆಕ್ಸ್ ತೊಂದರೆ",
      badge2: "• ಏಕ ಸಂಪರ್ಕ ಕೇಂದ್ರ",
      customsTitle: "ಕಸ್ಟಮ್ಸ್ ಮತ್ತು ಅನುಸರಣೆ",
      cust1: "• ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ಸಲ್ಲಿಕೆ",
      cust2: "• ಸುಂಕ ಕ್ಲಿಯರ್",
      cust3: "• DHL/FedEx ಸಮನ್ವಯ",
      compliantTag: "100% ತೆರಿಗೆ ನಿಯಮ ಪಾಲನೆ",
      doorstepArrow: "ಮನೆಬಾಗಿಲು ಎಕ್ಸ್‌ಪ್ರೆಸ್",
      deliveredTitle: "ಭಾರತದಲ್ಲಿ ವಿತರಣೆ",
      deliv1: "ಉತ್ಪನ್ನ ಸುರಕ್ಷಿತವಾಗಿ",
      deliv2: "ಲ್ಯಾಬ್ / ಕಾರ್ಖಾನೆಗೆ ತಲುಪಿದೆ.",
      gstInvoice: "GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್ ✓"
    },
    steps: [
      {
        title: "1. ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂ. ಹಂಚಿಕೊಳ್ಳಿ",
        desc: "ವಾಟ್ಸಾಪ್ ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಲಿಂಕ್, ಪಾರ್ಟ್ ನಂಬರ್‌ಗಳು ಅಥವಾ ಬಿಲ್ ಆಫ್ ಮೆಟೀರಿಯಲ್ಸ್ ಅನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ.",
        stageLabel: "ಹಂತ 1: ಲಿಂಕ್ ಮತ್ತು ವಿನಂತಿ ಸಲ್ಲಿಕೆ"
      },
      {
        title: "2. ಕೋಟ್ ಪಡೆಯಿರಿ ಮತ್ತು INR ನಲ್ಲಿ ಪಾವತಿಸಿ",
        desc: "ನಾವು INR ನಲ್ಲಿ ಎಲ್ಲಾ ವೆಚ್ಚಗಳನ್ನು ಒಳಗೊಂಡ ಕೋಟ್ (ಉತ್ಪನ್ನ, ಫೊರೆಕ್ಸ್, ಕಸ್ಟಮ್ಸ್ ಸುಂಕ, ಸಾಗಣೆ, ನಮ್ಮ ಶುಲ್ಕ, GST) ನೀಡುತ್ತೇವೆ. ನೀವು ಅನುಮೋದಿಸಿ INR ನಲ್ಲಿ ಪಾವತಿಸುತ್ತೀರಿ.",
        stageLabel: "ಹಂತ 2: INR ನಲ್ಲಿ ಪಾರದರ್ಶಕ ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್"
      },
      {
        title: "3. ನಾವು ಆಮದು, ಕ್ಲಿಯರ್ ಮತ್ತು ವಿತರಣೆ ಮಾಡುತ್ತೇವೆ",
        desc: "ನಾವು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್, DHL/FedEx ಸಮನ್ವಯ, ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿಯನ್ನು ನಿರ್ವಹಿಸಿ GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುತ್ತೇವೆ.",
        stageLabel: "ಹಂತ 3: ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ಮತ್ತು ಮನೆಬಾಗಿಲು ವಿತರಣೆ"
      }
    ],
    positioning: {
      badge: "Byalance ಏನು",
      title: "Byalance ಎಂಬುದು ",
      titleHighlight: "ನಿಮ್ಮ ಹೊರಗುತ್ತಿಗೆ ಜಾಗತಿಕ ಖರೀದಿ ವಿಭಾಗ",
      desc: "Byalance ತನ್ನದೇ ಆದ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಭಾರತದ ಹೊರಗಿನಿಂದ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ, ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್ ನಿರ್ವಹಿಸುತ್ತದೆ ಮತ್ತು ಪಾರದರ್ಶಕ ಶುಲ್ಕದೊಂದಿಗೆ ಭಾರತೀಯ ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು, R&D ಲ್ಯಾಬ್‌ಗಳು, ತಯಾರಕರು ಹಾಗೂ SMEಗಳಿಗೆ ತಲುಪಿಸುತ್ತದೆ. ಯಾವುದೇ ಗುಪ್ತ ವ್ಯಾಪಾರಿ ಮಾರ್ಕ್‌ಅಪ್‌ಗಳಿಲ್ಲ; ನಾವು ನಿಮ್ಮ ಹೊರಗುತ್ತಿಗೆ ಖರೀದಿ ತಂಡವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತೇವೆ.",
      highlight: "ಗ್ರಾಹಕರು ಪೂರೈಕೆದಾರರು, ಕೊರಿಯರ್‌ಗಳು, ಕಸ್ಟಮ್ಸ್ ಅಥವಾ ಆಮದು ದಾಖಲೆಗಳೊಂದಿಗೆ ವ್ಯವಹರಿಸಬೇಕಾಗಿಲ್ಲ. ಅವರು ಕೇವಲ ನಮಗೆ ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಕಳುಹಿಸಿದರೆ ಸಾಕು, ನಾವು ಎಲ್ಲವನ್ನೂ ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
      cta: "ಉತ್ಪನ್ನ ಲಿಂಕ್ ಕಳುಹಿಸಿ"
    },
    servicesScope: {
      badge: "ಸಂಪೂರ್ಣ ವ್ಯಾಪ್ತಿ",
      title: "ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದಿನಲ್ಲಿ ಸೇರ್ಪಡೆಗೊಂಡ ಸೇವೆಗಳು",
      desc: "14 ವಿಶೇಷ ಕಾರ್ಯಾಚರಣೆಯ ಸೇವೆಗಳನ್ನು ಒಂದೇ ಸುಲಭ, ತೊಂದರೆಯಿಲ್ಲದ ಕಾರ್ಯಪ್ರವಾಹದಲ್ಲಿ ನೀಡಲಾಗುತ್ತದೆ.",
      items: [
        { title: "ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರ ಸೋರ್ಸಿಂಗ್", desc: "ಪ್ರಪಂಚದಾದ್ಯಂತದ ಯಾವುದೇ ಮಾರಾಟಗಾರರು ಅಥವಾ OEM ನಿಂದ ಬಿಡಿಭಾಗಗಳು ಮತ್ತು ಉಪಕರಣಗಳನ್ನು ಖರೀದಿಸುವುದು." },
        { title: "ಖರೀದಿ ನಿರ್ವಹಣೆ", desc: "ಲಿಂಕ್‌ನಿಂದ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪಿಸುವವರೆಗಿನ ಸಂಪೂರ್ಣ ಖರೀದಿ ಜೀವನಚಕ್ರ ನಿರ್ವಹಣೆ." },
        { title: "RFQ ನಿರ್ವಹಣೆ", desc: "ಉತ್ತಮ ಜಾಗತಿಕ ಬೆಲೆಯನ್ನು ಪಡೆಯಲು Request for Quotation ಮಾತುಕತೆ." },
        { title: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಪೂರೈಕೆದಾರ ಪಾವತಿಗಳು", desc: "ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರಿಗೆ ಸುಗಮ ಫೊರೆಕ್ಸ್ ವೈರ್ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಪಾವತಿಗಳು." },
        { title: "ಆಮದು ದಾಖಲೀಕರಣ", desc: "ಕಸ್ಟಮ್ಸ್ ಫಾರ್ಮ್‌ಗಳು, ವಾಣಿಜ್ಯ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು ಮತ್ತು ಪ್ಯಾಕಿಂಗ್ ಪಟ್ಟಿಗಳ ಸಂಪೂರ್ಣ ಸಿದ್ಧತೆ." },
        { title: "HSN ವರ್ಗೀಕರಣ", desc: "ನಿಯಮ ಪಾಲನೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ನಿಖರವಾದ Harmonized System Code ನಿರ್ಧಾರ." },
        { title: "ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ ಅಂದಾಜು", desc: "ಆರ್ಡರ್ ದೃಢೀಕರಣದ ಮೊದಲು ಎಲ್ಲಾ ವೆಚ್ಚಗಳನ್ನು ಒಳಗೊಂಡ ಪಾರದರ್ಶಕ INR ಕೋಟ್‌ಗಳು." },
        { title: "ಕಸ್ಟಮ್ಸ್ ಅನುಸರಣೆ", desc: "ಭಾರತೀಯ ಆಮದು ಕಾನೂನುಗಳು ಮತ್ತು DGFT ನಿಯಮಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಶೂನ್ಯ-ಅಪಾಯದ ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್." },
        { title: "DHL/FedEx/UPS ಸಮನ್ವಯ", desc: "ಕ್ಲಿಯರೆನ್ಸ್ ಡೆಸ್ಕ್‌ಗಳು ಮತ್ತು ಕೊರಿಯರ್ ಪೋರ್ಟ್-ಆಫ್-ಎಂಟ್ರಿ ಸಮಸ್ಯೆಗಳ ನೇರ ನಿರ್ವಹಣೆ." },
        { title: "ಆಮದು ಸುಂಕ ನಿರ್ವಹಣೆ", desc: "ಕಸ್ಟಮ್ಸ್ ಸುಂಕಗಳ ಲೆಕ್ಕಾಚಾರ, ಪಾವತಿ ಮತ್ತು ರಸೀದಿ ನಿರ್ವಹಣೆ." },
        { title: "ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ನಿರ್ವಹಣೆ", desc: "ಕಾನೂನುಬದ್ಧ ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ದಾಖಲೆಗಳ ಸಲ್ಲಿಕೆ ಮತ್ತು ಸಂಗ್ರಹಣೆ." },
        { title: "GST ದಾಖಲೀಕರಣ", desc: "ಇನ್‌ಪುಟ್ ಕ್ರೆಡಿಟ್ ಅರ್ಹತೆಗಾಗಿ ಭಾರತೀಯ GST ಪೋರ್ಟಲ್‌ನೊಂದಿಗೆ ನಿಖರ ಹೊಂದಾಣಿಕೆ." },
        { title: "ದೇಶೀಯ ವಿತರಣೆ", desc: "ನೇರವಾಗಿ ನಿಮ್ಮ ಲ್ಯಾಬ್, ಕಾರ್ಖಾನೆ ಅಥವಾ ಕಚೇರಿಗೆ ವಿಮೆ ಮಾಡಿದ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಸಾಗಣೆ." },
        { title: "GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್", desc: "100% ಇನ್‌ಪುಟ್ ಟ್ಯಾಕ್ಸ್ ಕ್ರೆಡಿಟ್ (ITC) ಪಡೆಯಲು ನೀಡಲಾಗುವ ಅಧಿಕೃತ ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್." }
      ]
    },
    howItWorks: {
      badge: "6-ಹಂತದ ಕಾರ್ಯಪ್ರವಾಹ",
      title: "ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
      desc: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಘಟಕಗಳ ಆಯ್ಕೆಯಿಂದ ನಿಮ್ಮ ಭಾರತೀಯ ಮನೆಬಾಗಿಲಿಗೆ ತಲುಪುವವರೆಗೆ, ಸಂಪೂರ್ಣವಾಗಿ ಸುಲಭ.",
      stepPills: [
        "01 • ಲಿಂಕ್ / BOM ಹಂಚಿಕೊಳ್ಳಿ",
        "02 • ಲ್ಯಾಂಡೆಡ್ ವೆಚ್ಚ",
        "03 • INR ನಲ್ಲಿ ಪಾವತಿಸಿ",
        "04 • ಜಾಗತಿಕ ಖರೀದಿ",
        "05 • ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್",
        "06 • ಮನೆಬಾಗಿಲಿಗೆ ವಿತರಣೆ"
      ],
      stepFootnotes: [
        "ಬೆಂಬಲಿತ: Digikey, Mouser, Alibaba, LCSC, OEMಗಳು ಮತ್ತು BOMಗಳು",
        "100% ಪಾರದರ್ಶಕ INR ಲ್ಯಾಂಡೆಡ್ ಬೆಲೆ • ಯಾವುದೇ ಗುಪ್ತ ಸುಂಕಗಳಿಲ್ಲ",
        "RTGS/NEFT/UPI ಮೂಲಕ ಸ್ಥಳೀಯ ಪಾವತಿ • ಫೊರೆಕ್ಸ್ ಕಾರ್ಡ್ ಅಗತ್ಯವಿಲ್ಲ",
        "Byalance ಅಂತರರಾಷ್ಟ್ರೀಯ ಮಾರಾಟಗಾರರ ಫೊರೆಕ್ಸ್ ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸುತ್ತದೆ",
        "HSN ವರ್ಗೀಕರಣ, ICEGATE ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ ಮತ್ತು ಕೊರಿಯರ್ ಕ್ಲಿಯರೆನ್ಸ್",
        "100% ITC GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನಿಮ್ಮ ಲ್ಯಾಬ್/ಕಚೇರಿಗೆ ವಿತರಣೆ"
      ],
      steps: [
        { step: 1, title: "ಉತ್ಪನ್ನದ ಲಿಂಕ್, BOM ಅಥವಾ ಪಾರ್ಟ್ ನಂಬರ್ ಹಂಚಿಕೊಳ್ಳಿ", desc: "ಜಾಗತಿಕ ಪೂರೈಕೆದಾರರು ಮತ್ತು ಮಾರಾಟಗಾರರ ಲಿಂಕ್‌ಗಳನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ, ಅಥವಾ ನಿಮ್ಮ ಬಿಲ್ ಆಫ್ ಮೆಟೀರಿಯಲ್ಸ್ ಅನ್ನು ಲಗತ್ತಿಸಿ." },
        { step: 2, title: "ಅಂತಿಮ ಕೋಟ್ ಪಡೆಯಿರಿ", desc: "ನಾವು ಎಲ್ಲಾ ವೆಚ್ಚಗಳನ್ನು (ಫೊರೆಕ್ಸ್, ಸುಂಕ, ಸಾಗಣೆ, ನಮ್ಮ ಶುಲ್ಕ, GST) ಲೆಕ್ಕಹಾಕಿ INR ನಲ್ಲಿ ಒಂದೇ ಪಾರದರ್ಶಕ ಕೋಟ್ ಕಳುಹಿಸುತ್ತೇವೆ." },
        { step: 3, title: "ಅನುಮೋದಿಸಿ ಮತ್ತು ಪಾವತಿಸಿ", desc: "ಕೋಟ್ ಅನ್ನು ಅನುಮೋದಿಸಿ ಮತ್ತು ಸ್ಥಳೀಯವಾಗಿ INR ನಲ್ಲಿ Byalance ಗೆ ಪಾವತಿಯನ್ನು ವರ್ಗಾಯಿಸಿ." },
        { step: 4, title: "ನಾವು ಜಾಗತಿಕವಾಗಿ ಖರೀದಿಸುತ್ತೇವೆ", desc: "ನಾವು ನಮ್ಮದೇ ಆದ ಭಾರತೀಯ ವ್ಯಾಪಾರ ಸಂಸ್ಥೆಯ ಮೂಲಕ ಅಂತರರಾಷ್ಟ್ರೀಯ ಪೂರೈಕೆದಾರರಿಂದ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸಿ ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತೇವೆ." },
        { step: 5, title: "ನಾವು ಕಸ್ಟಮ್ಸ್ ಮತ್ತು ಅನುಸರಣೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ", desc: "ನಾವು HSN ವರ್ಗೀಕರಣ, ಕಸ್ಟಮ್ಸ್ ಘೋಷಣೆಗಳು, ಸುಂಕ ಪಾವತಿಗಳು ಮತ್ತು ಕ್ಯಾರಿಯರ್ ಕ್ಲಿಯರೆನ್ಸ್ ಡೆಸ್ಕ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ." },
        { step: 6, title: "ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯಾದರೂ ವಿತರಣೆ", desc: "ನೀವು ಯಾವುದೇ ಆಮದು ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಬೇಕಾಗಿಲ್ಲದಂತೆ, ನಿಮ್ಮ ಆರ್ಡರ್ ಕೇವಲ ಮಾನ್ಯ GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ಮಾತ್ರ ನಿಮ್ಮ ಬಾಗಿಲಿಗೆ ತಲುಪುತ್ತದೆ." }
      ]
    },
    quickAction: {
      title: "ಹಂತ 1 ಪ್ರಾರಂಭಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      desc: "INR ನಲ್ಲಿ ಎಲ್ಲಾ ವೆಚ್ಚಗಳನ್ನು ಒಳಗೊಂಡ ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್ ಪಡೆಯಲು ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಅಥವಾ ಬಿಲ್ ಆಫ್ ಮೆಟೀರಿಯಲ್ಸ್ ಹಂಚಿಕೊಳ್ಳಿ.",
      button: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಲಿಂಕ್ ಹಂಚಿಕೊಳ್ಳಿ"
    },
    benefits: {
      badge: "ಪ್ರಮುಖ ಅನುಕೂಲಗಳು",
      title: "ಜಾಗತಿಕ ಆಮದುಗಳಿಗಾಗಿ ಭಾರತೀಯ ಕಂಪನಿಗಳು Byalance ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತವೆ",
      desc: "ಪ್ರಕ್ರಿಯಾತ್ಮಕ ಅಡೆತಡೆಗಳು, ಅನಿರೀಕ್ಷಿತ ಕಸ್ಟಮ್ಸ್ ಮೌಲ್ಯಮಾಪನಗಳು ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ವೈರ್ ತೊಂದರೆಗಳನ್ನು ನಿವಾರಿಸಿ. Byalance ನಿಮ್ಮ ಪೂರೈಕೆ ಸರಪಳಿ ಅನುಸರಣೆಯನ್ನು ನಿರ್ವಹಿಸುವಾಗ ನೀವು ಉತ್ಪನ್ನಗಳನ್ನು ನಿರ್ಮಿಸುವತ್ತ ಗಮನಹರಿಸಿ.",
      items: [
        "ಯಾವುದೇ ಆಮದು ಅನುಭವದ ಅಗತ್ಯವಿಲ್ಲ",
        "ಕಸ್ಟಮ್ಸ್ ತಲೆನೋವುಗಳಿಲ್ಲ",
        "ಪೂರೈಕೆದಾರರೊಂದಿಗೆ ಸಂವಹನವಿಲ್ಲ",
        "ದಾಖಲೆಗಳ ತೊಂದರೆಯಿಲ್ಲ",
        "DHL ಸಮನ್ವಯದ ಅಗತ್ಯವಿಲ್ಲ",
        "ಏಕೈಕ ಸಂಪರ್ಕ ಕೇಂದ್ರ",
        "INR ನಲ್ಲಿ ಪಾರದರ್ಶಕ ಬೆಲೆ",
        "ಮಾನ್ಯ GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್ (ITC ಕ್ಲೈಮ್ ಮಾಡಿ)",
        "ವೃತ್ತಿಪರ ಆಮದು ಕಾರ್ಯಾಚರಣೆ ತಂಡ"
      ]
    },
    targetCustomers: {
      cardTitle: "ನಾವು ಯಾರಿಗೆ ಸೇವೆ ನೀಡುತ್ತೇವೆ",
      cardDesc: "ಭಾರತಕ್ಕೆ ಬಿಡಿಭಾಗಗಳು, ಸೆನ್ಸಾರ್‌ಗಳು, ಉಪಕರಣಗಳು ಮತ್ತು ಪ್ರೋಟೋಟೈಪ್‌ಗಳ ತ್ವರಿತ, ನಿಯಮಬದ್ಧ ಆಮದು ಅಗತ್ಯವಿರುವ ತಂಡಗಳಿಗೆ ವಿಶೇಷವಾಗಿ ರೂಪಿಸಲಾದ ಜಾಗತಿಕ ಖರೀದಿ.",
      footerPrompt: "ಭಾರತದಲ್ಲಿ ಕಸ್ಟಮ್ ಬಿಡಿಭಾಗಗಳು ಬೇಕೇ?",
      speakWithTeam: "ಖರೀದಿ ತಂಡದೊಂದಿಗೆ ಮಾತನಾಡಿ",
      items: [
        { title: "ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು", desc: "ಆರಂಭಿಕ ಹಂತದ ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಡೀಪ್‌ಟೆಕ್ ನಾವೀನ್ಯಕಾರರು" },
        { title: "R&D ಲ್ಯಾಬ್‌ಗಳು", desc: "ಕಾರ್ಪೊರೇಟ್ ಮತ್ತು ಖಾಸಗಿ ಸಂಶೋಧನಾ ಕೇಂದ್ರಗಳು" },
        { title: "ರೋಬೋಟಿಕ್ಸ್ ಕಂಪನಿಗಳು", desc: "ಸ್ವಾಯತ್ತ ವ್ಯವಸ್ಥೆ ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ನಿರ್ಮಾತೃಗಳು" },
        { title: "ಎಲೆಕ್ಟ್ರಾನಿಕ್ಸ್ ಕಂಪನಿಗಳು", desc: "PCB ಅಸೆಂಬ್ಲರ್‌ಗಳು ಮತ್ತು IoT ಉತ್ಪನ್ನ ತಂಡಗಳು" },
        { title: "ತಯಾರಕರು", desc: "ಕೈಗಾರಿಕಾ ಉಪಕರಣ ಮತ್ತು ಬಿಡಿಭಾಗ ಘಟಕಗಳು" },
        { title: "ಇಂಡಸ್ಟ್ರಿಯಲ್ ಆಟೋಮೇಷನ್", desc: "PLC, ಸೆನ್ಸಾರ್ ಮತ್ತು ರೋಬೋಟಿಕ್ಸ್ ಇಂಟಿಗ್ರೇಟರ್‌ಗಳು" },
        { title: "ವಿಶ್ವವಿದ್ಯಾಲಯಗಳು", desc: "ಶೈಕ್ಷಣಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ವಿಜ್ಞಾನ ವಿಭಾಗಗಳು" },
        { title: "ಎಂಜಿನಿಯರಿಂಗ್ ತಂಡಗಳು", desc: "ಪ್ರೋಟೋಟೈಪಿಂಗ್ ಮತ್ತು ಉತ್ಪನ್ನ ಅಭಿವೃದ್ಧಿ ತಂಡಗಳು" },
        { title: "MSMEಗಳು", desc: "ಭಾರತದಾದ್ಯಂತ ಬೆಳೆಯುತ್ತಿರುವ ಸಣ್ಣ ಮತ್ತು ಮಧ್ಯಮ ವ್ಯವಹಾರಗಳು" }
      ]
    },
    faq: {
      badge: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು",
      title: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು: ಜಾಗತಿಕ ಖರೀದಿ ಮತ್ತು ಆಮದು",
      desc: "ಕೋಟ್‌ಗಳು, GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು, ಕಸ್ಟಮ್ಸ್ ಮತ್ತು ಬೆಂಬಲಿತ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳ ಕುರಿತು ಸ್ಪಷ್ಟ ವಿವರಗಳು."
    },
    ctaSection: {
      badge: "ಇಂದೇ ಜಾಗತಿಕ ಖರೀದಿಯನ್ನು ಹೊರಗುತ್ತಿಗೆ ನೀಡಿ",
      title: "ಕಸ್ಟಮ್ಸ್ ಅಡೆತಡೆಗಳಿಲ್ಲದೆ ಜಾಗತಿಕವಾಗಿ ಖರೀದಿಸಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
      desc: "ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಲಿಂಕ್ ಅಥವಾ ಬಿಲ್ ಆಫ್ ಮೆಟೀರಿಯಲ್ಸ್ ಅನ್ನು ನಮಗೆ ಕಳುಹಿಸಿ. ನಾವು ನಿಮಗೆ INR ನಲ್ಲಿ ಎಲ್ಲಾ ವೆಚ್ಚಗಳನ್ನು ಒಳಗೊಂಡ ಲ್ಯಾಂಡೆಡ್ ಕೋಟ್ ಕಳುಹಿಸುತ್ತೇವೆ ಮತ್ತು GST ಟ್ಯಾಕ್ಸ್ ಇನ್‌ವಾಯ್ಸ್‌ನೊಂದಿಗೆ ನಿಮ್ಮ ಬಾಗಿಲಿಗೆ ಸಂಪೂರ್ಣ ಆಮದು ಪ್ರಕ್ರಿಯೆಯನ್ನು ನಿರ್ವಹಿಸುತ್ತೇವೆ.",
      chatWhatsapp: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
      sendEnquiry: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      footerTag: "★ ಯಾವುದೇ ಆಮದು ಅನುಭವದ ಅಗತ್ಯವಿಲ್ಲ • ಎಲ್ಲಾ ವೆಚ್ಚ ಒಳಗೊಂಡ INR ಲ್ಯಾಂಡೆಡ್ ಬೆಲೆ"
    }
  },
  te: {
    backToServices: "సేవలకు తిరిగి వెళ్ళండి",
    stepLabel: "దశ",
    breadcrumbName: "ప్రోక్యూర్మెంట్ & దిగుమతి పాటింపు",
    mainWebsite: "Byalance ప్రధాన వెబ్‌సైట్",
    mainWebsiteAria: "Byalance ప్రధాన సైట్‌ను సందర్శించండి",
    itcBadge: "100% ITC అర్హత గల GST ఇన్వాయిస్‌లు",
    trustedCities: "బెంగళూరు, హైదరాబాద్, పూణే, చెన్నై, ఢిల్లీ-NCR, ముంబై మరియు దేశవ్యాప్తంగా ఉన్న స్టార్టప్‌లు & ల్యాబ్‌లచే విశ్వసనీయమైనది.",
    flagshipBadge: "ప్రధాన సేవ",
    heroTitle: "కొనుగోలు & ",
    heroTitleHighlight: "దిగుమతి పాటింపు",
    heroSubtitle: "మీ అవుట్‌సోర్స్డ్ గ్లోబల్ ప్రోక్యూర్మెంట్ & ఇంపోర్ట్ టీమ్",
    heroDesc: "కస్టమ్స్ పేపర్‌వర్క్, అంతర్జాతీయ ఫారెక్స్ వైర్ ట్రాన్స్‌ఫర్లు, DHL క్లియరెన్స్ ఆలస్యాలు మరియు సంక్లిష్టమైన దిగుమతి డాక్యుమెంటేషన్ గురించి చింతించడం మానేయండి. మాకు ప్రొడక్ట్ లింక్ లేదా బిల్ ఆఫ్ మెటీరియల్స్ పంపండి, మేము గ్లోబల్ కొనుగోలు, కస్టమ్స్ క్లియరెన్స్ నిర్వహించి చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో భారతదేశంలో ఎక్కడికైనా నేరుగా మీ ఇంటి వద్దకు డెలివరీ చేస్తాము.",
    shareWhatsapp: "వాట్సాప్‌లో ప్రొడక్ట్ లింక్ షేర్ చేయండి",
    requestQuote: "ల్యాండెడ్ కోట్ అభ్యర్థించండి",
    diagram: {
      aria1: "ప్రోక్యూర్మెంట్ లింక్ షేరింగ్ ప్రక్రియ",
      aria2: "ల్యాండెడ్ కాస్ట్ INR చెల్లింపు ప్రక్రియ",
      aria3: "కస్టమ్స్ క్లియరెన్స్ & డోర్‌స్టెప్ డెలివరీ ప్రక్రియ",
      clientTitle: "క్లయింట్ (స్టార్టప్ / R&D)",
      sharesLabel: "లింక్ లేదా BOM షేర్ చేయండి:",
      bullet1: "• గ్లోబల్ సప్లయర్ లింక్‌లు",
      bullet2: "• పార్ట్ నంబర్లు / డేటాషీట్లు",
      bullet3: "• కావలసిన పరిమాణం",
      urlBom: "URL / BOM",
      opsTitle: "Byalance ఆపరేషన్స్",
      check1: "సోర్సింగ్ తనిఖీ",
      check2: "HSN వర్గీకరణ",
      check3: "ల్యాండెడ్ ఖర్చు అంచనా",
      calculating: "కోట్ లెక్కింపు జరుగుతోంది",
      breakdownTitle: "తుది కోట్ వివరాలు",
      noSurprises: "దాచిన ఛార్జీలు లేవు",
      cost1: "• గ్లోబల్ పార్ట్స్ ధర",
      cost2: "• దిగుమతి సుంకం & కస్టమ్స్",
      cost3: "• ఫ్రైట్ + GST ఇన్వాయిస్",
      payInr: "INR చెల్లించండి",
      orderConfirmed: "ఆర్డర్ నిర్ధారించబడింది",
      forex1: "ఫారెక్స్ వైర్ ప్రారంభం",
      forex2: "అంతర్జాతీయ చెల్లింపు పూర్తి",
      badge1: "• శూన్య ఫారెక్స్ శ్రమ",
      badge2: "• సింగిల్ పాయింట్ కాంటాక్ట్",
      customsTitle: "కస్టమ్స్ & పాటింపు",
      cust1: "• బిల్ ఆఫ్ ఎంట్రీ దాఖలు",
      cust2: "• సుంకాలు క్లియర్",
      cust3: "• DHL/FedEx కోఆర్డినేషన్",
      compliantTag: "100% పన్ను నిబంధనల పాటింపు",
      doorstepArrow: "డోర్‌స్టెప్ ఎక్స్‌ప్రెస్",
      deliveredTitle: "భారతదేశంలో డెలివరీ",
      deliv1: "ఉత్పత్తి సురక్షితంగా",
      deliv2: "ల్యాబ్ / ఫ్యాక్టరీకి చేరింది.",
      gstInvoice: "GST టాక్స్ ఇన్వాయిస్ ✓"
    },
    steps: [
      {
        title: "1. లింక్, BOM లేదా పార్ట్ నం. షేర్ చేయండి",
        desc: "వాట్సాప్ లేదా ఈమెయిల్ ద్వారా మీ ప్రొడక్ట్ లింక్, పార్ట్ నంబర్లు లేదా బిల్ ఆఫ్ మెటీరియల్స్‌ను మాకు పంపండి.",
        stageLabel: "దశ 1: లింక్ మరియు అభ్యర్థన సమర్పణ"
      },
      {
        title: "2. కోట్ పొందండి & INR లో చెల్లించండి",
        desc: "మేము INR లో అన్ని ఖర్చులతో కూడిన కోట్ (ప్రొడక్ట్, ఫారెక్స్, కస్టమ్స్ డ్యూటీ, షిప్పింగ్, మా ఫీజు, GST) అందిస్తాము. మీరు ఆమోదించి INR లో చెల్లిస్తారు.",
        stageLabel: "దశ 2: INR లో పారదర్శక ల్యాండెడ్ కోట్"
      },
      {
        title: "3. మేము దిగుమతి, క్లియర్ & డెలివరీ చేస్తాము",
        desc: "మేము కస్టమ్స్ క్లియరెన్స్, DHL/FedEx కోఆర్డినేషన్, బిల్ ఆఫ్ ఎంట్రీని నిర్వహించి GST టాక్స్ ఇన్వాయిస్‌తో మీ ఇంటి వద్దకు డెలివరీ చేస్తాము.",
        stageLabel: "దశ 3: కస్టమ్స్ క్లియరెన్స్ & డోర్‌స్టెప్ డెలివరీ"
      }
    ],
    positioning: {
      badge: "Byalance అంటే ఏమిటి",
      title: "Byalance అనేది ",
      titleHighlight: "మీ అవుట్‌సోర్స్డ్ గ్లోబల్ ప్రోక్యూర్మెంట్ విభాగం",
      desc: "Byalance తన స్వంత వ్యాపార సంస్థ ద్వారా భారతదేశం వెలుపల నుండి ఉత్పత్తులను కొనుగోలు చేసి దిగుమతి చేసుకుంటుంది, కస్టమ్స్ క్లియరెన్స్ నిర్వహిస్తుంది మరియు పారదర్శక ఫీజుతో భారతీయ స్టార్టప్‌లు, R&D ల్యాబ్‌లు, తయారీదారులు మరియు SMEలకు డెలివరీ చేస్తుంది. ఎటువంటి దాచిన ట్రేడర్ మార్కప్‌లు లేవు; మేము మీ అవుట్‌సోర్స్డ్ ప్రోక్యూర్మెంట్ టీమ్‌గా పనిచేస్తాము.",
      highlight: "కస్టమర్లు సరఫరాదారులు, కొరియర్లు, కస్టమ్స్ లేదా దిగుమతి పేపర్‌వర్క్‌తో వ్యవహరించాల్సిన అవసరం లేదు. వారు కేవలం మాకు ప్రొడక్ట్ లింక్ పంపితే చాలు, మేమే అంతా చూసుకుంటాము.",
      cta: "ప్రొడక్ట్ లింక్ పంపండి"
    },
    servicesScope: {
      badge: "పూర్తి పరిధి",
      title: "గ్లోబల్ ప్రోక్యూర్మెంట్ & ఇంపోర్ట్‌లో చేర్చబడిన సేవలు",
      desc: "14 ప్రత్యేక ఆపరేషనల్ సేవలు ఒకే సులువైన, అవాంతరాలు లేని వర్క్‌ఫ్లోలో ప్యాక్ చేయబడ్డాయి.",
      items: [
        { title: "గ్లోబల్ సప్లయర్ సోర్సింగ్", desc: "ప్రపంచవ్యాప్తంగా ఏ విక్రేత లేదా OEM నుండి అయినా విడిభాగాలు మరియు పరికరాలను సేకరించడం." },
        { title: "ప్రోక్యూర్మెంట్ మేనేజ్‌మెంట్", desc: "లింక్ నుండి డోర్‌స్టెప్ వరకు ఎండ్-టు-ఎండ్ కొనుగోలు జీవితచక్ర నిర్వహణ." },
        { title: "RFQ మేనేజ్‌మెంట్", desc: "అత్యుత్తమ గ్లోబల్ ధరను పొందేందుకు Request for Quotation చర్చలు." },
        { title: "అంతర్జాతీయ సప్లయర్ చెల్లింపులు", desc: "గ్లోబల్ సరఫరాదారులకు సులువైన ఫారెక్స్ వైర్లు మరియు అంతర్జాతీయ చెల్లింపులు." },
        { title: "దిగుమతి డాక్యుమెంటేషన్", desc: "కస్టమ్స్ ఫారాలు, కమర్షియల్ ఇన్వాయిస్‌లు & ప్యాకింగ్ లిస్టుల పూర్తి తయారీ." },
        { title: "HSN వర్గీకరణ", desc: "నిబంధనల పాటింపును నిర్ధారించడానికి ఖచ్చితమైన Harmonized System Code నిర్ధారణ." },
        { title: "ల్యాండెడ్ ఖర్చు అంచనా", desc: "ఆర్డర్ నిర్ధారణకు ముందు అన్ని ఖర్చులతో కూడిన పారదర్శక INR కోట్లు." },
        { title: "కస్టమ్స్ పాటింపు", desc: "భారతీయ దిగుమతి చట్టాలు & DGFT నియమాలకు అనుగుణంగా శూన్య-ప్రమాద కస్టమ్స్ క్లియరెన్స్." },
        { title: "DHL/FedEx/UPS కోఆర్డినేషన్", desc: "క్లియరెన్స్ డెస్క్‌లు మరియు కొరియర్ పోర్ట్-ఆఫ్-ఎంట్రీ సమస్యల ప్రత్యక్ష నిర్వహణ." },
        { title: "దిగుమతి సుంకం నిర్వహణ", desc: "కస్టమ్స్ సుంకాల లెక్కింపు, చెల్లింపు మరియు రసీదు నిర్వహణ." },
        { title: "బిల్ ఆఫ్ ఎంట్రీ నిర్వహణ", desc: "చట్టబద్ధమైన బిల్ ఆఫ్ ఎంట్రీ పత్రాల దాఖలు మరియు ఆర్కైవింగ్." },
        { title: "GST డాక్యుమెంటేషన్", desc: "ఇన్‌పుట్ క్రెడిట్ అర్హత కోసం భారతీయ GST పోర్టల్‌తో సరైన సమన్వయం." },
        { title: "దేశీయ డెలివరీ", desc: "మీ ల్యాబ్, ఫ్యాక్టరీ లేదా ఆఫీసుకు నేరుగా బీమా చేయబడిన ఎక్స్‌ప్రెస్ రవాణా." },
        { title: "GST టాక్స్ ఇన్వాయిస్", desc: "100% ఇన్‌పుట్ టాక్స్ క్రెడిట్ (ITC) పొందడానికి జారీ చేయబడే అధికారిక టాక్స్ ఇన్వాయిస్." }
      ]
    },
    howItWorks: {
      badge: "6-దశల వర్క్‌ఫ్లో",
      title: "గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి ఎలా పనిచేస్తుంది",
      desc: "అంతర్జాతీయ కాంపోనెంట్ ఎంపిక నుండి మీ భారతీయ ఇంటి గుమ్మం వరకు, పూర్తిగా శ్రమలేనిది.",
      stepPills: [
        "01 • లింక్ / BOM షేర్ చేయండి",
        "02 • ల్యాండెడ్ ఖర్చు",
        "03 • INR లో చెల్లించండి",
        "04 • గ్లోబల్ కొనుగోలు",
        "05 • కస్టమ్స్ క్లియరెన్స్",
        "06 • డోర్‌స్టెప్ డెలివరీ"
      ],
      stepFootnotes: [
        "మద్దతు: Digikey, Mouser, Alibaba, LCSC, OEMలు & BOMలు",
        "100% పారదర్శక INR ల్యాండెడ్ ధర • దాచిన సుంకాలు లేవు",
        "RTGS/NEFT/UPI ద్వారా స్థానిక చెల్లింపు • ఫారెక్స్ కార్డ్ అవసరం లేదు",
        "Byalance అంతర్జాతీయ విక్రేత ఫారెక్స్ చెల్లింపును పూర్తి చేస్తుంది",
        "HSN వర్గీకరణ, ICEGATE బిల్ ఆఫ్ ఎంట్రీ & కొరియర్ క్లియరెన్స్",
        "100% ITC GST టాక్స్ ఇన్వాయిస్‌తో మీ ల్యాబ్/ఆఫీసుకు డెలివరీ"
      ],
      steps: [
        { step: 1, title: "ప్రొడక్ట్ లింక్, BOM లేదా పార్ట్ నంబర్ షేర్ చేయండి", desc: "గ్లోబల్ సప్లయర్లు మరియు విక్రేతల నుండి లింక్‌లను మాకు పంపండి, లేదా మీ బిల్ ఆఫ్ మెటీరియల్స్‌ను జత చేయండి." },
        { step: 2, title: "తుది కోట్ పొందండి", desc: "మేము అన్ని ఖర్చులను (ఫారెక్స్, డ్యూటీ, షిప్పింగ్, మా ఫీజు, GST) లెక్కించి INR లో ఒకే పారదర్శక కోట్ పంపుతాము." },
        { step: 3, title: "ఆమోదించండి & చెల్లించండి", desc: "కోట్‌ను ఆమోదించి స్థానికంగా INR లో Byalance కు చెల్లింపును బదిలీ చేయండి." },
        { step: 4, title: "మేము గ్లోబల్‌గా కొనుగోలు చేస్తాము", desc: "మేము మా స్వంత భారతీయ వ్యాపార సంస్థ ద్వారా అంతర్జాతీయ సరఫరాదారుల నుండి వస్తువులను కొనుగోలు చేసి దిగుమతి చేసుకుంటాము." },
        { step: 5, title: "మేము కస్టమ్స్ & పాటింపును నిర్వహిస్తాము", desc: "మేము HSN వర్గీకరణ, కస్టమ్స్ డిక్లరేషన్లు, సుంక చెల్లింపులు మరియు క్యారియర్ క్లియరెన్స్ డెస్క్‌లను నిర్వహిస్తాము." },
        { step: 6, title: "భారతదేశంలో ఎక్కడికైనా డెలివరీ", desc: "మీరు ఎటువంటి దిగుమతి డాక్యుమెంటేషన్ నిర్వహించాల్సిన అవసరం లేకుండా, మీ ఆర్డర్ కేవలం చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్‌తో మాత్రమే మీ ఇంటి వద్దకు చేరుతుంది." }
      ]
    },
    quickAction: {
      title: "దశ 1 ప్రారంభించడానికి సిద్ధంగా ఉన్నారా?",
      desc: "INR లో అన్ని ఖర్చులతో కూడిన ల్యాండెడ్ కోట్ పొందడానికి ప్రొడక్ట్ లింక్ లేదా బిల్ ఆఫ్ మెటీరియల్స్ షేర్ చేయండి.",
      button: "వాట్సాప్‌లో లింక్ షేర్ చేయండి"
    },
    benefits: {
      badge: "ముఖ్య ప్రయోజనాలు",
      title: "గ్లోబల్ దిగుమతుల కోసం భారతీయ కంపెనీలు Byalance ని ఎందుకు ఎంచుకుంటాయి",
      desc: "ప్రక్రియ పరమైన అడ్డంకులు, ఊహించని కస్టమ్స్ మదింపులు మరియు అంతర్జాతీయ వైర్ తలనొప్పులను తొలగించండి. Byalance మీ సరఫరా గొలుసు నిబంధనలను నిర్వహిస్తుండగా మీరు ఉత్పత్తులను నిర్మించడంపై దృష్టి పెట్టండి.",
      items: [
        "దిగుమతి అనుభవం అవసరం లేదు",
        "కస్టమ్స్ తలనొప్పులు లేవు",
        "సరఫరాదారులతో సంభాషణ లేదు",
        "డాక్యుమెంటేషన్ శ్రమ లేదు",
        "DHL కోఆర్డినేషన్ లేదు",
        "సింగిల్ పాయింట్ ఆఫ్ కాంటాక్ట్",
        "INR లో పారదర్శక ధరలు",
        "చెల్లుబాటు అయ్యే GST టాక్స్ ఇన్వాయిస్ (ITC క్లెయిమ్ చేయండి)",
        "ప్రొఫెషనల్ ఇంపోర్ట్ ఆపరేషన్స్ టీమ్"
      ]
    },
    targetCustomers: {
      cardTitle: "మేము ఎవరికి సేవలు అందిస్తాము",
      cardDesc: "భారతదేశంలోకి కాంపోనెంట్లు, సెన్సార్లు, పరికరాలు మరియు ప్రోటోటైప్‌ల వేగవంతమైన, నియమబద్ధమైన దిగుమతి అవసరమయ్యే బృందాల కోసం రూపొందించబడిన గ్లోబల్ ప్రోక్యూర్మెంట్.",
      footerPrompt: "భారతదేశంలో కస్టమ్ విడిభాగాలు అవసరమా?",
      speakWithTeam: "ప్రోక్యూర్మెంట్ టీమ్‌తో మాట్లాడండి",
      items: [
        { title: "స్టార్టప్‌లు", desc: "ప్రారంభ దశ హార్డ్‌వేర్ మరియు డీప్‌టెక్ ఇన్నోవేటర్లు" },
        { title: "R&D ల్యాబ్‌లు", desc: "కార్పొరేట్ మరియు ప్రైవేట్ పరిశోధనా కేంద్రాలు" },
        { title: "రోబోటిక్స్ కంపెనీలు", desc: "స్వయంప్రతిపత్త వ్యవస్థ మరియు హార్డ్‌వేర్ నిర్మాతలు" },
        { title: "ఎలక్ట్రానిక్స్ కంపెనీలు", desc: "PCB అసెంబ్లర్లు మరియు IoT ప్రొడక్ట్ టీమ్‌లు" },
        { title: "తయారీదారులు", desc: "పారిశ్రామిక పరికరాలు మరియు విడిభాగాల ప్లాంట్లు" },
        { title: "ఇండస్ట్రియల్ ఆటోమేషన్", desc: "PLC, సెన్సార్ మరియు రోబోటిక్స్ ఇంటిగ్రేటర్లు" },
        { title: "యూనివర్సిటీలు", desc: "అకడమిక్ ఇంజనీరింగ్ మరియు సైన్స్ విభాగాలు" },
        { title: "ఇంజనీరింగ్ టీమ్‌లు", desc: "ప్రోటోటైపింగ్ మరియు ఉత్పత్తి అభివృద్ధి బృందాలు" },
        { title: "MSMEలు", desc: "భారతదేశం అంతటా పెరుగుతున్న చిన్న మరియు మధ్య తరహా వ్యాపారాలు" }
      ]
    },
    faq: {
      badge: "మీ ప్రశ్నలకు సమాధానాలు",
      title: "తరచుగా అడిగే ప్రశ్నలు: గ్లోబల్ ప్రోక్యూర్మెంట్ & దిగుమతి",
      desc: "కోట్లు, GST టాక్స్ ఇన్వాయిస్‌లు, కస్టమ్స్ మరియు మద్దతు ఉన్న ప్లాట్‌ఫారమ్‌లపై స్పష్టమైన వివరాలు."
    },
    ctaSection: {
      badge: "ఈరోజే గ్లోబల్ ప్రోక్యూర్మెంట్ అవుట్‌సోర్స్ చేయండి",
      title: "కస్టమ్స్ అడ్డంకులు లేకుండా గ్లోబల్‌గా కొనుగోలు చేయడానికి సిద్ధంగా ఉన్నారా?",
      desc: "మీ ప్రొడక్ట్ లింక్ లేదా బిల్ ఆఫ్ మెటీరియల్స్ మాకు పంపండి. మేము మీకు INR లో అన్ని ఖర్చులతో కూడిన ల్యాండెడ్ కోట్ పంపుతాము మరియు GST టాక్స్ ఇన్వాయిస్‌తో మీ ఇంటి వద్దకు పూర్తి దిగుమతి ప్రక్రియను నిర్వహిస్తాము.",
      chatWhatsapp: "వాట్సాప్‌లో చాట్ చేయండి",
      sendEnquiry: "విచారణ పంపండి",
      footerTag: "★ దిగుమతి అనుభవం అవసరం లేదు • అన్ని ఖర్చులతో కూడిన INR ల్యాండెడ్ ధర"
    }
  },
  mr: {
    backToServices: "सेवांवर परत जा",
    stepLabel: "टप्पा",
    breadcrumbName: "खरेदी आणि आयात अनुपालन",
    mainWebsite: "Byalance मुख्य वेबसाइट",
    mainWebsiteAria: "Byalance मुख्य वेबसाइटला भेट द्या",
    itcBadge: "100% ITC पात्र GST इनव्हॉइस",
    trustedCities: "बेंगळुरू, हैदराबाद, पुणे, चेन्नई, दिल्ली-NCR, मुंबई आणि देशभरातील स्टार्टअप्स व लॅब्सद्वारे विश्वसनीय.",
    flagshipBadge: "प्रमुख सेवा",
    heroTitle: "खरेदी आणि ",
    heroTitleHighlight: "आयात अनुपालन",
    heroSubtitle: "तुमची आउटसोर्स केलेली जागतिक खरेदी आणि आयात टीम",
    heroDesc: "सीमा शुल्क कागदपत्रे, आंतरराष्ट्रीय फॉरेक्स वायर ट्रान्सफर, DHL क्लिअरन्स विलंब आणि गुंतागुंतीच्या आयात दस्तऐवजांची चिंता सोडा. फक्त आम्हाला उत्पादनाची लिंक किंवा बिल ऑफ मटेरियल्स पाठवा, आणि आम्ही जागतिक खरेदी, सीमा शुल्क क्लिअरन्स हाताळतो आणि वैध GST टॅक्स इनव्हॉइससह भारतात कोठेही थेट तुमच्या दारापर्यंत डिलिव्हरी करतो.",
    shareWhatsapp: "व्हॉट्सॲपवर उत्पादन लिंक शेअर करा",
    requestQuote: "लँडेड कोटेशनची विनंती करा",
    diagram: {
      aria1: "खरेदी लिंक शेअर करण्याची प्रक्रिया",
      aria2: "लँडेड खर्च INR भरणा प्रक्रिया",
      aria3: "सीमा शुल्क क्लिअरन्स व डोरस्टेप डिलिव्हरी प्रक्रिया",
      clientTitle: "ग्राहक (स्टार्टअप / R&D)",
      sharesLabel: "लिंक किंवा BOM शेअर करा:",
      bullet1: "• जागतिक पुरवठादार लिंक्स",
      bullet2: "• पार्ट नंबर / डेटाशीट",
      bullet3: "• आवश्यक संख्या",
      urlBom: "URL / BOM",
      opsTitle: "Byalance ऑपरेशन्स",
      check1: "सोर्सिंग तपासणी",
      check2: "HSN वर्गीकरण",
      check3: "लँडेड खर्च अंदाज",
      calculating: "कोटेशन मोजणी सुरू आहे",
      breakdownTitle: "अंतिम कोटेशन तपशील",
      noSurprises: "छुपा खर्च नाही",
      cost1: "• जागतिक घटक किंमत",
      cost2: "• आयात शुल्क व कस्टम्स",
      cost3: "• फ्रेट + GST इनव्हॉइस",
      payInr: "INR भरा",
      orderConfirmed: "ऑर्डर निश्चित झाली",
      forex1: "फॉरेक्स वायर सुरू",
      forex2: "परदेशी पुरवठादाराला भरणा",
      badge1: "• शून्य फॉरेक्स त्रास",
      badge2: "• एकल संपर्क केंद्र",
      customsTitle: "कस्टम्स आणि अनुपालन",
      cust1: "• बिल ऑफ एंट्री दाखल",
      cust2: "• शुल्क क्लिअर",
      cust3: "• DHL/FedEx समन्वय",
      compliantTag: "100% कर नियम पालन",
      doorstepArrow: "डोरस्टेप एक्सप्रेस",
      deliveredTitle: "भारतात डिलिव्हरी पूर्ण",
      deliv1: "उत्पादन सुरक्षितपणे",
      deliv2: "लॅब / कारखान्यात पोहोचले.",
      gstInvoice: "GST टॅक्स इनव्हॉइस ✓"
    },
    steps: [
      {
        title: "1. लिंक, BOM किंवा पार्ट नं. शेअर करा",
        desc: "व्हॉट्सॲप किंवा ईमेलद्वारे आम्हाला तुमची उत्पादनाची लिंक, पार्ट नंबर किंवा बिल ऑफ मटेरियल्स पाठवा.",
        stageLabel: "टप्पा 1: लिंक व विनंती सादर करणे"
      },
      {
        title: "2. कोटेशन मिळवा आणि INR मध्ये भरा",
        desc: "आम्ही INR मध्ये सर्व खर्चांसह कोटेशन (उत्पादन, फॉरेक्स, सीमा शुल्क, शिपिंग, आमचे शुल्क, GST) देतो. तुम्ही ते मंजूर करता आणि INR मध्ये भरणा करता.",
        stageLabel: "टप्पा 2: INR मध्ये पारदर्शक लँडेड कोटेशन"
      },
      {
        title: "3. आम्ही आयात, क्लिअर आणि डिलिव्हरी करतो",
        desc: "आम्ही सीमा शुल्क क्लिअरन्स, DHL/FedEx समन्वय, बिल ऑफ एंट्री हाताळतो आणि GST टॅक्स इनव्हॉइससह तुमच्या दारापर्यंत डिलिव्हरी करतो.",
        stageLabel: "टप्पा 3: सीमा शुल्क क्लिअरन्स आणि डोरस्टेप डिलिव्हरी"
      }
    ],
    positioning: {
      badge: "Byalance काय आहे",
      title: "Byalance आहे ",
      titleHighlight: "तुमचा आउटसोर्स केलेला जागतिक खरेदी विभाग",
      desc: "Byalance स्वतःच्या व्यावसायिक संस्थेमार्फत भारताबाहेरून उत्पादने खरेदी करून आयात करते, सीमा शुल्क क्लिअरन्स हाताळते आणि पारदर्शक शुल्कासह भारतीय स्टार्टअप्स, R&D लॅब्स, उत्पादक व SMEs ना डिलिव्हरी देते. कोणतेही छुपे व्यापारी मार्कअप नाहीत; आम्ही तुमची आउटसोर्स केलेली खरेदी टीम म्हणून काम करतो.",
      highlight: "ग्राहकांना पुरवठादार, कुरियर, कस्टम्स किंवा आयात कागदपत्रांशी व्यवहार करावा लागत नाही. ते फक्त आम्हाला उत्पादनाची लिंक पाठवतात, आणि आम्ही सर्व काही हाताळतो.",
      cta: "उत्पादन लिंक पाठवा"
    },
    servicesScope: {
      badge: "संपूर्ण व्याप्ती",
      title: "जागतिक खरेदी आणि आयातीमध्ये समाविष्ट सेवा",
      desc: "14 विशेष ऑपरेशन्स सेवा एका अखंड, त्रासमुक्त कार्यप्रणालीमध्ये पॅक केल्या आहेत.",
      items: [
        { title: "जागतिक पुरवठादार सोर्सिंग", desc: "जगभरातील कोणत्याही विक्रेत्याकडून किंवा OEM कडून सुटे भाग आणि उपकरणे मिळवणे." },
        { title: "खरेदी व्यवस्थापन", desc: "लिंकपासून दारापर्यंत एंड-टू-एंड खरेदी जीवनचक्र व्यवस्थापन." },
        { title: "RFQ व्यवस्थापन", desc: "सर्वोत्तम जागतिक किंमत मिळवण्यासाठी Request for Quotation वाटाघाटी." },
        { title: "आंतरराष्ट्रीय पुरवठादार देयके", desc: "जागतिक पुरवठादारांना अखंड फॉरेक्स वायर आणि आंतरराष्ट्रीय पेमेंट." },
        { title: "आयात दस्तऐवजीकरण", desc: "सीमा शुल्क फॉर्म्स, कमर्शियल इनव्हॉइस आणि पॅकिंग लिस्टची पूर्ण तयारी." },
        { title: "HSN वर्गीकरण", desc: "अनुपालन सुनिश्चित करण्यासाठी अचूक Harmonized System Code निश्चित करणे." },
        { title: "लँडेड खर्च अंदाज", desc: "ऑर्डर निश्चित करण्यापूर्वी सर्व खर्चांसह पारदर्शक INR कोटेशन्स." },
        { title: "सीमा शुल्क अनुपालन", desc: "भारतीय आयात कायदे व DGFT नियमांचे पालन करून शून्य-जोखीम कस्टम्स क्लिअरन्स." },
        { title: "DHL/FedEx/UPS समन्वय", desc: "क्लिअरन्स डेस्क आणि कुरियर पोर्ट-ऑफ-एंट्री समस्यांचे थेट व्यवस्थापन." },
        { title: "आयात शुल्क व्यवस्थापन", desc: "सीमा शुल्कासाठी गणना, भरणा आणि पावती व्यवस्थापन." },
        { title: "बिल ऑफ एंट्री व्यवस्थापन", desc: "कायदेशीर बिल ऑफ एंट्री कागदपत्रे दाखल करणे आणि संग्रहित करणे." },
        { title: "GST दस्तऐवजीकरण", desc: "इनपुट क्रेडिट पात्रतेसाठी भारतीय GST पोर्टलशी योग्य समन्वय." },
        { title: "देशांतर्गत डिलिव्हरी", desc: "थेट तुमच्या लॅब, कारखान्यात किंवा कार्यालयात विमाकृत एक्सप्रेस वाहतूक." },
        { title: "GST टॅक्स इनव्हॉइस", desc: "100% इनपुट टॅक्स क्रेडिट (ITC) सक्षम करण्यासाठी जारी केलेले अधिकृत टॅक्स इनव्हॉइस." }
      ]
    },
    howItWorks: {
      badge: "6-टप्प्यांची कार्यप्रणाली",
      title: "जागतिक खरेदी आणि आयात कसे कार्य करते",
      desc: "आंतरराष्ट्रीय घटक निवडीपासून तुमच्या भारतीय दारापर्यंत, पूर्णपणे सहज.",
      stepPills: [
        "01 • लिंक / BOM शेअर करा",
        "02 • लँडेड खर्च",
        "03 • INR मध्ये भरा",
        "04 • जागतिक खरेदी",
        "05 • कस्टम्स क्लिअरन्स",
        "06 • दारापर्यंत डिलिव्हरी"
      ],
      stepFootnotes: [
        "समर्थित: Digikey, Mouser, Alibaba, LCSC, OEMs व BOMs",
        "100% पारदर्शक INR लँडेड किंमत • कोणतेही छुपे शुल्क नाही",
        "RTGS/NEFT/UPI द्वारे स्थानिक पेमेंट • फॉरेक्स कार्डची गरज नाही",
        "Byalance आंतरराष्ट्रीय विक्रेत्याचे फॉरेक्स पेमेंट पूर्ण करते",
        "HSN वर्गीकरण, ICEGATE बिल ऑफ एंट्री व कुरियर क्लिअरन्स",
        "100% ITC GST टॅक्स इनव्हॉइससह तुमच्या लॅब/ऑफिसमध्ये डिलिव्हरी"
      ],
      steps: [
        { step: 1, title: "उत्पादन लिंक, BOM किंवा पार्ट नंबर शेअर करा", desc: "जागतिक पुरवठादार आणि विक्रेत्यांकडील लिंक्स आम्हाला पाठवा, किंवा तुमचे बिल ऑफ मटेरियल्स जोडा." },
        { step: 2, title: "अंतिम कोटेशन मिळवा", desc: "आम्ही सर्व खर्च (फॉरेक्स, ड्युटी, शिपिंग, आमचे शुल्क, GST) मोजतो आणि INR मध्ये एकच पारदर्शक कोटेशन पाठवतो." },
        { step: 3, title: "मंजूर करा आणि भरा", desc: "कोटेशन मंजूर करा आणि स्थानिक पातळीवर INR मध्ये Byalance ला पेमेंट ट्रान्सफर करा." },
        { step: 4, title: "आम्ही जागतिक स्तरावर खरेदी करतो", desc: "आम्ही आमच्या स्वतःच्या भारतीय व्यावसायिक संस्थेमार्फत आंतरराष्ट्रीय पुरवठादारांकडून वस्तू खरेदी करतो आणि आयात करतो." },
        { step: 5, title: "आम्ही कस्टम्स आणि अनुपालन हाताळतो", desc: "आम्ही HSN वर्गीकरण, सीमा शुल्क घोषणा, शुल्क भरणा आणि कॅरियर क्लिअरन्स डेस्कचे व्यवस्थापन करतो." },
        { step: 6, title: "भारतात कोठेही डिलिव्हरी", desc: "तुम्हाला कोणतेही आयात दस्तऐवज हाताळण्याची गरज नसताना, तुमची ऑर्डर केवळ वैध GST टॅक्स इनव्हॉइससह तुमच्या दारात पोहोचते." }
      ]
    },
    quickAction: {
      title: "टप्पा 1 सुरू करण्यासाठी तयार आहात?",
      desc: "INR मध्ये सर्व खर्चांसह लँडेड कोटेशन मिळवण्यासाठी उत्पादनाची लिंक किंवा बिल ऑफ मटेरियल्स शेअर करा.",
      button: "व्हॉट्सॲपवर लिंक शेअर करा"
    },
    benefits: {
      badge: "प्रमुख फायदे",
      title: "भारतीय कंपन्या जागतिक आयातीसाठी Byalance का निवडतात",
      desc: "प्रक्रियात्मक अडथळे, अनपेक्षित सीमा शुल्क मूल्यांकन आणि आंतरराष्ट्रीय वायरचा मनस्ताप दूर करा. Byalance तुमच्या पुरवठा साखळी अनुपालनाचे व्यवस्थापन करत असताना तुम्ही उत्पादने तयार करण्यावर लक्ष केंद्रित करा.",
      items: [
        "आयात अनुभवाची गरज नाही",
        "कस्टम्सची कोणतीही डोकेदुखी नाही",
        "पुरवठादाराशी कोणताही संवाद नाही",
        "कागदपत्रांचा कोणताही त्रास नाही",
        "DHL समन्वयाची गरज नाही",
        "संपर्काचा एकच केंद्रबिंदू",
        "INR मध्ये पारदर्शक दर",
        "वैध GST टॅक्स इनव्हॉइस (ITC क्लेम करा)",
        "व्यावसायिक आयात ऑपरेशन्स टीम"
      ]
    },
    targetCustomers: {
      cardTitle: "आम्ही कोणाला सेवा देतो",
      cardDesc: "भारतात घटक, सेन्सर्स, उपकरणे आणि प्रोटोटाइपची जलद, अनुपालित आयात आवश्यक असलेल्या टीम्ससाठी तयार केलेली जागतिक खरेदी.",
      footerPrompt: "भारतात कस्टम सुटे भाग हवे आहेत?",
      speakWithTeam: "खरेदी टीमशी बोला",
      items: [
        { title: "स्टार्टअप्स", desc: "प्रारंभिक टप्प्यातील हार्डवेअर आणि डीपटेक इनोव्हेटर्स" },
        { title: "R&D लॅब्स", desc: "कॉर्पोरेट आणि खाजगी संशोधन केंद्रे" },
        { title: "रोबोटिक्स कंपन्या", desc: "स्वायत्त प्रणाली आणि हार्डवेअर उत्पादक" },
        { title: "इलेक्ट्रॉनिक्स कंपन्या", desc: "PCB असेंबलर्स आणि IoT प्रॉडक्ट टीम्स" },
        { title: "उत्पादक", desc: "औद्योगिक उपकरणे आणि घटक प्रकल्प" },
        { title: "इंडस्ट्रियल ऑटोमेशन", desc: "PLC, सेन्सर आणि रोबोटिक्स इंटिग्रेटर्स" },
        { title: "विद्यापीठे", desc: "शैक्षणिक अभियांत्रिकी व विज्ञान विभाग" },
        { title: "इंजिनिअरिंग टीम्स", desc: "प्रोटोटायपिंग आणि उत्पादन विकास पथके" },
        { title: "MSMEs", desc: "संपूर्ण भारतभरातील वाढणारे लहान व मध्यम व्यवसाय" }
      ]
    },
    faq: {
      badge: "तुमच्या प्रश्नांची उत्तरे",
      title: "सतत विचारले जाणारे प्रश्न: जागतिक खरेदी व आयात",
      desc: "कोटेशन्स, GST टॅक्स इनव्हॉइस, कस्टम्स आणि समर्थित प्लॅटफॉर्मबद्दल स्पष्ट माहिती."
    },
    ctaSection: {
      badge: "आजच जागतिक खरेदी आउटसोर्स करा",
      title: "कस्टम्स अडथळ्यांशिवाय जागतिक स्तरावर खरेदीसाठी तयार आहात?",
      desc: "आम्हाला तुमची उत्पादनाची लिंक किंवा बिल ऑफ मटेरियल्स पाठवा. आम्ही तुम्हाला INR मध्ये सर्व खर्चांसह लँडेड कोटेशन पाठवू आणि GST टॅक्स इनव्हॉइससह तुमच्या दारापर्यंत संपूर्ण आयात प्रक्रिया हाताळू.",
      chatWhatsapp: "व्हॉट्सॲपवर चॅट करा",
      sendEnquiry: "चौकशी पाठवा",
      footerTag: "★ आयात अनुभवाची गरज नाही • सर्व खर्चांसह INR लँडेड दर"
    }
  },
  ta: {
    backToServices: "சேவைகளுக்குத் திரும்பு",
    stepLabel: "படி",
    breadcrumbName: "கொள்முதல் மற்றும் இறக்குமதி இணக்கம்",
    mainWebsite: "Byalance முதன்மை இணையதளம்",
    mainWebsiteAria: "Byalance முதன்மை தளத்திற்குச் செல்லவும்",
    itcBadge: "100% ITC தகுதியான GST இன்வாய்ஸ்கள்",
    trustedCities: "பெங்களூரு, ஹைதராபாத், புனே, சென்னை, டெல்லி-NCR, மும்பை மற்றும் நாடு முழுவதும் உள்ள ஸ்டார்ட்அப்கள் மற்றும் ஆய்வகங்களால் நம்பப்படுகிறது.",
    flagshipBadge: "முதன்மை சேவை",
    heroTitle: "கொள்முதல் மற்றும் ",
    heroTitleHighlight: "இறக்குமதி இணக்கம்",
    heroSubtitle: "உங்கள் அவுட்சோர்ஸ் செய்யப்பட்ட உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி குழு",
    heroDesc: "சுங்க ஆவணங்கள், சர்வதேச அந்நிய செலாவணி பரிமாற்றங்கள், DHL அனுமதி தாமதங்கள் மற்றும் சிக்கலான இறக்குமதி ஆவணங்கள் பற்றி கவலைப்படுவதை நிறுத்துங்கள். எங்களுக்கு தயாரிப்பு லிங்க் அல்லது பில் ஆஃப் மெட்டீரியல்ஸ் அனுப்புங்கள், நாங்கள் உலகளாவிய கொள்முதல், சுங்க அனுமதியைக் கையாண்டு செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் இந்தியாவில் எங்கும் நேரடியாக உங்கள் வீட்டு வாசலில் விநியோகிக்கிறோம்.",
    shareWhatsapp: "வாட்ஸ்அப்பில் தயாரிப்பு லிங்க்கைப் பகிரவும்",
    requestQuote: "லேண்டட் விலை விவரம் கேட்கவும்",
    diagram: {
      aria1: "கொள்முதல் லிங்க் பகிர்வு செயல்முறை",
      aria2: "லேண்டட் செலவு INR கட்டண செயல்முறை",
      aria3: "சுங்க அனுமதி மற்றும் வீட்டு வாசல் விநியோக செயல்முறை",
      clientTitle: "வாடிக்கையாளர் (ஸ்டார்ட்அப் / R&D)",
      sharesLabel: "லிங்க் அல்லது BOM பகிரவும்:",
      bullet1: "• உலகளாவிய சப்ளையர் லிங்க்கள்",
      bullet2: "• பகுதி எண்கள் / டேட்டாஷீட்",
      bullet3: "• தேவையான அளவு",
      urlBom: "URL / BOM",
      opsTitle: "Byalance செயல்பாடுகள்",
      check1: "சோர்சிங் சரிபார்ப்பு",
      check2: "HSN வகைப்பாடு",
      check3: "லேண்டட் செலவு மதிப்பீடு",
      calculating: "விலை கணக்கிடப்படுகிறது",
      breakdownTitle: "இறுதி விலை விவரம்",
      noSurprises: "மறைமுக கட்டணம் இல்லை",
      cost1: "• உலகளாவிய பாகம் விலை",
      cost2: "• இறக்குமதி தீர்வை & சுங்கம்",
      cost3: "• சரக்கு + GST இன்வாய்ஸ்",
      payInr: "INR செலுத்தவும்",
      orderConfirmed: "ஆர்டர் உறுதிசெய்யப்பட்டது",
      forex1: "ஃபாரெக்ஸ் பரிமாற்றம் தொடக்கம்",
      forex2: "வெளிநாட்டு சப்ளையருக்கு கட்டணம்",
      badge1: "• பூஜ்ஜிய ஃபாரெக்ஸ் சிரமம்",
      badge2: "• ஒரே தொடர்பு மையம்",
      customsTitle: "சுங்கம் & இணக்கம்",
      cust1: "• பில் ஆஃப் என்ட்ரி தாக்கல்",
      cust2: "• தீர்வை அனுமதி",
      cust3: "• DHL/FedEx ஒருங்கிணைப்பு",
      compliantTag: "100% வரி இணக்கம்",
      doorstepArrow: "வீட்டு வாசல் எக்ஸ்பிரஸ்",
      deliveredTitle: "இந்தியாவில் விநியோகம்",
      deliv1: "தயாரிப்பு பாதுகாப்பாக",
      deliv2: "ஆய்வகம் / ஆலைக்கு வந்தது.",
      gstInvoice: "GST வரி இன்வாய்ஸ் ✓"
    },
    steps: [
      {
        title: "1. லிங்க், BOM அல்லது பகுதி எண்ணைப் பகிரவும்",
        desc: "உங்கள் தயாரிப்பு லிங்க், பகுதி எண்கள் அல்லது பில் ஆஃப் மெட்டீரியல்ஸை வாட்ஸ்அப் அல்லது மின்னஞ்சல் வழியாக எங்களுக்கு அனுப்பவும்.",
        stageLabel: "நிலை 1: லிங்க் & கோரிக்கை சமர்ப்பித்தல்"
      },
      {
        title: "2. விலை விவரம் பெற்று INR இல் செலுத்தவும்",
        desc: "அனைத்து செலவுகளையும் உள்ளடக்கிய INR விலை விவரத்தை (தயாரிப்பு, ஃபாரெக்ஸ், சுங்க தீர்வை, ஷிப்பிங், எங்கள் கட்டணம், GST) நாங்கள் வழங்குகிறோம். நீங்கள் ஒப்புக்கொண்டு INR இல் செலுத்தலாம்.",
        stageLabel: "நிலை 2: INR இல் வெளிப்படையான லேண்டட் விலை"
      },
      {
        title: "3. நாங்கள் இறக்குமதி, அனுமதி மற்றும் விநியோகம் செய்கிறோம்",
        desc: "சுங்க அனுமதி, DHL/FedEx ஒருங்கிணைப்பு, பில் ஆஃப் என்ட்ரி ஆகியவற்றை நாங்கள் கையாண்டு GST வரி இன்வாய்ஸுடன் உங்கள் வீட்டு வாசலில் விநியோகிக்கிறோம்.",
        stageLabel: "நிலை 3: சுங்க அனுமதி மற்றும் வீட்டு வாசல் விநியோகம்"
      }
    ],
    positioning: {
      badge: "Byalance என்றால் என்ன",
      title: "Byalance என்பது ",
      titleHighlight: "உங்கள் அவுட்சோர்ஸ் செய்யப்பட்ட உலகளாவிய கொள்முதல் பிரிவு",
      desc: "Byalance தனது சொந்த வணிக நிறுவனத்தின் மூலம் இந்தியாவிற்கு வெளியில் இருந்து தயாரிப்புகளை வாங்கி இறக்குமதி செய்கிறது, சுங்க அனுமதியைக் கையாளுகிறது, மேலும் வெளிப்படையான கட்டணத்திற்கு இந்திய ஸ்டார்ட்அப்கள், R&D ஆய்வகங்கள், உற்பத்தியாளர்கள் மற்றும் SME-களுக்கு விநியோகிக்கிறது. மறைமுக வர்த்தகர் லாப வரம்புகள் இல்லை; உங்கள் அவுட்சோர்ஸ் கொள்முதல் குழுவாக நாங்கள் செயல்படுகிறோம்.",
      highlight: "வாடிக்கையாளர்கள் சப்ளையர்கள், கூரியர்கள், சுங்கத் துறை அல்லது இறக்குமதி ஆவணங்களைக் கையாள வேண்டியதில்லை. அவர்கள் எங்களுக்கு ஒரு தயாரிப்பு லிங்க்கை அனுப்பினால் போதும், நாங்கள் அனைத்தையும் பார்த்துக்கொள்கிறோம்.",
      cta: "தயாரிப்பு லிங்க் அனுப்பவும்"
    },
    servicesScope: {
      badge: "முழுமையான எல்லை",
      title: "உலகளாவிய கொள்முதல் மற்றும் இறக்குமதியில் சேர்க்கப்பட்டுள்ள சேவைகள்",
      desc: "14 சிறப்பு செயல்பாட்டு சேவைகள் ஒரே தடையற்ற, தொந்தரவில்லாத பணிப்பாய்வில் தொகுக்கப்பட்டுள்ளன.",
      items: [
        { title: "உலகளாவிய சப்ளையர் சோர்சிங்", desc: "உலகின் எந்தவொரு விற்பனையாளர் அல்லது OEM-இடமிருந்தும் பாகங்கள் மற்றும் உபகரணங்களை வாங்குதல்." },
        { title: "கொள்முதல் நிர்வாகம்", desc: "லிங்க் முதல் வீட்டு வாசல் வரை முழுமையான கொள்முதல் வாழ்க்கைச் சுழற்சி நிர்வாகம்." },
        { title: "RFQ நிர்வாகம்", desc: "சிறந்த உலகளாவிய விலையைப் பெற Request for Quotation பேச்சுவார்த்தை." },
        { title: "சர்வதேச சப்ளையர் கொடுப்பனவுகள்", desc: "உலகளாவிய சப்ளையர்களுக்கு தடையற்ற ஃபாரெக்ஸ் பரிமாற்றங்கள் மற்றும் சர்வதேச கொடுப்பனவுகள்." },
        { title: "இறக்குமதி ஆவணங்கள்", desc: "சுங்கப் படிவங்கள், வணிக இன்வாய்ஸ்கள் மற்றும் பேக்கிங் பட்டியல்களை முழுமையாகத் தயார் செய்தல்." },
        { title: "HSN வகைப்பாடு", desc: "விதிமுறை இணக்கத்தை உறுதிப்படுத்த துல்லியமான Harmonized System Code தீர்மானித்தல்." },
        { title: "லேண்டட் செலவு மதிப்பீடு", desc: "ஆர்டர் உறுதிப்படுத்தலுக்கு முன் அனைத்து செலவுகளும் அடங்கிய வெளிப்படையான INR விலை விவரம்." },
        { title: "சுங்க இணக்கம்", desc: "இந்திய இறக்குமதிச் சட்டங்கள் மற்றும் DGFT விதிகளுக்கு உட்பட்ட பூஜ்ஜிய-அபாய சுங்க அனுமதி." },
        { title: "DHL/FedEx/UPS ஒருங்கிணைப்பு", desc: "அனுமதி மையங்கள் மற்றும் கூரியர் நுழைவுத் துறைமுகச் சிக்கல்களை நேரடியாகக் கையாளுதல்." },
        { title: "இறக்குமதி தீர்வை நிர்வாகம்", desc: "சுங்க தீர்வைகளுக்கான கணக்கீடு, கட்டணம் மற்றும் ரசீது நிர்வாகம்." },
        { title: "பில் ஆஃப் என்ட்ரி நிர்வாகம்", desc: "சட்டபூர்வ பில் ஆஃப் என்ட்ரி ஆவணங்களைத் தாக்கல் செய்தல் மற்றும் பாதுகாத்தல்." },
        { title: "GST ஆவணங்கள்", desc: "உள்ளீட்டு வரிச் சலுகைத் தகுதிக்காக இந்திய GST போர்ட்டலுடன் சரியான ஒருங்கிணைப்பு." },
        { title: "உள்நாட்டு விநியோகம்", desc: "நேரடியாக உங்கள் ஆய்வகம், தொழிற்சாலை அல்லது அலுவலகத்திற்கு காப்பீடு செய்யப்பட்ட எக்ஸ்பிரஸ் போக்குவரத்து." },
        { title: "GST வரி இன்வாய்ஸ்", desc: "100% உள்ளீட்டு வரிச் சலுகை (ITC) பெற வழங்கப்படும் அதிகாரப்பூர்வ வரி இன்வாய்ஸ்." }
      ]
    },
    howItWorks: {
      badge: "6-படி பணிப்பாய்வு",
      title: "உலகளாவிய கொள்முதல் மற்றும் இறக்குமதி எவ்வாறு செயல்படுகிறது",
      desc: "சர்வதேச உதிரிபாகத் தேர்விலிருந்து உங்கள் இந்திய வீட்டு வாசல் வரை, முற்றிலும் சிரமமற்றது.",
      stepPills: [
        "01 • லிங்க் / BOM அனுப்பவும்",
        "02 • லேண்டட் செலவு",
        "03 • INR இல் செலுத்தவும்",
        "04 • உலகளாவிய கொள்முதல்",
        "05 • சுங்க அனுமதி",
        "06 • வீட்டு வாசலில் விநியோகம்"
      ],
      stepFootnotes: [
        "ஆதரிக்கப்படுபவை: Digikey, Mouser, Alibaba, LCSC, OEMs & BOMs",
        "100% வெளிப்படையான INR லேண்டட் விலை • மறைமுக தீர்வைகள் இல்லை",
        "RTGS/NEFT/UPI மூலம் உள்ளூர் கட்டணம் • ஃபாரெக்ஸ் கார்டு தேவையில்லை",
        "Byalance சர்வதேச விற்பனையாளரின் ஃபாரெக்ஸ் கட்டணத்தை முடிக்கிறது",
        "HSN வகைப்பாடு, ICEGATE பில் ஆஃப் என்ட்ரி & கூரியர் அனுமதி",
        "100% ITC GST வரி இன்வாய்ஸுடன் உங்கள் ஆய்வகம்/அலுவலகத்தில் விநியோகம்"
      ],
      steps: [
        { step: 1, title: "தயாரிப்பு லிங்க், BOM அல்லது பகுதி எண்ணைப் பகிரவும்", desc: "உலகளாவிய சப்ளையர்கள் மற்றும் விற்பனையாளர்களின் லிங்க்குகளை எங்களுக்கு அனுப்பவும், அல்லது உங்கள் பில் ஆஃப் மெட்டீரியல்ஸை இணைக்கவும்." },
        { step: 2, title: "இறுதி விலை விவரத்தைப் பெறவும்", desc: "அனைத்து செலவுகளையும் (ஃபாரெக்ஸ், தீர்வை, ஷிப்பிங், எங்கள் கட்டணம், GST) கணக்கிட்டு INR இல் ஒரே வெளிப்படையான விலை விவரத்தை அனுப்புகிறோம்." },
        { step: 3, title: "ஒப்புக்கொண்டு செலுத்தவும்", desc: "விலை விவரத்தை ஒப்புக்கொண்டு உள்ளூர் முறையில் INR இல் Byalance-க்கு பணத்தை மாற்றவும்." },
        { step: 4, title: "நாங்கள் உலகளவில் வாங்குகிறோம்", desc: "எங்கள் சொந்த இந்திய வணிக நிறுவனத்தின் மூலம் சர்வதேச சப்ளையர்களிடமிருந்து பொருட்களை வாங்கி இறக்குமதி செய்கிறோம்." },
        { step: 5, title: "நாங்கள் சுங்கம் மற்றும் இணக்கத்தைக் கையாளுகிறோம்", desc: "HSN வகைப்பாடு, சுங்க அறிவிப்புகள், தீர்வைக் கட்டணங்கள் மற்றும் கேரியர் அனுமதி மையங்களை நாங்கள் நிர்வகிக்கிறோம்." },
        { step: 6, title: "இந்தியாவில் எங்கும் விநியோகம்", desc: "நீங்கள் எந்த இறக்குமதி ஆவணங்களையும் கையாள வேண்டிய அவசியமின்றி, உங்கள் ஆர்டர் செல்லுபடியாகும் GST வரி இன்வாய்ஸுடன் மட்டுமே உங்கள் வீட்டு வாசலில் வந்தடையும்." }
      ]
    },
    quickAction: {
      title: "படி 1 தொடங்க தயாரா?",
      desc: "அனைத்து செலவுகளும் அடங்கிய INR லேண்டட் விலை விவரம் பெற தயாரிப்பு லிங்க் அல்லது பில் ஆஃப் மெட்டீரியல்ஸைப் பகிரவும்.",
      button: "வாட்ஸ்அப்பில் லிங்க் பகிரவும்"
    },
    benefits: {
      badge: "முக்கிய நன்மைகள்",
      title: "உலகளாவிய இறக்குமதிகளுக்கு இந்திய நிறுவனங்கள் Byalance ஐ ஏன் தேர்ந்தெடுக்கின்றன",
      desc: "செயல்முறைத் தடைகள், எதிர்பாராத சுங்க மதிப்பீடுகள் மற்றும் சர்வதேச வயர் தொல்லைகளை நீக்குங்கள். Byalance உங்கள் விநியோகச் சங்கிலி இணக்கத்தை நிர்வகிக்கும் போது நீங்கள் தயாரிப்புகளை உருவாக்குவதில் கவனம் செலுத்துங்கள்.",
      items: [
        "இறக்குமதி அனுபவம் தேவையில்லை",
        "சுங்கத் தலைவலிகள் இல்லை",
        "சப்ளையருடன் தொடர்பு தேவையில்லை",
        "ஆவணங்கள் தொந்தரவு இல்லை",
        "DHL ஒருங்கிணைப்பு இல்லை",
        "ஒரே தொடர்புகொள்ளும் மையம்",
        "INR இல் வெளிப்படையான விலை",
        "செல்லுபடியாகும் GST வரி இன்வாய்ஸ் (ITC பெறலாம்)",
        "தொழில்முறை இறக்குமதி செயல்பாட்டுக் குழு"
      ]
    },
    targetCustomers: {
      cardTitle: "நாங்கள் யாருக்கு சேவை செய்கிறோம்",
      cardDesc: "இந்தியாவிற்குள் உதிரிபாகங்கள், சென்சார்கள், உபகரணங்கள் மற்றும் முன்மாதிரிகளை விரைவாகவும் விதிமுறைகளுக்கு உட்பட்டும் இறக்குமதி செய்ய வேண்டிய குழுக்களுக்காக வடிவமைக்கப்பட்ட உலகளாவிய கொள்முதல்.",
      footerPrompt: "இந்தியாவில் தனிப்பயன் உதிரிபாகங்கள் தேவையா?",
      speakWithTeam: "கொள்முதல் குழுவுடன் பேசவும்",
      items: [
        { title: "ஸ்டார்ட்அப்கள்", desc: "ஆரம்பகட்ட வன்பொருள் மற்றும் டீப்டெக் கண்டுபிடிப்பாளர்கள்" },
        { title: "R&D ஆய்வகங்கள்", desc: "கார்ப்பரேட் மற்றும் தனியார் ஆராய்ச்சி மையங்கள்" },
        { title: "ரோபோட்டிக்ஸ் நிறுவனங்கள்", desc: "தன்னாட்சி அமைப்பு மற்றும் வன்பொருள் உருவாக்குபவர்கள்" },
        { title: "எலக்ட்ரானிக்ஸ் நிறுவனங்கள்", desc: "PCB அசெம்பிளர்கள் மற்றும் IoT தயாரிப்பு குழுக்கள்" },
        { title: "உற்பத்தியாளர்கள்", desc: "தொழில்துறை உபகரணங்கள் மற்றும் உதிரிபாக ஆலைகள்" },
        { title: "இண்டஸ்ட்ரியல் ஆட்டோமேஷன்", desc: "PLC, சென்சார் மற்றும் ரோபோட்டிக்ஸ் ஒருங்கிணைப்பாளர்கள்" },
        { title: "பல்கலைக்கழகங்கள்", desc: "கல்வி பொறியியல் மற்றும் அறிவியல் துறைகள்" },
        { title: "பொறியியல் குழுக்கள்", desc: "முன்மாதிரி மற்றும் தயாரிப்பு மேம்பாட்டு குழுக்கள்" },
        { title: "MSMEகள்", desc: "இந்தியா முழுவதும் வளரும் சிறு மற்றும் நடுத்தர நிறுவனங்கள்" }
      ]
    },
    faq: {
      badge: "உங்கள் கேள்விகளுக்கு பதில்கள்",
      title: "அடிக்கடி கேட்கப்படும் கேள்விகள்: உலகளாவிய கொள்முதல் & இறக்குமதி",
      desc: "விலை விவரங்கள், GST வரி இன்வாய்ஸ்கள், சுங்கம் மற்றும் ஆதரிக்கப்படும் தளங்கள் பற்றிய தெளிவான தகவல்கள்."
    },
    ctaSection: {
      badge: "இன்றே உலகளாவிய கொள்முதலை ஒப்படையுங்கள்",
      title: "சுங்கத் தடைகள் இன்றி உலகளவில் கொள்முதல் செய்யத் தயாரா?",
      desc: "உங்கள் தயாரிப்பு லிங்க் அல்லது பில் ஆஃப் மெட்டீரியல்ஸை எங்களுக்கு அனுப்பவும். நாங்கள் INR இல் அனைத்து செலவுகளும் அடங்கிய லேண்டட் விலை விவரத்தை அனுப்பி, GST வரி இன்வாய்ஸுடன் உங்கள் வீட்டு வாசல் வரை முழு இறக்குமதி செயல்முறையையும் கையாளுவோம்.",
      chatWhatsapp: "வாட்ஸ்அப்பில் அரட்டை அடிக்கவும்",
      sendEnquiry: "விசாரணை அனுப்பவும்",
      footerTag: "★ இறக்குமதி அனுபவம் தேவையில்லை • அனைத்து செலவுகளும் அடங்கிய INR லேண்டட் விலை"
    }
  }
};

function ProcurementIllustration({ lang }: { lang: Language }) {
  const [activeStep, setActiveStep] = useState(0);
  const data = procurementI18n[lang] || procurementI18n.en;
  const stepsData = data.steps;
  const d = data.diagram;

  const steps = [
    {
      title: stepsData[0].title,
      desc: stepsData[0].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria1}>
          <rect width="440" height="220" rx="16" fill="#FFFBEB" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#D97706" />
            <text x="15" y="19" fontSize="10" fontWeight="bold" fill="#FFFFFF">{stepsData[0].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#FFFBEB" stroke="#FCD34D" />
              <text x="10" y="20" fontWeight="bold" fill="#B45309" fontSize="8.5">{d.clientTitle}</text>
              <text x="10" y="45" fill="#64748B">{d.sharesLabel}</text>
              <text x="10" y="60" fontWeight="bold" fill="#D97706">{d.bullet1}</text>
              <text x="10" y="75" fontWeight="bold" fill="#D97706">{d.bullet2}</text>
              <text x="10" y="90" fontWeight="bold" fill="#D97706">{d.bullet3}</text>

              {/* Arrow */}
              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#D97706" />
                <text x="34" y="0" fontSize="7.5" fontWeight="black" fill="#D97706" textAnchor="middle">{d.urlBom}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="240" y="20" fontWeight="bold" fill="#1E40AF" fontSize="8.5">{d.opsTitle}</text>
              <text x="240" y="45" fill="#475569">{d.check1}</text>
              <text x="240" y="60" fill="#475569">{d.check2}</text>
              <text x="240" y="75" fill="#475569">{d.check3}</text>
              <rect x="240" y="88" width="120" height="14" rx="3" fill="#2563EB" />
              <text x="300" y="98" fontSize="6.8" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">{d.calculating}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      title: stepsData[1].title,
      desc: stepsData[1].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria2}>
          <rect width="440" height="220" rx="16" fill="#ECFDF5" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#D1FAE5" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#047857" />
            <text x="15" y="19" fontSize="10" fontWeight="bold" fill="#FFFFFF">{stepsData[1].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
              <text x="10" y="20" fontWeight="bold" fill="#065F46" fontSize="8.5">{d.breakdownTitle}</text>
              <text x="10" y="42" fill="#047857" fontSize="7.5" fontWeight="bold">{d.noSurprises}</text>
              <text x="10" y="58" fill="#475569">{d.cost1}</text>
              <text x="10" y="72" fill="#475569">{d.cost2}</text>
              <text x="10" y="86" fill="#475569">{d.cost3}</text>

              {/* Arrow */}
              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#059669" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#059669" />
                <text x="34" y="0" fontSize="7.5" fontWeight="black" fill="#059669" textAnchor="middle">{d.payInr}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="240" y="20" fontWeight="bold" fill="#1E293B" fontSize="8.5">{d.orderConfirmed}</text>
              <text x="240" y="45" fill="#475569">{d.forex1}</text>
              <text x="240" y="60" fill="#475569">{d.forex2}</text>
              <text x="240" y="75" fontWeight="bold" fill="#059669">{d.badge1}</text>
              <text x="240" y="90" fontWeight="bold" fill="#059669">{d.badge2}</text>
            </g>
          </g>
        </svg>
      )
    },
    {
      title: stepsData[2].title,
      desc: stepsData[2].desc,
      svg: (
        <svg viewBox="0 0 440 220" className="w-full h-auto select-none" xmlns="http://www.w3.org/2000/svg" aria-label={d.aria3}>
          <rect width="440" height="220" rx="16" fill="#EFF6FF" />
          <g transform="translate(15, 15)">
            <rect width="410" height="190" rx="12" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="1" />
            <rect width="410" height="30" rx="12" fill="#1D4ED8" />
            <text x="15" y="19" fontSize="10" fontWeight="bold" fill="#FFFFFF">{stepsData[2].stageLabel}</text>
            
            <g transform="translate(20, 50)" fontSize="8" fill="#1E293B">
              <rect width="140" height="110" rx="8" fill="#EFF6FF" stroke="#BFDBFE" />
              <text x="10" y="20" fontWeight="bold" fill="#1E40AF" fontSize="8.5">{d.customsTitle}</text>
              <text x="10" y="45" fill="#64748B">{d.cust1}</text>
              <text x="10" y="60" fill="#64748B">{d.cust2}</text>
              <text x="10" y="75" fill="#64748B">{d.cust3}</text>
              <text x="10" y="90" fontWeight="bold" fill="#1D4ED8">{d.compliantTag}</text>

              {/* Arrow */}
              <g transform="translate(150, 45)">
                <line x1="0" y1="10" x2="60" y2="10" stroke="#2563EB" strokeWidth="2.5" strokeDasharray="4 2" />
                <polygon points="60,6 68,10 60,14" fill="#2563EB" />
                <text x="34" y="0" fontSize="7" fontWeight="black" fill="#2563EB" textAnchor="middle">{d.doorstepArrow}</text>
              </g>

              <rect x="230" y="0" width="140" height="110" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x="240" y="20" fontWeight="bold" fill="#1E293B" fontSize="8.5">{d.deliveredTitle}</text>
              <text x="240" y="45" fill="#475569">{d.deliv1}</text>
              <text x="240" y="60" fill="#475569">{d.deliv2}</text>
              <rect x="240" y="75" width="120" height="24" rx="4" fill="#10B981" />
              <text x="300" y="89" fontSize="7.5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">{d.gstInvoice}</text>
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
                  ? "bg-amber-600 text-white shadow" 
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

const procurementDoodleTooltips: Record<Language, {
  forklift: string;
  originCert: string;
  oscilloscope: string;
  compass: string;
  dolly: string;
  crane: string;
  waypoints: string;
  pcbScanner: string;
  hsnLaser: string;
  forexConduit: string;
  tradeCompass: string;
  portCrane: string;
  forkliftDispatch: string;
  droneWing: string;
  caliperMeasure: string;
}> = {
  en: {
    forklift: "Palletized Warehouse Staging & Handling",
    originCert: "Certificate of Origin & Commercial Packing List",
    oscilloscope: "Precision R&D Instruments & Hardware Sourcing",
    compass: "Multi-Country OEM & Distributor Sourcing",
    dolly: "Last-Mile Doorstep Dispatch Across India",
    crane: "Indian Sea & Air Port Customs Clearance",
    waypoints: "Factory-to-Facility Tracked Transit",
    pcbScanner: "BOM & Part Verification Scanner",
    hsnLaser: "Automated HSN Tariff & Duty Calculation",
    forexConduit: "Local INR Payment to Overseas Settlement",
    tradeCompass: "Worldwide Factory & OEM Sourcing Radar",
    portCrane: "Port Gantry Customs & Bill of Entry Filing",
    forkliftDispatch: "Warehouse Dispatch & 100% ITC GST Delivery",
    droneWing: "Robotics, Drones & Embedded Hardware",
    caliperMeasure: "Precision Lab & Engineering Calibration"
  },
  hi: {
    forklift: "वेयरहाउस पैलेट हैंडलिंग और स्टेजिंग",
    originCert: "सर्टिफिकेट ऑफ ओरिजिन व पैकिंग लिस्ट",
    oscilloscope: "सटीक R&D उपकरण और हार्डवेयर सोर्सिंग",
    compass: "बहु-देशीय OEM और वितरक सोर्सिंग",
    dolly: "पूरे भारत में अंतिम-मील डोरस्टेप डिलीवरी",
    crane: "भारतीय समुद्री व हवाई बंदरगाह कस्टम्स निकासी",
    waypoints: "फ़ैक्टरी से फ़ैसिलिटी तक ट्रैक की गई डिलीवरी",
    pcbScanner: "BOM और पार्ट नंबर सत्यापन स्कैनर",
    hsnLaser: "स्वचालित HSN टैरिफ और कस्टम शुल्क गणना",
    forexConduit: "स्थानीय INR भुगतान से अंतर्राष्ट्रीय निपटान",
    tradeCompass: "वैश्विक फ़ैक्टरी और OEM सोर्सिंग रडार",
    portCrane: "पोर्ट गैन्ट्री कस्टम्स और बिल ऑफ एंट्री फाइलिंग",
    forkliftDispatch: "वेयरहाउस डिस्पैच और 100% ITC जीएसटी डिलीवरी",
    droneWing: "रोबोटिक्स, ड्रोन और एम्बेडेड हार्डवेयर",
    caliperMeasure: "सटीक लैब और इंजीनियरिंग कैलिब्रेशन"
  },
  kn: {
    forklift: "ವೇರ್‌ಹೌಸ್ ಪ್ಯಾಲೆಟ್ ನಿರ್ವಹಣೆ",
    originCert: "ಮೂಲದ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪ್ಯಾಕಿಂಗ್ ಪಟ್ಟಿ",
    oscilloscope: "ನಿಖರ R&D ಉಪಕರಣಗಳು ಮತ್ತು ಹಾರ್ಡ್‌ವೇರ್ ಸೋರ್ಸಿಂಗ್",
    compass: "ಬಹು-ದೇಶದ OEM ಮತ್ತು ವಿತರಕರ ಸೋರ್ಸಿಂಗ್",
    dolly: "ಭಾರತದಾದ್ಯಂತ ಮನೆಬಾಗಿಲಿಗೆ ಕೊನೆಯ-ಮೈಲಿ ವಿತರಣೆ",
    crane: "ಭಾರತೀಯ ಸಮುದ್ರ ಮತ್ತು ವಾಯು ಬಂದರು ಕಸ್ಟಮ್ಸ್ ಕ್ಲಿಯರೆನ್ಸ್",
    waypoints: "ಕಾರ್ಖಾನೆಯಿಂದ ಕಚೇರಿಗೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿದ ಸಾಗಣೆ",
    pcbScanner: "BOM ಮತ್ತು ಪಾರ್ಟ್ ನಂಬರ್ ಪರಿಶೀಲನೆ ಸ್ಕ್ಯಾನರ್",
    hsnLaser: "ಸ್ವಯಂಚಾಲಿತ HSN ಸುಂಕ ಮತ್ತು ವೆಚ್ಚದ ಲೆಕ್ಕಾಚಾರ",
    forexConduit: "ಸ್ಥಳೀಯ INR ಪಾವತಿಯಿಂದ ವಿದೇಶಿ ಸೆಟಲ್‌ಮೆಂಟ್",
    tradeCompass: "ಜಾಗತಿಕ ಫ್ಯಾಕ್ಟರಿ ಮತ್ತು OEM ಸೋರ್ಸಿಂಗ್ ರೇಡಾರ್",
    portCrane: "ಬಂದರು ಗ್ಯಾಂಟ್ರಿ ಕಸ್ಟಮ್ಸ್ ಮತ್ತು ಬಿಲ್ ಆಫ್ ಎಂಟ್ರಿ",
    forkliftDispatch: "ವೇರ್‌ಹೌಸ್ ರವಾನೆ ಮತ್ತು 100% ITC ಜಿಎಸ್‌ಟಿ ವಿತರಣೆ",
    droneWing: "ರೋಬೋಟಿಕ್ಸ್, ಡ್ರೋನ್ ಮತ್ತು ಎಂಬೆಡೆಡ್ ಹಾರ್ಡ್‌ವೇರ್",
    caliperMeasure: "ನಿಖರ ಲ್ಯಾಬ್ ಮತ್ತು ಎಂಜಿನಿಯರಿಂಗ್ ಕ್ಯಾಲಿಬ್ರೇಶನ್"
  },
  te: {
    forklift: "వేర్‌హೌస్ ప్యాలెట్ హ్యాండ్లింగ్",
    originCert: "సర్టిఫికేట్ ఆఫ్ ఆరిజిన్ & ప్యాకింగ్ లిస్ట్",
    oscilloscope: "ఖచ్చితమైన R&D పరికరాలు & హార్డ్‌వేర్ సోర్సింగ్",
    compass: "బహుళ-దేశ OEM & డిస్ట్రిబ్యూటర్ సోర్సింగ్",
    dolly: "భారతదేశం అంతటా డోర్‌స్టెప్ డిస్పాచ్",
    crane: "భారతీయ సీ & ఎయిర్ పోర్ట్ కస్టమ్స్ క్లియరెన్స్",
    waypoints: "ఫ్యాక్టరీ నుండి ఫెసిలిటీ వరకు ట్రాక్ చేసిన రవాణా",
    pcbScanner: "BOM & పార్ట్ నంబర్ తనిఖీ స్కానర్",
    hsnLaser: "ఆటోమేటెడ్ HSN టారిఫ్ & డ్యూటీ లెక్కింపు",
    forexConduit: "స్థానిక INR చెల్లింపు నుండి అంతర్జాతీయ సెటిల్‌మెంట్",
    tradeCompass: "గ్లోబల్ ఫ్యాక్టరీ & OEM సోర్సింగ్ రాడార్",
    portCrane: "పోర్ట్ గ్యాంట్రీ కస్టమ్స్ & బిల్ ఆఫ్ ఎంట్రీ ఫైలింగ్",
    forkliftDispatch: "వేర్‌హೌస్ డిస్పాచ్ & 100% ITC జీఎస్టీ డెలివరీ",
    droneWing: "రోబోటిక్స్, డ్రోన్లు & ఎంబెడెడ్ హార్డ్‌వేర్",
    caliperMeasure: "ఖచ్చితమైన ల్యాబ్ & ఇంజనీరింగ్ కాలిబ్రేషన్"
  },
  mr: {
    forklift: "वेअरहाऊस पॅलेट हाताळणी",
    originCert: "सर्टिफिकेट ऑफ ओरिजिन आणि पॅकिंग लिस्ट",
    oscilloscope: "अचूक R&D उपकरणे आणि हार्डवेअर सोर्सिंग",
    compass: "बहु-देशीय OEM आणि वितरक सोर्सिंग",
    dolly: "संपूर्ण भारतात घरपोच वितरण",
    crane: "भारतीय सागरी व विमानतळ कस्टम्स क्लिअरन्स",
    waypoints: "फॅक्टरीपासून कंपनीपर्यंत ट्रॅक केलेली वाहतूक",
    pcbScanner: "BOM आणि पार्ट नंबर तपासणी स्कॅनर",
    hsnLaser: "स्वयंचलित HSN टॅरिफ आणि कस्टम शुल्क गणना",
    forexConduit: "स्थानिक INR पेमेंटमधून आंतरराष्ट्रीय व्यवहार",
    tradeCompass: "जागतिक फॅक्टरी आणि OEM सोर्सिंग रडार",
    portCrane: "पोर्ट गॅन्ट्री कस्टम्स आणि बिल ऑफ एंट्री फाइलिंग",
    forkliftDispatch: "वेअरहाऊस डिस्पॅच आणि 100% ITC जीएसटी डिलिव्हरी",
    droneWing: "रोबोटिक्स, ड्रोन आणि एम्बेडेड हार्डवेअर",
    caliperMeasure: "अचूक लॅब आणि अभियांत्रिकी कॅलिब्रेशन"
  },
  ta: {
    forklift: "கிடங்கு சரக்கு கையாளுதல்",
    originCert: "பிறப்பிடச் சான்றிதழ் & பேக்கிங் பட்டியல்",
    oscilloscope: "துல்லிய R&D கருவிகள் & வன்பொருள் கொள்முதல்",
    compass: "பல்வேறு நாடுகளின் OEM & விநியோகஸ்தர் கொள்முதல்",
    dolly: "இந்தியா முழுவதும் வீட்டு வாசல் விநியோகம்",
    crane: "இந்திய கடல் & விமான நிலைய சுங்க அனுமதி",
    waypoints: "தொழிற்சாலை முதல் நிறுவனம் வரை கண்காணிக்கப்பட்ட போக்குவரத்து",
    pcbScanner: "BOM & பாக எண் சரிபார்ப்பு ஸ்கேனர்",
    hsnLaser: "தானியங்கி HSN வரி & சுங்க கட்டண கணக்கீடு",
    forexConduit: "உள்ளூர் INR பணம் மூலம் சர்வதேச கட்டணம்",
    tradeCompass: "உலகளாவிய தொழிற்சாலை & OEM கொள்முதல் ரேடார்",
    portCrane: "துறைமுக கேன்ட்ரி சுங்கம் & பில் ஆஃப் என்ட்ரி",
    forkliftDispatch: "கிடங்கு அனுப்புதல் & 100% ITC ஜிஎஸ்டி விநியோகம்",
    droneWing: "ரோபாட்டிக்ஸ், ட்ரோன்கள் & எம்பெடட் வன்பொருள்",
    caliperMeasure: "துல்லிய ஆய்வக & பொறியியல் அளவுத்திருத்தம்"
  }
};

function TimelineStepDoodle({ stepIdx, title }: { stepIdx: number; title: string }) {
  switch (stepIdx) {
    case 0:
      // Step 1: BOM Spec & Embedded PCB Module Verification (Figma-style Layered UI Vector)
      return (
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step1CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="step1ScanBeam" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
                <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Ambient backing plate */}
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step1CardBg)" stroke="#FDE68A" strokeWidth="1.2" />
            {/* Offset shadow card */}
            <rect x="44" y="34" width="176" height="106" rx="12" fill="#F1F5F9" />
            {/* Main BOM / Spec Sheet Card */}
            <rect x="38" y="28" width="176" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            {/* Window Header Bar */}
            <path d="M38 40C38 33.3726 43.3726 28 50 28H202C208.627 28 214 33.3726 214 40V50H38V40Z" fill="#FFFBEB" />
            <line x1="38" y1="50" x2="214" y2="50" stroke="#FDE68A" strokeWidth="1" />
            <circle cx="51" cy="39" r="2.6" fill="#F59E0B" />
            <circle cx="60" cy="39" r="2.6" fill="#FBBF24" />
            <circle cx="69" cy="39" r="2.6" fill="#FDE68A" />
            <rect x="148" y="35" width="52" height="8" rx="4" fill="#FEF3C7" />

            {/* Left Sub-module: PCB Gold Edge Connector Card */}
            <rect x="50" y="62" width="54" height="54" rx="8" fill="#FFFBEB" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.3" />
            <path d="M62 76H76L84 84H92" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M62 94H74L82 102H92" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="62" cy="76" r="2.5" fill="#D97706" />
            <circle cx="92" cy="84" r="2.5" fill="#D97706" />
            <rect x="63" y="116" width="28" height="7" rx="1.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.1" />
            <line x1="70" y1="116" x2="70" y2="123" stroke="#B45309" strokeWidth="1.1" />
            <line x1="77" y1="116" x2="77" y2="123" stroke="#B45309" strokeWidth="1.1" />
            <line x1="84" y1="116" x2="84" y2="123" stroke="#B45309" strokeWidth="1.1" />

            {/* Right Spec Rows */}
            <rect x="116" y="64" width="84" height="12" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="124" cy="70" r="2.5" fill="#D97706" />
            <rect x="132" y="68" width="44" height="4" rx="2" fill="#475569" fillOpacity="0.65" />

            <rect x="116" y="83" width="84" height="12" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="124" cy="89" r="2.5" fill="#94A3B8" />
            <rect x="132" y="87" width="56" height="4" rx="2" fill="#94A3B8" fillOpacity="0.55" />

            <rect x="116" y="102" width="60" height="12" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
            <path d="M122 108L125 111L130 105" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="135" y="106" width="32" height="4" rx="2" fill="#059669" fillOpacity="0.7" />

            {/* Animated Optical Verification Sweep */}
            <motion.g
              animate={{ x: [-36, 48, -36] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="108" y="54" width="24" height="72" fill="url(#step1ScanBeam)" />
              <line x1="120" y1="54" x2="120" y2="126" stroke="#D97706" strokeWidth="1.6" strokeDasharray="3 3" />
            </motion.g>
          </svg>
        </motion.div>
      );

    case 1:
      // Step 2: Landed Cost & HSN Tariff Matrix Card with Sweeping Optical Reader
      return (
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step2CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EFF6FF" />
                <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0.6" />
              </linearGradient>
              <linearGradient id="step2LaserGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step2CardBg)" stroke="#BFDBFE" strokeWidth="1.2" />
            <rect x="44" y="34" width="176" height="106" rx="12" fill="#E2E8F0" fillOpacity="0.6" />
            <rect x="38" y="28" width="176" height="106" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />

            {/* HSN Tag Header */}
            <rect x="52" y="40" width="66" height="16" rx="5" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1" />
            <text x="85" y="51" fontFamily="sans-serif" fontWeight="800" fontSize="8" fill="#1D4ED8" textAnchor="middle">HSN · 8542</text>
            <rect x="164" y="42" width="36" height="12" rx="6" fill="#DBEAFE" />
            <circle cx="172" cy="48" r="2.5" fill="#2563EB" />
            <rect x="178" y="46.5" width="16" height="3" rx="1.5" fill="#1E40AF" />

            {/* Left Barcode Block */}
            <rect x="52" y="64" width="76" height="44" rx="6" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
            <line x1="62" y1="72" x2="62" y2="98" stroke="#334155" strokeWidth="2.8" />
            <line x1="68" y1="72" x2="68" y2="98" stroke="#94A3B8" strokeWidth="1.4" />
            <line x1="74" y1="72" x2="74" y2="98" stroke="#1E293B" strokeWidth="3.2" />
            <line x1="81" y1="72" x2="81" y2="98" stroke="#64748B" strokeWidth="1.4" />
            <line x1="87" y1="72" x2="87" y2="98" stroke="#334155" strokeWidth="2.6" />
            <line x1="94" y1="72" x2="94" y2="98" stroke="#94A3B8" strokeWidth="1.4" />
            <line x1="100" y1="72" x2="100" y2="98" stroke="#1E293B" strokeWidth="3" />
            <line x1="108" y1="72" x2="108" y2="98" stroke="#64748B" strokeWidth="1.5" />
            <line x1="115" y1="72" x2="115" y2="98" stroke="#334155" strokeWidth="2.5" />

            {/* Right Landed Cost Bars (FOB / BCD / IGST) */}
            <text x="138" y="72" fontFamily="sans-serif" fontWeight="700" fontSize="6.8" fill="#64748B">BCD + SWS</text>
            <rect x="138" y="75" width="62" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="138" y="75" width="38" height="5" rx="2.5" fill="#3B82F6" />

            <text x="138" y="92" fontFamily="sans-serif" fontWeight="700" fontSize="6.8" fill="#64748B">IGST + FREIGHT</text>
            <rect x="138" y="95" width="62" height="5" rx="2.5" fill="#E2E8F0" />
            <rect x="138" y="95" width="50" height="5" rx="2.5" fill="#1D4ED8" />

            {/* Bottom Summary Strip */}
            <rect x="52" y="114" width="148" height="12" rx="4" fill="#EFF6FF" />
            <rect x="58" y="118.5" width="54" height="3" rx="1.5" fill="#64748B" fillOpacity="0.6" />
            <text x="192" y="122.5" fontFamily="sans-serif" fontWeight="900" fontSize="7.5" fill="#1D4ED8" textAnchor="end">100% INR QUOTE</text>

            {/* Animated Laser Scan Beam */}
            <motion.g
              animate={{ y: [0, 26, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="54" y="68" width="72" height="10" fill="url(#step2LaserGlow)" />
              <line x1="54" y1="73" x2="126" y2="73" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
            </motion.g>
          </svg>
        </motion.div>
      );

    case 2:
      // Step 3: Wise/Stripe-Grade Bidirectional INR -> Foreign Wire Settlement Conduit
      return (
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step3CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ECFDF5" />
                <stop offset="100%" stopColor="#D1FAE5" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step3CardBg)" stroke="#A7F3D0" strokeWidth="1.2" />

            {/* Connecting FX Conduit Arcs */}
            <motion.path
              d="M84 62 C110 34, 150 34, 176 62"
              stroke="#059669"
              strokeWidth="2"
              strokeDasharray="5 4"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -36] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M176 112 C150 140, 110 140, 84 112"
              stroke="#94A3B8"
              strokeWidth="1.6"
              strokeDasharray="5 4"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -36] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />

            {/* Left Wallet Card (INR Local Settlement) */}
            <rect x="44" y="54" width="66" height="68" rx="12" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="1.5" />
            <circle cx="77" cy="79" r="15" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="77" y="85" fontFamily="sans-serif" fontWeight="900" fontSize="16" fill="#047857" textAnchor="middle">₹</text>
            <text x="77" y="109" fontFamily="sans-serif" fontWeight="800" fontSize="7.5" fill="#475569" textAnchor="middle">UPI / NEFT</text>

            {/* Right Wallet Card (Overseas Wire) */}
            <rect x="150" y="54" width="66" height="68" rx="12" fill="#0F172A" stroke="#334155" strokeWidth="1.4" />
            <circle cx="183" cy="79" r="15" fill="#1E293B" stroke="#34D399" strokeWidth="1.5" />
            <text x="183" y="85" fontFamily="sans-serif" fontWeight="900" fontSize="16" fill="#34D399" textAnchor="middle">$</text>
            <text x="183" y="109" fontFamily="sans-serif" fontWeight="800" fontSize="7.5" fill="#94A3B8" textAnchor="middle">OEM WIRE</text>

            {/* Central Settlement Pulse Node */}
            <rect x="116" y="78" width="28" height="18" rx="9" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.5" />
            <motion.circle
              cy="87"
              r="3.8"
              fill="#10B981"
              animate={{ cx: [123, 137, 123] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </motion.div>
      );

    case 3:
      // Step 4: Global Supplier Radar & Precision Vector Compass
      return (
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step4CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5F3FF" />
                <stop offset="100%" stopColor="#EDE9FE" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="step4RadarWedge" x1="130" y1="87" x2="180" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step4CardBg)" stroke="#DDD6FE" strokeWidth="1.2" />

            {/* Concentric Polar Coordinate Grid */}
            <circle cx="130" cy="87" r="54" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.3" />
            <motion.circle
              cx="130"
              cy="87"
              r="45"
              stroke="#8B5CF6"
              strokeOpacity="0.55"
              strokeWidth="1.3"
              strokeDasharray="4 4"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "130px 87px" }}
            />
            <circle cx="130" cy="87" r="28" stroke="#E2E8F0" strokeWidth="1.1" />
            <line x1="76" y1="87" x2="184" y2="87" stroke="#F1F5F9" strokeWidth="1.2" />
            <line x1="130" y1="33" x2="130" y2="141" stroke="#F1F5F9" strokeWidth="1.2" />

            {/* Sweeping Radar Sector + Dual-Tone Vector Needle */}
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "130px 87px" }}
            >
              <path d="M130 87 L130 38 A49 49 0 0 1 174 64 Z" fill="url(#step4RadarWedge)" />
            </motion.g>

            <motion.g
              animate={{ rotate: [-18, 22, -18] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "130px 87px" }}
            >
              <polygon points="130,44 137,81 130,87 123,81" fill="#7C3AED" />
              <polygon points="130,130 137,93 130,87 123,93" fill="#CBD5E1" />
              <circle cx="130" cy="87" r="5" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
            </motion.g>

            {/* Supplier Coordinate Beacons */}
            <circle cx="94" cy="60" r="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.8" />
            <circle cx="168" cy="64" r="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="1.8" />
            <circle cx="156" cy="118" r="3.5" fill="#8B5CF6" />
          </svg>
        </motion.div>
      );

    case 4:
      // Step 5: Flexport-Style Port Gantry Terminal & Customs Clearance Hoist
      return (
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step5CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0F9FF" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step5CardBg)" stroke="#BAE6FD" strokeWidth="1.2" />

            {/* Port Quay Base Line */}
            <rect x="44" y="132" width="172" height="6" rx="3" fill="#CBD5E1" />
            {/* Crane Tower & Truss Frame */}
            <path d="M58 132 L68 38 H84 L94 132" stroke="#475569" strokeWidth="2" strokeLinejoin="round" />
            <line x1="63" y1="104" x2="89" y2="82" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="89" y1="104" x2="63" y2="82" stroke="#94A3B8" strokeWidth="1.2" />
            <line x1="66" y1="74" x2="86" y2="54" stroke="#94A3B8" strokeWidth="1.2" />
            {/* Cantilever Boom */}
            <path d="M46 44 L214 34 L214 44 L46 52 Z" fill="#FFFFFF" stroke="#475569" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="46" y="41" width="14" height="11" rx="2" fill="#64748B" />

            {/* Moving Trolley + Shaded Intermodal Container */}
            <motion.g
              animate={{ x: [-12, 14, -12] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="136" y="42" width="28" height="8" rx="2.5" fill="#0284C7" />
              <motion.g
                animate={{ y: [-4, 6, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <line x1="143" y1="50" x2="143" y2="76" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="157" y1="50" x2="157" y2="76" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 2" />
                {/* Spreader Bar */}
                <rect x="128" y="75" width="44" height="5" rx="1.5" fill="#0369A1" />
                {/* Corrugated Container with Duotone Depth */}
                <rect x="118" y="80" width="64" height="34" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.7" />
                <rect x="122" y="84" width="56" height="26" rx="2" fill="#E0F2FE" fillOpacity="0.65" />
                <line x1="130" y1="86" x2="130" y2="108" stroke="#38BDF8" strokeWidth="2" />
                <line x1="140" y1="86" x2="140" y2="108" stroke="#38BDF8" strokeWidth="2" />
                <line x1="150" y1="86" x2="150" y2="108" stroke="#38BDF8" strokeWidth="2" />
                <line x1="160" y1="86" x2="160" y2="108" stroke="#38BDF8" strokeWidth="2" />
                <line x1="170" y1="86" x2="170" y2="108" stroke="#38BDF8" strokeWidth="2" />
              </motion.g>
            </motion.g>
          </svg>
        </motion.div>
      );

    case 5:
    default:
      // Step 6: Doorstep Delivery & Verified 100% ITC GST Tax Invoice Card
      return (
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          className="opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer pointer-events-auto"
          title={title}
        >
          <svg viewBox="0 0 260 175" className="w-64 h-44 lg:w-72 lg:h-48 fill-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="step6CardBg" x1="0" y1="0" x2="260" y2="175" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F0FDFA" />
                <stop offset="100%" stopColor="#CCFBF1" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <rect x="26" y="18" width="212" height="136" rx="18" fill="url(#step6CardBg)" stroke="#99F6E4" strokeWidth="1.2" />

            {/* Left Warehouse Loader Floor Line */}
            <rect x="44" y="130" width="172" height="4" rx="2" fill="#CBD5E1" />

            {/* Moving Forklift Unit */}
            <motion.g
              animate={{ x: [-8, 10, -8] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="48" y="80" width="44" height="34" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
              <path d="M55 80 L63 58 H83 L88 80" stroke="#64748B" strokeWidth="1.6" strokeLinejoin="round" />
              <circle cx="58" cy="120" r="9.5" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.2" />
              <circle cx="58" cy="120" r="3" fill="#0D9488" />
              <circle cx="84" cy="120" r="9.5" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2.2" />
              <circle cx="84" cy="120" r="3" fill="#0D9488" />
              <line x1="99" y1="46" x2="99" y2="122" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />

              {/* Lifting Pallet Crate */}
              <motion.g
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M99 108 H144 V113 H99" fill="#0D9488" />
                <rect x="108" y="76" width="32" height="28" rx="4" fill="#FFFFFF" stroke="#0D9488" strokeWidth="1.7" />
                <rect x="113" y="82" width="22" height="7" rx="2" fill="#CCFBF1" />
              </motion.g>
            </motion.g>

            {/* Right GST Tax Invoice Seal Card */}
            <rect x="158" y="42" width="58" height="72" rx="8" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="1.5" />
            <rect x="166" y="51" width="42" height="8" rx="3" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1" />
            <text x="187" y="57" fontFamily="sans-serif" fontWeight="900" fontSize="5.8" fill="#0F766E" textAnchor="middle">GST TAX INV</text>
            <rect x="166" y="65" width="34" height="3.5" rx="1.5" fill="#CBD5E1" />
            <rect x="166" y="73" width="26" height="3.5" rx="1.5" fill="#CBD5E1" />
            <circle cx="187" cy="96" r="10" fill="#CCFBF1" stroke="#0D9488" strokeWidth="1.6" />
            <path d="M182 96 L185.5 99.5 L192 92.5" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      );
  }
}

function StepCardVector({ idx }: { idx: number }) {
  switch (idx) {
    case 0:
      // Link / BOM Spec Sheet vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="4" y="4" width="14" height="18" rx="3" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 10H13.5M8.5 14H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="19.5" cy="18.5" r="5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.8" />
          <path d="M17.8 18.5H21.2M19.5 16.8V20.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 1:
      // Landed Cost Breakdown / Ledger vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="5" y="3.5" width="18" height="21" rx="3.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
          <rect x="8.5" y="7.5" width="11" height="4.5" rx="1.5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="16" r="1.3" fill="currentColor" />
          <circle cx="14" cy="16" r="1.3" fill="currentColor" />
          <circle cx="18" cy="16" r="1.3" fill="currentColor" />
          <path d="M9 20.5H19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 2:
      // INR Payment & Settlement vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="3.5" y="6.5" width="21" height="15" rx="3.5" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M3.5 11.5H24.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="7" y="15" width="6" height="3" rx="1" fill="currentColor" fillOpacity="0.45" />
          <path d="M17.5 16.5L19 18L22 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 3:
      // Global OEM Meridian Sourcing vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="14" cy="14" rx="4.2" ry="9.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 11.5H23M5 16.5H23" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="19.5" cy="8.5" r="2.5" fill="currentColor" />
        </svg>
      );
    case 4:
      // Customs Shield & Verification vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 3.5L22 6.8V13.4C22 18.6 18.6 22.7 14 24.5C9.4 22.7 6 18.6 6 13.4V6.8L14 3.5Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M10.5 14L12.8 16.3L17.8 11.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 5:
    default:
      // Doorstep Delivery & Cargo Carrier vector
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="3.5" y="7" width="13.5" height="11" rx="2.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />
          <path d="M17 10.5H21.2L24.5 14V18H17V10.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="8.5" cy="20.5" r="2.3" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="20" cy="20.5" r="2.3" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
  }
}

export default function Procurement() {
  const { language, t } = useLanguage();
  const currentLang = (language as Language) in procurementI18n ? (language as Language) : 'en';
  const data = procurementI18n[currentLang];
  const doodleTips = procurementDoodleTooltips[currentLang];
  const isProcure = isProcureSubdomain();
  const localizedFaqs = getLocalizedFAQs('procurement', currentLang);
  const localizedFaqTitle = getLocalizedFAQTitle('procurement', currentLang);
  const backText = t.common?.backToServices || data.backToServices;

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <>
      <SEO
        title={isProcure 
          ? "Global Procurement & Import Compliance India | Outsourced Purchasing Team | Byalance"
          : "Procurement & Import Compliance | Your Outsourced Global Procurement Team | Byalance"
        }
        description="Byalance is India's outsourced global procurement team for hardware startups, R&D labs, electronics makers & SMEs. We handle supplier sourcing, forex wire payments, HSN code classification, customs clearance, and doorstep delivery with 100% GST Tax Invoices for Input Tax Credit (ITC)."
        keywords="procurement services, procurement outsourcing India, global procurement India, import compliance India, customs clearance electronics India, import electronic components India, sensors import Bangalore, lab equipment import compliance, robotics parts procurement India, CNC machinery parts import India, HSN code customs India, GST input tax credit imported goods, international supplier forex payment India, DGFT customs clearance India, ICEGATE bill of entry clearance, outsourced hardware procurement, hardware startups Bangalore Hyderabad Pune Chennai Delhi NCR, Byalance procurement"
        canonical={isProcure ? "https://procure.byalance.in/" : "https://byalance.in/services/procurement-import-compliance"}
        ogType="website"
      />
      <ServiceSchema
        name="Byalance Global Procurement & Import Compliance"
        description="End-to-end global product sourcing, international supplier forex payments, HSN classification, customs clearance at Indian air & sea ports, and doorstep delivery with GST Tax Invoices."
        url={isProcure ? "https://procure.byalance.in/" : "https://byalance.in/services/procurement-import-compliance"}
        serviceType="Global Procurement, Customs Clearance & Import Compliance"
        category="Outsourced Business Operations & Global Supply Chain"
        providerName="Byalance"
        providerUrl="https://byalance.in"
        areaServed="IN"
        offers={{
          priceCurrency: "INR",
          price: "Custom Quote",
          description: "All-inclusive landed cost quotation in INR including product price, international forex wire fees, customs duty, courier freight, and GST tax invoice."
        }}
        hasOfferCatalog={{
          name: "Global Procurement & Import Operations Services",
          itemListElement: [
            { name: "Electronic Components & Semiconductor Sourcing", description: "Procurement of ICs, microcontrollers, passives, and PCBs from global authorized distributors with compliance certificates." },
            { name: "IoT Sensors & Module Imports", description: "Global sourcing of LiDAR, IMU, ultrasonic, environmental, and wireless sensor modules with HSN classification." },
            { name: "R&D Lab Equipment & Testing Instruments", description: "Importation of oscilloscopes, spectrum analyzers, soldering rework stations, and scientific test gear." },
            { name: "Robotics, Automation & AI Hardware", description: "Procuring robotic arms, AI accelerator boards, vision sensors, servo actuators, and CNC spares." },
            { name: "International Supplier Forex Payments", description: "Legally compliant foreign currency wire payments to overseas manufacturers and OEMs." },
            { name: "Customs Clearance & Port-of-Entry Handling", description: "ICEGATE Bill of Entry filing, duty computation, and clearing agent handling at Bengaluru, Chennai, Mumbai, and Delhi ports." },
            { name: "GST Tax Invoicing for 100% ITC", description: "Issuing compliant domestic GST invoices so Indian startups and businesses can claim full Input Tax Credit." }
          ]
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: t.nav?.home || "Home", url: isProcure ? "https://byalance.in" : "/" },
          { name: data.breadcrumbName, url: isProcure ? "https://procure.byalance.in" : "/services/procurement-import-compliance" }
        ]}
      />
      
      <div className="min-h-screen bg-slate-50/50 pt-20">
        
        {/* HERO HEADER */}
        <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/60 via-white to-slate-50/50 pt-8 pb-16 md:pt-10 md:pb-24 border-b border-slate-100">
          <ServiceBackgroundDoodle service="procurement" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4 md:mb-5">
              {isProcure ? (
                <a
                  href="https://byalance.in"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-amber-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-all shadow-sm hover:shadow-md"
                  aria-label={data.mainWebsiteAria}
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> {data.mainWebsite}
                </a>
              ) : (
                <Link
                  to="/#services"
                  className="inline-flex items-center justify-center w-10 h-10 text-amber-600 hover:text-amber-700 bg-white border border-slate-100 hover:bg-slate-50 rounded-xl transition-all shadow-sm hover:shadow-md"
                  aria-label={backText}
                  title={backText}
                >
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              )}
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="mb-4">
                  <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700">
                    <span className="w-5 h-[2px] bg-amber-600 shrink-0" aria-hidden="true" />
                    {data.flagshipBadge}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight leading-none mb-4">
                  {data.heroTitle} <br />
                  <span className="text-amber-600">{data.heroTitleHighlight}</span>
                </h1>
                <p className="text-xl font-bold text-slate-800 mb-6">
                  {data.heroSubtitle}
                </p>
                <p className="text-base text-slate-600 leading-relaxed mb-8">
                  {data.heroDesc}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 items-stretch max-w-xl mb-6">
                  <a
                    href="https://wa.me/917406296116?text=Hi%20Byalance%2C%20I%20have%20a%20product%20link/BOM%20I%20would%20like%20to%20procure%20and%20import."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold text-sm px-6 py-4 rounded-xl shadow-lg shadow-green-100 hover:shadow-green-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> {data.shareWhatsapp}
                  </a>
                  <a
                    href="/#contact"
                    className="flex-1 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-sm px-6 py-4 rounded-xl transition-all flex items-center justify-center"
                  >
                    {data.requestQuote}
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 pt-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{data.trustedCities}</span>
                </div>
              </div>
              
              <div className="flex justify-center">
                <ProcurementIllustration lang={currentLang} />
              </div>
            </div>
          </div>
        </section>

        {/* WHAT IS BYALANCE / POSITIONING BANNER */}
        <section className="py-14 md:py-20 bg-slate-50/80 text-slate-900 border-y border-slate-200/75 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <div className="hidden lg:block absolute left-[2.5%] top-[16%] animate-float-2 opacity-[0.1]">
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-600 fill-none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="36" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="22" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
                <polygon points="50,15 57,44 50,50 43,44" fill="currentColor" fillOpacity="0.6" />
                <polygon points="50,85 57,56 50,50 43,56" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="50" cy="50" r="3.5" fill="currentColor" />
              </svg>
            </div>
            <div className="hidden lg:block absolute right-[2.5%] bottom-[14%] animate-float-1 opacity-[0.1]">
              <svg viewBox="0 0 120 80" className="w-20 h-14 text-slate-600 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="16" width="104" height="48" rx="6" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.8" />
                <rect x="16" y="24" width="62" height="32" rx="3" fill="currentColor" fillOpacity="0.06" />
                <line x1="28" y1="26" x2="28" y2="54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="42" y1="26" x2="42" y2="54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="56" y1="26" x2="56" y2="54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="70" y1="26" x2="70" y2="54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="86" y1="16" x2="86" y2="64" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
                  {data.positioning.title} <span className="text-amber-600">{(data.positioning as any).titleHighlight || (data.positioning as any).titleNot}</span>
                </h2>
                <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl">
                  {data.positioning.desc}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-7 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.07)]">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-700 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <circle cx="14" cy="14" r="10" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.7" />
                        <ellipse cx="14" cy="14" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M4.5 11H23.5M4.5 17H23.5" stroke="currentColor" strokeWidth="1.4" />
                        <circle cx="20.5" cy="8.5" r="2.2" fill="currentColor" />
                      </svg>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                      {data.positioning.highlight}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/917406296116?text=Hi%20Byalance%2C%20I%20want%20to%20send%20a%20product%20link%20for%20a%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-bold uppercase text-xs tracking-[0.14em] px-6 py-3.5 rounded-xl shadow-sm transition-colors"
                  >
                    {data.positioning.cta}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LandedCostTeardown />

        <ImportCategories />

        {/* SERVICES INCLUDED GRID */}
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
          {/* Unique Procurement Edge Doodles */}
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            {/* Top-Left: Warehouse Forklift & Pallet */}
            <div className="hidden lg:block absolute left-[2.5%] top-[8%] animate-float-2 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.forklift}>
              <svg viewBox="0 0 120 96" className="w-20 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="18" y="38" width="46" height="32" rx="7" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.8" />
                <path d="M26,38 L34,19 L55,19 L60,38" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <circle cx="29" cy="74" r="9" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.1" />
                <circle cx="29" cy="74" r="3" fill="currentColor" fillOpacity="0.45" />
                <circle cx="57" cy="74" r="9" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.1" />
                <circle cx="57" cy="74" r="3" fill="currentColor" fillOpacity="0.45" />
                <line x1="73" y1="14" x2="73" y2="74" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                <rect x="73" y="61" width="35" height="4.5" rx="2" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.4" />
                <rect x="81" y="32" width="25" height="25" rx="4" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
                <rect x="86" y="37" width="15" height="5" rx="1.5" fill="currentColor" fillOpacity="0.28" />
              </svg>
            </div>

            {/* Top-Right: Certificate of Origin & Ribbon Seal */}
            <div className="hidden lg:block absolute right-[2.5%] top-[8%] animate-float-1 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.originCert}>
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="22" y="14" width="54" height="70" rx="8" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.8" />
                <rect x="32" y="26" width="34" height="5" rx="2.5" fill="currentColor" fillOpacity="0.35" />
                <rect x="32" y="37" width="28" height="3.5" rx="1.75" fill="currentColor" fillOpacity="0.22" />
                <rect x="32" y="46" width="22" height="3.5" rx="1.75" fill="currentColor" fillOpacity="0.22" />
                <circle cx="62" cy="68" r="11" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="62" cy="68" r="6.5" fill="currentColor" fillOpacity="0.18" />
                <path d="M57,78 L54,91 L62,86 L70,91 L67,78" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
                <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
                {data.servicesScope.badge}
                <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                {data.servicesScope.title}
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto text-base mt-3">
                {data.servicesScope.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.servicesScope.items.map((srv, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-50/70 border border-slate-100 rounded-2xl p-6 hover:border-amber-200 hover:bg-white hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100/80 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{srv.title}</h3>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed pl-11">{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS (ANIMATED SCROLL TIMELINE) */}
        <section id="how-it-works" className="py-24 md:py-36 bg-gradient-to-b from-slate-50/80 via-white to-slate-50 relative overflow-hidden border-y border-slate-200/80">
          {/* Subtle Dynamic Ambient Background Gradients & Outer Edge Doodles */}
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <div className="absolute left-[5%] top-[12%] w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-amber-200/30 to-orange-100/20 blur-3xl" />
            <div className="absolute right-[5%] top-[45%] w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-blue-200/25 to-indigo-100/20 blur-3xl" />
            <div className="absolute left-[10%] bottom-[10%] w-[34rem] h-[34rem] rounded-full bg-gradient-to-br from-emerald-200/30 to-teal-100/20 blur-3xl" />

            {/* Outer Left Upper: Digital Lab Oscilloscope */}
            <div className="hidden xl:block absolute left-[2.5%] top-[22%] animate-float-3 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.oscilloscope}>
              <svg viewBox="0 0 110 90" className="w-18 h-14 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="12" width="94" height="66" rx="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.8" />
                <rect x="16" y="20" width="54" height="44" rx="5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
                <path d="M20,44 Q28,26 36,44 T52,44 T66,44" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="84" cy="29" r="5.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="84" cy="46" r="5.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
                <rect x="78" y="58" width="12" height="5" rx="2" fill="currentColor" fillOpacity="0.35" />
              </svg>
            </div>

            {/* Outer Right Mid: 8-Point Trade Compass Rose */}
            <div className="hidden xl:block absolute right-[2.5%] top-[48%] animate-float-2 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.compass}>
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="36" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 4" />
                <circle cx="50" cy="50" r="24" fill="#FFFFFF" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.3" />
                <polygon points="50,15 56,42 50,50 44,42" fill="currentColor" fillOpacity="0.55" />
                <polygon points="50,85 56,58 50,50 44,58" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="50" cy="50" r="4" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>

            {/* Outer Left Lower: Pallet Dolly Hand-Truck */}
            <div className="hidden xl:block absolute left-[2.5%] bottom-[16%] animate-float-4 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.dolly}>
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24,18 L34,18 L34,74 L78,74" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="33" cy="79" r="9" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.1" />
                <circle cx="33" cy="79" r="3" fill="currentColor" fillOpacity="0.45" />
                <rect x="42" y="48" width="30" height="22" rx="4" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.7" />
                <rect x="46" y="26" width="23" height="19" rx="4" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.7" />
                <rect x="50" y="54" width="12" height="4" rx="1.5" fill="currentColor" fillOpacity="0.3" />
              </svg>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-600 mb-5"
              >
                <span className="w-7 h-[1.5px] bg-amber-500 rounded-full" aria-hidden="true" />
                <svg viewBox="0 0 24 24" className="w-4 h-4 text-amber-600 shrink-0" fill="none" aria-hidden="true">
                  <rect x="2.5" y="3" width="7" height="7" rx="1.8" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="14.5" y="14" width="7" height="7" rx="1.8" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M9.5 6.5H14.5C16.433 6.5 18 8.067 18 10V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="18" cy="10" r="1.5" fill="currentColor" />
                </svg>
                <span className="text-slate-700">{data.howItWorks.badge}</span>
                <span className="w-7 h-[1.5px] bg-amber-500 rounded-full" aria-hidden="true" />
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-black text-slate-900 tracking-tight mb-5"
              >
                {data.howItWorks.title}
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className="text-slate-600 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto"
              >
                {data.howItWorks.desc}
              </motion.p>
            </div>

            {/* Scroll-Animated Timeline Sequence */}
            <div className="relative">
              {/* Central Glowing Connector Spine for Desktop */}
              <div className="hidden md:block absolute left-1/2 top-10 bottom-16 w-[3px] -translate-x-1/2 bg-gradient-to-b from-amber-400 via-blue-500 via-purple-500 to-emerald-500 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.3)] opacity-70" />

              {/* Mobile Left Rail */}
              <div className="md:hidden absolute left-6 top-8 bottom-12 w-[2.5px] bg-gradient-to-b from-amber-400 via-blue-500 to-emerald-500 rounded-full opacity-75 shadow-sm" />

              {/* Step Cards Loop */}
              <div className="space-y-14 md:space-y-24 relative">
                {data.howItWorks.steps.map((s, idx) => {
                  const stepStyles = [
                    {
                      gradient: "from-amber-500 to-orange-500",
                      badgeBg: "bg-amber-50/90 text-amber-800 border-amber-200/80",
                      dotBg: "bg-amber-500",
                      glow: "hover:border-amber-400/80 hover:shadow-2xl hover:shadow-amber-500/10",
                      pillText: data.howItWorks.stepPills[0],
                      iconBg: "from-amber-500 to-orange-500",
                      ringColor: "ring-amber-200"
                    },
                    {
                      gradient: "from-blue-500 to-indigo-600",
                      badgeBg: "bg-blue-50/90 text-blue-800 border-blue-200/80",
                      dotBg: "bg-blue-500",
                      glow: "hover:border-blue-400/80 hover:shadow-2xl hover:shadow-blue-500/10",
                      pillText: data.howItWorks.stepPills[1],
                      iconBg: "from-blue-500 to-indigo-600",
                      ringColor: "ring-blue-200"
                    },
                    {
                      gradient: "from-emerald-500 to-teal-600",
                      badgeBg: "bg-emerald-50/90 text-emerald-800 border-emerald-200/80",
                      dotBg: "bg-emerald-500",
                      glow: "hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/10",
                      pillText: data.howItWorks.stepPills[2],
                      iconBg: "from-emerald-500 to-teal-600",
                      ringColor: "ring-emerald-200"
                    },
                    {
                      gradient: "from-purple-500 to-indigo-600",
                      badgeBg: "bg-purple-50/90 text-purple-800 border-purple-200/80",
                      dotBg: "bg-purple-500",
                      glow: "hover:border-purple-400/80 hover:shadow-2xl hover:shadow-purple-500/10",
                      pillText: data.howItWorks.stepPills[3],
                      iconBg: "from-purple-500 to-indigo-600",
                      ringColor: "ring-purple-200"
                    },
                    {
                      gradient: "from-sky-500 to-blue-600",
                      badgeBg: "bg-sky-50/90 text-sky-800 border-sky-200/80",
                      dotBg: "bg-sky-500",
                      glow: "hover:border-sky-400/80 hover:shadow-2xl hover:shadow-sky-500/10",
                      pillText: data.howItWorks.stepPills[4],
                      iconBg: "from-sky-500 to-blue-600",
                      ringColor: "ring-sky-200"
                    },
                    {
                      gradient: "from-teal-500 to-emerald-600",
                      badgeBg: "bg-teal-50/90 text-teal-800 border-teal-200/80",
                      dotBg: "bg-emerald-500",
                      glow: "hover:border-emerald-400/80 hover:shadow-2xl hover:shadow-emerald-500/10",
                      pillText: data.howItWorks.stepPills[5],
                      iconBg: "from-teal-500 to-emerald-600",
                      ringColor: "ring-emerald-200"
                    }
                  ];

                  const style = stepStyles[idx] || stepStyles[0];
                  const isEven = idx % 2 === 0;

                  return (
                    <motion.div
                      key={s.step}
                      initial={{ 
                        opacity: 0, 
                        y: 45, 
                        scale: 0.95
                      }}
                      whileInView={{ 
                        opacity: 1, 
                        y: 0, 
                        scale: 1
                      }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ 
                        duration: 0.65, 
                        delay: 0.05, 
                        ease: [0.16, 1, 0.3, 1] 
                      }}
                      className={`relative flex flex-col md:flex-row items-center ${
                        isEven ? "md:flex-row" : "md:flex-row-reverse"
                      } gap-6 md:gap-14 pl-12 md:pl-0`}
                    >
                      {/* Central Spine Node (Desktop & Mobile) */}
                      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 z-20">
                        <motion.div 
                          whileHover={{ scale: 1.15 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="relative flex items-center justify-center cursor-pointer group"
                        >
                          {/* Soft Outer Halo */}
                          <div className={`absolute w-12 h-12 md:w-14 md:h-14 rounded-full ${style.dotBg} opacity-10`} />
                          
                          {/* Center Step Badge Ring */}
                          <div className={`w-9 h-9 md:w-12 md:h-12 rounded-full bg-gradient-to-br ${style.gradient} text-white font-black text-xs md:text-sm flex items-center justify-center shadow-xl border-2 border-white ring-4 ${style.ringColor} transition-transform`}>
                            {s.step}
                          </div>
                        </motion.div>
                      </div>

                      {/* Step Card Content */}
                      <div className={`w-full md:w-[calc(50%-2.75rem)] ${isEven ? "md:text-right" : "md:text-left"}`}>
                        <motion.div
                          whileHover={{ y: -6, scale: 1.01 }}
                          transition={{ type: "spring", stiffness: 350, damping: 25 }}
                          className={`bg-white/95 backdrop-blur-sm rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm ${style.glow} transition-all duration-300 relative group overflow-hidden`}
                        >
                          {/* Top Accent Gradient Bar with subtle shine */}
                          <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${style.gradient}`} />

                          {/* Header row with editorial stage eyebrow */}
                          <div className={`flex items-center gap-3 mb-5 ${isEven ? "md:justify-end" : "md:justify-start"}`}>
                            <span className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${style.badgeBg} border`}>
                              {style.pillText}
                            </span>
                          </div>

                          {/* Step Title & Icon */}
                          <div className={`flex items-start gap-4 mb-3.5 ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}>
                            <motion.div 
                              whileHover={{ rotate: [0, -8, 8, 0] }}
                              transition={{ duration: 0.5 }}
                              className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${style.iconBg} text-white flex items-center justify-center shrink-0 shadow-md group-hover:shadow-lg group-hover:scale-105 transition-all p-3`}
                            >
                              <StepCardVector idx={idx} />
                            </motion.div>
                            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 group-hover:text-slate-950 transition-colors pt-1">
                              {s.title}
                            </h3>
                          </div>

                          {/* Description */}
                          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5 font-normal">
                            {s.desc}
                          </p>

                          {/* Bottom Stage Pill / Direct Benefit */}
                          <div className={`pt-3.5 border-t border-slate-100 flex items-center text-xs font-semibold text-slate-500 ${isEven ? "md:justify-end" : "md:justify-start"} gap-2`}>
                            <svg viewBox="0 0 18 18" className="w-4 h-4 text-emerald-600 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <circle cx="9" cy="9" r="7.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.4" />
                              <path d="M5.8 9.2L7.9 11.3L12.4 6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <span className="text-slate-600">
                              {data.howItWorks.stepFootnotes[idx]}
                            </span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Empty opposite column filled with step-matched moving Procurement doodle */}
                      <div className={`hidden md:flex md:w-[calc(50%-2.75rem)] items-center ${isEven ? "justify-start pl-4 lg:pl-10" : "justify-end pr-4 lg:pr-10"}`}>
                        <TimelineStepDoodle
                          stepIdx={idx}
                          title={[
                            doodleTips.pcbScanner,
                            doodleTips.hsnLaser,
                            doodleTips.forexConduit,
                            doodleTips.tradeCompass,
                            doodleTips.portCrane,
                            doodleTips.forkliftDispatch
                          ][idx] || doodleTips.compass}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Quick-Action Prompt */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
              className="mt-14 md:mt-20 max-w-4xl mx-auto bg-white rounded-2xl px-6 py-5 sm:px-8 sm:py-6 shadow-[0_8px_28px_-10px_rgba(15,23,42,0.07)] border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4 text-center sm:text-left">
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 text-amber-600 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 28 28" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect x="3" y="5" width="22" height="18" rx="4" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M8 11H16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M8 16H13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    <path d="M17.5 14L21 17.5M21 17.5L17.5 21M21 17.5H15.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold font-display text-slate-900">
                    {data.quickAction.title}
                  </h4>
                  <p className="text-slate-600 text-xs sm:text-sm mt-0.5 max-w-md">
                    {data.quickAction.desc}
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/917406296116?text=Hi%20Byalance%2C%20I%20want%20to%20send%20a%20product%20link%20for%20a%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>{data.quickAction.button}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </section>

        {/* CUSTOMER BENEFITS */}
        <section className="py-16 md:py-24 bg-white relative overflow-hidden">
          {/* Unique Procurement Edge Doodles */}
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            {/* Top-Left: Dockside Port Gantry Crane */}
            <div className="hidden lg:block absolute left-[2.5%] top-[8%] animate-float-1 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.crane}>
              <svg viewBox="0 0 110 100" className="w-18 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="12" y="84" width="84" height="5" rx="2.5" fill="currentColor" fillOpacity="0.25" />
                <path d="M26,84 L33,24 H43 L48,84" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
                <line x1="29" y1="64" x2="46" y2="50" stroke="currentColor" strokeWidth="1.3" />
                <line x1="46" y1="64" x2="30" y2="50" stroke="currentColor" strokeWidth="1.3" />
                <path d="M16,28 L94,16 L94,25 L16,35 Z" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                <rect x="66" y="23" width="16" height="7" rx="2" fill="currentColor" fillOpacity="0.3" />
                <line x1="74" y1="30" x2="74" y2="52" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" />
                <rect x="64" y="52" width="22" height="15" rx="3" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            </div>

            {/* Bottom-Left: Global Supply Chain Waypoints Route */}
            <div className="hidden lg:block absolute left-[2.5%] bottom-[8%] animate-float-3 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.waypoints}>
              <svg viewBox="0 0 110 80" className="w-18 h-14 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18,56 C32,20 56,64 72,30 C80,16 90,22 94,26" stroke="currentColor" strokeWidth="1.9" strokeDasharray="4 4" strokeLinecap="round" />
                <circle cx="18" cy="56" r="7" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="18" cy="56" r="2.5" fill="currentColor" fillOpacity="0.45" />
                <circle cx="52" cy="44" r="6" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.7" />
                <circle cx="94" cy="26" r="8" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="94" cy="26" r="3" fill="currentColor" />
              </svg>
            </div>

            {/* Top-Right: Quadcopter Drone / Embedded Hardware */}
            <div className="hidden lg:block absolute right-[2.5%] top-[8%] animate-float-2 opacity-[0.16] hover:opacity-80 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.droneWing}>
              <svg viewBox="0 0 110 100" className="w-16 h-15 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <line x1="28" y1="26" x2="82" y2="74" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                <line x1="82" y1="26" x2="28" y2="74" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                <circle cx="28" cy="26" r="14" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="82" cy="26" r="14" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="28" cy="74" r="14" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="82" cy="74" r="14" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                <rect x="43" y="39" width="24" height="22" rx="6" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="55" cy="50" r="4" fill="currentColor" fillOpacity="0.4" />
              </svg>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700 mb-4">
                  <span className="w-5 h-[2px] bg-emerald-600 shrink-0" aria-hidden="true" />
                  {data.benefits.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-6">
                  {data.benefits.title}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-8">
                  {data.benefits.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.benefits.items.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                      <div className="w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" strokeWidth={3} />
                      </div>
                      <span className="text-slate-800 text-sm font-bold">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* TARGET CUSTOMERS CARD */}
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                <div className="absolute -top-8 -right-8 opacity-[0.14] pointer-events-none">
                  <svg viewBox="0 0 220 220" className="w-64 h-64 text-white" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
                    <circle cx="110" cy="110" r="62" stroke="currentColor" strokeWidth="1.5" />
                    <ellipse cx="110" cy="110" rx="30" ry="88" stroke="currentColor" strokeWidth="1.3" />
                    <line x1="22" y1="84" x2="198" y2="84" stroke="currentColor" strokeWidth="1.2" />
                    <line x1="22" y1="136" x2="198" y2="136" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="152" cy="70" r="6" fill="currentColor" />
                    <circle cx="74" cy="144" r="5" fill="currentColor" />
                  </svg>
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-black mb-3">{data.targetCustomers.cardTitle}</h3>
                <p className="text-amber-100 text-sm leading-relaxed mb-8 font-medium">
                  {data.targetCustomers.cardDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {data.targetCustomers.items.map((tc, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl p-3.5 border border-white/15">
                      <p className="font-extrabold text-white text-sm">{tc.title}</p>
                      <p className="text-amber-100/90 text-xs mt-0.5">{tc.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs font-bold text-amber-100">{data.targetCustomers.footerPrompt}</p>
                  <a
                    href="https://wa.me/917406296116"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-slate-900 font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-amber-50 transition-colors shrink-0"
                  >
                    {data.targetCustomers.speakWithTeam}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS */}
        <section id="faqs" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/80 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
            <div className="hidden lg:block absolute left-[2.5%] top-[12%] animate-float-4 opacity-[0.15] hover:opacity-75 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.caliperMeasure}>
              <svg viewBox="0 0 110 90" className="w-18 h-14 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16,18 L24,18 L24,62 L14,48 L14,22 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <rect x="24" y="28" width="76" height="14" rx="3" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.8" />
                <path d="M44,24 L64,24 L64,46 L52,46 L44,62 L40,56 L40,46 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                <line x1="74" y1="28" x2="74" y2="35" stroke="currentColor" strokeWidth="1.4" />
                <line x1="84" y1="28" x2="84" y2="35" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </div>
            <div className="hidden lg:block absolute right-[2.5%] bottom-[12%] animate-float-2 opacity-[0.15] hover:opacity-75 transition-opacity duration-300 pointer-events-auto cursor-pointer" title={doodleTips.originCert}>
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-slate-700 fill-none" xmlns="http://www.w3.org/2000/svg">
                <rect x="22" y="14" width="54" height="70" rx="8" fill="currentColor" fillOpacity="0.09" stroke="currentColor" strokeWidth="1.8" />
                <rect x="32" y="28" width="32" height="5" rx="2.5" fill="currentColor" fillOpacity="0.35" />
                <rect x="32" y="40" width="24" height="3.5" rx="1.75" fill="currentColor" fillOpacity="0.22" />
                <circle cx="62" cy="68" r="10.5" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="62" cy="68" r="6" fill="currentColor" fillOpacity="0.18" />
                <path d="M57,78 L54,91 L62,86 L70,91 L67,78" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-12 md:mb-16">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700 mb-3">
                <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
                {data.faq.badge}
                <span className="w-5 h-[1.5px] bg-amber-600 shrink-0" aria-hidden="true" />
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                {data.faq.title}
              </h2>
              <p className="text-slate-500 text-sm mt-3">
                {data.faq.desc}
              </p>
            </div>

            <div className="space-y-4">
              {localizedFaqs.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-white hover:border-amber-200 transition-all shadow-sm"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left focus:outline-none focus:ring-2 focus:ring-amber-500/10"
                    >
                      <span className="font-display font-bold text-slate-900 text-base md:text-lg">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-amber-600" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 md:px-6 md:pb-6 text-slate-600 text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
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
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,6,0.15),transparent_50%)] pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-4 block">{data.ctaSection.badge}</span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight leading-none mb-6 text-white">
              {data.ctaSection.title}
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-base md:text-lg mb-10 leading-relaxed">
              {data.ctaSection.desc}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/917406296116?text=Hi%20Byalance%2C%20I%20have%20a%20product%20link/BOM%20for%20global%20procurement."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 rounded-xl shadow-lg transition-all text-center"
              >
                {data.ctaSection.chatWhatsapp}
              </a>
              <a
                href="/#contact"
                className="w-full sm:w-auto bg-transparent border-2 border-white/20 hover:border-white hover:bg-white/5 text-white font-bold uppercase text-xs tracking-[0.2em] px-10 py-4 rounded-xl transition-all text-center"
              >
                {data.ctaSection.sendEnquiry}
              </a>
            </div>
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-6">
              {data.ctaSection.footerTag}
            </p>
          </div>
        </section>

      </div>
      
      {/* Dynamic JSON-LD structured data for indexers and crawlers */}
      <FAQSchema faqs={localizedFaqs} title={localizedFaqTitle} />
    </>
  );
}
