import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  COUNTRIES_DATA,
  formatInrExact,
  formatInrLakhs,
  formatLocalCurrency,
} from "./toolsData";

const DURATIONS = [1, 1.5, 2, 3, 4];

const LIFESTYLES = [
  { id: "budget", label: "Budget" },
  { id: "moderate", label: "Moderate" },
  { id: "comfortable", label: "Comfortable" },
];

const TUITION_TIERS = [
  { id: "min", label: "Public / Affordable" },
  { id: "mid", label: "Mid-Range" },
  { id: "max", label: "Top / Private" },
];

const CostEmiCalculator = () => {
  const [countryId, setCountryId] = useState("uk");
  const [duration, setDuration] = useState(1);
  const [lifestyle, setLifestyle] = useState("moderate");
  const [tuitionTier, setTuitionTier] = useState("mid");
  const [savingsLakhs, setSavingsLakhs] = useState(5);
  const [interestRate, setInterestRate] = useState(10.5);
  const [tenureYears, setTenureYears] = useState(10);

  const country =
    COUNTRIES_DATA.find((c) => c.id === countryId) || COUNTRIES_DATA[0];

  const costStats = useMemo(() => {
    const tuitionLocal = country.tuitionRange[tuitionTier] * duration;
    const livingLocal = country.livingAnnual[lifestyle] * duration;
    const bufferLocal = country.oneTimeBuffer;
    const totalLocal = tuitionLocal + livingLocal + bufferLocal;

    const tuitionInr = tuitionLocal * country.inrRate;
    const livingInr = livingLocal * country.inrRate;
    const bufferInr = bufferLocal * country.inrRate;
    const totalInr = totalLocal * country.inrRate;

    const savingsInr = savingsLakhs * 100000;
    const loanPrincipal = Math.max(0, totalInr - savingsInr);

    const tuitionPct = totalInr > 0 ? (tuitionInr / totalInr) * 100 : 0;
    const livingPct = totalInr > 0 ? (livingInr / totalInr) * 100 : 0;
    const bufferPct = totalInr > 0 ? (bufferInr / totalInr) * 100 : 0;

    return {
      tuitionLocal,
      livingLocal,
      bufferLocal,
      totalLocal,
      tuitionInr,
      livingInr,
      bufferInr,
      totalInr,
      savingsInr,
      loanPrincipal,
      tuitionPct,
      livingPct,
      bufferPct,
    };
  }, [country, duration, lifestyle, tuitionTier, savingsLakhs]);

  const emiStats = useMemo(() => {
    const P = costStats.loanPrincipal;
    const months = tenureYears * 12;
    const r = interestRate / 12 / 100;

    if (P <= 0 || months <= 0) {
      return { emi: 0, totalPayable: 0, totalInterest: 0, principalPct: 100 };
    }

    const emi =
      r === 0
        ? P / months
        : (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);

    const totalPayable = emi * months;
    const totalInterest = totalPayable - P;
    const principalPct = totalPayable > 0 ? (P / totalPayable) * 100 : 100;

    return { emi, totalPayable, totalInterest, principalPct };
  }, [costStats.loanPrincipal, interestRate, tenureYears]);

  const whatsappText = encodeURIComponent(
    `Hi! I estimated my study budget for ${country.name} (${duration} yr):\n` +
      `• Total Estimated Cost: ${formatInrLakhs(costStats.totalInr)} (${formatLocalCurrency(costStats.totalLocal, country.currencySymbol)})\n` +
      `• Savings / Scholarship: ₹${savingsLakhs} L\n` +
      `• Est. Loan Needed: ${formatInrLakhs(costStats.loanPrincipal)}\n` +
      `• Est. EMI (${interestRate}% for ${tenureYears} yrs): ${formatInrExact(emiStats.emi)}/mo\n\n` +
      `Please help with exact fees, scholarships, and loan options.`
  );

  return (
    <div className="tl-card">
      <div className="tl-card-head">
        <div>
          <h2>Study Cost &amp; Education Loan EMI Calculator</h2>
          <p>
            Compare total study expenses in INR &amp; local currency, then check
            your estimated monthly education loan EMI.
          </p>
        </div>
        <span className="tl-value-pill">
          1 {country.currencyCode} ≈ ₹{country.inrRate}
        </span>
      </div>

      {/* Country Strip */}
      <div className="co-country-strip" role="group" aria-label="Select destination country">
        {COUNTRIES_DATA.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`tl-chip ${c.id === countryId ? "is-selected" : ""}`}
            onClick={() => setCountryId(c.id)}
          >
            <span>{c.name}</span>
          </button>
        ))}
      </div>

      <div className="co-grid">
        {/* Left Inputs */}
        <div className="co-panel">
          <h3>Customize Your Study Plan</h3>

          <div className="co-slider-group">
            <div className="tl-label-row">
              <span className="tl-label">Course Duration</span>
              <span className="tl-value-pill">
                {duration} {duration === 1 ? "Year" : "Years"}
              </span>
            </div>
            <div className="tl-chip-group">
              {DURATIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`tl-chip is-orange ${duration === d ? "is-selected" : ""}`}
                  onClick={() => setDuration(d)}
                >
                  {d} yr
                </button>
              ))}
            </div>
          </div>

          <div className="co-slider-group">
            <div className="tl-label-row">
              <span className="tl-label">University Tuition Tier</span>
            </div>
            <div className="tl-chip-group">
              {TUITION_TIERS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`tl-chip ${tuitionTier === t.id ? "is-selected" : ""}`}
                  onClick={() => setTuitionTier(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="co-slider-group">
            <div className="tl-label-row">
              <span className="tl-label">Living Lifestyle</span>
            </div>
            <div className="tl-chip-group">
              {LIFESTYLES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`tl-chip is-orange ${lifestyle === l.id ? "is-selected" : ""}`}
                  onClick={() => setLifestyle(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="co-slider-group">
            <div className="tl-label-row">
              <span className="tl-label">Scholarship / Family Savings</span>
              <span className="tl-value-pill">₹{savingsLakhs} L</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={1}
              value={savingsLakhs}
              onChange={(e) => setSavingsLakhs(Number(e.target.value))}
              className="tl-range"
            />
            <div className="tl-range-hints">
              <span>₹0 L</span>
              <span>₹30 L</span>
              <span>₹60 L</span>
            </div>
          </div>

          <div className="co-slider-group" style={{ paddingTop: 14, borderTop: "1px solid #e1ebf6" }}>
            <div className="tl-label-row">
              <span className="tl-label">Loan Interest Rate (p.a.)</span>
              <span className="tl-value-pill">{interestRate.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              min={8}
              max={15}
              step={0.25}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="tl-range"
            />
            <div className="tl-range-hints">
              <span>8%</span>
              <span>11.5%</span>
              <span>15%</span>
            </div>
          </div>

          <div className="co-slider-group">
            <div className="tl-label-row">
              <span className="tl-label">Loan Repayment Tenure</span>
              <span className="tl-value-pill">{tenureYears} Years</span>
            </div>
            <input
              type="range"
              min={5}
              max={15}
              step={1}
              value={tenureYears}
              onChange={(e) => setTenureYears(Number(e.target.value))}
              className="tl-range"
            />
            <div className="tl-range-hints">
              <span>5 yrs</span>
              <span>10 yrs</span>
              <span>15 yrs</span>
            </div>
          </div>
        </div>

        {/* Right Breakdown & EMI */}
        <div>
          <div className="co-total-banner">
            <div className="co-total-top">
              <div>
                <span className="co-total-label">
                  Estimated Total Study Cost ({duration} yr in {country.name})
                </span>
                <span className="co-total-inr">{formatInrLakhs(costStats.totalInr)}</span>
              </div>
              <span className="co-total-local">
                {formatLocalCurrency(costStats.totalLocal, country.currencySymbol)}
              </span>
            </div>

            <div className="co-stack-bar" aria-hidden="true">
              <div className="co-seg-tuition" style={{ width: `${costStats.tuitionPct}%` }} />
              <div className="co-seg-living" style={{ width: `${costStats.livingPct}%` }} />
              <div className="co-seg-buffer" style={{ width: `${costStats.bufferPct}%` }} />
            </div>

            <div className="co-breakdown-list">
              <div className="co-breakdown-row">
                <span>
                  <span className="co-legend-dot co-seg-tuition" />
                  Tuition Fees
                </span>
                <span>
                  {formatInrLakhs(costStats.tuitionInr)} ({formatLocalCurrency(costStats.tuitionLocal, country.currencySymbol)})
                </span>
              </div>
              <div className="co-breakdown-row">
                <span>
                  <span className="co-legend-dot co-seg-living" />
                  Living &amp; Stay
                </span>
                <span>
                  {formatInrLakhs(costStats.livingInr)} ({formatLocalCurrency(costStats.livingLocal, country.currencySymbol)})
                </span>
              </div>
              <div className="co-breakdown-row">
                <span>
                  <span className="co-legend-dot co-seg-buffer" />
                  Visa, Flights &amp; Insurance
                </span>
                <span>
                  {formatInrLakhs(costStats.bufferInr)} ({formatLocalCurrency(costStats.bufferLocal, country.currencySymbol)})
                </span>
              </div>
              <div className="co-breakdown-row is-deduct">
                <span>− Savings / Scholarship</span>
                <span>{formatInrLakhs(costStats.savingsInr)}</span>
              </div>
              <div className="co-breakdown-row is-net">
                <span>Estimated Loan Required</span>
                <span>{formatInrLakhs(costStats.loanPrincipal)}</span>
              </div>
            </div>
          </div>

          <div className="co-emi-box">
            <h3 style={{ fontFamily: "Montserrat, sans-serif", fontSize: 16, fontWeight: 800, color: "#07224d", margin: 0 }}>
              Estimated Loan Repayment
            </h3>

            <div className="co-emi-kpis">
              <div className="co-emi-kpi is-highlight">
                <small>Monthly EMI</small>
                <strong>{formatInrExact(emiStats.emi)}</strong>
              </div>
              <div className="co-emi-kpi">
                <small>Total Interest</small>
                <strong>{formatInrLakhs(emiStats.totalInterest)}</strong>
              </div>
              <div className="co-emi-kpi">
                <small>Total Payable</small>
                <strong>{formatInrLakhs(emiStats.totalPayable)}</strong>
              </div>
            </div>

            <div className="co-ratio-bar" aria-hidden="true">
              <div
                className="co-ratio-principal"
                style={{ width: `${emiStats.principalPct}%` }}
              />
            </div>
            <div className="co-ratio-legend">
              <span>
                <span className="co-legend-dot" style={{ background: "#0a3e97" }} />
                Principal ({Math.round(emiStats.principalPct)}%)
              </span>
              <span>
                <span className="co-legend-dot" style={{ background: "#fb923c" }} />
                Interest ({Math.round(100 - emiStats.principalPct)}%)
              </span>
            </div>

            <p style={{ fontSize: 12, color: "#60758f", margin: "0 0 16px", lineHeight: 1.5 }}>
              Standard reducing-balance EMI after graduation. Actual bank EMIs
              may differ depending on moratorium period and simple interest paid
              during study.
            </p>

            <div className="co-emi-actions">
              <a
                href={`https://wa.me/919642018657?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-btn-whatsapp"
              >
                <MessageCircle size={16} />
                <span>Share Estimate</span>
              </a>
              <Link to="/services/loan-assistance" className="tl-btn-primary">
                <span>Loan Checklist</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostEmiCalculator;
