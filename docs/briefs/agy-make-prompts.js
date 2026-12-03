// Builds one prompt per batch for Antigravity (text writer). Run from repo root.
const cat = require('../../data/catalog.js');
const fs = require('fs');
fs.mkdirSync('docs/briefs/agy', { recursive: true });
const SIZE = 5;
const batches = [];
for (const c of cat.CATEGORIES) {
  const items = cat.TOPICS.filter((t) => t.cat === c.id);
  for (let i = 0; i < items.length; i += SIZE) batches.push({ cats: i === 0 ? [c] : [], items: items.slice(i, i + SIZE) });
}
const KIND = { concept: 'concept (basic physics)', device: 'device', effect: 'effect (non-ideal / parasitic phenomenon)' };
batches.forEach((b, i) => {
  const list = b.items.map((t) => `- id: ${t.id} | ${t.name.zh} / ${t.name.en} | ${KIND[t.kind]} | ~${t.year} | level ${t.level} (1 intro, 2 undergraduate core, 3 advanced) | read-first: ${t.pre.join(', ') || '—'}`).join('\n');
  const cats = b.cats.map((c) => `- ${c.id}: ${c.name.zh} / ${c.name.en}`).join('\n');
  const prompt = `You are the technical writer of "芯理 DeviceLab", a bilingual teaching web app on semiconductor DEVICE physics (sister of the process app "FabPath 芯路"). Audience: undergraduates and engineers new to devices. Goal: 通俗易懂而且不失严谨 — accessible yet rigorous. Each topic page also has a live interactive animation (sliders for doping, bias, temperature…), so the text should explain what the learner will see when they move those knobs.

Rules for content:
- Textbook-correct (Sze & Ng "Physics of Semiconductor Devices", Pierret, Neamen, Taur & Ning, Baliga; Chinese: 刘恩科《半导体物理学》, 施敏《半导体器件物理》). Real numbers with units; Si at 300 K unless stated (Eg 1.12 eV, ni ≈ 1×10¹⁰ cm⁻³ textbook value — mention the modern 9.65×10⁹ where relevant, εr 11.7).
- State approximations explicitly (depletion approximation, Boltzmann statistics, low injection, long channel, abrupt junction…).
- Analogy: everyday picture, then say where the analogy breaks.
- Chinese: natural professional Simplified Chinese with standard textbook terms, English abbreviations in parentheses where customary. English: natural technical English. Same facts, each reads natively (not word-for-word).
- Math: LaTeX that KaTeX can render. In prose, inline math is wrapped in $...$. Equation "tex" fields are bare LaTeX (no $). Variable symbols in "vars" are bare LaTeX too.

Write entries for these topics:
${list}
${cats ? `\nAnd a 2-3 sentence introduction for these categories:\n${cats}\n` : ''}
OUTPUT: ONLY one JSON object, no markdown fences, no commentary, exactly this shape:
{"topic":{"<id>":{"zh":{ENTRY},"en":{ENTRY}}, ...}${cats ? ', "cat":{"<catid>":{"zh":"...","en":"..."}}' : ''}}
where ENTRY = {
 "summary": one sentence,
 "analogy": 2-4 sentences everyday intuition + where it fails,
 "principle": [2-5 paragraphs, rigorous mechanism, may use $...$],
 "equations": [2-6 of {"name": short name, "tex": LaTeX, "meaning": what it says + validity conditions, "vars": [["symbol","meaning","unit"], ...]}],
 "derivation": [3-8 steps from basic equations to the key result, may use $...$] (use [] for purely descriptive topics),
 "example": a worked numerical example with concrete inputs, intermediate steps and the result with units,
 "numbers": typical values / orders of magnitude in one or two lines,
 "history": 2-3 sentences (who, when, why it mattered),
 "applications": 1-2 sentences,
 "misconceptions": [2-4 common misconceptions, each stated and corrected],
 "quiz": [2-3 of {"q": question, "options": [4 strings], "answer": index 0-3, "explain": why}]
}
JSON escaping: every LaTeX backslash must be doubled inside JSON strings (write \\\\frac, \\\\ln, \\\\varepsilon …). Straight double quotes; escape inner quotes. Every id listed must be present with both zh and en.`;
  fs.writeFileSync(`docs/briefs/agy/prompt-${i}.txt`, prompt);
  console.log(i, b.items.map((t) => t.id).join(' '));
});
fs.writeFileSync('docs/briefs/agy/batches.json', JSON.stringify(batches.map((b) => b.items.map((t) => t.id))));
