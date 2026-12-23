export const COUNTRIES_DATA = [
  {
    id: "usa",
    name: "USA",
    code: "US",
    color: "#0a3e97",
    currencyCode: "USD",
    currencySymbol: "$",
    inrRate: 86,
    tuitionRange: { min: 18000, mid: 28000, max: 45000 },
    livingAnnual: { budget: 12000, moderate: 16000, comfortable: 22000 },
    oneTimeBuffer: 3200,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 60,
    maxBacklogs: 10,
    postStudyWork: "1–3 yrs (OPT/STEM)",
    intakes: "Fall (Aug), Spring (Jan)",
    highlight: "Top STEM & research universities",
    servicePath: "/services/student-visa",
  },
  {
    id: "uk",
    name: "UK",
    code: "GB",
    color: "#2563eb",
    currencyCode: "GBP",
    currencySymbol: "£",
    inrRate: 109,
    tuitionRange: { min: 14000, mid: 18500, max: 26000 },
    livingAnnual: { budget: 10800, moderate: 13200, comfortable: 17000 },
    oneTimeBuffer: 2500,
    ieltsOverall: 6.0,
    ieltsEach: 5.5,
    minPercent: 55,
    maxBacklogs: 12,
    postStudyWork: "2 yrs Graduate Route",
    intakes: "Sep, Jan, May",
    highlight: "1-year Masters & fast offers",
    servicePath: "/services/student-visa",
  },
  {
    id: "canada",
    name: "Canada",
    code: "CA",
    color: "#dc2626",
    currencyCode: "CAD",
    currencySymbol: "CA$",
    inrRate: 61,
    tuitionRange: { min: 16000, mid: 22000, max: 34000 },
    livingAnnual: { budget: 16000, moderate: 20635, comfortable: 25000 },
    oneTimeBuffer: 3000,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 60,
    maxBacklogs: 6,
    postStudyWork: "Up to 3 yrs PGWP",
    intakes: "Sep, Jan, May",
    highlight: "Strong PGWP & PR pathways",
    servicePath: "/services/pr-consultancy",
  },
  {
    id: "australia",
    name: "Australia",
    code: "AU",
    color: "#0d9488",
    currencyCode: "AUD",
    currencySymbol: "A$",
    inrRate: 56,
    tuitionRange: { min: 22000, mid: 32000, max: 44000 },
    livingAnnual: { budget: 22000, moderate: 29710, comfortable: 34000 },
    oneTimeBuffer: 3500,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 60,
    maxBacklogs: 6,
    postStudyWork: "2–4 yrs post-study",
    intakes: "Feb, Jul, Nov",
    highlight: "High graduate pay & lifestyle",
    servicePath: "/services/student-visa",
  },
  {
    id: "germany",
    name: "Germany",
    code: "DE",
    color: "#d97706",
    currencyCode: "EUR",
    currencySymbol: "€",
    inrRate: 92,
    tuitionRange: { min: 600, mid: 5500, max: 14000 },
    livingAnnual: { budget: 11208, moderate: 12500, comfortable: 15500 },
    oneTimeBuffer: 2200,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 65,
    maxBacklogs: 4,
    postStudyWork: "18 months job seeker",
    intakes: "Winter (Oct), Summer (Apr)",
    highlight: "Low-tuition public universities",
    servicePath: "/services/student-visa",
  },
  {
    id: "ireland",
    name: "Ireland",
    code: "IE",
    color: "#16a34a",
    currencyCode: "EUR",
    currencySymbol: "€",
    inrRate: 92,
    tuitionRange: { min: 12000, mid: 16500, max: 24000 },
    livingAnnual: { budget: 10000, moderate: 12500, comfortable: 15500 },
    oneTimeBuffer: 2200,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 58,
    maxBacklogs: 6,
    postStudyWork: "2 yrs Stamp 1G",
    intakes: "Sep, Jan",
    highlight: "European tech & pharma hub",
    servicePath: "/services/work-permit",
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    code: "NZ",
    color: "#4f46e5",
    currencyCode: "NZD",
    currencySymbol: "NZ$",
    inrRate: 51,
    tuitionRange: { min: 22000, mid: 30000, max: 40000 },
    livingAnnual: { budget: 18000, moderate: 20000, comfortable: 24500 },
    oneTimeBuffer: 3200,
    ieltsOverall: 6.5,
    ieltsEach: 6.0,
    minPercent: 58,
    maxBacklogs: 6,
    postStudyWork: "Up to 3 yrs PSW",
    intakes: "Feb, Jul",
    highlight: "Safe campuses & practical degrees",
    servicePath: "/services/student-visa",
  },
  {
    id: "singapore",
    name: "Singapore",
    code: "SG",
    color: "#e11d48",
    currencyCode: "SGD",
    currencySymbol: "S$",
    inrRate: 64,
    tuitionRange: { min: 16000, mid: 25000, max: 40000 },
    livingAnnual: { budget: 14000, moderate: 18500, comfortable: 24000 },
    oneTimeBuffer: 2000,
    ieltsOverall: 6.0,
    ieltsEach: 5.5,
    minPercent: 60,
    maxBacklogs: 8,
    postStudyWork: "EP / S-Pass route",
    intakes: "Aug, Jan, May",
    highlight: "Close to India & global finance hub",
    servicePath: "/services/work-permit",
  },
  {
    id: "malaysia",
    name: "Malaysia",
    code: "MY",
    color: "#7c3aed",
    currencyCode: "MYR",
    currencySymbol: "RM",
    inrRate: 19.5,
    tuitionRange: { min: 18000, mid: 28000, max: 45000 },
    livingAnnual: { budget: 18000, moderate: 24000, comfortable: 32000 },
    oneTimeBuffer: 5500,
    ieltsOverall: 5.5,
    ieltsEach: 5.0,
    minPercent: 50,
    maxBacklogs: 15,
    postStudyWork: "Regional career options",
    intakes: "Jan, May, Sep",
    highlight: "Very affordable branch campuses",
    servicePath: "/services/scholarship-guide",
  },
  {
    id: "france",
    name: "France",
    code: "FR",
    color: "#1d4ed8",
    currencyCode: "EUR",
    currencySymbol: "€",
    inrRate: 92,
    tuitionRange: { min: 3000, mid: 10500, max: 18000 },
    livingAnnual: { budget: 9600, moderate: 11800, comfortable: 14500 },
    oneTimeBuffer: 2200,
    ieltsOverall: 6.0,
    ieltsEach: 5.5,
    minPercent: 55,
    maxBacklogs: 8,
    postStudyWork: "2 yrs APS (Master's)",
    intakes: "Sep, Jan",
    highlight: "Top business, AI & affordable public unis",
    servicePath: "/services/student-visa",
  },
];

