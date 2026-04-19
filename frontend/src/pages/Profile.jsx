import { useParams, useNavigate } from 'react-router-dom';
import { billionaires } from '../data/billionaires';
import SEOHead from '../components/SEOHead';
import './Profile.css';

const USD_TO_INR = 83.1;

function WealthBar({ label, pct, accent }) {
  return (
    <div className="wb-row">
      <div className="wb-label">{label}</div>
      <div className="wb-track">
        <div
          className="wb-fill"
          style={{ width: `${pct}%`, background: accent }}
        />
      </div>
      <div className="wb-pct">{pct}%</div>
    </div>
  );
}

function MiniChart({ data, accent }) {
  if (!data || data.length < 2) return null;
  const max = Math.max(...data.map(d => d.worth));
  const min = Math.min(...data.map(d => d.worth));
  const range = max - min || 1;
  const W = 320, H = 90, PAD = 10;
  const pts = data.map((d, i) => {
    const x = PAD + (i / (data.length - 1)) * (W - PAD * 2);
    const y = H - PAD - ((d.worth - min) / range) * (H - PAD * 2);
    return `${x},${y}`;
  });
  const polyline = pts.join(' ');
  const area = `${pts[0].split(',')[0]},${H - PAD} ` + pts.join(' ') + ` ${pts[pts.length - 1].split(',')[0]},${H - PAD}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mini-chart" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#chartGrad)" />
      <polyline points={polyline} fill="none" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      {data.map((d, i) => {
        const [x, y] = pts[i].split(',');
        return (
          <g key={d.year}>
            <circle cx={x} cy={y} r="3" fill={accent} />
            <text x={x} y={H - 2} textAnchor="middle" fontSize="9" fill="#444">{d.year}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const b = billionaires.find(x => x.id === id);

  if (!b) {
    return (
      <div className="profile-notfound page">
        <h2>Billionaire not found</h2>
        <button onClick={() => navigate('/')}>← Back to list</button>
      </div>
    );
  }

  const inrWorth = (b.netWorth * USD_TO_INR * 100).toFixed(0);
  const earnPerSec = ((b.netWorth * 1e9) / (365.25 * 24 * 3600)).toFixed(2);
  const earnPerMin = (earnPerSec * 60).toFixed(0);
  const earnPerHour = (earnPerSec * 3600).toFixed(0);

  return (
    <>
      <SEOHead
        title={`${b.name} Net Worth 2025 — ₹${b.netWorthINR}`}
        description={`${b.name}'s net worth is ${b.netWorthDisplay} (${b.netWorthINR}) in 2025. Learn about their wealth sources, biography, and wealth growth chart.`}
        path={`/profile/${b.id}`}
      />

      <div className="profile-page">
        <div className="profile-top page">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back to rankings
          </button>

          <div className="profile-header">
            <div
              className="profile-avatar"
              style={{ background: b.avatarBg, color: b.colorAccent }}
            >
              {b.initials}
            </div>
            <div className="profile-header-info">
              <div className="profile-rank-badge">#{b.rank} in India</div>
              <h1 className="profile-name">{b.name}</h1>
              <div className="profile-company">{b.company} · {b.industry}</div>
              <div className="profile-meta">
                {b.city}, {b.state} · Age {b.age}
              </div>
            </div>
            <div className="profile-header-worth">
              <div className="profile-worth-label">Net worth</div>
              <div className="profile-worth-usd" style={{ color: b.colorAccent }}>
                {b.netWorthDisplay}
              </div>
              <div className="profile-worth-inr">{b.netWorthINR}</div>
              <div className={`profile-change ${b.changeToday >= 0 ? 'up' : 'down'}`}>
                {b.changeTodayDisplay} today ({b.changePercent})
              </div>
            </div>
          </div>
        </div>

        <div className="profile-body page">
          <div className="profile-grid">

            {/* Left column */}
            <div className="profile-left">
              {/* Bio */}
              <section className="profile-section">
                <h2 className="section-title">About</h2>
                <div className="gold-line" />
                <p className="profile-bio">{b.bio}</p>
              </section>

              {/* Highlights */}
              <section className="profile-section">
                <h2 className="section-title">Key highlights</h2>
                <div className="gold-line" />
                <ul className="highlights-list">
                  {b.highlights.map((h, i) => (
                    <li key={i} className="highlight-item">
                      <span className="hi-dot" style={{ background: b.colorAccent }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Wealth sources */}
              <section className="profile-section">
                <h2 className="section-title">Wealth breakdown</h2>
                <div className="gold-line" />
                {b.wealthSources.map((s, i) => (
                  <WealthBar key={i} label={s.label} pct={s.pct} accent={b.colorAccent} />
                ))}
              </section>
            </div>

            {/* Right column */}
            <div className="profile-right">

              {/* Quick stats */}
              <section className="profile-section">
                <h2 className="section-title">Wealth at a glance</h2>
                <div className="gold-line" />
                <div className="quick-stats">
                  <div className="qs-card">
                    <div className="qs-label">Earns per second</div>
                    <div className="qs-val" style={{ color: b.colorAccent }}>${earnPerSec}</div>
                  </div>
                  <div className="qs-card">
                    <div className="qs-label">Earns per minute</div>
                    <div className="qs-val" style={{ color: b.colorAccent }}>${earnPerMin}</div>
                  </div>
                  <div className="qs-card">
                    <div className="qs-label">Earns per hour</div>
                    <div className="qs-val" style={{ color: b.colorAccent }}>${Number(earnPerHour).toLocaleString()}</div>
                  </div>
                  <div className="qs-card">
                    <div className="qs-label">Wealth rank in India</div>
                    <div className="qs-val" style={{ color: b.colorAccent }}>#{b.rank}</div>
                  </div>
                </div>
              </section>

              {/* Wealth over time */}
              <section className="profile-section">
                <h2 className="section-title">Wealth over time (USD Billions)</h2>
                <div className="gold-line" />
                <div className="chart-wrap">
                  <MiniChart data={b.yearlyWealth} accent={b.colorAccent} />
                  <div className="chart-years">
                    {b.yearlyWealth.map(d => (
                      <div key={d.year} className="chart-year-val">
                        <span className="cy-year">{d.year}</span>
                        <span className="cy-val" style={{ color: b.colorAccent }}>${d.worth}B</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Education & source */}
              <section className="profile-section">
                <h2 className="section-title">Background</h2>
                <div className="gold-line" />
                <div className="bg-row">
                  <span className="bg-label">Education</span>
                  <span className="bg-val">{b.education}</span>
                </div>
                <div className="bg-row">
                  <span className="bg-label">Wealth source</span>
                  <span className="bg-val">{b.source}</span>
                </div>
                <div className="bg-row">
                  <span className="bg-label">Headquarters</span>
                  <span className="bg-val">{b.city}, {b.state}</span>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
