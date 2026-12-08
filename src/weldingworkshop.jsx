import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Wrench,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Calculator,
  Sparkles,
  Lock,
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Send,
  MessageSquare,
  CheckCircle2,
  Video,
  Image as ImageIcon,
  Globe,
  X,
  LogOut,
  ExternalLink,
} from "lucide-react";

const BUSINESS = {
  name: "Yaseen Engineering and Welding Works",
  shortName: "Yaseen Welding Works",
  tagline: "MS & SS Steel Fabrication • Makthal",
  address: "Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet, Telangana",
  phoneDisplay: "+91 7386233902",
  phoneHref: "tel:+917386233902",
  whatsappHref: "https://wa.me/917386233902",
  email: "yaseenweldingwork@gmail.com",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=Opposite+Madrasa+Faiz+Ul+Uloom+Raichur+Road+Makthal+Narayanpet+Telangana",
};

const OWNER_SESSION_KEY = "yaseen_owner_token_v1";

const TRANSLATIONS = {
  en: {
    badge: "Makthal • Narayanpet • Mahabubnagar",
    heroTitle: "Precision Steel Gates, Railings, Grills & Sheds Built to Last.",
    heroSubtitle:
      "Trusted welding and fabrication workshop on Raichur Road, Makthal using Tata Structura MS and Jindal SS 304 for homes, shops, and industrial structures.",
    callNow: "Call +91 7386233902",
    getQuote: "Quick Estimate & Quote",
    checklistTitle: "Workshop Quality Checklist",
    checklistItems: [
      "Tata Structura MS & Jindal SS 304 genuine materials",
      "Strong full-seam welds & anti-rust primer finish",
      "Site measurement in Makthal, Narayanpet & Mahabubnagar",
      "Transparent estimates & on-time delivery",
    ],
    calcTitle: "Quick Estimate Calculator",
    calcSubtitle: "Compare Tata Structura MS vs. Jindal SS 304 and send an instant WhatsApp estimate.",
    galleryTitle: "Completed Fabrication Works",
    videosTitle: "Workshop & Fabrication Videos",
    ratesTitle: "Standard Rate Guide",
    locationsTitle: "Service Areas & Zones",
    quoteFormTitle: "Request a Custom Quote or Site Visit",
    assistantTitle: "Workshop Helper (AI)",
  },
  te: {
    badge: "మక్తల్ • నారాయణపేట • మహబూబ్‌నగర్",
    heroTitle: "మన్నికైన ఐరన్ గేట్లు, రెయిలింగ్‌లు, గ్రిల్స్ & షెడ్ల వెల్డింగ్ వర్క్స్.",
    heroSubtitle:
      "మక్తల్ రాయచూర్ రోడ్‌లో టాటా స్ట్రక్చరా MS మరియు జిందాల్ SS 304 స్టీల్‌తో ఇళ్లు, దుకాణాలు మరియు షెడ్ల ఫ్యాబ్రికేషన్.",
    callNow: "కాల్ +91 7386233902",
    getQuote: "త్వరిత అంచనా & కోట్",
    checklistTitle: "వర్క్‌షాప్ నాణ్యత హామీ",
    checklistItems: [
      "టాటా స్ట్రక్చరా MS & జిందాల్ SS 304 నాణ్యమైన స్టీల్",
      "పటిష్టమైన వెల్డింగ్ & తుప్పు నిరోధక ప్రైమర్",
      "మక్తల్, నారాయణపేట & మహబూబ్‌నగర్ సైట్ విజిట్",
      "స్పష్టమైన ధరల అంచనా & సకాలంలో డెలివరీ",
    ],
    calcTitle: "త్వరిత ధరల అంచనా కాలిక్యులేటర్",
    calcSubtitle: "టాటా స్ట్రక్చరా MS మరియు జిందాల్ SS 304 ధరలను పోల్చి వాట్సాప్‌లో పంపండి.",
    galleryTitle: "పూర్తయిన వర్క్‌షాప్ ప్రాజెక్టులు",
    videosTitle: "వర్క్‌షాప్ & ఫ్యాబ్రికేషన్ వీడియోలు",
    ratesTitle: "ప్రారంభ ధరల వివరాలు",
    locationsTitle: "సేవలు అందించే ప్రాంతాలు",
    quoteFormTitle: "కొటేషన్ లేదా సైట్ విజిట్ కోసం అభ్యర్థించండి",
    assistantTitle: "వర్క్‌షాప్ సహాయకుడు",
  },
  hi: {
    badge: "मकतल • नारायणपेट • महबूबनगर",
    heroTitle: "मजबूत लोहे के गेट, रेलिंग, ग्रिल और शेड फैब्रिकेशन वर्क।",
    heroSubtitle:
      "रायचूर रोड, मकतल में टाटा स्ट्रक्चुरा MS और जिंदल SS 304 के साथ घर, दुकान और कमर्शियल शेड का भरोसेमंद वेल्डिंग कार्य।",
    callNow: "कॉल +91 7386233902",
    getQuote: "त्वरित अनुमान और कोट",
    checklistTitle: "वर्कशॉप क्वालिटी चेकलिस्ट",
    checklistItems: [
      "टाटा स्ट्रक्चुरा MS व जिंदल SS 304 की गुणवत्ता",
      "मजबूत वेल्डिंग जोड़ व एंटी-रस्ट प्राइमर कोटिंग",
      "मकतल, नारायणपेट व महबूबनगर में साइट माप",
      "साफ दर अनुमान और समय पर डिलीवरी",
    ],
    calcTitle: "क्विक एस्टीमेट कैलकुलेटर",
    calcSubtitle: "टाटा स्ट्रक्चुरा MS और जिंदल SS 304 का अनुमान देखें और WhatsApp पर भेजें।",
    galleryTitle: "हाल के काम और प्रोजेक्ट्स",
    videosTitle: "वर्कशॉप व फैब्रिकेशन वीडियो",
    ratesTitle: "अनुमानित दर मार्गदर्शिका",
    locationsTitle: "सर्विस एरिया और लोकेशन",
    quoteFormTitle: "कोटेशन या साइट विजिट के लिए संपर्क करें",
    assistantTitle: "वर्कशॉप सहायक",
  },
  kn: {
    badge: "ಮಕ್ತಲ್ • ನಾರಾಯಣಪೇಟೆ • ಮಹಬೂಬ್‌ನಗರ",
    heroTitle: "ಬಾಳಿಕೆ ಬರುವ ಕಬ್ಬಿಣದ ಗೇಟ್‌ಗಳು, ರೈಲಿಂಗ್, ಗ್ರಿಲ್ ಮತ್ತು ಶೆಡ್ ವರ್ಕ್ಸ್.",
    heroSubtitle:
      "ಮಕ್ತಲ್ ರಾಯಚೂರು ರಸ್ತೆಯಲ್ಲಿ ಟಾಟಾ ಸ್ಟ್ರಕ್ಚರಾ MS ಮತ್ತು ಜಿಂದಾಲ್ SS 304 ಸ್ಟೀಲ್‌ನೊಂದಿಗೆ ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಶೆಡ್ ಫ್ಯಾಬ್ರಿಕೇಷನ್.",
    callNow: "ಕರೆ ಮಾಡಿ +91 7386233902",
    getQuote: "ತ್ವರಿತ ಅಂದಾಜು & ಕೋಟ್",
    checklistTitle: "ವರ್ಕ್‌ಶಾಪ್ ಗುಣಮಟ್ಟದ ಪಟ್ಟಿ",
    checklistItems: [
      "ಟಾಟಾ ಸ್ಟ್ರಕ್ಚರಾ MS & ಜಿಂದಾಲ್ SS 304 ಗುಣಮಟ್ಟ",
      "ಗಟ್ಟಿಯಾದ ವೆಲ್ಡಿಂಗ್ ಮತ್ತು ತುಕ್ಕು ನಿರೋಧಕ ಪ್ರೈಮರ್",
      "ಮಕ್ತಲ್, ನಾರಾಯಣಪೇಟೆ ಮತ್ತು ಮಹಬೂಬ್‌ನಗರ ಸೈಟ್ ಭೇಟಿ",
      "ಸ್ಪಷ್ಟ ಅಂದಾಜು ದರ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಕೆಲಸ",
    ],
    calcTitle: "ಕ್ವಿಕ್ ಎಸ್ಟಿಮೇಟ್ ಕ್ಯಾಲ್ಕುಲೇಟರ್",
    calcSubtitle: "ಟಾಟಾ ಸ್ಟ್ರಕ್ಚರಾ MS ಮತ್ತು ಜಿಂದಾಲ್ SS 304 ಹೋಲಿಸಿ WhatsApp ಮೂಲಕ ಕಳುಹಿಸಿ.",
    galleryTitle: "ಪೂರ್ಣಗೊಂಡ ಫ್ಯಾಬ್ರಿಕೇಷನ್ ಕೆಲಸಗಳು",
    videosTitle: "ವರ್ಕ್‌ಶಾಪ್ ಮತ್ತು ಕೆಲಸದ ವಿಡಿಯೋಗಳು",
    ratesTitle: "ದರಗಳ ಅಂದಾಜು ಪಟ್ಟಿ",
    locationsTitle: "ಸೇವಾ ಪ್ರದೇಶಗಳು",
    quoteFormTitle: "ಕೋಟೇಶನ್ ಅಥವಾ ಸೈಟ್ ಭೇಟಿಗೆ ವಿನಂತಿಸಿ",
    assistantTitle: "ವರ್ಕ್‌ಶಾಪ್ ಸಹಾಯಕ",
  },
};

