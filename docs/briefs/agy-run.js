// Runs Antigravity on every docs/briefs/agy/prompt-<i>.txt (3 at a time), keeps outputs that parse as JSON.
// Usage: node docs/briefs/agy-run.js [i,j,...]   (default: all prompts whose out-<i>.json is missing or invalid)
const fs = require('fs');
const { spawn } = require('child_process');
const AGY = 'C:\\Users\\sefaf\\AppData\\Local\\agy\\bin\\agy.exe';
const DIR = 'docs/briefs/agy';
const CONC = 3, TRIES = 3;

function parseOut(txt) {
  let s = txt.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b < 0) throw new Error('no JSON object');
  return JSON.parse(s.slice(a, b + 1));
}
function valid(i) {
  try { const j = parseOut(fs.readFileSync(`${DIR}/out-${i}.json`, 'utf8')); return !!j.topic; } catch (e) { return false; }
}
function runOne(i, attempt) {
  return new Promise((resolve) => {
    const prompt = fs.readFileSync(`${DIR}/prompt-${i}.txt`, 'utf8');
    const p = spawn(AGY, ['-p', prompt, '--model', 'gemini-4-neon-high', '--print-timeout', '0s'], { windowsHide: true });
    let out = '', err = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    p.on('close', (code) => {
      fs.writeFileSync(`${DIR}/err-${i}.txt`, err);
      try {
        const j = parseOut(out);
        const want = JSON.parse(fs.readFileSync(`${DIR}/batches.json`, 'utf8'))[i];
        const miss = want.filter((id) => !(j.topic && j.topic[id] && j.topic[id].zh && j.topic[id].en));
        if (miss.length) throw new Error('missing ' + miss.join(','));
        fs.writeFileSync(`${DIR}/out-${i}.json`, JSON.stringify(j, null, 1));
        console.log(`batch ${i} ok (attempt ${attempt})`);
        resolve(true);
      } catch (e) {
        fs.writeFileSync(`${DIR}/raw-${i}-${attempt}.txt`, out);
        console.log(`batch ${i} attempt ${attempt} failed: code ${code} ${e.message}`);
        resolve(attempt < TRIES ? runOne(i, attempt + 1) : false);
      }
    });
  });
}
(async () => {
  const n = JSON.parse(fs.readFileSync(`${DIR}/batches.json`, 'utf8')).length;
  let todo = process.argv[2] ? process.argv[2].split(',').map(Number) : [...Array(n).keys()].filter((i) => !valid(i));
  console.log('todo', todo.join(' '));
  const q = todo.slice();
  await Promise.all([...Array(CONC)].map(async () => { while (q.length) await runOne(q.shift(), 1); }));
  console.log('done; still invalid:', [...Array(n).keys()].filter((i) => !valid(i)).join(' ') || 'none');
})();
