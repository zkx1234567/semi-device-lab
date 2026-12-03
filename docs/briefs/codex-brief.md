# Brief for Codex — DeviceLab physics core + UI

You are one of three collaborators building **芯理 DeviceLab**, a bilingual (中文 / English) teaching web app on **semiconductor device physics**: every device, principle and effect is explained with live interactive animations, equations and plain-language text — accessible but rigorous. It is the sister project of FabPath (`E:\Claude\semi-process-lab`, read its `js/app.js` / `css/style.css` for the house style: dark theme, library left, detail right; reuse ideas, not files).

Working directory: `E:\Claude\semi-device-lab` (a git repo; do NOT commit — Claude commits).

READ FIRST: `docs/ARCHITECTURE.md` (the contract) and `data/catalog.js` (89 topic ids — do not rename/add ids; if you think one is missing or wrong, write it in `docs/REVIEW-codex.md`).

Claude writes the animations (`js/anim/*`, being written in parallel — your UI must work when `window.DevAnim` is missing or `DevAnim.has(id)` is false: show a tasteful placeholder). Antigravity writes the text (`data/text.zh.js`, `data/text.en.js`, arriving later — fall back gracefully: "讲解撰写中 / text pending").

## You own (create/edit only these)
- `js/phys.js` — `window.DevPhys` (+ `module.exports`)
- `tests/phys.test.js` — run with `C:\Users\sefaf\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe tests/phys.test.js` (no npm deps, `node:assert`)
- `js/math.js` — `window.DevMath`
- `index.html`, `css/style.css`, `js/app.js`, `js/ui-strings.js`
- `dev/serve.py` (no-cache static server, port arg, like FabPath's), `tests/ui.smoke.js` (optional: load catalog+phys+math in node / jsdom-free checks)
- `docs/REVIEW-codex.md`

## 1. DevPhys — the most important part (rigour lives here)

Implement every function listed in ARCHITECTURE §3 with the units and constants of §2. Claude's animations call these live on every slider move, so: fast (each call < 1 ms except profile/vtc/cv which may take a few ms with ≤ 400 points), pure, never NaN/Infinity (clamp / log-space), sensible defaults (Si, 300 K, Na = 1e16, etc.). Document every model in a comment: name, equation, validity range, source (Sze & Ng 3rd ed. chapter, Pierret, Taur & Ning, Baliga, Ioffe NSM).

Materials: si, ge, gaas, gan, sic4h, inp (+ dielectrics sio2 εr 3.9, si3n4 7.5, hfo2 ~22): Eg(T) Varshni, χ, εr, mn*, mp* (DOS masses), Nc/Nv ∝ T^1.5, ni, low-field mobilities + Caughey–Thomas params, vsat, critical field / Chynoweth impact ionization coefficients, donor/acceptor ionisation energies (P 45 meV, B 45 meV, As 54 meV in Si…), thermal conductivity.

Required behaviours (each gets at least one test against a textbook number, with tolerance):
- Si 300 K: ni within 9.0e9–1.1e10; Eg = 1.12 ± 0.01; Nc ≈ 2.8–3.2e19, Nv ≈ 1.0–1.9e19.
- equilibrium: Nd = 1e16 Si 300 K → n ≈ 1e16, EF–Ei ≈ 0.35–0.36 eV; freeze-out at 50 K gives incomplete ionisation (< 50 %); intrinsic at 700 K for Nd = 1e14 (n ≈ ni).
- mobility: Si electrons low doping ≈ 1350–1450, at 1e18 ≈ 250–350; holes low doping ≈ 450–500.
- vdrift: saturates near 1e7 cm/s for Si electrons at 1e5 V/cm.
- pn.eq: Si Na = 1e17, Nd = 1e16 → Vbi ≈ 0.75–0.78 V, W ≈ 0.30–0.34 µm; charge balance Na·xp = Nd·xn exactly.
- pn.iv: ideal slope 60 mV/dec at 300 K; with SCR recombination slope tends to 120 mV/dec at low bias; breakdown reverse current blows up near BV.
- pn.breakdown: one-sided Si abrupt Nd = 1e16 → BV ≈ 50–65 V; 1e17 → ≈ 10–15 V (Sze Fig.); and a Zener-dominated flag for BV < ~4.5 Eg/q.
- schottky: Si n-type with φB = 0.7 eV → J0 ≈ A*T² e^(−φB/kT), A* = 112 A/cm²K² (Si electrons, ⟨111⟩-ish typical 110–120).
- tunnel.rect: transmission → 1 above barrier with resonances; e^(−2κd) asymptote.
- mos.surface / cv: flat band at Vg = Vfb (psis ≈ 0); strong inversion at psis ≈ 2φF; HF C–V minimum = series Cox–Cdmax; LF returns to Cox in inversion. tox = 10 nm, Na = 1e17, n+ poly gate: Vt ≈ 0.5–0.9 V.
- mosfet.id: continuous with continuous first derivative across Vt and Vdsat; subthreshold swing ≈ 60–100 mV/dec; Id ∝ (Vgs−Vt)² long-channel, ≈ linear when velocity-saturated; DIBL shifts Vt by −η·Vds.
- bjt.ic: β = Ic/Ib ≈ BF in mid-range, falls at high current (IKF) and low current; Early slope Ic/(Vce+VAF).
- cmos.vtc: symmetric devices → switching point Vdd/2; gain > 10 at the midpoint.
- solar: Si cell Jsc = 40 mA/cm², J0 = 1e-12 A/cm² → Voc ≈ 0.6–0.65 V, FF ≈ 0.8–0.85.
- bands.kp: Kronig–Penney gives allowed bands separated by gaps at k = nπ/a.
- every function: random-ish parameter sweep → finite outputs.

## 2. UI (`index.html`, `css/style.css`, `js/app.js`, `js/ui-strings.js`, `js/math.js`)

Follow ARCHITECTURE §6. Specifics:
- Library panel: group by category (catalog colours) / by year (timeline) / by learning path (topological order of `pre`, then level). Search matches zh+en names and ids. Each item: name, year, kind chip (概念 / 器件 / 效应), level dots. Hash routing `#/topic/<id>`; back/forward work.
- Topic page sections in this order: header (name, cat, kind, year, level) → interactive lab container (`div.lab`, min-height ~420 px, `DevAnim.createLab(el, id, {lang})`, destroy on navigate/lang change) → summary → analogy card ("通俗理解 / Intuition") → principle paragraphs → equation cards (display math + "含义 / Meaning" + variable table: symbol | meaning | unit) → derivation (collapsible `<details>`) → worked example → typical numbers → history & applications (two cards) → misconceptions (warning-style list) → quiz (click an option → mark right/wrong, show explanation; no score persistence needed) → "先读 / Read first" and "相关 / Related" chips.
- Home page (no topic selected): short intro, category cards with counts + one-line intro from `DevText.<lang>.cat`, a "推荐学习路线 / Suggested path" strip (pn_equilibrium → pn_iv → mos_cap → mosfet_iv → dibl → finfet …).
- `js/math.js`: `DevMath.render(tex, el, {display})` uses `window.katex.render` when present (throwOnError false); otherwise a built-in fallback converting a practical LaTeX subset to HTML: `^{}`/`_{}`/single-char scripts, `\frac{}{}` (stacked), `\sqrt{}`, `\left( \right)`, Greek letters, `\cdot \times \approx \le \ge \ne \propto \infty \partial \nabla \int \sum \exp \ln \log \sin`, `\mathrm{}`, `\text{}`, `\,` spacing, `\hbar`, `\varepsilon`, `\Delta`, accents `\bar{}` `\hat{}`. `DevMath.renderInline(text, el)` splits on `$...$` (and `\$` escape) and renders the math parts inline, text parts as text (no innerHTML of untrusted text).
- zh/en toggle (`?lang=en` / `#lang` / localStorage), footer credits "动画 Claude · 代码 Codex · 文字 Antigravity", MIT. No CDNs, no frameworks, vanilla JS, works from file://. Responsive ≥ 1280 px primary, usable at 768 px.
- Add `dev/serve.py` (copy the idea of FabPath's, default port 8941).

## Process
- Only touch your files. Comments in English.
- Run `tests/phys.test.js` until green; print a summary table of the textbook checks.
- At the end write `docs/REVIEW-codex.md`: what you built, every model with its validity range, numbers vs textbook, anything you want Claude (animation) or Antigravity (text) to know — e.g. which DevPhys functions are best for which topic id.
- Final reply: short summary of files and test results.
