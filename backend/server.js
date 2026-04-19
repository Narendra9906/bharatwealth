import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { billionaires } from './data.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET /api/billionaires — list with optional filters
app.get('/api/billionaires', (req, res) => {
  const { industry, state, sort = 'netWorth', q } = req.query;
  let list = [...billionaires];

  if (industry && industry !== 'all') {
    list = list.filter(b => b.industryTag === industry);
  }
  if (state && state !== 'All States') {
    list = list.filter(b => b.state === state);
  }
  if (q) {
    const query = q.toLowerCase();
    list = list.filter(b =>
      b.name.toLowerCase().includes(query) ||
      b.company.toLowerCase().includes(query) ||
      b.industry.toLowerCase().includes(query)
    );
  }

  const validSorts = ['netWorth', 'changeToday', 'age'];
  const sortKey = validSorts.includes(sort) ? sort : 'netWorth';
  list.sort((a, b) => b[sortKey] - a[sortKey]);

  res.json({ success: true, count: list.length, data: list });
});

// GET /api/billionaires/:id — single billionaire profile
app.get('/api/billionaires/:id', (req, res) => {
  const b = billionaires.find(x => x.id === req.params.id);
  if (!b) return res.status(404).json({ success: false, message: 'Billionaire not found' });
  res.json({ success: true, data: b });
});

// GET /api/stats — top-level stats for homepage
app.get('/api/stats', (req, res) => {
  const totalWealth = billionaires.reduce((s, b) => s + b.netWorth, 0);
  const topGainer = billionaires.reduce((a, b) => b.changeToday > a.changeToday ? b : a);
  const topLoser = billionaires.reduce((a, b) => b.changeToday < a.changeToday ? b : a);
  const richest = billionaires[0];

  res.json({
    success: true,
    data: {
      totalWealth: totalWealth.toFixed(1),
      count: billionaires.length,
      richest: { name: richest.name, worth: richest.netWorthDisplay },
      topGainer: { name: topGainer.name, change: topGainer.changeTodayDisplay },
      topLoser: { name: topLoser.name, change: topLoser.changeTodayDisplay },
    },
  });
});

// GET /api/calculator — salary comparison calc
app.get('/api/calculator', (req, res) => {
  const { billionaireId, salary, currency = 'INR' } = req.query;
  const b = billionaires.find(x => x.id === billionaireId);
  if (!b) return res.status(404).json({ success: false, message: 'Billionaire not found' });

  const USD_TO_INR = 83.1;
  const sal = Number(salary) || 50000;
  const worthINR = b.netWorth * 1e9 * USD_TO_INR;
  const annualSalary = currency === 'INR' ? sal * 12 : sal * 12 * USD_TO_INR;
  const yearsNeeded = Math.round(worthINR / annualSalary);
  const earnPerSec = (b.netWorth * 1e9 * USD_TO_INR) / (365.25 * 24 * 3600);

  res.json({
    success: true,
    data: {
      billionaire: b.name,
      netWorthINR: Math.round(worthINR),
      yearsNeeded,
      monthsNeeded: yearsNeeded * 12,
      billEarnPerSecINR: Math.round(earnPerSec),
      billEarnPerMinINR: Math.round(earnPerSec * 60),
      billEarnPerHourINR: Math.round(earnPerSec * 3600),
      billEarnPerDayINR: Math.round(earnPerSec * 86400),
    },
  });
});

// GET /api/sitemap — generate sitemap URLs for SEO
app.get('/api/sitemap', (req, res) => {
  const baseUrl = 'https://bharatwealth.in';
  const staticPages = ['/', '/calculator', '/context'];
  const profilePages = billionaires.map(b => `/profile/${b.id}`);
  const allUrls = [...staticPages, ...profilePages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(url => `  <url>
    <loc>${baseUrl}${url}</loc>
    <changefreq>${url === '/' ? 'daily' : 'weekly'}</changefreq>
    <priority>${url === '/' ? '1.0' : url.startsWith('/profile') ? '0.8' : '0.7'}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.set('Content-Type', 'application/xml');
  res.send(xml);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`BharatWealth API running on http://localhost:${PORT}`);
});
