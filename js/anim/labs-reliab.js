/* 芯理 DeviceLab — labs: reliability & noise (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, clamp, tr } = U;
  const kB = 8.617e-5;
  const yrs = (s) => s / 3.156e7;
  const fmtT = (s) => (s < 60 ? s.toPrecision(2) + ' s' : s < 3600 ? (s / 60).toPrecision(2) + ' min' : s < 86400 ? (s / 3600).toPrecision(2) + ' h' : s < 3.156e7 ? (s / 86400).toPrecision(2) + ' d' : yrs(s).toPrecision(2) + tr(' 年', ' yr'));

  /* ───── hot_carrier ───── */
  L.define('hot_carrier', {
    params: [
      { k: 'Vds', zh: 'V_DS（应力）', en: 'V_DS (stress)', min: 0.8, max: 3, step: 0.02, def: 1.8, unit: 'V' },
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 30, max: 250, step: 1, def: 60, unit: 'nm' },
    ],
    choices: [{ k: 'ldd', zh: '漏端结构', en: 'Drain engineering', opts: [['abrupt', '突变结', 'abrupt junction'], ['ldd', 'LDD 轻掺杂漏', 'LDD (lightly doped drain)']] }],
    model(P) {
      const l = 10 * (P.ldd === 'ldd' ? 1.8 : 1);   // characteristic length of the pinch-off region (nm)
      const Vdsat = 0.4;
      const Em = (V) => (V - Vdsat) / (l * 1e-7);    // peak lateral field (V/cm)
      const phiIt = 3.7, lam = 7.8e-7;               // Si/SiO₂ bond-breaking energy (eV), hot-electron mean free path (cm)
      const ratio = (V) => Math.exp(-phiIt / (lam * Em(V)));   // Isub/Id ∝ exp(−φ_i/qλE_m) (lucky-electron, Hu 1985)
      const life = (V) => Math.pow(Math.max(1e-30, ratio(V)), -2.9);   // τ ∝ (I_sub/I_d)^−m, m ≈ 2.9
      const norm = life(1.8) / (10 * 3.156e7) * (P.ldd === 'ldd' ? 1 : 1);
      return { Em, ratio, l, life: (V) => life(V) / norm * (P.L / 60) ** 0.5 * (P.ldd === 'ldd' ? 30 : 1) };
    },
    init(S) { S.e = []; },
    step(S, dt, P, M) { if (S.R() < dt * 18) S.e.push({ u: 0, y: S.R(), hot: S.R() < clamp(M.Em(P.Vds) / 6e5, 0.02, 0.9) }); S.e.forEach((e) => { e.u += dt * 0.6; }); S.e = S.e.filter((e) => e.u < 1.25); },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.52);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('漏端夹断区的高电场把电子加热成“热载流子”', 'The high field in the drain pinch-off region heats electrons into "hot carriers"'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, top = r.y + 110;
      g.rect(x0, top, x1 - x0, r.h - 160, COL.p); g.rect(x0, top, 70, 30, COL.n); g.rect(x1 - 70, top, 70, 30, COL.n);
      if (P.ldd === 'ldd') g.rect(x1 - 110, top, 40, 14, '#4a6a9a');
      g.rect(x0 + 60, top - 10, x1 - x0 - 120, 10, COL.ox); g.rect(x0 + 60, top - 40, x1 - x0 - 120, 30, '#5b6573'); g.text('G', (x0 + x1) / 2, top - 25, { align: 'center', bold: true });
      const xp = x1 - 70 - (P.ldd === 'ldd' ? 40 : 0) - 40;
      g.rect(xp, top, x1 - 70 - xp, 40, 'rgba(255,166,87,0.2)'); g.text(tr('夹断区 高场', 'pinch-off, high field'), xp, top + 54, { size: 10, color: COL.a3 });
      let traps = 0;
      S.e.forEach((e) => {
        const x = x0 + 70 + e.u * (x1 - x0 - 140), y = top + 4;
        if (e.u < 0.75 || !e.hot) { g.electron(Math.min(x, x1 - 70), y + e.y * 6, 3); return; }
        const k = (e.u - 0.75) / 0.5;
        if (e.y < 0.35) { g.electron(xp + 20, top - 2 - k * 6, 3.4); g.ctx.fillStyle = COL.h; g.ctx.fillRect(xp + 14, top - 10, 12, 3); traps++; }
        else { g.electron(xp + 20 + k * 20, y + 4, 3); g.hole(xp + 20, y + 10 + k * 60, 3); }
      });
      g.text(tr('① 撞击电离：电子-空穴对；空穴流入衬底 → I_sub', '① impact ionisation: e-h pairs; holes flow to the body → I_sub'), r.x + 16, r.y + 34, { size: 11 });
      g.text(tr('② 部分电子越过 Si/SiO₂ 势垒，打断 Si–H 键产生界面态', '② some electrons cross the Si/SiO₂ barrier and break Si–H bonds → interface traps'), r.x + 16, r.y + 54, { size: 11 });
      g.text(tr(`峰值横向电场 ℰ_m ≈ (V_DS − V_Dsat)/l = ${sci(M.Em(P.Vds), 2)} V/cm`, `peak lateral field ℰ_m ≈ (V_DS − V_Dsat)/l = ${sci(M.Em(P.Vds), 2)} V/cm`), r.x + r.w / 2, r.y + r.h - 34, { size: 11.5, align: 'center', color: COL.ef });
      g.text(tr(`I_sub/I_D ≈ ${sci(M.ratio(P.Vds), 2)}`, `I_sub/I_D ≈ ${sci(M.ratio(P.Vds), 2)}`), r.x + r.w / 2, r.y + r.h - 14, { size: 11.5, align: 'center' });
      const ih = Math.round((hh - 18) / 2);
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0.8, 3], y: [1e-12, 1e-1], logy: true, title: tr('衬底电流比 I_sub/I_D：热载流子的“温度计”', 'I_sub/I_D: the hot-carrier thermometer'), xl: 'V_DS (V)', yl: 'I_sub/I_D', ny: 5 });
      Pr.fn(M.ratio, COL.a3, 2.5); Pr.dot(P.Vds, M.ratio(P.Vds), COL.ef);
      const Pl = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [0.8, 3], y: [1, 1e15], logy: true, title: tr('寿命 τ ∝ (I_sub/I_D)^−2.9（示意，按 1.8 V 下 10 年归一）', 'Lifetime τ ∝ (I_sub/I_D)^−2.9 (illustrative, 10 yr at 1.8 V)'), xl: 'V_DS (V)', yl: 'τ (s)', ny: 5 });
      Pl.fn(M.life, COL.a1, 2.5); Pl.hline(3.156e8, COL.dim, [3, 3], tr('10 年', '10 yr')); Pl.dot(P.Vds, M.life(P.Vds), COL.ef);
    },
    caption(P, M) {
      return [`载流子在漏端高场区获得的能量远高于晶格热能。少数“幸运电子”能量超过 ~3.1 eV（Si/SiO₂ 势垒）或 ~3.7 eV（断 Si–H 键），注入氧化层或产生界面态，使 V_T 上升、跨导下降。退化速率与衬底电流指数相关，寿命对 V_DS 极其敏感（当前 ${fmtT(M.life(P.Vds))}）。LDD 把漏端掺杂梯度拉缓、降低峰值电场；降低 V_DD 是最有效的办法。`,
        `Carriers in the drain high-field region gain energy far above the lattice temperature. A few "lucky electrons" exceed ~3.1 eV (the Si/SiO₂ barrier) or ~3.7 eV (to break Si–H bonds), get injected into the oxide or create interface traps, raising V_T and cutting transconductance. Degradation tracks substrate current exponentially, so lifetime is extremely sensitive to V_DS (now ${fmtT(M.life(P.Vds))}). LDD grades the drain doping to lower the peak field; lowering V_DD is the most effective cure.`];
    },
  });

  /* ───── bti ───── */
  L.define('bti', {
    params: [
      { k: 'Eox', zh: '氧化层电场', en: 'Oxide field', min: 4, max: 12, step: 0.1, def: 8, unit: 'MV/cm' },
      { k: 'T', zh: '温度', en: 'Temperature', min: 25, max: 150, step: 1, def: 125, unit: '°C' },
    ],
    choices: [{ k: 'ph', zh: '阶段', en: 'Phase', opts: [['stress', '应力', 'stress'], ['recover', '撤去应力（恢复）', 'stress removed (recovery)']] }],
    resetOn: ['ph'],
    model(P) {
      const Ea = 0.12, n = 0.17, gam = 0.6;
      const A = 18 * Math.exp(gam * (P.Eox - 8)) * Math.exp(-Ea / kB * (1 / (P.T + 273) - 1 / 398));
      const stress = (t) => A * Math.pow(Math.max(t, 1e-9), n);   // mV
      const ts = 1e4;
      const recover = (t) => stress(ts) * (1 - 0.6 * (1 - 1 / (1 + Math.pow(t / ts, 0.3) * 1.2)) * 1.0);
      return { stress, recover, ts, A };
    },
    init(S) { S.k = 0; },
    step(S, dt) { S.k = (S.k + dt * 0.12) % 1; },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.48), rec = P.ph === 'recover';
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('pMOS 负栅压 + 高温（NBTI）：界面 Si–H 断键、氧化层俘获空穴', 'pMOS negative gate + heat (NBTI): Si–H bonds break, oxide traps capture holes'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, yi = r.y + r.h / 2;
      g.rect(x0, yi - 70, x1 - x0, 70, COL.ox); g.rect(x0, yi, x1 - x0, 70, COL.n); g.rect(x0, yi - 100, x1 - x0, 30, '#5b6573');
      g.text(rec ? tr('栅 0 V', 'gate 0 V') : tr('栅 −V（应力）', 'gate −V (stress)'), (x0 + x1) / 2, yi - 85, { align: 'center', bold: true });
      const frac = rec ? 1 - 0.6 * S.k : S.k;
      const nb = 14;
      for (let i = 0; i < nb; i++) {
        const x = x0 + 20 + i * (x1 - x0 - 40) / (nb - 1), broken = i / nb < frac * 0.7;
        g.ctx.fillStyle = '#9fb3c8'; g.ctx.beginPath(); g.ctx.arc(x, yi + 6, 4, 0, 7); g.ctx.fill();
        if (!broken) { g.line(x, yi + 2, x, yi - 8, '#ccc', 1.5); g.ctx.fillStyle = '#fff'; g.ctx.beginPath(); g.ctx.arc(x, yi - 10, 2.5, 0, 7); g.ctx.fill(); }
        else { g.ctx.strokeStyle = COL.h; g.ctx.strokeRect(x - 4, yi - 2, 8, 8); const hy = yi - 14 - ((i * 13) % 7) * 6 * (rec ? 1 - S.k : 1); g.ctx.fillStyle = '#fff'; g.ctx.beginPath(); g.ctx.arc(x + 4, hy, 2.5, 0, 7); g.ctx.fill(); }
        if (i % 3 === 0 && frac > 0.3) g.hole(x + 8, yi - 30 - (i % 2) * 14, 3, rec ? 0.5 : 1);
      }
      g.text(tr('白点：H（扩散进氧化层）；红框：界面陷阱；红点：被俘获的空穴', 'white: H (diffusing into the oxide); red box: interface trap; red dot: trapped hole'), r.x + r.w / 2, r.y + r.h - 40, { size: 10.5, align: 'center', color: COL.dim });
      g.text(tr(`10 年后 ΔV_T ≈ ${M.stress(3.156e8).toFixed(0)} mV（直流应力）`, `ΔV_T after 10 yr ≈ ${M.stress(3.156e8).toFixed(0)} mV (DC stress)`), r.x + r.w / 2, r.y + r.h - 16, { size: 12, align: 'center', color: COL.ef });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: rec ? [1, 1e8] : [1, 3.2e8], y: [1, 400], logx: true, logy: true, title: rec ? tr('撤去应力后部分恢复（快速恢复 + 永久分量）', 'Partial recovery after removal (fast recovery + permanent part)') : tr('ΔV_T ∝ tⁿ（n ≈ 0.15–0.25）：双对数坐标下为直线', 'ΔV_T ∝ tⁿ (n ≈ 0.15–0.25): straight on log–log'), xl: rec ? tr('恢复时间 (s)', 'recovery time (s)') : tr('应力时间 (s)', 'stress time (s)'), yl: 'ΔV_T (mV)' });
      if (rec) { Pv.fn(M.recover, COL.a1, 2.5); Pv.hline(M.stress(M.ts), COL.dim, [3, 3], tr('撤去时', 'at removal')); }
      else { [25, 85, 150].forEach((T, k) => Pv.fn((t) => L.LABS.bti.model({ Eox: P.Eox, T, ph: 'stress' }).stress(t), [COL.a4, COL.a3, COL.h][k], Math.abs(T - P.T) < 30 ? 2.5 : 1.2)); Pv.vline(3.156e8, COL.dim, [3, 3], tr('10 年', '10 yr')); g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a4, '25 °C'], [COL.a3, '85 °C'], [COL.h, '150 °C']]); }
    },
    caption() {
      return ['偏压–温度不稳定性（BTI）：pMOS 在负栅压与高温（NBTI）、nMOS 高 k 栅在正栅压（PBTI）下，阈值电压绝对值随时间按幂律缓慢增大，晶体管变慢。机理是界面 Si–H 键断裂（反应–扩散模型）与氧化层/高 k 中预存缺陷的电荷俘获。撤去应力后部分恢复，所以测量必须很快——这也使 BTI 的表征本身成为一门学问。电路需要预留 V_T 漂移裕量（~30–50 mV）。',
        'Bias-temperature instability (BTI): pMOS under negative gate bias and heat (NBTI), and nMOS high-k stacks under positive bias (PBTI), see |V_T| creep up as a power law in time, slowing circuits. Mechanisms: breaking interface Si–H bonds (reaction–diffusion) and charge trapping in pre-existing oxide/high-k defects. Part of it recovers when stress is removed, so measurements must be fast — characterising BTI is a craft of its own. Circuits budget ~30–50 mV of V_T drift.'];
    },
  });

  /* ───── tddb ───── */
  L.define('tddb', {
    params: [
      { k: 'Vg', zh: '栅压', en: 'Gate voltage', min: 1, max: 6, step: 0.05, def: 3.5, unit: 'V' },
      { k: 'tox', zh: '氧化层厚度', en: 'Oxide thickness', min: 1.5, max: 6, step: 0.1, def: 3, unit: 'nm' },
      { k: 'area', zh: '栅面积', en: 'Gate area', min: 1e-8, max: 1e-2, def: 1e-5, unit: 'cm²', log: true },
    ],
    resetOn: ['Vg', 'tox', 'area'],
    model(P) {
      const E = P.Vg / (P.tox * 1e-7) / 1e6;   // MV/cm
      const beta = 1.2 * P.tox / 3;            // Weibull slope ∝ t_ox (percolation)
      const eta = 1e4 * Math.exp(-(P.Vg - 3.5) * 9) * Math.pow(P.tox / 3, 4) * Math.pow(P.area / 1e-5, -1 / beta);   // s (E/V-model-like)
      const F = (t) => 1 - Math.exp(-Math.pow(t / eta, beta));
      const nT = Math.max(6, Math.round(P.tox / 0.35));
      return { E, beta, eta, F, nT };
    },
    init(S, P, M) { S.tr = []; const cols = Math.round(14); for (let i = 0; i < 120; i++) S.tr.push({ c: Math.floor(S.R() * cols), r: Math.floor(S.R() * M.nT), t: S.R() }); S.bd = -1; },
    step(S, dt, P, M) {
      const lvl = (S.t * 0.25) % 1.4; S.lvl = lvl;
      if (S.bd < 0) { const occ = {}; S.tr.forEach((t) => { if (t.t < lvl) (occ[t.c] = occ[t.c] || new Set()).add(t.r); }); for (const c in occ) if (occ[c].size >= M.nT) { S.bd = +c; S.bdAt = lvl; } }
      if (lvl < 0.02) S.bd = -1;
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.48);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('逐渐产生的陷阱在氧化层中随机累积，形成贯穿的“渗流通道”', 'Traps generated at random accumulate until a percolation path spans the oxide'));
      const cols = 14, x0 = r.x + 40, x1 = r.x + r.w - 40, y0 = r.y + 70, y1 = r.y + r.h - 90, cw = (x1 - x0) / cols, rh = (y1 - y0) / M.nT;
      g.rect(x0, y0 - 24, x1 - x0, 24, '#5b6573'); g.rect(x0, y0, x1 - x0, y1 - y0, COL.ox); g.rect(x0, y1, x1 - x0, 24, COL.si);
      g.text(tr('栅', 'gate'), x0 - 8, y0 - 12, { align: 'right', size: 11 }); g.text('Si', x0 - 8, y1 + 12, { align: 'right', size: 11 });
      S.tr.forEach((t) => { if (t.t >= (S.lvl || 0)) return; const x = x0 + (t.c + 0.5) * cw, y = y0 + (t.r + 0.5) * rh; g.ctx.fillStyle = t.c === S.bd ? COL.ef : COL.h; g.ctx.beginPath(); g.ctx.arc(x, y, Math.min(cw, rh) * 0.32, 0, 7); g.ctx.fill(); });
      if (S.bd >= 0) { const x = x0 + (S.bd + 0.5) * cw; g.ctx.strokeStyle = COL.ef; g.ctx.lineWidth = 4; g.ctx.beginPath(); g.ctx.moveTo(x, y0); g.ctx.lineTo(x, y1); g.ctx.stroke(); g.text(tr('击穿！漏电流突增', 'breakdown! leakage jumps'), x, y1 + 44, { align: 'center', color: COL.ef, bold: true }); }
      g.text(tr(`氧化层电场 ${M.E.toFixed(1)} MV/cm；厚 ${P.tox} nm ≈ ${M.nT} 层陷阱即可连通`, `oxide field ${M.E.toFixed(1)} MV/cm; ${P.tox} nm ≈ ${M.nT} trap layers to connect`), r.x + r.w / 2, r.y + 34, { size: 11.5, align: 'center' });
      g.text(tr(`特征寿命 η = ${fmtT(M.eta)}，Weibull 斜率 β = ${M.beta.toFixed(2)}`, `characteristic life η = ${fmtT(M.eta)}, Weibull slope β = ${M.beta.toFixed(2)}`), r.x + r.w / 2, r.y + r.h - 16, { size: 12, align: 'center', color: COL.ef });
      const Pw = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [1e-2, 1e12], y: [-11, 2], logx: true, title: tr('Weibull 图：ln(−ln(1−F)) vs ln t', 'Weibull plot: ln(−ln(1−F)) vs ln t'), xl: tr('击穿时间 t_BD (s)', 'time to breakdown t_BD (s)'), yl: 'ln(−ln(1−F))' });
      const W = (t, eta, b) => b * Math.log(t / eta);
      [1e-8, 1e-5, 1e-2].forEach((a, k) => { const mm = L.LABS.tddb.model({ Vg: P.Vg, tox: P.tox, area: a }); Pw.fn((t) => W(t, mm.eta, mm.beta), [COL.a4, COL.a1, COL.a3][k], Math.abs(Math.log10(a / P.area)) < 1.5 ? 2.5 : 1.2); });
      Pw.hline(Math.log(-Math.log(1 - 1e-4)), COL.h, [3, 3], tr('100 ppm 失效', '100 ppm fail')); Pw.vline(3.156e8, COL.dim, [3, 3], tr('10 年', '10 yr'));
      g.legend(Pw.X0 + 8, Pw.Y1 + 10, [[COL.a4, '10⁻⁸ cm²'], [COL.a1, '10⁻⁵'], [COL.a3, '10⁻² cm²']]);
    },
    caption(P, M) {
      return ['经时介质击穿（TDDB）：电流隧穿氧化层时不断产生缺陷（阳极空穴注入、氢释放等），当随机分布的陷阱恰好连成一串贯穿两极，就发生击穿。这一“渗流”图像解释了为何击穿时间呈 Weibull 分布、薄氧化层的分布更宽（β 小），以及大面积芯片更早失效（η ∝ A^(−1/β)）。可靠性规范要求在使用电压下 10 年内累计失效 < 100 ppm，需从高压加速测试外推。',
        'Time-dependent dielectric breakdown (TDDB): current tunnelling through the oxide keeps creating defects (anode hole injection, hydrogen release…); when randomly placed traps happen to link across the film, it breaks down. This percolation picture explains Weibull-distributed failure times, wider distributions for thinner oxides (smaller β), and earlier failure of larger areas (η ∝ A^(−1/β)). Specs demand < 100 ppm cumulative failures in 10 years at use voltage, extrapolated from high-voltage accelerated tests.'];
    },
  });

  /* ───── latchup ───── */
  L.define('latchup', {
    params: [
      { k: 'Rw', zh: 'N 阱电阻 R_W', en: 'N-well resistance R_W', min: 100, max: 5000, def: 1000, unit: 'Ω', log: true },
      { k: 'Rs', zh: '衬底电阻 R_S', en: 'Substrate resistance R_S', min: 100, max: 5000, def: 1000, unit: 'Ω', log: true },
      { k: 'Itr', zh: '注入触发电流', en: 'Trigger current', min: 0, max: 5, step: 0.05, def: 0.5, unit: 'mA' },
    ],
    model(P) {
      const bn = 20, bp = 4, Vbe = 0.7;
      const need = Vbe / Math.min(P.Rw, P.Rs) * 1e3;   // mA needed to forward-bias the first base-emitter junction
      const loop = bn * bp;                            // loop gain without shunting resistors
      const trig = P.Itr * 1e-3 * Math.min(P.Rw, P.Rs) > Vbe;
      const loopEff = trig ? loop * (1 - Vbe / (P.Itr * 1e-3 * Math.max(P.Rw, P.Rs) + 1e-9)) : 0;
      return { need, loop, trig, bn, bp };
    },
    init(S) { S.latched = false; },
    step(S, dt, P, M) { if (M.trig) S.latched = true; },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.55);
      const on = S.latched;
      const r = g.panel(6, 6, lw - 8, hh - 12, on ? tr('闩锁！寄生 pnpn 进入正反馈，V_DD 到 GND 直通大电流', 'Latch-up! The parasitic pnpn regenerates: a large V_DD-to-GND current') : tr('CMOS 中寄生的 pnp（PMOS 侧）与 npn（NMOS 侧）', 'Parasitic pnp (PMOS side) and npn (NMOS side) in CMOS'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, top = r.y + 70, bot = r.y + r.h - 40, mid = (x0 + x1) / 2;
      g.rect(x0, top, x1 - x0, bot - top, COL.p); g.text('p-sub', x0 + 6, bot - 10, { size: 11, color: COL.dim });
      g.rect(mid + 10, top, x1 - mid - 30, (bot - top) * 0.55, '#2b4a6f'); g.text(tr('N 阱', 'N-well'), x1 - 40, top + (bot - top) * 0.5, { size: 11 });
      let kd = 0; const dif = (x, c, t) => { g.rect(x, top, 34, 20, c); const ly = top - 8 - (kd++ % 2) * 13; g.text(t, x + 17, ly, { size: 10, align: 'center' }); };
      dif(x0 + 20, '#7a3444', 'p⁺ (GND)'); dif(x0 + 80, '#2b5a8f', 'n⁺ (GND)'); dif(x0 + 160, '#2b5a8f', 'n⁺ out');
      dif(mid + 40, '#7a3444', 'p⁺ out'); dif(mid + 110, '#7a3444', 'p⁺ (V_DD)'); dif(x1 - 80, '#2b5a8f', 'n⁺ (V_DD)');
      // equivalent circuit overlay
      const cx = mid - 30, cy = top + 120;
      g.rect(cx + 40, cy - 30, 60, 40, 'rgba(255,107,107,0.2)', COL.h); g.text('pnp', cx + 70, cy - 10, { align: 'center', size: 11 });
      g.rect(cx - 60, cy + 30, 60, 40, 'rgba(78,168,255,0.2)', COL.e); g.text('npn', cx - 30, cy + 50, { align: 'center', size: 11 });
      g.line(cx + 40, cy, cx, cy + 40, on ? COL.ef : COL.dim, 2); g.line(cx + 70, cy + 10, cx - 10, cy + 60, on ? COL.ef : COL.dim, 2);
      g.text(`R_W = ${P.Rw.toFixed(0)} Ω`, cx + 150, cy - 10, { size: 11, color: COL.a2 }); g.text(`R_S = ${P.Rs.toFixed(0)} Ω`, cx - 140, cy + 80, { size: 11, color: COL.a2 });
      if (on) { if (!M.trig) g.text(tr('触发已撤去，但仍保持闩锁！按 ↺ 断电重启', 'trigger removed but still latched! press ↺ to power-cycle'), r.x + r.w / 2, r.y + 54, { size: 11, align: 'center', color: COL.h }); } if (on) for (let i = 0; i < 10; i++) { const u = (S.t * 0.8 + i / 10) % 1; g.hole(mid + 127 - u * 40, top + 20 + u * 140, 3); g.electron(x0 + 97 + u * 120, top + 20 + u * 40, 3); }
      g.text(tr(`环路增益 β_npn·β_pnp = ${M.loop} > 1；触发阈值 ≈ V_BE/R = ${M.need.toFixed(2)} mA`, `loop gain β_npn·β_pnp = ${M.loop} > 1; trigger ≈ V_BE/R = ${M.need.toFixed(2)} mA`), r.x + r.w / 2, r.y + 34, { size: 11.5, align: 'center', color: COL.ef });
      const rp = g.panel(lw + 2, 6, w - lw - 8, hh - 12, tr('防护措施', 'Countermeasures'));
      const items = tr(['保护环（guard ring）：在 NMOS/PMOS 周围加接地 p⁺ / 接 V_DD 的 n⁺，收集注入载流子', '多打衬底/阱接触：减小 R_S、R_W，提高触发电流', '增大 n⁺–p⁺ 间距：降低寄生 BJT 的 β', '逆向阱（retrograde well）、外延衬底', 'SOI / 深沟槽隔离：彻底切断 pnpn 通路', '规范：JEDEC JESD78 要求 ±100 mA 注入不触发'], ['Guard rings: grounded p⁺ / V_DD n⁺ around devices collect injected carriers', 'More substrate/well taps: lower R_S, R_W, raise trigger current', 'Wider n⁺–p⁺ spacing: lower parasitic BJT β', 'Retrograde wells, epitaxial substrates', 'SOI / deep-trench isolation: cut the pnpn path entirely', 'JEDEC JESD78: no trigger at ±100 mA injection']);
      let yy = rp.y + 40; items.forEach((t) => { yy += 15 * g.text('• ' + t, rp.x + 14, yy, { size: 11.5, maxW: rp.w - 28 }) + 12; });
    },
    caption(P, M, S) {
      return [`体硅 CMOS 内天然存在 p⁺–N 阱–p 衬底–n⁺ 四层结构，即寄生晶闸管。噪声、ESD 或 I/O 过冲向阱/衬底注入电流，在 R_W 或 R_S 上产生 > 0.7 V 压降，就会打开一个寄生 BJT，它的集电极电流又为另一个提供基极电流——β_npn·β_pnp > 1 时形成自持的大电流，只有断电才能恢复，常常烧毁芯片。${S && S.latched ? (M.trig ? '当前已触发。' : '触发已撤去，但器件仍闩锁——只有断电（↺）才能恢复。') : '当前未触发。'}`,
        `Bulk CMOS contains a p⁺–N-well–p-substrate–n⁺ stack: a parasitic thyristor. Noise, ESD or I/O overshoot injecting into the well/substrate can drop > 0.7 V across R_W or R_S, turning on one parasitic BJT whose collector current feeds the other's base — with β_npn·β_pnp > 1 a self-sustaining large current flows that only power-cycling stops, often destroying the chip. ${S && S.latched ? (M.trig ? 'Triggered now.' : 'Trigger removed but still latched — only a power cycle (↺) recovers it.') : 'Not triggered now.'}`];
    },
  });

  /* ───── esd ───── */
  L.define('esd', {
    params: [{ k: 'Vhbm', zh: 'HBM 放电电压', en: 'HBM discharge voltage', min: 500, max: 8000, step: 50, def: 2000, unit: 'V' }],
    choices: [{ k: 'clamp', zh: '保护器件', en: 'Protection', opts: [['ggnmos', 'GGNMOS（栅接地 NMOS 回滞）', 'GGNMOS (snapback)'], ['none', '无保护', 'unprotected']] }],
    resetOn: ['Vhbm', 'clamp'],
    model(P) {
      const R = 1500, C = 100e-12, I0 = P.Vhbm / R;
      const I = (t) => I0 * (1 - Math.exp(-t / 10e-9)) * Math.exp(-t / (R * C));
      let Ipk = 0; for (let i = 0; i <= 400; i++) Ipk = Math.max(Ipk, I(i * 0.25e-9));   // actual waveform peak (rise time eats a little of V/R)   // HBM: τ = RC = 150 ns, ~10 ns rise
      const Vt1 = 7, Vh = 4.5, Ron = 2, Vox = 8;   // snapback trigger, holding, on-resistance, oxide breakdown
      const vClamp = (i) => (P.clamp === 'none' ? Math.min(100, i * 1e4) : i < 1e-4 ? Vt1 * i / 1e-4 : Vh + Ron * i);
      const It2 = 1.6;   // second-breakdown (thermal failure) current (A)
      return { Ipk, I, vClamp, Vt1, Vh, Ron, Vox, It2 };
    },
    init(S) { S.k = 0; },
    step(S, dt) { S.k = (S.k + dt * 0.2) % 1; },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5), ih = Math.round((hh - 18) / 2);
      const t = S.k * 500e-9, i = M.I(t), v = M.vClamp(i), fail = P.clamp === 'none' ? true : M.Ipk > M.It2, thermal = P.clamp === 'ggnmos' && M.Ipk > M.It2;
      const r = g.panel(6, 6, lw - 8, ih, tr('人体模型 HBM：100 pF 经 1.5 kΩ 放电到芯片管脚', 'Human-body model: 100 pF discharged through 1.5 kΩ into a pin'));
      const cx = r.x + r.w / 2, cy = r.y + r.h / 2 + 10;
      g.rect(r.x + 30, cy - 30, 40, 60, 'rgba(255,209,102,0.2)', COL.ef); g.text('100 pF', r.x + 50, cy, { align: 'center', size: 11 });
      g.line(r.x + 70, cy - 20, cx - 40, cy - 20, COL.text, 2); g.rect(cx - 90, cy - 28, 40, 16, 'transparent', COL.text); g.text('1.5 kΩ', cx - 70, cy - 36, { align: 'center', size: 10 });
      g.line(cx - 40, cy - 20, cx + 60, cy - 20, COL.text, 2); g.text(tr('管脚', 'pin'), cx + 60, cy - 30, { size: 11 });
      g.rect(cx + 70, cy - 50, 120, 100, 'rgba(91,101,115,0.3)', COL.dim); g.text(tr('内部电路（薄栅氧）', 'core (thin oxide)'), cx + 130, cy + 64, { align: 'center', size: 10, color: COL.dim });
      if (P.clamp === 'ggnmos') { g.rect(cx + 40, cy - 10, 20, 40, 'rgba(126,231,135,0.3)', COL.a1); g.text('GGNMOS', cx + 50, cy + 44, { align: 'center', size: 10, color: COL.a1 }); }
      const n = Math.round(clamp(i / Math.max(M.Ipk, 1e-6), 0, 1) * 8);
      for (let k = 0; k < n; k++) { const u = (S.t * 3 + k / 8) % 1; g.electron(r.x + 70 + u * (cx - r.x - 30), cy - 20, 3); if (P.clamp === 'ggnmos') g.electron(cx + 50, cy - 10 + u * 40, 3); }
      const burn = v > M.Vox; void fail;
      if (thermal && i > M.It2 * 0.98) { g.ctx.fillStyle = 'rgba(255,166,87,0.6)'; g.ctx.beginPath(); g.ctx.arc(cx + 50, cy + 10, 16, 0, 7); g.ctx.fill(); g.text(tr('钳位管热失效！', 'clamp fails thermally!'), cx + 50, cy - 18, { align: 'center', bold: true, size: 11, color: COL.a3 }); }
      if (burn) { g.ctx.fillStyle = 'rgba(255,107,107,0.6)'; g.ctx.beginPath(); g.ctx.arc(cx + 130, cy, 18 + 4 * Math.sin(S.t * 20), 0, 7); g.ctx.fill(); g.text(tr('氧化层击穿！', 'oxide blown!'), cx + 130, cy + 4, { align: 'center', bold: true, size: 11 }); }
      g.text(`I = ${i.toFixed(2)} A,  V_pin = ${v.toFixed(1)} V`, cx, r.y + 34, { size: 12, align: 'center', color: COL.ef });
      const Pt = g.plot({ x: 6, y: ih + 12, w: lw - 8, h: hh - ih - 18 }, { x: [0, 500], y: [0, Math.max(0.5, M.Ipk * 1.1)], title: tr(`放电电流波形（峰值 ${M.Ipk.toFixed(2)} A，τ = RC = 150 ns）`, `Discharge waveform (peak ${M.Ipk.toFixed(2)} A, τ = RC = 150 ns)`), xl: 't (ns)', yl: 'I (A)' });
      Pt.fn((tn) => M.I(tn * 1e-9), COL.a3, 2.5); Pt.dot(t * 1e9, i, COL.ef);
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [0, 12], y: [0, 2.2], title: tr('TLP I–V：GGNMOS 回滞（snapback）特性', 'TLP I–V: GGNMOS snapback characteristic'), xl: 'V (V)', yl: 'I (A)' });
      const Vs = [0, M.Vt1, M.Vh], Is = [0, 1e-4, 1e-4]; for (let k = 1; k <= 40; k++) { const ii = 2.2 * k / 40; Vs.push(M.Vh + M.Ron * ii); Is.push(ii); }
      Pv.curve(Vs, Is, COL.a1, 2.5); Pv.vline(M.Vox, COL.h, [4, 3], tr('栅氧击穿', 'oxide BD')); Pv.hline(M.It2, COL.h, [2, 3], tr('I_t2 热失效', 'I_t2 thermal fail'));
      Pv.label(M.Vt1, 0.12, 'V_t1', COL.dim, { size: 10 }); Pv.label(M.Vh, 0.25, 'V_h', COL.dim, { size: 10, align: 'right' });
      if (P.clamp === 'ggnmos') Pv.dot(Math.min(12, v), i, COL.ef);
      // design window
      g.ctx.fillStyle = 'rgba(126,231,135,0.08)'; g.ctx.fillRect(Pv.sx(1.2), Pv.Y1, Pv.sx(M.Vox) - Pv.sx(1.2), Pv.Y0 - Pv.Y1);
      Pv.label(3, 2.05, tr('ESD 设计窗口：V_DD < V_h，V_t1 < BV_ox', 'ESD window: V_DD < V_h, V_t1 < BV_ox'), COL.a1, { size: 10 });
    },
    caption(P, M) {
      return [`人体静电可达数千伏，放电时 ${M.Ipk.toFixed(1)} A 级电流在 ~100 ns 内流入管脚，而内部栅氧只能承受几伏。每个管脚都需要 ESD 保护：栅接地 NMOS 在漏端雪崩后，衬底电流打开寄生横向 npn，电压“回滞”到维持电压 V_h，以低阻泄放电流，把管脚电压钳在栅氧击穿以下。${P.clamp === 'none' ? '无保护：内部氧化层直接击穿。' : M.Ipk > M.It2 ? '电流超过 I_t2，保护器件自身热失效。' : '保护成功。'} 设计目标：通过 HBM 2 kV。`,
        `Body static reaches kilovolts; a discharge drives ~${M.Ipk.toFixed(1)} A into a pin within ~100 ns, while core oxides tolerate only a few volts. Every pin needs ESD protection: a grounded-gate NMOS avalanches at its drain, the substrate current turns on the parasitic lateral npn, and the voltage snaps back to the holding voltage V_h, shunting the current at low resistance and clamping the pin below oxide breakdown. ${P.clamp === 'none' ? 'Unprotected: the core oxide breaks down.' : M.Ipk > M.It2 ? 'Current exceeds I_t2: the clamp itself fails thermally.' : 'Protected.'} Target: pass HBM 2 kV.`];
    },
  });

  /* ───── self_heating ───── */
  L.define('self_heating', {
    params: [
      { k: 'P', zh: '单管功耗', en: 'Power per device', min: 0.01, max: 1, def: 0.2, unit: 'mW', log: true },
      { k: 'tsw', zh: '翻转脉冲宽度', en: 'Pulse width', min: 1, max: 1000, def: 20, unit: 'ns', log: true },
    ],
    choices: [{ k: 'dev', zh: '结构', en: 'Structure', opts: [['bulk', '体硅平面', 'bulk planar'], ['finfet', 'FinFET', 'FinFET'], ['soi', 'SOI / 纳米片', 'SOI / nanosheet']], def: 'finfet' }],
    model(P) {
      const Rth = { bulk: 2e4, finfet: 6e4, soi: 1.2e5 }[P.dev];   // K/W
      const tau = { bulk: 30, finfet: 60, soi: 100 }[P.dev];      // ns thermal time constant
      const dTss = P.P * 1e-3 * Rth;
      const dT = (t) => dTss * (1 - Math.exp(-t / tau));
      return { Rth, tau, dTss, dT, dTpulse: dT(P.tsw) };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('热量从沟道经哪条路散出？', 'Which way does heat leave the channel?'));
      const cx = r.x + r.w / 2, cy = r.y + 150;
      const heat = clamp(M.dTpulse / 150, 0, 1);
      const grd = g.ctx.createRadialGradient(cx, cy, 2, cx, cy, 120); grd.addColorStop(0, `rgba(255,107,107,${0.3 + 0.6 * heat})`); grd.addColorStop(1, 'rgba(255,107,107,0)');
      if (P.dev === 'bulk') { g.rect(cx - 140, cy, 280, 120, COL.si); g.rect(cx - 60, cy - 30, 120, 30, '#5b6573'); }
      else if (P.dev === 'finfet') { g.rect(cx - 140, cy + 60, 280, 60, COL.si); g.rect(cx - 12, cy - 30, 24, 90, '#7d8ea3'); g.rect(cx - 140, cy + 30, 280, 30, COL.ox); g.rect(cx - 50, cy - 40, 100, 70, 'rgba(138,148,163,0.5)'); }
      else { g.rect(cx - 140, cy + 50, 280, 70, COL.si); g.rect(cx - 140, cy + 20, 280, 30, COL.ox); g.rect(cx - 100, cy, 200, 20, '#7d8ea3'); g.rect(cx - 60, cy - 30, 120, 30, '#5b6573'); }
      g.ctx.fillStyle = grd; g.ctx.fillRect(cx - 140, cy - 100, 280, 220);
      const paths = P.dev === 'bulk' ? [[0, 1, 1]] : P.dev === 'finfet' ? [[0, 1, 0.5], [-1, 0.3, 0.4], [1, 0.3, 0.4], [0, -1, 0.3]] : [[-1, 0, 0.6], [1, 0, 0.6], [0, -1, 0.4]];
      paths.forEach(([dx, dy, s]) => { const u = (S.t * 0.6) % 1; g.arrow(cx + dx * 20, cy + dy * 20, cx + dx * (20 + 70 * s), cy + dy * (20 + 70 * s), COL.a3, 1 + 3 * s); g.ctx.fillStyle = COL.a3; g.ctx.beginPath(); g.ctx.arc(cx + dx * (20 + 70 * s * u), cy + dy * (20 + 70 * s * u), 2.5, 0, 7); g.ctx.fill(); });
      g.text(P.dev === 'bulk' ? tr('直接导入硅衬底（κ_Si ≈ 1.5 W/cm·K）', 'straight into the Si substrate (κ_Si ≈ 1.5 W/cm·K)') : P.dev === 'finfet' ? tr('窄鳍 + 周围氧化物：热阻升高', 'narrow fin + surrounding oxide: higher thermal resistance') : tr('埋氧 κ_SiO₂ ≈ 0.014 W/cm·K（Si 的 1/100）：热被困住', 'buried oxide κ_SiO₂ ≈ 0.014 W/cm·K (1/100 of Si): heat is trapped'), cx, r.y + r.h - 90, { size: 11, align: 'center' });
      g.text(tr(`热阻 R_th ≈ ${sci(M.Rth, 2)} K/W；稳态 ΔT = P·R_th = ${M.dTss.toFixed(0)} K`, `R_th ≈ ${sci(M.Rth, 2)} K/W; steady ΔT = P·R_th = ${M.dTss.toFixed(0)} K`), cx, r.y + r.h - 60, { size: 12, align: 'center', color: COL.ef });
      g.text(tr(`${P.tsw} ns 脉冲内仅升温 ${M.dTpulse.toFixed(0)} K（热时间常数 ~${M.tau} ns）`, `only ${M.dTpulse.toFixed(0)} K within a ${P.tsw} ns pulse (thermal τ ~${M.tau} ns)`), cx, r.y + r.h - 36, { size: 11.5, align: 'center' });
      const ih = Math.round((hh - 18) / 2);
      const Pt = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0.5, 1000], y: [0, Math.max(20, M.dTss * 1.1)], logx: true, title: tr('ΔT(t)：脉冲越短，越到不了稳态', 'ΔT(t): short pulses never reach steady state'), xl: 't (ns)', yl: 'ΔT (K)' });
      ['bulk', 'finfet', 'soi'].forEach((d, k) => Pt.fn((t) => L.LABS.self_heating.model({ P: P.P, tsw: P.tsw, dev: d }).dT(t), [COL.a4, COL.a1, COL.a3][k], d === P.dev ? 2.5 : 1.2));
      Pt.vline(P.tsw, COL.ef, [3, 3]); g.legend(Pt.X0 + 8, Pt.Y1 + 10, [[COL.a4, tr('体硅', 'bulk')], [COL.a1, 'FinFET'], [COL.a3, 'SOI']]);
      const Pm = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [0, 150], y: [0.6, 1.02], title: tr('升温的后果：迁移率 μ ∝ T^−1.5 → 电流下降；电迁移/BTI 加速', 'Consequences: μ ∝ T^−1.5 → less current; faster EM/BTI'), xl: 'ΔT (K)', yl: 'μ(T)/μ(300 K)' });
      Pm.fn((d) => Math.pow(300 / (300 + d), 1.5), COL.a2, 2.5); Pm.dot(Math.min(150, M.dTss), Math.pow(300 / (300 + Math.min(150, M.dTss)), 1.5), COL.ef);
    },
    caption(P, M) {
      return [`晶体管导通时的功耗 P = I·V 在沟道中变成热。三维结构（鳍、纳米片）被低热导的氧化物包围，热阻是体硅平面管的数倍，局部温升可达数十到上百 K，使电流下降、可靠性恶化（BTI 与电迁移随温度显著加速；HCI 的温度依赖取决于机制与偏置，经典单载流子 HCI 反而在低温更强）。好在数字电路翻转是纳秒级脉冲，短于热时间常数，平均温升远低于直流测得的值——因此直流 I–V 测量会“低估”器件性能，需要脉冲测试分离自热。`,
        `On-state power P = I·V turns into heat in the channel. 3-D structures (fins, nanosheets) are wrapped in low-conductivity oxide, so thermal resistance is several times that of bulk planar devices and local rise can reach tens to hundreds of kelvin, cutting current and worsening reliability (BTI and electromigration accelerate strongly with temperature; HCI depends on mechanism and bias, and classical single-carrier HCI is actually stronger at low temperature). Fortunately digital switching pulses are nanoseconds, shorter than the thermal time constant, so the average rise is far below the DC value — DC I–V underestimates performance, and pulsed measurements separate self-heating.`];
    },
  });

  /* ───── noise ───── */
  L.define('noise', {
    params: [
      { k: 'WL', zh: '栅面积 W·L', en: 'Gate area W·L', min: 0.001, max: 10, def: 0.1, unit: 'µm²', log: true },
      { k: 'Id', zh: '漏电流 I_D', en: 'Drain current I_D', min: 1e-6, max: 1e-3, def: 1e-4, unit: 'A', log: true },
    ],
    choices: [{ k: 'view', zh: '视图', en: 'View', opts: [['psd', '噪声谱 S_I(f)', 'spectrum S_I(f)'], ['rtn', '小器件随机电报噪声', 'small-device RTN']] }],
    model(P) {
      const q = 1.602e-19, kT = 4.14e-21, gm = 2 * P.Id / 0.2, gam = 2 / 3;
      const thermal = 4 * kT * gam * gm;             // A²/Hz
      const flicker = (f) => 1e-11 * P.Id * P.Id / (P.WL * f);   // S_I/I² = K/(WL·f), K ≈ 1e-11 µm² (typical Si nMOS)
      const S = (f) => thermal + flicker(f);
      let lo = 1, hi = 1e12; for (let i = 0; i < 80; i++) { const m = Math.sqrt(lo * hi); flicker(m) > thermal ? lo = m : hi = m; } const fc = lo;
      const nTraps = P.WL * 1e-8 * 1e10 * 1;          // traps per eV·cm²×area within kT of E_F (~1e10 cm⁻²)
      return { thermal, flicker, S, fc, nTraps, gm };
    },
    init(S) { S.sig = []; S.st = [0, 0, 0]; },
    step(S, dt, P, M) {
      const tc = [[0.4, 0.6], [2, 1.5], [0.08, 0.1]];
      for (let k = 0; k < 3; k++) if (S.R() < dt * 30 / (S.st[k] ? tc[k][1] * 10 : tc[k][0] * 10)) S.st[k] ^= 1;
      const amp = clamp(0.05 / P.WL, 0.002, 0.3);
      const v = S.st[0] * amp * 1.0 + S.st[1] * amp * 0.6 + S.st[2] * amp * 0.3 + (S.R() - 0.5) * 0.01;
      S.sig.push(v); if (S.sig.length > 300) S.sig.shift();
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('氧化层陷阱随机俘获/释放沟道电子', 'Oxide traps randomly capture/release channel electrons'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, yi = r.y + 150;
      g.rect(x0, yi - 60, x1 - x0, 60, COL.ox); g.rect(x0, yi, x1 - x0, 60, COL.p); g.rect(x0, yi - 90, x1 - x0, 30, '#5b6573');
      const traps = [[0.25, 0.4], [0.55, 0.7], [0.8, 0.25]];
      traps.forEach(([u, d], k) => { const x = x0 + u * (x1 - x0), y = yi - d * 50; g.ctx.strokeStyle = COL.h; g.ctx.strokeRect(x - 5, y - 5, 10, 10); if (S.st[k]) g.electron(x, y, 3.5); });
      const nE = 12; for (let i = 0; i < nE; i++) { const u = (S.t * 0.3 + i / nE) % 1; g.electron(x0 + u * (x1 - x0), yi + 8, 3); }
      g.text(tr(`陷阱距界面越远，时间常数越长（τ ∝ e^(x/λ)）→ 叠加成 1/f 谱`, `deeper traps have longer τ (∝ e^(x/λ)) → their sum gives a 1/f spectrum`), r.x + r.w / 2, yi + 84, { size: 11, align: 'center' });
      g.text(tr(`本器件在 E_F ± kT 内约有 ${M.nTraps < 10 ? M.nTraps.toFixed(1) : M.nTraps.toFixed(0)} 个有效陷阱`, `this device has ~${M.nTraps < 10 ? M.nTraps.toFixed(1) : M.nTraps.toFixed(0)} active traps within E_F ± kT`), r.x + r.w / 2, yi + 106, { size: 11.5, align: 'center', color: COL.ef });
      g.text(tr(`热噪声 S_I = 4kTγg_m = ${sci(M.thermal, 2)} A²/Hz`, `thermal S_I = 4kTγg_m = ${sci(M.thermal, 2)} A²/Hz`), r.x + r.w / 2, r.y + r.h - 46, { size: 11.5, align: 'center' });
      g.text(tr(`1/f 拐角频率 f_c ≈ ${sci(M.fc, 2)} Hz`, `1/f corner f_c ≈ ${sci(M.fc, 2)} Hz`), r.x + r.w / 2, r.y + r.h - 22, { size: 12, align: 'center', color: COL.a3 });
      if (P.view === 'psd') {
        const Pn = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [1, 1e10], y: [1e-26, 1e-12], logx: true, logy: true, title: tr('电流噪声谱密度 S_I(f) = 1/f + 白噪声', 'Current noise PSD S_I(f) = 1/f + white'), xl: 'f (Hz)', yl: 'S_I (A²/Hz)', ny: 7 });
        Pn.fn(M.S, COL.a1, 2.5); Pn.fn(M.flicker, COL.a3, 1.3, [5, 3]); Pn.hline(M.thermal, COL.a4, [5, 3]); Pn.vline(M.fc, COL.dim, [2, 3]); Pn.label(M.fc, 3e-26, ' f_c', COL.dim, { size: 10 });
        g.legend(Pn.X0 + 140, Pn.Y1 + 10, [[COL.a1, tr('总噪声', 'total')], [COL.a3, '1/f (∝ 1/WL)', 'dash'], [COL.a4, tr('热噪声', 'thermal'), 'dash']]);
      } else {
        const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [0, 300], y: [-0.05, Math.max(0.1, clamp(0.05 / P.WL, 0.002, 0.3) * 2.1)], title: tr('漏电流涨落 ΔI_D/I_D：小面积器件中单个陷阱即可产生离散跳变', 'ΔI_D/I_D: in small devices one trap gives discrete jumps'), xl: tr('时间（任意单位）', 'time (a.u.)'), yl: 'ΔI_D/I_D' });
        Pr.curve(S.sig.map((_, i) => i), S.sig, COL.a2, 1.6);
      }
    },
    caption(P, M) {
      return [`MOSFET 的低频噪声以 1/f（闪烁）噪声为主：靠近界面的氧化层陷阱以各自的时间常数俘获和释放电子，调制沟道载流子数与迁移率；大量陷阱叠加得到 1/f 谱，其幅度 ∝ 1/(WL)。在深亚微米小器件中只剩几个陷阱，噪声变成离散的随机电报噪声（RTN），它会使 SRAM、图像传感器的个别单元出错。高频端由沟道热噪声 4kTγg_m 主导，两者交点为拐角频率（当前 ${sci(M.fc, 2)} Hz）。`,
        `MOSFET low-frequency noise is dominated by 1/f (flicker) noise: oxide traps near the interface capture and release electrons with their own time constants, modulating carrier number and mobility; many traps sum to a 1/f spectrum whose size ∝ 1/(WL). In deep-submicron devices only a few traps remain and the noise becomes discrete random telegraph noise (RTN), which causes errors in individual SRAM or image-sensor cells. At high frequency channel thermal noise 4kTγg_m dominates; the crossing is the corner frequency (now ${sci(M.fc, 2)} Hz).`];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
