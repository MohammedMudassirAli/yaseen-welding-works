// Vercel Serverless Function: /api/workshop
// Handles saving customer quote leads, updating quote statuses, and managing Admin portfolio projects.

let memoryStore = {
  quotes: [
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
  ],
  customProjects: []
};

const env = globalThis.process?.env || {};
const ADMIN_PIN = env.ADMIN_PIN || '2580';

async function readDatabase() {
  const kvUrl = env.KV_REST_API_URL;
  const kvToken = env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      const res = await fetch(`${kvUrl}/get/yaseen_workshop_data`, {
        headers: { Authorization: `Bearer ${kvToken}` }
      });
      const data = await res.json();
      if (data && data.result) {
        return JSON.parse(data.result);
      }
    } catch (err) {
      console.error('KV Read fallback to memory:', err);
    }
  }
  return memoryStore;
}

async function writeDatabase(newData) {
  memoryStore = newData;
  const kvUrl = env.KV_REST_API_URL;
  const kvToken = env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      await fetch(`${kvUrl}/set/yaseen_workshop_data`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${kvToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(JSON.stringify(newData))
      });
    } catch (err) {
      console.error('KV Write fallback to memory:', err);
    }
  }
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-pin');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const db = await readDatabase();

    // 1. GET: Load all quote leads & custom portfolio projects
    if (req.method === 'GET') {
      return res.status(200).json({
        ok: true,
        persistent: Boolean(env.KV_REST_API_URL),
        quotes: db.quotes || [],
        customProjects: db.customProjects || []
      });
    }

    // 2. POST: Save a new customer quote OR add a new Admin gallery project
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

      if (body.action === 'create_project') {
        const pin = req.headers['x-admin-pin'];
        if (pin !== ADMIN_PIN) {
          return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
        }
        const updatedProjects = [body.project, ...(db.customProjects || [])];
        await writeDatabase({ ...db, customProjects: updatedProjects });
        return res.status(201).json({ ok: true, customProjects: updatedProjects });
      }

      if (body.action === 'create_quote' && body.quote) {
        const updatedQuotes = [body.quote, ...(db.quotes || [])];
        await writeDatabase({ ...db, quotes: updatedQuotes });
        return res.status(201).json({ ok: true, quotes: updatedQuotes });
      }

      return res.status(400).json({ ok: false, error: 'Invalid POST payload' });
    }

    // 3. PATCH: Update quote status (New -> In Progress -> Completed)
    if (req.method === 'PATCH') {
      const pin = req.headers['x-admin-pin'];
      if (pin !== ADMIN_PIN) {
        return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
      }
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const updatedQuotes = (db.quotes || []).map((q) =>
        q.referenceId === body.referenceId ? { ...q, status: body.status } : q
      );
      await writeDatabase({ ...db, quotes: updatedQuotes });
      return res.status(200).json({ ok: true, quotes: updatedQuotes });
    }

    // 4. DELETE: Remove a quote lead or custom gallery project
    if (req.method === 'DELETE') {
      const pin = req.headers['x-admin-pin'];
      if (pin !== ADMIN_PIN) {
        return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
      }
      const { type, id } = req.query || {};
      if (type === 'project') {
        const updatedProjects = (db.customProjects || []).filter(
          (p) => String(p.id) !== String(id)
        );
        await writeDatabase({ ...db, customProjects: updatedProjects });
        return res.status(200).json({ ok: true, customProjects: updatedProjects });
      }
      const updatedQuotes = (db.quotes || []).filter((q) => q.referenceId !== id);
      await writeDatabase({ ...db, quotes: updatedQuotes });
      return res.status(200).json({ ok: true, quotes: updatedQuotes });
    }

    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  } catch (error) {
    console.error('Workshop API Error:', error);
    return res.status(500).json({ ok: false, error: 'Internal Server Error' });
  }
}