import { useState, useMemo } from 'react';
import SEOHead from '../components/SEOHead';
import { billionaires } from '../data/billionaires';
import './Calculator.css';

const USD_TO_INR = 83.1;

export default function Calculator() {
  const [salary, setSalary] = useState(50000);
  const [selectedId, setSelectedId] = useState('mukesh-ambani');
  const [currency, setCurrency] = useState('INR');

  const selected = billionaires.find(b => b.id === selectedId);

  const calc = useMemo(() => {
    if (!selected) return null;

    const worthUSD = selected.netWorth * 1e9;
    const worthINR = worthUSD * USD_TO_INR;
    const annualSalary = currency === 'INR' ? salary * 12 : salary * 12 * USD_TO_INR;
    const yearsNeeded = worthINR / annualSalary;
    const monthsNeeded = yearsNeeded * 12;

    const billEarnPerYear = worthINR / 30;
    const billEarnPerMonth = billEarnPerYear / 12;
    const billEarnPerDay = billEarnPerYear / 365;
    const billEarnPerHour = billEarnPerDay / 24;
    const billEarnPerMinute = billEarnPerHour / 60;
    const billEarnPerSecond = billEarnPerMinute / 60;

    const yourEarnPerDay = annualSalary / 365;
    const yourEarnPerHour = yourEarnPerDay / 24;
    const yourEarnPerMinute = yourEarnPerHour / 60;

    const timeToBillPerMinute = billEarnPerMinute / yourEarnPerMinute;

    return {
      yearsNeeded: Math.round(yearsNeeded).toLocaleString('en-IN'),
      monthsNeeded: Math.round(monthsNeeded).toLocaleString('en-IN'),
      billEarnPerDay: Math.round(billEarnPerDay).toLocaleString('en-IN'),
      billEarnPerHour: Math.round(billEarnPerHour).toLocaleString('en-IN'),
      billEarnPerMinute: Math.round(billEarnPerMinute).toLocaleString('en-IN'),
      billEarnPerSecond: Math.round(billEarnPerSecond).toLocaleString('en-IN'),
      yourEarnPerDay: Math.round(yourEarnPerDay).toLocaleString('en-IN'),
      timeToBillPerMinute: timeToBillPerMinute.toFixed(1),
      worthINR: Math.round(worthINR).toLocaleString('en-IN'),
    };
  }, [salary, selectedId, selected, currency]);

  return (
    <>
      <SEOHead
        title="Salary vs Billionaire Calculator — How Long to Match Their Wealth?"
        description="Compare your salary against India's richest billionaires. Find out how many years it would take you to earn Mukesh Ambani or Gautam Adani's net worth."
        path="/calculator"
      />

      <div className="calc-page page">
        <div className="calc-hero">
          <p className="page-eyebrow">Wealth Calculator</p>
          <h1 className="page-title">
            How long to match <span className="gold">their wealth?</span>
          </h1>
          <p className="page-subtitle">
            Enter your salary and pick a billionaire — see how your earnings compare.
          </p>
        </div>

        <div className="calc-main">
          {/* Inputs */}
          <div className="calc-inputs">
            <div className="input-section">
              <h2 className="input-heading">Your monthly salary</h2>
              <div className="currency-toggle">
                <button
                  className={`ctog ${currency === 'INR' ? 'active' : ''}`}
                  onClick={() => setCurrency('INR')}
                >₹ INR</button>
                <button
                  className={`ctog ${currency === 'USD' ? 'active' : ''}`}
                  onClick={() => setCurrency('USD')}
                >$ USD</button>
              </div>
              <div className="salary-input-wrap">
                <span className="salary-prefix">{currency === 'INR' ? '₹' : '$'}</span>
                <input
                  type="number"
                  className="salary-input"
                  value={salary}
                  min={1000}
                  step={1000}
                  onChange={e => setSalary(Number(e.target.value))}
                />
              </div>
              <input
                type="range"
                className="salary-range"
                min={5000}
                max={currency === 'INR' ? 2000000 : 25000}
                step={currency === 'INR' ? 5000 : 500}
                value={salary}
                onChange={e => setSalary(Number(e.target.value))}
              />
              <div className="range-labels">
                <span>{currency === 'INR' ? '₹5,000' : '$500'}</span>
                <span>{currency === 'INR' ? '₹20 Lakh' : '$25,000'}</span>
              </div>
            </div>

            <div className="input-section">
              <h2 className="input-heading">Choose a billionaire</h2>
              <div className="bill-selector">
                {billionaires.map(b => (
                  <button
                    key={b.id}
                    className={`bill-select-btn ${selectedId === b.id ? 'active' : ''}`}
                    onClick={() => setSelectedId(b.id)}
                    style={selectedId === b.id ? { borderColor: b.colorAccent, color: b.colorAccent } : {}}
                  >
                    <span className="bsb-avatar" style={{ background: b.avatarBg, color: b.colorAccent }}>
                      {b.initials}
                    </span>
                    <span className="bsb-name">{b.name.split(' ')[0]} {b.name.split(' ').slice(-1)[0]}</span>
                    <span className="bsb-worth">{b.netWorthDisplay}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {calc && selected && (
            <div className="calc-results">
              <div className="result-headline">
                <div className="rh-avatar" style={{ background: selected.avatarBg, color: selected.colorAccent }}>
                  {selected.initials}
                </div>
                <div>
                  <h2 className="rh-title">
                    To match <span style={{ color: selected.colorAccent }}>{selected.name}</span>
                  </h2>
                  <p className="rh-sub">at your current salary</p>
                </div>
              </div>

              <div className="big-result">
                <div className="br-label">You would need to work for</div>
                <div className="br-value" style={{ color: selected.colorAccent }}>
                  {calc.yearsNeeded}
                </div>
                <div className="br-unit">years</div>
                <div className="br-alt">That's {calc.monthsNeeded} months — without spending a single rupee.</div>
              </div>

              <div className="results-grid">
                <div className="rg-section">
                  <h3 className="rg-heading" style={{ color: selected.colorAccent }}>
                    {selected.name.split(' ')[0]} earns...
                  </h3>
                  <div className="rg-rows">
                    <div className="rg-row">
                      <span className="rg-label">Per second</span>
                      <span className="rg-val">₹{calc.billEarnPerSecond}</span>
                    </div>
                    <div className="rg-row">
                      <span className="rg-label">Per minute</span>
                      <span className="rg-val">₹{calc.billEarnPerMinute}</span>
                    </div>
                    <div className="rg-row">
                      <span className="rg-label">Per hour</span>
                      <span className="rg-val">₹{calc.billEarnPerHour}</span>
                    </div>
                    <div className="rg-row">
                      <span className="rg-label">Per day</span>
                      <span className="rg-val">₹{calc.billEarnPerDay}</span>
                    </div>
                  </div>
                </div>

                <div className="rg-section">
                  <h3 className="rg-heading">You earn...</h3>
                  <div className="rg-rows">
                    <div className="rg-row">
                      <span className="rg-label">Per day</span>
                      <span className="rg-val">₹{calc.yourEarnPerDay}</span>
                    </div>
                    <div className="rg-row highlight-row">
                      <span className="rg-label">While you earn ₹1</span>
                      <span className="rg-val" style={{ color: selected.colorAccent }}>
                        {selected.name.split(' ')[0]} earns ₹{calc.timeToBillPerMinute}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="fun-fact">
                <span className="ff-icon">💡</span>
                <span>
                  {selected.name}'s total wealth of ₹{calc.worthINR} crore could pay your salary
                  for {calc.yearsNeeded} years. India's entire education budget for 2024-25 was ₹1,12,899 crore.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
