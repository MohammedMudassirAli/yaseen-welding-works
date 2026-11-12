import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Flame,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Layers,
  MapPin,
  Menu,
  X,
  Send,
  ExternalLink,
  Copy,
  Check,
  Globe,
  Lock,
  LayoutDashboard,
  PlusCircle,
  Trash2,
  UserCheck,
  LogOut,
  FileText,
  FolderPlus,
  Smartphone,
  Terminal,
  PackageCheck,
  Wrench,
  Award,
  Camera,
  Mail,
  Bot,
  Sparkles,
  Loader2,
  RefreshCw,
  Cloud,
  CloudOff
} from 'lucide-react';

/**
 * High-Resolution Real Metalwork Photo Component with Graceful SVG Fallback
 * Displays real-world MS & SS Gates, Railings, Staircases, Window Grills, and Structural Works.
 */
const ProjectPhoto = ({ imageUrl, title, fallbackType }) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={title}
        loading="lazy"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
      />
    );
  }

  return (
    <div className="w-full h-full bg-stone-200 flex flex-col items-center justify-center p-4 text-center border-b border-stone-300">
      <Camera className="w-8 h-8 text-amber-600/80 mb-2" />
      <span className="text-xs font-bold text-stone-800">{title}</span>
      <span className="text-[10px] font-mono text-stone-600 uppercase mt-0.5">{fallbackType}</span>
    </div>
  );
};

// Workshop Configuration Data (Fixed phoneRaw as a clean string for reliable tel: dialing)
const WORKSHOP_CONFIG = {
  shortName: 'YASEEN ENGINEERING',
  phoneDisplay: '+91 7386233902',
  phoneRaw: '+917386233902',
  email: 'yaseenweldingworks@gmail.com',
  whatsappNumber: '917386233902',
  mapQuery: 'Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet, Telangana',
  adminPin: '2580',
  apiEndpoint: '/api/workshop',
  trustedBrands: [
    { name: 'TATA STRUCTURA', category: 'MS Hollow & Square Pipes' },
    { name: 'JINDAL STAINLESS', category: 'SS 304 & 316 Pipes/Sheets' },
    { name: 'JSW STEEL', category: 'HR/CR Plates & Sheets' },
    { name: 'SAIL / VIZAG STEEL', category: 'ISMB Beams & Angles' },
    { name: 'ESAB & ADOR', category: '7018 Rods & MIG/TIG Wire' },
    { name: 'ASIAN PAINTS EPOXY', category: 'Anti-Rust & PU Finish' }
  ]
};

// Curated Real-Time Project Photography (MS Gates, SS Railings, Staircases, Window Grills, Trusses)
const PROJECT_MEDIA = {
  gate: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
  railing: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  staircase: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  grill: 'https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=900&q=80',
  truss: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
  repair: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80'
};

// Default fallback quotes (matches /api/workshop memoryStore if backend is unreachable locally)
const INITIAL_QUOTE_LEADS = [
  {
    referenceId: 'ARC-4821',
    name: 'Vikram Reddy',
    phone: '+91 98490 11223',
    email: 'vikram.reddy@example.com',
    serviceId: 'gates',
    serviceTitle: 'Custom Gates & Railings',
    material: 'Mild Steel (MS)',
    urgency: 'This Week (2–4 Days)',
    details: 'Need 16ft sliding gate with motor provision in Shadnagar.',
    status: 'New',
    timestamp: '10:30 AM'
  },
  {
    referenceId: 'ARC-4819',
    name: 'Sri Laxmi Agro Industries',
    phone: '+91 99891 44556',
    email: 'purchase@srilaxmiagro.in',
    serviceId: 'structural',
    serviceTitle: 'Structural Steel Fabrication',
    material: 'Mild Steel (MS)',
    urgency: 'Standard (1–2 Weeks)',
    details: '3,200 sq.ft godown roof truss and column erection.',
    status: 'In Progress',
    timestamp: 'Yesterday'
  }
];

