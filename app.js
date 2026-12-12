const model = train(TRAIN);
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const tag = (cls, text) => `<span class="tag ${cls}">${text}</span>`;

const SAMPLES = [
  ["Gandhi Nagar", "Drain water is mixing with our tap water and many children are sick"],
  ["Gandhi Nagar", "Several people have vomiting and loose motion after drinking water"],
  ["Lake Road", "Tap water is brown and has a bad smell"],
  ["Market Street", "Main pipeline is broken and clean water is leaking on the road"],
  ["Hill Colony", "No water supply for three days"]
].map(([area, text]) => makeReport(area, text, true));

function makeReport(area, text, sample) {
  const c = classify(model, text);
  const category = c.unsure ? "Needs manual review" : c.ranked[0].label;
  const u = c.unsure ? { score: 50, level: "Medium", reasons: [] } : urgency(text, category);
  return { area, text, category, ...u, sample };
}

let reports = load();
function load() { try { return JSON.parse(localStorage.getItem("jal")) || SAMPLES.slice(); } catch { return SAMPLES.slice(); } }
function save() { try { localStorage.setItem("jal", JSON.stringify(reports)); } catch {} }

function draw() {
  const groups = {};
  for (const r of reports) {
    const k = r.area.trim().toLowerCase();
    (groups[k] = groups[k] || { name: r.area.trim(), list: [] }).list.push(r);
  }
  // Area risk = worst report, plus 5 for every further report (capped at 100).
  const areas = Object.values(groups).map(g => ({ name: g.name, n: g.list.length,
    risk: Math.min(100, Math.max(...g.list.map(r => r.score)) + 5 * (g.list.length - 1)) }))
    .sort((a, b) => b.risk - a.risk);
  $("stats").innerHTML = [["Total reports", reports.length], ["High urgency", reports.filter(r => r.level === "High").length], ["Areas affected", areas.length]]
    .map(([k, v]) => `<div class="card">${k}<b>${v}</b></div>`).join("");
  $("areas").innerHTML = areas.map(a => `<div>${esc(a.name)}: <b>${a.risk}/100</b> (${a.n} report${a.n > 1 ? "s" : ""})<div class="bar"><i style="width:${a.risk}%"></i></div></div>`).join("");
  $("rows").innerHTML = reports.slice().reverse().map(r => `<tr><td>${esc(r.area)}${r.sample ? ' <span class="muted">(sample)</span>' : ""}</td><td>${esc(r.text)}</td><td>${r.category}</td><td>${tag(r.level, r.level)}</td></tr>`).join("");
}

document.querySelectorAll("nav button").forEach(b => b.onclick = () => {
  document.querySelectorAll("nav button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll("section").forEach(s => s.hidden = s.id !== b.dataset.tab);
});

$("send").onclick = () => {
  const area = $("area").value.trim(), text = $("text").value.trim();
  if (!area || !text) { $("result").innerHTML = '<div class="card">Please enter both the area and the problem.</div>'; return; }
  const c = classify(model, text), r = makeReport(area, text, false);
  reports.push(r); save(); draw();
  const probs = c.ranked.slice(0, 3).map(x => `${x.label}: ${Math.round(x.p * 100)}%<div class="bar"><i style="width:${x.p * 100}%"></i></div>`).join("");
  $("result").innerHTML = `<div class="card"><h3>${r.category} ${tag(r.level, r.level + " urgency")}</h3>
    ${c.unsure ? "<p>The AI is not confident, so a person should review this report. If anyone is ill or the water looks or smells wrong, do not drink it.</p>"
      : `<p><b>What to do:</b> ${ADVICE[r.category]}</p>${probs}
         <p class="muted">Words used: ${c.words.join(", ")}${r.reasons.length ? " | Urgency raised by: " + r.reasons.join(", ") : ""}</p>`}
    <p class="muted">Saved to the dashboard in this browser.</p></div>`;
};

$("check").onclick = () => {
  const num = id => $(id).value === "" ? null : Number($(id).value);
  const q = checkQuality({ ph: num("ph"), turbidity: num("turbidity"), tds: num("tds"), ecoli: $("ecoli").value });
  const label = { ok: "Within limit", warn: "Above acceptable", bad: "Fails" };
  $("quality").innerHTML = `<div class="card"><h3 class="tag ${q.level}">${q.verdict}</h3>` + (q.rows.length ? `<table>${q.rows.map(r =>
    `<tr><td>${r.name}</td><td>${r.value}</td><td>${tag(r.status, label[r.status])}</td><td class="muted">${r.note}</td></tr>`).join("")}</table>` : "") + "</div>";
};

$("reset").onclick = () => { reports = SAMPLES.slice(); save(); draw(); };

const right = TEST.filter(([t, y]) => classify(model, t).ranked[0].label === y).length;
$("accuracy").innerHTML = `<b>Test result:</b> ${right} of ${TEST.length} unseen example sentences classified correctly (${Math.round(100 * right / TEST.length)}%). These are small, hand-written examples, so real-world accuracy is likely to be lower.`;
draw();
