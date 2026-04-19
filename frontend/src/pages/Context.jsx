import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import { billionaires, contextItems } from '../data/billionaires';
import './Context.css';

const USD_TO_INR = 83.1;

const CONTEXTS = [
  { id: 'pizza', icon: '🍕', label: "Domino's pizzas", sublabel: "at ₹299 each", perBillion: 334448160 },
  { id: 'flight', icon: '✈️', label: "Mumbai → London flights", sublabel: "economy class", perBillion: 1428571 },
  { id: 'iphone', icon: '📱', label: "iPhones (iPhone 16)", sublabel: "at ₹79,990 each", perBillion: 12500 },
  { id: 'flat', icon: '🏠', label: "Mumbai 2BHK flats", sublabel: "avg ₹1.5 Crore", perBillion: 666 },
  { id: 'iit', icon: '🎓', label: "IIT 4-year degrees", sublabel: "total ₹8 Lakh fees", perBillion: 12500 },
  { id: 'vaccine', icon: '💊', label: "COVID vaccine doses", sublabel: "at ₹780 each", perBillion: 128205128 },
  { id: 'car', icon: '🚗', label: "Maruti Alto cars", sublabel: "at ₹3.5 Lakh", perBillion: 28571 },
  { id: 'chai', icon: '☕', label: "Cutting chai cups", sublabel: "at ₹10 each", perBillion: 1000000000 },
  { id: 'school', icon: '🏫', label: "Govt primary schools", sublabel: "avg cost ₹50 Lakh", perBillion: 2000 },
  { id: 'hospital', icon: '🏥', label: "50-bed district hospitals", sublabel: "avg ₹10 Cr build cost", perBillion: 1000 },
  { id: 'pmay', icon: '🏘️', label: "PMAY homes for poor", sublabel: "at ₹2.5 Lakh each", perBillion: 33333 },
  { id: 'salary', icon: '👷', label: "Min-wage workers (1 yr)", sublabel: "₹12,000/month", perBillion: 6944 },
];

function fmt(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + ' billion';
  if (n >= 1e7) return (n / 1e7).toFixed(2) + ' crore';
  if (n >= 1e5) return (n / 1e5).toFixed(2) + ' lakh';
  return Math.round(n).toLocaleString('en-IN');
}

export default function Context() {
  const [selectedId, setSelectedId] = useState('mukesh-ambani');

  const selected = billionaires.find(b => b.id === selectedId);
  const worthBillions = selected ? selected.netWorth : 0;

  return (
    <>
      <SEOHead
        title="Wealth Context Tool — What Can India's Billionaires Actually Buy?"
        description="Convert billionaire wealth into things Indians understand — flights, chai, iPhones, homes, vaccines. See what Mukesh Ambani or Gautam Adani could buy with their net worth."
        path="/context"
      />

      <div className="context-page page">
        <div className="context-hero">
          <p className="page-eyebrow">Wealth Context Converter</p>
          <h1 className="page-title">
            What does <span className="gold">₹1 lakh crore</span> actually mean?
          </h1>
          <p className="page-subtitle">
            Billionaire wealth is an impossible number to feel. We convert it into things you know.
          </p>
        </div>

        {/* Billionaire selector */}
        <div className="context-selector">
          <p className="cs-label">Select a billionaire</p>
          <div className="cs-pills">
            {billionaires.map(b => (
              <button
                key={b.id}
                className={`cs-pill ${selectedId === b.id ? 'active' : ''}`}
                onClick={() => setSelectedId(b.id)}
                style={selectedId === b.id ? { background: b.colorAccent, borderColor: b.colorAccent, color: '#0A0A0A' } : {}}
              >
                <span className="csp-avatar" style={{ background: b.avatarBg, color: b.colorAccent }}>
                  {b.initials}
                </span>
                {b.name.split(' ')[0]} {b.name.split(' ').slice(-1)[0]}
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <>
            {/* Selected billionaire hero card */}
            <div className="context-bill-card" style={{ borderColor: selected.colorAccent + '40' }}>
              <div className="cbc-left">
                <div className="cbc-avatar" style={{ background: selected.avatarBg, color: selected.colorAccent }}>
                  {selected.initials}
                </div>
                <div>
                  <div className="cbc-name">{selected.name}</div>
                  <div className="cbc-company">{selected.company}</div>
                </div>
              </div>
              <div className="cbc-right">
                <div className="cbc-worth-label">Net worth</div>
                <div className="cbc-worth-usd" style={{ color: selected.colorAccent }}>{selected.netWorthDisplay}</div>
                <div className="cbc-worth-inr">{selected.netWorthINR}</div>
              </div>
            </div>

            {/* Context cards grid */}
            <div className="context-grid">
              {CONTEXTS.map(ctx => {
                const total = ctx.perBillion * worthBillions;
                return (
                  <div className="ctx-card" key={ctx.id}>
                    <div className="ctx-icon">{ctx.icon}</div>
                    <div className="ctx-count" style={{ color: selected.colorAccent }}>
                      {fmt(total)}
                    </div>
                    <div className="ctx-label">{ctx.label}</div>
                    <div className="ctx-sub">{ctx.sublabel}</div>
                  </div>
                );
              })}
            </div>

            {/* Big wow facts */}
            <div className="wow-section">
              <h2 className="wow-title">The numbers in perspective</h2>
              <div className="wow-grid">
                <div className="wow-card">
                  <div className="wow-num" style={{ color: selected.colorAccent }}>
                    {Math.round(worthBillions / 3).toLocaleString('en-IN')}
                  </div>
                  <div className="wow-label">
                    Countries with a smaller GDP than {selected.name.split(' ')[0]}'s wealth
                  </div>
                </div>
                <div className="wow-card">
                  <div className="wow-num" style={{ color: selected.colorAccent }}>
                    ₹{Math.round(selected.netWorth * USD_TO_INR).toLocaleString('en-IN')} Cr
                  </div>
                  <div className="wow-label">Total INR value — enough to fund India's defence budget for {Math.round(selected.netWorth * USD_TO_INR / 620000 * 10) / 10} years</div>
                </div>
                <div className="wow-card">
                  <div className="wow-num" style={{ color: selected.colorAccent }}>
                    ₹{Math.round((selected.netWorth * 1e9 * USD_TO_INR) / 1.4e9).toLocaleString('en-IN')}
                  </div>
                  <div className="wow-label">
                    Amount every Indian citizen would get if wealth was distributed equally
                  </div>
                </div>
              </div>
            </div>

            <div className="ctx-disclaimer">
              All conversions are approximate. USD/INR rate: ₹{USD_TO_INR}. Net worth from Forbes 2025 list.
            </div>
          </>
        )}
      </div>
    </>
  );
}
