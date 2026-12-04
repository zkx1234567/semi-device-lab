/* 芯理 DeviceLab — labs: bipolar transistors (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, eng, clamp, tr } = U;
  const D = () => root.DevPhys;
  const kT = 0.025852;

  /* first-order npn figures of merit from physical parameters (Sze & Ng ch. 5) */
  function npn(P) {
    const muEp = D().mobility({ mat: 'si', Ntot: P.NE, carrier: 'p' }), muBn = D().mobility({ mat: 'si', Ntot: P.NB, carrier: 'n' });
    const DE = muEp * kT, DB = muBn * kT, WB = P.WB * 1e-4, WE = 0.2e-4, tauB = 1e-6;
    const LB = Math.sqrt(DB * tauB);
    const gamma = 1 / (1 + (P.NB * DE * WB) / (P.NE * DB * WE));          // short emitter
    const alphaT = 1 - (WB * WB) / (2 * LB * LB);
    const alpha = gamma * alphaT, beta = alpha / (1 - alpha);
    const ni = D().ni('si', 300), A = 1e-6;                                  // 10 µm² emitter
    const IS = 1.602e-19 * A * DB * ni * ni / (P.NB * WB);
    const IC = IS * Math.expm1(P.Vbe / kT);
    const tauTr = (WB * WB) / (2 * DB);
    return { DE, DB, WB, LB, gamma, alphaT, alpha, beta, IS, IC, tauTr, n0: ni * ni / P.NB * Math.exp(P.Vbe / kT) };
  }

  /* npn cross-section E | B | C with flows; returns x-mapping */
  function npnSection(g, r, S, o) {
    const fE = 0.3, fB = o.fB || 0.14;
    const xE = r.x, xB = r.x + r.w * fE, xC = xB + r.w * fB, xR = r.x + r.w;
    g.rect(xE, r.y, xB - xE, r.h, '#2b4a6f'); g.rect(xB, r.y, xC - xB, r.h, COL.p); g.rect(xC, r.y, xR - xC, r.h, '#23405f');
    if (o.dep) { g.rect(xC, r.y, Math.min(o.dep, xR - xC - 4), r.h, 'rgba(255,255,255,0.08)'); g.rect(xB - 4, r.y, 8, r.h, 'rgba(255,255,255,0.08)'); }
    g.text(tr('发射区 n⁺', 'emitter n⁺'), (xE + xB) / 2, r.y + 11, { size: 11, align: 'center', color: '#b3d4ff' });
    g.text(tr('基区 p', 'base p'), (xB + xC) / 2, r.y + 11, { size: 11, align: 'center', color: '#ffb3b3' });
    g.text(tr('集电区 n', 'collector n'), (xC + xR) / 2, r.y + 11, { size: 11, align: 'center', color: '#b3d4ff' });
    return { xE, xB, xC, xR };
  }

  /* ───── bjt_basic ───── */
  L.define('bjt_basic', {
    params: [
      { k: 'Vbe', zh: '发射结正偏 V_BE', en: 'Base–emitter bias V_BE', min: 0.4, max: 0.8, step: 0.002, def: 0.65, unit: 'V' },
      { k: 'WB', zh: '基区宽度 W_B', en: 'Base width W_B', min: 0.05, max: 3, step: 0.01, def: 0.3, unit: 'µm' },
      { k: 'NE', zh: '发射区掺杂 N_E', en: 'Emitter doping N_E', min: 1e17, max: 1e20, def: 1e19, unit: 'cm⁻³', log: true },
      { k: 'NB', zh: '基区掺杂 N_B', en: 'Base doping N_B', min: 1e15, max: 1e18, def: 1e17, unit: 'cm⁻³', log: true },
    ],
    model(P) { return npn(P); },
    init(S) { S.e = []; S.h = []; S.acc = 0; },
    step(S, dt, P, M) {
      const rate = clamp((Math.log10(M.IC + 1e-20) + 12) * 2, 0.3, 16);
      S.acc += dt * rate;
      while (S.acc > 1) {
        S.acc--;
        S.e.push({ u: 0, y: 0.15 + S.R() * 0.7, dies: S.R() > M.alphaT, at: 0.2 + S.R() * 0.6 });
        if (S.R() > M.gamma * 0.6 + 0.4 * (M.gamma > 0.999 ? 1 : 0) && S.R() < 0.5) S.h.push({ u: 0, y: 0.15 + S.R() * 0.7 });
      }
      S.e.forEach((e) => { e.u += dt * 0.35; if (e.dies && e.u > 0.3 + e.at * 0.15 && !e.dead) e.dead = 0.4; if (e.dead) e.dead -= dt; });
      S.h.forEach((h) => { h.u += dt * 0.35; });
      S.e = S.e.filter((e) => e.u < 1 && !(e.dead != null && e.dead <= 0)); S.h = S.h.filter((h) => h.u < 0.5);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, th = Math.round(h * 0.55);
      const top = g.panel(6, 6, w - 12, th, tr('npn 晶体管：发射区注入电子，穿过薄基区，被集电结电场收集', 'npn: the emitter injects electrons that cross the thin base and are collected'));
      const r = { x: top.x + 50, y: top.y + 26, w: top.w - 100, h: top.h - 78 };
      const fB = clamp(0.05 + P.WB / 3 * 0.3, 0.05, 0.35);
      const x = npnSection(g, r, S, { fB, dep: 26 });
      S.e.forEach((e) => {
        const px = e.u < 0.3 ? x.xE + 10 + (e.u / 0.3) * (x.xB - x.xE - 10) : e.u < 0.6 ? x.xB + ((e.u - 0.3) / 0.3) * (x.xC - x.xB) : x.xC + ((e.u - 0.6) / 0.4) * (x.xR - x.xC - 10);
        const py = r.y + 22 + e.y * (r.h - 30) + (e.u > 0.3 && e.u < 0.6 ? Math.sin(e.u * 60 + e.y * 9) * 4 : 0);
        if (e.dead != null) { g.ctx.fillStyle = 'rgba(255,209,102,' + clamp(e.dead * 2, 0, 1) + ')'; g.ctx.beginPath(); g.ctx.arc(px, py, 5, 0, 7); g.ctx.fill(); } else g.electron(px, py, 4);
      });
      S.h.forEach((hh) => { const px = x.xB - (hh.u / 0.5) * (x.xB - x.xE - 20); g.hole(px, r.y + 22 + hh.y * (r.h - 30), 4); });
      // terminals & currents
      // terminal currents (conventional): I_E leaves the emitter, I_C and I_B enter — all drawn inside the panel
      const yI = r.y + r.h + 16, xEl = Math.max(top.x + 8, x.xE - 40), xRr = Math.min(top.x + top.w - 8, x.xR + 40);
      g.arrow(x.xE - 2, yI, xEl, yI, COL.ef, 2); g.text('I_E', (x.xE + xEl) / 2, yI - 9, { color: COL.ef, align: 'center', size: 11 });
      g.arrow(xRr, yI, x.xR + 2, yI, COL.ef, 2); g.text('I_C', (x.xR + xRr) / 2, yI - 9, { color: COL.ef, align: 'center', size: 11 });
      g.arrow((x.xB + x.xC) / 2, yI + 6, (x.xB + x.xC) / 2, r.y + r.h + 2, COL.a3, 1.5, 5); g.text('I_B', (x.xB + x.xC) / 2 + 6, yI, { color: COL.a3, size: 11 });
      g.text(tr('黄色闪光 = 基区复合（贡献 I_B）；空心红圈 = 基区向发射区反注入的空穴（也贡献 I_B）', 'yellow flash = recombination in the base (part of I_B); hollow red = holes back-injected into the emitter (also I_B)'), top.x + top.w / 2, top.y + top.h - 10, { size: 10.5, color: COL.dim, align: 'center' });
      // bottom: minority electron profile in base + numbers
      const bw = Math.round(w * 0.5);
      const Pn = g.plot({ x: 6, y: th + 12, w: bw - 6, h: h - th - 18 }, { x: [0, P.WB], y: [0, 1.1], title: tr('基区少子电子分布 n(x)：近似线性 → 扩散电流 ∝ 斜率', 'Base minority electrons n(x): ~linear → diffusion current ∝ slope'), xl: 'x (µm)', yl: 'n / n(0)' });
      Pn.fn((x) => Math.sinh((P.WB - x) * 1e-4 / M.LB) / Math.sinh(P.WB * 1e-4 / M.LB), COL.e, 2.5); Pn.fn((x) => 1 - x / P.WB, COL.dim, 1, [4, 3]);
      Pn.label(P.WB * 0.04, 1.03, `n(0) = (nᵢ²/N_B)e^(qV_BE/kT) = ${sci(M.n0, 2)} cm⁻³`, COL.e, { size: 10 });
      const rp = g.panel(bw + 2, th + 12, w - bw - 8, h - th - 18, tr('电流增益的来源', 'Where the gain comes from'));
      const rows = [[tr('发射效率 γ', 'emitter efficiency γ'), M.gamma.toFixed(5)], [tr('基区输运系数 α_T = 1 − W_B²/2L_B²', 'base transport α_T = 1 − W_B²/2L_B²'), M.alphaT.toFixed(5)], ['α = γ·α_T', M.alpha.toFixed(5)], ['β = α/(1 − α)', M.beta.toFixed(0)], ['I_C', eng(M.IC, 'A')], [tr('基区渡越时间 τ_B = W_B²/2D_n', 'base transit τ_B = W_B²/2D_n'), eng(M.tauTr, 's')]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 34 + i * 20, { color: COL.dim, size: 11.5 }); g.text(b, rp.x + rp.w - 12, rp.y + 34 + i * 20, { align: 'right', size: 12, color: i === 3 ? COL.ef : COL.text, bold: i === 3 }); });
    },
    caption(P, M) {
      return [`BJT 的本质：小的基极电流控制大的集电极电流。基区必须远薄于扩散长度（W_B = ${P.WB} µm ≪ L_B = ${(M.LB * 1e4).toFixed(0)} µm）使电子来不及复合；发射区掺杂远高于基区使反注入的空穴很少。两者共同决定 β ≈ ${M.beta.toFixed(0)}。`,
        `The essence of a BJT: a small base current controls a large collector current. The base must be far thinner than the diffusion length (W_B = ${P.WB} µm ≪ L_B = ${(M.LB * 1e4).toFixed(0)} µm) so few electrons recombine, and the emitter far more heavily doped than the base so few holes are back-injected. Together they set β ≈ ${M.beta.toFixed(0)}.`];
    },
  });

  /* ───── bjt_modes ───── */
  const BJT = { IS: 1e-15, BF: 120, BR: 2, VAF: 60, IKF: 0.05 };
  function icAt(Ib, Vce) {      // solve Vbe for a given Ib at this Vce (bisection)
    let lo = 0, hi = 1.1;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; const r = D().bjt.ic(Object.assign({ Vbe: m, Vce }, BJT)); (r.Ib < Ib) ? lo = m : hi = m; }
    return Object.assign({ Vbe: lo }, D().bjt.ic(Object.assign({ Vbe: lo, Vce }, BJT)));
  }
  L.define('bjt_modes', {
    params: [
      { k: 'Ib', zh: '基极电流 I_B', en: 'Base current I_B', min: 0, max: 100, step: 1, def: 40, unit: 'µA' },
      { k: 'Vce', zh: '集射电压 V_CE', en: 'Collector–emitter V_CE', min: 0, max: 10, step: 0.02, def: 4, unit: 'V' },
    ],
    model(P) {
      const fam = [20, 40, 60, 80, 100].map((ib) => { const V = [], I = []; for (let i = 0; i <= 80; i++) { const v = i * 10 / 80; V.push(v); I.push(icAt(ib * 1e-6, v).Ic * 1e3); } return { ib, V, I }; });
      const op = icAt(P.Ib * 1e-6, P.Vce);
      const Vbc = op.Vbe - P.Vce;
      const mode = P.Ib <= 0 ? 'cutoff' : Vbc > 0.4 ? 'sat' : 'active';
      return { fam, op, Vbc, mode };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.6);
      const Pf = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [0, 10], y: [0, 14], title: tr('共射输出特性 I_C–V_CE（含厄利效应、大注入）', 'Common-emitter output I_C–V_CE (Early effect, high injection)'), xl: 'V_CE (V)', yl: 'I_C (mA)' });
      g.ctx.fillStyle = 'rgba(255,166,87,0.10)'; g.ctx.fillRect(Pf.X0, Pf.Y1, Pf.sx(0.3) - Pf.X0, Pf.Y0 - Pf.Y1);
      Pf.label(0.15, 13, tr('饱和', 'sat.'), COL.a3, { align: 'center', size: 10 }); Pf.label(6, 13.2, tr('放大区（正向有源）', 'forward active'), COL.a1, { align: 'center', size: 11 });
      g.ctx.fillStyle = 'rgba(139,148,158,0.12)'; g.ctx.fillRect(Pf.X0, Pf.sy(0.25), Pf.X1 - Pf.X0, Pf.Y0 - Pf.sy(0.25)); Pf.label(8, 0.45, tr('截止', 'cut-off'), COL.dim, { size: 10 });
      M.fam.forEach((f) => { Pf.curve(f.V, f.I, Math.abs(f.ib - P.Ib) < 10 ? COL.a4 : 'rgba(121,192,255,0.45)', Math.abs(f.ib - P.Ib) < 10 ? 2.4 : 1.4); Pf.label(10, f.I[f.I.length - 1], ` ${f.ib} µA`, COL.dim, { size: 10, align: 'right', base: 'bottom' }); });
      Pf.dot(P.Vce, M.op.Ic * 1e3, COL.ef, 6);
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('当前工作点', 'Operating point'));
      const modes = { active: [tr('正向有源（放大）', 'forward active'), tr('BE 结正偏，BC 结反偏', 'BE forward, BC reverse'), COL.a1], sat: [tr('饱和', 'saturation'), tr('两个结都正偏：I_C < βI_B', 'both junctions forward: I_C < βI_B'), COL.a3], cutoff: [tr('截止', 'cut-off'), tr('两个结都不导通', 'neither junction conducts'), COL.dim] }[M.mode];
      g.text(modes[0], rp.x + rp.w / 2, rp.y + 40, { size: 18, bold: true, align: 'center', color: modes[2] });
      g.text(modes[1], rp.x + rp.w / 2, rp.y + 64, { size: 12, align: 'center', color: COL.dim });
      const rows = [['V_BE', M.op.Vbe.toFixed(3) + ' V'], ['V_BC', M.Vbc.toFixed(3) + ' V'], ['I_C', eng(M.op.Ic, 'A')], ['β = I_C/I_B', P.Ib > 0 ? (M.op.Ic / (P.Ib * 1e-6)).toFixed(1) : '—']];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 16, rp.y + 104 + i * 24, { color: COL.dim }); g.text(b, rp.x + rp.w - 16, rp.y + 104 + i * 24, { align: 'right' }); });
      // junction-state sketch
      const jy = rp.y + rp.h - 110, jx = rp.x + 20, jw = rp.w - 40;
      [['E', '#2b4a6f'], ['B', COL.p], ['C', '#23405f']].forEach(([n, c], i) => { g.rect(jx + i * jw / 3, jy, jw / 3, 46, c); g.text(n, jx + (i + 0.5) * jw / 3, jy + 23, { align: 'center', bold: true }); });
      const be = M.op.Vbe > 0.5, bc = M.Vbc > 0.4;
      g.text(be ? tr('正偏', 'fwd') : tr('关', 'off'), jx + jw / 3, jy + 62, { align: 'center', size: 11, color: be ? COL.a1 : COL.dim });
      g.text(bc ? tr('正偏', 'fwd') : tr('反偏', 'rev'), jx + 2 * jw / 3, jy + 62, { align: 'center', size: 11, color: bc ? COL.a3 : COL.a4 });
    },
    caption(P, M) {
      return ['放大区中 I_C ≈ βI_B，几乎与 V_CE 无关（略微上翘是厄利效应）；V_CE 降到约 0.2–0.3 V 以下，集电结也被正偏，集电极反向注入抵消收集电流——饱和（开关“导通”态）；I_B = 0 为截止（“关断”态）。模拟放大用放大区，数字开关在饱和与截止之间切换。',
        'In forward active I_C ≈ βI_B, nearly independent of V_CE (the slight slope is the Early effect). Below V_CE ≈ 0.2–0.3 V the collector junction also turns on and its reverse injection cancels collection — saturation (the switch "on" state); I_B = 0 is cut-off ("off"). Analogue amplifiers use the active region; digital switches toggle between saturation and cut-off.'];
    },
  });

  /* ───── ebers_moll ───── */
  L.define('ebers_moll', {
    params: [
      { k: 'Vbe', zh: 'V_BE', en: 'V_BE', min: 0.3, max: 0.95, step: 0.002, def: 0.7, unit: 'V' },
      { k: 'Vbc', zh: 'V_BC', en: 'V_BC', min: -5, max: 0.8, step: 0.01, def: -3, unit: 'V' },
    ],
    model(P) {
      const r = D().bjt.ic(Object.assign({ Vbe: P.Vbe, Vbc: P.Vbc }, BJT));
      const V = [], Ic = [], Ib = [], beta = [];
      for (let i = 0; i <= 150; i++) { const v = 0.3 + i * 0.65 / 150; const q = D().bjt.ic(Object.assign({ Vbe: v, Vce: 3 }, BJT)); V.push(v); Ic.push(Math.max(1e-16, q.Ic)); Ib.push(Math.max(1e-16, q.Ib)); beta.push(q.beta); }
      const IF = BJT.IS * Math.expm1(P.Vbe / kT), IR = BJT.IS * Math.expm1(P.Vbc / kT);
      return { r, V, Ic, Ib, beta, IF, IR };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('Ebers–Moll（传输形式）等效电路', 'Ebers–Moll (transport form) equivalent circuit'));
      const cx = r.x + r.w / 2, yE = r.y + 70, yC = r.y + r.h - 90, xL = cx - 70, xR = cx + 70;
      g.line(cx, r.y + 40, cx, yE, COL.text, 1.5); g.text('E', cx, r.y + 30, { bold: true, align: 'center' });
      g.line(cx, yC, cx, r.y + r.h - 40, COL.text, 1.5); g.text('C', cx, r.y + r.h - 28, { bold: true, align: 'center' });
      g.line(xL, yE, xR, yE, COL.text, 1.5); g.line(xL, yC, xR, yC, COL.text, 1.5);
      // diodes on the left, current source on the right
      const diode = (x, y1, y2, up, lab, val) => { const ym = (y1 + y2) / 2; g.line(x, y1, x, ym - 10, COL.text, 1.5); g.line(x, ym + 10, x, y2, COL.text, 1.5); g.ctx.fillStyle = COL.text; g.ctx.beginPath(); if (up) { g.ctx.moveTo(x - 9, ym + 8); g.ctx.lineTo(x + 9, ym + 8); g.ctx.lineTo(x, ym - 8); } else { g.ctx.moveTo(x - 9, ym - 8); g.ctx.lineTo(x + 9, ym - 8); g.ctx.lineTo(x, ym + 8); } g.ctx.fill(); g.line(x - 9, up ? ym - 8 : ym + 8, x + 9, up ? ym - 8 : ym + 8, COL.text, 2); g.text(lab, x - 14, ym, { align: 'right', size: 11, color: COL.dim }); g.text(val, x - 14, ym + 15, { align: 'right', size: 10, color: COL.ef }); };
      const yB = (yE + yC) / 2;
      diode(xL, yE, yB - 4, true, 'I_F/β_F', eng(M.IF / BJT.BF, 'A'));
      diode(xL, yB + 4, yC, false, 'I_R/β_R', eng(Math.abs(M.IR) / BJT.BR, 'A'));
      g.line(xL - 50, yB, xL, yB, COL.text, 1.5); g.text('B', xL - 60, yB, { bold: true, align: 'center' });
      g.ctx.strokeStyle = COL.a4; g.ctx.lineWidth = 1.5; g.ctx.beginPath(); g.ctx.arc(xR, yB, 18, 0, 7); g.ctx.stroke(); g.arrow(xR, yB + 10, xR, yB - 10, COL.a4, 1.5, 5);
      g.line(xR, yE, xR, yB - 18, COL.text, 1.5); g.line(xR, yB + 18, xR, yC, COL.text, 1.5);
      g.text('I_T = I_F − I_R', xR + 24, yB, { color: COL.a4, size: 11 }); g.text(eng(M.IF - M.IR, 'A'), xR + 24, yB + 16, { color: COL.ef, size: 10 });
      const u = (S.t * 0.6) % 1; g.electron(xR, yC - u * (yC - yE), 3.5);
      g.text(`I_F = I_S(e^(V_BE/kT) − 1)   I_R = I_S(e^(V_BC/kT) − 1)`, cx, r.y + r.h - 12, { size: 10.5, color: COL.dim, align: 'center' });
      const ih = Math.round((h - 18) * 0.62);
      const Pg = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0.3, 0.95], y: [1e-12, 1], logy: true, title: tr('Gummel 图：log I_C、log I_B vs V_BE（V_CE = 3 V）', 'Gummel plot: log I_C, log I_B vs V_BE (V_CE = 3 V)'), xl: 'V_BE (V)', yl: 'I (A)', ny: 6 });
      Pg.curve(M.V, M.Ic, COL.a4, 2.5); Pg.curve(M.V, M.Ib, COL.a3, 2.5); Pg.vline(P.Vbe, COL.ef, [3, 3]);
      g.legend(Pg.X0 + 8, Pg.Y1 + 10, [[COL.a4, 'I_C'], [COL.a3, 'I_B']]);
      Pg.label(0.5, 1e-7, tr('低电流：I_B 中复合分量 (n≈2) 使 β 下降', 'low current: recombination in I_B (n≈2) lowers β'), COL.dim, { size: 10 });
      Pg.label(0.86, 3e-5, tr('大注入：I_C 弯曲', 'high injection: I_C bends'), COL.dim, { size: 10, align: 'right' });
      const Pb = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [1e-10, 0.3], y: [0, 140], logx: true, title: tr('β 随 I_C 变化：中间平台', 'β vs I_C: a mid-current plateau'), xl: 'I_C (A)', yl: 'β' });
      Pb.curve(M.Ic, M.beta, COL.ef, 2);
    },
    caption(P, M) {
      return ['Ebers–Moll 把 BJT 看成两个背靠背的二极管加上一个受控电流源：正向和反向的“传输电流”相减得到 I_C。它在全部四个工作区都成立，是 SPICE 中 Gummel–Poon 模型的核心。Gummel 图两条直线间的距离就是 log β；两端的弯曲分别来自基区复合电流和大注入。',
        'Ebers–Moll models a BJT as two back-to-back diodes plus a controlled current source; forward minus reverse "transport current" gives I_C. It holds in all four regions and is the core of SPICE\'s Gummel–Poon model. The gap between the two Gummel lines is log β; the bends at either end come from base recombination and high injection.'];
    },
  });

  /* ───── early_effect ───── */
  L.define('early_effect', {
    params: [
      { k: 'Vce', zh: '集射电压 V_CE', en: 'V_CE', min: 0.5, max: 20, step: 0.1, def: 5, unit: 'V' },
      { k: 'NB', zh: '基区掺杂 N_B', en: 'Base doping N_B', min: 5e16, max: 1e18, def: 1e17, unit: 'cm⁻³', log: true },
    ],
    model(P) {
      const WB0 = 0.35e-4, NC = 1e16, eps = 11.7 * 8.854e-14, q = 1.602e-19;
      const xb = (V) => { const Vbi = 0.75; const W = Math.sqrt(2 * eps * (Vbi + V) / q * (1 / P.NB + 1 / NC)); return W * NC / (P.NB + NC); }; // depletion into base
      const WB = (V) => WB0 - xb(V);
      const Ic = (V) => 1 / WB(V);     // ∝ 1/W_B
      const Ic0 = Ic(0.5);
      const dIdV = (Ic(P.Vce + 0.01) - Ic(P.Vce - 0.01)) / 0.02, VA = Ic(P.Vce) / dIdV - P.Vce;
      return { WB, xb, Ic, Ic0, VA, WB0 };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('V_CE 增大 → 集电结耗尽区侵入基区 → 有效基区变窄', 'Larger V_CE → CB depletion eats into the base → narrower effective base'));
      const bx = r.x + 20, bw = r.w - 40, by = r.y + 40, bh = 100, sc = (bw * 0.5) / M.WB0;
      const xB = bx + bw * 0.25, xC = xB + M.WB0 * sc;
      g.rect(bx, by, xB - bx, bh, '#2b4a6f'); g.rect(xB, by, xC - xB, bh, COL.p); g.rect(xC, by, bx + bw - xC, bh, '#23405f');
      const xd = M.xb(P.Vce) * sc; g.rect(xC - xd, by, xd + 30, bh, 'rgba(255,255,255,0.12)');
      g.line(xC - xd, by - 6, xC - xd, by + bh + 6, COL.ef, 1.5, [4, 3]);
      g.text(`W_B,eff = ${(M.WB(P.Vce) * 1e4).toFixed(3)} µm`, (xB + xC - xd) / 2, by + bh + 20, { size: 12, color: COL.ef, align: 'center' });
      // minority profile triangle (slope ∝ Ic)
      const py = by + bh + 50, ph = 120;
      g.line(xB, py + ph, bx + bw, py + ph, COL.axis);
      g.ctx.fillStyle = 'rgba(78,168,255,0.35)'; g.ctx.beginPath(); g.ctx.moveTo(xB, py); g.ctx.lineTo(xC - xd, py + ph); g.ctx.lineTo(xB, py + ph); g.ctx.fill();
      g.line(xB, py, xC - xd, py + ph, COL.e, 2.5);
      g.ctx.strokeStyle = 'rgba(255,255,255,0.35)'; g.ctx.setLineDash([4, 3]); g.ctx.beginPath(); g.ctx.moveTo(xB, py); g.ctx.lineTo(xB + (M.WB(0.5)) * sc, py + ph); g.ctx.stroke(); g.ctx.setLineDash([]);
      g.text(tr('n(0) 由 V_BE 固定；W_B 变短 → 斜率更陡 → I_C 更大', 'n(0) fixed by V_BE; shorter W_B → steeper slope → larger I_C'), r.x + r.w / 2, py + ph + 22, { size: 11, color: COL.dim, align: 'center' });
      const Pf = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [-Math.min(150, M.VA * 1.2), 20], y: [0, 1.6], title: tr('输出曲线反向延长交于 −V_A（厄利电压）', 'Output curves extrapolate to −V_A (Early voltage)'), xl: 'V_CE (V)', yl: 'I_C (rel.)', zeroX: true });
      [0.6, 0.85, 1.1].forEach((s) => { Pf.fn((V) => (V > 0.3 ? s * M.Ic(V) / M.Ic0 : NaN), COL.a4, 2); Pf.fn((V) => (V < 1 ? s * M.Ic(0.5) / M.Ic0 * (1 + (V - 0.5) / (M.VA + 0.5)) : NaN), COL.dim, 1, [3, 4]); });
      Pf.dot(P.Vce, 0.85 * M.Ic(P.Vce) / M.Ic0, COL.ef); Pf.vline(-M.VA, COL.a2, [4, 3], `−V_A ≈ −${M.VA.toFixed(0)} V`);
    },
    caption(P, M) {
      return [`厄利电压 V_A ≈ ${M.VA.toFixed(0)} V：输出电阻 r_o = V_A/I_C，本征电压增益上限 g_m·r_o = V_A/(kT/q) ≈ ${(M.VA / kT).toFixed(0)}。基区掺杂越高，耗尽区越难侵入基区，V_A 越大——但 β 会下降，这是 BJT 设计的经典折中。`,
        `Early voltage V_A ≈ ${M.VA.toFixed(0)} V: output resistance r_o = V_A/I_C and intrinsic gain g_m·r_o = V_A/(kT/q) ≈ ${(M.VA / kT).toFixed(0)}. Heavier base doping resists depletion and raises V_A — but lowers β, the classic BJT design trade-off.`];
    },
  });

  /* ───── kirk_effect ───── */
  L.define('kirk_effect', {
    params: [
      { k: 'J', zh: '集电极电流密度 J_C', en: 'Collector current density J_C', min: 1e2, max: 1e5, def: 5e3, unit: 'A/cm²', log: true },
      { k: 'NC', zh: '集电区掺杂 N_C', en: 'Collector doping N_C', min: 1e15, max: 1e17, def: 1e16, unit: 'cm⁻³', log: true },
    ],
    model(P) {
      const q = 1.602e-19, vs = 1e7, eps = 11.7 * 8.854e-14, Vcb = 3, Wc = 1e-4;
      const nE = P.J / (q * vs);                       // mobile electron density in collector SCR
      const Jk = q * vs * P.NC * (1 + 2 * eps * Vcb / (q * P.NC * Wc * Wc));
      const push = P.J > Jk ? Wc * (1 - Math.sqrt(Jk / P.J)) : 0;
      const ft = (J) => { const gm = J / 0.02585; const tau = 2e-12 + 1e-13 * 1e4 / gm + (J > Jk ? 6e-12 * Math.pow(1 - Math.sqrt(Jk / J), 2) * 25 : 0); return 1 / (2 * Math.PI * tau); };
      return { nE, Jk, push, ft, Wc };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const Pe = g.plot({ x: 6, y: 6, w: lw - 8, h: Math.round(h * 0.6) }, { x: [0, 1], y: [-0.2, 1.3], title: tr('集电区电场分布 ℰ(x)：电子电荷 −qn 补偿 +qN_C', 'Collector field ℰ(x): electron charge −qn offsets +qN_C'), xl: tr('x / W_C（基区→衬底）', 'x / W_C (base → sub-collector)'), yticks: false });
      const net = P.NC - M.nE, rat = net / P.NC;
      // linear field: slope ∝ net charge; area fixed by V_CB
      const slope = -rat, E0 = 0.5 + 0.5 * rat;
      Pe.fn((x) => Math.max(0, E0 + slope * x), COL.field, 2.5);
      Pe.fn((x) => 1 - x, COL.dim, 1, [4, 3]);
      Pe.label(0.02, 1.15, tr('虚线：低电流（峰值在基区一侧）', 'dashed: low current (peak at base side)'), COL.dim, { size: 10 });
      if (M.push > 0) { g.ctx.fillStyle = 'rgba(255,107,107,0.2)'; g.ctx.fillRect(Pe.X0, Pe.Y1, Pe.sx(M.push / M.Wc) - Pe.X0, Pe.Y0 - Pe.Y1); Pe.label(M.push / M.Wc / 2, 0.1, tr('基区展宽', 'base push-out'), COL.h, { align: 'center', size: 11 }); }
      for (let i = 0; i < clamp(Math.round(Math.log10(M.nE) - 12), 1, 12); i++) g.electron(Pe.sx(((i * 0.13 + S.t * 0.3) % 1)), Pe.sy(-0.1) + (i % 3) * 4, 3);
      const rp = g.panel(6, Math.round(h * 0.6) + 12, lw - 8, h - Math.round(h * 0.6) - 18, tr('关键数值', 'Key numbers'));
      const rows = [['n = J/(qv_sat)', sci(M.nE, 2) + ' cm⁻³'], ['N_C', sci(P.NC, 2) + ' cm⁻³'], [tr('柯克电流密度 J_K', 'Kirk current density J_K'), sci(M.Jk, 2) + ' A/cm²'], [tr('基区展宽', 'base push-out'), (M.push * 1e4).toFixed(3) + ' µm']];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 32 + i * 20, { color: COL.dim, size: 11.5 }); g.text(b, rp.x + rp.w - 12, rp.y + 32 + i * 20, { align: 'right', size: 12 }); });
      const Pf = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [1e2, 1e5], y: [0, 90], logx: true, title: tr('f_T vs J_C：先升后降', 'f_T vs J_C: rises, then collapses'), xl: 'J_C (A/cm²)', yl: 'f_T (GHz)' });
      Pf.fn((J) => M.ft(J) / 1e9, COL.a4, 2.5); Pf.vline(M.Jk, COL.h, [4, 3], 'J_K'); Pf.dot(P.J, M.ft(P.J) / 1e9, COL.ef);
    },
    caption(P, M) {
      return ['集电区耗尽层中流过的电子以饱和速度运动，其浓度 n = J/(qv_sat)。当 n 接近 N_C，电子电荷抵消了施主正电荷，电场峰从集电结移向 n⁺ 衬底，中性基区被“推”进集电区（柯克效应）。基区变宽 → 渡越时间增加、β 与 f_T 骤降。对策：提高集电区掺杂（但降低击穿电压）。',
        'Electrons crossing the collector depletion region move at v_sat with density n = J/(qv_sat). When n approaches N_C their charge cancels the donors, the field peak moves from the CB junction to the n⁺ sub-collector, and the neutral base is pushed into the collector (Kirk effect). The wider base raises transit time and β and f_T collapse. Remedy: heavier collector doping (at the cost of breakdown voltage).'];
    },
  });

  /* ───── bjt_frequency ───── */
  L.define('bjt_frequency', {
    params: [
      { k: 'WB', zh: '基区宽度 W_B', en: 'Base width W_B', min: 0.02, max: 0.5, step: 0.005, def: 0.1, unit: 'µm' },
      { k: 'Ic', zh: '集电极电流 I_C', en: 'Collector current I_C', min: 1e-5, max: 1e-2, def: 1e-3, unit: 'A', log: true, fmt: (v) => eng(v, '').trim() },
      { k: 'f', zh: '输入信号频率', en: 'Signal frequency', min: 1e7, max: 1e11, def: 1e9, unit: 'Hz', log: true, fmt: (v) => eng(v, '').trim() },
    ],
    model(P) {
      const DB = 20, gm = P.Ic / kT, Cje = 50e-15, Cjc = 10e-15, tauB = Math.pow(P.WB * 1e-4, 2) / (2 * DB), tauC = 0.5e-4 / (2 * 1e7);
      const tauEC = tauB + tauC + (Cje + Cjc) / gm;
      const fT = 1 / (2 * Math.PI * tauEC), beta = 120, fb = fT / beta;
      const h21 = (f) => beta / Math.sqrt(1 + Math.pow(f / fb, 2));
      return { tauB, tauC, tauJ: (Cje + Cjc) / gm, fT, fb, h21, beta };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.46);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('输入 i_b（正弦）→ 输出 i_c：频率越高增益越小', 'input i_b (sine) → output i_c: gain falls with frequency'));
      const g21 = M.h21(P.f), ph = -Math.atan(P.f / M.fb);
      const yb = r.y + 90, yc = r.y + 230, amp = 30;
      g.text('i_b', r.x + 14, yb, { color: COL.a3 }); g.text('i_c', r.x + 14, yc, { color: COL.a4 });
      g.ctx.lineWidth = 2;
      [[yb, 1, 0, COL.a3], [yc, clamp(g21 / M.beta, 0.002, 1), ph, COL.a4]].forEach(([y, a, p, c]) => { g.ctx.strokeStyle = c; g.ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = r.x + 40 + i * (r.w - 60) / 200, v = Math.sin(i * 0.12 - S.t * 4 + p); i ? g.ctx.lineTo(x, y - amp * a * v * (y === yc ? 1.6 : 1)) : g.ctx.moveTo(x, y - amp * a * v * (y === yc ? 1.6 : 1)); } g.ctx.stroke(); });
      g.text(`|h₂₁| = |i_c/i_b| = ${g21.toFixed(g21 < 10 ? 2 : 0)}    ${tr('相位', 'phase')} ${(ph * 180 / Math.PI).toFixed(0)}°`, r.x + r.w / 2, r.y + 300, { size: 14, align: 'center', color: COL.ef });
      const rows = [['τ_B = W_B²/2D_n', eng(M.tauB, 's')], [tr('τ_C（集电区渡越）', 'τ_C (collector transit)'), eng(M.tauC, 's')], ['(C_je + C_jc)/g_m', eng(M.tauJ, 's')], ['f_T = 1/(2πτ_EC)', eng(M.fT, 'Hz')], ['f_β = f_T/β', eng(M.fb, 'Hz')]];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + 330 + i * 19, { color: COL.dim, size: 11.5 }); g.text(b, r.x + r.w - 16, r.y + 330 + i * 19, { align: 'right', size: 12 }); });
      const Pb = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [1e6, 1e12], y: [0.1, 300], logx: true, logy: true, title: tr('|h₂₁|(f)：–20 dB/dec，与 1 相交于 f_T', '|h₂₁|(f): −20 dB/dec, crosses 1 at f_T'), xl: 'f (Hz)', yl: '|h₂₁|' });
      Pb.fn(M.h21, COL.a4, 2.5); Pb.hline(1, COL.dim, [3, 3]); Pb.vline(M.fT, COL.ef, [4, 3], 'f_T'); Pb.vline(M.fb, COL.a3, [4, 3], 'f_β'); Pb.dot(P.f, g21, COL.ef);
    },
    caption(P, M) {
      return [`f_T 是电流增益降到 1 的频率，近似等于 1/(2π·电子从发射极到集电极的总延迟)。基区渡越 τ_B ∝ W_B²：基区减半，τ_B 降为 1/4。现代 SiGe HBT 的基区只有 ~10–20 nm，f_T 超过 300 GHz。小电流时结电容充电项 (C/g_m) 主导，所以 f_T 先随 I_C 上升。`,
        `f_T, where current gain falls to 1, ≈ 1/(2π × total emitter-to-collector delay). Base transit τ_B ∝ W_B²: halve the base and τ_B drops 4×. Modern SiGe HBT bases are ~10–20 nm and f_T exceeds 300 GHz. At low current the junction-charging term (C/g_m) dominates, so f_T first rises with I_C.`];
    },
  });

  /* ───── hbt ───── */
  L.define('hbt', {
    params: [
      { k: 'dEg', zh: '发射结禁带差 ΔE_g', en: 'Emitter–base gap difference ΔE_g', min: 0, max: 0.4, step: 0.005, def: 0.15, unit: 'eV' },
      { k: 'grade', zh: 'SiGe 基区 Ge 梯度（禁带缓变）', en: 'SiGe base Ge grading (gap grading)', min: 0, max: 0.15, step: 0.005, def: 0.08, unit: 'eV' },
    ],
    model(P) {
      const beta0 = 100 / 100;   // homojunction with N_E/N_B = 1 gives β ~ 1 (illustrative); gain from ΔE_g
      const beta = (dE) => Math.min(1e6, 1 * Math.exp(dE / kT) * 1);
      const tauGain = P.grade > 0 ? (2 * kT / P.grade) * (1 - (kT / P.grade) * (1 - Math.exp(-P.grade / kT))) : 1;
      return { beta, beta0, tauGain };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.58);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('HBT 能带：宽禁带发射区挡住空穴反注入', 'HBT bands: a wide-gap emitter blocks hole back-injection'));
      const yE = (E) => r.y + r.h * 0.45 - E * 140, x0 = r.x + 20, xEB = r.x + r.w * 0.38, xBC = r.x + r.w * 0.62, x1 = r.x + r.w - 20;
      const EgB = 1.0, EcE = 0.25, EvE = EcE - EgB - P.dEg;
      // emitter
      g.line(x0, yE(EcE), xEB - 8, yE(EcE), COL.ec, 2.5); g.line(x0, yE(EvE), xEB - 8, yE(EvE), COL.ev, 2.5);
      // base: Ec slopes down by grade toward collector
      const EcB0 = 0.25 + 0.0, EvB = EcB0 - EgB;
      g.line(xEB + 8, yE(EcB0), xBC - 8, yE(EcB0 - P.grade), COL.ec, 2.5); g.line(xEB + 8, yE(EvB), xBC - 8, yE(EvB), COL.ev, 2.5);
      g.line(xEB - 8, yE(EcE), xEB + 8, yE(EcB0), COL.ec, 2.5); g.line(xEB - 8, yE(EvE), xEB + 8, yE(EvB), COL.ev, 2.5);
      // collector (reverse-biased, bands drop)
      g.line(xBC - 8, yE(EcB0 - P.grade), x1, yE(EcB0 - P.grade - 0.9), COL.ec, 2.5); g.line(xBC - 8, yE(EvB), x1, yE(EvB - 0.9), COL.ev, 2.5);
      g.text(tr('发射区（宽禁带）', 'emitter (wide gap)'), (x0 + xEB) / 2, r.y + 30, { size: 11, align: 'center' });
      g.text(tr('基区 SiGe', 'SiGe base'), (xEB + xBC) / 2, r.y + 30, { size: 11, align: 'center' }); g.text(tr('集电区', 'collector'), (xBC + x1) / 2, r.y + 30, { size: 11, align: 'center' });
      g.arrow(xEB - 2, yE(EvB), xEB - 2, yE(EvE), COL.a3, 1.5, 5); g.text(`ΔE_v ≈ ΔE_g = ${P.dEg.toFixed(2)} eV`, xEB - 6, (yE(EvB) + yE(EvE)) / 2, { size: 11, color: COL.a3, align: 'right' });
      // electrons injected and accelerated by grading field
      for (let i = 0; i < 6; i++) { const u = (S.t * (0.25 + P.grade * 3) + i / 6) % 1, x = x0 + 20 + u * (x1 - x0 - 30); const E = x < xEB ? EcE : x < xBC ? EcB0 - P.grade * (x - xEB) / (xBC - xEB) : EcB0 - P.grade - 0.9 * (x - xBC) / (x1 - xBC); g.electron(x, yE(E) - 6, 4); }
      // holes trying to go back into the emitter, reflected
      for (let i = 0; i < 3; i++) { const u = (S.t * 0.4 + i / 3) % 1, back = u < 0.5 ? u * 2 : 2 - u * 2; g.hole(xBC - 20 - back * (xBC - xEB - 30), yE(EvB) + 7, 4); }
      if (P.grade > 0) g.text(tr('Ge 缓变 → 基区内建漂移场，电子被“加速”通过', 'Ge grading → built-in drift field speeds electrons through'), (xEB + xBC) / 2, yE(EcB0) - 26, { size: 10, color: COL.a1, align: 'center' });
      const Pb = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: Math.round(h * 0.6) }, { x: [0, 0.4], y: [1, 1e7], logy: true, title: tr('相对增益提升 ∝ exp(ΔE_g/kT)', 'Gain boost ∝ exp(ΔE_g/kT)'), xl: 'ΔE_g (eV)', yl: 'β_HBT / β_BJT' });
      Pb.fn(M.beta, COL.a1, 2.5); Pb.dot(P.dEg, M.beta(P.dEg), COL.ef);
      const rp = g.panel(lw + 2, Math.round(h * 0.6) + 12, w - lw - 8, h - Math.round(h * 0.6) - 18, tr('设计自由度', 'Design freedom'));
      [tr(`β 提升倍数：${sci(M.beta(P.dEg), 2)}`, `β boost: ${sci(M.beta(P.dEg), 2)}`), tr(`基区渡越时间 ×${M.tauGain.toFixed(2)}（缓变场）`, `base transit ×${M.tauGain.toFixed(2)} (graded field)`), tr('→ 基区可以重掺杂：电阻低、无穿通、V_A 高', '→ the base can be heavily doped: low R_B, no punch-through, high V_A'), tr('InP HBT f_max > 1 THz；SiGe 用于 5G/雷达', 'InP HBTs reach f_max > 1 THz; SiGe for 5G/radar')].forEach((s, i) => g.text(s, rp.x + 12, rp.y + 34 + i * 22, { size: 11.5, color: i < 2 ? COL.text : COL.dim }));
    },
    caption(P, M) {
      return ['同质结 BJT 想要高 β 必须“发射区远重于基区”，于是基区只能轻掺杂，电阻大、易穿通。HBT 用宽禁带发射区（克罗默 1957 年提出）：空穴反注入被额外势垒 ΔE_v 指数抑制，即使基区掺杂比发射区还高也能有大 β。SiGe 基区再做 Ge 组分缓变，产生漂移场缩短渡越时间。',
        'A homojunction BJT needs the emitter far more heavily doped than the base for high β, forcing a lightly doped, resistive, punch-through-prone base. The HBT uses a wide-gap emitter (Kroemer, 1957): hole back-injection is suppressed exponentially by the extra barrier ΔE_v, so β stays high even if the base is doped more than the emitter. Grading Ge across a SiGe base adds a drift field that shortens transit time.'];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
