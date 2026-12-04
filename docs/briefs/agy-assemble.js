// Assemble Antigravity batch outputs (docs/briefs/agy/out-*.json) into data/text.zh.js and data/text.en.js.
// Validates the §5 schema and reports problems; run from repo root: node docs/briefs/agy-assemble.js
const fs = require('fs');
const cat = require('../../data/catalog.js');
const DIR = 'docs/briefs/agy';
const out = { zh: { topic: {}, cat: {} }, en: { topic: {}, cat: {} } };
const problems = [];
for (const f of fs.readdirSync(DIR).filter((f) => /^out-\d+\.json$/.test(f)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)))) {
  const j = JSON.parse(fs.readFileSync(`${DIR}/${f}`, 'utf8'));
  if (j.topic && j.topic.cat && !cat.byId.cat) { j.cat = Object.assign({}, j.topic.cat, j.cat || {}); delete j.topic.cat; }  // misplaced block
  for (const id in j.topic || {}) {
    if (!cat.byId[id]) { problems.push(`${f}: unknown id ${id}`); continue; }
    for (const L of ['zh', 'en']) out[L].topic[id] = j.topic[id][L];
  }
  for (const c in j.cat || {}) for (const L of ['zh', 'en']) out[L].cat[c] = j.cat[c][L];
}
const ARR = { principle: [2, 6], equations: [1, 7], derivation: [0, 10], misconceptions: [1, 5], quiz: [1, 4] };
const STR = ['summary', 'analogy', 'example', 'numbers', 'history', 'applications'];
for (const L of ['zh', 'en']) for (const id in out[L].topic) {
  const t = out[L].topic[id];
  STR.forEach((k) => { if (typeof t[k] !== 'string' || !t[k].trim()) problems.push(`${L}/${id}: missing ${k}`); });
  for (const k in ARR) { const a = t[k]; if (!Array.isArray(a) || a.length < ARR[k][0] || a.length > ARR[k][1]) problems.push(`${L}/${id}: ${k} length ${Array.isArray(a) ? a.length : typeof a}`); }
  (t.equations || []).forEach((e, i) => { if (!e.tex || !e.name || !Array.isArray(e.vars)) problems.push(`${L}/${id}: equation ${i} incomplete`); if (/\$/.test(e.tex || '')) problems.push(`${L}/${id}: equation ${i} tex contains $`); });
  (t.quiz || []).forEach((q, i) => { if (!Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4)) problems.push(`${L}/${id}: quiz ${i} malformed`); });
  // unbalanced inline math
  const prose = [t.summary, t.analogy, t.example, t.numbers, ...(t.principle || []), ...(t.derivation || []), ...(t.misconceptions || [])].join(' ');
  if (((prose.replace(/\\\$/g, '').match(/\$/g) || []).length) % 2) problems.push(`${L}/${id}: odd number of $ in prose`);
}
const missing = cat.TOPICS.filter((t) => !out.zh.topic[t.id]).map((t) => t.id);
const header = (L) => `/* 芯理 DeviceLab — topic text (${L === 'zh' ? '中文' : 'English'}). Author: Antigravity (Google Gemini); assembled by docs/briefs/agy-assemble.js. */\n`;
for (const L of ['zh', 'en']) fs.writeFileSync(`data/text.${L}.js`, `${header(L)}window.DevText = window.DevText || {};\nwindow.DevText.${L} = ${JSON.stringify(out[L], null, 1)};\n`);
console.log(`topics: ${Object.keys(out.zh.topic).length}/${cat.TOPICS.length}; cats: ${Object.keys(out.zh.cat).length}/${cat.CATEGORIES.length}`);
if (missing.length) console.log('missing:', missing.join(' '));
console.log(problems.length ? 'problems:\n  ' + problems.join('\n  ') : 'no schema problems');