const INITIAL_FALLBACK = {
  rates: [
    {
      id: "rate-gates",
      serviceKey: "gates",
      label: "Main Gates & Sliding Doors",
      msRange: "₹380 – ₹550 / sq.ft",
      ssRange: "₹650 – ₹950 / sq.ft",
      msRatePerSqFt: 450,
      ssRatePerSqFt: 780,
      unit: "sq.ft",
      note: "Heavy-duty frames with anti-rust primer",
    },
    {
      id: "rate-railings",
      serviceKey: "railings",
      label: "Balcony & Staircase Railings",
      msRange: "₹320 – ₹480 / sq.ft",
      ssRange: "₹580 – ₹880 / sq.ft",
      msRatePerSqFt: 390,
      ssRatePerSqFt: 720,
      unit: "sq.ft",
      note: "Balcony, staircase & terrace railings",
    },
    {
      id: "rate-grills",
      serviceKey: "grills",
      label: "Window Security Grills",
      msRange: "₹280 – ₹420 / sq.ft",
      ssRange: "₹520 – ₹760 / sq.ft",
      msRatePerSqFt: 340,
      ssRatePerSqFt: 640,
      unit: "sq.ft",
      note: "Home, apartment & shop security grills",
    },
    {
      id: "rate-sheds",
      serviceKey: "sheds",
      label: "Trusses, Roofing & Sheds",
      msRange: "₹145 – ₹210 / sq.ft",
      ssRange: "₹260 – ₹390 / sq.ft",
      msRatePerSqFt: 175,
      ssRatePerSqFt: 320,
      unit: "sq.ft",
      note: "Tata Structura trusses, purlins & sheds",
    },
    {
      id: "rate-repairs",
      serviceKey: "repairs",
      label: "Mobile Welding & Repairs",
      msRange: "₹500 – ₹1,800 / visit",
      ssRange: "₹750 – ₹2,500 / visit",
      msRatePerSqFt: 650,
      ssRatePerSqFt: 950,
      unit: "visit",
      note: "On-site welding & repair support",
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "Heavy MS Sliding Main Gate",
      category: "Gates",
      material: "Tata Structura MS",
      location: "Raichur Road, Makthal",
      priceEstimate: "₹42,000",
      description: "Custom sliding gate built with Tata Structura sections and smooth track rollers.",
      imageUrl:
        "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
      featured: true,
    },
    {
      id: "proj-2",
      title: "Jindal SS 304 Balcony Railing",
      category: "Railings",
      material: "Jindal SS 304",
      location: "Makthal Town",
      priceEstimate: "₹58,500",
      description: "Corrosion-resistant stainless steel balcony railing with clean welded joints.",
      imageUrl:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
      featured: true,
    },
    {
      id: "proj-3",
      title: "Industrial Truss & Shed Structure",
      category: "Trusses/Sheds",
      material: "Tata Structura MS",
      location: "Narayanpet",
      priceEstimate: "₹1,45,000",
      description: "Durable steel truss framework for godowns, shops, and commercial yards.",
      imageUrl:
        "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80",
      featured: true,
    },
  ],
  videos: [
    {
      id: "vid-1",
      title: "Workshop Welding & Fabrication Showcase",
      category: "Workshop Craft",
      location: "Makthal Workshop",
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      posterUrl:
        "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80",
      notes: "Structural alignment and strong weld joints.",
    },
  ],
  locations: [
    {
      id: "loc-makthal",
      name: "Makthal",
      landmark: "Opposite Madrasa Faiz Ul Uloom, Raichur Road",
      turnaround: "Same-day site visit & workshop pickup",
      mapsUrl: BUSINESS.mapsQueryUrl,
      active: true,
    },
    {
      id: "loc-raichur-rd",
      name: "Raichur Road",
      landmark: "Makthal – Raichur Road",
      turnaround: "Direct local measurement & delivery",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Raichur+Road+Makthal+Telangana",
      active: true,
    },
    {
      id: "loc-narayanpet",
      name: "Narayanpet",
      landmark: "Narayanpet District",
      turnaround: "Scheduled site measurement & installation",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Narayanpet+Telangana",
      active: true,
    },
    {
      id: "loc-mahabubnagar",
      name: "Mahabubnagar",
      landmark: "Mahabubnagar & Surrounding Areas",
      turnaround: "Project fabrication & on-site fitting",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Mahabubnagar+Telangana",
      active: true,
    },
  ],
  quotes: [],
};

function formatINR(num) {
  const safe = Math.max(0, Math.round(Number(num) || 0));
  return "₹" + safe.toLocaleString("en-IN");
}

function getYouTubeEmbedUrl(url = "") {
  if (!url) return "";
  if (url.includes("youtube.com/embed/")) return url;
  const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (watchMatch && watchMatch[1]) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  return "";
}

