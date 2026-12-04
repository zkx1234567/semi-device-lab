# DeviceLab 芯理 — Semiconductor Device Lab

[中文](README.md) · Sister project: [FabPath — Semiconductor Process Lab](https://github.com/zkx1234567/semi-process-lab) · **Live demo: <https://zkx1234567.github.io/semi-device-lab/>**

**DeviceLab** is a static, offline-capable interactive lab for learning semiconductor **devices**. FabPath shows how chips are made; DeviceLab explains why the devices behave as they do. It runs from band theory and carrier statistics through pn junctions, BJTs and MOSFETs to FinFET/GAA, power and wide-bandgap devices, optoelectronics, memories and reliability. Every device, principle and effect comes with a **live animation you can tune**, **equations with every variable defined**, and a **plain-language explanation**. The aim is to stay accessible without losing rigour.

![screenshot](docs/screenshot.png)

## Features

- **89 topics in 10 categories**: semiconductor physics (14) · pn junctions & diodes (9) · metal–semiconductor & heterojunctions (4) · BJTs (7) · MOS & MOSFETs (11) · short-channel effects & advanced transistors (16) · power & wide-bandgap (8) · optoelectronics (7) · memory (7) · reliability & parasitics (7).
- **89 interactive labs, one per topic**: drag the doping, bias, temperature, gate-length or wavelength sliders and the band diagrams, I–V/C–V curves, carrier and photon animations and numeric readouts all recompute together. The readouts and the picture come from the same model; nothing is a canned clip. Examples:
  - the pn junction's depletion width, built-in field and quasi-Fermi levels as you change the bias;
  - a MOSFET going through accumulation, depletion and inversion, with subthreshold swing, DIBL and V_T roll-off changing with channel length;
  - a rate-equation laser diode, where carrier density clamps above threshold while photon number grows linearly;
  - SRAM butterfly curves and static noise margin, Fowler–Nordheim programming of flash, and TDDB percolation with Weibull statistics.
- **Structured explanations** for each topic: summary, physical principle, key equations (each variable with its meaning and unit), derivation, analogy, worked example, typical magnitudes, misconceptions, history, applications and a quiz.
- **Rigour rules**: units are cm, eV, V, K and cm⁻³ throughout. Constants and material parameters live in `js/phys.js`, and unit tests check them (Si nᵢ at 300 K, built-in potential, the 60 mV/decade ideal diode slope…). Where a model is an approximation, the text says when it holds.
- **Bilingual, no dependencies, works offline**: switch between 中文 and English in one click, or open the English UI with `?lang=en`. The site is plain HTML/JS with no build step: double-click `index.html` to run it.

## Quick start

Clone the repo and open `index.html`, or run the no-cache static server:

```bash
python dev/serve.py
```

To browse all 89 labs on one page, open `dev/gallery.html`.

Tests (Node.js 18+):

```bash
node tests/phys.test.js      # physics formulas and constants
node tests/anim.smoke.js     # model / draw / readout smoke test for all 89 labs
node tests/ui.smoke.js       # catalog, link and export checks; add --browser for Chromium UI tests (needs Playwright)
```

## Layout

| Path | Contents |
|---|---|
| `data/catalog.js` | categories and topics |
| `data/text.zh.js`, `data/text.en.js` | topic explanations (Chinese / English) |
| `js/phys.js` | `DevPhys`: constants, material data and device-physics formulas |
| `js/anim/` | `DevAnim`: drawing core plus the 89 labs, one file per category group |
| `js/math.js` | equation rendering (uses KaTeX if present, otherwise a built-in fallback) |
| `js/app.js`, `css/` | user interface |
| `docs/ARCHITECTURE.md` | architecture and collaboration contract |

## How it was built

Three AI agents built the project, splitting the work along the interface contract in `docs/ARCHITECTURE.md`:

- **Claude** (Anthropic): overall architecture, all 89 interactive labs, and final editing.
- **Codex** (OpenAI): the `DevPhys` physics engine, the UI, and visual QA in a browser (reviews in `docs/REVIEW-codex*.md`).
- **Antigravity** (Google Gemini): the Chinese and English topic text, equations and quizzes.

## License

[MIT](LICENSE)