// Official IELTS raw-score-to-band conversion (approximate standard tables out of 40)
export function rawListeningToBand(score) {
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 32) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 26) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 18) return 5.5;
  if (score >= 16) return 5.0;
  if (score >= 13) return 4.5;
  if (score >= 10) return 4.0;
  if (score >= 8) return 3.5;
  if (score >= 6) return 3.0;
  if (score >= 4) return 2.5;
  if (score >= 2) return 2.0;
  if (score === 1) return 1.0;
  return 0.0;
}

export function rawReadingAcademicToBand(score) {
  if (score >= 39) return 9.0;
  if (score >= 37) return 8.5;
  if (score >= 35) return 8.0;
  if (score >= 33) return 7.5;
  if (score >= 30) return 7.0;
  if (score >= 27) return 6.5;
  if (score >= 23) return 6.0;
  if (score >= 19) return 5.5;
  if (score >= 15) return 5.0;
  if (score >= 13) return 4.5;
  if (score >= 10) return 4.0;
  if (score >= 8) return 3.5;
  if (score >= 6) return 3.0;
  if (score >= 4) return 2.5;
  if (score >= 2) return 2.0;
  if (score === 1) return 1.0;
  return 0.0;
}

export function rawReadingGeneralToBand(score) {
  if (score >= 40) return 9.0;
  if (score >= 39) return 8.5;
  if (score >= 37) return 8.0;
  if (score >= 36) return 7.5;
  if (score >= 34) return 7.0;
  if (score >= 32) return 6.5;
  if (score >= 30) return 6.0;
  if (score >= 27) return 5.5;
  if (score >= 23) return 5.0;
  if (score >= 19) return 4.5;
  if (score >= 15) return 4.0;
  if (score >= 12) return 3.5;
  if (score >= 9) return 3.0;
  if (score >= 6) return 2.5;
  if (score >= 3) return 2.0;
  if (score >= 1) return 1.0;
  return 0.0;
}

// Exact official IELTS rounding: .25 rounds up to .5, .75 rounds up to next whole band
export function calculateOfficialIeltsBand(l, r, w, s) {
  const avg = (l + r + w + s) / 4;
  const whole = Math.floor(avg);
  const decimal = avg - whole;

  let rounded = whole;
  if (decimal >= 0.75) {
    rounded = whole + 1;
  } else if (decimal >= 0.25) {
    rounded = whole + 0.5;
  }

  return {
    average: Number(avg.toFixed(2)),
    overall: Math.min(9.0, rounded),
  };
}

export function getIeltsProfile(band) {
  if (band >= 8.5) return { cefr: "C2", label: "Expert User", color: "#059669" };
  if (band >= 7.5) return { cefr: "C1", label: "Very Good User", color: "#0d9488" };
  if (band >= 7.0) return { cefr: "C1", label: "Good User", color: "#0a3e97" };
  if (band >= 6.0) return { cefr: "B2", label: "Competent User", color: "#2563eb" };
  if (band >= 5.0) return { cefr: "B1", label: "Modest User", color: "#d97706" };
  if (band >= 4.0) return { cefr: "A2–B1", label: "Limited User", color: "#ea580c" };
  return { cefr: "A1–A2", label: "Foundation Level", color: "#dc2626" };
}

// Approximate conversions to IELTS equivalent for the Eligibility Checker
export function convertEnglishToIeltsEquivalent(testType, score) {
  if (testType === "none") return 0;
  if (testType === "ielts") return score;
  if (testType === "pte") {
    if (score >= 86) return 8.5;
    if (score >= 79) return 8.0;
    if (score >= 73) return 7.5;
    if (score >= 65) return 7.0;
    if (score >= 58) return 6.5;
    if (score >= 50) return 6.0;
    if (score >= 42) return 5.5;
    return 5.0;
  }
  if (testType === "toefl") {
    if (score >= 115) return 8.5;
    if (score >= 110) return 8.0;
    if (score >= 102) return 7.5;
    if (score >= 94) return 7.0;
    if (score >= 79) return 6.5;
    if (score >= 60) return 6.0;
    if (score >= 46) return 5.5;
    return 5.0;
  }
  if (testType === "duolingo") {
    if (score >= 145) return 8.0;
    if (score >= 130) return 7.5;
    if (score >= 120) return 7.0;
    if (score >= 110) return 6.5;
    if (score >= 100) return 6.0;
    if (score >= 85) return 5.5;
    return 5.0;
  }
  return 0;
}

export function formatInrLakhs(amount) {
  const lakhs = amount / 100000;
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(1)} L`;
}

export function formatInrExact(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatLocalCurrency(amount, symbol) {
  return `${symbol}${Math.round(amount).toLocaleString("en-US")}`;
}
