/* 芯理 DeviceLab — labs: power devices (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, clamp, tr } = U;
  const kT = 0.025852, q = 1.602e-19, eps0 = 8.854e-14;

  /* critical-field materials table for unipolar limits (Baliga) */
  const WBG = {
    si: { n: 'Si', Eg: 1.12, er: 11.7, mu: 1350, Ec: 3.0e5, k: 1.5, c: COL.a4 },
    sic: { n: '4H-SiC', Eg: 3.26, er: 9.7, mu: 950, Ec: 2.5e6, k: 4.9, c: COL.a1 },
    gan: { n: 'GaN', Eg: 3.4, er: 9.0, mu: 1200, Ec: 3.3e6, k: 1.3, c: COL.a2 },
    ga2o3: { n: 'β-Ga₂O₃', Eg: 4.8, er: 10, mu: 200, Ec: 8e6, k: 0.27, c: COL.a3 },
    dia: { n: 'C (diamond)', Eg: 5.5, er: 5.7, mu: 2000, Ec: 1e7, k: 22, c: '#e6edf3' },
  };
  /* ideal drift region: Ron,sp = 4BV²/(ε μ Ec³) ; N = ε Ec²/(2qBV) ; W = 2BV/Ec */
  const ronIdeal = (m, BV) => 4 * BV * BV / (m.er * eps0 * m.mu * m.Ec ** 3);
  const drift = (m, BV) => ({ N: m.er * eps0 * m.Ec * m.Ec / (2 * q * BV), W: 2 * BV / m.Ec, R: ronIdeal(m, BV) });

  /* ───── pin_diode ───── */
  L.define('pin_diode', {
    params: [
      { k: 'J', zh: '正向电流密度 J', en: 'Forward current density J', min: 1, max: 500, def: 100, unit: 'A/cm²', log: true },
      { k: 'W', zh: 'i 区宽度 W', en: 'i-region width W', min: 20, max: 400, step: 5, def: 100, unit: 'µm' },
      { k: 'tau', zh: '大注入寿命 τ', en: 'High-level lifetime τ', min: 0.1, max: 20, def: 2, unit: 'µs', log: true },
    ],
    model(P) {
      const W = P.W * 1e-4, tau = P.tau * 1e-6, Da = 2 * 12 * 35 / (12 + 35) * 1.0, La = Math.sqrt(Da * tau), Nd = 1e14;   // ambipolar D (cm²/s)
      const prof = (J) => { const xs = [], ns = []; const A = J * tau / (2 * q * La) / Math.sinh(W / (2 * La)); for (let i = 0; i <= 100; i++) { const x = -W / 2 + W * i / 100; xs.push((x + W / 2) * 1e4); ns.push(A * Math.cosh(x / La)); } return { xs, ns }; };
      const nav = (J) => J * tau / (q * W);
      const mus = 1350 + 480;
      const Vmid = (J) => J * W / (q * mus * Math.max(nav(J), Nd));          // modulated drift drop
      const Vjun = (J) => 2 * kT * Math.log(Math.max(1.0001, nav(J) / 9.65e9));  // two end junctions (each ≈ kT ln(n/ni))
      const Vf = (J) => Vjun(J) + Vmid(J);
      const Vres = (J) => 0.7 + J * W / (q * 1350 * Nd);                     // unmodulated resistor
      const BV = 2e5 * W;                                                    // punch-through design, E ≈ 2×10⁵ V/cm
      const strong = nav(P.J) > 3 * Nd;
      return { prof, nav, Vf, Vres, Vmid, Vjun, La, BV, Nd, strong };
    },
    init(S) { S.c = []; for (let i = 0; i < 60; i++) S.c.push({ x: S.R(), y: S.R(), h: i % 2 }); },
    step(S, dt) { S.c.forEach((c) => { c.x += (c.h ? 1 : -1) * dt * 0.12; if (c.x > 1) c.x -= 1; if (c.x < 0) c.x += 1; }); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5), ih = Math.round((h - 18) / 2);
      const r = g.panel(6, 6, lw - 8, ih, tr('p⁺ – i（n⁻）– n⁺：正向时 i 区被双极注入“淹没”', 'p⁺ – i (n⁻) – n⁺: forward bias floods the i-region with both carriers'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, y0 = r.y + 34, H = r.h - 70, pw = 36;
      g.rect(x0, y0, pw, H, COL.p); g.rect(x1 - pw, y0, pw, H, COL.n); g.rect(x0 + pw, y0, x1 - x0 - 2 * pw, H, COL.i);
      g.text('p⁺', x0 + pw / 2, y0 + H / 2, { align: 'center', bold: true }); g.text('n⁺', x1 - pw / 2, y0 + H / 2, { align: 'center', bold: true });
      const dens = clamp(Math.log10(M.nav(P.J) / M.Nd) / 4, 0.05, 1);
      S.c.forEach((c, i) => { if (i / S.c.length > dens) return; const x = x0 + pw + c.x * (x1 - x0 - 2 * pw), y = y0 + 6 + c.y * (H - 12); c.h ? g.hole(x, y, 3) : g.electron(x, y, 3); });
      g.text(M.strong ? tr(`平均注入浓度 ≈ ${sci(M.nav(P.J), 2)} cm⁻³ ≫ 背景 N_D = 10¹⁴`, `mean injected density ≈ ${sci(M.nav(P.J), 2)} cm⁻³ ≫ background N_D = 10¹⁴`) : tr(`注入 ≈ ${sci(M.nav(P.J), 2)} cm⁻³，未远超 N_D：弱注入，调制不明显`, `injection ≈ ${sci(M.nav(P.J), 2)} cm⁻³, not ≫ N_D: weak injection, little modulation`), r.x + r.w / 2, r.y + r.h - 16, { size: 11, align: 'center', color: M.strong ? COL.ef : COL.h });
      const pr = M.prof(P.J);
      const Pp = g.plot({ x: 6, y: ih + 12, w: lw - 8, h: h - ih - 18 }, { x: [0, P.W], y: [1e13, 1e19], logy: true, title: tr(`i 区载流子分布 n ≈ p ∝ cosh(x/L_a)，L_a = ${(M.La * 1e4).toFixed(0)} µm`, `i-region carriers n ≈ p ∝ cosh(x/L_a), L_a = ${(M.La * 1e4).toFixed(0)} µm`), xl: 'x (µm)', yl: 'n, p (cm⁻³)' });
      Pp.curve(pr.xs, pr.ns, COL.a2, 2.5); Pp.hline(M.Nd, COL.dim, [3, 3], tr('背景掺杂', 'background doping'));
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 3], y: [1, 500], logy: true, title: tr('正向 J–V：电导调制 vs 普通电阻', 'Forward J–V: conductivity modulation vs plain resistor'), xl: 'V_F (V)', yl: 'J (A/cm²)' });
      const Js = [], Vm = [], Vr = []; for (let i = 0; i <= 80; i++) { const J = Math.pow(10, 2.7 * i / 80); Js.push(J); Vm.push(M.Vf(J)); Vr.push(M.Vres(J)); }
      Pv.curve(Vm, Js, COL.a1, 2.5); Pv.curve(Vr, Js, COL.a3, 2, [5, 3]); Pv.dot(M.Vf(P.J), P.J, COL.ef);
      g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a1, tr('PiN（有电导调制）', 'PiN (modulated)')], [COL.a3, tr('无调制：同厚 n⁻ 电阻', 'no modulation: same n⁻ resistor'), 'dash']]);
      g.text(tr(`反向耐压上限（穿通型，取均匀场 2×10⁵ V/cm）≈ ${M.BV.toFixed(0)} V；计及 I 区掺杂会更低`, `reverse-voltage upper bound (punch-through, uniform 2×10⁵ V/cm) ≈ ${M.BV.toFixed(0)} V; lower once I-region doping is included`), Pv.X0 + 8, Pv.Y1 + 60, { size: 11, color: COL.dim });
    },
    caption(P, M) {
      return [`高压要求低掺杂、厚的漂移区，但这本应带来巨大电阻。PiN 二极管正向导通时，两端注入的电子和空穴浓度（~${sci(M.nav(P.J), 1)} cm⁻³）${M.strong ? '远超本底掺杂' : '若远超本底掺杂（当前尚未，属弱注入）'}，i 区电阻下降几个数量级——“电导调制”。此时 V_F ≈ ${M.Vf(P.J).toFixed(2)} V，其中中间区仅 ${M.Vmid(P.J).toFixed(2)} V。代价：关断时储存电荷必须被抽走，产生反向恢复损耗。`,
        `High voltage needs a thick, lightly doped drift layer, which ought to be very resistive. In forward conduction the PiN diode fills the i-region with injected electrons and holes (~${sci(M.nav(P.J), 1)} cm⁻³)${M.strong ? ', far above the background doping,' : ' — once that is far above the background doping (not yet here: weak injection) —'} cutting its resistance by orders of magnitude — conductivity modulation. Now V_F ≈ ${M.Vf(P.J).toFixed(2)} V, of which only ${M.Vmid(P.J).toFixed(2)} V drops in the middle. The price: stored charge must be removed at turn-off — reverse-recovery loss.`];
    },
  });

  /* ───── power_mosfet ───── */
  L.define('power_mosfet', {
    params: [{ k: 'BV', zh: '额定耐压 BV', en: 'Rated voltage BV', min: 20, max: 1500, def: 600, unit: 'V', log: true }],
    choices: [{ k: 'sj', zh: '漂移区', en: 'Drift region', opts: [['std', '常规 VDMOS', 'conventional VDMOS'], ['sj', '超结（交替 p/n 柱）', 'superjunction (p/n pillars)']] }],
    model(P) {
      const d = drift(WBG.si, P.BV);
      const Rdrift = P.sj === 'sj' ? 2.64e-6 * P.BV : d.R;   // SJ: R ∝ BV (pillar pitch fixed)
      const parts = [[tr('源 / 沟道', 'source / channel'), 0.25e-3, COL.a1], [tr('积累区 + JFET 区', 'accumulation + JFET'), 0.2e-3, COL.a2], [tr('漂移区', 'drift region'), Rdrift, COL.a3], [tr('衬底', 'substrate'), 0.08e-3, COL.dim]];
      const tot = parts.reduce((s, p) => s + p[1], 0);
      return { d, parts, tot };
    },
    init(S) { S.e = []; for (let i = 0; i < 24; i++) S.e.push({ u: S.R(), s: S.R() < 0.5 ? -1 : 1, o: S.R() }); },
    step(S, dt) { S.e.forEach((e) => { e.u += dt * 0.25; if (e.u > 1) e.u -= 1; }); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.46), sj = P.sj === 'sj';
      const r = g.panel(6, 6, lw - 8, h - 12, sj ? tr('超结 MOSFET：p 柱横向耗尽 n 柱，可提高 n 掺杂', 'Superjunction: p pillars deplete n pillars sideways, allowing heavier n doping') : tr('垂直双扩散 MOSFET（VDMOS）：电流竖直流向背面漏极', 'Vertical DMOS: current flows down to the drain at the back'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, cx = (x0 + x1) / 2, top = r.y + 70, bot = r.y + r.h - 50;
      g.rect(x0, top, x1 - x0, bot - top, sj ? '#2f4f74' : '#26405e');
      g.rect(x0, bot, x1 - x0, 24, COL.n); g.text(tr('n⁺ 衬底 → 漏极 D', 'n⁺ substrate → drain D'), cx, bot + 12, { align: 'center', size: 11 });
      const pbw = (x1 - x0) * 0.3;
      [x0, x1 - pbw].forEach((xb) => { g.rect(xb, top, pbw, 34, COL.p); g.rect(xb + (xb === x0 ? pbw - 30 : 6), top, 24, 10, COL.n); if (sj) g.rect(xb + (xb === x0 ? 10 : pbw - 50), top + 34, 40, bot - top - 60, 'rgba(111,43,53,0.85)'); });
      g.rect(x0 + pbw - 30, top - 16, x1 - x0 - 2 * pbw + 60, 10, COL.ox); g.rect(x0 + pbw - 30, top - 36, x1 - x0 - 2 * pbw + 60, 20, '#5b6573'); g.text('G', cx, top - 26, { align: 'center', bold: true });
      g.text('S', x0 + 8, top - 10, { bold: true }); g.text('S', x1 - 16, top - 10, { bold: true });
      g.text(tr(`n⁻ 漂移区：N = ${sci(M.d.N, 2)} cm⁻³，厚 ${(M.d.W * 1e4).toFixed(1)} µm`, `n⁻ drift: N = ${sci(M.d.N, 2)} cm⁻³, ${(M.d.W * 1e4).toFixed(1)} µm thick`), cx, (top + bot) / 2 + 30, { align: 'center', size: 11, color: COL.text });
      S.e.forEach((e) => {
        const xs = e.s < 0 ? x0 + pbw - 18 : x1 - pbw + 18, xc = e.s < 0 ? x0 + pbw + 8 : x1 - pbw - 8;
        let x, y; if (e.u < 0.15) { x = xs + (xc - xs) * (e.u / 0.15); y = top + 3; } else { const v = (e.u - 0.15) / 0.85; x = xc + (cx - xc) * Math.min(1, v * 2) * 0.6 + (e.o - 0.5) * 20 * v; y = top + 3 + v * (bot - top); }
        g.electron(x, y, 3);
      });
      const ih = Math.round((h - 18) / 2);
      const rb = g.panel(lw + 2, 6, w - lw - 8, ih, tr(`比导通电阻 R_on,sp = ${sci(M.tot * 1e3, 3)} mΩ·cm² 的组成`, `Specific on-resistance R_on,sp = ${sci(M.tot * 1e3, 3)} mΩ·cm², breakdown`));
      let ax = rb.x + 16; const bw = rb.w - 32;
      M.parts.forEach(([n, v, c], i) => { const ww = bw * v / M.tot; g.rect(ax, rb.y + 36, ww, 26, c); ax += ww; g.rect(rb.x + 16, rb.y + 80 + i * 22, 12, 12, c); g.text(`${n}: ${(100 * v / M.tot).toFixed(0)}%`, rb.x + 36, rb.y + 86 + i * 22, { size: 11.5 }); });
      const Pr = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [20, 1500], y: [1e-2, 1e3], logx: true, logy: true, title: tr('“硅极限”：R_on,sp ∝ BV^2–2.5', 'The "silicon limit": R_on,sp ∝ BV^2–2.5'), xl: 'BV (V)', yl: 'mΩ·cm²' });
      Pr.fn((b) => ronIdeal(WBG.si, b) * 1e3 + 0.53, COL.a3, 2.5); Pr.fn((b) => 2.2e-5 * b * 1e3 * 0.12 + 0.53, COL.a1, 2, [5, 3]); Pr.dot(P.BV, M.tot * 1e3, COL.ef);
      g.legend(Pr.X0 + 8, Pr.Y1 + 10, [[COL.a3, tr('常规（一维极限）', 'conventional (1-D limit)')], [COL.a1, tr('超结（∝ BV）', 'superjunction (∝ BV)'), 'dash']]);
    },
    caption(P, M) {
      return [`耐压 BV 要求漂移区掺杂 N ∝ 1/BV、厚度 W ∝ BV，于是漂移电阻 ∝ W/N ∝ BV²（考虑 E_c 随掺杂变化约 BV^2.5）。低压管电阻主要在沟道，高压管几乎全在漂移区（当前 ${(100 * M.parts[2][1] / M.tot).toFixed(0)}%）。超结用交替 p/n 柱实现“二维电荷平衡”，打破一维极限，使 R_on ∝ BV——600 V 级 CoolMOS 由此诞生。`,
        `Blocking BV requires drift doping N ∝ 1/BV and thickness W ∝ BV, so drift resistance ∝ W/N ∝ BV² (≈ BV^2.5 once E_c's doping dependence is included). Low-voltage parts are channel-limited; high-voltage parts are almost all drift (now ${(100 * M.parts[2][1] / M.tot).toFixed(0)}%). Superjunctions use alternating p/n pillars for 2-D charge balance, breaking the 1-D limit to R_on ∝ BV — the origin of 600 V CoolMOS.`];
    },
  });

  /* ───── ldmos ───── */
  L.define('ldmos', {
    params: [
      { k: 'dose', zh: '漂移区剂量 Q_D', en: 'Drift dose Q_D', min: 0.3, max: 2.5, step: 0.02, def: 1.0, unit: '×10¹² cm⁻²' },
      { k: 'Ld', zh: '漂移区长度 L_d', en: 'Drift length L_d', min: 5, max: 80, step: 1, def: 30, unit: 'µm' },
    ],
    model(P) {
      const Ec = 2.5e5, a = 1.6 * (P.dose - 1);                          // a>0: overdose → peak at body junction; a<0 → peak at drain
      const shape = (u) => Math.max(0.02, 1 + a * (1 - 2 * u) + 0.25 * Math.exp(-u * 30) * (P.dose > 0.9 ? 1 : 0) * Math.abs(a) * 0);
      let ins = 0; for (let i = 0; i < 100; i++) ins += shape((i + 0.5) / 100) / 100;
      let pk = 0; for (let i = 0; i <= 100; i++) pk = Math.max(pk, shape(i / 100));
      const BV1 = Ec * P.Ld * 1e-4 * ins / pk;                            // uniform-ish lateral field limited by peak
      const BVv = 200;                                                   // vertical limit (substrate)
      const BV = Math.min(BV1, BVv + 0 * P.Ld) + 0;
      const BVnr = 1.0e5 * Math.sqrt(P.Ld * 1e-4) * 15;                   // no RESURF: 1-D junction, ~weak growth
      return { shape, ins, pk, BV: Math.min(BV1, 1.2 * BVv), BVnr: Math.min(BVnr, BV1), Ec };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, ih = Math.round((h - 18) * 0.5);
      const r = g.panel(6, 6, w - 12, ih, tr('横向 DMOS + RESURF：漂移区被衬底与 p-body 共同耗尽', 'Lateral DMOS + RESURF: the drift region is depleted from both the substrate and the p-body'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, top = r.y + 56, dh = 36, xd0 = x0 + 150, xd1 = x1 - 70;
      g.rect(x0, top, x1 - x0, r.h - 70, COL.p); g.text('p⁻ substrate', x0 + 6, r.y + r.h - 20, { size: 11, color: COL.dim });
      g.rect(x0, top, xd0 - x0, 50, '#7a3444'); g.text('p-body', x0 + 50, top + 40, { size: 10 });
      g.rect(x0 + 40, top, 40, 12, COL.n); g.rect(xd0, top, xd1 - xd0 + 70, dh, '#2f4f74'); g.rect(xd1, top, 50, 16, COL.n);
      g.rect(x0 + 80, top - 8, xd0 - x0 - 50, 8, COL.ox); g.rect(x0 + 80, top - 26, xd0 - x0 - 50, 18, '#5b6573'); g.text('G', x0 + 80 + (xd0 - x0 - 50) / 2, top - 17, { align: 'center', bold: true });
      g.text('S', x0 + 60, top - 12, { bold: true }); g.text('D', xd1 + 25, top - 12, { bold: true });
      const full = Math.abs(P.dose - 1) < 0.25;
      g.ctx.fillStyle = 'rgba(255,255,255,0.12)'; g.ctx.fillRect(xd0, top, (xd1 - xd0) * (P.dose < 1 ? 1 : clamp(1 / P.dose, 0.3, 1)), dh * (P.dose <= 1 ? 1 : 1 / P.dose));
      g.text(tr(P.dose < 0.75 ? '剂量过低：耗尽太早，峰值移到漏端' : P.dose > 1.25 ? '剂量过高：未完全耗尽，峰值在 p-body 结' : '最佳剂量 ≈ 1×10¹² cm⁻²：恰好全耗尽', P.dose < 0.75 ? 'too low: depletes early, peak moves to the drain' : P.dose > 1.25 ? 'too high: not fully depleted, peak at the body junction' : 'optimum ≈ 1×10¹² cm⁻²: just fully depleted'), (xd0 + xd1) / 2, top + dh + 18, { align: 'center', size: 11, color: full ? COL.a1 : COL.a3 });
      g.arrow((xd0 + xd1) / 2, top + r.h - 90, (xd0 + xd1) / 2, top + dh + 30, COL.field, 1.5);
      const Pe = g.plot({ x: 6, y: ih + 12, w: Math.round(w * 0.55) - 8, h: h - ih - 18 }, { x: [0, P.Ld], y: [0, 3], title: tr('沿表面的横向电场 ℰ(x)/平均值', 'Lateral surface field ℰ(x)/mean'), xl: 'x (µm)', yl: 'ℰ/ℰ_avg' });
      Pe.fn((x) => M.shape(x / P.Ld) / M.ins, full ? COL.a1 : COL.a3, 2.5); Pe.hline(1, COL.dim, [3, 3]);
      Pe.fn((x) => 2.6 * Math.exp(-x / (P.Ld * 0.15)) + 0.05, COL.dim, 1.3, [5, 3]);
      g.legend(Pe.X0 + 8, Pe.Y1 + 10, [[full ? COL.a1 : COL.a3, 'RESURF'], [COL.dim, tr('无 RESURF：峰值在结处', 'no RESURF: peaked at junction'), 'dash']]);
      const Pb = g.plot({ x: Math.round(w * 0.55) + 2, y: ih + 12, w: w - Math.round(w * 0.55) - 8, h: h - ih - 18 }, { x: [0.3, 2.5], y: [0, 260], title: tr(`击穿电压 vs 剂量（当前 ${M.BV.toFixed(0)} V）`, `BV vs dose (now ${M.BV.toFixed(0)} V)`), xl: tr('Q_D (10¹² cm⁻²)', 'Q_D (10¹² cm⁻²)'), yl: 'BV (V)' });
      Pb.fn((d) => { const a = 1.6 * (d - 1); const sh = (u) => Math.max(0.02, 1 + a * (1 - 2 * u)); let s = 0, p = 0; for (let i = 0; i <= 50; i++) { const v = sh(i / 50); s += v / 51; p = Math.max(p, v); } return Math.min(2.5e5 * P.Ld * 1e-4 * s / p, 240); }, COL.a4, 2.5);
      Pb.dot(P.dose, M.BV, COL.ef);
    },
    caption(P, M) {
      return ['LDMOS 的漏极在表面，便于与 CMOS 集成（BCD 工艺、基站射频功放）。若只靠横向 p-body/n 漂移结耐压，电场在结处尖峰、很快击穿。RESURF（降低表面场）让薄漂移区同时被下方衬底竖直耗尽：当剂量 ≈ 1×10¹² cm⁻² 时漂移区恰好全耗尽，表面电场接近均匀，BV ≈ ℰ_c·L_d。剂量偏离会使峰值移到某一端，BV 急剧下降——这是设计窗口很窄的原因。',
        'An LDMOS has its drain on the surface, so it integrates with CMOS (BCD processes, base-station RF amplifiers). Relying only on the lateral p-body/n-drift junction, the field spikes at the junction and breaks early. RESURF (REduced SURface Field) lets the thin drift layer be depleted vertically from the substrate too: at a dose ≈ 1×10¹² cm⁻² it is just fully depleted, the surface field is nearly uniform and BV ≈ ℰ_c·L_d. Off-optimum doses move the peak to one end and BV collapses — a narrow design window.'];
    },
  });

  /* ───── igbt ───── */
  L.define('igbt', {
    params: [
      { k: 'Vge', zh: 'V_GE', en: 'V_GE', min: 5, max: 15, step: 0.1, def: 12, unit: 'V' },
      { k: 'tau', zh: '漂移区寿命 τ', en: 'Drift lifetime τ', min: 0.2, max: 10, def: 2, unit: 'µs', log: true },
    ],
    model(P) {
      const Vt = 5.5, k = 25;   // A/V² per cm² equivalent (illustrative)
      const Isat = 0.5 * k * Math.max(0, P.Vge - Vt) ** 2;
      const Ron = 0.012 / Math.pow(P.tau, 0.5);        // modulated drift (Ω·cm²)
      const igbt = (V) => { if (V <= 0.7) return 0; const lin = (V - 0.7) / Ron; return lin * Isat / Math.pow(lin ** 4 + Isat ** 4, 0.25); };
      const mos = (V) => { const lin = V / 0.35; return lin * Isat / Math.pow(lin ** 4 + Isat ** 4, 0.25); };
      const tail = (t) => (t < 0 ? 1 : 0.35 * Math.exp(-t / P.tau) + (t < 0.1 ? 0.65 * (1 - t / 0.1) : 0));
      const Eoff = 0.35 * P.tau;   // relative
      return { Isat, igbt, mos, tail, Eoff, Ron };
    },
    init(S) { S.c = []; for (let i = 0; i < 40; i++) S.c.push({ y: S.R(), x: S.R(), h: S.R() < 0.5 }); },
    step(S, dt) { S.c.forEach((c) => { c.y += (c.h ? -1 : 1) * dt * 0.18; if (c.y > 1) c.y -= 1; if (c.y < 0) c.y += 1; }); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.4);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('IGBT = MOSFET 驱动 + 背面 p⁺ 注入空穴', 'IGBT = MOSFET drive + back-side p⁺ hole injection'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, top = r.y + 70, bot = r.y + r.h - 70, cx = (x0 + x1) / 2;
      g.rect(x0, top, x1 - x0, bot - top, '#26405e'); g.rect(x0, bot, x1 - x0, 18, '#2b5a8f'); g.rect(x0, bot + 18, x1 - x0, 24, COL.p);
      g.text(tr('n 场截止层', 'n field-stop'), cx, bot + 9, { size: 10, align: 'center' }); g.text(tr('p⁺ 集电区 → C', 'p⁺ collector → C'), cx, bot + 30, { size: 11, align: 'center', bold: true });
      const pbw = (x1 - x0) * 0.32; [x0, x1 - pbw].forEach((xb) => g.rect(xb, top, pbw, 30, COL.p));
      g.rect(x0 + pbw - 20, top - 30, x1 - x0 - 2 * pbw + 40, 22, '#5b6573'); g.text('G', cx, top - 19, { align: 'center', bold: true }); g.text('E', x0 + 6, top - 10, { bold: true });
      const on = M.Isat > 0;
      if (on) { S.c.forEach((c) => { const x = x0 + 10 + c.x * (x1 - x0 - 20), y = top + 32 + c.y * (bot - top - 34); c.h ? g.hole(x, y, 3) : g.electron(x, y, 3); });
        g.arrow(cx + 40, bot + 4, cx + 40, bot - 40, COL.h, 2); g.text(tr('空穴注入', 'hole injection'), cx + 46, bot - 30, { size: 10, color: COL.h }); }
      g.text(on ? tr('漂移区被电子+空穴调制', 'drift region modulated by e⁻ + h⁺') : tr('V_GE < V_T：无沟道 → 无电子 → 无空穴注入（关断）', 'V_GE < V_T: no channel → no electrons → no hole injection (off)'), cx, top + (bot - top) / 2, { size: 11, align: 'center', color: on ? COL.ef : COL.dim });
      const ih = Math.round((h - 18) / 2);
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, 4], y: [0, Math.max(50, M.Isat * 1.15)], title: tr('输出特性 I_C–V_CE（1200 V 级，同芯片面积）', 'Output I_C–V_CE (1200 V class, same die area)'), xl: 'V_CE (V)', yl: 'J_C (A/cm²)' });
      Pv.fn(M.igbt, COL.a1, 2.5); Pv.fn(M.mos, COL.a3, 2, [5, 3]); Pv.vline(0.7, COL.dim, [2, 3]); Pv.label(0.75, Math.max(50, M.Isat * 1.15) * 0.08, tr('~0.7 V 结压降', '~0.7 V knee'), COL.dim, { size: 10 });
      g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a1, 'IGBT'], [COL.a3, tr('同耐压 Si MOSFET', 'Si MOSFET, same BV'), 'dash']]);
      const Pt = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [-1, 12], y: [0, 1.1], title: tr(`关断电流：MOS 沟道立刻关断，储存空穴形成“拖尾”（τ = ${P.tau} µs）`, `Turn-off: channel stops at once, stored holes form a tail (τ = ${P.tau} µs)`), xl: 't (µs)', yl: 'I_C / I_0' });
      if (M.Isat > 0) { Pt.fn(M.tail, COL.a2, 2.5); const tt = (S.t * 2) % 13 - 1; Pt.dot(tt, M.tail(tt), COL.ef); } else Pt.label(5.5, 0.5, tr('当前处于关断态：无导通电流可关断', 'already off: no on-state current to turn off'), COL.dim, { align: 'center' });
    },
    caption(P, M) {
      return [`IGBT 把 MOSFET 的漏极 n⁺ 换成 p⁺：栅控制电子流入，背面 p⁺ 同时向漂移区注入空穴，像 PiN 一样电导调制——同耐压下导通压降远低于 MOSFET，但多一个 ~0.7 V 结压降，并在关断时出现空穴复合主导的拖尾电流（关断损耗 ∝ τ）。降低寿命可提速但抬高 V_CE(sat)：这是 IGBT 设计的核心折中。`,
        `An IGBT replaces the MOSFET's n⁺ drain with p⁺: the gate admits electrons while the back p⁺ injects holes, modulating the drift region like a PiN — far lower on-voltage than a MOSFET of the same rating, at the cost of a ~0.7 V junction drop and a recombination-limited tail current at turn-off (loss ∝ τ). Lower lifetime is faster but raises V_CE(sat): the central IGBT trade-off.`];
    },
  });

  /* ───── thyristor ───── */
  L.define('thyristor', {
    params: [
      { k: 'Ig', zh: '门极电流 I_G', en: 'Gate current I_G', min: 0, max: 5, step: 0.05, def: 0, unit: 'mA' },
    ],
    model(P) {
      const VB = 800, n = 4, Ih = 20e-3, Ico = 1e-7, a2 = 0.45;
      const asum = (I) => 1.25 * I / (I + Ih);
      const curve = () => {
        const V = [], I = [];
        for (let i = 0; i <= 300; i++) {
          const Ia = Math.pow(10, -7 + 8 * i / 300);
          const M = Ia / (Ia * asum(Ia) + a2 * P.Ig * 1e-3 + Ico);
          let v; if (M >= 1) v = VB * Math.pow(1 - 1 / M, 1 / n); else v = 1.0 + Ia * 0.01;
          V.push(v); I.push(Ia);
        }
        return { V, I };
      };
      const c = curve(); let Vbo = 0; c.V.forEach((v) => { Vbo = Math.max(Vbo, v); });
      return { curve: c, Vbo, asum, Ih };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('p-n-p-n 四层 = 两个互相反馈的晶体管', 'p-n-p-n = two transistors feeding each other'));
      const cx = r.x + r.w / 2, y0 = r.y + 50, lh = 44;
      [['p', COL.p, 'A'], ['n', COL.n, ''], ['p', COL.p, 'G'], ['n', COL.n, 'K']].forEach(([t, c, lab], i) => { g.rect(cx - 140, y0 + i * lh, 90, lh, c); g.text(t + (i === 0 || i === 3 ? '⁺' : ''), cx - 95, y0 + i * lh + lh / 2, { align: 'center', bold: true }); if (lab) g.text(lab, cx - 160, y0 + i * lh + lh / 2, { bold: true, color: lab === 'G' ? COL.ef : COL.text }); });
      // two-transistor equivalent
      const bx = cx + 40;
      g.rect(bx, y0, 70, 70, 'rgba(255,107,107,0.2)', COL.h); g.text('Q1 pnp', bx + 35, y0 + 35, { align: 'center', size: 11 });
      g.rect(bx, y0 + 110, 70, 70, 'rgba(78,168,255,0.2)', COL.e); g.text('Q2 npn', bx + 35, y0 + 145, { align: 'center', size: 11 });
      const on = M.Vbo < 50 || P.Ig > 1.5;
      const ph = (S.t * 1.5) % 1;
      g.arrow(bx + 20, y0 + 72, bx + 20, y0 + 108, on ? COL.ef : COL.dim, 2); g.arrow(bx + 50, y0 + 108, bx + 50, y0 + 72, on ? COL.ef : COL.dim, 2);
      if (on) { g.electron(bx + 20, y0 + 72 + ph * 36, 3); g.hole(bx + 50, y0 + 108 - ph * 36, 3); }
      g.text(tr('I_C1 → 基极 2，I_C2 → 基极 1', 'I_C1 → base 2, I_C2 → base 1'), bx + 35, y0 + 200, { size: 11, align: 'center', color: COL.dim });
      g.text('I_A = (α₂I_G + I_CO)/(1 − α₁ − α₂)', cx, r.y + r.h - 70, { size: 13, align: 'center', color: COL.ef });
      g.text(tr('α₁ + α₂ → 1 时分母 → 0：正反馈闩锁导通', 'α₁ + α₂ → 1: denominator → 0, regenerative latch-on'), cx, r.y + r.h - 44, { size: 11, align: 'center' });
      g.text(tr(`转折电压 V_BO ≈ ${M.Vbo.toFixed(0)} V`, `breakover V_BO ≈ ${M.Vbo.toFixed(0)} V`), cx, r.y + r.h - 20, { size: 12, align: 'center', color: COL.a1 });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 850], y: [1e-7, 10], logy: true, title: tr('S 形 I–V：正向阻断 → 负阻 → 导通', 'S-shaped I–V: forward blocking → negative resistance → on'), xl: 'V_AK (V)', yl: 'I_A (A)', ny: 5 });
      [0, 1, 3].forEach((ig, k) => { const m = L.LABS.thyristor.model({ Ig: ig }); Pv.curve(m.curve.V, m.curve.I, [COL.a4, COL.a2, COL.a3][k], Math.abs(ig - P.Ig) < 0.5 ? 2.5 : 1.2); });
      Pv.curve(M.curve.V, M.curve.I, COL.ef, 2); Pv.hline(M.Ih, COL.dim, [3, 3], tr('维持电流 I_H', 'holding I_H'));
      g.legend(Pv.X0 + 140, Pv.Y1 + 10, [[COL.a4, 'I_G = 0'], [COL.a2, '1 mA'], [COL.a3, '3 mA'], [COL.ef, tr('当前', 'current')]]);
    },
    caption(P, M) {
      return [`晶闸管的 α 随电流增大而上升。阻断时 α₁ + α₂ < 1；加大门极电流（或电压接近雪崩）使 α₁ + α₂ 达到 1，两管互相提供基极电流，器件“自锁”导通，门极随后失去控制，只有电流降到维持电流以下才会关断。I_G 越大，V_BO 越低（当前 ${M.Vbo.toFixed(0)} V）。用于高压直流输电、电机软启动；CMOS 中的同一结构即“闩锁效应”。`,
        `In a thyristor α rises with current. While blocking, α₁ + α₂ < 1; more gate current (or voltage near avalanche) pushes α₁ + α₂ to 1, the two transistors feed each other's bases and the device latches on — the gate then loses control and it turns off only when current falls below the holding value. Larger I_G lowers V_BO (now ${M.Vbo.toFixed(0)} V). Used in HVDC and motor soft-starters; the same structure in CMOS is latch-up.`];
    },
  });

  /* ───── wide_bandgap ───── */
  L.define('wide_bandgap', {
    params: [{ k: 'BV', zh: '目标耐压', en: 'Target voltage', min: 100, max: 10000, def: 1200, unit: 'V', log: true }],
    choices: [{ k: 'm', zh: '材料', en: 'Material', opts: Object.keys(WBG).map((k) => [k, WBG[k].n, WBG[k].n]), def: 'sic' }],
    model(P) {
      const m = WBG[P.m], d = drift(m, P.BV), ds = drift(WBG.si, P.BV);
      return { m, d, ds, bfom: m.er * m.mu * m.Ec ** 3 / (WBG.si.er * WBG.si.mu * WBG.si.Ec ** 3) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.45), ih = Math.round((h - 18) / 2);
      const r = g.panel(6, 6, lw - 8, ih, tr(`同样 ${P.BV.toFixed(0)} V：漂移区按比例对比`, `Same ${P.BV.toFixed(0)} V: drift layers to scale`));
      const maxW = M.ds.W, sc = (r.h - 70) / maxW, bx = r.x + 40;
      [[WBG.si, M.ds], [M.m, M.d]].forEach(([m, d], i) => { const x = bx + i * (r.w / 2); const hh = Math.max(2, d.W * sc); g.rect(x, r.y + 40 + (r.h - 70) - hh, 60, hh, m.c); g.text(m.n, x + 30, r.y + r.h - 18, { align: 'center', bold: true }); g.text(`${(d.W * 1e4).toFixed(d.W * 1e4 < 10 ? 1 : 0)} µm`, x + 70, r.y + 40 + (r.h - 70) - hh / 2, { size: 11 }); g.text(`N = ${sci(d.N, 2)}`, x + 70, r.y + 40 + (r.h - 70) - hh / 2 + 16, { size: 10, color: COL.dim }); });
      const rt = g.panel(6, ih + 12, lw - 8, h - ih - 18, tr('材料参数', 'Material parameters'));
      const hd = ['', 'E_g (eV)', 'ℰ_c (MV/cm)', 'μ_n', tr('热导 (W/cm·K)', 'κ (W/cm·K)')];
      hd.forEach((t, j) => g.text(t, rt.x + 14 + j * (rt.w - 28) / 5, rt.y + 34, { size: 10.5, color: COL.dim }));
      Object.keys(WBG).forEach((k, i) => { const m = WBG[k]; [m.n, m.Eg, (m.Ec / 1e6).toFixed(1), m.mu, m.k].forEach((v, j) => g.text(String(v), rt.x + 14 + j * (rt.w - 28) / 5, rt.y + 56 + i * 20, { size: 11, color: k === P.m ? COL.ef : COL.text, bold: k === P.m && j === 0 })); });
      g.text(tr(`Baliga 优值 ε·μ·ℰ_c³ = Si 的 ${sci(M.bfom, 2)} 倍`, `Baliga FOM ε·μ·ℰ_c³ = ${sci(M.bfom, 2)} × Si`), rt.x + rt.w / 2, rt.y + rt.h - 16, { size: 12, align: 'center', color: COL.a1 });
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [100, 10000], y: [1e-5, 1e4], logx: true, logy: true, title: tr('单极器件极限 R_on,sp = 4BV²/(εμℰ_c³)', 'Unipolar limit R_on,sp = 4BV²/(εμℰ_c³)'), xl: 'BV (V)', yl: 'mΩ·cm²', ny: 5 });
      Object.keys(WBG).forEach((k) => Pr.fn((b) => ronIdeal(WBG[k], b) * 1e3, WBG[k].c, k === P.m || k === 'si' ? 2.5 : 1.2));
      Pr.dot(P.BV, M.d.R * 1e3, COL.ef);
      g.legend(Pr.X0 + 8, Pr.Y1 + 10, Object.keys(WBG).map((k) => [WBG[k].c, WBG[k].n]));
    },
    caption(P, M) {
      return [`临界击穿场强大致随禁带宽度 ~E_g^2–2.5 增长。ℰ_c 提高 10 倍，同样耐压下漂移区可薄 10 倍、掺杂高 100 倍，电阻降低 ~ℰ_c³ ≈ 1000 倍。当前 ${M.m.n} 在 ${P.BV.toFixed(0)} V 下理想 R_on,sp = ${sci(M.d.R * 1e3, 2)} mΩ·cm²（Si 为 ${sci(M.ds.R * 1e3, 2)}）。宽禁带还意味着本征载流子极少，可在 >200 °C 工作；SiC 的高热导利于散热。`,
        `Critical field grows roughly as E_g^2–2.5. A 10× higher ℰ_c allows a drift layer 10× thinner and 100× more heavily doped, cutting resistance by ~ℰ_c³ ≈ 1000×. Here ${M.m.n} at ${P.BV.toFixed(0)} V has ideal R_on,sp = ${sci(M.d.R * 1e3, 2)} mΩ·cm² (Si: ${sci(M.ds.R * 1e3, 2)}). A wide gap also means negligible intrinsic carriers, so operation above 200 °C; SiC's high thermal conductivity helps remove heat.`];
    },
  });

  /* ───── sic_mosfet ───── */
  L.define('sic_mosfet', {
    params: [
      { k: 'Dit', zh: '界面态密度 D_it', en: 'Interface-trap density D_it', min: 1e11, max: 1e13, def: 1e12, unit: 'cm⁻²eV⁻¹', log: true },
      { k: 'BV', zh: '额定耐压', en: 'Rating', min: 400, max: 3300, def: 1200, unit: 'V', log: true },
    ],
    model(P) {
      const much = 200 / (1 + P.Dit / 4e11);    // effective channel mobility (cm²/V·s)
      const Rch = 0.06 / much;   // Ω·cm² — channel term ∝ 1/μ_ch
      const Rd = ronIdeal(WBG.sic, P.BV) * 1.6;  // practical ≈ 1.6× ideal
      const Rsub = 0.35e-3, Rjfet = 0.3e-3;
      const parts = [[tr('沟道', 'channel'), Rch, COL.a1], ['JFET', Rjfet, COL.a2], [tr('漂移区', 'drift'), Rd, COL.a3], [tr('衬底', 'substrate'), Rsub, COL.dim]];
      return { much, parts, tot: parts.reduce((s, p) => s + p[1], 0) };
    },
    init(S) { S.tr = []; for (let i = 0; i < 40; i++) S.tr.push({ x: S.R(), f: S.R() }); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5), ih = Math.round((h - 18) / 2);
      const r = g.panel(6, 6, lw - 8, ih, tr('SiO₂/SiC 界面陷阱俘获沟道电子', 'SiO₂/SiC interface traps capture electrons'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, yi = r.y + r.h / 2;
      g.rect(x0, r.y + 34, x1 - x0, yi - r.y - 34, COL.ox); g.text('SiO₂', x0 + 6, r.y + 48, { size: 11, color: '#1a1a1a' }); g.rect(x0, yi, x1 - x0, r.y + r.h - 30 - yi, '#334a35'); g.text('4H-SiC', x0 + 6, r.y + r.h - 40, { size: 11 });
      const nT = Math.round(clamp(Math.log10(P.Dit / 1e11) / 2, 0, 1) * S.tr.length);
      S.tr.slice(0, nT).forEach((t) => { const x = x0 + t.x * (x1 - x0); const filled = Math.sin(S.t * 2 + t.f * 9) > 0; g.ctx.strokeStyle = COL.h; g.ctx.strokeRect(x - 3, yi - 3, 6, 6); if (filled) g.electron(x, yi, 2.5); });
      for (let i = 0; i < 10; i++) { const u = (S.t * 0.12 * M.much / 50 + i / 10) % 1; g.electron(x0 + u * (x1 - x0), yi + 10, 3.2); }
      g.text(tr(`有效沟道迁移率 μ_ch ≈ ${M.much.toFixed(0)} cm²/V·s（体 SiC ≈ 950）`, `effective channel μ_ch ≈ ${M.much.toFixed(0)} cm²/V·s (bulk ≈ 950)`), r.x + r.w / 2, r.y + r.h - 14, { size: 11.5, align: 'center', color: COL.ef });
      const rb = g.panel(6, ih + 12, lw - 8, h - ih - 18, tr(`R_on,sp = ${(M.tot * 1e3).toFixed(2)} mΩ·cm² 组成`, `R_on,sp = ${(M.tot * 1e3).toFixed(2)} mΩ·cm² breakdown`));
      let ax = rb.x + 16; const bw = rb.w - 32;
      M.parts.forEach(([n, v, c], i) => { const ww = bw * v / M.tot; g.rect(ax, rb.y + 36, ww, 26, c); ax += ww; g.rect(rb.x + 16, rb.y + 80 + i * 22, 12, 12, c); g.text(`${n}: ${(v * 1e3).toFixed(2)} mΩ·cm² (${(100 * v / M.tot).toFixed(0)}%)`, rb.x + 36, rb.y + 86 + i * 22, { size: 11.5 }); });
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [400, 3300], y: [0.5, 30], logx: true, logy: true, title: tr('R_on,sp vs 耐压：低压时沟道占主导', 'R_on,sp vs rating: channel dominates at low voltage'), xl: 'BV (V)', yl: 'mΩ·cm²' });
      [1e11, 1e12, 1e13].forEach((dit, k) => Pr.fn((b) => L.LABS.sic_mosfet.model({ Dit: dit, BV: b }).tot * 1e3, [COL.a1, COL.a4, COL.a3][k], Math.abs(Math.log10(dit / P.Dit)) < 0.5 ? 2.5 : 1.2));
      Pr.fn((b) => ronIdeal(WBG.sic, b) * 1e3, COL.dim, 1.3, [5, 3]); Pr.dot(P.BV, M.tot * 1e3, COL.ef);
      g.legend(Pr.X0 + 8, Pr.Y1 + 10, [[COL.a1, 'D_it = 10¹¹'], [COL.a4, '10¹²'], [COL.a3, '10¹³'], [COL.dim, tr('理想漂移极限', 'ideal drift limit'), 'dash']]);
    },
    caption(P, M) {
      return ['SiC 是唯一能热氧化长出 SiO₂ 的宽禁带半导体，因此能做成与硅工艺相似的 MOSFET。但界面上残留的碳与近界面氧化物陷阱密度高达 10¹²–10¹³ cm⁻²eV⁻¹，俘获并散射沟道电子，使沟道迁移率只有体材料的几十分之一。NO/N₂O 氮化退火把 D_it 降一个数量级，是 SiC MOSFET 商业化的关键；陷阱也导致阈值电压漂移（BTI）。',
        'SiC is the only wide-gap semiconductor that grows SiO₂ by thermal oxidation, so it makes MOSFETs much like silicon. But residual carbon and near-interface oxide traps (10¹²–10¹³ cm⁻²eV⁻¹) trap and scatter channel electrons, leaving channel mobility a small fraction of the bulk value. NO/N₂O nitridation anneals cut D_it by ~10×, key to commercial SiC MOSFETs; the traps also cause threshold drift (BTI).'];
    },
  });

  /* ───── hemt ───── */
  L.define('hemt', {
    params: [
      { k: 'x', zh: 'Al 组分 x', en: 'Al fraction x', min: 0.1, max: 0.4, step: 0.01, def: 0.25, unit: '' },
      { k: 'd', zh: 'AlGaN 厚度 d', en: 'AlGaN thickness d', min: 5, max: 40, step: 0.5, def: 25, unit: 'nm' },
      { k: 'Vg', zh: '栅压 V_G', en: 'Gate V_G', min: -6, max: 1, step: 0.05, def: 0, unit: 'V' },
    ],
    model(P) {
      // Ambacher et al. (2000): σ/q ≈ 5.45×10¹³·x cm⁻²; φ_B = 0.84 + 1.3x eV; ΔE_c = 0.7·(E_g(AlGaN) − E_g(GaN))
      const sig = 5.45e13 * P.x, phiB = 0.84 + 1.3 * P.x, dEc = 0.7 * (6.2 - 3.4) * P.x, eps = 9.5 * eps0, d = P.d * 1e-7;
      const ns0 = Math.max(0, sig - eps * (phiB - dEc) / (q * d));
      const Voff = (phiB - dEc) - q * sig * d / eps;
      const ns = Math.max(0, eps / (q * d) * (P.Vg - Voff));
      const Id = q * ns * 1.5e7 * 1e-4 * 1e3;   // saturated current per mm (A/mm) with v ≈ 1.5×10⁷ cm/s
      return { sig, phiB, dEc, ns0, Voff, ns, Id, eps };
    },
    init(S) { S.e = []; for (let i = 0; i < 30; i++) S.e.push({ u: S.R(), y: S.R() }); },
    step(S, dt) { S.e.forEach((e) => { e.u += dt * 0.5; if (e.u > 1) e.u -= 1; }); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const Pb = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [-P.d - 5, 30], y: [-1, Math.max(4, M.phiB - P.Vg + 0.6)], title: tr('能带图：AlGaN / GaN 界面形成三角势阱与二维电子气', 'Band diagram: triangular well and 2DEG at the AlGaN/GaN interface'), xl: tr('深度 z (nm)（0 = 界面）', 'depth z (nm) (0 = interface)'), yl: 'E (eV)', zeroX: true });
      const EF = 0, Ec0 = Math.max(-0.35, -0.35 * M.ns / 1e13);   // GaN Ec at interface (below EF when 2DEG present)
      const EcSurf = M.phiB - P.Vg;
      const zs = [], ec = [], ev = [];
      for (let i = 0; i <= 100; i++) { const z = -P.d + P.d * i / 100; zs.push(z); const e = EcSurf + (Ec0 + M.dEc - EcSurf) * (z + P.d) / P.d; ec.push(e); ev.push(e - (3.4 + 2.8 * P.x)); }
      for (let i = 0; i <= 60; i++) { const z = 30 * i / 60; zs.push(z); const e = Ec0 + 0.9 * (1 - Math.exp(-z / 6)); ec.push(e); ev.push(e - 3.4); }
      Pb.curve(zs, ec, COL.ec, 2.5); Pb.curve(zs, ev.map((v) => Math.max(v, -1)), COL.ev, 1.5);
      Pb.hline(EF, COL.ef, [4, 3], 'E_F'); Pb.vline(0, COL.dim, [2, 2]);
      Pb.label(-P.d / 2, -0.8, 'AlGaN', COL.dim, { align: 'center' }); Pb.label(15, -0.8, 'GaN', COL.dim, { align: 'center' });
      if (M.ns > 0) { g.ctx.fillStyle = 'rgba(78,168,255,0.35)'; g.ctx.beginPath(); g.ctx.moveTo(Pb.sx(0), Pb.sy(EF)); for (let i = 0; i <= 20; i++) { const z = 4 * i / 20; g.ctx.lineTo(Pb.sx(z), Pb.sy(Math.min(EF, Ec0 + 0.9 * (1 - Math.exp(-z / 6))))); } g.ctx.lineTo(Pb.sx(4), Pb.sy(EF)); g.ctx.fill(); S.e.slice(0, Math.round(clamp(M.ns / 1.5e13, 0, 1) * 30)).forEach((e) => g.electron(Pb.sx(0.3 + e.y * 2.5), Pb.sy(EF) + 4 - e.u * 6, 2.5, 0.9)); Pb.label(3, EF - 0.25, '2DEG', COL.e); }
      Pb.label(-P.d, EcSurf + 0.2, tr('栅（肖特基）', 'gate (Schottky)'), COL.metal, { size: 10 });
      const rows = [[tr('极化电荷 σ/q', 'polarisation σ/q'), sci(M.sig, 2) + ' cm⁻²'], ['ΔE_c', M.dEc.toFixed(2) + ' eV'], [tr('零栅压 n_s', 'n_s at V_G = 0'), sci(M.ns0, 2) + ' cm⁻²'], [tr('夹断电压 V_off', 'pinch-off V_off'), M.Voff.toFixed(2) + ' V'], [tr('当前 n_s', 'current n_s'), sci(M.ns, 2) + ' cm⁻²'], [tr('饱和电流（v≈1.5×10⁷）', 'sat. current (v≈1.5×10⁷)'), M.Id.toFixed(2) + ' A/mm']];
      const ih = Math.round((h - 18) / 2);
      const rp = g.panel(lw + 2, 6, w - lw - 8, ih, tr('无需掺杂：自发 + 压电极化在界面感生电子', 'No doping needed: spontaneous + piezo polarisation induce electrons'));
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 16, rp.y + 34 + i * 21, { size: 11.5, color: COL.dim }); g.text(b, rp.x + rp.w - 16, rp.y + 34 + i * 21, { size: 12, align: 'right' }); });
      const Pn = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [5, 40], y: [0, 2.2], title: tr('n_s vs 势垒厚度（V_G = 0）', 'n_s vs barrier thickness (V_G = 0)'), xl: 'd (nm)', yl: 'n_s (10¹³ cm⁻²)' });
      [0.15, 0.25, 0.35].forEach((x, k) => Pn.fn((dd) => L.LABS.hemt.model({ x, d: dd, Vg: 0 }).ns0 / 1e13, [COL.a4, COL.a1, COL.a3][k], Math.abs(x - P.x) < 0.05 ? 2.5 : 1.2));
      Pn.dot(P.d, M.ns0 / 1e13, COL.ef); g.legend(Pn.X0 + 8, Pn.Y1 + 10, [[COL.a4, 'x = 0.15'], [COL.a1, '0.25'], [COL.a3, '0.35']]);
    },
    caption(P, M) {
      return [`纤锌矿 GaN/AlGaN 具有强自发极化和压电极化，界面处固定极化电荷 σ ≈ ${sci(M.sig, 1)} q/cm² 吸引电子聚集在 GaN 一侧的三角势阱中，形成 ~10¹³ cm⁻² 的二维电子气（2DEG）。电子远离电离杂质，迁移率 ~2000 cm²/V·s，加上高击穿场强，使 GaN HEMT 成为 5G 射频与快充的主力。天然常开（V_off = ${M.Voff.toFixed(1)} V），常关型需 p-GaN 栅或凹槽栅。`,
        `Wurtzite GaN/AlGaN has strong spontaneous and piezoelectric polarisation; the fixed interface charge σ ≈ ${sci(M.sig, 1)} q/cm² draws electrons into a triangular well on the GaN side, a ~10¹³ cm⁻² two-dimensional electron gas (2DEG). Free of ionised impurities, it reaches ~2000 cm²/V·s; with a high breakdown field this makes GaN HEMTs the workhorse of 5G RF and fast chargers. They are normally-on (V_off = ${M.Voff.toFixed(1)} V); normally-off needs a p-GaN or recessed gate.`];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
