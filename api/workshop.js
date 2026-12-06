import crypto from "crypto";

const KV_KEY = "yaseen_workshop_data";
const DEFAULT_PIN = process.env.ADMIN_PIN || "2580";
const TOKEN_SECRET =
  process.env.ADMIN_TOKEN_SECRET ||
  crypto.createHash("sha256").update(`yaseen_auth_${DEFAULT_PIN}`).digest("hex");

// Fallback store when KV environment variables are not attached locally
const globalStore = globalThis.__YASEEN_WORKSHOP_STORE__ || { data: null };
globalThis.__YASEEN_WORKSHOP_STORE__ = globalStore;

function getInitialData() {
  const now = new Date().toISOString();
  return {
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
        note: "Heavy-duty box & channel frames with anti-rust primer finish",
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
        note: "Custom vertical/horizontal bars, glass-ready posts & smooth welds",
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
        note: "Precision-cut square & round bars built for home & shop security",
      },
      {
        id: "rate-sheds",
        serviceKey: "sheds",
        label: "Trusses, Roofing & Industrial Sheds",
        msRange: "₹145 – ₹210 / sq.ft",
        ssRange: "₹260 – ₹390 / sq.ft",
        msRatePerSqFt: 175,
        ssRatePerSqFt: 320,
        unit: "sq.ft",
        note: "Tata Structura trusses, purlins, fabrication & sheet fitting",
      },
      {
        id: "rate-repairs",
        serviceKey: "repairs",
        label: "Mobile Welding & On-Site Repairs",
        msRange: "₹500 – ₹1,800 / visit",
        ssRange: "₹750 – ₹2,500 / visit",
        msRatePerSqFt: 650,
        ssRatePerSqFt: 950,
        unit: "visit",
        note: "Fast hinge welding, shutter fixes & urgent on-site repairs",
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
        description:
          "Custom 14ft x 7ft heavy structural steel sliding gate with smooth bottom track rollers and weather-resistant enamel finish.",
        imageUrl:
          "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
        featured: true,
        createdAt: now,
      },
      {
        id: "proj-2",
        title: "Jindal SS 304 Modern Balcony Railing",
        category: "Railings",
        material: "Jindal SS 304",
        location: "Makthal Town",
        priceEstimate: "₹58,500",
        description:
          "Mirror and matte brushed stainless steel balcony railing engineered for zero rust and long-term shine.",
        imageUrl:
          "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
        featured: true,
        createdAt: now,
      },
      {
        id: "proj-3",
        title: "Commercial Godown Truss & Shed",
        category: "Trusses/Sheds",
        material: "Tata Structura MS",
        location: "Narayanpet",
        priceEstimate: "₹1,45,000",
        description:
          "High-span steel roof truss and fabrication shed designed for wind load stability, warehouse storage, and quick installation.",
        imageUrl:
          "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=900&q=80",
        featured: true,
        createdAt: now,
      },
    ],
    videos: [
      {
        id: "vid-1",
        title: "Precision TIG & MIG Steel Welding Walkthrough",
        category: "Workshop Craft",
        location: "Makthal Workshop",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        posterUrl:
          "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80",
        notes: "Clean bead penetration and structural alignment check before dispatch.",
      },
      {
        id: "vid-2",
        title: "Custom Iron Gate Frame & Primer Coat",
        category: "Gates",
        location: "Raichur Road, Makthal",
        videoUrl: "",
        posterUrl:
          "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=900&q=80",
        notes: "Heavy structural box section fabrication and anti-corrosion primer.",
      },
    ],
    locations: [
      {
        id: "loc-makthal",
        name: "Makthal (Main Workshop)",
        landmark: "Opposite Madrasa Faiz Ul Uloom, Raichur Road",
        turnaround: "Same-day measurement & workshop fabrication",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Opposite+Madrasa+Faiz+Ul+Uloom+Raichur+Road+Makthal+Narayanpet+Telangana",
        active: true,
      },
      {
        id: "loc-raichur-rd",
        name: "Raichur Road Corridor",
        landmark: "Makthal – Raichur Road Stretch",
        turnaround: "Direct site visit & on-time delivery",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Raichur+Road+Makthal+Telangana",
        active: true,
      },
      {
        id: "loc-narayanpet",
        name: "Narayanpet District",
        landmark: "Narayanpet Town & Nearby Mandals",
        turnaround: "1–2 days site survey & installation",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Narayanpet+Telangana",
        active: true,
      },
      {
        id: "loc-mahabubnagar",
        name: "Mahabubnagar Region",
        landmark: "Mahabubnagar & Highway Projects",
        turnaround: "Scheduled project fabrication & erection",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Mahabubnagar+Telangana",
        active: true,
      },
    ],
    quotes: [
      {
        id: "q-sample-1",
        customerName: "Ramesh Reddy",
        phone: "+91 98480 00000",
        service: "Main Gates",
        material: "Tata Structura MS",
        location: "Makthal",
        dimensions: "12 ft x 6.5 ft",
        estimatedBudget: "₹35,100",
        message: "Looking for a sliding main gate with wicket door.",
        status: "New",
        createdAt: now,
      },
    ],
    updatedAt: now,
  };
}

function getKvRestConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

async function kvGetRaw() {
  const rest = getKvRestConfig();
  if (rest) {
    const res = await fetch(`${rest.url}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${rest.token}` },
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`KV GET failed with status ${res.status}`);
    }
    const json = await res.json();
    if (json.result === null || json.result === undefined) return null;
    if (typeof json.result === "string") {
      return JSON.parse(json.result);
    }
    return json.result;
  }

  return globalStore.data;
}

async function kvSetRaw(dataObj) {
  const serialized = JSON.stringify(dataObj);
  const parsedCheck = JSON.parse(serialized);
  if (!parsedCheck || typeof parsedCheck !== "object") {
    throw new Error("Invalid serialized workshop payload");
  }

  const rest = getKvRestConfig();
  if (rest) {
    const res = await fetch(`${rest.url}/set/${encodeURIComponent(KV_KEY)}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${rest.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(serialized),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`KV SET failed (${res.status}): ${errText}`);
    }
    const resultJson = await res.json().catch(() => ({}));
    if (resultJson.error) {
      throw new Error(`KV error: ${resultJson.error}`);
    }
    return parsedCheck;
  }

  globalStore.data = parsedCheck;
  return parsedCheck;
}

async function readDatabase() {
  const existing = await kvGetRaw();
  if (!existing || typeof existing !== "object") {
    const seeded = getInitialData();
    await kvSetRaw(seeded);
    return seeded;
  }

  const defaults = getInitialData();
  const normalized = {
    rates: Array.isArray(existing.rates) && existing.rates.length ? existing.rates : defaults.rates,
    projects: Array.isArray(existing.projects) ? existing.projects : defaults.projects,
    videos: Array.isArray(existing.videos) ? existing.videos : defaults.videos,
    locations:
      Array.isArray(existing.locations) && existing.locations.length
        ? existing.locations
        : defaults.locations,
    quotes: Array.isArray(existing.quotes) ? existing.quotes : defaults.quotes,
    updatedAt: existing.updatedAt || new Date().toISOString(),
  };

  if (!existing.rates || !existing.locations || !existing.videos || !existing.quotes) {
    await kvSetRaw(normalized);
  }
  return normalized;
}

async function writeDatabase(nextData) {
  const payload = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  return kvSetRaw(payload);
}

function createSessionToken(pin) {
  const exp = Date.now() + 1000 * 60 * 60 * 24 * 7;
  const data = Buffer.from(JSON.stringify({ role: "admin", exp, v: 1 })).toString("base64url");
  const sig = crypto.createHmac("sha256", `${TOKEN_SECRET}:${pin}`).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifySessionToken(token) {
  if (!token || typeof token !== "string" || !token.includes(".")) return false;
  const [data, sig] = token.split(".");
  if (!data || !sig) return false;
  const expectedSig = crypto
    .createHmac("sha256", `${TOKEN_SECRET}:${DEFAULT_PIN}`)
    .update(data)
    .digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    return parsed?.role === "admin" && typeof parsed?.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function isAuthorized(req, body = {}) {
  const headerPin = req.headers["x-admin-pin"];
  const bodyPin = body.pin;
  if (
    (typeof headerPin === "string" && headerPin === DEFAULT_PIN) ||
    (typeof bodyPin === "string" && bodyPin === DEFAULT_PIN)
  ) {
    return true;
  }

  const headerToken = req.headers["x-admin-token"];
  const authHeader = req.headers.authorization;
  const bearerToken =
    typeof authHeader === "string" && authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : "";

  return verifySessionToken(headerToken || bearerToken || body.token);
}

function reorderList(list, id, direction, targetIndex) {
  if (!Array.isArray(list)) return list;
  const currentIdx = list.findIndex((item) => String(item.id) === String(id));
  if (currentIdx === -1) return list;

  const copy = [...list];
  const [moved] = copy.splice(currentIdx, 1);

  let nextIdx = currentIdx;
  if (typeof targetIndex === "number" && !Number.isNaN(targetIndex)) {
    nextIdx = Math.max(0, Math.min(copy.length, Math.floor(targetIndex)));
  } else if (direction === "up") {
    nextIdx = Math.max(0, currentIdx - 1);
  } else if (direction === "down") {
    nextIdx = Math.min(copy.length, currentIdx + 1);
  }

  copy.splice(nextIdx, 0, moved);
  return copy;
}

async function generateAssistantReply(prompt, language = "en", contextData = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  const workshopInfo = [
    "Business: Yaseen Engineering and Welding Works",
    "Address: Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet, Telangana",
    "Phone / WhatsApp: +91 7386233902",
    "Email: yaseenweldingworks@gmail.com",
    "Service Areas: Makthal, Raichur Road, Narayanpet, Mahabubnagar",
    "Materials: Tata Structura MS (Mild Steel), Jindal SS 304 (Stainless Steel), JSW Steel, ESAB welding consumables",
    `Current Rates: ${(contextData.rates || [])
      .map((r) => `${r.label}: MS ${r.msRange} | SS ${r.ssRange}`)
      .join("; ")}`,
  ].join("\n");

  const langMap = {
    en: "English",
    te: "Telugu",
    hi: "Hindi",
    kn: "Kannada",
  };
  const targetLang = langMap[language] || "English";

  if (!apiKey) {
    return (
      `Yaseen Engineering and Welding Works (Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet) ` +
      `offers custom gates, railings, grills, trusses/sheds, and on-site repairs using Tata Structura MS and Jindal SS 304. ` +
      `Typical rates: MS starts around ₹145–₹550/sq.ft and SS 304 around ₹260–₹950/sq.ft depending on design and thickness. ` +
      `For an exact site quote or urgent call, reach us at +91 7386233902 or yaseenweldingworks@gmail.com.`
    );
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const payload = {
    systemInstruction: {
      parts: [
        {
          text:
            `You are the helpful digital assistant for Yaseen Engineering and Welding Works in Makthal, Narayanpet, Telangana. ` +
            `Reply concisely in ${targetLang}, matching the user's language if they write in another supported language (English, Telugu, Hindi, Kannada). ` +
            `Answer questions about fabrication services, Tata Structura MS vs Jindal SS 304 comparisons, pricing estimates, service areas (Makthal, Raichur Road, Narayanpet, Mahabubnagar), and booking quotes. ` +
            `Always include accurate contact details (+91 7386233902, yaseenweldingworks@gmail.com, Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal) when relevant.\n\n${workshopInfo}`,
        },
      ],
    },
    contents: [
      {
        role: "user",
        parts: [{ text: String(prompt || "").slice(0, 1500) }],
      },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 450,
    },
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Gemini API returned ${response.status}`);
  }

  const result = await response.json();
  const text =
    result?.candidates?.[0]?.content?.parts
      ?.map((p) => p?.text || "")
      .join("")
      .trim() || "";

  return (
    text ||
    "Please call or WhatsApp Yaseen Engineering and Welding Works at +91 7386233902 for a detailed estimate."
  );
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, x-admin-pin, x-admin-token"
  );

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const db = await readDatabase();

    if (req.method === "GET") {
      // Never expose customer quotes to unauthenticated GET requests
      const authorized = isAuthorized(req, {});
      const publicSafeData = authorized
        ? db
        : {
            ...db,
            quotes: [],
          };

      return res.status(200).json({
        ok: true,
        storageMode: getKvRestConfig() ? "kv" : "memory",
        business: {
          name: "Yaseen Engineering and Welding Works",
          address: "Opposite Madrasa Faiz Ul Uloom, Raichur Road, Makthal, Narayanpet, Telangana",
          phone: "+91 7386233902",
          email: "yaseenweldingworks@gmail.com",
        },
        data: publicSafeData,
      });
    }

    const body =
      typeof req.body === "string"
        ? JSON.parse(req.body || "{}")
        : req.body && typeof req.body === "object"
        ? req.body
        : {};

    const action = body.action || "";

    if (action === "ask_assistant") {
      const prompt = (body.prompt || body.message || "").trim();
      if (!prompt) {
        return res.status(400).json({ ok: false, error: "Please enter a question." });
      }
      try {
        const reply = await generateAssistantReply(prompt, body.language, db);
        return res.status(200).json({ ok: true, reply });
      } catch (err) {
        return res.status(200).json({
          ok: true,
          reply:
            "Assistant is currently in offline mode. For gates, railings, grills, sheds, or mobile welding in Makthal, Narayanpet, and Mahabubnagar using Tata Structura MS or Jindal SS 304, call or WhatsApp +91 7386233902 or email yaseenweldingworks@gmail.com.",
          fallback: true,
          detail: err.message,
        });
      }
    }

    if (action === "create_quote" || (req.method === "POST" && !action && body.customerName)) {
      const customerName = String(body.customerName || body.name || "").trim();
      const phone = String(body.phone || "").trim();
      if (!customerName || !phone) {
        return res.status(400).json({
          ok: false,
          error: "Customer name and phone number are required.",
        });
      }

      const newQuote = {
        id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        customerName,
        phone,
        service: String(body.service || "Main Gates").trim(),
        material: String(body.material || "Tata Structura MS").trim(),
        location: String(body.location || "Makthal").trim(),
        dimensions: String(body.dimensions || "").trim(),
        estimatedBudget: String(body.estimatedBudget || "").trim(),
        message: String(body.message || "").trim(),
        status: "New",
        createdAt: new Date().toISOString(),
      };

      const nextDb = await writeDatabase({
        ...db,
        quotes: [newQuote, ...db.quotes],
      });

      return res.status(201).json({
        ok: true,
        quote: newQuote,
        data: { ...nextDb, quotes: [] },
      });
    }

    if (action === "login") {
      const pin = String(body.pin || req.headers["x-admin-pin"] || "");
      if (pin !== DEFAULT_PIN) {
        return res.status(401).json({ ok: false, error: "Invalid Admin PIN." });
      }
      const token = createSessionToken(pin);
      return res.status(200).json({
        ok: true,
        authenticated: true,
        token,
        expiresInDays: 7,
        data: db,
      });
    }

    if (action === "verify_session") {
      const valid = isAuthorized(req, body);
      return res.status(valid ? 200 : 401).json({
        ok: valid,
        authenticated: valid,
        data: valid ? db : undefined,
      });
    }

    if (!isAuthorized(req, body)) {
      return res.status(401).json({
        ok: false,
        error: "Unauthorized: valid Admin PIN or session token required.",
      });
    }

    // --- QUOTES CRUD ---
    if (action === "update_quote_status") {
      const validStatuses = ["New", "In Progress", "Completed"];
      const nextStatus = validStatuses.includes(body.status) ? body.status : "New";
      const nextQuotes = db.quotes.map((q) =>
        String(q.id) === String(body.id) ? { ...q, status: nextStatus } : q
      );
      const nextDb = await writeDatabase({ ...db, quotes: nextQuotes });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "delete_quote") {
      const nextQuotes = db.quotes.filter((q) => String(q.id) !== String(body.id));
      const nextDb = await writeDatabase({ ...db, quotes: nextQuotes });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    // --- PHOTOS / PROJECTS CRUD ---
    if (action === "add_project" || action === "create_project") {
      const item = body.project || body.item || body;
      const newProject = {
        id: item.id || `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: String(item.title || "Custom Metalwork Project").trim(),
        category: String(item.category || "Gates").trim(),
        material: String(item.material || "Tata Structura MS").trim(),
        location: String(item.location || "Makthal, Narayanpet").trim(),
        priceEstimate: String(item.priceEstimate || "").trim(),
        description: String(item.description || "").trim(),
        imageUrl: String(item.imageUrl || item.image || "").trim(),
        featured: Boolean(item.featured ?? true),
        createdAt: item.createdAt || new Date().toISOString(),
      };
      const nextDb = await writeDatabase({
        ...db,
        projects: [newProject, ...db.projects],
      });
      return res.status(201).json({ ok: true, project: newProject, data: nextDb });
    }

    if (action === "update_project" || action === "edit_project") {
      const patch = body.project || body.item || body;
      const targetId = patch.id || body.id;
      const nextProjects = db.projects.map((p) =>
        String(p.id) === String(targetId)
          ? {
              ...p,
              ...patch,
              id: p.id,
              imageUrl:
                patch.imageUrl !== undefined
                  ? patch.imageUrl
                  : patch.image !== undefined
                  ? patch.image
                  : p.imageUrl,
            }
          : p
      );
      const nextDb = await writeDatabase({ ...db, projects: nextProjects });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "delete_project") {
      const nextProjects = db.projects.filter((p) => String(p.id) !== String(body.id));
      const nextDb = await writeDatabase({ ...db, projects: nextProjects });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "reorder_projects") {
      const orderedIds = Array.isArray(body.orderedIds) ? body.orderedIds : null;
      let nextProjects = db.projects;
      if (orderedIds) {
        const mapById = new Map(db.projects.map((p) => [String(p.id), p]));
        const reordered = orderedIds.map((id) => mapById.get(String(id))).filter(Boolean);
        const remaining = db.projects.filter((p) => !orderedIds.includes(String(p.id)));
        nextProjects = [...reordered, ...remaining];
      } else {
        nextProjects = reorderList(db.projects, body.id, body.direction, body.targetIndex);
      }
      const nextDb = await writeDatabase({ ...db, projects: nextProjects });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    // --- VIDEOS CRUD ---
    if (action === "add_video" || action === "create_video") {
      const item = body.video || body.item || body;
      const newVideo = {
        id: item.id || `vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: String(item.title || "Workshop Fabrication Clip").trim(),
        category: String(item.category || "Workshop Craft").trim(),
        location: String(item.location || "Makthal, Narayanpet").trim(),
        videoUrl: String(item.videoUrl || item.url || "").trim(),
        posterUrl: String(item.posterUrl || item.poster || item.imageUrl || "").trim(),
        notes: String(item.notes || item.description || "").trim(),
      };
      const nextDb = await writeDatabase({
        ...db,
        videos: [newVideo, ...db.videos],
      });
      return res.status(201).json({ ok: true, video: newVideo, data: nextDb });
    }

    if (action === "update_video" || action === "edit_video") {
      const patch = body.video || body.item || body;
      const targetId = patch.id || body.id;
      const nextVideos = db.videos.map((v) =>
        String(v.id) === String(targetId) ? { ...v, ...patch, id: v.id } : v
      );
      const nextDb = await writeDatabase({ ...db, videos: nextVideos });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "delete_video") {
      const nextVideos = db.videos.filter((v) => String(v.id) !== String(body.id));
      const nextDb = await writeDatabase({ ...db, videos: nextVideos });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "reorder_videos") {
      const nextVideos = reorderList(db.videos, body.id, body.direction, body.targetIndex);
      const nextDb = await writeDatabase({ ...db, videos: nextVideos });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    // --- LOCATIONS CRUD ---
    if (action === "add_location" || action === "create_location") {
      const item = body.location || body.item || body;
      const newLoc = {
        id: item.id || `loc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: String(item.name || "Service Area").trim(),
        landmark: String(item.landmark || "").trim(),
        turnaround: String(item.turnaround || "Site measurement & fabrication").trim(),
        mapsUrl: String(
          item.mapsUrl ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              item.name || "Makthal Telangana"
            )}`
        ).trim(),
        active: item.active !== undefined ? Boolean(item.active) : true,
      };
      const nextDb = await writeDatabase({
        ...db,
        locations: [...db.locations, newLoc],
      });
      return res.status(201).json({ ok: true, location: newLoc, data: nextDb });
    }

    if (action === "update_location" || action === "edit_location") {
      const patch = body.location || body.item || body;
      const targetId = patch.id || body.id;
      const nextLocations = db.locations.map((l) =>
        String(l.id) === String(targetId) ? { ...l, ...patch, id: l.id } : l
      );
      const nextDb = await writeDatabase({ ...db, locations: nextLocations });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "delete_location") {
      const nextLocations = db.locations.filter((l) => String(l.id) !== String(body.id));
      const nextDb = await writeDatabase({ ...db, locations: nextLocations });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "reorder_locations") {
      const nextLocations = reorderList(db.locations, body.id, body.direction, body.targetIndex);
      const nextDb = await writeDatabase({ ...db, locations: nextLocations });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    // --- RATES CRUD ---
    if (action === "update_rates" || action === "save_rates") {
      const incomingRates = Array.isArray(body.rates) ? body.rates : [];
      const nextRates = incomingRates.map((r, idx) => ({
        id: r.id || `rate-${idx + 1}`,
        serviceKey: r.serviceKey || r.id || `service-${idx + 1}`,
        label: String(r.label || "Fabrication Service").trim(),
        msRange: String(r.msRange || "").trim(),
        ssRange: String(r.ssRange || "").trim(),
        msRatePerSqFt: Number(r.msRatePerSqFt) || 350,
        ssRatePerSqFt: Number(r.ssRatePerSqFt) || 650,
        unit: String(r.unit || "sq.ft").trim(),
        note: String(r.note || "").trim(),
      }));
      const nextDb = await writeDatabase({ ...db, rates: nextRates });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    if (action === "move_item") {
      const collection = body.collection;
      const validCollections = ["projects", "videos", "locations", "rates", "quotes"];
      if (!validCollections.includes(collection)) {
        return res.status(400).json({ ok: false, error: "Invalid collection name." });
      }
      const nextList = reorderList(
        db[collection],
        body.id,
        body.direction,
        body.targetIndex
      );
      const nextDb = await writeDatabase({ ...db, [collection]: nextList });
      return res.status(200).json({ ok: true, data: nextDb });
    }

    return res.status(400).json({ ok: false, error: `Unsupported action: ${action}` });
  } catch (err) {
    console.error("Workshop API error:", err);
    return res.status(500).json({
      ok: false,
      error: err.message || "Internal server error in workshop API.",
    });
  }
}