// Complete Multi-Language Translation Dictionary (English, Telugu, Hindi, Kannada)
const TRANSLATIONS = {
  en: {
    langLabel: 'EN',
    shopName: 'YASEEN ENGINEERING AND WELDING WORKS',
    shopSubtitle: 'Engineering & Welding Works',
    topStatus: 'Workshop Open Today • Mobile Welding Rig Available',
    serviceArea: 'Makthal, Narayanpet, Mahabubnagar & Surrounding Telangana Zones , Raichur & Karnataka Zone',
    address: 'Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet, Telangana',
    hours: [
      { days: 'Mon – Sat', time: '8:00 AM – 7:30 PM' },
      { days: 'Sunday', time: 'Emergency On-Site Repairs Only' }
    ],
    nav: {
      services: 'Services',
      gallery: 'Project Gallery',
      capabilities: 'Metals & Specs',
      contact: 'Workshop & Map',
      callNow: 'Call Now',
      requestQuote: 'Request Quote',
      freeQuote: 'Free Quote'
    },
    hero: {
      badge: 'In-Shop Custom Fabrication & 24/7 On-Site Mobile Welding',
      titleStart: 'Precision Metal Fabrication &',
      titleHighlight: 'Heavy-Duty Welding',
      titleEnd: 'Services',
      subtitle:
        'From custom architectural gates and structural steel trusses to urgent industrial machinery repairs—we deliver high-strength MIG, TIG, and Arc welds built to last.',
      ctaPrimary: 'Request a Free Quote',
      ctaWhatsapp: 'Chat & Send Photos on WhatsApp',
      whatsappGreeting:
        'Hi Yaseen Engineering and Welding Works, I have a welding/fabrication inquiry and would like an estimate.',
      stats: [
        { title: 'MIG • TIG • ARC', sub: 'Multi-Process Certified' },
        { title: 'Custom Builds', sub: 'Built to Blueprints' },
        { title: 'Mobile Rig', sub: 'On-Site Field Welding' },
        { title: 'Fast Estimates', sub: 'Same-Day Quote Reply' }
      ],
      checklistTitle: 'Fast Estimate Checklist',
      checklistSub: 'Get an accurate price in minutes',
      shopTag: 'SHOP #01',
      diagramTop: 'STRUCTURAL & CUSTOM',
      diagramBottom: 'PENETRATION: 100% FULL-FUSION BEAD',
      bullets: [
        {
          bold: 'Walk-In Repairs Welcome:',
          text: 'Bring broken brackets, frames, or parts directly to our shop bay.'
        },
        {
          bold: 'Custom Site Measurements:',
          text: 'We measure, fabricate, rust-proof, and install gates & structures.'
        },
        {
          bold: 'Transparent Pricing:',
          text: 'Material + labor breakdown before any sparks fly.'
        }
      ],
      callWorkshop: 'Call Workshop',
      getQuote: 'Get Quote'
    },
    servicesSection: {
      eyebrow: '// What We Build & Repair',
      heading: 'Core Welding & Fabrication Services',
      subheading:
        'Select any service below to pre-fill your quote request with the right category and specifications.',
      quoteBtn: 'Quote This Service',
      items: [
        {
          id: 'gates',
          title: 'Custom Gates & Railings',
          badge: 'Residential & Commercial',
          description:
            'Heavy-gauge sliding gates, swing driveway gates, balcony railings, and security window grills built to exact architectural measurements.',
          specs: [
            'Mild Steel & Wrought Iron',
            'Rust-Primer & Powder Coat Ready',
            'Motorized Track Prep'
          ]
        },
        {
          id: 'structural',
          title: 'Structural Steel Fabrication',
          badge: 'Heavy Construction',
          description:
            'Custom roof trusses, mezzanine floors, I-beam columns, warehouse sheds, and load-bearing steel frameworks engineered for durability.',
          specs: [
            'ISMB / MS Channel Sections',
            'Precision Gusset & Base Plates',
            'On-Site Erection Support'
          ]
        },
        {
          id: 'machinery',
          title: 'Industrial & Machinery Repair',
          badge: 'Fast Turnaround',
          description:
            'Crack repair, hardfacing, bucket and boom reinforcement, press frames, and custom machine guards to minimize your production downtime.',
          specs: [
            'High-Tensile & Cast Iron',
            'Reinforcement Plating',
            'Same-Day Priority Service'
          ]
        },
        {
          id: 'mobile',
          title: 'On-Site Mobile Welding',
          badge: 'Mobile Rig Ready',
          description:
            'Fully equipped mobile welding van dispatched directly to your construction site, factory floor, or property for field cuts and heavy welds.',
          specs: [
            'Engine-Driven Arc/MIG Rig',
            'Oxy-Fuel & Plasma Cutting',
            'Emergency Field Repairs'
          ]
        },
        {
          id: 'stainless',
          title: 'Stainless Steel & Aluminum Work',
          badge: 'Precision TIG',
          description:
            'Clean, sanitary, and corrosion-resistant TIG welding for commercial kitchens, food-grade tanks, handrails, and lightweight aluminum frames.',
          specs: [
            'SS 304 / 316 & 6061 Aluminum',
            'Brushed & Mirror Finishes',
            'Distortion-Controlled Welds'
          ]
        },
        {
          id: 'trailer',
          title: 'Heavy Trailer & Frame Reinforcement',
          badge: 'Transport & Fleet',
          description:
            'Chassis fish-plating, flatbed extensions, custom toolboxes, ramp fabrication, and hitch installations for commercial trucks and trailers.',
          specs: [
            'Heavy-Duty Box Section',
            'Custom Leaf-Spring & Axle Mounts',
            'Load-Tested Joints'
          ]
        }
      ]
    },
    gallerySection: {
      eyebrow: '// Proven Shop Work',
      heading: 'Recent Fabrication & Repair Projects',
      filters: {
        all: 'All',
        residential: 'Residential',
        commercial: 'Commercial',
        repairs: 'Custom Repairs'
      },
      similarBtn: 'Request Similar Build',
      similarNotePrefix: 'Interested in a build similar to:',
      items: [
        {
          id: 1,
          title: '20-Ft MS Heavy Sliding & Swing Main Gate',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'Tata Structura 14-Gauge MS Pipe + 10mm Solid Bars',
          brandSpec: 'Tata Structura MS • Asian Paints Red-Oxide & PU Black',
          dimensions: '20 ft (W) × 7.5 ft (H)',
          summary:
            'Heavy-duty residential main driveway gate fabricated with Tata Structura hollow sections, laser-cut privacy louvers, heavy ball-bearing rollers, and anti-rust epoxy primer.',
          artType: 'gate',
          imageUrl: PROJECT_MEDIA.gate
        },
        {
          id: 2,
          title: 'SS 304 Mirror-Finish Balcony & Terrace Railing',
          categoryKey: 'residential',
          serviceId: 'stainless',
          material: 'Jindal SS 304 Grade (16 Gauge / 1.5mm Thick)',
          brandSpec: 'Jindal Stainless 304 • ESAB Argon TIG Weld',
          dimensions: '42 Running Ft × 3.5 ft (H)',
          summary:
            'Rust-proof Jindal SS 304 2-inch top handrail with 1-inch horizontal crossbars, seamless argon TIG joints buffed to a zero-joint mirror finish.',
          artType: 'railing',
          imageUrl: PROJECT_MEDIA.railing
        },
        {
          id: 3,
          title: 'Duplex MS & SS Combo Floating Staircase',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'JSW 10mm MS Stringer Plate + Jindal SS 304 Handrail',
          brandSpec: 'JSW Structural Plate • Jindal SS 304',
          dimensions: '15 Steps / 11.5 ft Floor-to-Floor',
          summary:
            'Heavy central spine steel staircase with anti-skid chequered tread plates, concealed anchor bolts, and brushed stainless steel side railing.',
          artType: 'staircase',
          imageUrl: PROJECT_MEDIA.staircase
        },
        {
          id: 4,
          title: 'Modern Security Window Grills & Safety Doors',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: '12mm Bright MS Square Rods + Flat Patti Frame',
          brandSpec: 'Vizag Steel Bars • Ador 6013 Electrodes',
          dimensions: 'Custom Multi-Window Package (6 ft × 4 ft)',
          summary:
            'High-security burglar-proof window grills and MS safety mesh doors with heavy-duty hinges, tower bolts, and two coats of anti-corrosive primer.',
          artType: 'grill',
          imageUrl: PROJECT_MEDIA.grill
        },
        {
          id: 5,
          title: '4,500 Sq.Ft Industrial Warehouse & Shed Truss',
          categoryKey: 'commercial',
          serviceId: 'structural',
          material: 'SAIL ISMB Columns + Tata Structura MS Purlins',
          brandSpec: 'SAIL ISMB • ESAB 7018 Low-Hydrogen Rods',
          dimensions: '45 ft Clear Span × 100 ft Length',
          summary:
            'Heavy structural steel warehouse roof truss with 16mm gusset base plates, J-bolts, and galvanized roofing sheet framework erected on-site.',
          artType: 'truss',
          imageUrl: PROJECT_MEDIA.truss
        },
        {
          id: 6,
          title: 'Heavy Machinery & Excavator Bucket Reinforcement',
          categoryKey: 'repairs',
          serviceId: 'machinery',
          material: 'Hardox Wear Plate + High-Tensile MS Reinforcement',
          brandSpec: 'ESAB 7018 & Hardfacing Electrodes',
          dimensions: '1.8 Cubic Meter Bucket / Chassis',
          summary:
            'Precision gouging of structural stress cracks, pre-heated multi-pass root/cap welding, and wear-plate hardfacing for earthmoving & transport fleets.',
          artType: 'repair',
          imageUrl: PROJECT_MEDIA.repair
        }
      ]
    },
    capabilitiesSection: {
      eyebrow: '// Shop Metallurgy & Equipment',
      heading: 'Metals We Weld, Cut & Shape',
      subheading:
        'Equipped with industrial inverter welders, plasma cutters, heavy bending brakes, and precision jigs for repeatable accuracy.',
      metals: [
        {
          name: 'Mild & Carbon Steel',
          grades: 'A36 / IS 2062 / ERW Pipes',
          use: 'Gates, structural frames, brackets, heavy machinery'
        },
        {
          name: 'Stainless Steel',
          grades: 'SS 304 / SS 316',
          use: 'Modern railings, commercial kitchens, chemical & marine parts'
        },
        {
          name: 'Aluminum Alloys',
          grades: '6061 / 5052 Sheet & Tube',
          use: 'Lightweight enclosures, truck bodies, custom frames'
        },
        {
          name: 'Cast Iron & Alloy Steel',
          grades: 'High-Nickel & 7018 Rods',
          use: 'Engine housings, machine bases, heavy equipment repair'
        }
      ],
      processesTitle: 'Welding & Cutting Processes',
      processes: [
        { code: 'MIG / GMAW', desc: 'High-speed, clean structural & production welds' },
        { code: 'TIG / GTAW', desc: 'Precision, high-aesthetic welds on SS & Aluminum' },
        { code: 'STICK / SMAW', desc: 'Deep-penetration outdoor & heavy structural welding' },
        { code: 'PLASMA & OXY', desc: 'Accurate thick-plate cutting, beveling & shaping' }
      ],
      qualityNote:
        'All structural and outdoor welds undergo slag cleaning, joint inspection, and anti-rust primer prep before delivery.'
    },
    quoteSection: {
      eyebrow: '// Start Your Project',
      heading: 'Request a Free Welding or Fabrication Quote',
      subheading:
        'Fill out your project details below for a quick estimate, or send photos/sketches directly to our workshop WhatsApp.',
      validationError:
        'Please enter your name and phone/WhatsApp number so we can send your estimate.',
      form: {
        nameLabel: 'Your Name / Company *',
        namePlaceholder: 'e.g., Rajesh Kumar / Sri Balaji Builders',
        phoneLabel: 'Phone or WhatsApp Number *',
        phonePlaceholder: 'e.g., +91 98765 43210',
        emailLabel: 'Email Address (Optional)',
        emailPlaceholder: 'e.g., customer@email.com',
        serviceLabel: 'Service Needed',
        metalLabel: 'Preferred Metal',
        metals: [
          'Mild Steel (MS)',
          'Stainless Steel (SS 304/316)',
          'Aluminum',
          'Cast Iron / Heavy Alloy',
          'Not Sure (Need Advice)'
        ],
        urgencyLabel: 'Urgency / Timeline',
        urgencies: [
          'Emergency / Same-Day',
          'This Week (2–4 Days)',
          'Standard (1–2 Weeks)',
          'Planning / Budget Estimate'
        ],
        detailsLabel: 'Dimensions, Location & Project Notes',
        detailsPlaceholder:
          'Describe approximate width/height, thickness, whether installation is needed, or if you need our mobile welding van on-site...',
        submitBtn: 'Prepare Free Quote & WhatsApp Summary'
      },
      summary: {
        readyTitle: 'Quote Summary Ready',
        readySub: 'Saved to our workshop board. Send this formatted inquiry straight to WhatsApp or Email for fastest response.',
        customer: 'Customer:',
        phone: 'Phone / WhatsApp:',
        email: 'Email:',
        service: 'Service:',
        metalTimeline: 'Material & Timeline:',
        notes: 'Project Notes:',
        sendWhatsappBtn: 'Send via WhatsApp',
        sendEmailBtn: 'Send via Email',
        editBtn: 'Edit Details',
        waHeader: "Hello Yaseen Engineering and Welding Works! I'd like a welding/fabrication quote.",
        waRef: 'Ref',
        waName: 'Name',
        waPhone: 'Phone',
        waService: 'Service',
        waMaterial: 'Material',
        waTimeline: 'Timeline',
        waDetails: 'Project Details',
        waDefaultDetails: 'Will share dimensions/photos here.'
      },
      contactCard: {
        heading: 'Visit, Call or Email the Workshop',
        sub: 'Walk-ins welcome during shop hours. Tap any Call button to open your phone dialer ready to call, or send us an Email / WhatsApp anytime.',
        lineLabel: 'Direct Shop Line (Tap to Dial)',
        emailLabel: 'Official Workshop Email',
        addressLabel: 'Workshop Address',
        radiusPrefix: 'Service Radius:',
        hoursLabel: 'Operating Hours',
        mapPinLabel: 'GOOGLE MAPS PIN',
        mapAccess: 'Easy Truck & Trailer Bay Access',
        directionsBtn: 'Directions'
      }
    },
    footer: {
      brandTitle: 'YASEEN ENGINEERING & WELDING',
      about:
        'Heavy-duty structural steel fabrication, custom gates, stainless TIG welding, and mobile on-site repair services across Makthal, Narayanpet & Telangana.',
      quickLinksTitle: 'Quick Links',
      specialtiesTitle: 'Specialties',
      specialties: [
        'Custom Sliding & Swing Gates',
        'Industrial Sheds & Roof Trusses',
        'MIG, TIG & Stick/Arc Welding',
        '24/7 On-Site Mobile Welding'
      ],
      contactTitle: 'Direct Contact',
      rights: 'All rights reserved.',
      tagline: 'Built for strength, precision, and fast local service.',
      floatingWhatsapp: 'WhatsApp Estimate'
    }
  },
  te: {
    langLabel: 'తెలుగు',
    shopName: 'యాసీన్ ఇంజనీరింగ్ అండ్ వెల్డింగ్ వర్క్స్',
    shopSubtitle: 'ఇంజనీరింగ్ & వెల్డింగ్ వర్క్స్',
    topStatus: 'వర్క్‌షాప్ తెరిచి ఉంది • మొబైల్ వెల్డింగ్ వ్యాన్ సిద్ధంగా ఉంది',
    serviceArea: 'మక్తల్, నారాయణపేట, మహబూబ్‌నగర్ & పరిసర తెలంగాణ ప్రాంతాలు',
    address: 'మదర్సా ఫైజ్ ఉల్ ఉలూమ్ ఎదురుగా, రాయచూర్ రోడ్, మక్తల్, నారాయణపేట, తెలంగాణ',
    hours: [
      { days: 'సోమ – శని', time: 'ఉదయం 8:00 – రాత్రి 7:30' },
      { days: 'ఆదివారం', time: 'అత్యవసర ఆన్-సైట్ రిపేర్లు మాత్రమే' }
    ],
    nav: {
      services: 'సేవలు',
      gallery: 'ప్రాజెక్ట్ గ్యాలరీ',
      capabilities: 'మెటల్స్ & వివరాలు',
      contact: 'వర్క్‌షాప్ & మ్యాప్',
      callNow: 'కాల్ చేయండి',
      requestQuote: 'కొటేషన్ పొందండి',
      freeQuote: 'ఉచిత కొటేషన్'
    },
    hero: {
      badge: 'ఇన్-షాప్ కస్టమ్ ఫ్యాబ్రికేషన్ & 24/7 ఆన్-సైట్ మొబైల్ వెల్డింగ్',
      titleStart: 'కచ్చితమైన మెటల్ ఫ్యాబ్రికేషన్ &',
      titleHighlight: 'హెవీ-డ్యూటీ వెల్డింగ్',
      titleEnd: 'సేవలు',
      subtitle:
        'కస్టమ్ డిజైన్ గేట్లు, స్ట్రక్చరల్ స్టీల్ షెడ్ల నుండి అత్యవసర ఇండస్ట్రియల్ మెషినరీ రిపేర్ల వరకు—దీర్ఘకాలం మన్నికనిచ్చే బలమైన MIG, TIG మరియు ఆర్క్ వెల్డింగ్ సేవలను అందిస్తాము.',
      ctaPrimary: 'ఉచిత కొటేషన్ పొందండి',
      ctaWhatsapp: 'వాట్సాప్‌లో ఫోటోలు పంపి ధర తెలుసుకోండి',
      whatsappGreeting:
        'నమస్కారం యాసీన్ ఇంజనీరింగ్ అండ్ వెల్డింగ్ వర్క్స్, నాకు వెల్డింగ్/ఫ్యాబ్రికేషన్ పని కోసం అంచనా ధర (Estimate) కావాలి.',
      stats: [
        { title: 'MIG • TIG • ARC', sub: 'మల్టీ-ప్రాసెస్ నిపుణులు' },
        { title: 'కస్టమ్ డిజైన్లు', sub: 'మీ కొలతల ప్రకారం నిర్మాణం' },
        { title: 'మొబైల్ వ్యాన్', sub: 'మీ సైట్ వద్దకే వచ్చి వెల్డింగ్' },
        { title: 'వేగవంతమైన ధరలు', sub: 'అదే రోజు కొటేషన్ సమాధానం' }
      ],
      checklistTitle: 'వేగవంతమైన అంచనా జాబితా',
      checklistSub: 'నిమిషాల్లో కచ్చితమైన ధర తెలుసుకోండి',
      shopTag: 'షాప్ #01',
      diagramTop: 'స్ట్రక్చరల్ & కస్టమ్ వర్క్స్',
      diagramBottom: 'నాణ్యత: 100% పూర్తి-ఫ్యూజన్ వెల్డ్ బీడ్',
      bullets: [
        {
          bold: 'నేరుగా షాప్ రిపేర్లు:',
          text: 'విరిగిన బ్రాకెట్లు, ఫ్రేమ్‌లు లేదా యంత్ర భాగాలను నేరుగా మా వర్క్‌షాప్‌కు తీసుకురండి.'
        },
        {
          bold: 'సైట్ వద్ద కొలతలు:',
          text: 'మేము మీ స్థలానికి వచ్చి కొలతలు తీసుకుని, తుప్పు పట్టకుండా పెయింట్ చేసి బిగిస్తాము.'
        },
        {
          bold: 'పారదర్శక ధరలు:',
          text: 'పని ప్రారంభించే ముందే మెటీరియల్ మరియు లేబర్ ఖర్చుల పూర్తి వివరాలు ఇస్తాము.'
        }
      ],
      callWorkshop: 'వర్క్‌షాప్‌కు కాల్',
      getQuote: 'కొటేషన్ పొందండి'
    },
    servicesSection: {
      eyebrow: '// మేము నిర్మించే & రిపేర్ చేసే పనులు',
      heading: 'ప్రధాన వెల్డింగ్ & ఫ్యాబ్రికేషన్ సేవలు',
      subheading:
        'మీకు కావలసిన సేవను ఎంచుకుంటే, కొటేషన్ ఫారమ్‌లో ఆ వివరాలు ఆటోమేటిక్‌గా నింపబడతాయి.',
      quoteBtn: 'ఈ సేవకు కొటేషన్ అడగండి',
      items: [
        {
          id: 'gates',
          title: 'కస్టమ్ గేట్లు & రెయిలింగ్స్',
          badge: 'ఇళ్లు & కమర్షియల్',
          description:
            'హెవీ-గేజ్ స్లైడింగ్ గేట్లు, మెయిన్ గేట్లు, బాల్కనీ రెయిలింగ్స్ మరియు కిటికీ గ్రిల్స్ మీ ఇంటి కొలతలకు అనుగుణంగా తయారు చేయబడతాయి.',
          specs: [
            'మైల్డ్ స్టీల్ & రాట్ ఐరన్',
            'యాంటీ-రస్ట్ ప్రైమర్ & పౌడర్ కోట్ రెడీ',
            'మోటార్ స్లైడింగ్ ట్రాక్ సదుపాయం'
          ]
        },
        {
          id: 'structural',
          title: 'స్ట్రక్చరల్ స్టీల్ ఫ్యాబ్రికేషన్',
          badge: 'హెవీ కన్‌స్ట్రక్షన్',
          description:
            'గోడౌన్ షెడ్లు, రూఫ్ ట్రస్సులు, మెజ్జనైన్ ఫ్లోర్లు, I-బీమ్ పిల్లర్లు మరియు బరువైన స్టీల్ ఫ్రేమ్‌ల నిర్మాణం.',
          specs: [
            'ISMB / MS ఛానల్ సెక్షన్లు',
            'బలమైన బేస్ ప్లేట్లు & గస్సెట్ ప్లేట్లు',
            'ఆన్-సైట్ ఎరెక్షన్ (బిగింపు) సపోర్ట్'
          ]
        },
        {
          id: 'machinery',
          title: 'ఇండస్ట్రియల్ & మెషినరీ రిపేర్',
          badge: 'వేగవంతమైన సర్వీస్',
          description:
            'పగుళ్ల వెల్డింగ్, హార్డ్‌ఫేసింగ్, జేసీబీ/ఎక్స్‌కవేటర్ బకెట్ మరియు బూమ్ బలోపేతం, ప్రెస్ ఫ్రేమ్‌ల రిపేర్లు.',
          specs: [
            'హై-టెన్సైల్ & కాస్ట్ ఐరన్ వెల్డింగ్',
            'అదనపు స్టీల్ ప్లేట్ రీయిన్‌ఫోర్స్‌మెంట్',
            'అదే రోజు ప్రాధాన్యత సేవ'
          ]
        },
        {
          id: 'mobile',
          title: 'ఆన్-సైట్ మొబైల్ వెల్డింగ్',
          badge: 'మొబైల్ వ్యాన్ సిద్ధం',
          description:
            'మీ నిర్మాణ స్థలం, ఫ్యాక్టరీ లేదా పొలం వద్దకే పూర్తి వెల్డింగ్ పరికరాలతో కూడిన మొబైల్ వ్యాన్ పంపబడుతుంది.',
          specs: [
            'ఇంజిన్-డ్రివెన్ ఆర్క్/MIG రిగ్',
            'ఆక్సీ-ఫ్యూయల్ & ప్లాస్మా కటింగ్',
            'అత్యవసర ఫీల్డ్ రిపేర్లు'
          ]
        },
        {
          id: 'stainless',
          title: 'స్టెయిన్‌లెస్ స్టీల్ & అల్యూమినియం వర్క్స్',
          badge: 'ప్రెసిషన్ TIG వెల్డింగ్',
          description:
            'కమర్షియల్ కిచెన్‌లు, ఫుడ్-గ్రేడ్ ట్యాంకులు, SS హ్యాండ్‌రెయిల్స్ మరియు అల్యూమినియం ఫ్రేమ్‌ల కోసం నాణ్యమైన TIG వెల్డింగ్.',
          specs: [
            'SS 304 / 316 & 6061 అల్యూమినియం',
            'బ్రష్డ్ & మిర్రర్ పాలిష్ ఫినిషింగ్',
            'మచ్చలు లేని నీట్ వెల్డ్ జాయింట్లు'
          ]
        },
        {
          id: 'trailer',
          title: 'హెవీ ట్రాలీ & ఛాసిస్ బలోపేతం',
          badge: 'ట్రాన్స్‌పోర్ట్ & వాహనాలు',
          description:
            'లారీలు, ట్రాక్టర్ ట్రాలీల ఛాసిస్ ఫిష్-ప్లేటింగ్, ఫ్లాట్‌బెడ్ పొడిగింపు, టూల్‌బాక్స్‌లు మరియు లోడింగ్ ర్యాంప్‌ల తయారీ.',
          specs: [
            'హెవీ-డ్యూటీ బాక్స్ సెక్షన్లు',
            'కస్టమ్ యాక్సిల్ & స్ప్రింగ్ మౌంట్లు',
            'అధిక లోడ్ తట్టుకునే జాయింట్లు'
          ]
        }
      ]
    },
    gallerySection: {
      eyebrow: '// మా వర్క్‌షాప్ పనులు',
      heading: 'ఇటీవలి ఫ్యాబ్రికేషన్ & రిపేర్ ప్రాజెక్టులు',
      filters: {
        all: 'అన్నీ (All)',
        residential: 'ఇళ్ల పనులు',
        commercial: 'కమర్షియల్',
        repairs: 'కస్టమ్ రిపేర్లు'
      },
      similarBtn: 'ఇలాంటి పని కోసం కొటేషన్ అడగండి',
      similarNotePrefix: 'ఈ ప్రాజెక్ట్ లాంటి నిర్మాణం కావాలి:',
      items: [
        {
          id: 1,
          title: '20-అడుగుల MS హెవీ స్లైడింగ్ & మెయిన్ గేట్',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'టాటా స్ట్రక్చురా 14-గేజ్ MS పైప్ + 10mm సాలిడ్ బార్స్',
          brandSpec: 'Tata Structura MS • Asian Paints ప్రైమర్ & PU ఫినిష్',
          dimensions: '20 అడుగులు (వెడల్పు) × 7.5 అడుగులు (ఎత్తు)',
          summary:
            'టాటా స్ట్రక్చురా హెవీ పైపులు, ప్రైవసీ లూవర్ డిజైన్, బలమైన రోలర్ ట్రాక్ మరియు తుప్పు నిరోధక ఎపాక్సీ ప్రైమర్‌తో నిర్మించిన మెయిన్ గేట్.',
          artType: 'gate',
          imageUrl: PROJECT_MEDIA.gate
        },
        {
          id: 2,
          title: 'SS 304 మిర్రర్-ఫినిష్ బాల్కనీ & టెర్రస్ రెయిలింగ్',
          categoryKey: 'residential',
          serviceId: 'stainless',
          material: 'జిందాల్ SS 304 గ్రేడ్ (16 గేజ్ / 1.5mm మందం)',
          brandSpec: 'Jindal Stainless 304 • ESAB ఆర్గాన్ TIG వెల్డింగ్',
          dimensions: '42 రన్నింగ్ అడుగులు × 3.5 అడుగులు (ఎత్తు)',
          summary:
            'తుప్పు పట్టని జిందాల్ SS 304 2-ఇంచుల టాప్ పైప్ మరియు 1-ఇంచు క్రాస్ బార్లతో మచ్చలు లేని మిర్రర్ పాలిష్ ఫినిషింగ్ రెయిలింగ్.',
          artType: 'railing',
          imageUrl: PROJECT_MEDIA.railing
        },
        {
          id: 3,
          title: 'డ్యూప్లెక్స్ MS & SS కాంబో స్టీల్ మెట్ల నిర్మాణం',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'JSW 10mm MS స్ట్రింగర్ ప్లేట్ + జిందాల్ SS 304 హ్యాండ్‌రెయిల్',
          brandSpec: 'JSW Structural Plate • Jindal SS 304',
          dimensions: '15 మెట్లు / 11.5 అడుగుల ఎత్తు',
          summary:
            'యాంటీ-స్కిడ్ చెకర్డ్ ప్లేట్ మెట్లు మరియు బ్రష్డ్ స్టెయిన్‌లెస్ స్టీల్ సైడ్ రెయిలింగ్‌తో నిర్మించిన ఆధునిక స్టీల్ మెట్ల ఫ్రేమ్.',
          artType: 'staircase',
          imageUrl: PROJECT_MEDIA.staircase
        },
        {
          id: 4,
          title: 'సెక్యూరిಟಿ విండో గ్రిల్స్ & సేఫ్టీ డోర్లు',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: '12mm బ్రైట్ MS స్క్వేర్ రాడ్స్ + ఫ్లాట్ పట్టీ ఫ్రేమ్',
          brandSpec: 'Vizag Steel Bars • Ador 6013 ఎలక్ట్రోడ్లు',
          dimensions: 'కస్టమ్ విండో ప్యాకేజీ (6 అడుగులు × 4 అడుగులు)',
          summary:
            'బలమైన హింజ్‌లు, టవర్ బోల్టులు మరియు డబుల్ కోట్ యాంటీ-రస్ట్ ప్రైమర్‌తో తయారు చేసిన కిటికీ గ్రిల్స్ మరియు సేఫ్టీ మెష్ డోర్లు.',
          artType: 'grill',
          imageUrl: PROJECT_MEDIA.grill
        },
        {
          id: 5,
          title: '4,500 చ.అడుగుల ఇండస్ట్రియల్ వేర్‌హౌస్ & షెడ్ ట్రస్',
          categoryKey: 'commercial',
          serviceId: 'structural',
          material: 'SAIL ISMB పిల్లర్లు + టాటా స్ట్రక్చురా MS పర్లిన్స్',
          brandSpec: 'SAIL ISMB • ESAB 7018 లో-హైడ్రోజన్ రాడ్లు',
          dimensions: '45 అడుగుల క్లియర్ స్పాన్',
          summary:
            '16mm గస్సెట్ బేస్ ప్లేట్లు మరియు J-బోల్టులతో వర్క్‌షాప్‌లో తయారు చేసి సైట్‌లో బిగించిన ఇండస్ట్రియల్ షెడ్ రూఫ్ ట్రస్సులు.',
          artType: 'truss',
          imageUrl: PROJECT_MEDIA.truss
        },
        {
          id: 6,
          title: 'ఎక్స్‌కవేటర్ బకెట్ & హెవీ మెషినరీ రీయిన్‌ఫోర్స్‌మెంట్',
          categoryKey: 'repairs',
          serviceId: 'machinery',
          material: 'హార్డాక్స్ వేర్ ప్లేట్ + హై-టెన్సైల్ MS రీయిన్‌ఫోర్స్‌మెంట్',
          brandSpec: 'ESAB 7018 & హార్డ్‌ఫేసింగ్ ఎలక్ట్రోడ్లు',
          dimensions: '1.8 క్యూబిక్ మీటర్ బకెట్',
          summary:
            'పగుళ్లను గ్రైండ్ చేసి, ప్రీ-హీట్ చేసి మల్టీ-పాస్ వెల్డింగ్ మరియు వేర్ స్ట్రిప్స్‌తో బలోపేతం చేసిన హెవీ మెషినరీ రిపేర్.',
          artType: 'repair',
          imageUrl: PROJECT_MEDIA.repair
        }
      ]
    },
    capabilitiesSection: {
      eyebrow: '// షాప్ మెటలర్జీ & పరికరాలు',
      heading: 'మేము వెల్డింగ్ & కటింగ్ చేసే లోహాలు',
      subheading:
        'కచ్చితమైన పనితీరు కోసం ఆధునిక ఇన్వర్టర్ వెల్డర్లు, ప్లాస్మా కట్టర్లు మరియు హెవీ బెండింగ్ యంత్రాలు అందుబాటులో ఉన్నాయి.',
      metals: [
        {
          name: 'మైల్డ్ & కార్బನ್ స్టీల్ (MS)',
          grades: 'A36 / IS 2062 / ERW పైపులు',
          use: 'గేట్లు, స్ట్రక్చరల్ ఫ్రేమ్‌లు, బ్రాకెట్లు, హెవీ మెషినరీ'
        },
        {
          name: 'స్టెయిన్‌లెస్ స్టీల్ (SS)',
          grades: 'SS 304 / SS 316',
          use: 'ఆధునిక రెయిలింగ్స్, కమర్షియల్ కిచెన్‌లు, ట్యాంకులు'
        },
        {
          name: 'అల్యూమినియం అల్లాయ్స్',
          grades: '6061 / 5052 షీట్ & ట్యూబ్',
          use: 'తేలికపాటి బాక్స్‌లు, ట్రక్ బాడీలు, కస్టమ్ ఫ్రేమ్‌లు'
        },
        {
          name: 'కాస్ట్ ఐరన్ & అల్లాయ్ స్టీల్',
          grades: 'హై-నికెల్ & 7018 ఎలక్ట్రోడ్లు',
          use: 'ఇంజిన్ హౌసింగ్‌లు, మెషిన్ బేస్‌లు, హెవీ ఎక్విప్‌మెంట్ రిపేర్'
        }
      ],
      processesTitle: 'వెల్డింగ్ & కటింగ్ విధానాలు',
      processes: [
        { code: 'MIG / GMAW', desc: 'వేగవంతమైన, శుభ్రమైన స్ట్రక్చరల్ & ప్రొడక్షన్ వెల్డింగ్' },
        { code: 'TIG / GTAW', desc: 'SS & అల్యూమినియంపై అత్యంత నాణ్యమైన ఫినిషింగ్ వెల్డింగ్' },
        { code: 'STICK / SMAW', desc: 'అవుట్‌డోర్ & బరువైన ఐరన్ నిర్మాణాలకు లోతైన వెల్డింగ్' },
        { code: 'PLASMA & OXY', desc: 'మందపాటి ప్లేట్లను కచ్చితంగా కటింగ్ & షేಪಿంగ్ చేయడం' }
      ],
      qualityNote:
        'ప్రతి నిర్మాణానికి డెలివరీకి ముందే స్లాగ్ క్లీనింగ్, జాయింట్ తనిఖీ మరియు యాంటీ-రస్ట్ ప్రైమర్ కోటింగ్ వేయబడుతుంది.'
    },
    quoteSection: {
      eyebrow: '// మీ ప్రాజెక్ట్ ప్రారంభించండి',
      heading: 'ఉచిత వెల్డింగ్ లేదా ఫ్యాబ్రికేషన్ కొటేషన్ పొందండి',
      subheading:
        'త్వరిత అంచనా కోసం క్రింది ఫారమ్ నింపండి లేదా మీ డిజైన్/రిపేర్ ఫోటోలను నేరుగా మా వాట్సాప్‌కు పంపండి.',
      validationError:
        'దయచేసి మీ పేరు మరియు ఫోన్/వాట్సాప్ నంబర్ నమోదు చేయండి.',
      form: {
        nameLabel: 'మీ పేరు / కంపెనీ పేరు *',
        namePlaceholder: 'ఉదా: రాజేష్ కుమార్ / శ్రీ బాలాజీ బిల్డర్స్',
        phoneLabel: 'ఫోన్ లేదా వాట్సాప్ నంబర్ *',
        phonePlaceholder: 'ఉదా: +91 98765 43210',
        emailLabel: 'ఈమెయిల్ చిరునామా (ఐచ్ఛికం)',
        emailPlaceholder: 'ఉదా: customer@email.com',
        serviceLabel: 'కావలసిన సేవ',
        metalLabel: 'మెటల్ రకం',
        metals: [
          'మైల్డ్ స్టీల్ (MS)',
          'స్టెయిన్‌లెస్ స్టీల్ (SS 304/316)',
          'అల్యూమినియం',
          'కాస్ట్ ఐరన్ / హెవీ అల్లాయ్',
          'తెలియదు (సలహా కావాలి)'
        ],
        urgencyLabel: 'సమయం / అత్యవసరం',
        urgencies: [
          'అత్యవసరం / అదే రోజు',
          'ఈ వారంలో (2–4 రోజులు)',
          'సాధారణం (1–2 వారాలు)',
          'కేవలం ధర అంచనా కోసం'
        ],
        detailsLabel: 'కొలతలు, ప్రాంతం & ప్రాజెక్ట్ వివరాలు',
        detailsPlaceholder:
          'సుమారు వెడల్పు/ఎత్తు, మందం, సైట్‌లో బిగించాలా లేదా మొబైల్ వెల్డింగ్ వ్యాన్ అవసరమా అనే వివరాలు రాయండి...',
        submitBtn: 'ఉచిత కొటేషన్ & వాట్సాప్ సారాంశం సిద్ధం చేయండి'
      },
      summary: {
        readyTitle: 'కొటేషన్ సారాంశం సిద్ధంగా ఉంది',
        readySub: 'వేగవంతమైన సమాధానం కోసం ఈ వివరాలను నేరుగా మా వాట్సాప్ లేదా ఈమెయిల్‌కు పంపండి.',
        customer: 'కస్టమర్:',
        phone: 'ఫోన్ / వాట్సాప్:',
        email: 'ఈమెయిల్:',
        service: 'సేవ:',
        metalTimeline: 'మెటల్ & సమయం:',
        notes: 'ప్రాజెక్ట్ వివరాలు:',
        sendWhatsappBtn: 'వాట్సాప్ ద్వారా పంపండి',
        sendEmailBtn: 'ఈమెయిల్ ద్వారా పంపండి',
        editBtn: 'వివరాలు మార్చండి',
        waHeader: 'నమస్కారం యాసీన్ ఇంజనీరింగ్ అండ్ వెల్డింగ్ వర్క్స్! నాకు వెల్డింగ్/ఫ్యాబ్రికేషన్ కొటేషన్ కావాలి.',
        waRef: 'రిఫరెన్స్',
        waName: 'పేరు',
        waPhone: 'ఫోన్',
        waService: 'సేవ',
        waMaterial: 'మెటల్',
        waTimeline: 'సమయం',
        waDetails: 'ప్రాజెక్ట్ వివరాలు',
        waDefaultDetails: 'కొలతలు మరియు ఫోటోలు ఇక్కడ పంపుతున్నాను.'
      },
      contactCard: {
        heading: 'వర్క్‌షాప్‌కు రండి, కాల్ లేదా ఈమెయిల్ చేయండి',
        sub: 'షాప్ వేళల్లో ఎప్పుడైనా నేరుగా రావచ్చు. కాల్ బటన్ నొక్కితే నేరుగా మీ ఫోన్ డయలర్ ఓపెన్ అవుతుంది.',
        lineLabel: 'నేరుగా షాప్ ఫోన్ నంబర్ (కాల్ చేయడానికి నొక్కండి)',
        emailLabel: 'వర్క్‌షాప్ ఈమెయిల్',
        addressLabel: 'వర్క్‌షాప్ చిరునామా',
        radiusPrefix: 'సేవా ప్రాంతం:',
        hoursLabel: 'పని వేళలు',
        mapPinLabel: 'గూగుల్ మ్యాప్స్ లొకేషన్',
        mapAccess: 'లారీలు & ట్రాలీలు లోపలికి వచ్చే సౌకర్యం ఉంది',
        directionsBtn: 'దారి చూపు (Directions)'
      }
    },
    footer: {
      brandTitle: 'యాసీన్ ఇంజనీరింగ్ & వెల్డింగ్',
      about:
        'మక్తల్, నారాయణపేట & తెలంగాణ అంతటా హెవీ-డ్యూటీ స్ట్రక్చరల్ స్టీల్ ఫ్యాబ్రికేషన్, కస్టమ్ గేట్లు, స్టెయిన్‌లెస్ TIG వెల్డింగ్ మరియు మొబైల్ ఆన్-సైట్ రిపేర్ సేవలు.',
      quickLinksTitle: 'ముఖ్య లింకులు',
      specialtiesTitle: 'మా ప్రత్యేకతలు',
      specialties: [
        'కస్టమ్ స్లైడింగ్ & మెయిన్ గేట్లు',
        'ఇండస్ట్రియల్ షెడ్లు & రూఫ్ ట్రస్సులు',
        'MIG, TIG & ఆర్క్ వెల్డింగ్',
        '24/7 ఆన్-సైట్ మొబైల్ వెల్డింగ్'
      ],
      contactTitle: 'సంప్రదించండి',
      rights: 'అన్ని హక్కులు ప్రత్యేకించబడినవి.',
      tagline: 'బలం, కచ్చితత్వం మరియు వేగవంతమైన స్థానిక సేవ కోసం నిర్మించబడింది.',
      floatingWhatsapp: 'వాట్సాప్ అంచనా'
    }
  },
  hi: {
    langLabel: 'हिंदी',
    shopName: 'यासीन इंजीनियरिंग एंड वेल्डिंग वर्क्स',
    shopSubtitle: 'इंजीनियरिंग एंड वेल्डिंग वर्क्स',
    topStatus: 'वर्कशॉप आज खुला है • मोबाइल वेल्डिंग वैन उपलब्ध',
    serviceArea: 'मक्तल, नारायणपेट, महबूबनगर और आसपास के तेलंगाना क्षेत्र',
    address: 'मदरसा फ़ैज़ उल उलूम के सामने, रायचूर रोड, मक्तल, नारायणपेट, तेलंगाना',
    hours: [
      { days: 'सोम – शनि', time: 'सुबह 8:00 – शाम 7:30' },
      { days: 'रविवार', time: 'केवल इमरजेंसी ऑन-साइट रिपेयर' }
    ],
    nav: {
      services: 'सेवाएं',
      gallery: 'प्रोजेक्ट गैलरी',
      capabilities: 'मेटल्स और क्षमता',
      contact: 'वर्कशॉप और मैप',
      callNow: 'अभी कॉल करें',
      requestQuote: 'कोटेशन लें',
      freeQuote: 'मुफ्त कोटेशन'
    },
    hero: {
      badge: 'इन-शॉप कस्टम फैब्रिकेशन और 24/7 ऑन-साइट मोबाइल वेल्डिंग',
      titleStart: 'सटीक मेटल फैब्रिकेशन और',
      titleHighlight: 'हेवी-ड्यूटी वेल्डिंग',
      titleEnd: 'सेवाएं',
      subtitle:
        'कस्टम डिज़ाइन गेट और स्ट्रक्चरल स्टील शेड से लेकर इमरजेंसी इंडस्ट्रियल मशीनरी रिपेयर तक—हम मजबूत और टिकाऊ MIG, TIG और आर्क वेल्डिंग सेवाएं प्रदान करते हैं।',
      ctaPrimary: 'मुफ्त कोटेशन मांगें',
      ctaWhatsapp: 'व्हाट्सएप पर फोटो भेजें और रेट जानें',
      whatsappGreeting:
        'नमस्ते यासीन इंजीनियरिंग एंड वेल्डिंग वर्क्स, मुझे वेल्डिंग/फैब्रिकेशन के काम के लिए अनुमानित रेट (Estimate) चाहिए।',
      stats: [
        { title: 'MIG • TIG • ARC', sub: 'मल्टी-प्रोसेस विशेषज्ञ' },
        { title: 'कस्टम निर्माण', sub: 'आपके नाप के अनुसार तैयार' },
        { title: 'मोबाइल वैन', sub: 'साइट पर आकर वेल्डिंग सुविधा' },
        { title: 'तुरंत एस्टीमेट', sub: 'उसी दिन कोटेशन जवाब' }
      ],
      checklistTitle: 'त्वरित एस्टीमेट चेकलिस्ट',
      checklistSub: 'मिनटों में सटीक कीमत जानें',
      shopTag: 'शॉप #01',
      diagramTop: 'स्ट्रक्चरल और कस्टम वर्क्स',
      diagramBottom: 'मजबूती: 100% फुल-फ्यूजन वेल्ड बीड',
      bullets: [
        {
          bold: 'सीधे शॉप रिपेयर:',
          text: 'टूटे हुए ब्रैकेट, फ्रेम या मशीन के पुर्जे सीधे हमारे वर्कशॉप पर लाएं।'
        },
        {
          bold: 'साइट पर नाप-जोख:',
          text: 'हम आपकी साइट पर आकर नाप लेते हैं, एंटी-रस्ट प्राइमर लगाकर फिटिंग करते हैं।'
        },
        {
          bold: 'पारदर्शी कीमतें:',
          text: 'काम शुरू करने से पहले मटेरियल और लेबर का पूरा खर्च बताया जाता है।'
        }
      ],
      callWorkshop: 'वर्कशॉप कॉल करें',
      getQuote: 'कोटेशन लें'
    },
    servicesSection: {
      eyebrow: '// हम क्या बनाते और रिपेयर करते हैं',
      heading: 'प्रमुख वेल्डिंग और फैब्रिकेशन सेवाएं',
      subheading:
        'नीचे किसी भी सेवा को चुनें—कोटेशन फॉर्म में संबंधित श्रेणी और विवरण अपने आप भर जाएंगे।',
      quoteBtn: 'इस सेवा का कोटेशन लें',
      items: [
        {
          id: 'gates',
          title: 'कस्टम गेट और रेलिंग',
          badge: 'घरेलू और कमर्शियल',
          description:
            'हेवी-गेज स्लाइडिंग गेट, मेन ड्राइववे गेट, बालकनी रेलिंग और सुरक्षा खिड़की ग्रिल आपके सटीक नाप के अनुसार तैयार किए जाते हैं।',
          specs: [
            'माइल्ड स्टील और रॉट आयरन',
            'रस्ट-प्राइमर और पाउडर कोट रेडी',
            'मोटराइज्ड स्लाइडिंग ट्रैक तैयारी'
          ]
        },
        {
          id: 'structural',
          title: 'स्ट्रक्चरल स्टील फैब्रिकेशन',
          badge: 'हेवी कंस्ट्रक्शन',
          description:
            'वेयरहाउस शेड, रूफ ट्रस, मेजेनाइन फ्लोर, I-बीम कॉलम और मजबूत स्टील फ्रेम का निर्माण और इरेक्शन।',
          specs: [
            'ISMB / MS चैनल सेक्शन',
            'सटीक गसेट और बेस प्लेट',
            'ऑन-साइट फिटिंग और इरेक्शन सपोर्ट'
          ]
        },
        {
          id: 'machinery',
          title: 'इंडस्ट्रियल और मशीनरी रिपेयर',
          badge: 'तेज सर्विस',
          description:
            'दरारों की वेल्डिंग, हार्डफेसिंग, जेसीबी/एक्सकेवेटर बकेट और बूम मजबूती, प्रेस फ्रेम और मशीन गार्ड रिपेयर।',
          specs: [
            'हाई-टेंसाइल और कास्ट आयरन',
            'अतिरिक्त स्टील प्लेट रीइन्फोर्समेंट',
            'उसी दिन प्राथमिकता सर्विस'
          ]
        },
        {
          id: 'mobile',
          title: 'ऑन-साइट मोबाइल वेल्डिंग',
          badge: 'मोबाइल वैन तैयार',
          description:
            'पूरी वेल्डिंग मशीनों से लैस मोबाइल वैन सीधे आपकी कंस्ट्रक्शन साइट, फैक्ट्री या खेत पर भेजी जाती है।',
          specs: [
            'इंजन-ड्रिवन आर्क/MIG रिग',
            'ऑक्सी-फ्यूल और प्लाज्मा कटिंग',
            'इमरजेंसी फील्ड रिपेयर'
          ]
        },
        {
          id: 'stainless',
          title: 'स्टेनलेस स्टील और एल्युमीनियम वर्क',
          badge: 'प्रिसिजन TIG वेल्डिंग',
          description:
            'कमर्शियल किचन, फूड-ग्रेड टैंक, एसएस हैंडरेल और हल्के एल्युमीनियम फ्रेम के लिए साफ और मजबूत TIG वेल्डिंग।',
          specs: [
            'SS 304 / 316 और 6061 एल्युमीनियम',
            'ब्रश्ड और मिरर पॉलिश फिनिश',
            'बिना दाग वाली सटीक वेल्डिंग'
          ]
        },
        {
          id: 'trailer',
          title: 'हेवी ट्रेलर और चेसिस मजबूती',
          badge: 'ट्रांसपोर्ट और फ्लीट',
          description:
            'ट्रक और ट्रैक्टर ट्रॉली की चेसिस फिश-प्लेटिंग, फ्लैटबेड एक्सटेंशन, टूलबॉक्स और लोडिंग रैंप का निर्माण।',
          specs: [
            'हेवी-ड्यूटी बॉक्स सेक्शन',
            'कस्टम एक्सल और लीफ-स्प्रिंग माउंट',
            'अधिक वजन सहने वाले मजबूत जॉइंट'
          ]
        }
      ]
    },
    gallerySection: {
      eyebrow: '// हमारा प्रमाणित काम',
      heading: 'हालिया फैब्रिकेशन और रिपेयर प्रोजेक्ट्स',
      filters: {
        all: 'सभी (All)',
        residential: 'घरेलू काम',
        commercial: 'कमर्शियल',
        repairs: 'कस्टम रिपेयर'
      },
      similarBtn: 'ऐसा ही काम बनवाएं',
      similarNotePrefix: 'मुझे इस प्रोजेक्ट जैसा निर्माण करवाना है:',
      items: [
        {
          id: 1,
          title: '20-फीट MS हेवी स्लाइडिंग और मेन गेट',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'टाटा स्ट्रक्चुरा 14-गेज MS पाइप + 10mm सॉलिड बार्स',
          brandSpec: 'Tata Structura MS • Asian Paints प्राइमर और PU फिनिश',
          dimensions: '20 फीट (चौड़ाई) × 7.5 फीट (ऊंचाई)',
          summary:
            'टाटा स्ट्रक्चुरा पाइप, प्राइवेसी लूवर डिज़ाइन, मजबूत रोलर ट्रैक और एंटी-रस्ट एपॉक्सी प्राइमर के साथ निर्मित हेवी मेन गेट।',
          artType: 'gate',
          imageUrl: PROJECT_MEDIA.gate
        },
        {
          id: 2,
          title: 'SS 304 मिरर-फिनिश बालकनी और टैरेस रेलिंग',
          categoryKey: 'residential',
          serviceId: 'stainless',
          material: 'जिंदल SS 304 ग्रेड (16 गेज / 1.5mm मोटाई)',
          brandSpec: 'Jindal Stainless 304 • ESAB आर्गन TIG वेल्डिंग',
          dimensions: '42 रनिंग फीट × 3.5 फीट (ऊंचाई)',
          summary:
            'जंग-रोधी जिंदल SS 304 2-इंच टॉप पाइप और 1-इंच क्रॉस बार्स के साथ बिना जोड़ वाली मिरर पॉलिश फिनिश रेलिंग।',
          artType: 'railing',
          imageUrl: PROJECT_MEDIA.railing
        },
        {
          id: 3,
          title: 'डुप्लेक्स MS और SS कॉम्बो स्टील सीढ़ी (Staircase)',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'JSW 10mm MS स्ट्रिंगर प्लेट + जिंदल SS 304 हैंडरेल',
          brandSpec: 'JSW Structural Plate • Jindal SS 304',
          dimensions: '15 स्टेप्स / 11.5 फीट ऊंचाई',
          summary:
            'एंटी-स्किड चेकर्ड प्लेट स्टेप्स और ब्रश्ड स्टेनलेस स्టీल साइड रेलिंग के साथ आधुनिक स्टील सीढ़ी का निर्माण।',
          artType: 'staircase',
          imageUrl: PROJECT_MEDIA.staircase
        },
        {
          id: 4,
          title: 'सिक्योरिटी विंडो ग्रिल और सेफ्टी दरवाजे',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: '12mm ब्राइट MS स्क्वायर रॉड + फ्लैट पट्टी फ్రేम',
          brandSpec: 'Vizag Steel Bars • Ador 6013 इलेक्ट्रोड',
          dimensions: 'कस्टम विंडो पैकेज (6 फीट × 4 फीट)',
          summary:
            'मजबूत कब्जों, टावर बोल्ट और डबल कोट एंटी-रस्ट प्राइमर के साथ तैयार सुरक्षा खिड़की ग्रिल और सेफ्टी मेश दरवाजे।',
          artType: 'grill',
          imageUrl: PROJECT_MEDIA.grill
        },
        {
          id: 5,
          title: '4,500 वर्ग फुट इंडस्ट्रियल वेयरहाउस और शेड ट्रस',
          categoryKey: 'commercial',
          serviceId: 'structural',
          material: 'SAIL ISMB कॉलम + टाटा स्ट्रक्चुरा MS पर्लिन',
          brandSpec: 'SAIL ISMB • ESAB 7018 लो-हाइड्रोजन रॉड',
          dimensions: '45 फीट क्लियर स्पैन',
          summary:
            '16mm गसेट बेस प्लेट और J-बोल्ट के साथ तैयार इंडस्ट्रियल गोदाम और शेड रूफ ट्रस का निर्माण।',
          artType: 'truss',
          imageUrl: PROJECT_MEDIA.truss
        },
        {
          id: 6,
          title: 'एक्सकेवेटर बकेट और हेवी मशीनरी रीइन्फोर्समेंट',
          categoryKey: 'repairs',
          serviceId: 'machinery',
          material: 'हार्डॉक्स वेयर प्लेट + हाई-टेंसाइल MS रीइन्फोर्समेंट',
          brandSpec: 'ESAB 7018 और हार्डफेसिंग इलेक्ट्रोड',
          dimensions: '1.8 क्यूबिक मीटर बकेट',
          summary:
            'दरारों की सफाई और प्री-हीटिंग के बाद मल्टी-पास वेल्डिंग और अतिरिक्त सुरक्षा पट्टियों के साथ हेवी मशीनरी रिपेयर।',
          artType: 'repair',
          imageUrl: PROJECT_MEDIA.repair
        }
      ]
    },
    capabilitiesSection: {
      eyebrow: '// शॉप मेटलर्जी और उपकरण',
      heading: 'धातुएं जिनकी हम वेल्डिंग और कटिंग करते हैं',
      subheading:
        'सटीक और मजबूत काम के लिए आधुनिक इन्वर्टर वेल्डिंग मशीनें, प्लाज्मा कटर और हेवी बेंडिंग उपकरण उपलब्ध हैं।',
      metals: [
        {
          name: 'माइल्ड और कार्बन स्टील (MS)',
          grades: 'A36 / IS 2062 / ERW पाइप',
          use: 'गेट, स्ट्रक्चरल फ्रेम, ब्रैकेट, हेवी मशीनरी'
        },
        {
          name: 'स्टेनलेस स्टील (SS)',
          grades: 'SS 304 / SS 316',
          use: 'आधुनिक रेलिंग, कमर्शियल किचन, टैंक और पार्ट्स'
        },
        {
          name: 'एल्युमीनियम अलॉय',
          grades: '6061 / 5052 शीट और ट्यूब',
          use: 'हल्के बॉक्स, ट्रक बॉडी, कस्टम फ्रेम'
        },
        {
          name: 'कास्ट आयरन और अलॉय स्टील',
          grades: 'हाई-निकेल और 7018 इलेक्ट्रोड',
          use: 'इंजन हाउसिंग, मशीन बेस, भारी उपकरण रिपेयर'
        }
      ],
      processesTitle: 'वेल्डिंग और कटिंग प्रक्रियाएं',
      processes: [
        { code: 'MIG / GMAW', desc: 'तेज, साफ स्ट्रक्चरल और प्रोडक्शन वेल्डिंग' },
        { code: 'TIG / GTAW', desc: 'SS और एल्युमीनियम पर उच्च फिनिशिंग वाली सटीक वेल्डिंग' },
        { code: 'STICK / SMAW', desc: 'आउटडोर और भारी लोहे के काम के लिए गहरी मजबूत वेल्डिंग' },
        { code: 'PLASMA & OXY', desc: 'मोटी स्टील प्लेटों की सटीक कटिंग और शेपिंग' }
      ],
      qualityNote:
        'डिलीवरी से पहले सभी स्ट्रक्चरल और बाहरी वेल्डिंग की सफाई, जॉइंट जांच और एंटी-रस्ट प्राइमर कोटिंग की जाती है।'
    },
    quoteSection: {
      eyebrow: '// अपना प्रोजेक्ट शुरू करें',
      heading: 'मुफ्त वेल्डिंग या फैब्रिकेशन कोटेशन मांगें',
      subheading:
        'त्वरित एस्टीमेट के लिए नीचे विवरण भरें, या अपने डिज़ाइन/रिपेयर की फोटो सीधे हमारे व्हाट्सएप पर भेजें।',
      validationError:
        'कृपया अपना नाम और फोन/व्हाट्सएप नंबर दर्ज करें ताकि हम आपको एस्टीमेट भेज सकें।',
      form: {
        nameLabel: 'आपका नाम / कंपनी का नाम *',
        namePlaceholder: 'उदा: राजेश कुमार / बालाजी बिल्डर्स',
        phoneLabel: 'फोन या व्हाट्सएप नंबर *',
        phonePlaceholder: 'उदा: +91 98765 43210',
        emailLabel: 'ईमेल पता (वैकल्पिक)',
        emailPlaceholder: 'उदा: customer@email.com',
        serviceLabel: 'आवश्यक सेवा',
        metalLabel: 'पसंदीदा मेटल',
        metals: [
          'माइल्ड स्टील (MS)',
          'स्टेनलेस स्टील (SS 304/316)',
          'एल्युमीनियम',
          'कास्ट आयरन / हेवी अलॉय',
          'पता नहीं (सलाह चाहिए)'
        ],
        urgencyLabel: 'समय सीमा / अर्जेंसी',
        urgencies: [
          'इमरजेंसी / आज ही',
          'इस सप्ताह (2–4 दिन)',
          'सामान्य (1–2 सप्ताह)',
          'केवल बजट अनुमान के लिए'
        ],
        detailsLabel: 'नाप, स्थान और प्रोजेक्ट विवरण',
        detailsPlaceholder:
          'अनुमानित चौड़ाई/ऊंचाई, मोटाई, साइट पर फिटिंग चाहिए या मोबाइल वेल्डिंग वैन की जरूरत है—यहाँ लिखें...',
        submitBtn: 'मुफ्त कोटेशन और व्हाट्सएप सारांश तैयार करें'
      },
      summary: {
        readyTitle: 'कोटेशन सारांश तैयार है',
        readySub: 'सबसे तेज जवाब के लिए यह विवरण सीधे हमारे व्हाट्सएप या ईमेल पर भेजें।',
        customer: 'ग्राहक:',
        phone: 'फोन / व्हाट्सएप:',
        email: 'ईमेल:',
        service: 'सेवा:',
        metalTimeline: 'मेटल और समय:',
        notes: 'प्रोजेक्ट विवरण:',
        sendWhatsappBtn: 'व्हाट्सएप पर भेजें',
        sendEmailBtn: 'ईमेल पर भेजें',
        editBtn: 'विवरण बदलें',
        waHeader: 'नमस्ते यासीन इंजीनियरिंग एंड वेल्डिंग वर्क्स! मुझे वेल्डिंग/फैब्रिकेशन का कोटेशन चाहिए।',
        waRef: 'रेफरेंस',
        waName: 'नाम',
        waPhone: 'फोन',
        waService: 'सेवा',
        waMaterial: 'मेटल',
        waTimeline: 'समय सीमा',
        waDetails: 'प्रोजेक्ट विवरण',
        waDefaultDetails: 'नाप और फोटो यहाँ भेज रहा हूँ।'
      },
      contactCard: {
        heading: 'वर्कशॉप पर आएं, कॉल या ईमेल करें',
        sub: 'शॉप के समय में कभी भी सीधे आ सकते हैं। कॉल बटन दबाने पर आपका फोन डायलर तुरंत कॉल के लिए खुल जाएगा।',
        lineLabel: 'सीधा शॉप फोन नंबर (कॉल करने के लिए दबाएं)',
        emailLabel: 'वर्कशॉप ईमेल',
        addressLabel: 'वर्कशॉप का पता',
        radiusPrefix: 'सेवा क्षेत्र:',
        hoursLabel: 'खुलने का समय',
        mapPinLabel: 'गूगल मैप्स लोकेशन',
        mapAccess: 'ट्रक और ट्रॉली के अंदर आने की आसान सुविधा',
        directionsBtn: 'रास्ता देखें'
      }
    },
    footer: {
      brandTitle: 'यासीन इंजीनियरिंग एंड वेल्डिंग',
      about:
        'मक्तल, नारायणपेट और पूरे तेलंगाना में हेवी-ड्यूटी स्ट्रक्चरल स्टील फैब्रिकेशन, कस्टम गेट, स्टेनलेस TIG वेल्डिंग और मोबाइल ऑन-साइट रिपेयर सेवाएं।',
      quickLinksTitle: 'त्वरित लिंक',
      specialtiesTitle: 'हमारी विशेषताएं',
      specialties: [
        'कस्टम स्लाइडिंग और मेन गेट',
        'इंडस्ट्रियल शेड और रूफ ट्रस',
        'MIG, TIG और आर्क वेल्डिंग',
        '24/7 ऑन-साइट मोबाइल वेल्डिंग'
      ],
      contactTitle: 'सीधा संपर्क',
      rights: 'सर्वाधिकार सुरक्षित।',
      tagline: 'मजबूती, सटीकता और तेज स्थानीय सेवा के लिए निर्मित।',
      floatingWhatsapp: 'व्हाट्सएप एस्टीमेट'
    }
  },
  kn: {
    langLabel: 'ಕನ್ನಡ',
    shopName: 'ಯಾಸೀನ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಂಡ್ ವೆಲ್ಡಿಂಗ್ ವರ್ಕ್ಸ್',
    shopSubtitle: 'ಇಂಜಿನಿಯರಿಂಗ್ & ವೆಲ್ಡಿಂಗ್ ವರ್ಕ್ಸ್',
    topStatus: 'ವರ್ಕ್‌ಶಾಪ್ ಇಂದು ತೆರೆದಿದೆ • ಮೊಬೈಲ್ ವೆಲ್ಡಿಂಗ್ ವ್ಯಾನ್ ಲಭ್ಯವಿದೆ',
    serviceArea: 'ಮಕ್ತಲ್, ನಾರಾಯಣಪೇಟೆ, ಮಹಬೂಬ್‌ನಗರ & ಸುತ್ತಮುತ್ತಲಿನ ತೆಲಂಗಾಣ ಪ್ರದೇಶಗಳು',
    address: 'ಮದರಸಾ ಫೈಜ್ ಉಲ್ ಉಲೂಮ್ ಎದುರು, ರಾಯಚೂರು ರಸ್ತೆ, ಮಕ್ತಲ್, ನಾರಾಯಣಪೇಟೆ, ತೆಲಂಗಾಣ',
    hours: [
      { days: 'ಸೋಮ – ಶನಿ', time: 'ಬೆಳಿಗ್ಗೆ 8:00 – ಸಂಜೆ 7:30' },
      { days: 'ಭಾನುವಾರ', time: 'ತುರ್ತು ಆನ್-ಸೈಟ್ ದುರಸ್ತಿ ಮಾತ್ರ' }
    ],
    nav: {
      services: 'ಸೇವೆಗಳು',
      gallery: 'ಪ್ರಾಜೆಕ್ಟ್ ಗ್ಯಾಲರಿ',
      capabilities: 'ಲೋಹಗಳು & ವಿವರಗಳು',
      contact: 'ವರ್ಕ್‌ಶಾಪ್ & ಮ್ಯಾಪ್',
      callNow: 'ಈಗಲೇ ಕರೆ ಮಾಡಿ',
      requestQuote: 'ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ',
      freeQuote: 'ಉಚಿತ ಕೊಟೇಶನ್'
    },
    hero: {
      badge: 'ಇನ್-ಶಾಪ್ ಕಸ್ಟಮ್ ಫ್ಯಾಬ್ರಿಕೇಶನ್ & 24/7 ಆನ್-ಸೈಟ್ ಮೊಬೈಲ್ ವೆಲ್ಡಿಂಗ್',
      titleStart: 'ನಿಖರವಾದ ಮೆಟಲ್ ಫ್ಯಾಬ್ರಿಕೇಶನ್ &',
      titleHighlight: 'ಹೆವಿ-ಡ್ಯೂಟಿ ವೆಲ್ಡಿಂಗ್',
      titleEnd: 'ಸೇವೆಗಳು',
      subtitle:
        'ಕಸ್ಟಮ್ ವಿನ್ಯಾಸದ ಗೇಟ್‌ಗಳು ಮತ್ತು ಸ್ಟ್ರಕ್ಚರಲ್ ಸ್ಟೀಲ್ ಶೆಡ್‌ಗಳಿಂದ ಹಿಡಿದು ತುರ್ತು ಕೈಗಾರಿಕಾ ಯಂತ್ರೋಪಕರಣಗಳ ದುರಸ್ತಿಯವರೆಗೆ—ದೀರ್ಘಕಾಲ ಬಾಳಿಕೆ ಬರುವ ಬಲವಾದ MIG, TIG ಮತ್ತು ಆರ್ಕ್ ವೆಲ್ಡಿಂಗ್ ಸೇವೆಗಳನ್ನು ನಾವು ನೀಡುತ್ತೇವೆ.',
      ctaPrimary: 'ಉಚಿತ ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ',
      ctaWhatsapp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಫೋಟೋ ಕಳುಹಿಸಿ ದರ ತಿಳಿಯಿರಿ',
      whatsappGreeting:
        'ನಮಸ್ಕಾರ ಯಾಸೀನ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಂಡ್ ವೆಲ್ಡಿಂಗ್ ವರ್ಕ್ಸ್, ನನಗೆ ವೆಲ್ಡಿಂಗ್/ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಕೆಲಸಕ್ಕಾಗಿ ಅಂದಾಜು ದರ (Estimate) ಬೇಕಾಗಿದೆ.',
      stats: [
        { title: 'MIG • TIG • ARC', sub: 'ಮಲ್ಟಿ-ಪ್ರೊಸೆಸ್ ತಜ್ಞರು' },
        { title: 'ಕಸ್ಟಮ್ ನಿರ್ಮಾಣ', sub: 'ನಿಮ್ಮ ಅಳತೆಗೆ ತಕ್ಕಂತೆ ತಯಾರಿ' },
        { title: 'ಮೊಬೈಲ್ ವ್ಯಾನ್', sub: 'ನಿಮ್ಮ ಸೈಟ್‌ಗೆ ಬಂದು ವೆಲ್ಡಿಂಗ್ ಸೇವೆ' },
        { title: 'ತ್ವರಿತ ಅಂದಾಜು', sub: 'ಅದೇ ದಿನ ಕೊಟೇಶನ್ ಉತ್ತರ' }
      ],
      checklistTitle: 'ತ್ವರಿತ ಅಂದಾಜು ಪಟ್ಟಿ',
      checklistSub: 'ನಿಮಿಷಗಳಲ್ಲಿ ನಿಖರವಾದ ಬೆಲೆ ತಿಳಿಯಿರಿ',
      shopTag: 'ಶಾಪ್ #01',
      diagramTop: 'ಸ್ಟ್ರಕ್ಚರಲ್ & ಕಸ್ಟಮ್ ವರ್ಕ್ಸ್',
      diagramBottom: 'ಗುಣಮಟ್ಟ: 100% ಪೂರ್ಣ-ಫ್ಯೂಷನ್ ವೆಲ್ಡ್ ಬೀಡ್',
      bullets: [
        {
          bold: 'ನೇರ ಶಾಪ್ ದುರಸ್ತಿ:',
          text: 'ಮುರಿದ ಬ್ರಾಕೆಟ್‌ಗಳು, ಫ್ರೇಮ್‌ಗಳು ಅಥವಾ ಯಂತ್ರದ ಭಾಗಗಳನ್ನು ನೇರವಾಗಿ ನಮ್ಮ ವರ್ಕ್‌ಶಾಪ್‌ಗೆ ತನ್ನಿ.'
        },
        {
          bold: 'ಸೈಟ್‌ನಲ್ಲಿ ಅಳತೆಗಳು:',
          text: 'ನಾವು ನಿಮ್ಮ ಸ್ಥಳಕ್ಕೆ ಬಂದು ಅಳತೆ ತೆಗೆದುಕೊಂಡು, ತುಕ್ಕು ನಿರೋಧಕ ಪ್ರೈಮರ್ ಹಚ್ಚಿ ಅಳವಡಿಸುತ್ತೇವೆ.'
        },
        {
          bold: 'ಪಾರದರ್ಶಕ ಬೆಲೆಗಳು:',
          text: 'ಕೆಲಸ ಪ್ರಾರಂಭಿಸುವ ಮೊದಲೇ ಸಾಮಗ್ರಿ ಮತ್ತು ಕೂಲಿ ವೆಚ್ಚದ ಸಂಪೂರ್ಣ ವಿವರ ನೀಡಲಾಗುತ್ತದೆ.'
        }
      ],
      callWorkshop: 'ವರ್ಕ್‌ಶಾಪ್ ಕರೆ',
      getQuote: 'ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ'
    },
    servicesSection: {
      eyebrow: '// ನಾವು ನಿರ್ಮಿಸುವ & ದುರಸ್ತಿ ಮಾಡುವ ಕೆಲಸಗಳು',
      heading: 'ಪ್ರಮುಖ ವೆಲ್ಡಿಂಗ್ & ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಸೇವೆಗಳು',
      subheading:
        'ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆಯನ್ನು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ—ಕೊಟೇಶನ್ ಫಾರ್ಮ್‌ನಲ್ಲಿ ಆ ವಿವರಗಳು ತಾನಾಗಿಯೇ ಭರ್ತಿಯಾಗುತ್ತವೆ.',
      quoteBtn: 'ಈ ಸೇವೆಗೆ ಕೊಟೇಶನ್ ಕೇಳಿ',
      items: [
        {
          id: 'gates',
          title: 'ಕಸ್ಟಮ್ ಗೇಟ್‌ಗಳು & ರೇಲಿಂಗ್ಸ್',
          badge: 'ಮನೆ & ವಾಣಿಜ್ಯ',
          description:
            'ಹೆವಿ-ಗೇಜ್ ಸ್ಲೈಡಿಂಗ್ ಗೇಟ್‌ಗಳು, ಮುಖ್ಯ ದ್ವಾರದ ಗೇಟ್‌ಗಳು, ಬಾಲ್ಕನಿ ರೇಲಿಂಗ್ಸ್ ಮತ್ತು ಕಿಟಕಿ ಗ್ರಿಲ್‌ಗಳನ್ನು ನಿಮ್ಮ ನಿಖರವಾದ ಅಳತೆಗೆ ತಕ್ಕಂತೆ ನಿರ್ಮಿಸಲಾಗುತ್ತದೆ.',
          specs: [
            'ಮೈಲ್ಡ್ ಸ್ಟೀಲ್ & ರಾಟ್ ಐರನ್',
            'ತುಕ್ಕು ನಿರೋಧಕ ಪ್ರೈಮರ್ & ಪೌಡರ್ ಕೋಟ್ ಸಿದ್ಧ',
            'ಮೋಟಾರ್ ಸ್ಲೈಡಿಂಗ್ ಟ್ರ್ಯಾಕ್ ಸಿದ್ಧತೆ'
          ]
        },
        {
          id: 'structural',
          title: 'ಸ್ಟ್ರಕ್ಚರಲ್ ಸ್ಟೀಲ್ ಫ್ಯಾಬ್ರಿಕೇಶನ್',
          badge: 'ಹೆವಿ ನಿರ್ಮಾಣ',
          description:
            'ಗೋಡೌನ್ ಶೆಡ್‌ಗಳು, ರೂಫ್ ಟ್ರಸ್‌ಗಳು, ಮೆಜ್ಜನೈನ್ ಮಹಡಿಗಳು, I-ಬೀಮ್ ಕಂಬಗಳು ಮತ್ತು ಬಲವಾದ ಸ್ಟೀಲ್ ಫ್ರೇಮ್‌ಗಳ ನಿರ್ಮಾಣ.',
          specs: [
            'ISMB / MS ಚಾನೆಲ್ ವಿಭಾಗಗಳು',
            'ನಿಖರವಾದ ಗಸ್ಸೆಟ್ & ಬೇಸ್ ಪ್ಲೇಟ್‌ಗಳು',
            'ಆನ್-ಸೈಟ್ ಅಳವಡಿಕೆ (Erection) ಬೆಂಬಲ'
          ]
        },
        {
          id: 'machinery',
          title: 'ಕೈಗಾರಿಕಾ & ಯಂತ್ರೋಪಕರಣಗಳ ದುರಸ್ತಿ',
          badge: 'ವೇಗದ ಸೇವೆ',
          description:
            'ಬಿರುಕುಗಳ ವೆಲ್ಡಿಂಗ್, ಹಾರ್ಡ್‌ಫೇಸಿಂಗ್, ಜೆಸಿಬಿ/ಎಕ್ಸ್‌ಕವೇಟರ್ ಬಕೆಟ್ ಮತ್ತು ಬೂಮ್ ಬಲಪಡಿಸುವಿಕೆ, ಪ್ರೆಸ್ ಫ್ರೇಮ್‌ಗಳ ದುರಸ್ತಿ.',
          specs: [
            'ಹೈ-ಟೆನ್ಸೈಲ್ & ಕಾಸ್ಟ್ ಐರನ್ ವೆಲ್ಡಿಂಗ್',
            'ಹೆಚ್ಚುವರಿ ಸ್ಟೀಲ್ ಪ್ಲೇಟ್ ಬಲವರ್ಧನೆ',
            'ಅದೇ ದಿನ ಆದ್ಯತೆಯ ಸೇವೆ'
          ]
        },
        {
          id: 'mobile',
          title: 'ಆನ್-ಸೈಟ್ ಮೊಬೈಲ್ ವೆಲ್ಡಿಂಗ್',
          badge: 'ಮೊಬೈಲ್ ವ್ಯಾನ್ ಸಿದ್ಧ',
          description:
            'ಸಂಪೂರ್ಣ ವೆಲ್ಡಿಂಗ್ ಯಂತ್ರಗಳೊಂದಿಗೆ ಸಜ್ಜುಗೊಂಡ ಮೊಬೈಲ್ ವ್ಯಾನ್ ಅನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ನಿರ್ಮಾಣ ಸ್ಥಳ, ಕಾರ್ಖಾನೆ ಅಥವಾ ಜಮೀನಿಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.',
          specs: [
            'ಎಂಜಿನ್-ಚಾಲಿತ ಆರ್ಕ್/MIG ರಿಗ್',
            'ಆಕ್ಸಿ-ಫ್ಯೂಯಲ್ & ಪ್ಲಾಸ್ಮಾ ಕಟಿಂಗ್',
            'ತುರ್ತು ಫೀಲ್ಡ್ ದುರಸ್ತಿಗಳು'
          ]
        },
        {
          id: 'stainless',
          title: 'ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ & ಅಲ್ಯೂಮಿನಿಯಂ ಕೆಲಸ',
          badge: 'ನಿಖರ TIG ವೆಲ್ಡಿಂಗ್',
          description:
            'ವಾಣಿಜ್ಯ ಅಡುಗೆಮನೆಗಳು, ಫುಡ್-ಗ್ರೇಡ್ ಟ್ಯಾಂಕ್‌ಗಳು, ಎಸ್‌ಎಸ್ ಹ್ಯಾಂಡ್‌ರೇಲ್‌ಗಳು ಮತ್ತು ಹಗುರವಾದ ಅಲ್ಯೂಮಿನಿಯಂ ಫ್ರೇಮ್‌ಗಳಿಗೆ ಸ್ವಚ್ಛ ಮತ್ತು ಬಲವಾದ TIG ವೆಲ್ಡಿಂಗ್.',
          specs: [
            'SS 304 / 316 & 6061 ಅಲ್ಯೂಮಿನಿಯಂ',
            'ಬ್ರಷ್ಡ್ & ಮಿರರ್ ಪಾಲಿಶ್ ಫಿನಿಶ್',
            'ಕಲೆಗಳಿಲ್ಲದ ನೀಟ್ ವೆಲ್ಡ್ ಜಾಯಿಂಟ್‌ಗಳು'
          ]
        },
        {
          id: 'trailer',
          title: 'ಹೆವಿ ಟ್ರೈಲರ್ & ಚಾಸಿಸ್ ಬಲವರ್ಧನೆ',
          badge: 'ಸಾರಿಗೆ & ವಾಹನಗಳು',
          description:
            'ಲಾರಿ ಮತ್ತು ಟ್ರಾಕ್ಟರ್ ಟ್ರಾಲಿಗಳ ಚಾಸಿಸ್ ಫಿಶ್-ಪ್ಲೇಟಿಂಗ್, ಫ್ಲಾಟ್‌ಬೆಡ್ ವಿಸ್ತರಣೆ, ಟೂಲ್‌ಬಾಕ್ಸ್‌ಗಳು ಮತ್ತು ಲೋಡಿಂಗ್ ರಾಂಪ್‌ಗಳ ನಿರ್ಮಾಣ.',
          specs: [
            'ಹೆವಿ-ಡ್ಯೂಟಿ ಬಾಕ್ಸ್ ಸೆక్షన్',
            'ಕಸ್ಟಮ್ ಆಕ್ಸಲ್ & ಸ್ಪ್ರಿಂಗ್ ಮೌಂಟ್‌ಗಳು',
            'ಹೆಚ್ಚಿನ ಭಾರ ತಡೆದುಕೊಳ್ಳುವ ಜಾಯಿಂಟ್‌ಗಳು'
          ]
        }
      ]
    },
    gallerySection: {
      eyebrow: '// ನಮ್ಮ ಪ್ರಮಾಣೀಕೃತ ಕೆಲಸ',
      heading: 'ಇತ್ತೀಚಿನ ಫ್ಯಾಬ್ರಿಕೇಶನ್ & ದುರಸ್ತಿ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು',
      filters: {
        all: 'ಎಲ್ಲಾ (All)',
        residential: 'ಮನೆ ಕೆಲಸಗಳು',
        commercial: 'ವಾಣಿಜ್ಯ',
        repairs: 'ಕಸ್ಟಮ್ ದುರಸ್ತಿ'
      },
      similarBtn: 'ಇಂತಹದೇ ಕೆಲಸಕ್ಕಾಗಿ ಕೊಟೇಶನ್ ಕೇಳಿ',
      similarNotePrefix: 'ನನಗೆ ಈ ಪ್ರಾಜೆಕ್ಟ್‌ನಂತಹ ನಿರ್ಮಾಣ ಬೇಕಾಗಿದೆ:',
      items: [
        {
          id: 1,
          title: '20-ಅಡಿ MS ಹೆವಿ ಸ್ಲೈಡಿಂಗ್ & ಮುಖ್ಯ ಗೇಟ್',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'ಟಾಟಾ ಸ್ಟ್ರಕ್ಚುರಾ 14-ಗೇಜ್ MS ಪೈಪ್ + 10mm ಸಾಲಿಡ್ ಬಾರ್‌ಗಳು',
          brandSpec: 'Tata Structura MS • Asian Paints ಪ್ರೈಮರ್ & PU ಫಿನಿಶ್',
          dimensions: '20 ಅಡಿ (ಅಗಲ) × 7.5 ಅಡಿ (ಎತ್ತರ)',
          summary:
            'ಟಾಟಾ ಸ್ಟ್ರಕ್ಚುರಾ ಪೈಪ್‌ಗಳು, ಪ್ರೈವಸಿ ಲೂವರ್ ವಿನ್ಯಾಸ, ಬಲವಾದ ರೋಲರ್ ಟ್ರ್ಯಾಕ್ ಮತ್ತು ತುಕ್ಕು ನಿರೋಧಕ ಎಪಾಕ್ಸಿ ಪ್ರೈಮರ್‌ನೊಂದಿಗೆ ನಿರ್ಮಿಸಿದ ಮುಖ್ಯ ಗೇಟ್.',
          artType: 'gate',
          imageUrl: PROJECT_MEDIA.gate
        },
        {
          id: 2,
          title: 'SS 304 ಮಿರರ್-ಫಿನಿಶ್ ಬಾಲ್ಕನಿ & ಟೆರೇಸ್ ರೇಲಿಂಗ್',
          categoryKey: 'residential',
          serviceId: 'stainless',
          material: 'ಜಿಂದಾಲ್ SS 304 ಗ್ರೇಡ್ (16 ಗೇಜ್ / 1.5mm ದಪ್ಪ)',
          brandSpec: 'Jindal Stainless 304 • ESAB ಆರ್ಗನ್ TIG ವೆಲ್ಡಿಂಗ್',
          dimensions: '42 ರನ್ನಿಂಗ್ ಅಡಿ × 3.5 ಅಡಿ (ಎತ್ತರ)',
          summary:
            'ತುಕ್ಕು ಹಿಡಿಯದ ಜಿಂದಾಲ್ SS 304 2-ಇಂಚಿನ ಟಾಪ್ ಪೈಪ್ ಮತ್ತು 1-ಇಂಚಿನ ಕ್ರಾಸ್ ಬಾರ್‌ಗಳೊಂದಿಗೆ ಮಿರರ್ ಪಾಲಿಶ್ ಫಿನಿಶ್ ರೇಲಿಂಗ್.',
          artType: 'railing',
          imageUrl: PROJECT_MEDIA.railing
        },
        {
          id: 3,
          title: 'ಡ್ಯುಪ್ಲೆಕ್ಸ್ MS & SS ಕಾಂಬೊ ಸ್ಟೀಲ್ ಮೆಟ್ಟಿಲು (Staircase)',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: 'JSW 10mm MS ಸ್ಟ್ರಿಂಗರ್ ಪ್ಲೇಟ್ + ಜಿಂದಾಲ್ SS 304 ಹ್ಯಾಂಡ್‌ರೇಲ್',
          brandSpec: 'JSW Structural Plate • Jindal SS 304',
          dimensions: '15 ಮೆಟ್ಟಿಲುಗಳು / 11.5 ಅಡಿ ಎತ್ತರ',
          summary:
            'ಆಂಟಿ-ಸ್ಕಿಡ್ ಚೆಕರ್ಡ್ ಪ್ಲೇಟ್ ಮೆಟ್ಟಿಲುಗಳು ಮತ್ತು ಬ್ರಷ್ಡ್ ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ ಸೈಡ್ ರೇಲಿಂಗ್‌ನೊಂದಿಗೆ ನಿರ್ಮಿಸಿದ ಆధునిక ಸ್ಟೀಲ್ ಮೆಟ್ಟಿಲು.',
          artType: 'staircase',
          imageUrl: PROJECT_MEDIA.staircase
        },
        {
          id: 4,
          title: 'ಸೆಕ್ಯುರಿಟಿ ವಿಂಡೋ ಗ್ರಿಲ್ಸ್ & ಸೇಫ್ಟಿ ಬಾಗಿಲುಗಳು',
          categoryKey: 'residential',
          serviceId: 'gates',
          material: '12mm ಬ್ರೈಟ್ MS ಸ್ಕ್ವೇರ್ ರಾಡ್ಸ್ + ಫ್ಲಾಟ್ ಪಟ್ಟಿ ಫ್ರೇಮ್',
          brandSpec: 'Vizag Steel Bars • Ador 6013 ಎಲೆಕ್ಟ್ರೋಡ್‌ಗಳು',
          dimensions: 'ಕಸ್ಟಮ್ ವಿಂಡೋ ಪ್ಯಾಕೇಜ್ (6 ಅಡಿ × 4 ಅಡಿ)',
          summary:
            'ಬಲವಾದ ಹಿಂಜ್‌ಗಳು, ಟವರ್ ಬೋಲ್ಟ್‌ಗಳು ಮತ್ತು ಡಬಲ್ ಕೋಟ್ ಆಂಟಿ-ರಸ್ಟ್ ಪ್ರೈಮರ್‌ನೊಂದಿಗೆ ತಯಾರಿಸಿದ ಕಿಟಕಿ ಗ್ರಿಲ್ಸ್ ಮತ್ತು ಸೇಫ್ಟಿ ಮೆಶ್ ಬಾಗಿಲುಗಳು.',
          artType: 'grill',
          imageUrl: PROJECT_MEDIA.grill
        },
        {
          id: 5,
          title: '4,500 ಚ.ಅಡಿ ಇಂಡಸ್ಟ್ರಿಯಲ್ ವೇರ್‌ಹೌಸ್ & ಶೆಡ್ ಟ್ರಸ್',
          categoryKey: 'commercial',
          serviceId: 'structural',
          material: 'SAIL ISMB ಕಂಬಗಳು + ಟಾಟಾ ಸ್ಟ್ರಕ್ಚುರಾ MS ಪರ್ಲಿನ್ಸ್',
          brandSpec: 'SAIL ISMB • ESAB 7018 ಲೋ-ಹೈಡ್ರೋಜನ್ ರಾಡ್‌ಗಳು',
          dimensions: '45 ಅಡಿ ಕ್ಲಿಯರ್ ಸ್ಪ್ಯಾನ್',
          summary:
            '16mm ಗಸ್ಸೆಟ್ ಬೇಸ್ ಪ್ಲೇಟ್‌ಗಳು ಮತ್ತು J-ಬೋಲ್ಟ್‌ಗಳೊಂದಿಗೆ ತಯಾರಿಸಿ ಸೈಟ್‌ನಲ್ಲಿ ಅಳವಡಿಸಿದ ಇಂಡಸ್ಟ್ರಿಯಲ್ ಗೋಡೌನ್ ರೂಫ್ ಟ್ರಸ್‌ಗಳು.',
          artType: 'truss',
          imageUrl: PROJECT_MEDIA.truss
        },
        {
          id: 6,
          title: 'ಎಕ್ಸ್‌ಕವೇಟರ್ ಬಕೆಟ್ & ಹೆವಿ ಯಂತ್ರೋಪಕರಣಗಳ ದುರಸ್ತಿ',
          categoryKey: 'repairs',
          serviceId: 'machinery',
          material: 'ಹಾರ್ಡಾಕ್ಸ್ ವೇರ್ ಪ್ಲೇಟ್ + ಹೈ-ಟೆನ್ಸೈಲ್ MS ಬಲವರ್ಧನೆ',
          brandSpec: 'ESAB 7018 & ಹಾರ್ಡ್‌ಫೇಸಿಂಗ್ ಎಲೆಕ್ಟ್ರೋಡ್‌ಗಳು',
          dimensions: '1.8 ಕ್ಯೂಬಿಕ್ ಮೀಟರ್ ಬಕೆಟ್',
          summary:
            'ಬಿರುಕುಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ, ಪ್ರೀ-ಹೀಟ್ ಮಾಡಿ ಮಲ್ಟಿ-ಪಾಸ್ ವೆಲ್ಡಿಂಗ್ ಮತ್ತು ವೇರ್ ಸ್ಟ್ರಿಪ್ಸ್‌ಗಳೊಂದಿಗೆ ಬಲಪಡಿಸಿದ ಯಂತ್ರೋಪಕರಣಗಳ ದುರಸ್ತಿ.',
          artType: 'repair',
          imageUrl: PROJECT_MEDIA.repair
        }
      ]
    },
    capabilitiesSection: {
      eyebrow: '// ಶಾಪ್ ಮೆಟಲರ್ಜಿ & ಉಪಕರಣಗಳು',
      heading: 'ನಾವು ವೆಲ್ಡಿಂಗ್ & ಕಟಿಂಗ್ ಮಾಡುವ ಲೋಹಗಳು',
      subheading:
        'ನಿಖರ ಮತ್ತು ಬಲವಾದ ಕೆಲಸಕ್ಕಾಗಿ ಆಧುನಿಕ ಇನ್ವರ್ಟರ್ ವೆಲ್ಡರ್‌ಗಳು, ಪ್ಲಾಸ್ಮಾ ಕಟ್ಟರ್‌ಗಳು ಮತ್ತು ಹೆವಿ ಬೆಂಡಿಂಗ್ ಯಂತ್ರಗಳು ಲಭ್ಯವಿವೆ.',
      metals: [
        {
          name: 'ಮೈಲ್ಡ್ & ಕಾರ್ಬನ್ ಸ್ಟೀಲ್ (MS)',
          grades: 'A36 / IS 2062 / ERW ಪೈಪ್‌ಗಳು',
          use: 'ಗೇಟ್‌ಗಳು, ಸ್ಟ್ರಕ್ಚರಲ್ ಫ್ರೇಮ್‌ಗಳು, ಬ್ರಾಕೆಟ್‌ಗಳು, ಹೆವಿ ಯಂತ್ರೋಪಕರಣಗಳು'
        },
        {
          name: 'ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ (SS)',
          grades: 'SS 304 / SS 316',
          use: 'ಆಧುನಿಕ ರೇಲಿಂಗ್ಸ್, ವಾಣಿಜ್ಯ ಅಡುಗೆಮನೆಗಳು, ಟ್ಯಾಂಕ್‌ಗಳು & ಭಾಗಗಳು'
        },
        {
          name: 'ಅಲ್ಯೂಮಿನಿಯಂ ಮಿಶ್ರಲೋಹಗಳು',
          grades: '6061 / 5052 ಶೀಟ್ & ಟ್ಯೂಬ್',
          use: 'ಹಗುರವಾದ ಬಾಕ್ಸ್‌ಗಳು, ಟ್ರಕ್ ಬಾಡಿಗಳು, ಕಸ್ಟಮ್ ಫ್ರೇಮ್‌ಗಳು'
        },
        {
          name: 'ಕಾಸ್ಟ್ ಐರನ್ & ಅಲಾಯ್ ಸ್ಟೀಲ್',
          grades: 'ಹೈ-ನಿಕೆಲ್ & 7018 ಎಲೆಕ್ಟ್ರೋಡ್‌ಗಳು',
          use: 'ಎಂಜಿನ್ ಹೌಸಿಂಗ್‌ಗಳು, ಮೆಷಿನ್ ಬೇಸ್‌ಗಳು, ಭಾರೀ ಉಪಕರಣಗಳ ದುರಸ್ತಿ'
        }
      ],
      processesTitle: 'ವೆಲ್ಡಿಂಗ್ & ಕಟಿಂಗ್ ವಿಧಾನಗಳು',
      processes: [
        { code: 'MIG / GMAW', desc: 'ವೇಗದ, ಸ್ವಚ್ಛ ಸ್ಟ್ರಕ್ಚರಲ್ & ಪ್ರೊಡಕ್ಷನ್ ವೆಲ್ಡಿಂಗ್' },
        { code: 'TIG / GTAW', desc: 'SS & ಅಲ್ಯೂಮಿನಿಯಂ ಮೇಲೆ ಉತ್ತಮ ಫಿನಿಶಿಂಗ್ ನೀಡುವ ನಿಖರ ವೆಲ್ಡಿಂಗ್' },
        { code: 'STICK / SMAW', desc: 'ಹೊರಾಂಗಣ & ಭಾರೀ ಕಬ್ಬಿಣದ ಕೆಲಸಗಳಿಗೆ ಆಳವಾದ ಬಲವಾದ ವೆಲ್ಡಿಂಗ್' },
        { code: 'PLASMA & OXY', desc: 'ದಪ್ಪವಾದ ಸ್ಟೀಲ್ ಪ್ಲೇಟ್‌ಗಳ ನಿಖರ ಕಟಿಂಗ್ & ಶೇಪಿಂಗ್' }
      ],
      qualityNote:
        'ವಿತರಣೆಗೆ ಮುನ್ನ ಎಲ್ಲಾ ಸ್ಟ್ರಕ್ಚರಲ್ ಮತ್ತು ಹೊರಾಂಗಣ ವೆಲ್ಡಿಂಗ್‌ಗಳ ಸ್ಲ್ಯಾಗ್ ಸ್ವಚ್ಛಗೊಳಿಸುವಿಕೆ, ಜಾಯಿಂಟ್ ತಪಾಸಣೆ ಮತ್ತು ಆಂಟಿ-ರಸ್ಟ್ ಪ್ರೈಮರ್ ಲೇಪನ ಮಾಡಲಾಗುತ್ತದೆ.'
    },
    quoteSection: {
      eyebrow: '// ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಿ',
      heading: 'ಉಚಿತ ವೆಲ್ಡಿಂಗ್ ಅಥವಾ ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ',
      subheading:
        'ತ್ವರಿತ ಅಂದಾಜಿಗಾಗಿ ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ, ಅಥವಾ ನಿಮ್ಮ ವಿನ್ಯಾಸ/ದುರಸ್ತಿಯ ಫೋಟೋಗಳನ್ನು ನೇರವಾಗಿ ನಮ್ಮ ವರ್ಕ್‌ಶಾಪ್ ವಾಟ್ಸಾಪ್‌ಗೆ ಕಳುಹಿಸಿ.',
      validationError:
        'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಫೋನ್/ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      form: {
        nameLabel: 'ನಿಮ್ಮ ಹೆಸರು / ಕಂಪನಿಯ ಹೆಸರು *',
        namePlaceholder: 'ಉದಾ: ರಾಜೇಶ್ ಕುಮಾರ್ / ಶ್ರೀ ಬಾಲಾಜಿ ಬಿಲ್ಡರ್ಸ್',
        phoneLabel: 'ಫೋನ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ *',
        phonePlaceholder: 'ಉದಾ: +91 98765 43210',
        emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)',
        emailPlaceholder: 'ಉದಾ: customer@email.com',
        serviceLabel: 'ಅಗತ್ಯವಿರುವ ಸೇವೆ',
        metalLabel: 'ಆದ್ಯತೆಯ ಲೋಹ',
        metals: [
          'ಮೈಲ್ಡ್ ಸ್ಟೀಲ್ (MS)',
          'ಸ್ಟೇನ್‌ಲೆಸ್ ಸ್ಟೀಲ್ (SS 304/316)',
          'ಅಲ್ಯೂಮಿನಿಯಂ',
          'ಕಾಸ್ಟ್ ಐರನ್ / ಹೆವಿ ಅಲಾಯ್',
          'ಖಚಿತವಿಲ್ಲ (ಸಲಹೆ ಬೇಕು)'
        ],
        urgencyLabel: 'ಸಮಯ ಮಿತಿ / ತುರ್ತು',
        urgencies: [
          'ತುರ್ತು / ಇಂದೇ ಬೇಕು',
          'ಈ ವಾರದಲ್ಲಿ (2–4 ದಿನಗಳು)',
          'ಸಾಮಾನ್ಯ (1–2 ವಾರಗಳು)',
          'ಕೇವಲ ಬಜೆಟ್ ಅಂದಾಜಿಗಾಗಿ'
        ],
        detailsLabel: 'ಅಳತೆಗಳು, ಸ್ಥಳ & ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳು',
        detailsPlaceholder:
          'ಅಂದಾಜು ಅಗಲ/ಎತ್ತರ, ದಪ್ಪ, ಸೈಟ್‌ನಲ್ಲಿ ಅಳವಡಿಕೆ ಬೇಕೇ ಅಥವಾ ಮೊಬೈಲ್ ವೆಲ್ಡಿంగ్ ವ್ಯಾನ್ ಅಗತ್ಯವಿದೆಯೇ ಎಂದು ಇಲ್ಲಿ ಬರೆಯಿರಿ...',
        submitBtn: 'ಉಚಿತ ಕೊಟೇಶನ್ & ವಾಟ್ಸಾಪ್ ಸಾರಾಂಶ ಸಿದ್ಧಪಡಿಸಿ'
      },
      summary: {
        readyTitle: 'ಕೊಟೇಶನ್ ಸಾರಾಂಶ ಸಿದ್ಧವಾಗಿದೆ',
        readySub: 'ವೇಗದ ಉತ್ತರಕ್ಕಾಗಿ ಈ ವಿವರಗಳನ್ನು ನೇರವಾಗಿ ನಮ್ಮ ವಾಟ್ಸಾಪ್ ಅಥವಾ ಇಮೇಲ್‌ಗೆ ಕಳುಹಿಸಿ.',
        customer: 'ಗ್ರಾಹಕರು:',
        phone: 'ಫೋನ್ / ವಾಟ್ಸಾಪ್:',
        email: 'ಇಮೇಲ್:',
        service: 'ಸೇವೆ:',
        metalTimeline: 'ಲೋಹ & ಸಮಯ:',
        notes: 'ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳು:',
        sendWhatsappBtn: 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
        sendEmailBtn: 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
        editBtn: 'ವಿವರಗಳನ್ನು ಬದಲಾಯಿಸಿ',
        waHeader: 'ನಮಸ್ಕಾರ ಯಾಸೀನ್ ಇಂಜಿನಿಯರಿಂಗ್ ಅಂಡ್ ವೆಲ್ಡಿಂಗ್ ವರ್ಕ್ಸ್! ನನಗೆ ವೆಲ್ಡಿಂಗ್/ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಕೊಟೇಶನ್ ಬೇಕಾಗಿದೆ.',
        waRef: 'ರೆಫರೆನ್ಸ್',
        waName: 'ಹೆಸರು',
        waPhone: 'ಫೋನ್',
        waService: 'ಸೇವೆ',
        waMaterial: 'ಲೋಹ',
        waTimeline: 'ಸಮಯ ಮಿತಿ',
        waDetails: 'ಪ್ರಾಜೆಕ್ಟ್ ವಿವರಗಳು',
        waDefaultDetails: 'ಅಳತೆಗಳು ಮತ್ತು ಫೋಟೋಗಳನ್ನು ಇಲ್ಲಿ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ.'
      },
      contactCard: {
        heading: 'ವರ್ಕ್‌ಶಾಪ್‌ಗೆ ಭೇಟಿ ನೀಡಿ, ಕರೆ ಅಥವಾ ಇಮೇಲ್ ಮಾಡಿ',
        sub: 'ಶಾಪ್ ಸಮಯದಲ್ಲಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಬರಬಹುದು. ಕಾಲ್ ಬಟನ್ ಒತ್ತಿದರೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಫೋನ್ ಡಯಲರ್ ತೆರೆಯುತ್ತದೆ.',
        lineLabel: 'ನೇರ ಶಾಪ್ ಫೋನ್ ಸಂಖ್ಯೆ (ಕರೆ ಮಾಡಲು ಒತ್ತಿರಿ)',
        emailLabel: 'ವರ್ಕ್‌ಶಾప్ ಇಮೇಲ್',
        addressLabel: 'ವರ್ಕ್‌ಶಾಪ್ ವಿಳಾಸ',
        radiusPrefix: 'ಸೇವಾ ವ್ಯಾಪ್ತಿ:',
        hoursLabel: 'ಕೆಲಸದ ಸಮಯ',
        mapPinLabel: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಸ್ಥಳ',
        mapAccess: 'ಟ್ರಕ್ & ಟ್ರಾಲಿಗಳು ಒಳಗೆ ಬರಲು ಸುಲಭವಾದ ವ್ಯವಸ್ಥೆ ಇದೆ',
        directionsBtn: 'ದారి ತೋರಿಸಿ'
      }
    },
    footer: {
      brandTitle: 'ಯಾಸೀನ್ ಇಂಜಿನಿಯರಿಂಗ್ & ವೆಲ್ಡಿಂಗ್',
      about:
        'ಮಕ್ತಲ್, ನಾರಾಯಣಪೇಟೆ & ತೆಲಂಗಾಣದಾದ್ಯಂತ ಹೆವಿ-ಡ್ಯೂಟಿ ಸ್ಟ್ರಕ್ಚರಲ್ ಸ್ಟೀಲ್ ಫ್ಯಾಬ್ರಿಕೇಶನ್, ಕಸ್ಟಮ್ ಗೇಟ್‌ಗಳು, ಸ್ಟೇನ್‌ಲೆಸ್ TIG ವೆಲ್ಡಿಂಗ್ ಮತ್ತು ಮೊಬೈಲ್ ಆನ್-ಸೈಟ್ ದುರಸ್ತಿ ಸೇವೆಗಳು.',
      quickLinksTitle: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      specialtiesTitle: 'ನಮ್ಮ ವಿಶೇಷತೆಗಳು',
      specialties: [
        'ಕಸ್ಟಮ್ ಸ್ಲೈಡಿಂಗ್ & ಮುಖ್ಯ ಗೇಟ್‌ಗಳು',
        'ಇಂಡಸ್ಟ್ರಿಯಲ್ ಶೆಡ್‌ಗಳು & ರೂಫ್ ಟ್ರಸ್‌ಗಳು',
        'MIG, TIG & ಆರ್ಕ್ ವೆಲ್ಡಿಂಗ್',
        '24/7 ಆನ್-ಸೈಟ್ ಮೊಬೈಲ್ ವೆಲ್ಡಿಂಗ್'
      ],
      contactTitle: 'ನೇರ ಸಂಪರ್ಕ',
      rights: 'ಎಲ್ಲಾ ಹక్కుಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      tagline: 'ಬಲ, ನಿಖರತೆ ಮತ್ತು ವೇಗದ ಸ್ಥಳೀಯ ಸೇವೆಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ.',
      floatingWhatsapp: 'ವಾಟ್ಸಾಪ್ ಅಂದಾಜು'
    }
  }
};

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'EN', fullName: 'English' },
  { code: 'te', label: 'తెలుగు', fullName: 'Telugu' },
  { code: 'hi', label: 'हिंदी', fullName: 'Hindi' },
  { code: 'kn', label: 'ಕನ್ನಡ', fullName: 'Kannada' }
];

