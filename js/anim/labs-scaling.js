/* 芯理 DeviceLab — labs: short-channel effects and advanced transistors (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, eng, clamp, tr } = U;
  const D = () => root.DevPhys;
  const kT = 0.025852, q = 1.602e-19, eps0 = 8.854e-14, esi = 11.7 * eps0;

  /* natural length λ for planar / double-gate / GAA (Yan, Ourmazd & Lee 1992; Colinge) in nm */
  function lambda(kind, tsi, tox, kox) {
    const er = 11.7 / (kox || 3.9);
    if (kind === 'planar') return Math.sqrt(er * tsi * tox);
    if (kind === 'dg') return Math.sqrt(er * tsi * tox / 2);
    if (kind === 'tg') return Math.sqrt(er * tsi * tox / 3);
    return Math.sqrt(er * tsi * tox / 4) * 1.0;   // gate-all-around (cylindrical approx.)
  }
  /* channel potential barrier with 2-D coupling: ψ(x) = ψL + (Vbi−ψL)·sinh((L−x)/λ)/sinh(L/λ) + (Vbi+Vds−ψL)·sinh(x/λ)/sinh(L/λ) */
  function barrier(Lg, lam, Vds, psiL, Vbi) {
    let mn = Infinity, xm = 0; const s = Math.sinh(Lg / lam);
    for (let i = 0; i <= 200; i++) { const x = Lg * i / 200; const p = psiL + (Vbi - psiL) * Math.sinh((Lg - x) / lam) / s + (Vbi + Vds - psiL) * Math.sinh(x / lam) / s; if (p < mn) { mn = p; xm = x; } }
    return { psiMin: mn, xm };
  }
  /* short-channel FET quantities from barrier model: SS and DIBL (EKV-like scaling of ideal) */
  function sce(kind, Lg, tsi, tox) {
    const lam = lambda(kind, tsi, tox), r = Lg / (2 * lam);
    const ss = 60 / Math.max(0.02, 1 - 2 * Math.exp(-r)) * (kind === 'planar' ? 1.15 : 1.03);
    const dibl = 1000 * 2 * Math.exp(-r) * 0.8;           // mV/V
    return { lam, ss: Math.min(ss, 400), dibl: Math.min(dibl, 1500) };
  }

  /* ───── velocity_sat ───── */
  L.define('velocity_sat', {
    params: [
      { k: 'L', zh: '沟道长度 L', en: 'Channel length L', min: 0.02, max: 5, def: 0.1, unit: 'µm', log: true },
      { k: 'Vgs', zh: 'V_GS', en: 'V_GS', min: 0.3, max: 1.5, step: 0.01, def: 1, unit: 'V' },
    ],
    model(P) {
      const base = { type: 'n', mat: 'si', Na: 3e17, tox: 1.5e-7, W: 1e-4, mu: 300, Vt: 0.3, lambda: 0 };
      const id = (vg, Lm, vs) => D().mosfet.id(Object.assign({}, base, { L: Lm * 1e-4, Vgs: vg, Vds: 1.2, vsat: vs }));
      const Esat = 2 * 1e7 / 300;   // V/cm (2vsat/μ)
      return { id, Esat, Ec: (P.Vgs - 0.3) / (P.L * 1e-4) };
    },
    init(S) { S.e = []; for (let i = 0; i < 18; i++) S.e.push({ u: S.R(), y: S.R() }); },
    step(S, dt, P, M) {
      const vLong = (300 * M.Ec) / 1e7, v = Math.min(vLong, 1) / (1 + Math.min(vLong, 1) * 0) ; const vis = clamp(Math.min(vLong, 1 / (1 / vLong + 1)), 0.03, 1);
      void v;
      S.e.forEach((e) => { e.u += dt * 0.5 * vis; if (e.u > 1) e.u -= 1; });
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const ih = Math.round((h - 18) / 2);
      const Pv = g.plot({ x: 6, y: 6, w: lw - 8, h: ih }, { x: [1e2, 1e6], y: [1e4, 3e7], logx: true, logy: true, title: tr('沟道电子漂移速度 v(ℰ)', 'Channel electron velocity v(ℰ)'), xl: 'ℰ (V/cm)', yl: 'v (cm/s)' });
      Pv.fn((E) => 300 * E / (1 + 300 * E / 1e7), COL.e, 2.5); Pv.fn((E) => 300 * E, COL.dim, 1, [4, 3]); Pv.hline(1e7, COL.a3, [3, 3], 'v_sat');
      Pv.dot(M.Ec, 300 * M.Ec / (1 + 300 * M.Ec / 1e7), COL.ef); Pv.label(2e2, 1.5e7, tr(`当前平均沟道电场 ≈ ${sci(M.Ec, 2)} V/cm`, `mean channel field ≈ ${sci(M.Ec, 2)} V/cm`), COL.ef, { size: 10 });
      const r = g.panel(6, ih + 12, lw - 8, h - ih - 18, tr('沟道中的电子：速度被“封顶”', 'Electrons in the channel: speed is capped'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, yc = r.y + r.h / 2 + 6;
      g.rect(x0, yc - 22, x1 - x0, 44, 'rgba(78,168,255,0.15)');
      S.e.forEach((e) => g.electron(x0 + e.u * (x1 - x0), yc - 16 + e.y * 32, 4));
      g.text(tr('短沟道：大部分沟道都处在 v ≈ v_sat 的饱和区', 'short channel: most of it runs at v ≈ v_sat'), r.x + r.w / 2, r.y + r.h - 14, { size: 11, align: 'center', color: COL.dim });
      const Pi = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0.3, 1.5], y: [0, M.id(1.5, P.L, 1e7) * 1.1e3], title: tr('I_D–V_GS：有速度饱和（实线）vs 无（虚线）', 'I_D–V_GS: with velocity saturation (solid) vs without (dashed)'), xl: 'V_GS (V)', yl: 'I_D (mA/µm)' });
      Pi.fn((v) => M.id(v, P.L, 1e7) * 1e3, COL.a4, 2.5); Pi.fn((v) => M.id(v, P.L, 1e14) * 1e3, COL.dim, 1.5, [5, 3]); Pi.dot(P.Vgs, M.id(P.Vgs, P.L, 1e7) * 1e3, COL.ef);
      const Pl = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [0.02, 5], y: [1e-3, 10], logx: true, logy: true, title: tr('I_D vs L：长沟道 ∝ 1/L，短沟道趋于饱和 I = WC_ox(V_GS−V_T)v_sat', 'I_D vs L: ∝ 1/L when long, saturates at WC_ox(V_GS−V_T)v_sat when short'), xl: 'L (µm)', yl: 'I_D (mA/µm)' });
      Pl.fn((Lm) => M.id(P.Vgs, Lm, 1e7) * 1e3, COL.a4, 2.5); Pl.fn((Lm) => M.id(P.Vgs, Lm, 1e14) * 1e3, COL.dim, 1.5, [5, 3]); Pl.dot(P.L, M.id(P.Vgs, P.L, 1e7) * 1e3, COL.ef);
    },
    caption(P, M) {
      return ['电场超过特征场 ℰ_c = v_sat/μ（~3×10⁴ V/cm）的量级后，电子从电场获得的能量都通过发射光学声子损失掉，速度饱和在 v_sat ≈ 10⁷ cm/s。短沟道器件中 I_D 由 (V_GS − V_T)² 变为近似线性，且缩短 L 不再按比例增大电流（右图 I–V 模型在 ℰ_sat = 2v_sat/μ ≈ 6.7×10⁴ V/cm 处由迁移率区接到饱和区）——这就是为何业界转向提高 v_inj（应变、III-V）与减小寄生电阻。', 'Once the field reaches the order of the critical field ℰ_c = v_sat/μ (~3×10⁴ V/cm), electrons dump the extra field energy into optical phonons and their velocity saturates near 10⁷ cm/s. In short devices I_D becomes roughly linear rather than quadratic in (V_GS − V_T), and shrinking L no longer raises current proportionally (the I–V model at right splices mobility to saturation at ℰ_sat = 2v_sat/μ ≈ 6.7×10⁴ V/cm) — hence the push to higher injection velocity (strain, III-V) and lower parasitic resistance.'];
    },
  });

  /* ───── vt_rolloff ───── */
  L.define('vt_rolloff', {
    params: [
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 20, max: 1000, def: 100, unit: 'nm', log: true },
      { k: 'tox', zh: 't_ox', en: 't_ox', min: 1, max: 10, step: 0.1, def: 2, unit: 'nm' },
      { k: 'xj', zh: '结深 x_j', en: 'Junction depth x_j', min: 10, max: 200, step: 1, def: 50, unit: 'nm' },
    ],
    model(P) {
      const s = (Lm) => D().mosfet.scl({ mat: 'si', L: Lm * 1e-7, tox: P.tox * 1e-7, xj: P.xj * 1e-7, Na: 3e17, Vds: 0.05 });
      const Vt0 = D().mos.vt({ mat: 'si', Na: 3e17, tox: P.tox * 1e-7, epsOx: 3.9, Vfb: -0.98 });
      return { s, Vt0, cur: s(P.L) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('电荷共享：源漏耗尽区“分担”了栅下的耗尽电荷', 'Charge sharing: S/D depletion takes over part of the gate depletion charge'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, top = r.y + 90, Wd = 70;
      const gL = clamp((P.L / 300) * (x1 - x0 - 120), 20, x1 - x0 - 100), gx0 = (x0 + x1) / 2 - gL / 2, gx1 = gx0 + gL;
      g.rect(x0, top, x1 - x0, r.h - 100, COL.p);
      const xjp = clamp(P.xj / 2, 6, 70);
      g.ctx.fillStyle = '#2b5a8f'; g.ctx.beginPath(); g.ctx.ellipse(gx0 - 30, top, 50, xjp, 0, 0, Math.PI); g.ctx.fill(); g.ctx.beginPath(); g.ctx.ellipse(gx1 + 30, top, 50, xjp, 0, 0, Math.PI); g.ctx.fill();
      g.rect(gx0, top - 8, gL, 8, COL.ox); g.rect(gx0, top - 36, gL, 28, '#5b6573'); g.text('G', (gx0 + gx1) / 2, top - 22, { align: 'center', bold: true });
      // trapezoid of gate-controlled charge
      const share = Math.min(gL / 2, Wd * 0.9);
      g.ctx.fillStyle = 'rgba(126,231,135,0.25)'; g.ctx.beginPath(); g.ctx.moveTo(gx0, top); g.ctx.lineTo(gx1, top); g.ctx.lineTo(gx1 - share, top + Wd); g.ctx.lineTo(gx0 + share, top + Wd); g.ctx.closePath(); g.ctx.fill();
      g.ctx.fillStyle = 'rgba(255,166,87,0.25)'; g.ctx.beginPath(); g.ctx.moveTo(gx0, top); g.ctx.lineTo(gx0 + share, top + Wd); g.ctx.lineTo(gx0, top + Wd); g.ctx.fill(); g.ctx.beginPath(); g.ctx.moveTo(gx1, top); g.ctx.lineTo(gx1 - share, top + Wd); g.ctx.lineTo(gx1, top + Wd); g.ctx.fill();
      g.line(x0, top + Wd, x1, top + Wd, 'rgba(255,255,255,0.4)', 1, [4, 3]);
      g.text(tr('绿色：真正由栅控制的电荷（梯形）', 'green: charge the gate really controls (trapezoid)'), r.x + r.w / 2, r.y + r.h - 46, { size: 11, align: 'center', color: COL.a1 });
      g.text(tr('橙色：被源/漏结分担的电荷 → V_T 降低', 'orange: charge shared with S/D junctions → lower V_T'), r.x + r.w / 2, r.y + r.h - 26, { size: 11, align: 'center', color: COL.a3 });
      g.text(`L = ${P.L.toFixed(0)} nm`, (gx0 + gx1) / 2, top - 50, { align: 'center', color: COL.ef });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [20, 1000], y: [M.Vt0 - 0.6, M.Vt0 + 0.1], logx: true, title: tr(`V_T 滚降：ΔV_T ∝ e^(−L/2λ)，λ = ${(M.cur.lambda * 1e7).toFixed(1)} nm`, `V_T roll-off: ΔV_T ∝ e^(−L/2λ), λ = ${(M.cur.lambda * 1e7).toFixed(1)} nm`), xl: 'L (nm)', yl: 'V_T (V)' });
      Pv.fn((Lm) => M.Vt0 + M.s(Lm).rolloff, COL.a4, 2.5); Pv.hline(M.Vt0, COL.dim, [3, 3], tr('长沟道 V_T', 'long-channel V_T')); Pv.dot(P.L, M.Vt0 + M.cur.rolloff, COL.ef);
    },
    caption(P, M) {
      return [`栅长缩短到与耗尽深度、结深可比时，源漏结的电场“侵入”沟道，栅只需支撑更少的耗尽电荷就能反型，V_T 下降。特征尺度是自然长度 λ ≈ √(ε_s t_ox x_dep/ε_ox)：L 需大于约 5–10λ 才能忽略。当前 ΔV_T = ${(M.cur.rolloff * 1000).toFixed(0)} mV。工艺波动导致 L 偏差时，V_T 随之波动——这是芯片良率的大敌。`,
        `When L becomes comparable to the depletion depth and junction depth, S/D fields reach into the channel, the gate supports less depletion charge and V_T drops. The scale is the natural length λ ≈ √(ε_s t_ox x_dep/ε_ox); L must exceed ~5–10λ to ignore it. Now ΔV_T = ${(M.cur.rolloff * 1000).toFixed(0)} mV. Since L varies with process, V_T varies with it — a yield killer.`];
    },
  });

  /* ───── dibl ───── */
  L.define('dibl', {
    params: [
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 10, max: 200, step: 1, def: 30, unit: 'nm' },
      { k: 'Vds', zh: 'V_DS', en: 'V_DS', min: 0.05, max: 1.2, step: 0.01, def: 0.8, unit: 'V' },
      { k: 'lam', zh: '自然长度 λ', en: 'Natural length λ', min: 3, max: 20, step: 0.1, def: 8, unit: 'nm' },
    ],
    model(P) {
      const Vbi = 0.9, psiL = 0.45;   // long-channel surface potential in subthreshold (V)
      const prof = (Vds) => { const xs = [], Ec = []; const s = Math.sinh(P.L / P.lam); for (let i = 0; i <= 160; i++) { const x = -15 + (P.L + 30) * i / 160; xs.push(x); let p; if (x < 0) p = Vbi; else if (x > P.L) p = Vbi + Vds; else p = psiL + (Vbi - psiL) * Math.sinh((P.L - x) / P.lam) / s + (Vbi + Vds - psiL) * Math.sinh(x / P.lam) / s; Ec.push(-p + Vbi); } return { xs, Ec }; };
      const b = (Vds) => barrier(P.L, P.lam, Vds, psiL, Vbi);
      const dE = b(P.Vds).psiMin - b(0.05).psiMin;      // barrier lowering (V)
      const m = 1.1, dVt = -dE * m, DIBL = Math.abs(dVt) / Math.max(0.01, P.Vds - 0.05) * 1000;
      const id = (vg, Vds) => { const bb = b(Vds).psiMin; return 1e-7 * Math.exp((vg - 0.3 + (bb - psiL) * m) / (m * kT)) / (1 + Math.exp((vg - 0.3 + (bb - psiL) * m) / (m * kT)) / 1e4); };
      return { prof, b, dE, DIBL, id, Vbi };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const lo = M.prof(0.05), hi = M.prof(P.Vds);
      const Pb = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [-15, P.L + 15], y: [-1.4, 0.7], title: tr('沟道表面导带 E_c(x)：漏压“压低”源端势垒', 'Surface conduction band E_c(x): drain bias pulls down the source barrier'), xl: 'x (nm)', yl: 'E_c (eV)' });
      g.ctx.fillStyle = 'rgba(91,101,115,0.25)'; g.ctx.fillRect(Pb.sx(0), Pb.Y1, Pb.sx(P.L) - Pb.sx(0), Pb.Y0 - Pb.Y1); Pb.label(P.L / 2, 0.62, tr('栅下沟道', 'under the gate'), COL.dim, { align: 'center', size: 10 });
      Pb.curve(lo.xs, lo.Ec, COL.dim, 1.8, [5, 3]); Pb.curve(hi.xs, hi.Ec, COL.ec, 2.5);
      const bl = M.b(0.05), bh = M.b(P.Vds);
      Pb.dot(bl.xm, -bl.psiMin + M.Vbi, COL.dim, 4); Pb.dot(bh.xm, -bh.psiMin + M.Vbi, COL.ef, 5);
      Pb.label(P.L * 0.5, -bh.psiMin + M.Vbi + 0.12, tr(`势垒降低 ${(M.dE * 1000).toFixed(0)} meV`, `barrier lowered by ${(M.dE * 1000).toFixed(0)} meV`), COL.ef, { align: 'center' });
      for (let i = 0; i < 6; i++) { const u = (S.t * 0.3 + i / 6) % 1, x = -12 + u * (P.L + 25); const k = clamp(Math.round(((x + 15) / (P.L + 30)) * 160), 0, 160); g.electron(Pb.sx(x), Pb.sy(Math.max(hi.Ec[k], x < bh.xm ? -bh.psiMin + M.Vbi : hi.Ec[k])) - 6, 3.5, 0.9); }
      g.legend(Pb.X0 + 8, Pb.Y0 - 12, [[COL.dim, 'V_DS = 0.05 V', 'dash'], [COL.ec, `V_DS = ${P.Vds.toFixed(2)} V`]]);
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 0.8], y: [1e-12, 1e-3], logy: true, title: tr(`log I_D–V_GS 平移：DIBL = ${M.DIBL.toFixed(0)} mV/V`, `log I_D–V_GS shifts: DIBL = ${M.DIBL.toFixed(0)} mV/V`), xl: 'V_GS (V)', yl: 'I_D (A/µm)', ny: 5 });
      Pl.fn((v) => M.id(v, 0.05), COL.dim, 2, [5, 3]); Pl.fn((v) => M.id(v, P.Vds), COL.a4, 2.5);
      Pl.hline(1e-7, COL.a1, [2, 3], tr('V_T 判据 100 nA/µm', 'V_T criterion 100 nA/µm'));
    },
    caption(P, M) {
      return [`长沟道时源端势垒只由栅决定；短沟道时漏端电场经由自然长度 λ 耦合到源端（∝ e^(−L/2λ)），漏压升高把势垒压低——相当于漏极也在“开门”。结果：高 V_DS 下 V_T 降低、关态漏电指数上升。L/λ = ${(P.L / P.lam).toFixed(1)}，DIBL ≈ ${M.DIBL.toFixed(0)} mV/V（先进工艺要求 < 50–100 mV/V）。`,
        `In a long channel only the gate sets the source barrier; in a short one the drain field couples to it through the natural length λ (∝ e^(−L/2λ)), so raising V_DS lowers the barrier — the drain also "opens the door". Result: V_T drops at high V_DS and off-current rises exponentially. L/λ = ${(P.L / P.lam).toFixed(1)}, DIBL ≈ ${M.DIBL.toFixed(0)} mV/V (advanced nodes want < 50–100 mV/V).`];
    },
  });

  /* ───── punch_through ───── */
  L.define('punch_through', {
    params: [
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 40, max: 400, step: 1, def: 120, unit: 'nm' },
      { k: 'Vds', zh: 'V_DS', en: 'V_DS', min: 0, max: 5, step: 0.05, def: 2, unit: 'V' },
      { k: 'Na', zh: '体 / 晕环掺杂', en: 'Body / halo doping', min: 1e16, max: 1e18, def: 1e17, unit: 'cm⁻³', log: true },
    ],
    model(P) {
      const Vbi = 0.9, w = (V) => Math.sqrt(2 * esi * (Vbi + V) / (q * P.Na)) * 1e7;   // nm
      const ws = w(0), wd = w(P.Vds), gap = P.L - ws - wd;
      // punch-through voltage: ws + wd(Vpt) = L
      let lo = 0, hi = 100; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; (w(0) + w(m) < P.L) ? lo = m : hi = m; }
      return { ws, wd, gap, Vpt: lo, w };
    },
    init(S) { S.e = []; },
    step(S, dt, P, M) { if (M.gap < 0 && S.R() < dt * 8) S.e.push({ u: 0, d: 0.4 + S.R() * 0.5 }); S.e.forEach((e) => { e.u += dt * 0.5; }); S.e = S.e.filter((e) => e.u < 1); },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.58);
      const r = g.panel(6, 6, lw - 8, h - 12, M.gap < 0 ? tr('穿通！源漏耗尽区在体内相连，栅失去控制', 'Punch-through! S and D depletion regions merge in the bulk; the gate loses control') : tr('源、漏耗尽区之间仍有中性区（势垒）', 'A neutral region (barrier) still separates S and D depletion'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, top = r.y + 130, H = r.h - 150;
      const sc = (x1 - x0 - 140) / Math.max(P.L, 1), xs = x0 + 70, xd = xs + P.L * sc;
      g.rect(x0, top, x1 - x0, H, COL.p);
      g.rect(xs, top - 8, xd - xs, 8, COL.ox); g.rect(xs, top - 34, xd - xs, 26, '#5b6573');
      g.rect(x0, top, xs - x0, 40, '#2b5a8f'); g.rect(xd, top, x1 - xd, 40, '#2b5a8f');
      const rS = M.ws * sc, rD = M.wd * sc;
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(x0, top, x1 - x0, H); g.ctx.clip();
      g.ctx.fillStyle = 'rgba(255,255,255,0.12)'; g.ctx.beginPath(); g.ctx.ellipse(xs, top + 20, rS, Math.min(H - 20, rS * 1.0 + 20), 0, -Math.PI / 2, Math.PI / 2); g.ctx.fill();
      g.ctx.beginPath(); g.ctx.ellipse(xd, top + 20, rD, Math.min(H - 20, rD * 1.0 + 20), 0, Math.PI / 2, Math.PI * 1.5); g.ctx.fill(); g.ctx.restore();
      g.text(tr('源耗尽', 'S depletion'), xs + 4, top + 56, { size: 10, color: COL.dim }); g.text(tr('漏耗尽', 'D depletion'), xd - 4, top + 56, { size: 10, color: COL.dim, align: 'right' });
      S.e.forEach((e) => { const x = xs + e.u * (xd - xs), y = top + 20 + e.d * Math.min(H - 30, (rS + rD) * 0.5) * Math.sin(e.u * Math.PI); g.electron(x, y, 3.5); });
      const rows = [[tr('源耗尽宽度', 'S depletion width'), M.ws.toFixed(0) + ' nm'], [tr('漏耗尽宽度', 'D depletion width'), M.wd.toFixed(0) + ' nm'], [tr('剩余间隙', 'remaining gap'), M.gap.toFixed(0) + ' nm'], [tr('穿通电压 V_PT', 'punch-through V_PT'), M.Vpt > 99 ? '>100 V' : M.Vpt.toFixed(2) + ' V']];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + 26 + i * 0 + i * 16, { size: 11, color: COL.dim }); g.text(b, r.x + 170, r.y + 26 + i * 16, { size: 11 }); });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [40, 400], y: [0, 10], title: tr('穿通电压 vs 栅长（三种掺杂）', 'Punch-through voltage vs L (three dopings)'), xl: 'L (nm)', yl: 'V_PT (V)' });
      [[1e16, COL.a2], [1e17, COL.a4], [1e18, COL.a1]].forEach(([N, c]) => Pv.fn((Lm) => { const ww = (V) => Math.sqrt(2 * esi * (0.9 + V) / (q * N)) * 1e7; let lo = 0, hi = 40; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; (ww(0) + ww(m) < Lm) ? lo = m : hi = m; } return lo; }, c, Math.abs(Math.log10(N / P.Na)) < 0.3 ? 2.5 : 1.3));
      Pv.dot(P.L, Math.min(10, M.Vpt), COL.ef); Pv.hline(P.Vds, COL.ef, [3, 3], 'V_DS');
      g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a2, '10¹⁶'], [COL.a4, '10¹⁷'], [COL.a1, '10¹⁸ cm⁻³']]);
    },
    caption(P, M) {
      return ['DIBL 的极端情形：漏耗尽区一直扩展到与源耗尽区相连，电子不再需要翻越栅控制的势垒，而是从体内深处直接流过——电流随 V_DS 急剧上升且几乎不受栅压控制。对策：提高体掺杂或在源漏边做“晕环（halo/pocket）”注入、减小结深，最终用 SOI/FinFET 把体区拿掉。', 'The extreme case of DIBL: the drain depletion spreads until it merges with the source depletion, so electrons no longer climb a gate-controlled barrier and instead flow deep in the bulk — current soars with V_DS and ignores the gate. Remedies: heavier body doping or halo/pocket implants, shallower junctions, and finally removing the bulk altogether with SOI/FinFETs.'];
    },
  });

  /* ───── gate_leakage ───── */
  L.define('gate_leakage', {
    params: [
      { k: 'eot', zh: '等效氧化层厚度 EOT', en: 'Equivalent oxide thickness EOT', min: 0.6, max: 4, step: 0.05, def: 1.2, unit: 'nm' },
      { k: 'Vox', zh: '氧化层压降 V_ox', en: 'Oxide voltage V_ox', min: 0.2, max: 2, step: 0.02, def: 1, unit: 'V' },
    ],
    choices: [{ k: 'diel', zh: '栅介质', en: 'Gate dielectric', opts: [['sio2', 'SiO₂ (k = 3.9)', 'SiO₂ (k = 3.9)'], ['hfo2', 'HfO₂ (k ≈ 22)', 'HfO₂ (k ≈ 22)']] }],
    model(P) {
      const D_ = { sio2: { k: 3.9, phi: 3.1, m: 0.42 }, hfo2: { k: 22, phi: 1.5, m: 0.18 } }[P.diel];
      const tphys = P.eot * D_.k / 3.9;   // nm
      // J = A·T_WKB·V_ox². A is fixed once so that SiO₂ at 1.5 nm, 1 V gives 10 A/cm² (order of measured direct-tunnelling data);
      // the curve shape (slope per nm, bias and dielectric dependence) comes from the WKB transmission.
      const T_ = (eot, Vox, d) => D().tunnel.wkb({ V0: d.phi, E: 0, width: eot * d.k / 3.9 * 1e-7, m: d.m, V1: Math.max(0, d.phi - Vox) });
      const SIO2 = { k: 3.9, phi: 3.1, m: 0.42 }, A = 10 / T_(1.5, 1, SIO2);
      const J = (eot, Vox, d) => A * T_(eot, Vox, d) * Vox * Vox;
      return { D_, tphys, J, cur: J(P.eot, P.Vox, D_), j12: J(1.2, 1, SIO2), j15: 10 };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr(`同样 EOT = ${P.eot} nm：物理厚度 ${M.tphys.toFixed(2)} nm`, `Same EOT = ${P.eot} nm: physical thickness ${M.tphys.toFixed(2)} nm`));
      const x0 = r.x + 40, sc = clamp((r.w - 120) / Math.max(7, M.tphys * 1.4), 10, 120), xb = x0 + 50, xe = xb + M.tphys * sc, yE = (E) => r.y + r.h * 0.6 - E * 60;
      g.rect(r.x + 14, yE(0), xb - r.x - 14, 60, 'rgba(78,168,255,0.35)'); g.text(tr('沟道电子', 'channel e⁻'), r.x + 18, yE(0) + 72, { size: 10, color: COL.dim });
      g.ctx.fillStyle = P.diel === 'sio2' ? 'rgba(199,164,107,0.4)' : 'rgba(126,231,135,0.3)'; g.ctx.beginPath(); g.ctx.moveTo(xb, yE(0)); g.ctx.lineTo(xb, yE(M.D_.phi)); g.ctx.lineTo(xe, yE(M.D_.phi - P.Vox)); g.ctx.lineTo(xe, yE(-P.Vox)); g.ctx.closePath(); g.ctx.fill();
      g.line(xb, yE(M.D_.phi), xe, yE(M.D_.phi - P.Vox), COL.text, 2); g.line(xe, yE(-P.Vox), r.x + r.w - 14, yE(-P.Vox), COL.metal, 2);
      g.text(`φ_B = ${M.D_.phi} eV`, xb + 4, yE(M.D_.phi) - 10, { size: 11, color: COL.text });
      g.text(tr('栅', 'gate'), r.x + r.w - 30, yE(-P.Vox) - 10, { size: 11, color: COL.metal });
      // decaying wave
      const kap = Math.sqrt(26.25 * M.D_.m * M.D_.phi);
      g.ctx.strokeStyle = COL.a4; g.ctx.lineWidth = 2; g.ctx.beginPath();
      for (let i = 0; i <= 300; i++) { const x = r.x + 20 + i * (r.w - 40) / 300; let a; if (x < xb) a = 1; else if (x < xe) a = Math.exp(-kap * (x - xb) / sc); else a = Math.exp(-kap * M.tphys); const y = yE(0.1) - 30 * a * Math.sin((x - r.x) * 0.15 - S.t * 6); i ? g.ctx.lineTo(x, y) : g.ctx.moveTo(x, y); }
      g.ctx.stroke();
      g.text(tr(`零偏矩形势垒穿透 e^{−2κt} ≈ ${sci(Math.exp(-2 * kap * M.tphys), 1)}`, `zero-bias rectangular-barrier penetration e^{−2κt} ≈ ${sci(Math.exp(-2 * kap * M.tphys), 1)}`), r.x + r.w / 2, r.y + r.h - 40, { size: 12, align: 'center', color: COL.ef });
      g.text(tr(`偏置梯形势垒下 J_g ≈ ${sci(M.cur, 2)} A/cm²（标定：1.5 nm SiO₂、1 V → 10）`, `biased (trapezoidal) barrier: J_g ≈ ${sci(M.cur, 2)} A/cm² (cal.: 1.5 nm SiO₂, 1 V → 10)`), r.x + r.w / 2, r.y + r.h - 18, { size: 12, align: 'center' });
      const Pj = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0.6, 4], y: [1e-10, 1e6], logy: true, title: tr('直接隧穿漏电 vs EOT（V_ox 固定）', 'Direct-tunnelling leakage vs EOT (fixed V_ox)'), xl: 'EOT (nm)', yl: 'J_g (A/cm²)', ny: 6 });
      Pj.fn((e) => M.J(e, P.Vox, { k: 3.9, phi: 3.1, m: 0.42 }), COL.ox, 2.5); Pj.fn((e) => M.J(e, P.Vox, { k: 22, phi: 1.5, m: 0.18 }), COL.a1, 2.5);
      Pj.hline(1, COL.h, [3, 3], tr('~1 A/cm²：功耗上限（高性能）', '~1 A/cm²: power limit (high-perf.)'));
      Pj.dot(P.eot, M.cur, COL.ef);
      g.legend(Pj.X0 + 8, Pj.Y1 + 10, [[COL.ox, 'SiO₂'], [COL.a1, 'HfO₂']]);
    },
    caption(P, M) {
      return [`SiO₂ 每减薄 ~0.2 nm，直接隧穿电流约增大一个数量级：本模型（以 1.5 nm、1 V 约 10 A/cm² 标定）在 1.2 nm（约 5 个原子层）给出 ~${sci(M.j12, 1)} A/cm²，远超高性能器件 ~1 A/cm² 的上限，栅氧无法再减薄。` + '高 k 介质用更大的介电常数换取更厚的物理层：同样的 EOT（同样的栅控能力），物理厚度大 ~5 倍，隧穿指数项大幅下降——尽管 HfO₂ 的势垒更低。2007 年 Intel 45 nm 首次量产 HKMG。', `Direct-tunnelling current in SiO₂ rises about tenfold for every ~0.2 nm removed: this model (calibrated to ~10 A/cm² at 1.5 nm, 1 V) gives ~${sci(M.j12, 1)} A/cm² at 1.2 nm (about five atomic layers), far above the ~1 A/cm² high-performance limit, so the oxide cannot thin further.` + ' High-k dielectrics trade permittivity for thickness: the same EOT (same gate control) with ~5× the physical thickness, collapsing the tunnelling exponent despite HfO₂\'s lower barrier. Intel first shipped HKMG at 45 nm in 2007.'];
    },
  });

  /* ───── eot ───── */
  L.define('eot', {
    params: [
      { k: 'thk', zh: '高 k 层厚度', en: 'High-k thickness', min: 0.5, max: 4, step: 0.05, def: 1.8, unit: 'nm' },
      { k: 'k', zh: '高 k 介电常数', en: 'High-k permittivity', min: 8, max: 40, step: 0.5, def: 20, unit: '' },
      { k: 'til', zh: 'SiO₂ 界面层', en: 'SiO₂ interfacial layer', min: 0, max: 1.5, step: 0.05, def: 0.5, unit: 'nm' },
    ],
    choices: [{ k: 'gate', zh: '栅电极', en: 'Gate electrode', opts: [['metal', '金属栅', 'metal gate'], ['poly', '多晶硅栅（有耗尽）', 'poly gate (depletes)']] }],
    model(P) {
      const eotHK = P.thk * 3.9 / P.k, eot = P.til + eotHK, qm = 0.35, polyD = P.gate === 'poly' ? 0.4 : 0;   // nm (inversion centroid & poly depletion in SiO2-equivalent)
      const cet = eot + qm + polyD;
      return { eotHK, eot, qm, polyD, cet };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('栅叠层（物理厚度，按比例）', 'Gate stack (physical thickness, to scale)'));
      const sc = clamp((r.w - 120) / (P.til + P.thk + 3), 20, 90), x = r.x + 40, y0 = r.y + 60, H = r.h - 150;
      let cx = x;
      let k = 0; const seg = (wd, c, lab) => { if (wd <= 0) return; g.rect(cx, y0, wd, H, c); const yl = y0 + H + 14 + (k++ % 2) * 16; g.line(cx + wd / 2, y0 + H, cx + wd / 2, yl - 6, COL.dim, 1); g.text(lab, cx + wd / 2, yl, { size: 10, align: 'center', color: COL.dim }); cx += wd; };
      seg(40, COL.p, 'Si'); seg(1.0 * sc, 'rgba(78,168,255,0.5)', tr('反型电荷质心 ~1 nm', 'inversion centroid ~1 nm'));
      seg(P.til * sc, COL.ox, 'SiO₂ IL'); seg(P.thk * sc, 'rgba(126,231,135,0.6)', `HK k=${P.k}`);
      if (P.gate === 'poly') seg(M.polyD * sc * 3, 'rgba(255,255,255,0.15)', tr('多晶耗尽', 'poly depl.'));
      seg(Math.max(30, r.x + r.w - 20 - cx), P.gate === 'poly' ? '#7a6a8a' : '#5b6573', P.gate === 'poly' ? 'n⁺ poly' : 'TiN/W');
      for (let i = 0; i < 6; i++) g.electron(x + 40 + (1.0 * sc) / 2 + Math.sin(S.t * 3 + i) * 2, y0 + 12 + i * (H - 24) / 5, 3);
      g.text('EOT = t_IL + t_HK·(3.9/k_HK)', r.x + r.w / 2, r.y + 32, { size: 12, align: 'center' });
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('串联电容的“等效 SiO₂ 厚度”预算', 'Budget of series capacitances (SiO₂-equivalent nm)'));
      const items = [[tr('高 k 层', 'high-k'), M.eotHK, COL.a1], [tr('SiO₂ 界面层', 'SiO₂ IL'), P.til, COL.ox], [tr('反型层量子化（暗区）', 'inversion quantisation (dark space)'), M.qm, COL.e], [tr('多晶硅耗尽', 'poly depletion'), M.polyD, COL.a2]];
      const bx = rp.x + 20, bw = rp.w - 40, tot = M.cet; let ax = bx;
      items.forEach(([n, v, c], i) => { const ww = (v / Math.max(tot, 0.1)) * bw; g.rect(ax, rp.y + 50, ww, 30, c); ax += ww; g.rect(bx, rp.y + 110 + i * 26, 12, 12, c); g.text(`${n}: ${v.toFixed(2)} nm`, bx + 20, rp.y + 116 + i * 26, { size: 12 }); });
      g.text(`EOT = ${M.eot.toFixed(2)} nm`, rp.x + rp.w / 2, rp.y + 240, { size: 16, align: 'center', bold: true, color: COL.a1 });
      g.text(tr(`电学等效厚度 CET (T_inv) = ${M.cet.toFixed(2)} nm`, `electrical CET (T_inv) = ${M.cet.toFixed(2)} nm`), rp.x + rp.w / 2, rp.y + 270, { size: 14, align: 'center', color: COL.ef });
      g.text(tr(`C_inv = ε_ox/CET = ${(3.9 * 8.854e-14 / (M.cet * 1e-7) * 1e6).toFixed(2)} µF/cm²`, `C_inv = ε_ox/CET = ${(3.9 * 8.854e-14 / (M.cet * 1e-7) * 1e6).toFixed(2)} µF/cm²`), rp.x + rp.w / 2, rp.y + 296, { size: 12, align: 'center' });
    },
    caption(P, M) {
      return ['EOT 把任意栅叠层折算成“与之电容相同的 SiO₂ 厚度”。但器件真正感受到的是反型电容：量子化使反型电子的质心离界面约 1 nm（等效 ~0.3–0.4 nm），多晶硅栅还会耗尽（~0.4 nm）。金属栅消除了后者，这也是 HKMG 必须配“MG”的原因之一。', 'EOT converts any stack into the SiO₂ thickness with the same capacitance. What the device actually feels is the inversion capacitance: quantisation puts the inversion charge centroid ~1 nm from the interface (~0.3–0.4 nm equivalent), and a poly gate depletes (~0.4 nm). A metal gate removes the latter — one reason HK needs MG.'];
    },
  });

  /* ───── gidl ───── */
  L.define('gidl', {
    params: [
      { k: 'Vg', zh: '栅压 V_G', en: 'Gate V_G', min: -1.5, max: 0.6, step: 0.01, def: -0.8, unit: 'V' },
      { k: 'Vd', zh: '漏压 V_D', en: 'Drain V_D', min: 0, max: 2, step: 0.02, def: 1.2, unit: 'V' },
      { k: 'tox', zh: 't_ox', en: 't_ox', min: 1, max: 6, step: 0.1, def: 2, unit: 'nm' },
    ],
    model(P) {
      const Es = (Vdg) => Math.max(0, (Vdg - 1.2) / (3 * P.tox * 1e-7));   // surface field in the drain overlap (V/cm)
      const J = (vg, vd) => { const E = Es(vd - vg); return E > 0 ? 1e-9 * E * E / 1e12 * Math.exp(-2.1e7 / E) * 1e6 : 0; };
      const sub = (vg) => 1e-7 * Math.pow(10, (vg - 0.35) / 0.08);
      const Id = (vg, vd) => Math.min(1e-4, sub(vg)) + J(vg, vd) + 1e-14;
      return { Es, J, Id };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('栅–漏交叠区：强电场使能带剧烈弯曲 → 带间隧穿', 'Gate–drain overlap: strong field bends bands sharply → band-to-band tunnelling'));
      const x0 = r.x + 40, x1 = r.x + r.w - 20, yE = (E) => r.y + r.h * 0.62 - E * 55;
      const bend = clamp((P.Vd - P.Vg) * 0.9, 0, 2.6), EcB = -0.05;   // n⁺ drain: E_F ≈ E_c in the bulk
      const Ec = (u) => EcB + bend * Math.exp(-u * 5), Ev = (u) => Ec(u) - 1.12;
      const span = 20;   // nm shown
      g.ctx.lineWidth = 2.5; [[Ec, COL.ec], [Ev, COL.ev]].forEach(([f, c]) => { g.ctx.strokeStyle = c; g.ctx.beginPath(); for (let i = 0; i <= 100; i++) { const u = i / 100, x = x0 + u * (x1 - x0); i ? g.ctx.lineTo(x, yE(f(u))) : g.ctx.moveTo(x, yE(f(u))); } g.ctx.stroke(); });
      g.text(tr('← 界面（栅氧下）', '← interface (under oxide)'), x0, r.y + r.h - 40, { size: 10, color: COL.dim }); g.text(tr('漏区体内 →', 'drain bulk →'), x1, r.y + r.h - 40, { size: 10, color: COL.dim, align: 'right' });
      if (bend > 1.12 + 0.02) {
        // pick an energy between the bulk CB edge and the surface VB top; find where it meets Ev (surface side) and Ec (bulk side)
        const E0 = EcB + 0.45 * (Ev(0) - EcB);
        const uV = -Math.log(clamp((E0 + 1.12 - EcB) / bend, 1e-6, 1)) / 5, uC = -Math.log(clamp((E0 - EcB) / bend, 1e-6, 1)) / 5;
        const xa = x0 + uV * (x1 - x0), xb = x0 + Math.min(1, uC) * (x1 - x0);
        g.line(xa, yE(E0), xb, yE(E0), COL.ef, 1.5, [3, 3]); g.text(tr('E_F（漏区体内）', 'E_F (drain bulk)'), x1 - 4, yE(EcB) + 12, { size: 10, color: COL.dim, align: 'right' }); g.ctx.fillStyle = COL.ef; [xa, xb].forEach((xx) => { g.ctx.beginPath(); g.ctx.arc(xx, yE(E0), 3, 0, 7); g.ctx.fill(); });
        const u = (S.t * 0.7) % 1; g.electron(xa + u * (xb - xa), yE(E0), 4); g.hole(xa - u * Math.max(0, xa - x0 - 4), yE(E0) - 10, 4, 0.8);
        g.text(tr(`隧穿距离 ≈ ${((uC - uV) * span).toFixed(1)} nm：表面价带电子 → 体内导带；空穴流向衬底`, `tunnel distance ≈ ${((uC - uV) * span).toFixed(1)} nm: surface VB electron → bulk CB; hole to the body`), r.x + r.w / 2, r.y + 34, { size: 11, color: COL.ef, align: 'center' });
      } else g.text(tr('能带弯曲 < E_g：表面价带仍低于体内导带，无隧穿', 'bending < E_g: surface VB still below bulk CB, no tunnelling'), r.x + r.w / 2, r.y + 34, { align: 'center', color: COL.dim, size: 11 });
      g.text(`ℰ_s ≈ (V_DG − 1.2 V)/(3t_ox) = ${sci(M.Es(P.Vd - P.Vg), 2)} V/cm`, r.x + r.w / 2, r.y + r.h - 16, { size: 12, align: 'center' });
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [-1.5, 0.6], y: [1e-14, 1e-4], logy: true, title: tr('log I_D–V_G：负栅压下漏电反而上升（GIDL）', 'log I_D–V_G: leakage rises again at negative V_G (GIDL)'), xl: 'V_G (V)', yl: 'I_D (A/µm)', ny: 5 });
      [0.6, 1.2, 1.8].forEach((vd, i) => Pl.fn((v) => M.Id(v, vd), [COL.a1, COL.a4, COL.a2][i], Math.abs(vd - P.Vd) < 0.31 ? 2.5 : 1.3));
      Pl.dot(P.Vg, M.Id(P.Vg, P.Vd), COL.ef);
      g.legend(Pl.X0 + 8, Pl.Y1 + 10, [[COL.a1, 'V_D = 0.6'], [COL.a4, '1.2'], [COL.a2, '1.8 V']]);
    },
    caption() {
      return ['关断时把栅压设得更负本应漏电更小，但栅–漏之间的电压差在漏区表面产生 >10⁶ V/cm 的电场，能带弯曲超过 E_g，价带电子隧穿到导带：电子流入漏极、空穴流入衬底。GIDL 是 DRAM 保持时间与低功耗器件关态漏电的主要来源之一。', 'Driving the gate more negative should cut leakage, but the gate–drain voltage creates >10⁶ V/cm at the drain surface; bands bend by more than E_g and valence electrons tunnel into the conduction band — electrons to the drain, holes to the body. GIDL is a major limit on DRAM retention and low-power off-current.'];
    },
  });

  /* ───── scaling_rules ───── */
  const HIST = [[1971, 10000, 5, 0.74], [1978, 3000, 5, 5], [1985, 1500, 5, 16], [1989, 1000, 5, 25], [1993, 800, 3.3, 66], [1995, 500, 3.3, 150], [1997, 350, 2.8, 300], [1999, 250, 1.8, 600], [2000, 180, 1.6, 1000], [2002, 130, 1.5, 2400], [2004, 90, 1.2, 3600], [2006, 65, 1.1, 3800], [2008, 45, 1.0, 3800], [2010, 32, 0.95, 3600], [2012, 22, 0.9, 3800], [2014, 14, 0.85, 4000], [2017, 10, 0.75, 4200], [2020, 7, 0.75, 4800], [2022, 5, 0.7, 5500], [2024, 3, 0.7, 5800]];
  L.define('scaling_rules', {
    params: [{ k: 'kap', zh: '缩放因子 κ', en: 'Scaling factor κ', min: 1, max: 4, step: 0.05, def: 2 }],
    choices: [{ k: 'mode', zh: '规则', en: 'Rule', opts: [['dennard', '恒定电场（Dennard 1974）', 'constant field (Dennard 1974)'], ['cv', '恒定电压（2005 年后实际情形）', 'constant voltage (post-2005 reality)']] }],
    model(P) {
      const k = P.kap, cf = P.mode === 'dennard';
      const rows = [
        [tr('尺寸 L, W, t_ox, x_j', 'Dimensions L, W, t_ox, x_j'), 1 / k],
        [tr('电压 V', 'Voltage V'), cf ? 1 / k : 1],
        [tr('掺杂 N_A', 'Doping N_A'), cf ? k : k * k],
        [tr('电场', 'Electric field'), cf ? 1 : k],
        [tr('单管电流 I', 'Current per device I'), cf ? 1 / k : k],
        [tr('电容 C', 'Capacitance C'), 1 / k],
        [tr('门延迟 CV/I', 'Gate delay CV/I'), cf ? 1 / k : 1 / (k * k)],
        [tr('单管功耗 VI', 'Power per device VI'), cf ? 1 / (k * k) : k],
        [tr('密度（管/面积）', 'Density (devices/area)'), k * k],
        [tr('功率密度', 'Power density'), cf ? 1 : k * k * k],
      ];
      return { rows };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.46);
      const r = g.panel(6, 6, lw - 8, h - 12, P.mode === 'dennard' ? tr('Dennard 恒电场缩放：一切按 κ 等比例', 'Dennard constant-field scaling: everything by κ') : tr('电压不能降时：功率密度 ∝ κ³', 'When voltage cannot drop: power density ∝ κ³'));
      M.rows.forEach(([n, v], i) => {
        const y = r.y + 40 + i * 30, bx = r.x + 190, bw = r.w - 260;
        g.text(n, r.x + 12, y, { size: 12 });
        const lg = Math.log(v) / Math.log(64), xc = bx + bw / 2;
        g.rect(Math.min(xc, xc + lg * bw / 2 * 2), y - 8, Math.abs(lg * bw), 16, v > 1.001 ? (i === 9 && v > 1.5 ? COL.h : COL.a3) : v < 0.999 ? COL.a1 : COL.dim);
        g.line(xc, y - 11, xc, y + 11, COL.axis);
        g.text(v >= 1 ? '×' + (+v.toPrecision(3)) : '÷' + (+(1 / v).toPrecision(3)), r.x + r.w - 12, y, { size: 12, align: 'right', color: i === 9 && v > 1.5 ? COL.h : COL.text });
      });
      const ih = Math.round((h - 18) / 2);
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [1970, 2025], y: [0.5, 6], title: tr('历史：电源电压 V_DD 在 ~1 V 处停滞', 'History: supply V_DD stalls near 1 V'), xl: tr('年份', 'year'), yl: 'V_DD (V)' });
      Pv.curve(HIST.map((h2) => h2[0]), HIST.map((h2) => h2[2]), COL.a3, 2.5); Pv.vline(2005, COL.h, [4, 3], tr('Dennard 失效 ~2005', 'Dennard ends ~2005'));
      const Pf = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [1970, 2025], y: [0.5, 1e4], logy: true, title: tr('CPU 主频（MHz）：功耗墙后不再上升', 'CPU clock (MHz): flat after the power wall'), xl: tr('年份', 'year'), yl: 'f (MHz)' });
      Pf.curve(HIST.map((h2) => h2[0]), HIST.map((h2) => h2[3]), COL.a4, 2.5); Pf.vline(2005, COL.h, [4, 3]);
    },
    caption(P) {
      return P.mode === 'dennard'
        ? ['1974 年 Dennard 指出：尺寸、电压同缩 1/κ、掺杂增 κ 倍，电场不变 → 速度快 κ 倍、单管功耗降 κ² 倍而密度增 κ² 倍，功率密度不变。这是 30 年“免费午餐”的来源。', 'Dennard (1974): shrink dimensions and voltage by 1/κ and raise doping by κ; the field stays constant → κ× faster, κ² less power per device, κ² more devices, constant power density. Thirty years of free lunch.']
        : ['但阈值电压受亚阈值摆幅 60 mV/dec 限制不能随意降低（否则漏电爆炸），于是 V_DD 卡在 ~0.7–1 V。电压不降而密度照增，功率密度 ∝ κ³——2005 年前后主频停涨、转向多核与暗硅，并催生 FinFET、低压设计等一系列创新。', 'But V_T cannot fall freely because of the 60 mV/dec subthreshold limit (leakage would explode), so V_DD stuck near 0.7–1 V. Density kept rising while voltage didn\'t, so power density ∝ κ³ — clocks stalled around 2005, multicore and dark silicon followed, and FinFETs and low-voltage design became necessary.'];
    },
  });

  /* ───── strain ───── */
  L.define('strain', {
    params: [{ k: 's', zh: '应力', en: 'Stress', min: 0, max: 2, step: 0.02, def: 1, unit: 'GPa' }],
    choices: [{ k: 'type', zh: '器件', en: 'Device', opts: [['n', 'NMOS：张应力（SiN 盖层）', 'NMOS: tensile (SiN liner)'], ['p', 'PMOS：压应力（SiGe 源漏）', 'PMOS: compressive (SiGe S/D)']] }],
    model(P) {
      const split = P.type === 'n' ? 0.067 * P.s * 1.5 : 0.1 * P.s;   // eV valley/band splitting (approx.)
      const gain = P.type === 'n' ? 1 + 0.6 * (1 - Math.exp(-P.s / 0.8)) : 1 + 1.6 * (1 - Math.exp(-P.s / 1.1));
      return { split, gain };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42), n = P.type === 'n';
      const r = g.panel(6, 6, lw - 8, h - 12, n ? tr('沿沟道方向拉伸晶格', 'Lattice stretched along the channel') : tr('沿沟道方向压缩晶格', 'Lattice compressed along the channel'));
      const cx = r.x + r.w / 2, cy = r.y + 150, f = 1 + (n ? 1 : -1) * 0.06 * P.s * (0.8 + 0.2 * Math.sin(S.t * 2));
      for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { const x = cx + i * 26 * f, y = cy + j * 26 / Math.sqrt(f); g.ctx.fillStyle = '#9fb3c8'; g.ctx.beginPath(); g.ctx.arc(x, y, 4, 0, 7); g.ctx.fill(); if (i < 4) g.line(x + 4, y, x + 26 * f - 4, y, '#4a5b70', 1); if (j < 3) g.line(x, y + 4, x, y + 26 / Math.sqrt(f) - 4, '#4a5b70', 1); }
      g.arrow(cx - 150, cy, n ? cx - 190 : cx - 130, cy, COL.a3, 2); g.arrow(cx + 150, cy, n ? cx + 190 : cx + 130, cy, COL.a3, 2);
      g.text(n ? tr('Si₃N₄ 应力衬层 / 应力记忆', 'Si₃N₄ stress liner / stress memorisation') : tr('嵌入式 SiGe 源漏（晶格常数更大，挤压沟道）', 'embedded SiGe S/D (larger lattice squeezes the channel)'), cx, cy + 120, { size: 11, align: 'center', color: COL.dim });
      // valley / band picture
      const vy = r.y + r.h - 110;
      if (n) {
        g.text(tr('导带 6 个 Δ 谷 → 张应力使 2 个 Δ₂ 谷下降', 'CB: 6 Δ valleys → tension lowers the 2 Δ₂ valleys'), cx, vy - 20, { size: 11, align: 'center' });
        const dn = Math.min(40, M.split * 200), up = Math.min(20, M.split * 100);
        g.line(cx - 120, vy + 30, cx - 30, vy + 30 + dn, COL.a1, 3); g.text('Δ₂ (m∥ = 0.19m₀) ↓', cx - 75, vy + 44 + dn, { size: 10, align: 'center', color: COL.a1 });
        g.line(cx + 30, vy + 30, cx + 120, vy + 30 - up, COL.a3, 3); g.text(tr('Δ₄（m∥ 重）↑', 'Δ₄ (heavy m∥) ↑'), cx + 75, vy + 44, { size: 10, align: 'center', color: COL.a3 });
      } else {
        g.text(tr('价带：重/轻空穴带劈裂并“翘曲”，沿沟道方向有效质量变轻', 'VB: HH/LH split and warp; lighter mass along the channel'), cx, vy - 20, { size: 11, align: 'center' });
        g.line(cx - 100, vy + 30, cx + 100, vy + 30 - M.split * 200, COL.a1, 3); g.line(cx - 100, vy + 40, cx + 100, vy + 40 + M.split * 200, COL.a3, 3);
      }
      const Pm = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 2], y: [1, 3], title: tr('迁移率增益 μ_strained/μ_0 vs 应力', 'Mobility gain μ_strained/μ_0 vs stress'), xl: tr('应力 (GPa)', 'stress (GPa)'), yl: tr('增益', 'gain') });
      Pm.fn((s) => 1 + 0.6 * (1 - Math.exp(-s / 0.8)), COL.e, n ? 2.5 : 1.3); Pm.fn((s) => 1 + 1.6 * (1 - Math.exp(-s / 1.1)), COL.h, n ? 1.3 : 2.5);
      Pm.dot(P.s, M.gain, COL.ef); g.legend(Pm.X0 + 8, Pm.Y1 + 10, [[COL.e, tr('电子（单轴张应力）', 'electrons (uniaxial tensile)')], [COL.h, tr('空穴（单轴压应力）', 'holes (uniaxial compressive)')]]);
    },
    caption(P, M) {
      return [`应力改变晶格常数 → 改变能带结构：${P.type === 'n' ? '张应力让面内有效质量轻的 Δ₂ 谷能量更低、电子优先占据，同时抑制谷间散射' : '压应力使重/轻空穴带分裂、沿沟道方向的有效质量显著变轻'}。当前迁移率提升约 ${((M.gain - 1) * 100).toFixed(0)}%。Intel 90 nm（2003）起应变硅成为标配，至今仍是提升驱动电流的“免费”手段。`,
        `Stress changes the lattice constant and thus the bands: ${P.type === 'n' ? 'tension lowers the Δ₂ valleys with light in-plane mass so electrons prefer them, and suppresses intervalley scattering' : 'compression splits heavy/light hole bands and makes the mass along the channel much lighter'}. Mobility gain now ≈ ${((M.gain - 1) * 100).toFixed(0)}%. Since Intel 90 nm (2003) strain has been standard — still a "free" drive-current booster.`];
    },
  });

  /* ───── soi ───── */
  L.define('soi', {
    params: [
      { k: 'tsi', zh: '硅膜厚度 t_Si', en: 'Si film t_Si', min: 4, max: 80, step: 1, def: 7, unit: 'nm' },
      { k: 'Vbg', zh: '背栅偏压 V_BG', en: 'Back-gate bias V_BG', min: -3, max: 3, step: 0.05, def: 0, unit: 'V' },
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 15, max: 100, step: 1, def: 25, unit: 'nm' },
    ],
    model(P) {
      const tox = 1.2, tbox = 25;
      const full = P.tsi < 20;
      const kind = full ? 'dg' : 'planar';
      const s = sce(kind, P.L, full ? P.tsi : 20, tox);
      const r = (3 * tox / (3 * tbox)) * 0 + (P.tsi * 0 + 1) * (tox / (tbox + P.tsi / 3)) ;   // body factor for back-gate coupling
      const dVt = -r * P.Vbg * 0.8;
      return { full, s, dVt, tbox };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.56);
      const r = g.panel(6, 6, lw - 8, h - 12, M.full ? tr('全耗尽 FD-SOI：超薄硅膜被栅完全耗尽', 'FD-SOI: the ultra-thin film is fully depleted by the gate') : tr('部分耗尽 PD-SOI：膜下仍有中性体区（浮体效应）', 'PD-SOI: a neutral body remains below (floating-body effects)'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, top = r.y + 90, avail = r.h - 108 - 90 - 70, sc = Math.min(2.2, avail / (P.tsi + 25));
      const tsiPx = Math.max(10, P.tsi * sc), boxPx = M.tbox * sc;
      g.rect(x0 + 80, top - 40, x1 - x0 - 160, 30, '#5b6573'); g.rect(x0 + 80, top - 10, x1 - x0 - 160, 10, COL.ox); g.text(tr('前栅', 'front gate'), (x0 + x1) / 2, top - 25, { align: 'center', bold: true });
      g.rect(x0, top, x1 - x0, tsiPx, COL.p); g.rect(x0, top, 80, tsiPx, '#2b5a8f'); g.rect(x1 - 80, top, 80, tsiPx, '#2b5a8f');
      g.rect(x0 + 80, top, x1 - x0 - 160, M.full ? tsiPx : Math.min(tsiPx, 18 * sc), 'rgba(255,255,255,0.1)');
      g.rect(x0, top + tsiPx, x1 - x0, boxPx, '#8a7650'); g.text(tr('埋氧 BOX', 'buried oxide BOX'), (x0 + x1) / 2, top + tsiPx + boxPx / 2, { align: 'center', size: 11, color: '#1a1a1a' });
      g.rect(x0, top + tsiPx + boxPx, x1 - x0, 26, P.Vbg >= 0 ? '#3a4a6a' : '#5a3a4a'); g.text(tr(`衬底 = 背栅  V_BG = ${P.Vbg.toFixed(2)} V`, `substrate = back gate  V_BG = ${P.Vbg.toFixed(2)} V`), (x0 + x1) / 2, top + tsiPx + boxPx + 13, { align: 'center', size: 11 });
      for (let i = 0; i < 6; i++) { const u = (S.t * 0.25 + i / 6) % 1; g.electron(x0 + 80 + u * (x1 - x0 - 160), top + 4, 3); }
      const rows = [['t_Si', P.tsi + ' nm'], [tr('自然长度 λ', 'natural length λ'), M.s.lam.toFixed(1) + ' nm'], ['SS', M.s.ss.toFixed(0) + ' mV/dec'], ['DIBL', M.s.dibl.toFixed(0) + ' mV/V'], [tr('背栅调 V_T', 'back-gate ΔV_T'), (M.dVt * 1000).toFixed(0) + ' mV']];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + r.h - 108 + i * 20, { size: 11.5, color: COL.dim }); g.text(b, r.x + r.w - 16, r.y + r.h - 108 + i * 20, { size: 12, align: 'right' }); });
      const Pp = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [15, 100], y: [55, 140], title: tr('SS vs 栅长：体硅 vs FD-SOI（t_Si = 6 nm）', 'SS vs L: bulk vs FD-SOI (t_Si = 6 nm)'), xl: 'L (nm)', yl: 'SS (mV/dec)' });
      Pp.fn((Lm) => sce('planar', Lm, 20, 1.2).ss, COL.a3, 1.5); Pp.fn((Lm) => sce('dg', Lm, 6, 1.2).ss, COL.a1, 1.5, [5, 3]);
      Pp.fn((Lm) => sce(M.full ? 'dg' : 'planar', Lm, M.full ? P.tsi : 20, 1.2).ss, COL.ef, 2.5); Pp.hline(60, COL.dim, [3, 3], '60 mV/dec');
      Pp.dot(P.L, M.s.ss, COL.ef); g.legend(Pp.X0 + 8, Pp.Y1 + 10, [[COL.a3, tr('体硅平面', 'bulk planar')], [COL.a1, 'FD-SOI t_Si = 6 nm', 'dash'], [COL.ef, tr(`当前 t_Si = ${P.tsi} nm`, `selected t_Si = ${P.tsi} nm`)]]);
    },
    caption(P, M) {
      return ['SOI 在硅膜下埋一层氧化物：结电容与闩锁消失、漏电通路被切断。膜比最大耗尽宽度还薄（本模型取 t_Si < 20 nm）时全耗尽；再满足 t_Si ≲ L/4 才能有效抑制短沟道效应，且不需重掺杂，迁移率与随机掺杂涨落都更好；背栅（衬底）偏压通过 BOX 线性调节 V_T，可在性能与功耗间动态切换——22FDX、28FD-SOI 即如此。', 'SOI buries an oxide under the film: junction capacitance and latch-up vanish and leakage paths are cut. A film thinner than the maximum depletion width (t_Si < 20 nm in this model) is fully depleted; with t_Si ≲ L/4 it also suppresses short-channel effects without heavy doping (better mobility and less random dopant fluctuation); back-gate bias through the BOX tunes V_T linearly for dynamic speed/power trade-offs — as in 22FDX and 28 nm FD-SOI.'];
    },
  });

  /* isometric helper: draw a box (x,y,z in px) */
  function iso(g, ox, oy, s) {
    const P = (x, y, z) => [ox + (x - y) * 0.87 * s, oy + (x + y) * 0.5 * s - z * s];
    const box = (x, y, z, dx, dy, dz, c, a) => {
      const f = [[P(x, y + dy, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)], [P(x + dx, y, z), P(x + dx, y + dy, z), P(x + dx, y + dy, z + dz), P(x + dx, y, z + dz)], [P(x, y, z + dz), P(x + dx, y, z + dz), P(x + dx, y + dy, z + dz), P(x, y + dy, z + dz)]];
      const sh = [0.75, 0.6, 1];
      f.forEach((pts, i) => { g.ctx.globalAlpha = a == null ? 1 : a; g.ctx.fillStyle = shade(c, sh[i]); g.ctx.beginPath(); pts.forEach(([px, py], j) => (j ? g.ctx.lineTo(px, py) : g.ctx.moveTo(px, py))); g.ctx.closePath(); g.ctx.fill(); g.ctx.strokeStyle = 'rgba(0,0,0,0.35)'; g.ctx.stroke(); g.ctx.globalAlpha = 1; });
    };
    return { P, box };
  }
  function shade(hex, f) { const n = parseInt(hex.slice(1), 16); const r = Math.round(((n >> 16) & 255) * f), gg = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f); return `rgb(${r},${gg},${b})`; }

  /* ───── finfet ───── */
  L.define('finfet', {
    params: [
      { k: 'Wfin', zh: '鳍宽 W_fin', en: 'Fin width W_fin', min: 4, max: 20, step: 0.5, def: 7, unit: 'nm' },
      { k: 'Hfin', zh: '鳍高 H_fin', en: 'Fin height H_fin', min: 20, max: 60, step: 1, def: 45, unit: 'nm' },
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 12, max: 60, step: 1, def: 20, unit: 'nm' },
    ],
    model(P) { const fin = sce('tg', P.L, P.Wfin, 1.0), pl = sce('planar', P.L, 15, 1.0); return { fin, pl, Weff: 2 * P.Hfin + P.Wfin }; },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('FinFET：栅从三面包住竖立的硅鳍', 'FinFET: the gate wraps three sides of a standing Si fin'));
      const I = iso(g, r.x + r.w / 2 - 20, r.y + 150, 2.4);
      const fw = P.Wfin, fh = P.Hfin, Lg = P.L, len = 110;
      I.box(-40, -40, -12, 80 + len, 80, 12, '#3b4757');                                    // substrate/STI
      I.box(0, -fw / 2 + 30, 0, len, fw, fh, '#7d8ea3');                                  // fin
      const gx = len / 2 - Lg / 2;
      I.box(gx, -fw / 2 + 30 - 8, 0, Lg, fw + 16, fh + 10, '#8a94a3', 0.88);               // gate wrapping
      I.box(0, -fw / 2 + 30, 0, gx - 6, fw, fh, '#4e7fb8'); I.box(gx + Lg + 6, -fw / 2 + 30, 0, len - gx - Lg - 6, fw, fh, '#4e7fb8');
      const [sx, sy] = I.P(8, 30, fh + 6); g.text(tr('源', 'S'), sx, sy - 6, { bold: true, align: 'center' });
      const [dx2, dy2] = I.P(len - 8, 30, fh + 6); g.text(tr('漏', 'D'), dx2, dy2 - 6, { bold: true, align: 'center' });
      const [gx2, gy2] = I.P(gx + Lg / 2, 22, fh + 18); g.text(tr('栅', 'Gate'), gx2, gy2 - 8, { bold: true, align: 'center', color: COL.ef });
      for (let i = 0; i < 5; i++) { const u = (S.t * 0.25 + i / 5) % 1; const [ex, ey] = I.P(u * len, 30 + fw / 2 + 1, fh * (0.2 + 0.15 * i)); g.electron(ex, ey, 3); }
      g.text(`W_eff = 2H_fin + W_fin = ${M.Weff.toFixed(0)} nm ${tr('（每根鳍）', '(per fin)')}`, r.x + r.w / 2, r.y + r.h - 46, { size: 12, align: 'center' });
      g.text(tr(`自然长度 λ ≈ ${M.fin.lam.toFixed(1)} nm（平面 ≈ ${M.pl.lam.toFixed(1)} nm）`, `natural length λ ≈ ${M.fin.lam.toFixed(1)} nm (planar ≈ ${M.pl.lam.toFixed(1)} nm)`), r.x + r.w / 2, r.y + r.h - 24, { size: 12, align: 'center', color: COL.a1 });
      const ih = Math.round((h - 18) / 2);
      const Ps = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [10, 60], y: [55, 160], title: 'SS vs L', xl: 'L (nm)', yl: 'mV/dec' });
      Ps.fn((Lm) => sce('planar', Lm, 15, 1.0).ss, COL.a3, 2); Ps.fn((Lm) => sce('tg', Lm, P.Wfin, 1.0).ss, COL.a1, 2.5); Ps.hline(60, COL.dim, [3, 3]); Ps.dot(P.L, M.fin.ss, COL.ef);
      g.legend(Ps.X0 + 8, Ps.Y1 + 10, [[COL.a3, tr('体硅平面', 'bulk planar')], [COL.a1, 'FinFET']]);
      const Pd = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [10, 60], y: [0, 600], title: 'DIBL vs L', xl: 'L (nm)', yl: 'mV/V' });
      Pd.fn((Lm) => sce('planar', Lm, 15, 1.0).dibl, COL.a3, 2); Pd.fn((Lm) => sce('tg', Lm, P.Wfin, 1.0).dibl, COL.a1, 2.5); Pd.dot(P.L, M.fin.dibl, COL.ef);
    },
    caption(P, M) {
      return [`平面管的栅只从上方控制沟道，漏电通路可以在栅“够不着”的体内。FinFET 让沟道变成薄鳍（W_fin ≈ ${P.Wfin} nm），栅三面包围，λ 缩小 → 同样栅长下 SS ≈ ${M.fin.ss.toFixed(0)} mV/dec、DIBL ≈ ${M.fin.dibl.toFixed(0)} mV/V。鳍是竖立的，驱动电流随鳍高增加却不占面积。Intel 22 nm（2011）首次量产，胡正明团队 1999 年提出。`,
        `A planar gate controls the channel only from above, so leakage can flow deep where the gate can't reach. A FinFET turns the channel into a thin fin (W_fin ≈ ${P.Wfin} nm) wrapped on three sides; λ shrinks → at the same length SS ≈ ${M.fin.ss.toFixed(0)} mV/dec and DIBL ≈ ${M.fin.dibl.toFixed(0)} mV/V. Fins stand upright, so drive grows with height without using area. First produced at Intel 22 nm (2011); proposed by Chenming Hu's group in 1999.`];
    },
  });

  /* ───── gaa ───── */
  L.define('gaa', {
    params: [
      { k: 'n', zh: '纳米片层数', en: 'Number of sheets', min: 1, max: 5, step: 1, def: 3, unit: '' },
      { k: 'Wns', zh: '纳米片宽度', en: 'Sheet width', min: 10, max: 50, step: 1, def: 30, unit: 'nm' },
      { k: 'L', zh: '栅长 L', en: 'Gate length L', min: 10, max: 40, step: 1, def: 14, unit: 'nm' },
    ],
    model(P) { const tsh = 5; return { tsh, gaa: sce('gaa', P.L, tsh, 1.0), fin: sce('tg', P.L, 6, 1.0), Weff: P.n * 2 * (P.Wns + tsh) }; },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('GAA 纳米片：栅从四面包住每一层硅片', 'GAA nanosheets: the gate surrounds every Si sheet on four sides'));
      const len = 110, tsh = M.tsh, gap = 10, zTop = 8 + P.n * (tsh + gap) + 6, dyExt = 80 + P.Wns;
      // fit the isometric box: screen x spans (x−y) ∈ [−80−W, len+40], screen y spans (x+y)/2 − z with x+y ∈ [−80, len+80+W], z ∈ [−12, zTop]
      const s = Math.min(2.2, (r.w - 40) / ((len + 120 + P.Wns) * 0.87), (r.h - 100) / (40 + zTop + (len + 80 + P.Wns) / 2 + 12));
      const I = iso(g, r.x + 20 + (80 + P.Wns) * 0.87 * s, r.y + 30 + (40 + zTop) * s, s);
      I.box(-40, -40, -12, 80 + len, 80 + P.Wns, 12, '#3b4757');
      const gx = len / 2 - P.L / 2;
      for (let k = 0; k < P.n; k++) { const z = 8 + k * (tsh + gap); I.box(0, 20, z, len, P.Wns, tsh, '#7d8ea3'); }
      I.box(gx, 12, 0, P.L, P.Wns + 16, 8 + P.n * (tsh + gap) + 6, '#8a94a3', 0.55);
      I.box(-14, 16, 0, 14, P.Wns + 8, 8 + P.n * (tsh + gap), '#4e7fb8'); I.box(len, 16, 0, 14, P.Wns + 8, 8 + P.n * (tsh + gap), '#4e7fb8');
      for (let k = 0; k < P.n; k++) for (let i = 0; i < 2; i++) { const u = (S.t * 0.25 + i / 2 + k * 0.17) % 1; const [ex, ey] = I.P(u * len, 20 + P.Wns, 8 + k * (tsh + gap) + tsh / 2); g.electron(ex, ey, 2.8); }
      g.text(tr(`W_eff = N·2(W + t) = ${M.Weff} nm（同面积 FinFET 约 ${2 * 50 + 6} nm/鳍）`, `W_eff = N·2(W + t) = ${M.Weff} nm (a FinFET gives ~${2 * 50 + 6} nm per fin)`), r.x + r.w / 2, r.y + r.h - 46, { size: 11.5, align: 'center' });
      g.text(tr('片宽可连续调节 → 设计者可按需选驱动能力（鳍只能整数根）', 'sheet width is continuous → designers tune drive freely (fins come in integers)'), r.x + r.w / 2, r.y + r.h - 24, { size: 11, align: 'center', color: COL.dim });
      const ih = Math.round((h - 18) / 2);
      const Ps = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [8, 40], y: [55, 140], title: 'SS vs L', xl: 'L (nm)', yl: 'mV/dec' });
      Ps.fn((Lm) => sce('planar', Lm, 15, 1.0).ss, COL.a3, 1.5); Ps.fn((Lm) => sce('tg', Lm, 6, 1.0).ss, COL.a4, 2); Ps.fn((Lm) => sce('gaa', Lm, 5, 1.0).ss, COL.a1, 2.5); Ps.hline(60, COL.dim, [3, 3]); Ps.dot(P.L, M.gaa.ss, COL.ef);
      g.legend(Ps.X0 + 8, Ps.Y1 + 10, [[COL.a3, tr('平面', 'planar')], [COL.a4, 'FinFET'], [COL.a1, 'GAA']]);
      const Pd = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [8, 40], y: [0, 400], title: 'DIBL vs L', xl: 'L (nm)', yl: 'mV/V' });
      Pd.fn((Lm) => sce('tg', Lm, 6, 1.0).dibl, COL.a4, 2); Pd.fn((Lm) => sce('gaa', Lm, 5, 1.0).dibl, COL.a1, 2.5); Pd.dot(P.L, M.gaa.dibl, COL.ef);
    },
    caption(P, M) {
      return [`FinFET 的鳍底部仍连着衬底、栅只包三面；继续缩短栅长时控制力不足。GAA 把沟道做成悬空的薄片，栅四面环绕，λ 最小（本实验 λ 用与片宽无关的近似，宽片时略偏小）：L = ${P.L} nm 时 SS ≈ ${M.gaa.ss.toFixed(0)} mV/dec。多层堆叠提供驱动电流。量产节点：三星 3 nm（2022）、台积电 N2（2025）、Intel 18A（Intel 20A 用于开发验证，未大规模量产）。`,
        `A FinFET's fin still connects to the substrate and the gate covers three sides — not enough at shorter lengths. GAA makes the channel into suspended sheets surrounded on all four sides, the smallest λ (this lab uses a width-independent λ proxy, slightly low for wide sheets): at L = ${P.L} nm SS ≈ ${M.gaa.ss.toFixed(0)} mV/dec. Stacking sheets supplies drive current. In production at Samsung 3 nm (2022), TSMC N2 (2025) and Intel 18A (Intel 20A served as a development node rather than a volume product).`];
    },
  });

  /* ───── cfet ───── */
  L.define('cfet', {
    params: [{ k: 'tr', zh: '标准单元高度（金属轨道数）', en: 'Std-cell height (metal tracks)', min: 3.5, max: 7.5, step: 0.5, def: 5, unit: 'T' }],
    choices: [{ k: 'arch', zh: '结构', en: 'Architecture', opts: [['side', '并排（FinFET/GAA）', 'side by side (FinFET/GAA)'], ['stack', '堆叠 CFET', 'stacked CFET']], def: 'stack' }],
    // cell area ∝ cell height (tracks) at fixed width, relative to a 5T GAA cell. Side-by-side n/p needs ≳5T to fit the n–p space.
    model(P) { const area = P.tr / 5, minT = P.arch === 'stack' ? 3.5 : 5; return { area, minT, fits: P.tr >= minT }; },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, P.arch === 'stack' ? tr('CFET：nFET 直接叠在 pFET 上方', 'CFET: the nFET sits directly on top of the pFET') : tr('传统：nFET 与 pFET 在平面内并排，中间需要 n/p 间距', 'Conventional: nFET and pFET side by side with an n-to-p space'));
      const I = iso(g, r.x + r.w / 2 - 20, r.y + 215, 2.1), len = 100, sh = 5, gap = 8;
      I.box(-30, -30, -10, len + 60, 120, 10, '#3b4757');
      const stackN = (y0, z0, col) => { for (let k = 0; k < 3; k++) I.box(0, y0, z0 + k * (sh + gap), len, 26, sh, col); };
      const lift = P.arch === 'stack' ? (Math.sin(S.t * 0.8) * 0.5 + 0.5) * 6 : 0;
      if (P.arch === 'stack') { stackN(20, 6, '#c27b7b'); stackN(20, 6 + 3 * (sh + gap) + 10 + lift, '#7b9cc2'); I.box(len / 2 - 8, 14, 0, 16, 38, 6 + 6 * (sh + gap) + 18, '#8a94a3', 0.5); }
      else { stackN(0, 6, '#c27b7b'); stackN(56, 6, '#7b9cc2'); I.box(len / 2 - 8, -6, 0, 16, 96, 6 + 3 * (sh + gap) + 8, '#8a94a3', 0.5); const [tx, ty] = I.P(len + 10, 44, 0); g.text(tr('n–p 间距', 'n–p space'), tx + 8, ty + 6, { size: 10, color: COL.dim }); }
      const [nx, ny] = I.P(-6, P.arch === 'stack' ? 33 : 13, 20); g.text('pFET', nx - 30, ny, { size: 11, color: '#e8a0a0', align: 'right' });
      const [px2, py2] = I.P(-6, P.arch === 'stack' ? 33 : 69, P.arch === 'stack' ? 62 : 20); g.text('nFET', px2 - 30, py2, { size: 11, color: '#a0c0e8', align: 'right' });
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('反相器单元面积（相对）', 'Inverter cell area (relative)'));
      const bars = [[tr('平面 / FinFET 7.5T', 'planar / FinFET 7.5T'), 1.5], ['FinFET 6T', 1.2], ['GAA 5T', 1.0], [tr('CFET 4T（预计，含其他布局收缩）', 'CFET 4T (projected, incl. other layout shrinks)'), 0.55]];
      bars.push([tr(`你的选择：${P.arch === 'stack' ? 'CFET' : '并排'} ${P.tr}T`, `your cell: ${P.arch === 'stack' ? 'CFET' : 'side-by-side'} ${P.tr}T`), +M.area.toFixed(2)]);
      bars.forEach(([n, v], i) => { const y = rp.y + 46 + i * 46, bw = (rp.w - 40) * v / 1.6, sel = i === 4; g.rect(rp.x + 20, y, bw, 22, sel ? (M.fits ? COL.ef : COL.h) : i === 3 ? COL.a1 : COL.a4); g.text(n, rp.x + 20, y - 9, { size: 11, bold: sel }); g.text('×' + v, rp.x + 26 + bw, y + 11, { size: 11, bold: sel }); });
      if (!M.fits) g.text(tr('并排 n/p 在约 5T 以下放不下 n–p 间距 → 需要 CFET 堆叠', 'side-by-side n/p cannot fit the n–p space below ~5T → needs CFET stacking'), rp.x + 14, rp.y + 46 + 5 * 46, { size: 11, color: COL.h, maxW: rp.w - 28 });
      g.text(tr('研究阶段：IMEC/Intel/TSMC 已演示单片 CFET；', 'research: monolithic CFETs shown by IMEC/Intel/TSMC;'), rp.x + 14, rp.y + rp.h - 60, { size: 11, color: COL.dim });
      g.text(tr('难点：上下器件分别掺杂/做功函数、竖直互连、散热', 'challenges: separate n/p work functions & doping, vertical wiring, heat'), rp.x + 14, rp.y + rp.h - 40, { size: 11, color: COL.dim });
    },
    caption(P, M) {
      const a = M.area.toFixed(2);
      return [`当前：${P.tr}T 单元，面积为 5T GAA 单元的 ×${a}${M.fits ? '' : '（并排结构在此高度放不下 n–p 间距）'}。` + '当单个晶体管已难再缩小，就把 CMOS 的一对 n/p 管“摞起来”。CFET 消除了 n–p 间距，使标准单元高度从 5T 降到 ~4T，逻辑密度再提高约 1.5–2 倍（属于预测，尚未量产）。路线图上被视为 GAA 之后的下一代（约 2030 年代）。', `Selected: a ${P.tr}T cell, ×${a} the area of a 5T GAA cell${M.fits ? '' : ' (side-by-side cannot fit the n–p space at this height)'}. ` + 'When single transistors barely shrink, stack the n/p pair of CMOS. A CFET removes the n-to-p space so the standard cell drops from 5T to ~4T, raising logic density another ~1.5–2× (a projection; not yet in production). Roadmaps place it after GAA, in the 2030s.'];
    },
  });

  /* ───── tfet ───── */
  L.define('tfet', {
    params: [{ k: 'Vg', zh: '栅压 V_G', en: 'Gate V_G', min: 0, max: 0.8, step: 0.005, def: 0.3, unit: 'V' }],
    model(P) {
      const mos = (v) => 1e-12 * Math.pow(10, v / 0.065) / (1 + 1e-12 * Math.pow(10, v / 0.065) / 5e-5);
      const win = (v) => 0.9 * v - 0.15;   // eV: source VB top minus channel CB bottom (opens at V_G ≈ 0.17 V)
      const tfet = (v) => { const w = Math.max(0, win(v)); return 1e-15 + 3e-6 * Math.pow(w / 0.57, 2) * Math.exp(-0.2 / Math.max(w, 1e-4)); };
      return { mos, tfet, win };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('p⁺ 源 / 本征沟道 / n⁺ 漏：栅控制“隧穿窗口”', 'p⁺ source / intrinsic channel / n⁺ drain: the gate opens a tunnelling window'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, xs = x0 + (x1 - x0) * 0.3, xd = x0 + (x1 - x0) * 0.75, yE = (E) => r.y + r.h * 0.45 - E * 140;
      const EcS = 1.12, EvS = 0, EcC = EvS - M.win(P.Vg), EvC = EcC - 1.12, EcD = Math.min(EcC, 0) - 0.6, EvD = EcD - 1.12;
      const seg = (xa, xb, a, b, c) => g.line(xa, yE(a), xb, yE(b), c, 2.5);
      seg(x0, xs - 12, EcS, EcS, COL.ec); seg(xs - 12, xs + 12, EcS, EcC, COL.ec); seg(xs + 12, xd - 12, EcC, EcC, COL.ec); seg(xd - 12, xd + 12, EcC, EcD, COL.ec); seg(xd + 12, x1, EcD, EcD, COL.ec);
      seg(x0, xs - 12, EvS, EvS, COL.ev); seg(xs - 12, xs + 12, EvS, EvC, COL.ev); seg(xs + 12, xd - 12, EvC, EvC, COL.ev); seg(xd - 12, xd + 12, EvC, EvD, COL.ev); seg(xd + 12, x1, EvD, EvD, COL.ev);
      g.rect(x0, yE(EvS), xs - 12 - x0, 10, 'rgba(255,107,107,0.35)');
      g.text(tr('p⁺ 源（价带电子满）', 'p⁺ source (full VB)'), (x0 + xs) / 2, yE(EvS) + 24, { size: 10, align: 'center', color: COL.dim });
      const win = EvS - EcC;   // = M.win(V_G), the same quantity the transfer curve uses
      if (win > 0) { g.rect(xs - 12, yE(EvS), 24, yE(EcC) - yE(EvS), 'rgba(255,209,102,0.35)'); for (let i = 0; i < 3; i++) { const E = EcC + win * (i + 0.5) / 3, u = (S.t * 0.8 + i / 3) % 1; g.electron(xs - 14 + u * (xd - xs), yE(E), 3.5); } g.text(tr('隧穿窗口：只有这段能量的电子能通过', 'window: only electrons in this energy range pass'), xs + 20, yE(EvS) - 14, { size: 10, color: COL.ef }); }
      else g.text(tr('沟道导带高于源价带：关断（无热尾巴可越过）', 'channel CB above source VB: off (no thermal tail to leak over)'), (xs + xd) / 2, yE(EcC) - 16, { size: 11, color: COL.dim, align: 'center' });
      g.text(tr('源价带顶以上无电子 → 截断了玻尔兹曼尾巴 → SS 可 < 60 mV/dec', 'no electrons above the source VB edge → Boltzmann tail cut off → SS can beat 60 mV/dec'), r.x + r.w / 2, r.y + r.h - 20, { size: 11, align: 'center', color: COL.a1 });
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 0.8], y: [1e-15, 1e-4], logy: true, title: tr('TFET vs MOSFET 转移特性', 'TFET vs MOSFET transfer curves'), xl: 'V_G (V)', yl: 'I_D (A/µm)', ny: 6 });
      Pl.fn(M.mos, COL.a4, 2.5); Pl.fn(M.tfet, COL.a1, 2.5); Pl.dot(P.Vg, M.tfet(P.Vg), COL.ef);
      g.legend(Pl.X0 + 8, Pl.Y1 + 10, [[COL.a4, 'MOSFET (65 mV/dec)'], [COL.a1, tr('TFET（陡峭但 I_on 低）', 'TFET (steep but low I_on)')]]);
    },
    caption() {
      return ['MOSFET 的 60 mV/dec 极限来自源端电子的热分布。TFET 换了注入机制：源是 p⁺，电子来自价带、靠带间隧穿进入沟道，源价带顶以上没有电子，相当于给能量分布装了“带通滤波器”。实验已演示局部 SS < 60 mV/dec，但隧穿电流太小（I_on 低）、陷阱辅助隧穿劣化 SS，仍处研究阶段。', 'The MOSFET\'s 60 mV/dec limit comes from the thermal distribution of source electrons. A TFET changes the injection: the source is p⁺ and electrons come from its valence band by band-to-band tunnelling; no electrons exist above the VB edge, a built-in band-pass filter. Local SS < 60 mV/dec has been shown, but tunnelling currents are small (low I_on) and trap-assisted tunnelling spoils SS — still research.'];
    },
  });

  /* ───── ncfet ───── */
  L.define('ncfet', {
    params: [
      { k: 'tfe', zh: '铁电层厚度 t_FE', en: 'Ferroelectric thickness t_FE', min: 0, max: 8, step: 0.1, def: 3, unit: 'nm' },
    ],
    model(P) {
      // Landau: V_FE = t(2αQ + 4βQ³), α < 0. HZO-like: α = −1e9 m/F, β = 1e10 m⁵/F/C² (illustrative, per nm scaling)
      const a = -0.9, b = 1.8;   // normalised per-nm coefficients (V per nm at unit Q)
      const Vfe = (Qn) => P.tfe * (2 * a * Qn + 4 * b * Qn * Qn * Qn);
      // normalised to C_ox = 1: 1/C_ins = 1/C_ox + 1/C_FE with C_FE = −1/(k·t_FE) (k = 0.25 nm⁻¹); m = 1 + C_s/C_ins
      const k = 0.25, Cs = 0.25, CsInv = 2;   // C_s in subthreshold (depletion) and in strong inversion
      const mOf = (t) => 1 + Cs * (1 - k * t), ssOf = (t) => 60 * mOf(t);
      const tMax = (1 / CsInv + 1) / k;      // total C stays positive over the whole sweep only for t_FE < tMax (no hysteresis)
      return { Vfe, SS: ssOf(P.tfe), m: mOf(P.tfe), ssOf, tMax, stable: P.tfe < tMax, a, b };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const Pq = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [-1.2, 1.2], y: [-3, 3], title: tr('铁电层 Landau 曲线 V_FE(Q)：中段斜率为负', 'Landau curve of the ferroelectric V_FE(Q): negative slope in the middle'), xl: tr('电荷 Q（归一化）', 'charge Q (norm.)'), yl: 'V_FE (V)', zeroX: true, zeroY: true });
      const xs = [], ys = []; for (let i = 0; i <= 200; i++) { const Q = -1.2 + 2.4 * i / 200; xs.push(Q); ys.push(M.Vfe(Q)); } Pq.curve(xs, ys, COL.a2, 2.5);
      const Qc = Math.sqrt(-M.a / (6 * M.b));
      if (P.tfe > 0) { g.ctx.fillStyle = 'rgba(210,168,255,0.12)'; g.ctx.fillRect(Pq.sx(-Qc), Pq.Y1, Pq.sx(Qc) - Pq.sx(-Qc), Pq.Y0 - Pq.Y1);
        Pq.label(0, 2.6, tr('负电容区 dV/dQ < 0', 'negative-C region dV/dQ < 0'), COL.a2, { align: 'center', size: 11 });
        const Q0 = Math.sin(S.t * 0.8) * Qc * 0.9; Pq.dot(Q0, M.Vfe(Q0), COL.ef, 5); }
      else Pq.label(0, 2.6, tr('t_FE = 0：没有铁电层，普通 MOSFET', 't_FE = 0: no ferroelectric, plain MOSFET'), COL.dim, { align: 'center', size: 11 });
      const Pss = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 8], y: [20, 100], title: tr('稳定串联后的 SS vs 铁电厚度（示意）', 'SS vs ferroelectric thickness when stabilised (illustrative)'), xl: 't_FE (nm)', yl: 'SS (mV/dec)' });
      Pss.fn((t) => (t <= M.tMax ? M.ssOf(t) : NaN), COL.a1, 2.5); Pss.fn((t) => (t >= M.tMax ? M.ssOf(t) : NaN), COL.dim, 1.5, [5, 3]);
      Pss.hline(60, COL.h, [3, 3], tr('玻尔兹曼极限 60', 'Boltzmann limit 60')); Pss.vline(M.tMax, COL.h, [2, 3], tr('稳定上限', 'stability limit'));
      if (M.stable) Pss.dot(P.tfe, M.SS, COL.ef); else { Pss.label(P.tfe, M.SS + 8, tr('失稳：回滞，SS 无定义', 'unstable: hysteresis, SS undefined'), COL.h, { size: 10, align: 'center' }); }
    },
    caption(P, M) {
      return [`SS = 60 mV/dec × m，体因子 m = 1 + C_s/C_ins ≥ 1。若栅绝缘层的电容为负（铁电体的 Landau 双势阱中段），m 可以 < 1，形成“内部电压放大”。${M.stable ? `当前（示意）SS ≈ ${M.SS.toFixed(0)} mV/dec。` : `当前 t_FE 超过稳定上限 ${M.tMax.toFixed(0)} nm，器件出现回滞。`}负电容只能在与正电容串联、总电容为正时稳定存在；实验中瞬态与准静态解释仍有争议，属研究课题。`,
        `SS = 60 mV/dec × m with body factor m = 1 + C_s/C_ins ≥ 1. If the gate insulator's capacitance were negative (the middle of a ferroelectric's Landau double well), m < 1 — an internal voltage amplifier. ${M.stable ? `Now (illustrative) SS ≈ ${M.SS.toFixed(0)} mV/dec.` : `t_FE now exceeds the ${M.tMax.toFixed(0)} nm stability limit: the device becomes hysteretic.`} Negative capacitance is stable only in series with a positive one so the total stays positive; transient vs quasi-static interpretations are still debated — a research topic.`];
    },
  });

  /* ───── fet_2d ───── */
  L.define('fet_2d', {
    params: [{ k: 't', zh: '沟道厚度 t_body', en: 'Body thickness t_body', min: 0.6, max: 10, step: 0.05, def: 2, unit: 'nm' }],
    model(P) {
      const muSi = (t) => Math.min(400, 400 * Math.pow(t / 4, 6) / (1 + Math.pow(t / 4, 6)) + 0.1 * t ** 3);   // ∝ t⁶ thickness-fluctuation scattering at small t
      const muMoS2 = (t) => (t < 0.8 ? 80 : t < 1.5 ? 120 : 200);
      const lam = (t, er) => Math.sqrt((er / 3.9) * t * 1.0 / 4);   // GAA-like with 1 nm EOT
      return { muSi, muMoS2, lam };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('单层 MoS₂：三个原子层厚（0.65 nm）', 'Monolayer MoS₂: three atomic planes (0.65 nm)'));
      const cx = r.x + r.w / 2, cy = r.y + 150;
      for (let i = -6; i <= 6; i++) { const x = cx + i * 22, wob = Math.sin(S.t * 2 + i) * 1.5; g.ctx.fillStyle = '#e0c060'; g.ctx.beginPath(); g.ctx.arc(x, cy - 22 + wob, 5, 0, 7); g.ctx.fill(); g.ctx.beginPath(); g.ctx.arc(x + 11, cy + 22 + wob, 5, 0, 7); g.ctx.fill(); g.ctx.fillStyle = '#7d8ea3'; g.ctx.beginPath(); g.ctx.arc(x + 5, cy + wob, 7, 0, 7); g.ctx.fill(); g.line(x + 5, cy + wob, x, cy - 22 + wob, '#556', 1); g.line(x + 5, cy + wob, x + 11, cy + 22 + wob, '#556', 1); }
      g.text('S', cx - 150, cy - 22, { size: 11, color: '#e0c060' }); g.text('Mo', cx - 150, cy, { size: 11, color: '#9fb3c8' }); g.text('S', cx - 150, cy + 22, { size: 11, color: '#e0c060' });
      g.text(tr('层内共价键，层间范德华力：表面无悬挂键', 'covalent within, van der Waals between: no dangling bonds'), cx, cy + 60, { size: 11, align: 'center', color: COL.dim });
      const rows = [[tr('单层 E_g（直接）', 'monolayer E_g (direct)'), '≈1.8 eV'], [tr('电子有效质量', 'electron mass'), '≈0.45 m₀'], [tr('实测迁移率', 'measured μ'), '~20–200 cm²/V·s'], [tr('当前 t_body', 'current t_body'), P.t.toFixed(2) + ' nm'], [tr('λ（Si 沟道）', 'λ (Si channel)'), M.lam(P.t, 11.7).toFixed(2) + ' nm'], [tr('λ（MoS₂, ε≈4–7）', 'λ (MoS₂, ε≈4–7)'), M.lam(Math.max(0.65, P.t), 5).toFixed(2) + ' nm']];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + r.h - 140 + i * 21, { size: 11.5, color: COL.dim }); g.text(b, r.x + r.w - 16, r.y + r.h - 140 + i * 21, { size: 12, align: 'right' }); });
      const Pm = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0.6, 10], y: [1, 600], logx: true, logy: true, title: tr('迁移率 vs 沟道厚度：超薄 Si 迅速退化', 'Mobility vs body thickness: ultra-thin Si collapses'), xl: 't_body (nm)', yl: 'μ (cm²/V·s)' });
      Pm.fn(M.muSi, COL.a4, 2.5); Pm.fn(M.muMoS2, COL.a3, 2.5); Pm.vline(P.t, COL.ef, [3, 3]);
      g.legend(Pm.X0 + 8, Pm.Y1 + 10, [[COL.a4, tr('超薄 Si（厚度涨落散射 ∝ t⁶）', 'ultra-thin Si (thickness-fluctuation ∝ t⁶)')], [COL.a3, tr('MoS₂（层数 1–3）', 'MoS₂ (1–3 layers)')]]);
    },
    caption() {
      return ['短沟道控制要求沟道越薄越好，但 Si 膜薄到 <3 nm 时，原子级的厚度起伏导致散射剧增（μ ∝ t⁶）且禁带变化。二维半导体天然只有原子层厚、表面平整无悬挂键，可在亚 1 nm 厚度保持可用迁移率，被视为 GAA 之后的候选沟道材料。难点：低阻接触、大面积单晶生长、与高 k 介质集成。', 'Short-channel control wants the thinnest possible body, but below ~3 nm Si suffers atomic thickness fluctuations that explode scattering (μ ∝ t⁶) and shift the gap. 2D semiconductors are atomically thin by nature, flat and free of dangling bonds, keeping usable mobility below 1 nm — candidates for channels beyond GAA. Challenges: low-resistance contacts, wafer-scale single-crystal growth, high-k integration.'];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
