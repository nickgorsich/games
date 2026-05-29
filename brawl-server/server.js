import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;
const BRAWL_KEY = process.env.BRAWL_KEY;
const BASE = 'https://api.brawlstars.com/v1';

if (!BRAWL_KEY) console.warn('WARNING: BRAWL_KEY env var not set');

app.use(cors());

function encodeTag(raw) {
  const tag = raw.startsWith('#') ? raw : '#' + raw;
  return tag.replace('#', '%23');
}

async function proxy(path, res) {
  try {
    const r = await fetch(`${BASE}${path}`, {
      headers: { Authorization: `Bearer ${BRAWL_KEY}` }
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

app.get('/player/:tag',      (req, res) => proxy(`/players/${encodeTag(req.params.tag)}`, res));
app.get('/battlelog/:tag',   (req, res) => proxy(`/players/${encodeTag(req.params.tag)}/battlelog`, res));
app.get('/club/:tag',        (req, res) => proxy(`/clubs/${encodeTag(req.params.tag)}`, res));
app.get('/leaderboard/:region', (req, res) => proxy(`/rankings/${req.params.region}/players`, res));

app.get('/health', (_, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`Brawl proxy listening on port ${PORT}`));
