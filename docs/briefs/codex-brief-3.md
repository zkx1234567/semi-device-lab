# Codex brief — round 3: verify Antigravity's text, re-QA changed labs

Repo: E:\Claude\semi-device-lab (static site, read docs/ARCHITECTURE.md first). You own `js/phys.js`, the UI and QA. Do **not** edit `js/anim/*` or `data/text.*.js` yourself — report findings; Claude fixes them.

## 1. Fact-check the topic text (main task)

`data/text.zh.js` and `data/text.en.js` (written by Antigravity, 89 topics) are now complete. For every topic, check:

- **Equations** (`equations[].tex`, `vars`): correct physics, correct signs and factors, units in `vars[i][2]` consistent with the equation and with the cm/eV/V/K/cm⁻³ convention.
- **Worked example** (`example`) and **typical numbers** (`numbers`): recompute every number. Use `DevPhys` (`js/phys.js`) where it has the model; otherwise compute by hand or in a short Node script. Flag a number if it is off by more than ~5 % or if its assumptions are inconsistent (e.g. different nᵢ in one example).
- **Consistency with the lab**: the topic's lab (`DevLabs.LABS[id].model(defaults)`) shows numbers too. If text and lab disagree for the same parameters, say which is right.
- **zh vs en**: same numbers and equations in both languages.
- **Quiz**: the marked answer is actually correct and unambiguous.

Write findings to `docs/REVIEW-codex-text.md` **incrementally** (append as you go so work survives an interruption): one row per finding — topic id, lang (zh/en/both), field path (e.g. `equations[2].tex`, `example`), what is wrong, the correct value or wording, severity (error / imprecise / style). End with a coverage list showing every topic id checked.

## 2. Re-QA the labs Claude changed after your round-2 review

Labs changed since your round 2: all labs in `js/anim/labs-scaling.js` (gaa isometric fit especially), `hall_effect`, `carrier_stats`, `drift_mobility`, `diffusion_einstein`, `zener`, `pn_equilibrium`, `diode_switching`, `schottky`, `bjt_basic`, `mos_cap`, `mosfet_iv`, `jfet_mesfet`, `subthreshold`, `sram`, `latchup`, `bti`, `noise`. Core plot change: off-scale dots/lines/labels are now clamped to the plot edge with arrows. Check each at default settings and at slider extremes, 1440 and 768 px widths, zh and en. Append findings to `docs/REVIEW-codex-labs.md` under a new heading "Round 3", same table format; mark round-2 findings that are now fixed.

Tooling: Playwright is at `<codex node runtime>/node_modules/playwright`; Chrome at `C:/Program Files/Google/Chrome/Application/chrome.exe`. Tests: `node tests/phys.test.js`, `node tests/anim.smoke.js`, `DEVICELAB_PLAYWRIGHT=… DEVICELAB_CHROME=… node tests/ui.smoke.js --browser` — all must still pass. Save screenshots of problems to `docs/shots/r3-<id>.png`.

Finish with a short summary in your last message: counts by severity, and the top 10 most important findings.
