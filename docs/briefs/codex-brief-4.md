# Codex brief — round 4: apply your text corrections

Your round-3 text review (`docs/REVIEW-codex-text.md`: 38 error, 91 imprecise, 3 style) is accepted. Please apply the corrections yourself.

## Where to edit

The topic text is generated. **Edit `docs/briefs/agy/out-*.json`** (Antigravity's batch outputs; each holds `topic.<id>.zh` and `.en`), then run `node docs/briefs/agy-assemble.js` to regenerate `data/text.zh.js` and `data/text.en.js`. Never hand-edit `data/text.*.js` — the next assemble would discard it. Edit the JSON with a Node script (parse → change → `JSON.stringify(j, null, 1)`), not by text replacement, so escaping stays right.

## Rules

- Fix every **error** and **imprecise** row; fix **style** rows if cheap. Change both zh and en whenever the fact is shared, and keep them consistent.
- Keep the schema the assembler checks (it prints "no schema problems"). Inline math is `$…$` in prose and in `vars[i][1]` (meaning); `equations[].tex` and `vars[i][0]`/`[2]` are bare TeX.
- Units in equations must work when the variable-table units are plugged in directly (your Hall and tunnelling findings): either state SI units consistently or add the explicit conversion factor.
- Where you found the **text** right and the **lab** wrong (e.g. lab numbers that disagree with the text), do not change the text to match the lab. List these in a new section "Lab-side items for Claude" at the end of `docs/REVIEW-codex-text.md`. Claude is concurrently fixing these labs: gate_leakage (normalisation), sram (read-disturb model and equal axis scale), zener (state label), diode_switching (solver), carrier_stats (N_v/n_i calibration), mos_cap (V_FB), hall_effect (signed readout), velocity_sat (E_sat naming), cfet (track-height slider), vt_rolloff/pin_diode/igbt (log slider end). Where your text finding concerns one of these, write the text to the correct physics and say in that section what number the lab should show.
- If DevPhys itself is wrong (e.g. the Si absorption calibration 26–60 % low at 800–1000 nm), fix `js/phys.js` (you own it), add a test in `tests/phys.test.js`, and note it in the review.
- Do not edit `js/anim/*`.

## Finish

1. `node docs/briefs/agy-assemble.js` → "89/89 … no schema problems".
2. `node tests/phys.test.js`, `node tests/anim.smoke.js`, `node tests/ui.smoke.js --browser` (Playwright/Chrome env as before) all pass.
3. In `docs/REVIEW-codex-text.md`, mark each row fixed / not fixed (with reason).
4. Last message: what you changed (counts), anything not fixed, and the lab-side list.
