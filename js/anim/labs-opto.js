/* 芯理 DeviceLab — labs: optoelectronic devices (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, clamp, tr } = U;
  const D = () => root.DevPhys;
  const q = 1.602e-19, h = 6.626e-34, c0 = 2.998e8, kB = 1.380649e-23;
  const nmToEv = (nm) => 1239.84 / nm;
  /* visible colour for a wavelength (approx. CIE) */
  function wl2rgb(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 380) return 'rgb(150,90,255)'; if (nm > 750) return 'rgb(170,40,40)';
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    return `rgb(${Math.round(255 * r)},${Math.round(255 * g)},${Math.round(255 * b)})`;
  }
  const alpha = (m, nm) => Math.max(1e-2, D().opto.alpha(m, nm));
  const MATS = { si: ['Si', COL.a4], ge: ['Ge', COL.a2], gaas: ['GaAs', COL.a1], inp: ['InP', COL.a3], gan: ['GaN', '#e6edf3'] };

  /* ───── optical_absorption ───── */
  L.define('optical_absorption', {
    params: [{ k: 'nm', zh: '波长 λ', en: 'Wavelength λ', min: 300, max: 1800, step: 5, def: 800, unit: 'nm' }],
    choices: [{ k: 'm', zh: '材料', en: 'Material', opts: Object.keys(MATS).map((k) => [k, MATS[k][0], MATS[k][0]]) }],
    model(P) { const a = alpha(P.m, P.nm); return { a, depth: 1 / a, E: nmToEv(P.nm), Eg: D().Eg(P.m, 300), direct: P.m === 'gaas' || P.m === 'inp' || P.m === 'gan' }; },
    init(S) { S.ph = []; },
    step(S, dt, P, M) {
      if (S.R() < dt * 14) S.ph.push({ x: 0, y: S.R(), stop: -Math.log(1 - S.R() * 0.999) * M.depth });
      S.ph.forEach((p) => { p.x += dt * 60e-4 * 0 + dt * 0.5; });
      S.ph = S.ph.filter((p) => p.x < 1.2);
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5), ih = Math.round((hh - 18) / 2);
      const depthMax = 10 * Math.min(M.depth, 1e-1);   // window = 10 penetration depths, capped at 1 mm
      const r = g.panel(6, 6, lw - 8, ih, tr(`光子射入 ${MATS[P.m][0]}：强度 I(x) = I₀e^(−αx)`, `Photons into ${MATS[P.m][0]}: I(x) = I₀e^(−αx)`));
      const x0 = r.x + 60, x1 = r.x + r.w - 16, y0 = r.y + 36, H = r.h - 70;
      const grd = g.ctx.createLinearGradient(x0, 0, x1, 0); for (let i = 0; i <= 10; i++) grd.addColorStop(i / 10, `rgba(255,224,102,${0.45 * Math.exp(-i * (depthMax / 10) / M.depth)})`);
      g.rect(x0, y0, x1 - x0, H, COL.si); g.ctx.fillStyle = grd; g.ctx.fillRect(x0, y0, x1 - x0, H);
      const col = wl2rgb(P.nm);
      S.ph.forEach((p) => { const xpos = p.x * depthMax; const y = y0 + 6 + p.y * (H - 12); if (xpos < p.stop) { if (p.x < 0.02) g.photon(x0 - 50 + p.x * 2500, y, x0 - 20 + p.x * 2500, y, S.t * 8, col); else g.ctx.fillStyle = col, g.ctx.beginPath(), g.ctx.arc(x0 + (x1 - x0) * xpos / depthMax, y, 2.5, 0, 7), g.ctx.fill(); } else if (p.stop < depthMax) { const xx = x0 + (x1 - x0) * p.stop / depthMax; g.electron(xx, y - 4, 2.5); g.hole(xx, y + 4, 2.5); } });
      const fd = M.depth / depthMax;   // = 0.1 unless the window is capped at 1 mm
      if (fd <= 1) { const xd = x0 + (x1 - x0) * fd; g.line(xd, y0, xd, y0 + H, COL.ef, 1.5, [4, 3]); g.text('1/α', xd + 3, y0 + 12, { size: 10, color: COL.ef }); }
      else g.text('1/α →', x1 - 4, y0 + 12, { size: 10, color: COL.ef, align: 'right' });
      g.text(tr(`穿透深度 1/α = ${M.depth > 1e-4 ? (M.depth * 1e4).toPrecision(3) + ' µm' : (M.depth * 1e7).toPrecision(3) + ' nm'}；横轴满幅 = ${depthMax < 10 * M.depth ? '1 mm（已截断）' : '10/α'}`, `penetration 1/α = ${M.depth > 1e-4 ? (M.depth * 1e4).toPrecision(3) + ' µm' : (M.depth * 1e7).toPrecision(3) + ' nm'}; ${depthMax < 10 * M.depth ? 'full width = 1 mm (capped)' : 'full width = 10/α'}`), r.x + r.w / 2, r.y + r.h - 16, { size: 11.5, align: 'center' });
      const rb = g.panel(6, ih + 12, lw - 8, hh - ih - 18, M.direct ? tr('直接带隙：竖直跃迁，只需光子', 'Direct gap: vertical transition, photon alone') : tr('间接带隙：还需声子提供动量 → 吸收弱', 'Indirect gap: a phonon must supply momentum → weak absorption'));
      const cx = rb.x + rb.w / 2, cy = rb.y + rb.h / 2 + 4, kk = 60;
      g.ctx.save(); g.ctx.beginPath(); g.ctx.rect(rb.x + 2, rb.y + 22, rb.w - 4, rb.h - 40); g.ctx.clip();
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2; g.ctx.beginPath(); for (let i = -40; i <= 40; i++) { const k = i / 40, kc = M.direct ? 0 : 0.7; const y = cy - 30 - 22 * (k - kc) ** 2; i > -40 ? g.ctx.lineTo(cx + k * 1.6 * kk, y) : g.ctx.moveTo(cx + k * 1.6 * kk, y); } g.ctx.stroke();
      g.ctx.strokeStyle = COL.ev; g.ctx.beginPath(); for (let i = -40; i <= 40; i++) { const k = i / 40; const y = cy + 30 + 30 * k * k; i > -40 ? g.ctx.lineTo(cx + k * 1.6 * kk, y) : g.ctx.moveTo(cx + k * 1.6 * kk, y); } g.ctx.stroke();
      if (M.direct) g.arrow(cx, cy + 28, cx, cy - 28, col, 2.5);
      else { g.arrow(cx, cy + 28, cx, cy - 10, col, 2.5); g.arrow(cx, cy - 10, cx + 0.7 * 1.6 * kk - 4, cy - 28, COL.a1, 2); g.text(tr('声子 ħq', 'phonon ħq'), cx + 40, cy - 2, { size: 10, color: COL.a1 }); }
      g.ctx.restore();
      g.text('k', rb.x + rb.w - 20, cy + 4, { color: COL.dim }); g.text(`E_g = ${M.Eg.toFixed(2)} eV, hν = ${M.E.toFixed(2)} eV`, cx, rb.y + rb.h - 12, { size: 11, align: 'center', color: M.E > M.Eg ? COL.a1 : COL.h });
      const Pa = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [300, 1800], y: [1, 2e6], logy: true, title: tr('吸收系数 α(λ)', 'Absorption coefficient α(λ)'), xl: 'λ (nm)', yl: 'α (cm⁻¹)', ny: 6 });
      Object.keys(MATS).forEach((k) => Pa.fn((nm) => alpha(k, nm), MATS[k][1], k === P.m ? 2.8 : 1.2));
      Pa.vline(P.nm, col, [3, 3]); Pa.dot(P.nm, M.a, COL.ef);
      g.legend(Pa.X0 + 140, Pa.Y1 + 10, Object.keys(MATS).map((k) => [MATS[k][1], MATS[k][0]]));
    },
    caption(P, M) {
      return [`光子能量 hν = 1240/λ(nm) eV。hν < E_g 时几乎透明；hν > E_g 时价带电子吸收光子跃迁到导带，产生电子–空穴对。直接带隙（GaAs、InP、GaN）吸收边陡峭、α ~10⁴–10⁵ cm⁻¹；间接带隙（Si、Ge）需要声子参与，带边附近 α 小 100–1000 倍——所以硅太阳能电池要 ~100 µm 厚，而 GaAs 只需几 µm。当前 1/α = ${sci(M.depth * 1e4, 3)} µm。`,
        `Photon energy hν = 1240/λ(nm) eV. Below E_g the crystal is nearly transparent; above it valence electrons absorb photons and jump to the conduction band, creating electron–hole pairs. Direct-gap materials (GaAs, InP, GaN) have a steep edge with α ~10⁴–10⁵ cm⁻¹; indirect Si and Ge need a phonon and absorb 100–1000× more weakly near the edge — why Si solar cells are ~100 µm thick but GaAs needs only a few µm. Now 1/α = ${sci(M.depth * 1e4, 3)} µm.`];
    },
  });

  /* ───── photodiode ───── */
  L.define('photodiode', {
    params: [
      { k: 'nm', zh: '波长 λ', en: 'Wavelength λ', min: 400, max: 1100, step: 5, def: 850, unit: 'nm' },
      { k: 'W', zh: '耗尽区宽度 W', en: 'Depletion width W', min: 1, max: 100, def: 20, unit: 'µm', log: true },
      { k: 'P', zh: '入射光功率', en: 'Optical power', min: 0, max: 1, step: 0.01, def: 0.5, unit: 'mW' },
    ],
    model(P) {
      const a = alpha('si', P.nm), R = 0.3, eta = (1 - R) * (1 - Math.exp(-a * P.W * 1e-4));
      const Resp = eta * P.nm / 1239.84;   // A/W
      const Iph = Resp * P.P * 1e-3, I0 = 1e-11;
      const iv = (V, Pmw) => I0 * Math.expm1(V / 0.02585) - Resp * Pmw * 1e-3;
      const tTr = P.W * 1e-4 / 1e7 * 1e12;   // ps at saturated velocity
      return { a, eta, Resp, Iph, iv, tTr };
    },
    init(S) { S.c = []; },
    step(S, dt, P, M) {
      if (S.R() < dt * 30 * P.P) { const d = -Math.log(1 - S.R() * 0.999) / M.a * 1e4; S.c.push({ x: d, y: S.R(), age: 0 }); }
      S.c.forEach((c) => { c.age += dt; }); S.c = S.c.filter((c) => c.age < 1.2);
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('反偏 p-i-n：光生电子-空穴被内建/外加电场分离', 'Reverse-biased p-i-n: field separates photogenerated e⁻/h⁺'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, y0 = r.y + 60, H = r.h - 172, pw = 26;
      const wpx = x1 - x0 - 2 * pw, sc = wpx / Math.max(P.W, 1);
      g.rect(x0, y0, pw, H, COL.p); g.rect(x0 + pw, y0, wpx, H, COL.i); g.rect(x1 - pw, y0, pw, H, COL.n);
      g.text('p⁺', x0 + pw / 2, y0 - 10, { align: 'center' }); g.text('i', (x0 + x1) / 2, y0 - 10, { align: 'center' }); g.text('n⁺', x1 - pw / 2, y0 - 10, { align: 'center' });
      const col = wl2rgb(P.nm);
      for (let i = 0; i < 5; i++) g.photon(x0 - 26, y0 + 20 + i * (H - 40) / 4, x0 - 2, y0 + 20 + i * (H - 40) / 4, S.t * 8 + i, col);
      g.arrow(x1 - 30, y0 + H + 18, x0 + 30, y0 + H + 18, COL.field, 1.5); g.text(tr('电场 ℰ', 'field ℰ'), (x0 + x1) / 2, y0 + H + 32, { size: 10, align: 'center', color: COL.field });
      S.c.forEach((c) => { const xg = x0 + pw + Math.min(c.x * sc, wpx + pw), y = y0 + 8 + c.y * (H - 16), inside = c.x < P.W; const s = inside ? c.age * wpx * 1.2 : c.age * 20; g.electron(Math.min(x1 - 4, xg + s), y - 3, 2.8); g.hole(Math.max(x0 + 4, xg - s), y + 3, 2.8, inside ? 1 : 0.5); });
      g.text(tr(`量子效率 η = (1−R)(1−e^(−αW)) = ${(M.eta * 100).toFixed(1)}%`, `quantum efficiency η = (1−R)(1−e^(−αW)) = ${(M.eta * 100).toFixed(1)}%`), r.x + r.w / 2, r.y + r.h - 54, { size: 12, align: 'center' });
      g.text(tr(`响应度 ℛ = ηλ/1240 = ${M.Resp.toFixed(3)} A/W；渡越时间 ≈ W/v_sat = ${M.tTr.toFixed(0)} ps`, `responsivity ℛ = ηλ/1240 = ${M.Resp.toFixed(3)} A/W; transit ≈ W/v_sat = ${M.tTr.toFixed(0)} ps`), r.x + r.w / 2, r.y + r.h - 30, { size: 12, align: 'center', color: COL.ef });
      const ih = Math.round((hh - 18) / 2);
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [-5, 0.6], y: [-0.7, 0.3], title: tr('I–V 随光功率平移（第三象限 = 光电探测器）', 'I–V shifts with light (3rd quadrant = photodetector)'), xl: 'V (V)', yl: 'I (mA)', zeroX: true, zeroY: true });
      [0, 0.25, 0.5, 1].forEach((p, k) => Pv.fn((V) => clamp(M.iv(V, p) * 1e3, -1, 1), [COL.dim, COL.a4, COL.a1, COL.a3][k], Math.abs(p - P.P) < 0.13 ? 2.5 : 1.2));
      Pv.fn((V) => clamp(M.iv(V, P.P) * 1e3, -1, 1), COL.ef, 2);
      const Pr = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [400, 1100], y: [0, 0.9], title: tr('Si 响应度谱：长波吸收不完全、短波被表面吸收', 'Si responsivity: long λ not absorbed, short λ lost near surface'), xl: 'λ (nm)', yl: 'ℛ (A/W)' });
      Pr.fn((nm) => nm / 1239.84, COL.dim, 1.2, [4, 3]); Pr.fn((nm) => 0.7 * (1 - Math.exp(-alpha('si', nm) * P.W * 1e-4)) * nm / 1239.84, COL.a4, 2.5); Pr.dot(P.nm, M.Resp, COL.ef);
      g.legend(Pr.X0 + 8, Pr.Y1 + 10, [[COL.dim, tr('理想 η = 1', 'ideal η = 1'), 'dash'], [COL.a4, tr(`W = ${P.W} µm`, `W = ${P.W} µm`)]]);
    },
    caption(P, M) {
      return [`光子在耗尽区产生的电子-空穴对被电场迅速扫向两端，形成与光功率成正比的光电流 I_ph = ℛ·P（当前 ${(M.Iph * 1e3).toFixed(3)} mA）。W 越宽吸收越完全（η↑），但渡越时间变长（带宽↓）——这是速度与效率的折中。反偏使耗尽区更宽、电容更小，故探测器通常工作在第三象限。`,
        `Pairs generated in the depletion region are swept out by the field, giving a photocurrent proportional to power, I_ph = ℛ·P (now ${(M.Iph * 1e3).toFixed(3)} mA). A wider W absorbs more (η↑) but takes longer to transit (bandwidth↓) — the speed/efficiency trade-off. Reverse bias widens the depletion region and lowers capacitance, so detectors operate in the third quadrant.`];
    },
  });

  /* ───── apd ───── */
  L.define('apd', {
    params: [{ k: 'V', zh: '反偏 / 击穿电压', en: 'Reverse bias / breakdown', min: 0.3, max: 0.995, step: 0.001, def: 0.95, unit: '' }],
    choices: [{ k: 'k', zh: '电离系数比 k = β/α', en: 'Ionisation ratio k = β/α', opts: [['0.02', 'Si (k ≈ 0.02)', 'Si (k ≈ 0.02)'], ['0.45', 'InP (k ≈ 0.45)', 'InP (k ≈ 0.45)'], ['1', 'Ge (k ≈ 1)', 'Ge (k ≈ 1)']] }],
    resetOn: ['V', 'k'],
    model(P) {
      const n = 3, Mf = (v) => 1 / (1 - Math.pow(v, n)), k = +P.k;
      const F = (M) => k * M + (1 - k) * (2 - 1 / M);
      const M = Mf(P.V);
      return { M, F: F(M), Mf, Ff: F, k };
    },
    init(S, P, M) {
      // Monte-Carlo-ish avalanche tree for display
      S.parts = []; S.T = 0;
      const pe = 1 - 1 / Math.max(M.M, 1.0001), ph = pe * M.k;
      const spawn = (x, t, type, depth) => { if (S.parts.length > 260 || depth > 40) return; S.parts.push({ x, t, type }); const pr = type ? ph : pe; let xx = x, tt = t; for (let i = 0; i < 8; i++) { xx += (type ? -1 : 1) * 0.11; tt += 0.11; if (xx < 0 || xx > 1) break; if (S.R() < pr / 3) { spawn(xx, tt, 0, depth + 1); spawn(xx, tt, 1, depth + 1); } } };
      spawn(0.02, 0, 0, 0);
    },
    step(S, dt) { S.T += dt * 0.6; if (S.T > 3) { S.T = 0; } },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('一个光生电子 → 碰撞电离雪崩', 'One photo-electron → impact-ionisation avalanche'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, y0 = r.y + 50, H = r.h - 110;
      g.rect(x0, y0, x1 - x0, H, 'rgba(199,146,234,0.12)'); g.text(tr('高场倍增区', 'high-field multiplication region'), (x0 + x1) / 2, y0 + 14, { size: 11, align: 'center', color: COL.field });
      let shown = 0;
      S.parts.forEach((p, i) => { const age = S.T * 1.0 - p.t * 0.6; if (age < 0) return; const prog = Math.min(1, age); const x = p.type ? p.x - prog * p.x : p.x + prog * (1 - p.x); const y = y0 + 24 + ((i * 37) % 97) / 97 * (H - 40); const X = x0 + x * (x1 - x0); p.type ? g.hole(X, y, 2.8) : g.electron(X, y, 2.8); shown++; });
      g.text(tr(`当前 M = ${M.M.toFixed(1)}，过剩噪声因子 F = ${M.F.toFixed(2)}`, `now M = ${M.M.toFixed(1)}, excess noise factor F = ${M.F.toFixed(2)}`), r.x + r.w / 2, r.y + r.h - 40, { size: 12.5, align: 'center', color: COL.ef });
      g.text(tr('k 小：只有电子电离，雪崩单向、噪声低；k ≈ 1：双向反馈，噪声大', 'small k: only electrons ionise, one-way avalanche, low noise; k ≈ 1: two-way feedback, noisy'), r.x + r.w / 2, r.y + r.h - 18, { size: 11, align: 'center', color: COL.dim });
      const ih = Math.round((hh - 18) / 2);
      const Pm = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0.3, 1], y: [1, 1000], logy: true, title: tr('倍增因子 M = 1/[1 − (V/V_BR)ⁿ]', 'Gain M = 1/[1 − (V/V_BR)ⁿ]'), xl: 'V/V_BR', yl: 'M' });
      Pm.fn((v) => Math.min(1000, M.Mf(Math.min(v, 0.99999))), COL.a1, 2.5); Pm.dot(P.V, M.M, COL.ef);
      const Pf = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [1, 200], y: [1, 200], logx: true, logy: true, title: tr('McIntyre 过剩噪声 F = kM + (1−k)(2 − 1/M)', 'McIntyre excess noise F = kM + (1−k)(2 − 1/M)'), xl: 'M', yl: 'F' });
      [[0.02, COL.a4], [0.45, COL.a3], [1, COL.a2]].forEach(([k, cl]) => Pf.fn((m) => k * m + (1 - k) * (2 - 1 / m), cl, Math.abs(k - M.k) < 0.01 ? 2.5 : 1.2));
      Pf.dot(Math.min(M.M, 200), Math.min(M.F, 200), COL.ef);
      g.legend(Pf.X0 + 8, Pf.Y1 + 10, [[COL.a4, 'k = 0.02 (Si)'], [COL.a3, 'k = 0.45 (InP)'], [COL.a2, 'k = 1 (Ge)']]);
    },
    caption(P, M) {
      return [`APD 工作在接近击穿的反偏下：载流子在高场中获得足够能量，碰撞产生新的电子-空穴对，一个光子产生 M 个电子，弱光信号被内部放大（当前 M ≈ ${M.M.toFixed(0)}）。但倍增过程是随机的，噪声被额外放大 F 倍；电子与空穴电离率之比 k 越小，噪声越低——Si 适合可见/近红外，1550 nm 通信用 InGaAs 吸收 + InP（或 InAlAs）倍增的分离结构。V > V_BR 即盖革模式（SPAD），可单光子计数。`,
        `An APD runs just below breakdown: carriers gain enough energy in the high field to create new pairs by impact ionisation, so one photon yields M electrons and weak signals are amplified internally (now M ≈ ${M.M.toFixed(0)}). Multiplication is random, adding excess noise F; the smaller the hole/electron ionisation ratio k, the quieter — Si suits visible/NIR, while 1550 nm telecom uses separate InGaAs absorption and InP (or InAlAs) multiplication. Above V_BR is Geiger mode (SPAD), counting single photons.`];
    },
  });

  /* ───── solar_cell ───── */
  let SQ = null;
  function sqCurve() {   // detailed-balance limit with a 5778 K blackbody sun normalised to 100 mW/cm²
    if (SQ) return SQ;
    const Ts = 5778, Tc = 300, f = 2.16e-5, pref = 2 * Math.PI / (h ** 3 * c0 ** 2);
    const eV = q, Es = [], flux = [];
    for (let i = 0; i <= 2000; i++) { const E = 0.3 + 4.2 * i / 2000; Es.push(E); flux.push(f * pref * (E * eV) ** 2 / Math.expm1(E * eV / (kB * Ts)) * eV); }   // photons /m²/s/eV
    let Pin = 0; for (let i = 0; i < 2000; i++) Pin += flux[i] * Es[i] * eV * (Es[1] - Es[0]);
    const norm = 1000 / Pin;   // scale to 1000 W/m²
    const out = [];
    for (let eg = 0.5; eg <= 3.0001; eg += 0.02) {
      let Nph = 0; for (let i = 0; i < 2000; i++) if (Es[i] >= eg) Nph += flux[i] * (Es[1] - Es[0]) * norm;
      const Jsc = q * Nph;   // A/m²
      const kT = kB * Tc, Eg = eg * eV;
      const J0 = q * pref * kT * (Eg * Eg + 2 * Eg * kT + 2 * kT * kT) * Math.exp(-Eg / kT);
      const m = D().solar.metrics({ Jsc: Jsc * 1e-4, J0: J0 * 1e-4, n: 1, T: 300, Pin: 0.1 });
      out.push([eg, m.eta]);
    }
    SQ = out; return out;
  }
  L.define('solar_cell', {
    params: [
      { k: 'sun', zh: '光照强度', en: 'Irradiance', min: 0.1, max: 2, step: 0.05, def: 1, unit: 'sun' },
      { k: 'Rs', zh: '串联电阻 R_s', en: 'Series R_s', min: 0, max: 5, step: 0.05, def: 0.5, unit: 'Ω·cm²' },
      { k: 'Rsh', zh: '并联电阻 R_sh', en: 'Shunt R_sh', min: 10, max: 1e5, def: 1e4, unit: 'Ω·cm²', log: true },
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 250, max: 360, step: 1, def: 300, unit: 'K' },
    ],
    model(P) {
      const J0 = 1e-13 * Math.pow(P.T / 300, 3) * Math.exp(-1.12 / 8.617e-5 * (1 / P.T - 1 / 300));
      const o = { Jsc: 0.040 * P.sun, J0, n: 1, Rs: P.Rs, Rsh: P.Rsh, T: P.T, Pin: 0.1 * P.sun };
      const m = D().solar.metrics(o);
      return { o, m, iv: (V) => D().solar.iv(Object.assign({ V }, o)) };
    },
    init(S) { S.ph = []; },
    step(S, dt, P) { if (S.R() < dt * 20 * P.sun) S.ph.push({ x: S.R(), t: 0, d: S.R() }); S.ph.forEach((p) => { p.t += dt; }); S.ph = S.ph.filter((p) => p.t < 1.6); },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.42), ih = Math.round((hh - 18) / 2);
      const r = g.panel(6, 6, lw - 8, ih, tr('n⁺/p 硅电池截面：光生载流子扩散到结后被分离', 'n⁺/p Si cell: carriers diffuse to the junction and are separated'));
      const x0 = r.x + 20, x1 = r.x + r.w - 20, y0 = r.y + 44, H = r.h - 70;
      g.rect(x0, y0, x1 - x0, 14, COL.n); g.rect(x0, y0 + 14, x1 - x0, H - 14, COL.p); g.rect(x0, y0 + H, x1 - x0, 6, COL.metal);
      for (let i = 0; i < 5; i++) g.rect(x0 + 20 + i * (x1 - x0 - 40) / 4 - 3, y0 - 6, 6, 6, COL.metal);
      S.ph.forEach((p) => { const X = x0 + p.x * (x1 - x0); if (p.t < 0.3) g.photon(X, y0 - 30 + p.t * 60, X, y0 - 18 + p.t * 60, S.t * 9, COL.photon); else { const yg = y0 + 14 + p.d * (H - 24), u = Math.min(1, (p.t - 0.3) / 1.0); g.electron(X + Math.sin(p.t * 20) * 4, yg + (y0 + 7 - yg) * u, 2.6); g.hole(X - Math.sin(p.t * 17) * 4, yg + (y0 + H - yg) * u * 0.9, 2.6); } });
      const Pv = g.plot({ x: 6, y: ih + 12, w: lw - 8, h: hh - ih - 18 }, { x: [0, 0.8], y: [0, 90], title: tr('J–V 与功率 P = JV', 'J–V and power P = JV'), xl: 'V (V)', yl: 'J (mA/cm²)' });
      Pv.fn((V) => Math.max(0, M.iv(V) * 1e3), COL.a1, 2.5); Pv.fn((V) => Math.max(0, M.iv(V) * V * 1e3 * 2), COL.a3, 1.5, [5, 3]);
      Pv.dot(M.m.Vmp, M.m.Jmp * 1e3, COL.ef); g.ctx.fillStyle = 'rgba(255,209,102,0.12)'; g.ctx.fillRect(Pv.sx(0), Pv.sy(M.m.Jmp * 1e3), Pv.sx(M.m.Vmp) - Pv.sx(0), Pv.sy(0) - Pv.sy(M.m.Jmp * 1e3));
      g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a1, 'J'], [COL.a3, tr('P ×2 (mW/cm²)', 'P ×2 (mW/cm²)'), 'dash']]);
      const rp = g.panel(lw + 2, 6, w - lw - 8, ih, tr('关键指标', 'Figures of merit'));
      const rows = [['J_sc', (M.m.Jsc * 1e3).toFixed(1) + ' mA/cm²'], ['V_oc', (M.m.Voc).toFixed(3) + ' V'], [tr('填充因子 FF', 'fill factor FF'), (M.m.FF * 100).toFixed(1) + ' %'], [tr('效率 η', 'efficiency η'), (M.m.eta * 100).toFixed(1) + ' %'], ['J₀', sci(M.o.J0, 2) + ' A/cm²']];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 20, rp.y + 40 + i * 26, { size: 13, color: COL.dim }); g.text(b, rp.x + rp.w - 20, rp.y + 40 + i * 26, { size: 14, align: 'right', bold: i === 3, color: i === 3 ? COL.a1 : COL.text }); });
      g.text('V_oc = (nkT/q)·ln(1 + J_sc/J₀)', rp.x + rp.w / 2, rp.y + rp.h - 18, { size: 12, align: 'center', color: COL.ef });
      const Ps = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [0.5, 3], y: [0, 0.36], title: tr('Shockley–Queisser 细致平衡极限（黑体太阳近似）', 'Shockley–Queisser detailed-balance limit (blackbody sun)'), xl: 'E_g (eV)', yl: 'η_max' });
      const sq = sqCurve(); Ps.curve(sq.map((p) => p[0]), sq.map((p) => p[1]), COL.a2, 2.5);
      [['Si', 1.12], ['GaAs', 1.42], ['CdTe', 1.45], [tr('钙钛矿', 'perovskite'), 1.6], ['a-Si', 1.75]].forEach(([n, e], i) => { Ps.vline(e, COL.dim, [2, 3]); Ps.label(e, 0.33 - (i % 2) * 0.03, n, COL.dim, { size: 10, align: 'center' }); });
      Ps.dot(1.12, M.m.eta, COL.ef);
    },
    caption(P, M) {
      return [`太阳能电池就是工作在第四象限的大面积 pn 结：光电流 J_sc 与二极管正向电流相抵，开路时 V_oc = (kT/q)ln(J_sc/J₀)。当前效率 ${(M.m.eta * 100).toFixed(1)}%、FF = ${(M.m.FF * 100).toFixed(1)}%。温度升高使 J₀ 指数增大、V_oc 下降（约 −2 mV/K）；R_s 大或 R_sh 小都会压扁曲线、降低 FF。单结电池效率上限由细致平衡决定（~33%，E_g ≈ 1.3 eV）：低于 E_g 的光子不被吸收，高于 E_g 的多余能量热化损失。`,
        `A solar cell is a large pn junction operating in the fourth quadrant: photocurrent J_sc opposes the diode current, and at open circuit V_oc = (kT/q)ln(J_sc/J₀). Now η = ${(M.m.eta * 100).toFixed(1)}%, FF = ${(M.m.FF * 100).toFixed(1)}%. Heat raises J₀ exponentially and lowers V_oc (~−2 mV/K); large R_s or small R_sh flatten the curve and cut FF. The single-junction limit comes from detailed balance (~33% near E_g ≈ 1.3 eV): photons below E_g are not absorbed and the excess above E_g is lost to thermalisation.`];
    },
  });

  /* ───── led ───── */
  const LEDM = { ingan: { n: 'InGaN (450 nm)', nm: 450, A: 1e7, B: 2e-11, C: 1e-30, nr: 2.5 }, algainp: { n: 'AlGaInP (620 nm)', nm: 620, A: 5e7, B: 1e-10, C: 1e-30, nr: 3.3 }, gaas: { n: 'GaAs (870 nm)', nm: 870, A: 1e7, B: 7.2e-10, C: 7e-30, nr: 3.6 } };
  L.define('led', {
    params: [{ k: 'J', zh: '电流密度 J', en: 'Current density J', min: 0.1, max: 1000, def: 35, unit: 'A/cm²', log: true }],
    choices: [{ k: 'm', zh: '有源区材料', en: 'Active material', opts: Object.keys(LEDM).map((k) => [k, LEDM[k].n, LEDM[k].n]) }],
    model(P) {
      const m = LEDM[P.m], d = 3e-7 * 3;   // active thickness (3 × 3 nm wells)
      const Jn = (n) => q * d * (m.A * n + m.B * n * n + m.C * n ** 3);
      let lo = 1e14, hi = 1e21; for (let i = 0; i < 80; i++) { const mid = Math.sqrt(lo * hi); Jn(mid) < P.J ? lo = mid : hi = mid; }
      const n = lo, iqe = m.B * n * n / (m.A * n + m.B * n * n + m.C * n ** 3);
      const iqeJ = (J) => { let a = 1e14, b = 1e21; for (let i = 0; i < 60; i++) { const mm = Math.sqrt(a * b); Jn(mm) < J ? a = mm : b = mm; } return m.B * a * a / (m.A * a + m.B * a * a + m.C * a ** 3); };
      const thc = Math.asin(1 / m.nr), esc = (1 - Math.cos(thc)) / 2;   // single-face escape cone fraction
      return { m, n, iqe, iqeJ, thc, esc };
    },
    init(S) { S.p = []; },
    step(S, dt, P, M) { if (S.R() < dt * 25) { const th = (S.R() - 0.5) * Math.PI; S.p.push({ th, t: 0, out: Math.abs(th) < M.thc }); } S.p.forEach((p) => { p.t += dt; }); S.p = S.p.filter((p) => p.t < 1.2); },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.45), col = wl2rgb(M.m.nm);
      const ih = Math.round((hh - 18) / 2);
      const r = g.panel(6, 6, lw - 8, ih, tr('有源区复合发光：只有逃逸锥内的光能出射', 'Light from the active region: only the escape cone gets out'));
      const cx = r.x + r.w / 2, ys = r.y + 70, yA = r.y + r.h - 40;
      g.rect(r.x + 20, ys, r.w - 40, yA - ys + 10, 'rgba(120,140,170,0.25)'); g.rect(r.x + 20, yA, r.w - 40, 6, col);
      g.line(r.x + 20, ys, r.x + r.w - 20, ys, COL.text, 1.5); g.text(tr(`n = ${M.m.nr}`, `n = ${M.m.nr}`), r.x + 28, ys + 16, { size: 11, color: COL.dim }); g.text(tr('空气 n = 1', 'air n = 1'), r.x + 28, ys - 10, { size: 11, color: COL.dim });
      const Hh = yA - ys;
      g.ctx.fillStyle = 'rgba(255,224,102,0.12)'; g.ctx.beginPath(); g.ctx.moveTo(cx, yA); g.ctx.lineTo(cx - Hh * Math.tan(M.thc), ys); g.ctx.lineTo(cx + Hh * Math.tan(M.thc), ys); g.ctx.fill();
      S.p.forEach((p) => { const L1 = Hh / Math.cos(p.th); const s = p.t * Hh * 1.6; let x, y; if (s < L1) { x = cx + s * Math.sin(p.th); y = yA - s * Math.cos(p.th); } else if (p.out) { const s2 = s - L1, th2 = Math.asin(clamp(M.m.nr * Math.sin(p.th), -1, 1)); x = cx + Hh * Math.tan(p.th) + s2 * Math.sin(th2); y = ys - s2 * Math.cos(th2); } else { const s2 = s - L1; x = cx + Hh * Math.tan(p.th) + s2 * Math.sin(p.th); y = ys + s2 * Math.cos(p.th); } if (x > r.x + 4 && x < r.x + r.w - 4 && y > r.y + 20) { g.ctx.fillStyle = p.out ? col : 'rgba(255,255,255,0.35)'; g.ctx.beginPath(); g.ctx.arc(x, y, 2.6, 0, 7); g.ctx.fill(); } });
      g.text(tr(`临界角 θ_c = ${(M.thc * 180 / Math.PI).toFixed(1)}°，单面逃逸 ≈ ${(M.esc * 100).toFixed(1)}%`, `critical angle θ_c = ${(M.thc * 180 / Math.PI).toFixed(1)}°, one-face escape ≈ ${(M.esc * 100).toFixed(1)}%`), cx, r.y + r.h - 14, { size: 11.5, align: 'center', color: COL.ef });
      const rb = g.panel(6, ih + 12, lw - 8, hh - ih - 18, tr('ABC 模型：三种复合竞争', 'ABC model: three competing recombination paths'));
      const tot = M.m.A * M.n + M.m.B * M.n ** 2 + M.m.C * M.n ** 3;
      [[tr('SRH（缺陷）An', 'SRH (defects) An'), M.m.A * M.n / tot, COL.dim], [tr('辐射 Bn² → 光子', 'radiative Bn² → photons'), M.m.B * M.n ** 2 / tot, col], [tr('俄歇 Cn³（发热）', 'Auger Cn³ (heat)'), M.m.C * M.n ** 3 / tot, COL.h]].forEach(([n, f, c], i) => { const y = rb.y + 40 + i * 34; g.text(n, rb.x + 14, y, { size: 11.5 }); g.rect(rb.x + 14, y + 8, (rb.w - 90) * f, 14, c); g.text((f * 100).toFixed(1) + '%', rb.x + rb.w - 14, y + 15, { size: 11.5, align: 'right' }); });
      g.text(tr(`载流子浓度 n = ${sci(M.n, 2)} cm⁻³`, `carrier density n = ${sci(M.n, 2)} cm⁻³`), rb.x + rb.w / 2, rb.y + rb.h - 14, { size: 11, align: 'center', color: COL.dim });
      const Pq = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [0.1, 1000], y: [0, 1], logx: true, title: tr('内量子效率 IQE = Bn²/(An + Bn² + Cn³)：大电流“效率衰减”', 'IQE = Bn²/(An + Bn² + Cn³): efficiency droop at high current'), xl: 'J (A/cm²)', yl: 'IQE' });
      Object.keys(LEDM).forEach((k) => { const mm = L.LABS.led.model({ J: 1, m: k }); Pq.fn(mm.iqeJ, wl2rgb(LEDM[k].nm), k === P.m ? 2.8 : 1.2); });
      Pq.dot(P.J, M.iqe, COL.ef);
    },
    caption(P, M) {
      return [`正偏注入的电子与空穴在量子阱中辐射复合，发光波长 λ ≈ 1240/E_g。但并非每次复合都发光：低电流时缺陷（SRH，∝ n）占优，大电流时俄歇（∝ n³）把能量变成热，IQE 先升后降——即 InGaN 蓝光 LED 的“效率衰减”（当前 IQE = ${(M.iqe * 100).toFixed(1)}%）。此外，半导体折射率高，全反射把大部分光困在芯片内，需要表面粗化、倒装、图形化衬底等提高光提取。`,
        `Injected electrons and holes recombine radiatively in quantum wells, emitting at λ ≈ 1240/E_g. Not every recombination emits: at low current defect (SRH, ∝ n) recombination dominates, at high current Auger (∝ n³) turns energy into heat, so IQE rises then falls — the "droop" of InGaN blue LEDs (now IQE = ${(M.iqe * 100).toFixed(1)}%). And because the semiconductor's index is high, total internal reflection traps most light; surface roughening, flip-chip and patterned substrates improve extraction.`];
    },
  });

  /* ───── laser_diode ───── */
  const LD = { V: 1e-10, G: 2.1e-6, Ntr: 1e18, tn: 2e-9, tp: 2e-12, Gam: 0.3, beta: 1e-4, eps: 2e-17 };
  LD.Nth = LD.Ntr + 1 / (LD.Gam * LD.G * LD.tp); LD.Ith = q * LD.V * LD.Nth / LD.tn;
  function ldSim(I, T) {   // explicit integration of the single-mode rate equations after a current step at t = 0.1 ns
    const dt = 0.2e-12, nSteps = Math.round(T / dt), every = Math.max(1, Math.round(nSteps / 400));
    let N = 1e17, Sx = 1e10; const ts = [], Ns = [], Ss = [];
    for (let i = 0; i < nSteps; i++) {
      const t = i * dt, Ii = t < 0.1e-9 ? 0 : I;
      const gain = LD.G * (N - LD.Ntr) / (1 + LD.eps * Sx);
      const dN = Ii / (q * LD.V) - N / LD.tn - gain * Sx;
      const dS = LD.Gam * gain * Sx - Sx / LD.tp + LD.Gam * LD.beta * N / LD.tn;
      N += dN * dt; Sx = Math.max(1, Sx + dS * dt);
      if (i % every === 0) { ts.push(t * 1e9); Ns.push(N / 1e18); Ss.push(Sx / 1e15); }
    }
    return { ts, Ns, Ss };
  }
  L.define('laser_diode', {
    params: [{ k: 'r', zh: '驱动电流 I / I_th', en: 'Drive current I / I_th', min: 0.2, max: 4, step: 0.05, def: 2 }],
    resetOn: ['r'],
    model(P) {
      const I = P.r * LD.Ith, hv = nmToEv(850);
      const Pout = (Ir) => 1e3 * hv * (0.35 * Math.max(0, Ir - 1) + 0.002 * Math.min(Ir, 1)) * LD.Ith;   // mW: η_d ≈ 0.35 above threshold, weak spontaneous below
      return { I, Pout, Ith: LD.Ith, Nth: LD.Nth };
    },
    init(S, P) { S.sim = ldSim(P.r * LD.Ith, 3e-9); S.k = 0; },
    step(S, dt) { S.k = (S.k + dt * 0.35) % 1.25; },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5), ih = Math.round((hh - 18) / 2);
      const sim = S.sim, idx = clamp(Math.round(Math.min(S.k, 1) * (sim.ts.length - 1)), 0, sim.ts.length - 1), Snow = sim.Ss[idx], Smax = Math.max(...sim.Ss, 1e-6);
      const r = g.panel(6, 6, lw - 8, ih, tr('法布里–珀罗腔：受激辐射 + 两端镜面反馈', 'Fabry–Pérot cavity: stimulated emission + mirror feedback'));
      const x0 = r.x + 40, x1 = r.x + r.w - 40, yc = r.y + r.h / 2 + 4;
      g.rect(x0, yc - 30, x1 - x0, 60, 'rgba(120,140,170,0.2)'); g.rect(x0, yc - 6, x1 - x0, 12, 'rgba(255,107,107,0.35)');
      g.rect(x0 - 6, yc - 34, 6, 68, COL.metal); g.rect(x1, yc - 34, 6, 68, 'rgba(154,164,177,0.6)');
      const amp = clamp(Snow / Math.max(Smax, 1e-9), 0, 1), lasing = P.r > 1;
      const col = wl2rgb(850);
      if (lasing) { g.ctx.strokeStyle = `rgba(255,120,120,${0.25 + 0.75 * amp})`; g.ctx.lineWidth = 1 + 3 * amp; g.ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200, y = yc + 20 * amp * Math.sin(i / 200 * Math.PI * 12) * Math.cos(S.t * 10); i ? g.ctx.lineTo(x, y) : g.ctx.moveTo(x, y); } g.ctx.stroke(); g.arrow(x1 + 8, yc, x1 + 36, yc, col, 1 + 4 * amp); }
      else for (let i = 0; i < 10; i++) { const a = (i * 2.4 + S.t) % (2 * Math.PI); g.ctx.fillStyle = 'rgba(255,120,120,0.5)'; g.ctx.beginPath(); g.ctx.arc(x0 + ((i * 53) % 100) / 100 * (x1 - x0) + Math.cos(a) * 10, yc + Math.sin(a) * 10, 2, 0, 7); g.ctx.fill(); }
      g.text(lasing ? tr('激射：相干光沿腔轴输出', 'lasing: coherent light along the cavity axis') : tr('阈值以下：只有向各方向的自发辐射', 'below threshold: only spontaneous emission in all directions'), (x0 + x1) / 2, r.y + r.h - 14, { size: 11.5, align: 'center', color: lasing ? COL.a1 : COL.dim });
      g.text(tr(`I_th = ${(M.Ith * 1e3).toFixed(1)} mA，N_th = ${sci(M.Nth, 2)} cm⁻³`, `I_th = ${(M.Ith * 1e3).toFixed(1)} mA, N_th = ${sci(M.Nth, 2)} cm⁻³`), (x0 + x1) / 2, r.y + 30, { size: 11, align: 'center', color: COL.dim });
      const Pl = g.plot({ x: 6, y: ih + 12, w: lw - 8, h: hh - ih - 18 }, { x: [0, 4], y: [0, M.Pout(4) * 1.05], title: tr('L–I 曲线：阈值处“拐弯”', 'L–I curve: the kink at threshold'), xl: 'I / I_th', yl: 'P (mW)' });
      Pl.fn(M.Pout, COL.a3, 2.5); Pl.vline(1, COL.dim, [3, 3], 'I_th'); Pl.dot(P.r, M.Pout(P.r), COL.ef);
      const tNow = sim.ts[idx];
      const Pn = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, 3], y: [0, Math.max(...sim.Ns, LD.Nth / 1e18) * 1.12], title: tr('载流子密度 N(t)：钳位在 N_th', 'Carrier density N(t): clamped at N_th'), xl: 't (ns)', yl: 'N (10¹⁸ cm⁻³)' });
      Pn.curve(sim.ts, sim.Ns, COL.e, 2.2); Pn.hline(LD.Nth / 1e18, COL.dim, [3, 3], 'N_th'); Pn.vline(tNow, COL.ef, [2, 2]);
      const Ps = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [0, 3], y: [0, Smax * 1.1], title: tr('光子密度 S(t)：开启延迟 + 弛豫振荡', 'Photon density S(t): turn-on delay + relaxation oscillations'), xl: 't (ns)', yl: 'S (10¹⁵ cm⁻³)' });
      Ps.curve(sim.ts, sim.Ss, COL.a3, 2.2); Ps.vline(tNow, COL.ef, [2, 2]);
    },
    caption(P) {
      return [`速率方程：dN/dt = I/qV − N/τ_n − v_g g(N)S，dS/dt = Γv_g g(N)S − S/τ_p + βN/τ_n。电流阶跃后，N 先上升（开启延迟），超过阈值后 S 迅速增长又把 N 拉回，二者交换能量形成 GHz 级弛豫振荡，最后 N 被钳位在 N_th，多余注入全部变成光——L–I 曲线在阈值处出现拐点。${P.r > 1 ? '' : '当前低于阈值：没有激射。'}`,
        `Rate equations: dN/dt = I/qV − N/τ_n − v_g g(N)S, dS/dt = Γv_g g(N)S − S/τ_p + βN/τ_n. After a current step N rises first (turn-on delay); once past threshold S grows and pulls N back, and the two exchange energy as GHz relaxation oscillations until N clamps at N_th and every extra injected carrier becomes light — the kink in the L–I curve. ${P.r > 1 ? '' : 'Below threshold now: no lasing.'}`];
    },
  });

  /* ───── image_sensor ───── */
  L.define('image_sensor', {
    params: [
      { k: 'lux', zh: '每帧入射光子数', en: 'Photons per pixel per frame', min: 1, max: 1e5, def: 1000, log: true },
      { k: 'rn', zh: '读出噪声', en: 'Read noise', min: 0.5, max: 20, step: 0.1, def: 2, unit: 'e⁻' },
      { k: 'qe', zh: '量子效率', en: 'Quantum efficiency', min: 0.2, max: 0.95, step: 0.01, def: 0.7 },
    ],
    model(P) {
      const FW = 6000, sig = Math.min(FW, P.lux * P.qe);
      const snr = (ph) => { const s = Math.min(FW, ph * P.qe); return s / Math.sqrt(s + P.rn * P.rn + 0.5 ** 2); };
      return { FW, sig, snr, SNR: snr(P.lux), CG: 80 };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.52);
      const phase = (S.t * 0.25) % 1, st = phase < 0.1 ? 0 : phase < 0.7 ? 1 : phase < 0.8 ? 2 : 3;
      const names = [[tr('① 复位', '① reset'), COL.a2], [tr('② 曝光积分', '② integrate'), COL.photon], [tr('③ 转移（TG 打开）', '③ transfer (TG on)'), COL.a1], [tr('④ 读出（源跟随）', '④ read out (source follower)'), COL.a4]];
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('4T 钉扎光电二极管像素', '4T pinned-photodiode pixel'));
      names.forEach(([n, c], i) => g.text(n, r.x + 16 + i * (r.w - 32) / 4, r.y + 34, { size: 11, color: i === st ? c : COL.dim, bold: i === st }));
      const yb = r.y + 140, x0 = r.x + 30;
      // potential wells: PD | TG barrier | FD
      const pdW = 140, tgW = 40, fdW = 60, depth = 90;
      const fill = st === 0 ? 0 : st === 1 ? (phase - 0.1) / 0.6 : st >= 2 ? 1 : 0;
      const pdCharge = st === 1 ? fill : st === 2 ? 1 - (phase - 0.7) / 0.1 : st === 3 ? 0 : 0;
      const fdCharge = st === 2 ? (phase - 0.7) / 0.1 : st === 3 ? 1 : 0;
      const sat = Math.min(1, M.sig / M.FW);
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2.5; g.ctx.beginPath();
      const tgLevel = st === 2 ? yb + depth * 0.95 : yb + 10;
      g.ctx.moveTo(x0, yb); g.ctx.lineTo(x0 + 10, yb); g.ctx.lineTo(x0 + 10, yb + depth * 0.7); g.ctx.lineTo(x0 + pdW, yb + depth * 0.7); g.ctx.lineTo(x0 + pdW, tgLevel); g.ctx.lineTo(x0 + pdW + tgW, tgLevel); g.ctx.lineTo(x0 + pdW + tgW, yb + depth); g.ctx.lineTo(x0 + pdW + tgW + fdW, yb + depth); g.ctx.lineTo(x0 + pdW + tgW + fdW, yb); g.ctx.stroke();
      const qh = depth * 0.6 * sat * pdCharge; if (qh > 0) g.rect(x0 + 11, yb + depth * 0.7 - qh, pdW - 12, qh, 'rgba(78,168,255,0.55)');
      const fh = depth * 0.8 * sat * fdCharge * 0.6; if (fh > 0) g.rect(x0 + pdW + tgW + 1, yb + depth - fh, fdW - 2, fh, 'rgba(78,168,255,0.55)');
      if (st === 1) for (let i = 0; i < 4; i++) g.photon(x0 + 30 + i * 28, yb - 50, x0 + 30 + i * 28, yb - 16, S.t * 8 + i);
      g.text('PD', x0 + pdW / 2, yb + depth + 18, { align: 'center', size: 11 }); g.text('TG', x0 + pdW + tgW / 2, yb + depth + 18, { align: 'center', size: 11 }); g.text('FD', x0 + pdW + tgW + fdW / 2, yb + depth + 18, { align: 'center', size: 11 });
      g.text(tr('电子势能 ↓（电子落入势阱）', 'electron potential ↓ (electrons sit in wells)'), x0 + 300, yb + 10, { size: 10, color: COL.dim });
      g.text(tr(`信号电子 ${M.sig.toFixed(0)} e⁻ / 满阱 ${M.FW} e⁻`, `signal ${M.sig.toFixed(0)} e⁻ / full well ${M.FW} e⁻`), r.x + r.w / 2, r.y + r.h - 70, { size: 12, align: 'center', color: sat >= 1 ? COL.h : COL.text });
      g.text(tr(`FD 上电压变化 ΔV = q·N/C_FD ≈ ${(M.sig * M.CG / 1000).toFixed(1)} mV（${M.CG} µV/e⁻）`, `FD voltage step ΔV = qN/C_FD ≈ ${(M.sig * M.CG / 1000).toFixed(1)} mV (${M.CG} µV/e⁻)`), r.x + r.w / 2, r.y + r.h - 46, { size: 11.5, align: 'center' });
      g.text(tr('先读复位电平、再读信号电平，相减 = 相关双采样（CDS），消除 kTC 噪声', 'read reset level then signal level and subtract: correlated double sampling (CDS) kills kTC noise'), r.x + r.w / 2, r.y + r.h - 22, { size: 10.5, align: 'center', color: COL.dim });
      const Pn = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [1, 1e5], y: [0.1, 200], logx: true, logy: true, title: tr(`信噪比 SNR = S/√(S + σ_r²)（当前 ${M.SNR.toFixed(1)}）`, `SNR = S/√(S + σ_r²) (now ${M.SNR.toFixed(1)})`), xl: tr('光子数 / 像素', 'photons / pixel'), yl: 'SNR' });
      Pn.fn(M.snr, COL.a1, 2.5); Pn.fn((ph) => Math.sqrt(ph * P.qe), COL.dim, 1.2, [4, 3]); Pn.fn((ph) => ph * P.qe / P.rn, COL.a3, 1.2, [2, 3]);
      Pn.vline(M.FW / P.qe, COL.h, [3, 3]); Pn.label(M.FW / P.qe, 0.18, tr('满阱 →', 'full well →'), COL.h, { size: 10, align: 'right' }); Pn.dot(P.lux, M.SNR, COL.ef);
      g.legend(Pn.X0 + 8, Pn.Y1 + 10, [[COL.a1, tr('总 SNR', 'total SNR')], [COL.dim, tr('散粒噪声极限 √S', 'shot-noise limit √S'), 'dash'], [COL.a3, tr('读噪声主导 S/σ_r', 'read-noise limit S/σ_r'), 'dash']]);
    },
    caption(P, M) {
      return [`CMOS 图像传感器每个像素是一个钉扎光电二极管（p⁺ 表面层把界面陷阱屏蔽，暗电流极低）。曝光时光生电子存储在 PD 势阱中，传输栅 TG 打开后被完全转移到浮动扩散 FD，FD 电容很小，几十 µV/e⁻ 的转换增益把电荷变成电压。暗处 SNR 受读出噪声限制，亮处受光子散粒噪声 √N 限制；满阱容量决定动态范围（当前 SNR ${M.SNR.toFixed(1)}）。背照式（BSI）把金属布线移到背面，提高量子效率。`,
        `Each CMOS image-sensor pixel is a pinned photodiode (a p⁺ surface layer screens interface traps, so dark current is tiny). During exposure photo-electrons collect in the PD well; when the transfer gate TG opens they move completely to the floating diffusion FD, whose small capacitance converts charge to voltage at tens of µV/e⁻. In the dark, SNR is limited by read noise; in bright light by photon shot noise √N; full-well capacity sets dynamic range (SNR now ${M.SNR.toFixed(1)}). Back-side illumination (BSI) moves wiring behind the photodiode to raise QE.`];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
