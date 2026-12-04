# Brief 2 for Codex — integrate the labs + visual QA

Working directory `E:\Claude\semi-device-lab`. Great work on round 1. Do NOT commit.

## 1. index.html script list (your file)
Claude's animation files are (in load order): `js/anim/core.js`, `js/anim/physx.js`, then every `js/anim/labs-*.js` that exists (`labs-basics, labs-pn, labs-bjt, labs-mos, labs-scaling, labs-power, labs-opto, labs-memory, labs-reliab`), then `js/anim/api.js`. There is no `plot.js` and no `labs-ms.js` (metal–semiconductor labs live in `labs-pn.js`) — drop those two tags. Add `<link rel="stylesheet" href="css/anim.css">` after `css/style.css` (lab widget styles, Claude's file). Make sure the lab container gives the lab its full content width (labs are designed for ≥ 900 px wide, 460 px tall canvas + controls) and that `DevAnim.thumbnail` is used for library cards only if cheap (optional).

## 2. Visual QA of every lab (most important)
Open each topic that has a lab (`DevAnim.ids()`; currently ~44, more are being added — QA whatever exists) in Chrome at 1280×900 and at 1600×1000, zh and en. For each lab:
- screenshot the lab area to `docs/shots/<id>.png` (zh, 1280 wide);
- move every slider to min and max and click every choice button; watch the console;
- list concrete problems: overlapping/clipped text, labels outside panels, curves leaving the plot, unreadable contrast, animation that looks wrong or frozen, physics that looks wrong (wrong sign, wrong trend, numbers inconsistent with DevPhys or textbooks), captions that contradict the picture.

Write findings to `docs/REVIEW-codex-labs.md` as a table: id | severity (bug / layout / physics / nit) | what you saw (with slider settings) | suggested fix (file:line in `js/anim/*` if you can). Do not edit `js/anim/*` or `css/anim.css` — Claude owns them; Claude will fix from your list.

## 3. Tests
Keep `tests/phys.test.js` green; also run `tests/anim.smoke.js` (Claude's) and report its result.

Final reply: summary + counts of findings by severity.

## Resume note (round 2, restart)
Your previous run was interrupted. §1 (index.html/style.css edits) is already in the working tree and some screenshots already exist in `docs/shots/` — reuse them, do not redo finished work. 16 new labs were added in `js/anim/labs-scaling.js`; include them. Priority now: finish QA and WRITE `docs/REVIEW-codex-labs.md` early and incrementally (append rows as you go) so findings survive an interruption.
