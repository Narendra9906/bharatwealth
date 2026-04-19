import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { billionaires, industryFilters, stateFilters } from '../data/billionaires';
import './Home.css';

const SORT_OPTIONS = [
  { label: 'Net worth', key: 'netWorth' },
  { label: 'Today\'s gain', key: 'changeToday' },
  { label: 'Age', key: 'age' },
];

export default function Home() {
  const navigate = useNavigate();
  const [industryFilter, setIndustryFilter] = useState('all');
  const [stateFilter, setStateFilter] = useState('All States');
  const [sortKey, setSortKey] = useState('netWorth');
  const [search, setSearch] = useState('');

  const totalWealth = billionaires.reduce((s, b) => s + b.netWorth, 0).toFixed(1);
  const topGainer = billionaires.reduce((a, b) => b.changeToday > a.changeToday ? b : a);
  const topLoser = billionaires.reduce((a, b) => b.changeToday < a.changeToday ? b : a);

  const filtered = useMemo(() => {
    let list = [...billionaires];
    if (industryFilter !== 'all') list = list.filter(b => b.industryTag === industryFilter);
    if (stateFilter !== 'All States') list = list.filter(b => b.state === stateFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.company.toLowerCase().includes(q) ||
        b.industry.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => b[sortKey] - a[sortKey]);
    return list;
  }, [industryFilter, stateFilter, sortKey, search]);

  return (
    <>
      <SEOHead
        title="India's Richest Billionaires 2025 — Live Net Worth Rankings"
        description="Track India's top billionaires including Mukesh Ambani, Gautam Adani and more. Live net worth, daily changes, industry filters. Updated daily."
        path="/"
      />

      <div className="home-page">
        {/* Hero */}
        <div className="home-hero page">
          <p className="home-eyebrow">India's Premier Wealth Tracker · 2025</p>
          <h1 className="home-title">
            Who holds <span className="gold">India's billions</span>?
          </h1>
          <p className="home-subtitle">
            Real net worth data for India's richest — ranked, filtered, and updated daily.
          </p>

          {/* Stats row */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Total tracked wealth</div>
              <div className="stat-value">${totalWealth}B</div>
              <div className="stat-sub">Top {billionaires.length} billionaires</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Richest Indian</div>
              <div className="stat-value">Ambani</div>
              <div className="stat-sub">$120.4B net worth</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Today's top gainer</div>
              <div className="stat-value up">+${topGainer.changeToday}B</div>
              <div className="stat-sub">{topGainer.name.split(' ')[1]}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Indian billionaires</div>
              <div className="stat-value">169</div>
              <div className="stat-sub">In Forbes 2025 list</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-bar page">
          <div className="filters-row">
            <div className="filter-group">
              <span className="filter-label">Industry</span>
              <div className="pills">
                {industryFilters.map(f => (
                  <button
                    key={f.tag}
                    className={`pill ${industryFilter === f.tag ? 'active' : ''}`}
                    onClick={() => setIndustryFilter(f.tag)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <span className="filter-label">State</span>
              <div className="pills">
                {stateFilters.map(s => (
                  <button
                    key={s}
                    className={`pill ${stateFilter === s ? 'active' : ''}`}
                    onClick={() => setStateFilter(s)}
                  >
                    {s === 'All States' ? 'All States' : s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="search-sort-row">
            <input
              className="search-input"
              type="text"
              placeholder="Search by name, company or industry..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="sort-group">
              <span className="filter-label">Sort by</span>
              <div className="pills">
                {SORT_OPTIONS.map(o => (
                  <button
                    key={o.key}
                    className={`pill ${sortKey === o.key ? 'active' : ''}`}
                    onClick={() => setSortKey(o.key)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bill-table page">
          <div className="bill-table-head">
            <span>#</span>
            <span>Name</span>
            <span className="right">Net worth</span>
            <span className="right">INR value</span>
            <span className="right">Today</span>
            <span className="right">Industry</span>
          </div>

          {filtered.length === 0 && (
            <div className="no-results">No billionaires match your filters.</div>
          )}

          {filtered.map((b, i) => (
            <div
              key={b.id}
              className="bill-row"
              onClick={() => navigate(`/profile/${b.id}`)}
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <span className={`bill-rank ${b.rank <= 3 ? 'gold' : ''}`}>{b.rank}</span>

              <div className="bill-person">
                <div
                  className="bill-avatar"
                  style={{ background: b.avatarBg, color: b.colorAccent }}
                >
                  {b.initials}
                </div>
                <div>
                  <div className="bill-name">{b.name}</div>
                  <div className="bill-company">{b.company}</div>
                </div>
              </div>

              <div className="bill-worth right">
                <span className="bill-worth-val">{b.netWorthDisplay}</span>
              </div>

              <div className="bill-inr right">
                <span className="bill-inr-val">{b.netWorthINR}</span>
              </div>

              <div className={`bill-change right ${b.changeToday >= 0 ? 'up' : 'down'}`}>
                {b.changeTodayDisplay}
                <span className="bill-pct">{b.changePercent}</span>
              </div>

              <div className="bill-industry right">
                <span className="industry-tag">{b.industry}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="home-footer page">
          <p>Data sourced from Forbes Billionaires 2025 list · Updated daily · Values in USD unless stated</p>
        </div>
      </div>
    </>
  );
}
