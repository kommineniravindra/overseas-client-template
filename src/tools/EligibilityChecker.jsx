import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import {
  COUNTRIES_DATA,
  convertEnglishToIeltsEquivalent,
  formatInrLakhs,
} from "./toolsData";

const STEP_LABELS = ["Academics", "Destinations", "English Test", "Budget"];

const EDUCATION_LEVELS = [
  "12th / Intermediate",
  "Bachelor's Degree",
  "Master's / PG Diploma",
  "Working Professional",
];

const ENGLISH_TESTS = [
  { id: "ielts", label: "IELTS", min: 4.5, max: 9.0, step: 0.5, defaultVal: 6.5 },
  { id: "pte", label: "PTE", min: 36, max: 90, step: 1, defaultVal: 58 },
  { id: "toefl", label: "TOEFL", min: 40, max: 120, step: 1, defaultVal: 80 },
  { id: "duolingo", label: "Duolingo", min: 75, max: 160, step: 5, defaultVal: 110 },
  { id: "none", label: "Not Taken Yet", min: 0, max: 0, step: 1, defaultVal: 0 },
];

const INTAKE_OPTIONS = ["Sep / Fall 2026", "Jan / Spring 2027", "May / Jul 2027", "Just Exploring"];

const EligibilityChecker = () => {
  const [step, setStep] = useState(0);
  const [education, setEducation] = useState("Bachelor's Degree");
  const [percentage, setPercentage] = useState(68);
  const [backlogs, setBacklogs] = useState(0);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [testType, setTestType] = useState("ielts");
  const [testScore, setTestScore] = useState(6.5);
  const [budgetLakhs, setBudgetLakhs] = useState(25);
  const [intake, setIntake] = useState("Jan / Spring 2027");
  const [showResults, setShowResults] = useState(false);

  const activeTest = ENGLISH_TESTS.find((t) => t.id === testType) || ENGLISH_TESTS[0];

  const handleSelectTest = (id) => {
    const found = ENGLISH_TESTS.find((t) => t.id === id);
    setTestType(id);
    if (found) setTestScore(found.defaultVal);
  };

  const toggleCountry = (id) => {
    setSelectedCountries((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const recommendations = useMemo(() => {
    const ieltsEq = convertEnglishToIeltsEquivalent(testType, testScore);
    const pool =
      selectedCountries.length > 0
        ? COUNTRIES_DATA.filter((c) => selectedCountries.includes(c.id))
        : COUNTRIES_DATA;

    return pool
      .map((country) => {
        const estAnnualInr =
          (country.tuitionRange.min + country.livingAnnual.budget) * country.inrRate;
        const estAnnualLakhs = estAnnualInr / 100000;

        let score = 0;
        const reasons = [];

        // Academics (35 pts)
        if (percentage >= country.minPercent + 8) {
          score += 35;
          reasons.push({ ok: true, text: `Strong marks (${percentage}% vs ~${country.minPercent}% base)` });
        } else if (percentage >= country.minPercent) {
          score += 27;
          reasons.push({ ok: true, text: `Meets typical ${country.minPercent}% academic mark` });
        } else {
          score += 14;
          reasons.push({ ok: false, text: `Below typical ${country.minPercent}% — pathway options available` });
        }

        // Backlogs (15 pts)
        if (backlogs <= country.maxBacklogs) {
          score += 15;
          if (backlogs === 0) {
            reasons.push({ ok: true, text: "Clean academic record (0 backlogs)" });
          } else {
            reasons.push({ ok: true, text: `${backlogs} backlogs accepted by many colleges` });
          }
        } else {
          score += 5;
          reasons.push({ ok: false, text: `High backlogs — targeted college list needed` });
        }

        // English (25 pts)
        if (testType === "none") {
          score += 14;
          reasons.push({ ok: false, text: `Plan for ${country.ieltsOverall} IELTS (or MOI where accepted)` });
        } else if (ieltsEq >= country.ieltsOverall) {
          score += 25;
          reasons.push({ ok: true, text: `English score meets ~${country.ieltsOverall} IELTS target` });
        } else if (ieltsEq >= country.ieltsOverall - 0.5) {
          score += 17;
          reasons.push({ ok: false, text: `Close to ${country.ieltsOverall} — short prep or pathway` });
        } else {
          score += 8;
          reasons.push({ ok: false, text: `Needs ~${country.ieltsOverall} IELTS equivalent` });
        }

        // Budget (25 pts)
        if (budgetLakhs >= estAnnualLakhs) {
          score += 25;
          reasons.push({ ok: true, text: `Fits ₹${budgetLakhs}L/yr budget (starts ~${formatInrLakhs(estAnnualInr)})` });
        } else if (budgetLakhs >= estAnnualLakhs * 0.78) {
          score += 16;
          reasons.push({ ok: false, text: `Stretch budget (~${formatInrLakhs(estAnnualInr)}/yr) — check scholarships/loans` });
        } else {
          score += 8;
          reasons.push({ ok: false, text: `Estimated ~${formatInrLakhs(estAnnualInr)}/yr minimum` });
        }

        const fit =
          score >= 82
            ? { label: "Strong Match", cls: "is-strong" }
            : score >= 62
              ? { label: "Good Fit", cls: "is-good" }
              : { label: "Foundation Route", cls: "is-foundation" };

        return {
          ...country,
          matchScore: Math.min(98, score),
          fit,
          reasons: reasons.slice(0, 3),
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [percentage, backlogs, selectedCountries, testType, testScore, budgetLakhs]);

  const topMatchesText = recommendations
    .slice(0, 3)
    .map((r) => `${r.name} (${r.matchScore}%)`)
    .join(", ");

  const whatsappSummary = encodeURIComponent(
    `Hi! I completed the Eligibility Checker on your website:\n` +
      `• Qualification: ${education} (${percentage}%, ${backlogs} backlogs)\n` +
      `• English Test: ${testType === "none" ? "Not taken yet" : `${activeTest.label} ${testScore}`}\n` +
      `• Annual Budget: ₹${budgetLakhs} Lakhs/yr\n` +
      `• Target Intake: ${intake}\n` +
      `• Top Matches: ${topMatchesText}\n\n` +
      `Please share suitable universities and next steps.`
  );

  const handleReset = () => {
    setStep(0);
    setShowResults(false);
  };

  return (
    <div className="tl-card">
      <div className="tl-card-head">
        <div>
          <h2>Quick Country Eligibility Checker</h2>
          <p>
            Answer 4 quick questions to see which study destinations best match
            your marks, English score, and annual budget.
          </p>
        </div>
        {showResults && (
          <button type="button" className="tl-btn-outline" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Retake Check</span>
          </button>
        )}
      </div>

      {!showResults ? (
        <>
          {/* Progress */}
          <div className="el-progress-wrap">
            <div className="el-steps-bar">
              {STEP_LABELS.map((label, idx) => (
                <div
                  key={label}
                  className={`el-step-dot ${
                    idx === step ? "is-active" : idx < step ? "is-done" : ""
                  }`}
                >
                  <span className="el-step-num">
                    {idx < step ? <Check size={14} strokeWidth={3} /> : idx + 1}
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="el-progress-track">
              <div
                className="el-progress-fill"
                style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22 }}
            >
              {step === 0 && (
                <>
                  <div className="el-field-block">
                    <h3>What is your latest qualification?</h3>
                    <div className="tl-chip-group">
                      {EDUCATION_LEVELS.map((level) => (
                        <button
                          key={level}
                          type="button"
                          className={`tl-chip ${education === level ? "is-selected" : ""}`}
                          onClick={() => setEducation(level)}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="el-field-block">
                    <div className="tl-label-row">
                      <span className="tl-label">Academic Percentage (Approx.)</span>
                      <span className="tl-value-pill">{percentage}%</span>
                    </div>
                    <input
                      type="range"
                      min={45}
                      max={98}
                      value={percentage}
                      onChange={(e) => setPercentage(Number(e.target.value))}
                      className="tl-range"
                    />
                    <div className="tl-range-hints">
                      <span>45%</span>
                      <span>70%</span>
                      <span>98%</span>
                    </div>
                  </div>

                  <div className="el-field-block">
                    <div className="tl-label-row">
                      <span className="tl-label">History of Backlogs</span>
                      <span className="tl-value-pill">
                        {backlogs === 0 ? "No Backlogs" : `${backlogs} Backlogs`}
                      </span>
                    </div>
                    <div className="tl-chip-group">
                      {[0, 2, 5, 8, 12].map((num) => (
                        <button
                          key={num}
                          type="button"
                          className={`tl-chip is-orange ${backlogs === num ? "is-selected" : ""}`}
                          onClick={() => setBacklogs(num)}
                        >
                          {num === 0 ? "0" : num === 12 ? "10+" : `Up to ${num}`}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {step === 1 && (
                <div className="el-field-block">
                  <h3>
                    Preferred countries{" "}
                    <span style={{ fontWeight: 500, color: "#60758f", fontSize: 13.5 }}>
                      (leave unselected to compare all 9 destinations)
                    </span>
                  </h3>
                  <div className="el-country-grid">
                    {COUNTRIES_DATA.map((c) => {
                      const active = selectedCountries.includes(c.id);
                      return (
                        <button
                          key={c.id}
                          type="button"
                          className={`el-country-pill ${active ? "is-selected" : ""}`}
                          style={{ "--c-color": c.color }}
                          onClick={() => toggleCountry(c.id)}
                        >
                          <span>{c.name}</span>
                          <span className="el-country-code">
                            {active ? "Selected" : c.code}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <>
                  <div className="el-field-block">
                    <h3>Have you taken an English proficiency test?</h3>
                    <div className="tl-chip-group">
                      {ENGLISH_TESTS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className={`tl-chip ${testType === t.id ? "is-selected" : ""}`}
                          onClick={() => handleSelectTest(t.id)}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {testType !== "none" ? (
                    <div className="el-field-block">
                      <div className="tl-label-row">
                        <span className="tl-label">Your {activeTest.label} Score</span>
                        <span className="tl-value-pill">{testScore}</span>
                      </div>
                      <input
                        type="range"
                        min={activeTest.min}
                        max={activeTest.max}
                        step={activeTest.step}
                        value={testScore}
                        onChange={(e) => setTestScore(Number(e.target.value))}
                        className="tl-range"
                      />
                      <div className="tl-range-hints">
                        <span>{activeTest.min}</span>
                        <span>{activeTest.max}</span>
                      </div>
                    </div>
                  ) : (
                    <p style={{ fontSize: 13.5, color: "#546985", marginTop: 8 }}>
                      No worries! We&rsquo;ll highlight options where you can start
                      early and plan IELTS/PTE preparation in parallel.
                    </p>
                  )}
                </>
              )}

              {step === 3 && (
                <>
                  <div className="el-field-block">
                    <div className="tl-label-row">
                      <span className="tl-label">Annual Budget (Tuition + Living)</span>
                      <span className="tl-value-pill">₹{budgetLakhs} Lakhs / yr</span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={65}
                      step={1}
                      value={budgetLakhs}
                      onChange={(e) => setBudgetLakhs(Number(e.target.value))}
                      className="tl-range"
                    />
                    <div className="tl-range-hints">
                      <span>₹8 L / yr</span>
                      <span>₹30 L / yr</span>
                      <span>₹65 L / yr</span>
                    </div>
                  </div>

                  <div className="el-field-block">
                    <h3>Target Intake</h3>
                    <div className="tl-chip-group">
                      {INTAKE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          className={`tl-chip is-orange ${intake === opt ? "is-selected" : ""}`}
                          onClick={() => setIntake(opt)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="el-nav-row">
            <button
              type="button"
              className="tl-btn-outline"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </button>

            {step < STEP_LABELS.length - 1 ? (
              <button
                type="button"
                className="tl-btn-primary"
                onClick={() => setStep((s) => s + 1)}
              >
                <span>Next Step</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                className="tl-btn-primary"
                onClick={() => setShowResults(true)}
              >
                <span>See My Matches</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="el-results-summary">
            <div>
              <strong style={{ display: "block", fontSize: 15, color: "#07224d", marginBottom: 4 }}>
                Your Recommended Pathways ({recommendations.length})
              </strong>
              <span style={{ fontSize: 12.5, color: "#546985" }}>
                Sorted from strongest match to foundation options.
              </span>
            </div>
            <div className="el-summary-pills">
              <span className="el-summary-pill">{education}</span>
              <span className="el-summary-pill">{percentage}%</span>
              <span className="el-summary-pill">
                {testType === "none" ? "No Test Yet" : `${activeTest.label} ${testScore}`}
              </span>
              <span className="el-summary-pill">₹{budgetLakhs}L / yr</span>
            </div>
          </div>

          <div className="el-results-grid">
            {recommendations.map((item) => (
              <div
                key={item.id}
                className="el-match-card"
                style={{ "--m-color": item.color }}
              >
                <div className="el-match-top">
                  <div className="el-match-country">
                    <span className="el-match-code">{item.code}</span>
                    <div>
                      <h4>{item.name}</h4>
                      <small>{item.highlight}</small>
                    </div>
                  </div>
                  <span className={`el-fit-badge ${item.fit.cls}`}>
                    {item.fit.label}
                  </span>
                </div>

                <div className="el-score-bar-wrap">
                  <div className="el-score-bar">
                    <div
                      className="el-score-fill"
                      style={{ width: `${item.matchScore}%` }}
                    />
                  </div>
                  <span className="el-score-text">{item.matchScore}%</span>
                </div>

                <ul className="el-reason-list">
                  {item.reasons.map((r) => (
                    <li key={r.text}>
                      {r.ok ? (
                        <CheckCircle2 size={15} className="is-ok" />
                      ) : (
                        <AlertTriangle size={15} className="is-warn" />
                      )}
                      <span>{r.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="el-match-meta">
                  <span>{item.postStudyWork}</span>
                  <span>Intakes: {item.intakes}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="el-results-actions">
            <a
              href={`https://wa.me/919642018657?text=${whatsappSummary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-btn-whatsapp"
            >
              <MessageCircle size={17} />
              <span>Send My Profile to WhatsApp</span>
            </a>
            <Link to="/contact" className="tl-btn-primary">
              <span>Book Free Shortlisting</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default EligibilityChecker;