export default function App() {
  // Application View Mode: 'customer' (Public Storefront) vs 'admin' (Workshop Owner Portal)
  const [viewMode, setViewMode] = useState('customer');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [verifiedAdminPin, setVerifiedAdminPin] = useState('');
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState('');
  const [adminTab, setAdminTab] = useState('quotes');

  // Language State (In-memory state, defaults to English)
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedField, setCopiedField] = useState('');
  const [contactActionModal, setContactActionModal] = useState(null);

  // Backend Sync State (/api/workshop)
  const [quoteLeads, setQuoteLeads] = useState(INITIAL_QUOTE_LEADS);
  const [customProjects, setCustomProjects] = useState([]);
  const [apiSyncStatus, setApiSyncStatus] = useState('syncing'); // 'syncing' | 'synced' | 'offline'
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);
  const [isPublishingProject, setIsPublishingProject] = useState(false);

  const [newProjectForm, setNewProjectForm] = useState({
    title: '',
    categoryKey: 'residential',
    serviceId: 'gates',
    material: '',
    brandSpec: '',
    dimensions: '',
    summary: '',
    artType: 'gate',
    imageUrl: ''
  });
  const [adminToast, setAdminToast] = useState('');

  // Quote Form State (Customer Side)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceId: 'gates',
    material: TRANSLATIONS.en.quoteSection.form.metals[0],
    urgency: TRANSLATIONS.en.quoteSection.form.urgencies[2],
    details: ''
  });
  const [formError, setFormError] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState(null);

  // Interactive Workshop AI Assistant State
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState('');
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: 'model',
      text: 'Hello! I am the Yaseen Engineering & Welding Works Assistant. Ask me anything about MS/SS gates, balcony railings, trusses, material grades (Tata Structura, Jindal SS 304), mobile welding, or rough project guidance!'
    }
  ]);
  const assistantEndRef = useRef(null);
  const quoteSectionRef = useRef(null);

  const triggerAdminToast = (msg) => {
    setAdminToast(msg);
    setTimeout(() => setAdminToast(''), 3000);
  };

  // Sync live quotes and custom gallery projects from /api/workshop on mount & refresh
  const fetchWorkshopData = useCallback(async () => {
    setApiSyncStatus('syncing');
    try {
      const response = await fetch(WORKSHOP_CONFIG.apiEndpoint, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error('API unavailable');
      const data = await response.json();
      if (data && data.ok) {
        if (Array.isArray(data.quotes)) {
          setQuoteLeads(data.quotes);
        }
        if (Array.isArray(data.customProjects)) {
          setCustomProjects(data.customProjects);
        }
        setApiSyncStatus('synced');
      } else {
        setApiSyncStatus('offline');
      }
    } catch {
      // Graceful fallback to local state when previewed without serverless runtime
      setApiSyncStatus('offline');
    }
  }, []);

  useEffect(() => {
    fetchWorkshopData();
  }, [fetchWorkshopData]);

  // Lock background scrolling when mobile menu drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLanguageChange = (newLang) => {
    if (!TRANSLATIONS[newLang]) return;
    setLang(newLang);
    setFormData((prev) => ({
      ...prev,
      material: TRANSLATIONS[newLang].quoteSection.form.metals[0],
      urgency: TRANSLATIONS[newLang].quoteSection.form.urgencies[2]
    }));
    setFormError('');
  };

  const allProjects = [...customProjects, ...t.gallerySection.items];

  const filteredProjects =
    activeFilter === 'all'
      ? allProjects
      : allProjects.filter((project) => project.categoryKey === activeFilter);

  const selectedServiceObj =
    t.servicesSection.items.find((s) => s.id === formData.serviceId) ||
    t.servicesSection.items[0];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceId, presetNote = '') => {
    setFormData((prev) => ({
      ...prev,
      serviceId,
      details: presetNote ? presetNote : prev.details
    }));
    setSubmittedQuote(null);
    scrollToSection('quote');
  };

  const handleCopyPhone = async () => {
    const textToCopy = WORKSHOP_CONFIG.phoneDisplay;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        // Ignore if copy is restricted
      }
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  const copyTextSafely = async (text, label) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard unavailable');
      }
    } catch {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        // Ignore if restricted
      }
    }
    setCopiedField(label);
    setTimeout(() => setCopiedField(''), 2200);
  };

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'FN:Yaseen Engineering and Welding Works',
      'ORG:Yaseen Engineering and Welding Works',
      `TEL;TYPE=WORK,VOICE:${WORKSHOP_CONFIG.phoneRaw}`,
      `EMAIL;TYPE=PREF,INTERNET:${WORKSHOP_CONFIG.email}`,
      `ADR;TYPE=WORK:;;${t.address};Makthal;Telangana;;India`,
      'END:VCARD'
    ].join('\n');
    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Yaseen_Engineering_Welding_Works.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerSmartCall = (e, customPhone = WORKSHOP_CONFIG.phoneRaw) => {
    if (e) e.preventDefault();
    const phoneStr = Array.isArray(customPhone) ? customPhone[0] : String(customPhone);
    const cleanPhone = phoneStr.replace(/[^0-9+]/g, '');
    setContactActionModal({
      type: 'call',
      phone: phoneStr,
      telUri: `tel:${cleanPhone}`
    });
    try {
      window.top.location.href = `tel:${cleanPhone}`;
    } catch {
      try {
        window.location.href = `tel:${cleanPhone}`;
      } catch {
        // Fallback modal remains open
      }
    }
  };

  const buildWhatsAppUrl = (customText) => {
    const encoded = encodeURIComponent(customText);
    return `https://wa.me/${WORKSHOP_CONFIG.whatsappNumber}?text=${encoded}`;
  };

  const buildEmailUrl = (subject, body) => {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      WORKSHOP_CONFIG.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleAskAssistant = async (overrideQuestion = null) => {
    const queryText = (overrideQuestion ?? assistantInput).trim();
    if (!queryText || assistantLoading) return;

    const updatedHistory = [...assistantMessages, { role: 'user', text: queryText }];
    setAssistantMessages(updatedHistory);
    setAssistantInput('');
    setAssistantLoading(true);
    setTimeout(() => assistantEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);

    const systemPrompt = `You are the helpful, friendly customer service assistant for "${t.shopName}", located at "${t.address}" (Phone/WhatsApp: ${WORKSHOP_CONFIG.phoneDisplay}, Email: ${WORKSHOP_CONFIG.email}).
Service areas: ${t.serviceArea}.
Operating hours: Mon–Sat 8:00 AM – 7:30 PM; Sunday Emergency On-Site Repairs Only.
Core Services:
1. Custom Gates & Railings (MS sliding/swing gates, SS 304/316 balcony railings, floating staircases, security window grills).
2. Structural Steel Fabrication (Warehouse sheds, roof trusses, mezzanine floors, ISMB columns).
3. Industrial & Machinery Repair (Crack gouging, hardfacing, JCB/excavator bucket reinforcement, cast iron repair).
4. On-Site Mobile Welding (24/7 engine-driven mobile welding van dispatched to sites).
5. Stainless Steel & Aluminum Work (Precision TIG welding for SS 304/316 & 6061 Aluminum).
6. Heavy Trailer & Frame Reinforcement (Truck/tractor chassis fish-plating, toolboxes, ramps).
Authorized Brands Used: Tata Structura (MS pipes), Jindal Stainless (SS 304/316), JSW Steel, SAIL/Vizag Steel, ESAB & Ador electrodes/TIG wire, Asian Paints Epoxy/PU coatings.
Instructions:
- Answer clearly, practically, and concisely (3–5 short sentences or bullet points).
- Respond in the same language the user writes in (or match selected UI language code: "${lang}" -> en=English, te=Telugu, hi=Hindi, kn=Kannada).
- Recommend suitable materials (e.g., Jindal SS 304 for rust-free outdoor railings, Tata Structura 14G MS for heavy sliding gates).
- Never invent exact fixed rupee quotes; explain that exact pricing depends on weight/dimensions/gauge and invite them to click "Request Quote", Call ${WORKSHOP_CONFIG.phoneDisplay}, or send photos on WhatsApp.`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const apiContents = updatedHistory.slice(-8).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const payload = {
      contents: apiContents,
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      }
    };

    let replyText = '';
    const delays = [1000, 2000, 4000];

    for (let attempt = 0; attempt <= delays.length; attempt++) {
      try {
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!response.ok) throw new Error('API request failed');
        const result = await response.json();
        const candidateText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (candidateText) {
          replyText = candidateText;
          break;
        }
        throw new Error('Empty response');
      } catch {
        if (attempt < delays.length) {
          await new Promise((res) => setTimeout(res, delays[attempt]));
        }
      }
    }

    if (!replyText) {
      replyText = `At ${t.shopName}, we build custom MS & SS 304 gates, railings, window grills, structural warehouse sheds, and provide 24/7 mobile on-site welding using Tata Structura, Jindal Stainless, and ESAB materials. For an exact price based on your measurements, please tap "Quote" below or call/WhatsApp us at ${WORKSHOP_CONFIG.phoneDisplay}!`;
    }

    setAssistantMessages((prev) => [...prev, { role: 'model', text: replyText }]);
    setAssistantLoading(false);
    setTimeout(() => assistantEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  // POST new quote to /api/workshop + update local state
  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError(t.quoteSection.validationError);
      return;
    }
    setFormError('');
    setIsSubmittingQuote(true);

    const newQuote = {
      ...formData,
      serviceTitle: selectedServiceObj.title,
      referenceId: `ARC-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'New',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    try {
      const response = await fetch(WORKSHOP_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'create_quote', quote: newQuote })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.ok && Array.isArray(data.quotes)) {
          setQuoteLeads(data.quotes);
          setApiSyncStatus('synced');
        } else {
          setQuoteLeads((prev) => [newQuote, ...prev]);
        }
      } else {
        setQuoteLeads((prev) => [newQuote, ...prev]);
      }
    } catch {
      setQuoteLeads((prev) => [newQuote, ...prev]);
    } finally {
      setSubmittedQuote(newQuote);
      setIsSubmittingQuote(false);
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    const enteredPin = adminPinInput.trim();
    if (enteredPin === WORKSHOP_CONFIG.adminPin) {
      setIsAdminAuthenticated(true);
      setVerifiedAdminPin(enteredPin);
      setAdminPinError('');
      setAdminPinInput('');
      fetchWorkshopData();
    } else {
      setAdminPinError(`Invalid Workshop PIN. Use PIN: ${WORKSHOP_CONFIG.adminPin}`);
    }
  };

  // PATCH quote status in /api/workshop
  const handleUpdateLeadStatus = async (referenceId, nextStatus) => {
    setQuoteLeads((prev) =>
      prev.map((lead) =>
        lead.referenceId === referenceId ? { ...lead, status: nextStatus } : lead
      )
    );
    triggerAdminToast(`Updated ${referenceId} to "${nextStatus}"`);

    try {
      const response = await fetch(WORKSHOP_CONFIG.apiEndpoint, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedAdminPin || WORKSHOP_CONFIG.adminPin
        },
        body: JSON.stringify({ referenceId, status: nextStatus })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.ok && Array.isArray(data.quotes)) {
          setQuoteLeads(data.quotes);
          setApiSyncStatus('synced');
        }
      }
    } catch {
      // Optimistic local state already updated
    }
  };

  // DELETE quote lead in /api/workshop
  const handleDeleteLead = async (referenceId) => {
    setQuoteLeads((prev) => prev.filter((lead) => lead.referenceId !== referenceId));
    triggerAdminToast(`Removed quote ${referenceId}`);

    try {
      const response = await fetch(
        `${WORKSHOP_CONFIG.apiEndpoint}?id=${encodeURIComponent(referenceId)}`,
        {
          method: 'DELETE',
          headers: {
            'x-admin-pin': verifiedAdminPin || WORKSHOP_CONFIG.adminPin
          }
        }
      );
      if (response.ok) {
        const data = await response.json();
        if (data.ok && Array.isArray(data.quotes)) {
          setQuoteLeads(data.quotes);
          setApiSyncStatus('synced');
        }
      }
    } catch {
      // Optimistic local state already updated
    }
  };

  // POST new custom project to /api/workshop
  const handleAddCustomProject = async (e) => {
    e.preventDefault();
    if (!newProjectForm.title.trim() || !newProjectForm.material.trim()) return;
    setIsPublishingProject(true);

    const created = {
      id: Date.now(),
      ...newProjectForm,
      brandSpec: newProjectForm.brandSpec.trim() || 'Tata Structura / Jindal SS • ESAB Weld',
      dimensions: newProjectForm.dimensions.trim() || 'Custom Dimensions',
      imageUrl:
        newProjectForm.imageUrl.trim() ||
        PROJECT_MEDIA[newProjectForm.artType] ||
        PROJECT_MEDIA.gate,
      summary:
        newProjectForm.summary.trim() ||
        'Custom fabricated and finished in-house at Yaseen Engineering and Welding Works.'
    };

    try {
      const response = await fetch(WORKSHOP_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedAdminPin || WORKSHOP_CONFIG.adminPin
        },
        body: JSON.stringify({ action: 'create_project', project: created })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.ok && Array.isArray(data.customProjects)) {
          setCustomProjects(data.customProjects);
          setApiSyncStatus('synced');
        } else {
          setCustomProjects((prev) => [created, ...prev]);
        }
      } else {
        setCustomProjects((prev) => [created, ...prev]);
      }
    } catch {
      setCustomProjects((prev) => [created, ...prev]);
    } finally {
      setNewProjectForm({
        title: '',
        categoryKey: 'residential',
        serviceId: 'gates',
        material: '',
        brandSpec: '',
        dimensions: '',
        summary: '',
        artType: 'gate',
        imageUrl: ''
      });
      setIsPublishingProject(false);
      triggerAdminToast('New project published to Customer Gallery!');
    }
  };

  // DELETE custom project in /api/workshop
  const handleDeleteCustomProject = async (projectId) => {
    setCustomProjects((prev) => prev.filter((c) => String(c.id) !== String(projectId)));
    triggerAdminToast('Removed custom project');

    try {
      const response = await fetch(
        `${WORKSHOP_CONFIG.apiEndpoint}?type=project&id=${encodeURIComponent(projectId)}`,
        {
          method: 'DELETE',
          headers: {
            'x-admin-pin': verifiedAdminPin || WORKSHOP_CONFIG.adminPin
          }
        }
      );
      if (response.ok) {
        const data = await response.json();
        if (data.ok && Array.isArray(data.customProjects)) {
          setCustomProjects(data.customProjects);
          setApiSyncStatus('synced');
        }
      }
    } catch {
      // Optimistic local state already updated
    }
  };

  const formattedQuoteWhatsAppMessage = submittedQuote
    ? `${t.quoteSection.summary.waHeader}\n\n*${t.quoteSection.summary.waRef}:* ${submittedQuote.referenceId}\n*${t.quoteSection.summary.waName}:* ${submittedQuote.name}\n*${t.quoteSection.summary.waPhone}:* ${submittedQuote.phone}${submittedQuote.email ? `\n*${t.quoteSection.summary.email}* ${submittedQuote.email}` : ''}\n*${t.quoteSection.summary.waService}:* ${submittedQuote.serviceTitle}\n*${t.quoteSection.summary.waMaterial}:* ${submittedQuote.material}\n*${t.quoteSection.summary.waTimeline}:* ${submittedQuote.urgency}\n*${t.quoteSection.summary.waDetails}:* ${submittedQuote.details || t.quoteSection.summary.waDefaultDetails}`
    : t.hero.whatsappGreeting;

  const formattedQuoteEmailBody = submittedQuote
    ? `${t.quoteSection.summary.waHeader}\n\n${t.quoteSection.summary.waRef}: ${submittedQuote.referenceId}\n${t.quoteSection.summary.waName}: ${submittedQuote.name}\n${t.quoteSection.summary.waPhone}: ${submittedQuote.phone}\n${submittedQuote.email ? `${t.quoteSection.summary.email} ${submittedQuote.email}\n` : ''}${t.quoteSection.summary.waService}: ${submittedQuote.serviceTitle}\n${t.quoteSection.summary.waMaterial}: ${submittedQuote.material}\n${t.quoteSection.summary.waTimeline}: ${submittedQuote.urgency}\n${t.quoteSection.summary.waDetails}: ${submittedQuote.details || t.quoteSection.summary.waDefaultDetails}`
    : t.hero.whatsappGreeting;

  // ============================================================================
  // SEPARATE TEMPLATE 1: WORKSHOP ADMIN PORTAL
  // ============================================================================
  if (viewMode === 'admin') {
    return (
      <div className="min-h-screen bg-[#F6F5F0] text-stone-900 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
        <header className="sticky top-0 z-40 bg-[#EAE7DF]/95 backdrop-blur-md border-b border-stone-300 pt-[env(safe-area-inset-top)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                <LayoutDashboard className="w-5 h-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-black tracking-wider text-stone-900 text-sm sm:text-base">
                    YASEEN <span className="text-amber-600">ENGINEERING</span>
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-600/15 border border-amber-600/30 text-amber-800 text-[10px] font-bold uppercase tracking-widest">
                    Admin Portal
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                      apiSyncStatus === 'synced'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800'
                        : apiSyncStatus === 'syncing'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-800'
                        : 'bg-stone-200 border-stone-300 text-stone-600'
                    }`}
                  >
                    {apiSyncStatus === 'synced' ? (
                      <>
                        <Cloud className="w-3 h-3" />
                        <span>API Live</span>
                      </>
                    ) : apiSyncStatus === 'syncing' ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>Syncing</span>
                      </>
                    ) : (
                      <>
                        <CloudOff className="w-3 h-3" />
                        <span>Local Cache</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-stone-600 hidden sm:block">
                  Yaseen Engineering &amp; Welding Works • Shop Control
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isAdminAuthenticated && (
                <button
                  type="button"
                  onClick={fetchWorkshopData}
                  title="Refresh leads from /api/workshop"
                  className="p-2.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 transition-colors cursor-pointer"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${apiSyncStatus === 'syncing' ? 'animate-spin text-amber-600' : ''}`}
                  />
                </button>
              )}
              <button
                type="button"
                onClick={() => setViewMode('customer')}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Customer View</span>
              </button>
              {isAdminAuthenticated && (
                <button
                  type="button"
                  onClick={() => {
                    setIsAdminAuthenticated(false);
                    setVerifiedAdminPin('');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-700 text-xs font-bold transition-all cursor-pointer"
                  title="Lock Admin Portal"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Lock</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {adminToast && (
          <div className="fixed bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 bg-emerald-600 text-white font-extrabold text-sm px-4 py-3 rounded-xl shadow-2xl flex items-center justify-center sm:justify-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{adminToast}</span>
          </div>
        )}

        {!isAdminAuthenticated ? (
          <div className="max-w-md mx-auto px-4 py-12 sm:py-24">
            <div className="bg-[#FDFCF9] border border-stone-300 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-700 mx-auto">
                <Lock className="w-7 h-7" />
              </div>
              <div className="text-center space-y-1.5">
                <h1 className="text-2xl font-black text-stone-900">Workshop Admin Login</h1>
                <p className="text-sm text-stone-600">
                  Restricted template for shop owners to manage customer quotes &amp; portfolio items.
                </p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                {adminPinError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 text-xs text-center font-semibold">
                    {adminPinError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                    Enter Workshop PIN (PIN: {WORKSHOP_CONFIG.adminPin})
                  </label>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="••••"
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-center font-mono text-xl tracking-[0.4em]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-base shadow-md transition-colors cursor-pointer"
                >
                  Unlock Admin Dashboard
                </button>
              </form>
            </div>
          </div>
        ) : (
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#FDFCF9] border border-stone-300/90 rounded-2xl p-4 shadow-sm">
                <div className="text-[11px] sm:text-xs font-bold uppercase text-stone-500">
                  Total Quote Leads
                </div>
                <div className="text-2xl sm:text-3xl font-black text-stone-900 mt-1">
                  {quoteLeads.length}
                </div>
              </div>
              <div className="bg-[#FDFCF9] border border-stone-300/90 rounded-2xl p-4 shadow-sm">
                <div className="text-[11px] sm:text-xs font-bold uppercase text-amber-700">
                  New / Pending
                </div>
                <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
                  {quoteLeads.filter((l) => l.status === 'New').length}
                </div>
              </div>
              <div className="bg-[#FDFCF9] border border-stone-300/90 rounded-2xl p-4 shadow-sm">
                <div className="text-[11px] sm:text-xs font-bold uppercase text-sky-700">
                  In Fabrication
                </div>
                <div className="text-2xl sm:text-3xl font-black text-sky-600 mt-1">
                  {quoteLeads.filter((l) => l.status === 'In Progress').length}
                </div>
              </div>
              <div className="bg-[#FDFCF9] border border-stone-300/90 rounded-2xl p-4 shadow-sm">
                <div className="text-[11px] sm:text-xs font-bold uppercase text-emerald-700">
                  Gallery Projects
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-600 mt-1">
                  {allProjects.length}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto border-b border-stone-300 pb-3.5">
              <button
                type="button"
                onClick={() => setAdminTab('quotes')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  adminTab === 'quotes'
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-[#FDFCF9] text-stone-700 hover:bg-stone-200/70 border border-stone-300'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Customer Quote Leads ({quoteLeads.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setAdminTab('portfolio')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  adminTab === 'portfolio'
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-[#FDFCF9] text-stone-700 hover:bg-stone-200/70 border border-stone-300'
                }`}
              >
                <FolderPlus className="w-4 h-4 shrink-0" />
                <span>Manage Portfolio Gallery</span>
              </button>
              <button
                type="button"
                onClick={() => setAdminTab('appBuild')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  adminTab === 'appBuild'
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-[#FDFCF9] text-stone-700 hover:bg-stone-200/70 border border-stone-300'
                }`}
              >
                <Smartphone className="w-4 h-4 shrink-0" />
                <span>Play Store App Build (.AAB)</span>
              </button>
            </div>

            {adminTab === 'quotes' && (
              <div className="space-y-4">
                {quoteLeads.length === 0 ? (
                  <div className="bg-[#FDFCF9] border border-stone-300 rounded-2xl p-10 text-center text-stone-600">
                    No customer quote inquiries yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {quoteLeads.map((lead) => (
                      <div
                        key={lead.referenceId}
                        className="bg-[#FDFCF9] border border-stone-300 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-sm"
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-stone-200/80 border border-stone-300 text-amber-800">
                              {lead.referenceId} • {lead.timestamp}
                            </span>
                            <span
                              className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                                lead.status === 'Completed'
                                  ? 'bg-emerald-500/15 text-emerald-800 border border-emerald-500/30'
                                  : lead.status === 'In Progress'
                                  ? 'bg-sky-500/15 text-sky-800 border border-sky-500/30'
                                  : 'bg-amber-500/15 text-amber-800 border border-amber-500/30'
                              }`}
                            >
                              {lead.status}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-lg font-extrabold text-stone-900">{lead.name}</h3>
                            <div className="flex flex-wrap items-center gap-3 mt-1">
                              <a
                                href={`tel:${String(lead.phone).replace(/[^0-9+]/g, '')}`}
                                className="text-sm font-mono font-bold text-stone-800 hover:text-amber-700 underline decoration-stone-400"
                              >
                                {lead.phone}
                              </a>
                              {lead.email && (
                                <a
                                  href={`mailto:${lead.email}`}
                                  className="text-xs font-mono text-stone-600 hover:text-amber-700 break-all"
                                >
                                  {lead.email}
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="text-xs text-stone-700 bg-[#EFECE6] border border-stone-300/80 rounded-xl p-3 space-y-1">
                            <div>
                              <span className="text-stone-500 font-semibold">Service:</span>{' '}
                              <span className="font-bold text-amber-800">{lead.serviceTitle}</span>
                            </div>
                            <div>
                              <span className="text-stone-500 font-semibold">Specs:</span>{' '}
                              {lead.material} • {lead.urgency}
                            </div>
                            {lead.details && (
                              <p className="text-stone-800 pt-1.5 border-t border-stone-300 mt-1.5 leading-relaxed">
                                {lead.details}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t border-stone-200">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {['New', 'In Progress', 'Completed'].map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() => handleUpdateLeadStatus(lead.referenceId, st)}
                                className={`px-2.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                                  lead.status === st
                                    ? 'bg-stone-800 text-white'
                                    : 'bg-stone-200/70 text-stone-600 hover:text-stone-900'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <a
                              href={`tel:${String(lead.phone).replace(/[^0-9+]/g, '')}`}
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-900 text-xs font-bold"
                            >
                              <Phone className="w-3.5 h-3.5 text-amber-700" />
                              <span>Call</span>
                            </a>
                            <a
                              href={`https://wa.me/${String(lead.phone).replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                                `Hello ${lead.name}, regarding your Yaseen Engineering and Welding Works Quote (${lead.referenceId}) for ${lead.serviceTitle}: `
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-600/30 text-emerald-800 text-xs font-bold"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>Reply</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.referenceId)}
                              className="p-2 rounded-lg bg-stone-200/70 hover:bg-red-500/15 text-stone-600 hover:text-red-700 transition-colors cursor-pointer"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {adminTab === 'portfolio' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <form
                  onSubmit={handleAddCustomProject}
                  className="lg:col-span-5 bg-[#FDFCF9] border border-stone-300 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm"
                >
                  <h3 className="text-lg font-black text-stone-900 flex items-center gap-2">
                    <PlusCircle className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Publish New Project to Gallery</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Heavy MS Sliding Gate"
                      value={newProjectForm.title}
                      onChange={(e) =>
                        setNewProjectForm({ ...newProjectForm, title: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Gallery Category
                      </label>
                      <select
                        value={newProjectForm.categoryKey}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, categoryKey: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      >
                        <option value="residential">Residential</option>
                        <option value="commercial">Commercial</option>
                        <option value="repairs">Custom Repairs</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Work Type / Photo Preset
                      </label>
                      <select
                        value={newProjectForm.artType}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, artType: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      >
                        <option value="gate">MS/SS Main Gate</option>
                        <option value="railing">Balcony Railing</option>
                        <option value="staircase">Steel Staircase</option>
                        <option value="grill">Window Grill</option>
                        <option value="truss">Steel Truss / Shed</option>
                        <option value="repair">Heavy Repair</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Material &amp; Gauge *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Jindal SS 304 (16G)"
                        value={newProjectForm.material}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, material: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Brand &amp; Consumables
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., Tata Structura • ESAB"
                        value={newProjectForm.brandSpec}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, brandSpec: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Dimensions
                      </label>
                      <input
                        type="text"
                        placeholder="e.g., 18 ft × 7 ft"
                        value={newProjectForm.dimensions}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, dimensions: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                        Photo URL (Optional)
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={newProjectForm.imageUrl}
                        onChange={(e) =>
                          setNewProjectForm({ ...newProjectForm, imageUrl: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-600 mb-1.5">
                      Work Summary
                    </label>
                    <textarea
                      rows="3"
                      placeholder="Brief notes about weld process, finish, or installation..."
                      value={newProjectForm.summary}
                      onChange={(e) =>
                        setNewProjectForm({ ...newProjectForm, summary: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-base sm:text-sm focus:border-amber-600 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isPublishingProject}
                    className="w-full py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-black text-sm shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    {isPublishingProject && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>Publish to Customer Gallery</span>
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-600">
                    Active Customer Gallery Items ({allProjects.length})
                  </h3>
                  {allProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="bg-[#FDFCF9] border border-stone-300 rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-stone-900 truncate">{proj.title}</div>
                        <div className="text-xs text-amber-700 font-mono mt-0.5">
                          {proj.material} • {proj.dimensions}
                        </div>
                      </div>
                      {customProjects.some((c) => String(c.id) === String(proj.id)) ? (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustomProject(proj.id)}
                          className="p-2.5 rounded-lg bg-stone-200/70 hover:bg-red-500/15 text-stone-600 hover:text-red-700 transition-colors cursor-pointer shrink-0"
                          title="Delete Custom Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      ) : (
                        <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-stone-200 text-stone-600 border border-stone-300 shrink-0">
                          Default
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {adminTab === 'appBuild' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 bg-[#FDFCF9] border border-stone-300 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/15 border border-emerald-600/30 flex items-center justify-center text-emerald-700 shrink-0">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-stone-900">
                        Convert React App to Android (.AAB) via Capacitor
                      </h3>
                      <p className="text-xs text-stone-600">
                        Run these commands in your local Vite + React project terminal
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 font-mono text-xs text-stone-200 space-y-3 overflow-x-auto">
                    <div>
                      <span className="text-stone-400">
                        # 1. Install Capacitor CLI &amp; Android runtime
                      </span>
                      <div className="text-amber-400 mt-1">
                        npm install @capacitor/core @capacitor/cli @capacitor/android
                      </div>
                    </div>
                    <div>
                      <span className="text-stone-400">
                        # 2. Initialize Capacitor with your Package ID
                      </span>
                      <div className="text-amber-400 mt-1">
                        npx cap init &quot;Yaseen Engineering &amp; Welding&quot;
                        &quot;com.yaseenengineering.welding&quot; --web-dir=dist
                      </div>
                    </div>
                    <div>
                      <span className="text-stone-400">
                        # 3. Build React production bundle &amp; add Android
                      </span>
                      <div className="text-amber-400 mt-1">
                        npm run build &amp;&amp; npx cap add android &amp;&amp; npx cap sync
                      </div>
                    </div>
                    <div>
                      <span className="text-stone-400">
                        # 4. Open Android Studio to generate Signed .AAB
                      </span>
                      <div className="text-emerald-400 mt-1">npx cap open android</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#FDFCF9] border border-stone-300 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
                  <h3 className="text-base font-black text-stone-900 flex items-center gap-2">
                    <PackageCheck className="w-5 h-5 text-amber-600 shrink-0" />
                    <span>Google Play Console Checklist</span>
                  </h3>
                  <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-stone-900">Developer Account:</strong> Register at{' '}
                        <span className="font-mono text-amber-700">play.google.com/console</span>.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-stone-900">Signed Bundle (.AAB):</strong> In Android
                        Studio, click{' '}
                        <span className="text-stone-900 font-semibold">
                          Build → Generate Signed Bundle / APK → Android App Bundle
                        </span>
                        .
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-stone-900">Store Assets:</strong> Prepare a 512×512
                        PNG app icon, 1024×500 feature graphic, and 2–4 mobile screenshots.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </main>
        )}
      </div>
    );
  }

  // ============================================================================
  // SEPARATE TEMPLATE 2: CUSTOMER STOREFRONT (Ceramic White & Ash-Mix Theme)
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-stone-900 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden pb-24 sm:pb-0">
      {/* Top Industrial Ash-Mix Utility Strip */}
      <div className="bg-[#E5E2DA] border-b border-stone-300/90 text-xs text-stone-700 pt-[env(safe-area-inset-top)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-amber-800 font-bold truncate">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse shrink-0" />
              <span className="truncate">{t.topStatus}</span>
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 text-stone-600 truncate">
              <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span className="truncate">{t.serviceArea}</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <a
              href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
              onClick={(e) => triggerSmartCall(e)}
              className="inline-flex items-center gap-1 text-stone-900 hover:text-amber-700 transition-colors font-bold"
              title="Tap to open phone dialer"
            >
              <Phone className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span className="font-mono font-bold text-[11px] sm:text-xs">
                {WORKSHOP_CONFIG.phoneDisplay}
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyPhone}
              className="hidden sm:inline-flex items-center gap-1 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
              title="Copy workshop phone number"
            >
              {copiedPhone ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
            <span className="hidden md:inline text-stone-400">|</span>
            <a
              href={buildEmailUrl(`Inquiry - ${t.shopName}`, t.hero.whatsappGreeting)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-stone-700 hover:text-amber-700 font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-700" />
              <span>{WORKSHOP_CONFIG.email}</span>
            </a>
            <span className="text-stone-400">|</span>
            <button
              type="button"
              onClick={() => setViewMode('admin')}
              className="inline-flex items-center gap-1 text-stone-600 hover:text-amber-800 font-bold transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Bar (Responsive & Zero-Overflow on Mobile) */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/95 backdrop-blur-xl border-b border-stone-300/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5 sm:py-3 gap-2">
            {/* Brand Mark */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-stone-800 p-0.5 shadow-md shrink-0">
                <div className="w-full h-full bg-[#FAF9F5] rounded-[10px] flex items-center justify-center group-hover:bg-stone-100 transition-colors">
                  <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6">
                    <path d="M6 26 L15 17 L18 20 L9 29 Z" fill="#57534e" />
                    <path d="M15 17 L21 11 L23 13 L17 19 Z" fill="#d97706" />
                    <circle cx="24" cy="10" r="2.5" fill="#f59e0b" />
                  </svg>
                </div>
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-lg font-black tracking-wide text-stone-900 leading-none truncate">
                  YASEEN <span className="text-amber-600">ENGINEERING</span>
                </div>
                <div className="text-[9px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-stone-600 font-bold mt-1 truncate">
                  {t.shopSubtitle}
                </div>
              </div>
            </a>

            {/* Desktop Section Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-stone-700">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="hover:text-amber-700 transition-colors cursor-pointer"
              >
                {t.nav.services}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gallery')}
                className="hover:text-amber-700 transition-colors cursor-pointer"
              >
                {t.nav.gallery}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('capabilities')}
                className="hover:text-amber-700 transition-colors cursor-pointer"
              >
                {t.nav.capabilities}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('quote')}
                className="hover:text-amber-700 transition-colors cursor-pointer"
              >
                {t.nav.contact}
              </button>
            </nav>

            {/* Right Controls: Language Switcher (sm+), Desktop CTAs, and Mobile Drawer Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Desktop / Tablet Full 4-Language Pill Switcher */}
              <div
                className="hidden sm:inline-flex items-center bg-[#ECE9E1] border border-stone-300 rounded-xl p-0.5 shadow-inner"
                role="group"
                aria-label="Language Switcher"
              >
                <Globe className="w-3.5 h-3.5 text-amber-700 ml-2 mr-1 hidden md:inline shrink-0" />
                {LANGUAGE_OPTIONS.map((option) => {
                  const isActive = lang === option.code;
                  return (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => handleLanguageChange(option.code)}
                      title={`Switch to ${option.fullName}`}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer shrink-0 ${
                        isActive
                          ? 'bg-stone-900 text-white shadow-sm'
                          : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/80'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              {/* Ultra-compact Mobile Language Selector (<640px) so header never overflows */}
              <div className="sm:hidden relative flex items-center">
                <Globe className="w-3.5 h-3.5 text-amber-700 absolute left-2 pointer-events-none" />
                <select
                  aria-label="Select Language"
                  value={lang}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="appearance-none pl-6 pr-2 py-2 rounded-xl bg-[#ECE9E1] border border-stone-300 text-stone-900 text-xs font-black focus:border-amber-600 focus:outline-none"
                >
                  {LANGUAGE_OPTIONS.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hidden md:flex items-center gap-2">
                <a
                  href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                  onClick={(e) => triggerSmartCall(e)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-900 text-xs sm:text-sm font-extrabold shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>{t.nav.callNow}</span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('quote')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-xs sm:text-sm shadow-md shadow-amber-600/20 transition-all cursor-pointer"
                >
                  <span>{t.nav.requestQuote}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl bg-[#ECE9E1] border border-stone-300 text-stone-800 hover:text-amber-700 cursor-pointer shrink-0"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF9F5] border-b border-stone-300 px-4 pt-3 pb-6 space-y-3 shadow-xl max-h-[calc(100vh-110px)] overflow-y-auto">
            {/* Full 4-Language Pill Bar inside Mobile Menu */}
            <div className="bg-[#ECE9E1] border border-stone-300 rounded-2xl p-1.5 grid grid-cols-4 gap-1">
              {LANGUAGE_OPTIONS.map((option) => {
                const isActive = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => handleLanguageChange(option.code)}
                    className={`py-2 px-1 rounded-xl text-xs font-black text-center transition-all cursor-pointer ${
                      isActive
                        ? 'bg-stone-900 text-white shadow-sm'
                        : 'text-stone-700 hover:bg-stone-200/80'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-1">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="block w-full text-left px-3.5 py-3 rounded-xl text-base font-bold text-stone-800 hover:bg-stone-200/70"
              >
                {t.nav.services}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gallery')}
                className="block w-full text-left px-3.5 py-3 rounded-xl text-base font-bold text-stone-800 hover:bg-stone-200/70"
              >
                {t.nav.gallery}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('capabilities')}
                className="block w-full text-left px-3.5 py-3 rounded-xl text-base font-bold text-stone-800 hover:bg-stone-200/70"
              >
                {t.nav.capabilities}
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('quote')}
                className="block w-full text-left px-3.5 py-3 rounded-xl text-base font-bold text-stone-800 hover:bg-stone-200/70"
              >
                {t.nav.contact}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-stone-300">
              <a
                href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  triggerSmartCall(e);
                }}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-stone-900 text-white font-bold text-xs"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                {t.nav.callNow}
              </a>
              <a
                href={buildEmailUrl(`Inquiry - ${t.shopName}`, t.hero.whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-white border border-stone-300 text-stone-900 font-bold text-xs"
              >
                <Mail className="w-4 h-4 text-amber-600" />
                Email
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setViewMode('admin');
                }}
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#ECE9E1] border border-stone-300 text-stone-800 font-bold text-xs"
              >
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                Admin
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-stone-300/90 bg-gradient-to-b from-[#FAF9F5] via-[#F4F2EC] to-[#EAE7DF]"
      >
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #d6d3cb 1px, transparent 1px), linear-gradient(to bottom, #d6d3cb 1px, transparent 1px)',
            backgroundSize: '36px 36px'
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-stone-300 text-amber-800 text-xs sm:text-sm font-bold shadow-sm max-w-full">
                <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="leading-snug">{t.hero.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 leading-[1.14]">
                {t.hero.titleStart}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700">
                  {t.hero.titleHighlight}
                </span>{' '}
                {t.hero.titleEnd}
              </h1>

              <p className="text-base sm:text-lg text-stone-700 max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* Responsive Mobile-First Hero Action Grid */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <a
                  href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                  onClick={(e) => triggerSmartCall(e)}
                  className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-4 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-black text-sm sm:text-base shadow-lg shadow-stone-900/15 transition-all"
                >
                  <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>
                    {t.nav.callNow}: {WORKSHOP_CONFIG.phoneDisplay}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection('quote')}
                  className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-4 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-black text-sm sm:text-base shadow-lg shadow-amber-600/20 transition-all cursor-pointer"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>

                <div className="grid grid-cols-2 sm:flex gap-3">
                  <a
                    href={buildWhatsAppUrl(t.hero.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl bg-emerald-600/12 hover:bg-emerald-600/20 border border-emerald-600/30 text-emerald-900 font-bold text-sm sm:text-base transition-all"
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={buildEmailUrl(`Estimate Request - ${t.shopName}`, t.hero.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-bold text-sm sm:text-base shadow-sm transition-all"
                  >
                    <Mail className="w-5 h-5 text-amber-700 shrink-0" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-6 border-t border-stone-300/90">
                {t.hero.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FDFCF9]/90 border border-stone-300/90 rounded-xl p-3 sm:p-3.5 shadow-sm hover:border-amber-500/60 transition-colors"
                  >
                    <div
                      className={`font-black text-xs sm:text-base ${
                        idx === 0 || idx === 3 ? 'text-amber-700' : 'text-stone-900'
                      }`}
                    >
                      {stat.title}
                    </div>
                    <div className="text-[11px] sm:text-xs text-stone-600 mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-stone-300 shadow-xl bg-[#FDFCF9]">
                <div className="relative h-56 sm:h-72 overflow-hidden">
                  <ProjectPhoto
                    imageUrl={PROJECT_MEDIA.gate}
                    title={t.shopName}
                    fallbackType="MS & SS Custom Fabrication"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent" />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-xl bg-white/95 backdrop-blur-md border border-stone-300 text-amber-800 text-xs font-bold shadow-sm">
                      {t.hero.checklistTitle}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-stone-900/90 backdrop-blur-md text-white font-mono text-xs font-bold border border-stone-700 shrink-0">
                      {t.hero.shopTag}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <div className="text-xs font-mono text-amber-300 font-bold">
                      {t.hero.diagramTop}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-white mt-0.5">
                      Tata Structura MS • Jindal SS 304 • ESAB Weld
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <ul className="space-y-3 text-sm text-stone-700">
                    {t.hero.bullets.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-stone-900">{item.bold}</strong> {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                    <a
                      href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                      onClick={(e) => triggerSmartCall(e)}
                      className="flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-3 sm:px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors"
                    >
                      <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="truncate">{t.hero.callWorkshop}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToSection('quote')}
                      className="flex items-center justify-center gap-1.5 sm:gap-2 py-3 px-3 sm:px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                    >
                      <span className="truncate">{t.hero.getQuote}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Brands Strip */}
      <section className="bg-[#EAE7DF] border-b border-stone-300/90 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 mb-3">
            <Award className="w-4 h-4 shrink-0" />
            <span>Authorized Grade Materials &amp; Certified Welding Consumables We Use</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {WORKSHOP_CONFIG.trustedBrands.map((brand) => (
              <div
                key={brand.name}
                className="bg-[#FDFCF9] border border-stone-300/90 rounded-xl px-3 py-2.5 shadow-sm"
              >
                <div className="text-xs font-black text-stone-900 tracking-wide">{brand.name}</div>
                <div className="text-[11px] text-stone-600 mt-0.5">{brand.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Welding & Fabrication Services Section */}
      <section id="services" className="py-14 sm:py-24 bg-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <span className="text-amber-700 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
                {t.servicesSection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-stone-900 mt-2">
                {t.servicesSection.heading}
              </h2>
            </div>
            <p className="text-stone-600 text-sm sm:text-base max-w-md">
              {t.servicesSection.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {t.servicesSection.items.map((service, index) => (
              <div
                key={service.id}
                className="group bg-[#FDFCF9] hover:bg-white border border-stone-300/90 hover:border-amber-500 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-lg bg-[#ECE9E1] border border-stone-300 text-amber-800 text-xs font-bold">
                      {service.badge}
                    </span>
                    <span className="font-mono text-xs text-stone-400 font-bold">0{index + 1}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-stone-900 group-hover:text-amber-700 transition-colors mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-stone-200 mb-6">
                    {service.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-2 text-xs text-stone-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectServiceForQuote(service.id)}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#ECE9E1] group-hover:bg-stone-900 text-stone-900 group-hover:text-white font-extrabold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>{t.servicesSection.quoteBtn}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Filterable Project Gallery */}
      <section id="gallery" className="py-14 sm:py-24 bg-[#ECE9E1] border-y border-stone-300/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-5">
            <div>
              <span className="text-amber-800 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
                {t.gallerySection.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-stone-900 mt-2">
                {t.gallerySection.heading}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto bg-[#FDFCF9] p-1.5 rounded-2xl border border-stone-300 shadow-sm max-w-full">
              {Object.entries(t.gallerySection.filters).map(([filterKey, filterLabel]) => (
                <button
                  key={filterKey}
                  type="button"
                  onClick={() => setActiveFilter(filterKey)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    activeFilter === filterKey
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/70'
                  }`}
                >
                  {filterLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-[#FDFCF9] border border-stone-300/90 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-amber-500 transition-all shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="relative h-52 sm:h-56 border-b border-stone-300 overflow-hidden bg-stone-200">
                    <ProjectPhoto
                      imageUrl={project.imageUrl || PROJECT_MEDIA[project.artType]}
                      title={project.title}
                      fallbackType={project.artType}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-stone-950/20 pointer-events-none" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm border border-stone-300 text-amber-800 text-xs font-bold shadow-sm">
                      {t.gallerySection.filters[project.categoryKey]}
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-stone-900/90 backdrop-blur-sm text-white font-mono text-[11px] border border-stone-700">
                      {project.dimensions}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold text-stone-900 mb-2">{project.title}</h3>
                    <div className="space-y-1.5 mb-3">
                      <p className="text-xs font-mono font-semibold text-amber-800">
                        {project.material}
                      </p>
                      {project.brandSpec && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ECE9E1] border border-stone-300 text-[11px] font-bold text-emerald-800">
                          <Award className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                          <span>{project.brandSpec}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-stone-600 leading-relaxed">{project.summary}</p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectServiceForQuote(
                        project.serviceId,
                        `${t.gallerySection.similarNotePrefix} "${project.title}" (${project.dimensions}).`
                      )
                    }
                    className="w-full py-3 px-4 rounded-xl border border-stone-300 hover:border-stone-900 bg-[#F6F5F0] hover:bg-stone-900 text-stone-900 hover:text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{t.gallerySection.similarBtn}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Welding Capabilities Section */}
      <section id="capabilities" className="py-14 sm:py-20 bg-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#FDFCF9] via-[#F7F5EF] to-[#EAE7DF] border border-stone-300 rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-amber-700 font-mono text-xs font-bold uppercase tracking-widest">
                    {t.capabilitiesSection.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1.5">
                    {t.capabilitiesSection.heading}
                  </h2>
                  <p className="text-sm text-stone-600 mt-2">{t.capabilitiesSection.subheading}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.capabilitiesSection.metals.map((metal) => (
                    <div
                      key={metal.name}
                      className="bg-white border border-stone-300/90 rounded-2xl p-4 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-extrabold text-stone-900 text-base">{metal.name}</h3>
                        <Layers className="w-4 h-4 text-amber-600 shrink-0" />
                      </div>
                      <div className="text-xs font-mono font-bold text-amber-700 mb-2">
                        {metal.grades}
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed">{metal.use}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-white border border-stone-300 rounded-2xl p-5 sm:p-6 space-y-5 shadow-sm">
                <div className="flex items-center gap-2.5 border-b border-stone-200 pb-4">
                  <Flame className="w-5 h-5 text-amber-600 shrink-0" />
                  <h3 className="text-lg font-extrabold text-stone-900">
                    {t.capabilitiesSection.processesTitle}
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {t.capabilitiesSection.processes.map((proc) => (
                    <div
                      key={proc.code}
                      className="flex items-start gap-3 p-3 rounded-xl bg-[#F6F5F0] border border-stone-300/80"
                    >
                      <span className="px-2 py-1 rounded-lg bg-amber-600/15 border border-amber-600/30 text-amber-800 font-mono text-xs font-bold shrink-0">
                        {proc.code}
                      </span>
                      <p className="text-xs sm:text-sm text-stone-700">{proc.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex items-center gap-3 text-xs text-stone-600">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>{t.capabilitiesSection.qualityNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Request Form & Workshop Location Section */}
      <section
        id="quote"
        ref={quoteSectionRef}
        className="py-14 sm:py-24 bg-[#EAE7DF] border-t border-stone-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="text-amber-800 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
              {t.quoteSection.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-stone-900 mt-2">
              {t.quoteSection.heading}
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-3">{t.quoteSection.subheading}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-7 bg-[#FDFCF9] border border-stone-300 rounded-3xl p-5 sm:p-8 shadow-md">
              {submittedQuote ? (
                <div className="space-y-6 py-2 sm:py-4">
                  <div className="flex items-start sm:items-center gap-3 text-emerald-700">
                    <div className="w-12 h-12 rounded-full bg-emerald-600/15 border border-emerald-600/30 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-stone-900">
                        {t.quoteSection.summary.readyTitle} ({submittedQuote.referenceId})
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                        {t.quoteSection.summary.readySub}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#F6F5F0] border border-stone-300 rounded-2xl p-4 sm:p-5 space-y-2.5 text-sm">
                    <div className="flex justify-between gap-4 border-b border-stone-300/80 pb-2">
                      <span className="text-stone-600">{t.quoteSection.summary.customer}</span>
                      <span className="font-bold text-stone-900 text-right">
                        {submittedQuote.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-stone-300/80 pb-2">
                      <span className="text-stone-600">{t.quoteSection.summary.phone}</span>
                      <span className="font-mono font-bold text-stone-900 text-right">
                        {submittedQuote.phone}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-stone-300/80 pb-2">
                      <span className="text-stone-600">{t.quoteSection.summary.service}</span>
                      <span className="font-bold text-amber-800 text-right">
                        {submittedQuote.serviceTitle}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 pb-1">
                      <span className="text-stone-600">{t.quoteSection.summary.metalTimeline}</span>
                      <span className="text-stone-800 text-right">
                        {submittedQuote.material} • {submittedQuote.urgency}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={buildWhatsAppUrl(formattedQuoteWhatsAppMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{t.quoteSection.summary.sendWhatsappBtn}</span>
                    </a>
                    <a
                      href={buildEmailUrl(
                        `Welding Quote Request (${submittedQuote.referenceId}) - ${submittedQuote.serviceTitle}`,
                        formattedQuoteEmailBody
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3.5 px-4 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                    >
                      <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{t.quoteSection.summary.sendEmailBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedQuote(null)}
                      className="py-3.5 px-4 rounded-2xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-bold text-sm transition-colors cursor-pointer"
                    >
                      {t.quoteSection.summary.editBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-4 sm:space-y-5">
                  {formError && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 text-sm font-semibold">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.nameLabel}
                      </label>
                      <input
                        type="text"
                        placeholder={t.quoteSection.form.namePlaceholder}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        placeholder={t.quoteSection.form.phonePlaceholder}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.emailLabel}
                      </label>
                      <input
                        type="email"
                        placeholder={t.quoteSection.form.emailPlaceholder}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.serviceLabel}
                      </label>
                      <select
                        value={formData.serviceId}
                        onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      >
                        {t.servicesSection.items.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.metalLabel}
                      </label>
                      <select
                        value={formData.material}
                        onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      >
                        {t.quoteSection.form.metals.map((metalOption) => (
                          <option key={metalOption} value={metalOption}>
                            {metalOption}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                        {t.quoteSection.form.urgencyLabel}
                      </label>
                      <select
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                        className="w-full px-3.5 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                      >
                        {t.quoteSection.form.urgencies.map((urgencyOption) => (
                          <option key={urgencyOption} value={urgencyOption}>
                            {urgencyOption}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-2">
                      {t.quoteSection.form.detailsLabel}
                    </label>
                    <textarea
                      rows="4"
                      placeholder={t.quoteSection.form.detailsPlaceholder}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-stone-900 text-base sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingQuote}
                    className="w-full py-4 px-5 rounded-2xl bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-amber-600/20 transition-all cursor-pointer"
                  >
                    {isSubmittingQuote ? (
                      <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                    ) : (
                      <Send className="w-5 h-5 shrink-0" />
                    )}
                    <span>{t.quoteSection.form.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FDFCF9] border border-stone-300 rounded-3xl p-5 sm:p-7 space-y-6 shadow-md">
                <div>
                  <h3 className="text-xl font-black text-stone-900">
                    {t.quoteSection.contactCard.heading}
                  </h3>
                  <p className="text-sm text-stone-600 mt-1">{t.quoteSection.contactCard.sub}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <a
                    href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                    onClick={(e) => triggerSmartCall(e)}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F6F5F0] hover:bg-stone-200/80 border border-stone-300 transition-colors group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-stone-500 font-bold uppercase">
                          {t.quoteSection.contactCard.lineLabel}
                        </div>
                        <div className="text-sm sm:text-base font-black text-stone-900 group-hover:text-amber-700 transition-colors truncate">
                          {WORKSHOP_CONFIG.phoneDisplay}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-stone-900 text-white text-xs font-extrabold shrink-0">
                      {t.nav.callNow}
                    </span>
                  </a>

                  <a
                    href={buildEmailUrl(`Quote / Inquiry - ${t.shopName}`, t.hero.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F6F5F0] hover:bg-stone-200/80 border border-stone-300 transition-colors group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-stone-500 font-bold uppercase">
                          {t.quoteSection.contactCard.emailLabel}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-stone-900 group-hover:text-amber-700 truncate transition-colors">
                          {WORKSHOP_CONFIG.email}
                        </div>
                      </div>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-white border border-stone-300 text-stone-900 text-xs font-extrabold shrink-0">
                      Email
                    </span>
                  </a>

                  <div className="flex items-start gap-3.5 pt-1">
                    <div className="w-10 h-10 rounded-xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-stone-500 font-bold uppercase">
                        {t.quoteSection.contactCard.addressLabel}
                      </div>
                      <div className="text-stone-800 font-semibold mt-0.5">{t.address}</div>
                      <div className="text-xs text-stone-600 mt-1">
                        {t.quoteSection.contactCard.radiusPrefix} {t.serviceArea}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-stone-500 font-bold uppercase">
                        {t.quoteSection.contactCard.hoursLabel}
                      </div>
                      {t.hours.map((h) => (
                        <div key={h.days} className="text-stone-700 mt-0.5">
                          <span className="font-bold text-stone-900">{h.days}:</span> {h.time}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#ECE9E1] border border-stone-300 p-4 relative overflow-hidden">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-mono text-amber-800 font-bold">
                        {t.quoteSection.contactCard.mapPinLabel}
                      </div>
                      <div className="text-sm font-extrabold text-stone-900 mt-0.5 truncate">
                        {t.shopName}
                      </div>
                      <div className="text-xs text-stone-600">
                        {t.quoteSection.contactCard.mapAccess}
                      </div>
                    </div>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        WORKSHOP_CONFIG.mapQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-extrabold text-xs inline-flex items-center gap-1.5 transition-colors shrink-0"
                    >
                      <span>{t.quoteSection.contactCard.directionsBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 border-t border-stone-800 py-12 text-sm text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-stone-800">
            <div className="space-y-3">
              <div className="text-lg font-black tracking-wider text-white">
                {t.footer.brandTitle}
              </div>
              <p className="text-xs leading-relaxed text-stone-400">{t.footer.about}</p>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-3">
                {t.footer.quickLinksTitle}
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {t.nav.services}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('gallery')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {t.nav.gallery}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('capabilities')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {t.nav.capabilities}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('quote')}
                    className="hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {t.nav.requestQuote}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-3">
                {t.footer.specialtiesTitle}
              </h4>
              <ul className="space-y-2 text-xs">
                {t.footer.specialties.map((specItem) => (
                  <li key={specItem}>{specItem}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold uppercase text-xs tracking-wider mb-3">
                {t.footer.contactTitle}
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
                    onClick={(e) => triggerSmartCall(e)}
                    className="font-mono text-white hover:text-amber-400 font-bold inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{WORKSHOP_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={buildEmailUrl(`Inquiry - ${t.shopName}`, t.hero.whatsappGreeting)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-stone-200 hover:text-amber-400 inline-flex items-center gap-1.5 break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{WORKSHOP_CONFIG.email}</span>
                  </a>
                </li>
                <li>{t.address}</li>
                <li className="text-amber-400 font-semibold">{t.serviceArea}</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} {t.shopName}. {t.footer.rights}
            </div>
            <div>{t.footer.tagline}</div>
          </div>
        </div>
      </footer>

      {/* Mobile Native App Bottom Tab Bar */}
      <nav
        aria-label="Mobile App Navigation"
        className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-[#FAF9F5]/95 backdrop-blur-xl border-t border-stone-300 pb-[env(safe-area-inset-bottom)] shadow-lg"
      >
        <div className="grid grid-cols-5 items-center py-1.5 px-1">
          <a
            href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
            onClick={(e) => triggerSmartCall(e)}
            className="flex flex-col items-center justify-center py-1.5 text-stone-800 hover:text-amber-700"
          >
            <Phone className="w-5 h-5 text-amber-600" />
            <span className="text-[10px] font-extrabold mt-0.5">{t.nav.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToSection('services')}
            className="flex flex-col items-center justify-center py-1.5 text-stone-600 hover:text-amber-700 cursor-pointer"
          >
            <Wrench className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-0.5">{t.nav.services}</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('quote')}
            className="flex flex-col items-center justify-center -mt-4 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-600/30 border-2 border-[#FAF9F5]">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black text-amber-700 mt-0.5">Quote</span>
          </button>

          <button
            type="button"
            onClick={() => setAssistantOpen((prev) => !prev)}
            className="flex flex-col items-center justify-center py-1.5 text-stone-800 hover:text-amber-700 cursor-pointer"
          >
            <Bot className="w-5 h-5 text-amber-600" />
            <span className="text-[10px] font-extrabold mt-0.5">Assistant</span>
          </button>

          <a
            href={buildWhatsAppUrl(t.hero.whatsappGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 text-emerald-700 hover:text-emerald-600"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-[10px] font-bold mt-0.5">WhatsApp</span>
          </a>
        </div>
      </nav>

      {/* Interactive Workshop Help Assistant Drawer */}
      {assistantOpen && (
        <div className="fixed bottom-20 sm:bottom-20 right-3 left-3 sm:left-auto sm:right-5 sm:w-[400px] z-50 bg-[#FDFCF9] border border-stone-300 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          <div className="bg-stone-900 text-white px-4 py-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-black flex items-center gap-1.5">
                  <span className="truncate">Welding Help Assistant</span>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                </div>
                <div className="text-[11px] text-stone-300 truncate">
                  Yaseen Engineering • Services &amp; Material Guide
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAssistantOpen(false)}
              aria-label="Close Assistant"
              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-[#F6F5F0] text-sm">
            {assistantMessages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-stone-900 text-white font-medium rounded-br-sm'
                      : 'bg-white border border-stone-300 text-stone-800 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {assistantLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-300 rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-xs text-stone-600 inline-flex items-center gap-2 shadow-sm">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-600" />
                  <span>Checking workshop specs...</span>
                </div>
              </div>
            )}
            <div ref={assistantEndRef} />
          </div>

          <div className="px-3 py-2 bg-[#ECE9E1] border-t border-stone-300 space-y-2">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {[
                'MS vs SS 304 Gate?',
                'Balcony Railing Options',
                'Mobile On-Site Welding',
                'Workshop Hours & Location'
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAskAssistant(chip)}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-amber-600 hover:text-white border border-stone-300 text-[11px] font-bold text-stone-800 whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAssistant();
            }}
            className="p-2.5 bg-[#FDFCF9] border-t border-stone-300 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about gates, grills, trusses, repairs..."
              value={assistantInput}
              onChange={(e) => setAssistantInput(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-white border border-stone-300 focus:border-amber-600 focus:outline-none text-base sm:text-sm text-stone-900"
            />
            <button
              type="submit"
              disabled={assistantLoading || !assistantInput.trim()}
              aria-label="Send question"
              className="p-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Desktop Floating Quick-Action Dock */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-50 items-center gap-2.5">
        <button
          type="button"
          onClick={() => setAssistantOpen((prev) => !prev)}
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-amber-600 hover:bg-amber-500 text-white font-black text-sm shadow-xl transition-transform hover:scale-105 cursor-pointer"
        >
          <Bot className="w-4 h-4 shrink-0" />
          <span>Ask Assistant</span>
        </button>
        <a
          href={`tel:${WORKSHOP_CONFIG.phoneRaw}`}
          onClick={(e) => triggerSmartCall(e)}
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white font-black text-sm shadow-xl transition-transform hover:scale-105"
        >
          <Phone className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{t.nav.callNow}</span>
        </a>
        <a
          href={buildEmailUrl(`Inquiry - ${t.shopName}`, t.hero.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-[#FDFCF9] hover:bg-stone-100 border border-stone-300 text-stone-900 font-black text-sm shadow-xl transition-transform hover:scale-105"
        >
          <Mail className="w-4 h-4 text-amber-600 shrink-0" />
          <span>Email</span>
        </a>
        <a
          href={buildWhatsAppUrl(t.hero.whatsappGreeting)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-xl transition-transform hover:scale-105"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>{t.footer.floatingWhatsapp}</span>
        </a>
      </div>

      {/* Smart Call & Contacts Action Modal */}
      {contactActionModal && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setContactActionModal(null)}
        >
          <div
            className="bg-[#FDFCF9] border border-stone-300 rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-600/15 border border-amber-600/30 flex items-center justify-center text-amber-700 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-stone-900">
                    Call &amp; Contact Readiness
                  </h3>
                  <p className="text-xs text-stone-600">{t.shopName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setContactActionModal(null)}
                className="p-2 rounded-xl bg-stone-200/80 hover:bg-stone-300 text-stone-700 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#F6F5F0] border border-stone-300 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase text-stone-500">
                    Workshop Phone Number
                  </div>
                  <div className="text-lg sm:text-xl font-mono font-black text-stone-900 mt-0.5">
                    {WORKSHOP_CONFIG.phoneDisplay}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyTextSafely(WORKSHOP_CONFIG.phoneDisplay, 'phone')}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-xs font-extrabold text-stone-800 inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${t.shopName}, please call me back at your earliest convenience regarding a welding/fabrication inquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Request Instant Call Back</span>
                </a>
                <button
                  type="button"
                  onClick={handleDownloadVCard}
                  className="py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span>Save to Contacts (.vcf)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}