async function fileToCompressedDataUrl(file, maxWidth = 960, quality = 0.74) {
  if (!file) return "";
  if (file.type.startsWith("video/")) {
    if (file.size > 3.2 * 1024 * 1024) {
      throw new Error(
        "Direct video upload is capped at 3.2 MB. For larger videos, paste a YouTube or MP4 URL."
      );
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("Failed to read video file."));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed.length > 850_000 ? canvas.toDataURL("image/jpeg", 0.52) : compressed);
      };
      img.onerror = () => reject(new Error("Could not decode image."));
      img.src = String(reader.result || "");
    };
    reader.onerror = () => reject(new Error("Failed to read image."));
    reader.readAsDataURL(file);
  });
}
function SeoFaqAndServiceAreas() {
  const [openIndex, setOpenIndex] = useState(0);

  const serviceAreas = [
    "Makthal",
    "Raichur Road",
    "Narayanpet",
    "Maganoor",
    "Utkoor",
    "Krishna",
    "Jaklair",
    "Marikal",
    "Mahabubnagar",
  ];

  const faqs = [
    {
      q: "Where is Yaseen Engineering and Welding Works located in Makthal?",
      a: "Our workshop is located Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet District, Telangana (509208). Call or WhatsApp +91 7386233902 to schedule a workshop visit or on-site consultation.",
    },
    {
      q: "What welding and metal fabrication works do you handle?",
      a: "We specialize in heavy MS iron main gates, motorized and manual sliding gates, SS 304 stainless steel balcony and staircase railings, commercial rolling shutters, window safety grills, compound gates, and structural roofing sheds.",
    },
    {
      q: "Do you provide free site measurement and installation across Narayanpet district?",
      a: "Yes — we cover Makthal, Narayanpet, Maganoor, Utkoor, Krishna, Jaklair, and surrounding towns with full site measurement, fabrication, anti-rust primer coating, and on-site installation.",
    },
    {
      q: "How can I get an accurate quotation for my gate, railing, or shutter?",
      a: "Check our live rate card above or tap WhatsApp Quote with your approximate width, height, and preferred material (MS Iron or SS 304) for a same-day estimate.",
    },
  ];

  return (
    <section
      id="faq-service-areas"
      aria-labelledby="seo-faq-heading"
      className="max-w-6xl mx-auto px-4 py-12 border-t border-slate-800/70"
    >
      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Left: Local Service Coverage */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Local Fabrication Coverage
          </span>
          <h2
            id="seo-faq-heading"
            className="text-2xl font-bold text-white mt-1"
          >
            Trusted Welding &amp; Metal Fabrication in Makthal &amp; Narayanpet
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mt-3">
            Serving homeowners, builders, shops, and agricultural godowns from{" "}
            <strong className="text-white">
              Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal
            </strong>
            . Every MS gate, SS 304 railing, and rolling shutter is precision-welded
            for long-term strength and clean finishing.
          </p>

          <div className="mt-5">
            <p className="text-xs font-medium text-slate-400 mb-2">
              Areas We Serve with On-Site Measurement &amp; Installation:
            </p>
            <div className="flex flex-wrap gap-2">
              {serviceAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800 text-amber-300 border border-slate-700"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Expandable Local SEO FAQs */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white mb-2">
            Frequently Asked Questions
          </h3>
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 text-left px-4 py-3.5 text-sm font-semibold text-white hover:bg-slate-800/60 transition"
                >
                  <span>{item.q}</span>
                  <span className="text-amber-400 text-lg leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="px-4 pb-4 text-sm text-slate-300 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function WeldingWorkshop() {
  const [lang, setLang] = useState("en");
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const [data, setData] = useState(INITIAL_FALLBACK);
  const [loadingData, setLoadingData] = useState(true);
  const [statusBanner, setStatusBanner] = useState("");
  const [errorBanner, setErrorBanner] = useState("");

  // Quick Estimate Calculator
  const [calcServiceId, setCalcServiceId] = useState("rate-gates");
  const [calcMaterial, setCalcMaterial] = useState("Tata Structura MS");
  const [calcWidth, setCalcWidth] = useState("12");
  const [calcHeight, setCalcHeight] = useState("6");
  const [calcSqFtOverride, setCalcSqFtOverride] = useState("");
  const [calcLocation, setCalcLocation] = useState("Makthal");

  // Customer Quote Form
  const [quoteForm, setQuoteForm] = useState({
    customerName: "",
    phone: "",
    service: "Main Gates",
    material: "Tata Structura MS",
    location: "Makthal",
    dimensions: "12 ft x 6 ft",
    message: "",
  });
  const [submittingQuote, setSubmittingQuote] = useState(false);

  // AI Assistant
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState("");
  const [assistantBusy, setAssistantBusy] = useState(false);
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: "assistant",
      text: "Ask me about MS/SS gate & railing rates, Tata Structura vs Jindal SS 304, or site visits in Makthal, Narayanpet, and Mahabubnagar.",
    },
  ]);

  // Completely Hidden Owner-Only Portal State
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState("");
  const [adminToken, setAdminToken] = useState("");
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminTab, setAdminTab] = useState("projects");
  const [adminBusy, setAdminBusy] = useState(false);
  const secretTapRef = useRef({ count: 0, timer: null });

  const [projectDraft, setProjectDraft] = useState({
    id: "",
    title: "",
    category: "Gates",
    material: "Tata Structura MS",
    location: "Makthal, Narayanpet",
    priceEstimate: "",
    description: "",
    imageUrl: "",
    featured: true,
  });

  const [videoDraft, setVideoDraft] = useState({
    id: "",
    title: "",
    category: "Workshop Craft",
    location: "Makthal Workshop",
    videoUrl: "",
    posterUrl: "",
    notes: "",
  });

  const [locationDraft, setLocationDraft] = useState({
    id: "",
    name: "",
    landmark: "",
    turnaround: "Site measurement & fabrication",
    mapsUrl: "",
    active: true,
  });

  const [ratesDraft, setRatesDraft] = useState(INITIAL_FALLBACK.rates);

  async function loadWorkshopData() {
    setLoadingData(true);
    try {
      const res = await fetch("/api/workshop", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load workshop data");
      const json = await res.json();
      if (json?.ok && json?.data) {
        setData(json.data);
        setRatesDraft(json.data.rates || INITIAL_FALLBACK.rates);
      }
    } catch {
      // Keep fallback offline
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    loadWorkshopData();

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const hash = (window.location.hash || "").toLowerCase();
      const savedToken = window.sessionStorage.getItem(OWNER_SESSION_KEY);

      if (
        params.get("owner") === "1" ||
        params.get("admin") === "1" ||
        hash === "#owner" ||
        hash === "#admin"
      ) {
        setOwnerModalOpen(true);
      }

      if (savedToken) {
        fetch("/api/workshop", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-admin-token": savedToken },
          body: JSON.stringify({ action: "verify_session" }),
        })
          .then((r) => r.json())
          .then((j) => {
            if (j?.ok && j?.authenticated) {
              setAdminToken(savedToken);
              setIsAdminAuth(true);
              if (j.data) {
                setData(j.data);
                if (j.data.rates) setRatesDraft(j.data.rates);
              }
            } else {
              window.sessionStorage.removeItem(OWNER_SESSION_KEY);
            }
          })
          .catch(() => {});
      }

      let typed = "";
      const onKeyDown = (e) => {
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable) {
          return;
        }
        if (e.key && e.key.length === 1) {
          typed = (typed + e.key.toLowerCase()).slice(-12);
          if (typed.endsWith("yaseenadmin")) {
            setOwnerModalOpen(true);
            typed = "";
          }
        }
      };

      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.removeEventListener("keydown", onKeyDown);
      };
    }
  }, []);

  // 5 quick taps on the footer copyright symbol opens the hidden owner login
  function handleSecretOwnerTrigger() {
    const state = secretTapRef.current;
    state.count += 1;
    if (state.timer) clearTimeout(state.timer);
    if (state.count >= 5) {
      state.count = 0;
      setOwnerModalOpen(true);
      return;
    }
    state.timer = setTimeout(() => {
      state.count = 0;
    }, 2000);
  }

  const selectedRate = useMemo(() => {
    return (
      (data.rates || []).find((r) => r.id === calcServiceId) ||
      (data.rates || [])[0] ||
      INITIAL_FALLBACK.rates[0]
    );
  }, [data.rates, calcServiceId]);

  const computedEstimate = useMemo(() => {
    const w = parseFloat(calcWidth) || 0;
    const h = parseFloat(calcHeight) || 0;
    const explicitArea = parseFloat(calcSqFtOverride);
    const area =
      !Number.isNaN(explicitArea) && explicitArea > 0 ? explicitArea : Math.max(1, w * h);

    const isSS = calcMaterial === "Jindal SS 304";
    const baseRate = isSS
      ? Number(selectedRate?.ssRatePerSqFt) || 720
      : Number(selectedRate?.msRatePerSqFt) || 420;

    if (selectedRate?.unit === "visit") {
      const low = Math.round(baseRate * 0.85);
      const high = Math.round(baseRate * 1.45);
      return {
        areaLabel: "On-site visit",
        low,
        high,
        summaryText: `${formatINR(low)} – ${formatINR(high)}`,
      };
    }

    const low = Math.round(area * baseRate * 0.9);
    const high = Math.round(area * baseRate * 1.15);
    return {
      areaLabel: `${area.toFixed(1).replace(/\.0$/, "")} sq.ft`,
      low,
      high,
      summaryText: `${formatINR(low)} – ${formatINR(high)}`,
    };
  }, [calcWidth, calcHeight, calcSqFtOverride, calcMaterial, selectedRate]);

  const whatsappEstimateUrl = useMemo(() => {
    const dims =
      calcSqFtOverride && parseFloat(calcSqFtOverride) > 0
        ? `${calcSqFtOverride} sq.ft`
        : `${calcWidth || 0} ft x ${calcHeight || 0} ft (${computedEstimate.areaLabel})`;
    const text = [
      `Hello ${BUSINESS.name}, I would like a quote:`,
      `• Service: ${selectedRate?.label || "Fabrication"}`,
      `• Material: ${calcMaterial}`,
      `• Size: ${dims}`,
      `• Location: ${calcLocation}`,
      `• Approx. Estimate: ${computedEstimate.summaryText}`,
    ].join("\n");
    return `${BUSINESS.whatsappHref}?text=${encodeURIComponent(text)}`;
  }, [
    calcSqFtOverride,
    calcWidth,
    calcHeight,
    computedEstimate,
    selectedRate,
    calcMaterial,
    calcLocation,
  ]);

  function adminHeaders() {
    const headers = { "Content-Type": "application/json" };
    if (adminToken) headers["x-admin-token"] = adminToken;
    if (adminPinInput) headers["x-admin-pin"] = adminPinInput;
    return headers;
  }

  async function callWorkshopApi(payload, requireAuth = false) {
    setErrorBanner("");
    const res = await fetch("/api/workshop", {
      method: "POST",
      headers: requireAuth ? adminHeaders() : { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `Request failed (${res.status})`);
    }
    if (json.data) {
      setData(json.data);
      if (json.data.rates) setRatesDraft(json.data.rates);
    }
    return json;
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    setAdminBusy(true);
    setErrorBanner("");
    try {
      const json = await callWorkshopApi({ action: "login", pin: adminPinInput }, false);
      const token = json.token || "";
      setAdminToken(token);
      setIsAdminAuth(true);
      setAdminPinInput("");
      if (typeof window !== "undefined" && token) {
        window.sessionStorage.setItem(OWNER_SESSION_KEY, token);
      }
      setStatusBanner("Owner unlocked.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  function handleOwnerLogout() {
    setIsAdminAuth(false);
    setAdminToken("");
    setOwnerModalOpen(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(OWNER_SESSION_KEY);
    }
  }

  async function handleCustomerQuoteSubmit(e) {
    e.preventDefault();
    setSubmittingQuote(true);
    setErrorBanner("");
    setStatusBanner("");
    try {
      await callWorkshopApi(
        {
          action: "create_quote",
          ...quoteForm,
          estimatedBudget: computedEstimate.summaryText,
        },
        false
      );
      setStatusBanner("Quote request sent. We will call or WhatsApp you shortly.");
      setQuoteForm((prev) => ({
        ...prev,
        customerName: "",
        phone: "",
        message: "",
      }));
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setSubmittingQuote(false);
    }
  }

  async function handleAskAssistant(e) {
    e.preventDefault();
    const prompt = assistantInput.trim();
    if (!prompt || assistantBusy) return;
    setAssistantMessages((prev) => [...prev, { role: "user", text: prompt }]);
    setAssistantInput("");
    setAssistantBusy(true);
    try {
      const json = await callWorkshopApi(
        { action: "ask_assistant", prompt, language: lang },
        false
      );
      setAssistantMessages((prev) => [
        ...prev,
        { role: "assistant", text: json.reply || "Please call +91 7386233902 for details." },
      ]);
    } catch {
      setAssistantMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Unable to reach assistant right now. Call +91 7386233902 or email yaseenweldingwork@gmail.com.",
        },
      ]);
    } finally {
      setAssistantBusy(false);
    }
  }

  // --- CRUD & REORDER HANDLERS ---
  async function handleSaveProject(e) {
    e.preventDefault();
    setAdminBusy(true);
    try {
      const action = projectDraft.id ? "update_project" : "add_project";
      await callWorkshopApi({ action, project: projectDraft }, true);
      setProjectDraft({
        id: "",
        title: "",
        category: "Gates",
        material: "Tata Structura MS",
        location: "Makthal, Narayanpet",
        priceEstimate: "",
        description: "",
        imageUrl: "",
        featured: true,
      });
      setStatusBanner("Photo / project saved.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleSaveVideo(e) {
    e.preventDefault();
    setAdminBusy(true);
    try {
      const action = videoDraft.id ? "update_video" : "add_video";
      await callWorkshopApi({ action, video: videoDraft }, true);
      setVideoDraft({
        id: "",
        title: "",
        category: "Workshop Craft",
        location: "Makthal Workshop",
        videoUrl: "",
        posterUrl: "",
        notes: "",
      });
      setStatusBanner("Video saved.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleSaveLocation(e) {
    e.preventDefault();
    setAdminBusy(true);
    try {
      const action = locationDraft.id ? "update_location" : "add_location";
      await callWorkshopApi({ action, location: locationDraft }, true);
      setLocationDraft({
        id: "",
        name: "",
        landmark: "",
        turnaround: "Site measurement & fabrication",
        mapsUrl: "",
        active: true,
      });
      setStatusBanner("Location saved.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleSaveRates(e) {
    e.preventDefault();
    setAdminBusy(true);
    try {
      await callWorkshopApi({ action: "update_rates", rates: ratesDraft }, true);
      setStatusBanner("Rates updated.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleMoveItem(collection, id, direction) {
    setAdminBusy(true);
    try {
      await callWorkshopApi({ action: "move_item", collection, id, direction }, true);
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleDeleteItem(action, id) {
    setAdminBusy(true);
    try {
      await callWorkshopApi({ action, id }, true);
      setStatusBanner("Deleted.");
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleQuoteStatus(id, status) {
    setAdminBusy(true);
    try {
      await callWorkshopApi({ action: "update_quote_status", id, status }, true);
    } catch (err) {
      setErrorBanner(err.message);
    } finally {
      setAdminBusy(false);
    }
  }

  async function handleUploadMedia(file, applyUrl) {
    if (!file) return;
    setErrorBanner("");
    try {
      const mediaDataUrl = await fileToCompressedDataUrl(file);
      applyUrl(mediaDataUrl);
      setStatusBanner(`Attached ${file.name}. Tap Save to publish.`);
    } catch (err) {
      setErrorBanner(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#1D1C19] pb-28">
      {/* Public Top Navigation Bar — Completely free of any Admin button or link */}
      <header className="sticky top-0 z-30 border-b border-[#D8D3C7] bg-[#F6F5F0]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 px-4 py-3">
          <a href="#top" className="flex items-start sm:items-center gap-2.5 min-w-0">
            <span className="mt-0.5 sm:mt-0 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm">
              <Wrench className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0">
              <span className="block font-bold text-sm sm:text-base leading-snug text-[#1D1C19] break-words">
                {BUSINESS.name}
              </span>
              <span className="block text-[11px] sm:text-xs leading-snug text-[#5C584F] whitespace-normal">
                {BUSINESS.tagline} • Raichur Rd, Makthal
              </span>
            </div>
          </a>

          <div className="flex items-center justify-between sm:justify-end gap-2">
            <div
              className="inline-flex rounded-lg border border-[#D4CFC3] bg-[#EAE7DF] p-0.5 text-[11px] sm:text-xs font-medium"
              role="group"
              aria-label="Language Switcher"
            >
              {[
                { code: "en", label: "EN" },
                { code: "te", label: "తెలుగు" },
                { code: "hi", label: "हिंदी" },
                { code: "kn", label: "ಕನ್ನಡ" },
              ].map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLang(item.code)}
                  className={`rounded-md px-2 py-1 sm:px-2.5 transition ${
                    lang === item.code
                      ? "bg-amber-600 text-white font-semibold"
                      : "text-[#2E2C27] hover:bg-[#DFDBD0]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D1C19] px-3 py-1.5 text-xs font-semibold text-[#F6F5F0] hover:bg-[#33312C] shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Public Status / Error Alerts */}
      {(statusBanner || errorBanner) && !ownerModalOpen && (
        <div className="mx-auto max-w-6xl px-4 pt-3">
          {statusBanner && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50 px-4 py-2.5 text-xs sm:text-sm text-emerald-900">
              <span>{statusBanner}</span>
              <button type="button" onClick={() => setStatusBanner("")} aria-label="Dismiss">
                <X className="h-4 w-4 shrink-0" />
              </button>
            </div>
          )}
          {errorBanner && (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-red-700/25 bg-red-50 px-4 py-2.5 text-xs sm:text-sm text-red-900">
              <span>{errorBanner}</span>
              <button type="button" onClick={() => setErrorBanner("")} aria-label="Dismiss">
                <X className="h-4 w-4 shrink-0" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Owner-Only Responsive Modal (Completely invisible to regular users) */}
      {ownerModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-[#CFC9BC] bg-[#EAE7DF] p-4 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-2 border-b border-[#D5D0C4] pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-amber-700 shrink-0" />
                <h2 className="text-base sm:text-lg font-bold">Owner Workshop Manager</h2>
              </div>
              <div className="flex items-center gap-2">
                {isAdminAuth && (
                  <button
                    type="button"
                    onClick={handleOwnerLogout}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#C6C0B2] bg-[#F6F5F0] px-2.5 py-1.5 text-xs font-semibold text-[#1D1C19]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Lock</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOwnerModalOpen(false)}
                  className="rounded-lg border border-[#C6C0B2] bg-[#F6F5F0] p-1.5 text-[#1D1C19]"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {(statusBanner || errorBanner) && (
              <div className="mt-3 space-y-2">
                {statusBanner && (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-900">
                    {statusBanner}
                  </div>
                )}
                {errorBanner && (
                  <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-900">
                    {errorBanner}
                  </div>
                )}
              </div>
            )}

            {!isAdminAuth ? (
              <form onSubmit={handleAdminLogin} className="mt-4 space-y-3 max-w-sm">
                <label className="block text-xs font-semibold text-[#47443D]">
                  Enter Owner PIN
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-[#6A655B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    inputMode="numeric"
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    placeholder="PIN"
                    className="w-full rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] pl-9 pr-3.5 py-3 text-sm"
                    required
                    autoFocus
                  />
                </div>
                <button
                  type="submit"
                  disabled={adminBusy}
                  className="w-full rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
                >
                  {adminBusy ? "Verifying..." : "Unlock Owner Controls"}
                </button>
              </form>
            ) : (
              <div className="mt-4 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "projects", label: `Photos (${data.projects.length})` },
                    { id: "videos", label: `Videos (${data.videos.length})` },
                    { id: "locations", label: `Locations (${data.locations.length})` },
                    { id: "rates", label: `Rates & Quotes (${data.quotes.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAdminTab(tab.id)}
                      className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                        adminTab === tab.id
                          ? "bg-[#1D1C19] text-[#F6F5F0]"
                          : "border border-[#C8C2B4] bg-[#F6F5F0] text-[#2B2924]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* PHOTOS CRUD */}
                {adminTab === "projects" && (
                  <div className="grid gap-5 lg:grid-cols-2">
                    <form
                      onSubmit={handleSaveProject}
                      className="space-y-3 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-4"
                    >
                      <h3 className="font-bold text-sm">
                        {projectDraft.id ? "Edit Photo / Project" : "Add New Photo / Project"}
                      </h3>
                      <input
                        type="text"
                        required
                        placeholder="Title (e.g., Main Gate, Grill, Shed)"
                        value={projectDraft.title}
                        onChange={(e) =>
                          setProjectDraft({ ...projectDraft, title: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Category (Gates, Railings, Sheds)"
                          value={projectDraft.category}
                          onChange={(e) =>
                            setProjectDraft({ ...projectDraft, category: e.target.value })
                          }
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        />
                        <select
                          value={projectDraft.material}
                          onChange={(e) =>
                            setProjectDraft({ ...projectDraft, material: e.target.value })
                          }
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        >
                          <option value="Tata Structura MS">Tata Structura MS</option>
                          <option value="Jindal SS 304">Jindal SS 304</option>
                          <option value="JSW Steel">JSW Steel</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Location (Makthal, Narayanpet)"
                          value={projectDraft.location}
                          onChange={(e) =>
                            setProjectDraft({ ...projectDraft, location: e.target.value })
                          }
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Estimate (e.g., ₹42,000)"
                          value={projectDraft.priceEstimate}
                          onChange={(e) =>
                            setProjectDraft({ ...projectDraft, priceEstimate: e.target.value })
                          }
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Photo URL (or upload from phone below)"
                        value={projectDraft.imageUrl}
                        onChange={(e) =>
                          setProjectDraft({ ...projectDraft, imageUrl: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <div>
                        <label className="block text-xs font-medium text-[#4B473F] mb-1">
                          Choose Photo from Phone / Computer
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleUploadMedia(e.target.files?.[0], (url) =>
                              setProjectDraft((prev) => ({ ...prev, imageUrl: url }))
                            )
                          }
                          className="block w-full text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        placeholder="Short work details"
                        value={projectDraft.description}
                        onChange={(e) =>
                          setProjectDraft({ ...projectDraft, description: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2 text-sm"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="submit"
                          disabled={adminBusy}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{projectDraft.id ? "Update Photo" : "Add Photo"}</span>
                        </button>
                        {projectDraft.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setProjectDraft({
                                id: "",
                                title: "",
                                category: "Gates",
                                material: "Tata Structura MS",
                                location: "Makthal, Narayanpet",
                                priceEstimate: "",
                                description: "",
                                imageUrl: "",
                                featured: true,
                              })
                            }
                            className="rounded-lg border border-[#C7C1B3] px-3 py-2.5 text-xs"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>

                    <div className="space-y-2.5">
                      {data.projects.map((proj, idx) => (
                        <div
                          key={proj.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-3"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-sm truncate">{proj.title}</p>
                            <p className="text-xs text-[#5C584F]">
                              {proj.category} • {proj.material} • {proj.location}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 self-end sm:self-center">
                            <button
                              type="button"
                              disabled={idx === 0 || adminBusy}
                              onClick={() => handleMoveItem("projects", proj.id, "up")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                              aria-label="Move up"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === data.projects.length - 1 || adminBusy}
                              onClick={() => handleMoveItem("projects", proj.id, "down")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                              aria-label="Move down"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setProjectDraft({ ...proj })}
                              className="rounded-lg border border-[#C8C2B4] p-2 text-amber-800"
                              aria-label="Edit"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem("delete_project", proj.id)}
                              className="rounded-lg border border-red-200 p-2 text-red-700"
                              aria-label="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* VIDEOS CRUD */}
                {adminTab === "videos" && (
                  <div className="grid gap-5 lg:grid-cols-2">
                    <form
                      onSubmit={handleSaveVideo}
                      className="space-y-3 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-4"
                    >
                      <h3 className="font-bold text-sm">
                        {videoDraft.id ? "Edit Video" : "Add New Video"}
                      </h3>
                      <input
                        type="text"
                        required
                        placeholder="Video title"
                        value={videoDraft.title}
                        onChange={(e) => setVideoDraft({ ...videoDraft, title: e.target.value })}
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Category"
                          value={videoDraft.category}
                          onChange={(e) => setVideoDraft({ ...videoDraft, category: e.target.value })}
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Location"
                          value={videoDraft.location}
                          onChange={(e) => setVideoDraft({ ...videoDraft, location: e.target.value })}
                          className="rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="YouTube URL or MP4 link"
                        value={videoDraft.videoUrl}
                        onChange={(e) => setVideoDraft({ ...videoDraft, videoUrl: e.target.value })}
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-medium mb-1">
                            Upload Video (≤ 3.2 MB)
                          </label>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={(e) =>
                              handleUploadMedia(e.target.files?.[0], (url) =>
                                setVideoDraft((prev) => ({ ...prev, videoUrl: url }))
                              )
                            }
                            className="block w-full text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1">Poster Image</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                              handleUploadMedia(e.target.files?.[0], (url) =>
                                setVideoDraft((prev) => ({ ...prev, posterUrl: url }))
                              )
                            }
                            className="block w-full text-xs"
                          />
                        </div>
                      </div>
                      <input
                        type="text"
                        placeholder="Short note"
                        value={videoDraft.notes}
                        onChange={(e) => setVideoDraft({ ...videoDraft, notes: e.target.value })}
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <button
                        type="submit"
                        disabled={adminBusy}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-700"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{videoDraft.id ? "Update Video" : "Add Video"}</span>
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      {data.videos.map((vid, idx) => (
                        <div
                          key={vid.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-3"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-sm truncate">{vid.title}</p>
                            <p className="text-xs text-[#5C584F]">
                              {vid.category} • {vid.location}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 self-end sm:self-center">
                            <button
                              type="button"
                              disabled={idx === 0 || adminBusy}
                              onClick={() => handleMoveItem("videos", vid.id, "up")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === data.videos.length - 1 || adminBusy}
                              onClick={() => handleMoveItem("videos", vid.id, "down")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setVideoDraft({ ...vid })}
                              className="rounded-lg border border-[#C8C2B4] p-2 text-amber-800"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem("delete_video", vid.id)}
                              className="rounded-lg border border-red-200 p-2 text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* LOCATIONS CRUD */}
                {adminTab === "locations" && (
                  <div className="grid gap-5 lg:grid-cols-2">
                    <form
                      onSubmit={handleSaveLocation}
                      className="space-y-3 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-4"
                    >
                      <h3 className="font-bold text-sm">
                        {locationDraft.id ? "Edit Location" : "Add New Service Location"}
                      </h3>
                      <input
                        type="text"
                        required
                        placeholder="Area Name (e.g., Makthal, Narayanpet, Mahabubnagar)"
                        value={locationDraft.name}
                        onChange={(e) =>
                          setLocationDraft({ ...locationDraft, name: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Landmark / Road"
                        value={locationDraft.landmark}
                        onChange={(e) =>
                          setLocationDraft({ ...locationDraft, landmark: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Turnaround note"
                        value={locationDraft.turnaround}
                        onChange={(e) =>
                          setLocationDraft({ ...locationDraft, turnaround: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Google Maps Link"
                        value={locationDraft.mapsUrl}
                        onChange={(e) =>
                          setLocationDraft({ ...locationDraft, mapsUrl: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#CBC5B7] bg-white px-3 py-2.5 text-sm"
                      />
                      <label className="inline-flex items-center gap-2 text-xs font-medium">
                        <input
                          type="checkbox"
                          checked={locationDraft.active}
                          onChange={(e) =>
                            setLocationDraft({ ...locationDraft, active: e.target.checked })
                          }
                        />
                        <span>Active service zone</span>
                      </label>
                      <div>
                        <button
                          type="submit"
                          disabled={adminBusy}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{locationDraft.id ? "Update Location" : "Add Location"}</span>
                        </button>
                      </div>
                    </form>

                    <div className="space-y-2.5">
                      {data.locations.map((loc, idx) => (
                        <div
                          key={loc.id}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-3"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-sm">{loc.name}</p>
                            <p className="text-xs text-[#5C584F] truncate">
                              {loc.landmark} • {loc.turnaround}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 self-end sm:self-center">
                            <button
                              type="button"
                              disabled={idx === 0 || adminBusy}
                              onClick={() => handleMoveItem("locations", loc.id, "up")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                            >
                              <ArrowUp className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === data.locations.length - 1 || adminBusy}
                              onClick={() => handleMoveItem("locations", loc.id, "down")}
                              className="rounded-lg border border-[#C8C2B4] p-2 disabled:opacity-40"
                            >
                              <ArrowDown className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setLocationDraft({ ...loc })}
                              className="rounded-lg border border-[#C8C2B4] p-2 text-amber-800"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem("delete_location", loc.id)}
                              className="rounded-lg border border-red-200 p-2 text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* RATES & QUOTES CRUD */}
                {adminTab === "rates" && (
                  <div className="space-y-6">
                    <form
                      onSubmit={handleSaveRates}
                      className="space-y-3 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-4"
                    >
                      <h3 className="font-bold text-sm">Edit Starting Rate Ranges</h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {ratesDraft.map((r, idx) => (
                          <div
                            key={r.id || idx}
                            className="space-y-2 rounded-lg border border-[#DDD8CC] bg-white p-3"
                          >
                            <p className="font-semibold text-xs text-[#1D1C19]">{r.label}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={r.msRange}
                                onChange={(e) => {
                                  const next = [...ratesDraft];
                                  next[idx] = { ...next[idx], msRange: e.target.value };
                                  setRatesDraft(next);
                                }}
                                placeholder="MS Range"
                                className="rounded border border-[#D2CCC0] px-2.5 py-2 text-xs"
                              />
                              <input
                                type="text"
                                value={r.ssRange}
                                onChange={(e) => {
                                  const next = [...ratesDraft];
                                  next[idx] = { ...next[idx], ssRange: e.target.value };
                                  setRatesDraft(next);
                                }}
                                placeholder="SS Range"
                                className="rounded border border-[#D2CCC0] px-2.5 py-2 text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        type="submit"
                        disabled={adminBusy}
                        className="rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-700"
                      >
                        Save Rates
                      </button>
                    </form>

                    <div className="space-y-2.5 rounded-xl border border-[#D4CFC3] bg-[#F6F5F0] p-4">
                      <h3 className="font-bold text-sm">Customer Quotes ({data.quotes.length})</h3>
                      {data.quotes.length === 0 ? (
                        <p className="text-xs text-[#5C584F]">No quotes yet.</p>
                      ) : (
                        data.quotes.map((q) => (
                          <div
                            key={q.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#DDD8CC] bg-white p-3 text-xs"
                          >
                            <div>
                              <p className="font-bold text-sm">
                                {q.customerName} • {q.phone}
                              </p>
                              <p className="text-[#5C584F]">
                                {q.service} ({q.material}) • {q.location}
                                {q.dimensions ? ` • ${q.dimensions}` : ""}
                                {q.estimatedBudget ? ` • ${q.estimatedBudget}` : ""}
                              </p>
                              {q.message && <p className="mt-1 text-[#2E2C27]">{q.message}</p>}
                            </div>
                            <div className="flex items-center gap-2 self-end sm:self-center">
                              <select
                                value={q.status || "New"}
                                onChange={(e) => handleQuoteStatus(q.id, e.target.value)}
                                className="rounded border border-[#CBC5B7] bg-[#F6F5F0] px-2 py-1.5 text-xs font-semibold"
                              >
                                <option value="New">New</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDeleteItem("delete_quote", q.id)}
                                className="rounded border border-red-200 p-2 text-red-700"
                                aria-label="Delete quote"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <main>
        <section id="top" className="mx-auto max-w-6xl px-4 pt-6 sm:pt-8 pb-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/25 bg-amber-100/70 px-3 py-1 text-xs font-semibold text-amber-950">
                <MapPin className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                <span>{t.badge}</span>
              </span>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1D1C19] leading-[1.15]">
                {t.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-[#4A463E] leading-relaxed">
                {t.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
                >
                  <Phone className="h-4 w-4" />
                  <span>{t.callNow}</span>
                </a>
                <a
                  href="#estimator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C8C2B4] bg-[#EAE7DF] px-5 py-3 text-sm font-semibold text-[#1D1C19] hover:bg-[#DFDBD0]"
                >
                  <Calculator className="h-4 w-4 text-amber-700" />
                  <span>{t.getQuote}</span>
                </a>
              </div>

              <p className="text-xs text-[#5C584F] pt-1 leading-relaxed">
                <strong>Workshop:</strong> {BUSINESS.address} •{" "}
                <a href={`mailto:${BUSINESS.email}`} className="underline hover:text-[#1D1C19]">
                  {BUSINESS.email}
                </a>
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] p-5 sm:p-6 shadow-sm">
                <h2 className="text-base font-bold text-[#1D1C19] flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-700 shrink-0" />
                  <span>{t.checklistTitle}</span>
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#2E2C27]">
                  {t.checklistItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-amber-600 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-[#D6D1C5] pt-4 flex items-center justify-between text-xs text-[#4F4B43]">
                  <span>MS: Tata Structura</span>
                  <span>SS: Jindal SS 304</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Estimate Calculator */}
        <section id="estimator" className="mx-auto max-w-6xl px-4 py-6">
          <div className="rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] p-5 sm:p-6 shadow-sm">
            <div className="border-b border-[#D6D1C5] pb-4">
              <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                <Calculator className="h-5 w-5 text-amber-700 shrink-0" />
                <span>{t.calcTitle}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#534F47] mt-0.5">{t.calcSubtitle}</p>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#3C3933] mb-1">
                    Service Type
                  </label>
                  <select
                    value={calcServiceId}
                    onChange={(e) => setCalcServiceId(e.target.value)}
                    className="w-full rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
                  >
                    {(data.rates || []).map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3933] mb-1">
                    Material Grade
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Tata Structura MS", "Jindal SS 304"].map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setCalcMaterial(mat)}
                        className={`rounded-xl border px-2.5 py-2.5 text-xs font-semibold transition ${
                          calcMaterial === mat
                            ? "border-amber-700 bg-amber-600 text-white"
                            : "border-[#C9C3B5] bg-[#F6F5F0] text-[#24221E]"
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#3C3933] mb-1">
                    Width × Height (Feet)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={calcWidth}
                      onChange={(e) => {
                        setCalcSqFtOverride("");
                        setCalcWidth(e.target.value);
                      }}
                      placeholder="Width (ft)"
                      className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      min="1"
                      step="0.5"
                      value={calcHeight}
                      onChange={(e) => {
                        setCalcSqFtOverride("");
                        setCalcHeight(e.target.value);
                      }}
                      placeholder="Height (ft)"
                      className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#3C3933] mb-1">
                      Direct Sq.Ft
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={calcSqFtOverride}
                      onChange={(e) => setCalcSqFtOverride(e.target.value)}
                      placeholder="Auto"
                      className="w-full rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#3C3933] mb-1">
                      Location
                    </label>
                    <select
                      value={calcLocation}
                      onChange={(e) => setCalcLocation(e.target.value)}
                      className="w-full rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3 py-2.5 text-sm"
                    >
                      {(data.locations || []).map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#CFC9BC] bg-[#F6F5F0] p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#5C584F]">
                  <span>{calcMaterial}</span>
                  <span>{computedEstimate.areaLabel}</span>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#1D1C19]">
                  {computedEstimate.summaryText}
                </p>
                <p className="text-xs text-[#5C584F] leading-relaxed">
                  Indicative estimate for {selectedRate?.label} in {calcLocation}. Final price depends
                  on steel wall thickness, design complexity, and site fitting.
                </p>
                <a
                  href={whatsappEstimateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-3 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Send Estimate on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Completed Fabrication Works Gallery */}
        <section id="gallery" className="mx-auto max-w-6xl px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-amber-700 shrink-0" />
              <span>{t.galleryTitle}</span>
            </h2>
            {loadingData && <span className="text-xs text-[#5C584F]">Syncing...</span>}
          </div>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {(data.projects || []).map((proj) => (
              <article
                key={proj.id}
                className="overflow-hidden rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] shadow-sm flex flex-col"
              >
                {proj.imageUrl ? (
                  <img
                    src={proj.imageUrl}
                    alt={`${proj.title} - ${proj.material} in ${proj.location} by Yaseen Engineering and Welding Works`}
                    className="h-48 w-full object-cover bg-[#DDD8CC]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-[#DDD8CC] text-xs text-[#5C584F]">
                    No photo attached
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-amber-800">
                      <span>{proj.category}</span>
                      <span>{proj.material}</span>
                    </div>
                    <h3 className="mt-1 font-bold text-base text-[#1D1C19]">{proj.title}</h3>
                    <p className="mt-1 text-xs text-[#4C4840] leading-relaxed">{proj.description}</p>
                  </div>
                  <div className="pt-2 border-t border-[#D6D1C5] flex items-center justify-between text-xs text-[#5C584F]">
                    <span>{proj.location}</span>
                    {proj.priceEstimate && (
                      <span className="font-bold text-[#1D1C19]">{proj.priceEstimate}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Workshop & Fabrication Videos */}
        {Array.isArray(data.videos) && data.videos.length > 0 && (
          <section id="videos" className="mx-auto max-w-6xl px-4 py-6">
            <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2 mb-4">
              <Video className="h-5 w-5 text-amber-700 shrink-0" />
              <span>{t.videosTitle}</span>
            </h2>
            <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
              {data.videos.map((vid) => {
                const ytEmbed = getYouTubeEmbedUrl(vid.videoUrl);
                return (
                  <div
                    key={vid.id}
                    className="overflow-hidden rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] shadow-sm"
                  >
                    {ytEmbed ? (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={ytEmbed}
                          title={vid.title}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : vid.videoUrl ? (
                      <video
                        src={vid.videoUrl}
                        poster={vid.posterUrl || undefined}
                        controls
                        playsInline
                        className="aspect-video w-full bg-black object-cover"
                      />
                    ) : (
                      vid.posterUrl && (
                        <img
                          src={vid.posterUrl}
                          alt={vid.title}
                          className="aspect-video w-full object-cover"
                        />
                      )
                    )}
                    <div className="p-4">
                      <p className="text-xs font-semibold text-amber-800">
                        {vid.category} • {vid.location}
                      </p>
                      <h3 className="font-bold text-base mt-0.5">{vid.title}</h3>
                      {vid.notes && <p className="text-xs text-[#4C4840] mt-1">{vid.notes}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Rates & Locations */}
        <section id="locations" className="mx-auto max-w-6xl px-4 py-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold mb-4">{t.ratesTitle}</h2>
            <div className="divide-y divide-[#D6D1C5]">
              {(data.rates || []).map((r) => (
                <div key={r.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-2">
                    <p className="font-bold text-sm text-[#1D1C19]">{r.label}</p>
                    <div className="text-xs font-semibold text-amber-900">
                      MS: {r.msRange} • SS: {r.ssRange}
                    </div>
                  </div>
                  {r.note && <p className="text-xs text-[#5C584F] mt-0.5">{r.note}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2 mb-4">
              <Globe className="h-5 w-5 text-amber-700 shrink-0" />
              <span>{t.locationsTitle}</span>
            </h2>
            <div className="space-y-3">
              {(data.locations || [])
                .filter((loc) => loc.active !== false)
                .map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-xl border border-[#D6D1C5] bg-[#F6F5F0] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-sm">{loc.name}</p>
                      {loc.mapsUrl && (
                        <a
                          href={loc.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 underline shrink-0"
                        >
                          <span>Maps</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-xs text-[#4C4840] mt-0.5">{loc.landmark}</p>
                    <p className="text-xs text-[#6B665C] mt-0.5">{loc.turnaround}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* Customer Quote Form */}
        <section id="quote" className="mx-auto max-w-6xl px-4 py-6">
          <div className="rounded-2xl border border-[#D4CFC3] bg-[#EAE7DF] p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold mb-1">{t.quoteFormTitle}</h2>
            <p className="text-xs text-[#5C584F] mb-4 leading-relaxed">
              Workshop address: {BUSINESS.address}
            </p>
            <form
              onSubmit={handleCustomerQuoteSubmit}
              className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                value={quoteForm.customerName}
                onChange={(e) => setQuoteForm({ ...quoteForm, customerName: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp Number"
                value={quoteForm.phone}
                onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              />
              <select
                value={quoteForm.service}
                onChange={(e) => setQuoteForm({ ...quoteForm, service: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              >
                <option value="Main Gates">Main Gates</option>
                <option value="Railings">Railings</option>
                <option value="Window Grills">Window Grills</option>
                <option value="Trusses / Sheds">Trusses / Sheds</option>
                <option value="Mobile Welding / Repair">Mobile Welding / Repair</option>
              </select>
              <select
                value={quoteForm.material}
                onChange={(e) => setQuoteForm({ ...quoteForm, material: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              >
                <option value="Tata Structura MS">Tata Structura MS</option>
                <option value="Jindal SS 304">Jindal SS 304</option>
                <option value="Not Sure — Advise Me">Not Sure — Advise Me</option>
              </select>
              <input
                type="text"
                placeholder="Location (Makthal, Narayanpet...)"
                value={quoteForm.location}
                onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Approx. Size (e.g., 12 ft x 6 ft)"
                value={quoteForm.dimensions}
                onChange={(e) => setQuoteForm({ ...quoteForm, dimensions: e.target.value })}
                className="rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              />
              <div className="sm:col-span-2 lg:col-span-3">
                <textarea
                  rows={2}
                  placeholder="Project notes, gate design, or preferred site visit time..."
                  value={quoteForm.message}
                  onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                  className="w-full rounded-xl border border-[#C9C3B5] bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={submittingQuote}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submittingQuote ? "Sending..." : "Submit Quote Request"}</span>
                </button>
                <a
                  href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
                    "Fabrication Quote Inquiry - Yaseen Engineering and Welding Works"
                  )}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C8C2B4] bg-[#F6F5F0] px-4 py-3 text-xs font-semibold text-[#1D1C19] break-all sm:break-normal"
                >
                  <Mail className="h-4 w-4 text-amber-700 shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>
      <SeoFaqAndServiceAreas />

      {/* Public Footer with SEO Keywords & Hidden 5-Tap Owner Trigger */}
      <footer className="mx-auto max-w-6xl px-4 pt-6 pb-8 border-t border-[#D8D3C7] text-xs text-[#5C584F]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p>
            <span
              onClick={handleSecretOwnerTrigger}
              className="select-none cursor-default"
            >
              ©
            </span>{" "}
            {new Date().getFullYear()} {BUSINESS.name} — {BUSINESS.address}
          </p>
          <p>
            MS &amp; SS Gates • Railings • Grills • Trusses • Sheds • Makthal, Narayanpet &amp;
            Mahabubnagar
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp & AI Helper */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 max-w-[calc(100vw-2rem)]">
        {assistantOpen && (
          <div className="w-80 sm:w-96 max-w-full rounded-2xl border border-[#C8C2B4] bg-[#F6F5F0] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between bg-[#1D1C19] px-4 py-3 text-[#F6F5F0]">
              <span className="flex items-center gap-2 text-xs font-bold">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>{t.assistantTitle}</span>
              </span>
              <button
                type="button"
                onClick={() => setAssistantOpen(false)}
                aria-label="Close Assistant"
                className="text-stone-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto p-3 space-y-2.5 text-xs">
              {assistantMessages.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-xl px-3 py-2 leading-relaxed ${
                    m.role === "user"
                      ? "ml-6 bg-amber-600 text-white"
                      : "mr-4 bg-[#EAE7DF] text-[#1D1C19]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {assistantBusy && (
                <div className="mr-4 rounded-xl bg-[#EAE7DF] px-3 py-2 text-[#5C584F]">
                  Thinking...
                </div>
              )}
            </div>
            <form
              onSubmit={handleAskAssistant}
              className="flex items-center gap-1.5 border-t border-[#D8D3C7] bg-[#EAE7DF] p-2"
            >
              <input
                type="text"
                value={assistantInput}
                onChange={(e) => setAssistantInput(e.target.value)}
                placeholder="Ask about gates, SS 304, rates..."
                className="flex-1 min-w-0 rounded-lg border border-[#C8C2B4] bg-white px-3 py-2 text-xs"
              />
              <button
                type="submit"
                disabled={assistantBusy}
                className="rounded-lg bg-amber-600 p-2 text-white hover:bg-amber-700 shrink-0"
                aria-label="Send question"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}

        <div className="flex items-center gap-2">
          <a
            href={whatsappEstimateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-800"
            title="WhatsApp Yaseen Engineering and Welding Works"
          >
            <MessageSquare className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setAssistantOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3.5 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-amber-700"
          >
            <Sparkles className="h-4 w-4" />
            <span>AI Help</span>
          </button>
        </div>
      </div>
    </div>
  );
}