// Run with: node test.js
const assert = require("assert");
const { TRAIN, TEST } = require("./data.js");
const { train, classify, urgency, checkQuality } = require("./model.js");
const m = train(TRAIN);
let right = 0;
for (const [text, label] of TEST) {
  const got = classify(m, text).ranked[0].label;
  if (got === label) right++; else console.log(`miss: "${text}" -> ${got} (expected ${label})`);
}
console.log(`Accuracy on held-out examples: ${right}/${TEST.length}`);
assert(classify(m, "xyz qqq").unsure);
assert.strictEqual(urgency("sewage in tap, children sick", "Sewage mixing").level, "High");
assert.strictEqual(checkQuality({ ph: 7, turbidity: 0.5, tds: 300, ecoli: "present" }).level, "bad");
assert.strictEqual(checkQuality({ ph: 7, turbidity: null, tds: null, ecoli: "" }).level, "warn");
assert.strictEqual(checkQuality({ ph: 7, turbidity: 1, tds: 500, ecoli: "absent" }).level, "ok");
console.log("All checks passed");
