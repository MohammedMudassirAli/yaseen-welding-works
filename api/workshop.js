// Vercel Serverless Function: /api/workshop
// Handles saving customer quote leads, updating quote statuses, and managing Admin portfolio projects.
// Works out of the box on Vercel, and upgrades to persistent storage when Upstash Redis / Vercel KV is connected.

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

const ADMIN_PIN = process.env.ADMIN_PIN || '2580';

// Read from Vercel KV / Upstash Redis if configured, otherwise use in-memory store
async function readDatabase() {
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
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

// Write to Vercel KV / Upstash Redis if configured, otherwise update in-memory store
async function writeDatabase(newData) {
  memoryStore = newData;
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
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
  // CORS headers for local and live domain requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-pin');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const db = await readDatabase();

    // 1. GET: Fetch all quote leads & custom portfolio projects
    if (req.method === 'GET') {
      return res.status(200).json({
        ok: true,
        persistent: Boolean(process.env.KV_REST_API_URL),
        quotes: db.quotes || [],
        customProjects: db.customProjects || []
      });
    }

    // 2. POST: Submit a new customer quote OR add a new Admin gallery project
    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

      // Customer submits a new quote
      if (body.action === 'create_quote') {
        if (!body.quote || !body.quote.name || !body.quote.phone) {
          return res.status(400).json({ ok: false, error: 'Name and phone are required.' });
        }
        db.quotes = [body.quote, ...(db.quotes || [])];
        await writeDatabase(db);
        return res.status(201).json({ ok: true, quote: body.quote });
      }

      // Admin publishes a new project to gallery
      if (body.action === 'create_project') {
        if (req.headers['x-admin-pin'] !== ADMIN_PIN) {
          return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
        }
        db.customProjects = [body.project, ...(db.customProjects || [])];
        await writeDatabase(db);
        return res.status(201).json({ ok: true, project: body.project });
      }

      return res.status(400).json({ ok: false, error: 'Unknown POST action' });
    }

    // 3. PATCH: Admin updates quote lead status ('New' | 'In Progress' | 'Completed')
    if (req.method === 'PATCH') {
      if (req.headers['x-admin-pin'] !== ADMIN_PIN) {
        return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
      }
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      db.quotes = (db.quotes || []).map((q) =>
        q.referenceId === body.referenceId ? { ...q, status: body.status } : q
      );
      await writeDatabase(db);
      return res.status(200).json({ ok: true });
    }

    // 4. DELETE: Admin deletes a quote lead or custom gallery project
    if (req.method === 'DELETE') {
      if (req.headers['x-admin-pin'] !== ADMIN_PIN) {
        return res.status(401).json({ ok: false, error: 'Unauthorized Admin PIN' });
      }
      const { type, id } = req.query;
      if (type === 'quote') {
        db.quotes = (db.quotes || []).filter((q) => q.referenceId !== id);
      } else if (type === 'project') {
        db.customProjects = (db.customProjects || []).filter((p) => String(p.id) !== String(id));
      }
      await writeDatabase(db);
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message || 'Server error' });
  }
}