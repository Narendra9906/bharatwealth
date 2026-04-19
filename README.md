# BharatWealth 🏆
### India's Dark Luxury Billionaire Tracker

A full-stack web app tracking India's richest billionaires with net worth data, wealth calculators, and context converters.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| Backend | Node.js + Express |
| Styling | Pure CSS (Dark Luxury theme) |
| Fonts | Playfair Display + DM Sans (Google Fonts) |
| SEO | Dynamic meta tags per page |

---

## Project Structure

```
bharatwealth/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Sticky nav with active links
│   │   │   ├── Navbar.css
│   │   │   └── SEOHead.jsx       # Dynamic SEO meta tags
│   │   ├── data/
│   │   │   └── billionaires.js   # All billionaire data + context items
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Main list with all filters
│   │   │   ├── Home.css
│   │   │   ├── Profile.jsx       # Individual billionaire page
│   │   │   ├── Profile.css
│   │   │   ├── Calculator.jsx    # Salary vs billionaire calculator
│   │   │   ├── Calculator.css
│   │   │   ├── Context.jsx       # Wealth context converter
│   │   │   └── Context.css
│   │   ├── App.jsx               # Routes setup
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global dark luxury CSS vars
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/
│   ├── server.js                 # Express API server
│   ├── data.js                   # Billionaire data (mirrors frontend)
│   └── package.json
├── package.json                  # Root — run both together
└── README.md
```

---

## Quick Start

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Run frontend + backend together
```bash
npm install        # install concurrently
npm run dev
```

Or run separately:
```bash
# Terminal 1 — Backend (port 3001)
npm run dev:backend

# Terminal 2 — Frontend (port 5173)
npm run dev:frontend
```

### 3. Open in browser
```
http://localhost:5173
```

---

## Pages & Features

### `/` — Homepage (Billionaire Rankings)
- Full ranked list of India's top 10 billionaires
- **Filters:** Industry (Tech, Energy, Pharma, Retail, Finance, Infrastructure) + State
- **Sort:** Net worth, Today's gain, Age
- **Search:** Real-time search by name, company, or industry
- Stats bar: total wealth, richest, top gainer, count
- Click any row → opens Profile page

### `/profile/:id` — Billionaire Profile
- Full bio, age, city, state, education
- Net worth (USD + INR)
- Today's change
- Wealth breakdown bar chart (sources)
- SVG wealth over time chart (2020–2025)
- Earnings per second / minute / hour / day
- Unique per-billionaire gold accent color

### `/calculator` — Salary Calculator
- Enter your monthly salary (INR or USD)
- Pick any billionaire
- See: how many years/months to match their wealth
- See: what they earn per second/minute/hour/day vs you
- Fun fact section with India-specific context

### `/context` — Wealth Context Converter
- Select any billionaire
- 12 relatable conversions (chai, flights, iPhones, IIT degrees, homes, vaccines...)
- "Wow facts" — amount per Indian citizen, vs defence budget, country GDP comparison

---

## API Endpoints (Backend — port 3001)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/billionaires` | List all, with `?industry=tech&state=Gujarat&sort=netWorth&q=adani` |
| GET | `/api/billionaires/:id` | Single billionaire profile |
| GET | `/api/stats` | Homepage stats (total wealth, richest, gainer) |
| GET | `/api/calculator` | Salary comparison: `?billionaireId=mukesh-ambani&salary=50000&currency=INR` |
| GET | `/api/sitemap` | XML sitemap for all pages |
| GET | `/api/health` | Health check |

---

## SEO Setup

Every page has dynamic meta tags:
- `<title>` — unique per page
- `<meta name="description">` — unique per page
- `<meta name="keywords">` — relevant keywords
- Open Graph tags (`og:title`, `og:description`, `og:url`)
- Twitter Card tags
- `<link rel="canonical">` — correct canonical URL
- `robots.txt` — allows all crawlers
- `/api/sitemap` — XML sitemap with all page URLs

---

## Deployment Guide

### Frontend — Deploy on Vercel (free)
```bash
cd frontend
npm run build
# Upload dist/ folder to Vercel or run: npx vercel
```

### Backend — Deploy on Railway / Render (free tier)
```bash
cd backend
# Push to GitHub, connect to Railway.app or Render.com
# Set env var: FRONTEND_URL=https://your-vercel-url.vercel.app
```

### Environment Variables (Backend)
```
PORT=3001
FRONTEND_URL=https://bharatwealth.in
```

---

## Monetization (Stage 2 Plan)

1. **Google AdSense** — Add after getting 100+ daily visitors
2. **Newsletter** — Collect emails, send weekly wealth updates
3. **Affiliate links** — Link to Zerodha, Groww for stock investing
4. **Premium data** — Extended history, portfolio tracking

---

## Data Sources

- Forbes Billionaires 2025 List
- Bloomberg Billionaires Index
- Company annual reports
- USD/INR rate: ₹83.1 (update periodically in `data.js`)

---

## Adding More Billionaires

Edit `frontend/src/data/billionaires.js` and `backend/data.js` — add a new object following the same structure. The app automatically picks it up everywhere.

---

*Built with React + Node.js · Dark Luxury UI · Made for India 🇮🇳*
