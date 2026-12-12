// Multinomial Naive Bayes text classifier, written from scratch.
const STOP = new Set("a an the is are was were be been and or of to in on at our my we i it its this that with from for has have had by as there very since".split(" "));

function tokens(text) {
  const w = text.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/)
    .filter(x => x && !STOP.has(x))
    .map(x => x.length > 4 ? x.replace(/(ing|ed|es|s)$/, "") : x);
  return w.concat(w.slice(1).map((x, i) => w[i] + "_" + x)); // words + word pairs
}

function train(data) {
  const m = { classes: {}, vocab: new Set(), docs: 0 };
  for (const [label, block] of Object.entries(data)) {
    const lines = block.split("\n").filter(Boolean);
    const c = m.classes[label] = { docs: lines.length, counts: {}, total: 0 };
    m.docs += lines.length;
    for (const line of lines) for (const t of tokens(line)) {
      c.counts[t] = (c.counts[t] || 0) + 1; c.total++; m.vocab.add(t);
    }
  }
  return m;
}

function classify(m, text) {
  const known = tokens(text).filter(t => m.vocab.has(t));
  const scores = Object.entries(m.classes).map(([label, c]) => {
    let s = Math.log(c.docs / m.docs);
    for (const t of known) s += Math.log(((c.counts[t] || 0) + 1) / (c.total + m.vocab.size));
    return [label, s];
  });
  const max = Math.max(...scores.map(x => x[1]));
  const exp = scores.map(([l, s]) => [l, Math.exp(s - max)]);
  const sum = exp.reduce((a, x) => a + x[1], 0);
  const ranked = exp.map(([label, p]) => ({ label, p: p / sum })).sort((a, b) => b.p - a.p);
  const words = [...new Set(known.filter(t => !t.includes("_")))];
  return { ranked, words, unsure: words.length === 0 || ranked[0].p < 0.5 };
}

const BASE = { "Sewage mixing": 80, "Illness reported": 80, "Contaminated water": 55, "No water supply": 45, "Pipe leak or damage": 35 };
const ALERTS = [
  [/child|kid|baby|school|student|elderly/i, 10, "children or elderly people mentioned"],
  [/hospital|cholera|typhoid|jaundice|hepatitis|outbreak/i, 15, "serious illness mentioned"],
  [/sewage|drain|toilet|gutter|sewer/i, 10, "possible faecal contamination"],
  [/many|several|village|colony|entire|whole/i, 5, "many people affected"]
];

function urgency(text, category) {
  let score = BASE[category]; const reasons = [];
  for (const [re, pts, why] of ALERTS) if (re.test(text)) { score += pts; reasons.push(why); }
  score = Math.min(score, 100);
  return { score, level: score >= 75 ? "High" : score >= 50 ? "Medium" : "Low", reasons };
}

const ADVICE = {
  "Sewage mixing": "Do not use this water for drinking or cooking, even after boiling. Use another safe source and inform the water authority today.",
  "Illness reported": "See a doctor or health centre quickly, especially for children and elderly people. Use ORS for diarrhoea and switch to a safe water source.",
  "Contaminated water": "Do not drink it until tested. Boiling kills germs but does not remove chemicals.",
  "Pipe leak or damage": "Report to the maintenance team. Store drinking water separately, as dirt can enter through damaged pipes.",
  "No water supply": "Request a tanker from the local body. Keep stored water covered."
};

// Limits from IS 10500:2012 (Indian drinking water standard).
function checkQuality({ ph, turbidity, tds, ecoli }) {
  const rows = [];
  const add = (name, value, status, note) => rows.push({ name, value, status, note });
  if (ph != null) add("pH", ph, ph >= 6.5 && ph <= 8.5 ? "ok" : "bad", "limit 6.5 to 8.5");
  if (turbidity != null) add("Turbidity (NTU)", turbidity, turbidity <= 1 ? "ok" : turbidity <= 5 ? "warn" : "bad", "acceptable 1, maximum 5");
  if (tds != null) add("TDS (mg/L)", tds, tds <= 500 ? "ok" : tds <= 2000 ? "warn" : "bad", "acceptable 500, maximum 2000");
  if (ecoli) add("E. coli", ecoli, ecoli === "absent" ? "ok" : "bad", "must not be detected in 100 mL");
  let verdict = "Enter at least one test value.", level = "none";
  if (rows.length) {
    if (rows.some(r => r.status === "bad")) { level = "bad"; verdict = "UNSAFE: do not drink this water."; }
    else if (rows.some(r => r.status === "warn")) { level = "warn"; verdict = "CAUTION: above the acceptable limit. Use only if no other source exists."; }
    else if (rows.length < 4) { level = "warn"; verdict = "INCOMPLETE: entered values are within limits, but not all four tests were done."; }
    else { level = "ok"; verdict = "These four values are within limits. Other contaminants were not tested."; }
  }
  return { rows, level, verdict };
}

if (typeof module !== "undefined") module.exports = { tokens, train, classify, urgency, checkQuality };
