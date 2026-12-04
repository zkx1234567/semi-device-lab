/* 芯理 DeviceLab — labs: MOS structures and MOSFETs (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, eng, clamp, tr } = U;
  const D = () => root.DevPhys;
  const kT = 0.025852, q = 1.602e-19, eps0 = 8.854e-14;

  const TOX = (def) => ({ k: 'tox', zh: '栅氧厚度 t_ox', en: 'Oxide thickness t_ox', min: 1, max: 50, step: 0.5, def: def || 10, unit: 'nm' });
  const NAp = (def) => ({ k: 'Na', zh: '衬底掺杂 N_A', en: 'Body doping N_A', min: 1e15, max: 1e18, def: def || 1e17, unit: 'cm⁻³', log: true });
  const mos = (P, extra) => Object.assign({ mat: 'si', Na: P.Na, tox: P.tox * 1e-7, epsOx: 3.9, Vfb: P.Vfb != null ? P.Vfb : -0.95 }, extra || {});

  /* planar MOSFET cross-section. o: {Vgs, Vt, Vds, L(0..1 fraction of drawing), dep (0..1), pinch (0..1 position), elec (S.e)} */
  function drawFET(g, r, o) {
    const sx = r.x, sw = r.w, top = r.y + 56, ch = r.y + r.h;
    const sdW = sw * 0.2, gx0 = sx + sdW, gx1 = sx + sw - sdW;
    g.rect(sx, top, sw, ch - top, COL.p);
    g.text('p-Si', sx + sw / 2, ch - 12, { color: '#ffb3b3', align: 'center', size: 11 });
    // depletion under gate
    const dep = clamp(o.dep || 0, 0, 1) * (ch - top - 40);
    if (dep > 0) { g.rect(gx0 - 8, top, gx1 - gx0 + 16, dep, 'rgba(255,255,255,0.08)'); for (let i = 0; i < 9; i++) for (let j = 0; j < Math.max(1, Math.round(dep / 22)); j++) g.ion(gx0 + 10 + i * (gx1 - gx0 - 20) / 8, top + 14 + j * 22, -1, 3); }
    // source / drain
    const sdH = 46;
    g.ctx.fillStyle = '#2b5a8f'; g.ctx.beginPath(); g.ctx.ellipse(sx + sdW / 2 + 4, top, sdW / 2 + 12, sdH, 0, 0, Math.PI); g.ctx.fill();
    g.ctx.beginPath(); g.ctx.ellipse(gx1 + sdW / 2 - 4, top, sdW / 2 + 12, sdH, 0, 0, Math.PI); g.ctx.fill();
    g.text(tr('源 n⁺', 'source n⁺'), sx + sdW / 2, top + 18, { align: 'center', size: 11, color: '#cfe3ff' });
    g.text(tr('漏 n⁺', 'drain n⁺'), gx1 + sdW / 2, top + 18, { align: 'center', size: 11, color: '#cfe3ff' });
    // oxide + gate
    g.rect(gx0, top - 10, gx1 - gx0, 10, COL.ox); g.rect(gx0, top - 44, gx1 - gx0, 34, '#5b6573');
    g.text(tr('栅', 'gate') + (o.Vgs != null ? `  V_GS = ${o.Vgs.toFixed(2)} V` : ''), (gx0 + gx1) / 2, top - 27, { align: 'center', size: 12, bold: true });
    // inversion channel: thickness ∝ local inversion charge
    if (o.qch) {
      g.ctx.fillStyle = 'rgba(78,168,255,0.65)'; g.ctx.beginPath(); g.ctx.moveTo(gx0, top);
      for (let i = 0; i <= 60; i++) { const u = i / 60; g.ctx.lineTo(gx0 + u * (gx1 - gx0), top + 1 + 10 * o.qch(u)); }
      g.ctx.lineTo(gx1, top); g.ctx.closePath(); g.ctx.fill();
    }
    if (o.elec) o.elec.forEach((e) => { const u = e.u, x = u < 0 ? sx + sdW / 2 + u * 0 : gx0 + u * (gx1 - gx0); const qq = o.qch ? o.qch(clamp(u, 0, 1)) : 0.5; g.electron(clamp(x, gx0, gx1 + 30), top + 2 + qq * 10 * e.y + (u > (o.pinch || 2) ? 6 + 10 * (u - o.pinch) : 0), 3); });
    return { gx0, gx1, top };
  }

  /* ───── mos_cap ───── */
  L.define('mos_cap', {
    params: [
      { k: 'Vg', zh: '栅压 V_G', en: 'Gate voltage V_G', min: -3, max: 3, step: 0.01, def: 1.2, unit: 'V' },
      NAp(), TOX(),
    ],
    model(P) {
      const o = mos(P, { Vg: P.Vg, npts: 200 });
      const s = D().mos.surface(o), pr = D().mos.profile(o), vt = D().mos.vt(o);
      return { s, pr, vt, Vfb: -0.95 };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42), s = M.s;
      const r = g.panel(6, 6, lw - 8, h - 12, tr('MOS 电容剖面', 'MOS capacitor cross-section'));
      const gx = r.x + 30, gw = r.w - 60, gy = r.y + 40;
      g.rect(gx, gy, gw, 34, '#5b6573'); g.text(`V_G = ${P.Vg.toFixed(2)} V`, gx + gw / 2, gy + 10, { align: 'center', bold: true, size: 11 });
      g.rect(gx, gy + 34, gw, 12, COL.ox); g.text('SiO₂', gx + gw + 6, gy + 40, { size: 10, color: COL.ox });
      const sy = gy + 46, sh = r.h - (sy - r.y) - 20;
      g.rect(gx, sy, gw, sh, COL.p);
      const reg = s.regime;
      const nOx = clamp(Math.round(Math.abs(s.Qs) / 1e-7 * 3), 0, 18);
      // gate charge (opposite to semiconductor)
      for (let i = 0; i < nOx; i++) g.text(s.Qs < 0 ? '+' : '−', gx + 10 + i * (gw - 20) / Math.max(1, nOx - 1), gy + 26, { size: 13, bold: true, color: s.Qs < 0 ? COL.donor : COL.acceptor, align: 'center' });
      if (reg === 'accumulation') { for (let i = 0; i < nOx; i++) g.hole(gx + 10 + i * (gw - 20) / Math.max(1, nOx - 1), sy + 7 + 3 * Math.sin(S.t * 3 + i), 4); }
      const Wd = reg === 'depletion' || reg === 'inversion' ? Math.sqrt(2 * 11.7 * eps0 * Math.max(0, s.psis) / (q * P.Na)) : 0;
      const dpx = clamp(Wd / 3e-5, 0, 1) * (sh - 30);
      if (dpx > 2) { g.rect(gx, sy, gw, dpx, 'rgba(255,255,255,0.08)'); for (let i = 0; i < 10; i++) for (let j = 0; j < Math.max(1, Math.round(dpx / 20)); j++) g.ion(gx + 12 + i * (gw - 24) / 9, sy + 12 + j * 20, -1, 3.5); }
      if (reg === 'inversion') { const ni = clamp(Math.round(Math.abs(s.Qinv) / 1e-7 * 3), 1, 20); for (let i = 0; i < ni; i++) g.electron(gx + 8 + i * (gw - 16) / Math.max(1, ni - 1), sy + 4 + 2 * Math.sin(S.t * 4 + i), 3.5); }
      for (let i = 0; i < 14; i++) { const yy = sy + dpx + 10 + ((i * 37) % Math.max(10, sh - dpx - 30)); g.hole(gx + 10 + ((i * 53) % (gw - 20)), yy, 3.5); }
      const nm = { accumulation: tr('积累：空穴被吸到表面', 'Accumulation: holes pulled to the surface'), flatband: tr('平带', 'Flat band'), depletion: tr('耗尽：空穴被推开，留下电离受主', 'Depletion: holes pushed away, ionised acceptors left'), inversion: tr('强反型：表面电子浓度超过体内空穴 → 导电沟道', 'Strong inversion: surface electrons exceed bulk holes → channel') }[reg];
      g.text(nm, r.x + r.w / 2, r.y + r.h - 8, { size: 11.5, color: COL.ef, align: 'center' });
      // band bending
      const bh = Math.round((h - 18) * 0.58), pr = M.pr;
      const xs = pr.x.map((x) => x * 1e7);
      const xmax = Math.max(30, Math.min(300, xs[xs.length - 1]));
      const EF = pr.EF;
      const Pb = U.bandDiagram(g, { x: lw + 2, y: 6, w: w - lw - 8, h: bh }, xs, { Ec: pr.Ec, Ev: pr.Ev, Ei: pr.Ei, EF: xs.map(() => EF) }, { title: tr('半导体中的能带弯曲（x 从氧化层界面起）', 'Band bending in the semiconductor (x from the oxide interface)'), xl: 'x (nm)', x: [0, xmax] });
      Pb.label(xmax * 0.5, pr.Ec[0] + 0.05, `ψ_s = ${s.psis.toFixed(3)} V   2φ_F = ${(2 * s.phiF).toFixed(3)} V`, COL.a1, { align: 'center', base: 'bottom' });
      // charge bars
      const Pq = g.plot({ x: lw + 2, y: bh + 12, w: w - lw - 8, h: h - bh - 18 }, { x: [-3, 3], y: [-2.2e-6, 2.2e-6], title: tr('半导体面电荷 Q_s(V_G)：耗尽电荷 + 反型电荷', 'Semiconductor sheet charge Q_s(V_G): depletion + inversion'), xl: 'V_G (V)', yl: 'Q (C/cm²)', zeroY: true, zeroX: true, tickFmt: (v) => (v === 0 ? '0' : sci(v, 1)) });
      Pq.fn((v) => D().mos.surface(mos(P, { Vg: v })).Qs, COL.a4, 2.5, null, 120);
      Pq.fn((v) => D().mos.surface(mos(P, { Vg: v })).Qinv, COL.e, 1.5, [4, 3], 120);
      Pq.vline(M.Vfb, COL.dim, [2, 3], 'V_FB'); Pq.vline(M.vt, COL.a1, [2, 3], 'V_T'); Pq.dot(P.Vg, s.Qs, COL.ef);
    },
    caption(P, M) {
      return [`n⁺ 多晶硅栅 V_FB ≈ ${M.Vfb} V，阈值 V_T ≈ ${M.vt.toFixed(2)} V。栅压改变表面势 ψ_s：负于 V_FB 积累，V_FB~V_T 之间耗尽（ψ_s < 2φ_F），超过 V_T 强反型（ψ_s 被“钉”在约 2φ_F 附近，多加的栅压几乎全部变成反型电子）。`,
        `With an n⁺ poly gate V_FB ≈ ${M.Vfb} V, V_T ≈ ${M.vt.toFixed(2)} V. The gate sets the surface potential ψ_s: below V_FB accumulation, between V_FB and V_T depletion (ψ_s < 2φ_F), beyond V_T strong inversion (ψ_s stays near 2φ_F and extra gate voltage becomes inversion electrons).`];
    },
  });

  /* ───── mos_cv ───── */
  L.define('mos_cv', {
    params: [
      NAp(), TOX(),
      { k: 'Qox', zh: '氧化层固定电荷 Q_ox/q', en: 'Fixed oxide charge Q_ox/q', min: -5e11, max: 2e12, step: 1e10, def: 0, unit: 'cm⁻²', fmt: (v) => sci(v, 2) },
      { k: 'Dit', zh: '界面态 D_it（拉伸）', en: 'Interface traps D_it (stretch-out)', min: 0, max: 5e12, step: 1e10, def: 0, unit: 'cm⁻²eV⁻¹', fmt: (v) => sci(v, 2) },
    ],
    model(P) {
      const Cox = 3.9 * eps0 / (P.tox * 1e-7), dV = -q * P.Qox / Cox;
      const Cit = q * P.Dit;
      // stretch-out: the gate must also charge the traps: ΔV_G = ΔQ_it/C_ox per Δψ_s — approximate by mapping V → V_FB + (V−V_FB)/(1 + Cit/Cox·w(ψ))
      const curve = (hf) => { const V = [], C = []; for (let i = 0; i <= 160; i++) { const v = -3 + i * 6 / 160; const ideal = D().mos.cv(mos(P, { Vg: v, hf })); V.push(v * (1 + Cit / Cox * 0.5) + dV); C.push(ideal / Cox); } return { V, C }; };
      return { Cox, lf: curve(false), hf: curve(true), dV };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h;
      const Pc = g.plot({ x: 6, y: 6, w: Math.round(w * 0.65) - 8, h: h - 12 }, { x: [-4, 4], y: [0, 1.08], title: tr('MOS C–V：低频（准静态）与高频', 'MOS C–V: low frequency (quasi-static) and high frequency'), xl: 'V_G (V)', yl: 'C / C_ox' });
      Pc.curve(M.lf.V, M.lf.C, COL.a1, 2.5); Pc.curve(M.hf.V, M.hf.C, COL.a2, 2.5);
      const k = Math.round(((S.t * 0.1) % 1) * 160); Pc.dot(M.lf.V[k], M.lf.C[k], COL.a1, 5); Pc.dot(M.hf.V[k], M.hf.C[k], COL.a2, 5);
      g.legend(Pc.X0 + 10, Pc.Y0 - 14, [[COL.a1, tr('低频：反型电子跟得上 → 回到 C_ox', 'LF: inversion electrons follow → back to C_ox')], [COL.a2, tr('高频：只有耗尽边缘响应 → C_min', 'HF: only the depletion edge responds → C_min')]]);
      if (P.Qox) Pc.label(-3.8, 1.0, tr(`Q_ox 使曲线平移 ΔV = −Q_ox/C_ox = ${M.dV.toFixed(2)} V`, `Q_ox shifts the curve by ΔV = −Q_ox/C_ox = ${M.dV.toFixed(2)} V`), COL.ef, { size: 11 });
      if (P.Dit) Pc.label(-3.8, 0.92, tr('界面态使曲线被“拉伸”（斜率变缓）', 'interface traps stretch the curve (shallower slope)'), COL.h, { size: 11 });
      const rp = g.panel(Math.round(w * 0.65) + 2, 6, w - Math.round(w * 0.65) - 8, h - 12, tr('从 C–V 读出', 'What C–V tells you'));
      const Cmin = Math.min(...M.hf.C);
      const rows = [['C_ox = ε_ox/t_ox', (M.Cox * 1e6).toFixed(3) + ' µF/cm²'], [tr('→ 氧化层厚度', '→ oxide thickness'), P.tox + ' nm'], ['C_min / C_ox', Cmin.toFixed(3)], [tr('→ 衬底掺杂（由 C_min）', '→ doping (from C_min)'), sci(P.Na, 2)], [tr('平带电压平移 → Q_ox', 'flat-band shift → Q_ox'), M.dV.toFixed(3) + ' V'], [tr('拉伸程度 → D_it', 'stretch-out → D_it'), sci(P.Dit || 0, 1)]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 40 + i * 26, { color: COL.dim, size: 11.5 }); g.text(b, rp.x + rp.w - 12, rp.y + 40 + i * 26, { align: 'right', size: 12 }); });
      g.text(tr('C–V 是工艺监控最常用的电学测量', 'C–V is the workhorse electrical process monitor'), rp.x + rp.w / 2, rp.y + rp.h - 20, { size: 11, align: 'center', color: COL.dim });
    },
    caption() {
      return ['总电容是 C_ox 与半导体电容 C_s 的串联。积累和强反型时 C_s 很大 → C ≈ C_ox；耗尽时 C_s = ε_s/W_d 随 W_d 增大而减小。高频（~1 MHz）下少子来不及生成，反型层无法响应，电容停在最小值；低频下又回升到 C_ox。', 'Total capacitance is C_ox in series with the semiconductor C_s. In accumulation and strong inversion C_s is large → C ≈ C_ox; in depletion C_s = ε_s/W_d falls as W_d grows. At high frequency (~1 MHz) minority carriers cannot be generated in time, so the inversion layer cannot respond and C stays at its minimum; at low frequency it climbs back to C_ox.'];
    },
  });

  /* ───── threshold ───── */
  const GATES = [['-0.95', 'n⁺ 多晶硅', 'n⁺ poly'], ['0.15', 'p⁺ 多晶硅', 'p⁺ poly'], ['-0.35', '金属 φ_m = 4.6 eV (TiN)', 'metal φ_m = 4.6 eV (TiN)']];
  L.define('threshold', {
    params: [NAp(), TOX(5), { k: 'Qox', zh: '固定电荷 Q_ox/q', en: 'Fixed charge Q_ox/q', min: 0, max: 2e12, step: 1e10, def: 1e11, unit: 'cm⁻²', fmt: (v) => sci(v, 2) }],
    choices: [{ k: 'gate', zh: '栅材料（决定 φ_ms）', en: 'Gate material (sets φ_ms)', opts: GATES }],
    model(P) {
      const Vfb0 = +P.gate, Cox = 3.9 * eps0 / (P.tox * 1e-7), Qox = q * P.Qox;
      const o = mos(Object.assign({}, P, { Vfb: Vfb0 }));
      const ni = D().ni('si', 300), phiF = kT * Math.log(P.Na / ni), Qd = Math.sqrt(2 * q * 11.7 * eps0 * P.Na * 2 * phiF);
      const vt = D().mos.vt(Object.assign({}, o, { Qox }));
      return { Vfb0, Cox, Qox, phiF, Qd, vt, parts: [[tr('φ_ms', 'φ_ms'), Vfb0, COL.a3], ['−Q_ox/C_ox', -Qox / Cox, COL.h], ['2φ_F', 2 * phiF, COL.a1], ['Q_d/C_ox', Qd / Cox, COL.a2]] };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.48);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('V_T 的四项组成（瀑布图）', 'Four contributions to V_T (waterfall)'));
      const y0 = r.y + r.h - 60, sc = (r.h - 120) / 3, bw = (r.w - 60) / 5;
      const yv = (v) => y0 - (v + 1.2) * sc;
      g.line(r.x + 20, yv(0), r.x + r.w - 10, yv(0), COL.axis, 1, [3, 3]); g.text('0 V', r.x + 18, yv(0), { size: 10, color: COL.dim, align: 'right' });
      let acc = 0;
      M.parts.forEach(([n, v, c], i) => {
        const x = r.x + 30 + i * bw, a = acc, b = acc + v; acc = b;
        g.rect(x, Math.min(yv(a), yv(b)), bw - 12, Math.max(2, Math.abs(yv(a) - yv(b))), c);
        g.text(n, x + (bw - 12) / 2, y0 + 16, { size: 11, align: 'center' }); g.text((v >= 0 ? '+' : '') + v.toFixed(2), x + (bw - 12) / 2, Math.min(yv(a), yv(b)) - 9, { size: 10, align: 'center', color: c });
        if (i < 3) g.line(x + bw - 12, yv(b), x + bw, yv(b), COL.dim, 1, [2, 2]);
      });
      const xT = r.x + 30 + 4 * bw;
      g.rect(xT, Math.min(yv(0), yv(acc)), bw - 12, Math.abs(yv(acc) - yv(0)), COL.ef);
      g.text('V_T', xT + (bw - 12) / 2, y0 + 16, { size: 12, align: 'center', bold: true, color: COL.ef }); g.text(M.vt.toFixed(3) + ' V', xT + (bw - 12) / 2, Math.min(yv(0), yv(acc)) - 9, { size: 11, align: 'center', color: COL.ef });
      g.text('V_T = φ_ms − Q_ox/C_ox + 2φ_F + √(2qε_sN_A·2φ_F)/C_ox', r.x + r.w / 2, r.y + 36, { size: 11.5, align: 'center', color: COL.text });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [1e15, 1e18], y: [-1.5, 3], logx: true, title: tr('V_T vs 衬底掺杂（三种 t_ox）', 'V_T vs body doping (three t_ox)'), xl: 'N_A (cm⁻³)', yl: 'V_T (V)', zeroY: true });
      [[2, COL.a1], [5, COL.a4], [20, COL.a2]].forEach(([t, c]) => Pv.fn((N) => D().mos.vt({ mat: 'si', Na: N, tox: t * 1e-7, epsOx: 3.9, Vfb: M.Vfb0, Qox: M.Qox }), c, t === P.tox ? 2.5 : 1.4));
      g.legend(Pv.X0 + 8, Pv.Y1 + 10, [[COL.a1, 't_ox = 2 nm'], [COL.a4, '5 nm'], [COL.a2, '20 nm']]);
      Pv.dot(P.Na, M.vt, COL.ef);
    },
    caption(P, M) {
      return [`阈值电压是“刚好形成强反型”的栅压：要先抵消功函数差和氧化层电荷（达到平带），再把表面势推到 2φ_F（${(2 * M.phiF).toFixed(2)} V），并支撑起最大耗尽电荷 Q_d。先进工艺用功函数金属（而不是调衬底掺杂）设定 V_T，以免高掺杂降低迁移率、增加随机涨落。`,
        `Threshold is the gate voltage that just reaches strong inversion: first cancel the work-function difference and oxide charge (flat band), then push the surface potential to 2φ_F (${(2 * M.phiF).toFixed(2)} V) while supporting the maximum depletion charge Q_d. Advanced nodes set V_T with work-function metals rather than body doping, avoiding mobility loss and random dopant fluctuation.`];
    },
  });

  /* ───── mosfet_iv ───── */
  const fet = (P, Vgs, Vds, extra) => D().mosfet.id(Object.assign({ type: 'n', mat: 'si', Na: 3e17, tox: P.tox ? P.tox * 1e-7 : 2e-7, L: (P.L || 1) * 1e-4, W: 1e-4, mu: 400, Vt: P.Vt != null ? P.Vt : 0.5, Vgs, Vds, lambda: P.lambda != null ? P.lambda : 0.02, vsat: P.vsat || 1e7 }, extra || {}));
  L.define('mosfet_iv', {
    params: [
      { k: 'Vgs', zh: '栅源电压 V_GS', en: 'V_GS', min: 0, max: 3, step: 0.01, def: 1.8, unit: 'V' },
      { k: 'Vds', zh: '漏源电压 V_DS', en: 'V_DS', min: 0, max: 3, step: 0.01, def: 0.6, unit: 'V' },
      { k: 'L', zh: '沟道长度 L', en: 'Channel length L', min: 0.1, max: 5, step: 0.05, def: 2, unit: 'µm' },
    ],
    model(P) {
      const Vt = 0.5, Vgt = Math.max(0, P.Vgs - Vt), Vdsat = Vgt;
      const Id = fet(P, P.Vgs, P.Vds);
      const fam = [1, 1.5, 2, 2.5, 3].map((vg) => { const V = [], I = []; for (let i = 0; i <= 60; i++) { const v = i * 3 / 60; V.push(v); I.push(fet(P, vg, v) * 1e3); } return { vg, V, I }; });
      const tr2 = []; for (let i = 0; i <= 60; i++) { const v = i * 3 / 60; tr2.push([v, fet(P, v, P.Vds) * 1e3]); }
      const sat = P.Vds >= Vdsat;
      const qch = (u) => (Vgt <= 0 ? 0 : sat ? Math.sqrt(Math.max(0, 1 - u * 1.0)) : Math.sqrt(Math.max(0, Vgt * Vgt - u * (2 * Vgt * P.Vds - P.Vds * P.Vds))) / Vgt);
      return { Vt, Vgt, Vdsat, Id, fam, tr2, sat, qch, Imax: Math.max(...fam[fam.length - 1].I) };
    },
    init(S) { S.e = []; S.acc = 0; },
    step(S, dt, P, M) {
      if (M.Vgt > 0 && P.Vds > 0) { S.acc += dt * clamp(M.Id * 3e3, 0.5, 14); while (S.acc > 1) { S.acc--; S.e.push({ u: 0, y: S.R() }); } }
      // speed ∝ 1/Q (current continuity): slow at source, fast near drain
      S.e.forEach((e) => { const qq = Math.max(0.12, M.qch(clamp(e.u, 0, 1))); e.u += dt * 0.12 / qq; });
      S.e = S.e.filter((e) => e.u < 1.08);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, Math.round(h * 0.62), M.Vgt <= 0 ? tr('V_GS < V_T：无沟道，关断', 'V_GS < V_T: no channel, off') : M.sat ? tr('饱和区：漏端沟道夹断，电子被强场扫入漏极', 'Saturation: channel pinched off at the drain; electrons swept across') : tr('线性区：沟道从源到漏逐渐变薄', 'Linear: the channel thins from source to drain'));
      drawFET(g, { x: r.x + 10, y: r.y + 14, w: r.w - 20, h: r.h - 20 }, { Vgs: P.Vgs, dep: 0.35, qch: M.Vgt > 0 ? M.qch : null, elec: S.e, pinch: M.sat ? 0.92 : 2 });
      const rp = g.panel(6, Math.round(h * 0.62) + 12, lw - 8, h - Math.round(h * 0.62) - 18, tr('平方律（长沟道）', 'Square law (long channel)'));
      const rows = [['V_GS − V_T', M.Vgt.toFixed(2) + ' V'], ['V_DS,sat = V_GS − V_T', M.Vdsat.toFixed(2) + ' V'], ['I_D', eng(M.Id, 'A') + ' (W = 1 µm)'], [tr('区域', 'region'), M.Vgt <= 0 ? tr('亚阈值/关断', 'sub-threshold/off') : M.sat ? tr('饱和', 'saturation') : tr('线性', 'linear')]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 32 + i * 20, { color: COL.dim, size: 11.5 }); g.text(b, rp.x + rp.w - 12, rp.y + 32 + i * 20, { align: 'right', size: 12 }); });
      const ih = Math.round((h - 18) * 0.58);
      const Pf = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, 3], y: [0, M.Imax * 1.1], title: tr('输出特性 I_D–V_DS（V_GS = 1…3 V）', 'Output I_D–V_DS (V_GS = 1…3 V)'), xl: 'V_DS (V)', yl: 'I_D (mA/µm)' });
      M.fam.forEach((f) => { Pf.curve(f.V, f.I, 'rgba(121,192,255,0.35)', 1.2); Pf.label(3, f.I[f.I.length - 1], f.vg + ' V', COL.dim, { size: 9, align: 'right', base: 'bottom' }); });
      Pf.fn((v) => fet(P, P.Vgs, v) * 1e3, COL.a4, 2.5);   // the selected V_GS — the operating point lies on this trace
      const vds = []; const ids = []; for (let i = 0; i <= 40; i++) { const vg = 0.5 + i * 2.5 / 40; vds.push(vg - 0.5); ids.push(fet(P, vg, vg - 0.5) * 1e3); } Pf.curve(vds, ids, COL.dim, 1, [3, 3]);
      Pf.dot(P.Vds, M.Id * 1e3, COL.ef);
      const Pt = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [0, 3], y: [0, Math.max(1e-6, ...M.tr2.map((t) => t[1])) * 1.1], title: tr('转移特性 I_D–V_GS', 'Transfer I_D–V_GS'), xl: 'V_GS (V)', yl: 'I_D (mA/µm)' });
      Pt.curve(M.tr2.map((t) => t[0]), M.tr2.map((t) => t[1]), COL.a1, 2.5); Pt.vline(M.Vt, COL.dim, [3, 3], 'V_T'); Pt.dot(P.Vgs, M.Id * 1e3, COL.ef);
    },
    caption(P, M) {
      return ['栅压在表面感应出电子沟道（电荷 Q = C_ox(V_GS − V_T − V(x))），漏压沿沟道产生电势 V(x)，使漏端电荷变少。V_DS 达到 V_GS − V_T 时漏端电荷为零（夹断），电流饱和：I_D = (μC_oxW/2L)(V_GS − V_T)²。电子在源端多而慢、在漏端少而快，电流处处相等。',
        'The gate induces an electron channel with charge Q = C_ox(V_GS − V_T − V(x)); the drain voltage builds V(x) along it, thinning the drain end. When V_DS reaches V_GS − V_T the drain-end charge vanishes (pinch-off) and current saturates: I_D = (μC_oxW/2L)(V_GS − V_T)². Electrons are dense and slow at the source, sparse and fast near the drain — current is the same everywhere.'];
    },
  });

  /* ───── subthreshold ───── */
  L.define('subthreshold', {
    params: [
      { k: 'Vgs', zh: '栅压 V_GS', en: 'V_GS', min: -0.2, max: 1, step: 0.005, def: 0.25, unit: 'V' },
      TOX(3), NAp(3e17),
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 77, max: 400, step: 1, def: 300, unit: 'K' },
    ],
    model(P) {
      const Cox = 3.9 * eps0 / (P.tox * 1e-7), ni = D().ni('si', 300), phiF = kT * Math.log(P.Na / ni);
      const Wd = Math.sqrt(2 * 11.7 * eps0 * 2 * phiF / (q * P.Na)), Cd = 11.7 * eps0 / Wd, m = 1 + Cd / Cox;
      const SS = m * (8.617e-5 * P.T) * Math.LN10;
      const Vt = 0.4, fn = (v) => D().mosfet.id({ type: 'n', mat: 'si', Na: P.Na, tox: P.tox * 1e-7, L: 1e-4, W: 1e-4, mu: 400, Vt, Vgs: v, Vds: 1, ss: SS, T: P.T });
      return { Cox, Cd, m, SS, Vt, fn, I: fn(P.Vgs) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('源 → 沟道 → 漏 的导带：势垒高度由栅控制', 'Conduction band source → channel → drain: the gate sets the barrier'));
      const x0 = r.x + 30, x1 = r.x + r.w - 20, yE = (E) => r.y + 70 + (0.9 - E) * 160;
      const bar = clamp(0.75 - (P.Vgs - M.Vt) / M.m - 0.15, -0.1, 0.9);
      const Ec = (u) => (u < 0.2 ? 0 : u < 0.35 ? bar * Math.sin(((u - 0.2) / 0.15) * Math.PI / 2) : u < 0.65 ? bar : u < 0.8 ? bar - (bar + 0.9) * (1 - Math.cos(((u - 0.65) / 0.15) * Math.PI / 2)) : -0.9);
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2.5; g.ctx.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200; i ? g.ctx.lineTo(x0 + u * (x1 - x0), yE(Ec(u))) : g.ctx.moveTo(x0, yE(Ec(u))); } g.ctx.stroke();
      // Boltzmann tail of source electrons
      const kTe = 8.617e-5 * P.T;
      for (let i = 0; i < 40; i++) { const E = -Math.log(1 - ((i * 0.6180339) % 1)) * kTe; const x = x0 + ((i * 0.37) % 1) * 0.18 * (x1 - x0); g.electron(x, yE(E) - 3, 2.5, 0.85); }
      // electrons that make it over
      const frac = Math.exp(-Math.max(0, bar) / kTe);
      const n = clamp(Math.round(Math.log10(frac + 1e-20) + 14), 0, 10);
      for (let i = 0; i < n; i++) { const u = (S.t * 0.25 + i / Math.max(1, n)) % 1; const xx = 0.15 + u * 0.85; g.electron(x0 + xx * (x1 - x0), yE(Math.max(Ec(xx), xx < 0.5 ? bar : Ec(xx))) - 5, 3.5); }
      g.line(x0 + 0.2 * (x1 - x0), yE(0), x0 + 0.2 * (x1 - x0), yE(bar), COL.a1, 1.5, [3, 3]);
      g.text(`E_b = ${(bar * 1000).toFixed(0)} meV`, x0 + 0.22 * (x1 - x0), (yE(0) + yE(bar)) / 2, { color: COL.a1, size: 12 });
      g.text(tr('源', 'source'), x0 + 0.08 * (x1 - x0), r.y + r.h - 20, { align: 'center', color: COL.dim }); g.text(tr('沟道', 'channel'), x0 + 0.5 * (x1 - x0), r.y + r.h - 20, { align: 'center', color: COL.dim }); g.text(tr('漏', 'drain'), x0 + 0.9 * (x1 - x0), r.y + r.h - 20, { align: 'center', color: COL.dim });
      g.text(tr('越过势垒的电子数 ∝ e^(−E_b/kT)：玻尔兹曼尾巴', 'electrons over the barrier ∝ e^(−E_b/kT): the Boltzmann tail'), r.x + r.w / 2, r.y + r.h - 40, { size: 11, align: 'center', color: COL.dim });
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [-0.2, 1], y: [1e-13, 1e-3], logy: true, title: tr(`log I_D–V_GS：SS = ${(M.SS * 1000).toFixed(0)} mV/dec`, `log I_D–V_GS: SS = ${(M.SS * 1000).toFixed(0)} mV/dec`), xl: 'V_GS (V)', yl: 'I_D (A/µm)', ny: 5 });
      Pl.fn(M.fn, COL.a4, 2.5, null, 150); Pl.vline(M.Vt, COL.dim, [3, 3], 'V_T'); Pl.dot(P.Vgs, M.I, COL.ef);
      // decade marker: start where the current is visible (≥ 1e-10 A/µm) so it stays inside the plot at any T
      let v1 = M.Vt - 0.35; if (!(M.fn(v1) >= 1e-10)) { let lo = v1, hi = M.Vt; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; M.fn(m) < 1e-10 ? lo = m : hi = m; } v1 = hi; }
      const v2 = v1 + M.SS; Pl.curve([v1, v2, v2], [M.fn(v1), M.fn(v1), M.fn(v1) * 10], COL.ef, 1.2);
      Pl.label(v2 + 0.02, M.fn(v1) * 3, tr('1 dec', '1 dec'), COL.ef, { size: 10 });
    },
    caption(P, M) {
      return [`亚阈值电流靠热激发越过源–沟道势垒，故 I_D ∝ e^(qV_GS/mkT)，摆幅 SS = m·(kT/q)·ln10 = ${(M.SS * 1000).toFixed(0)} mV/dec（m = 1 + C_d/C_ox = ${M.m.toFixed(2)}）。室温下 SS ≥ 60 mV/dec 是“玻尔兹曼暴政”：关断电流每降 10 倍，至少要牺牲 60 mV 的 V_T——这就是电源电压难以继续降低的根源。`,
        `Sub-threshold current is thermionic emission over the source–channel barrier, so I_D ∝ e^(qV_GS/mkT) and SS = m·(kT/q)·ln10 = ${(M.SS * 1000).toFixed(0)} mV/dec (m = 1 + C_d/C_ox = ${M.m.toFixed(2)}). The room-temperature floor of 60 mV/dec is the "Boltzmann tyranny": each 10× less leakage costs at least 60 mV of V_T — the root reason supply voltages stopped scaling.`];
    },
  });

  /* ───── body_effect ───── */
  L.define('body_effect', {
    params: [
      { k: 'Vsb', zh: '源–衬偏压 V_SB', en: 'Source–body bias V_SB', min: 0, max: 3, step: 0.02, def: 1, unit: 'V' },
      NAp(3e17), TOX(4),
    ],
    model(P) {
      const o = mos(P), vt = (vsb) => D().mos.vt(Object.assign({}, o, { Vsb: vsb }));
      const Cox = 3.9 * eps0 / (P.tox * 1e-7), gamma = Math.sqrt(2 * q * 11.7 * eps0 * P.Na) / Cox, phiF = kT * Math.log(P.Na / D().ni('si', 300));
      return { vt, gamma, phiF, Vt0: vt(0), Vt: vt(P.Vsb) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('衬底反偏 → 耗尽区加宽 → 需要更多栅电荷', 'Reverse body bias → wider depletion → more gate charge needed'));
      const dep = clamp(Math.sqrt((2 * M.phiF + P.Vsb) / (2 * M.phiF)) * 0.35, 0, 0.95);
      drawFET(g, { x: r.x + 10, y: r.y + 14, w: r.w - 20, h: r.h - 100 }, { Vgs: M.Vt + 0.3, dep, qch: () => 0.5, elec: [] });
      g.text(`V_T(0) = ${M.Vt0.toFixed(3)} V  →  V_T(${P.Vsb.toFixed(2)} V) = ${M.Vt.toFixed(3)} V`, r.x + r.w / 2, r.y + r.h - 60, { size: 13, align: 'center', color: COL.ef });
      g.text(`γ = √(2qε_sN_A)/C_ox = ${M.gamma.toFixed(3)} V^½`, r.x + r.w / 2, r.y + r.h - 36, { size: 12, align: 'center' });
      g.text('ΔV_T = γ(√(2φ_F + V_SB) − √(2φ_F))', r.x + r.w / 2, r.y + r.h - 16, { size: 11.5, align: 'center', color: COL.dim });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 3], y: [M.Vt0 - 0.1, M.vt(3) + 0.1], title: tr('V_T vs V_SB：平方根关系', 'V_T vs V_SB: square-root law'), xl: 'V_SB (V)', yl: 'V_T (V)' });
      Pv.fn(M.vt, COL.a2, 2.5); Pv.dot(P.Vsb, M.Vt, COL.ef);
    },
    caption(P, M) {
      return ['MOSFET 的衬底相当于“第二个栅”（背栅）。源–衬反偏使耗尽电荷 Q_d 增大，栅必须先支撑这部分电荷才能反型，于是 V_T 上升。在源极不接地的电路（堆叠管、源跟随器）里这会降低驱动能力；FD-SOI 则反过来利用背栅偏压动态调节 V_T。',
        'The body acts as a second (back) gate. Reverse source–body bias increases the depletion charge Q_d, which the gate must support before inversion, so V_T rises. In circuits where sources are not grounded (stacks, source followers) this weakens drive; FD-SOI turns it around and uses back-bias to tune V_T dynamically.'];
    },
  });

  /* ───── clm ───── */
  L.define('clm', {
    params: [
      { k: 'Vds', zh: 'V_DS', en: 'V_DS', min: 0, max: 4, step: 0.02, def: 2.5, unit: 'V' },
      { k: 'L', zh: '沟道长度 L', en: 'Channel length L', min: 0.2, max: 4, step: 0.05, def: 0.8, unit: 'µm' },
    ],
    model(P) {
      const Vgt = 1, Nd = 3e17, ld = (V) => Math.sqrt(2 * 11.7 * eps0 * Math.max(0, V - Vgt) / (q * Nd)) * 1e4;  // µm
      const dL = ld(P.Vds), lam = (ld(2) - ld(1)) / P.L;
      const I = (V, Lm) => (V < Vgt ? (V * Vgt - V * V / 2) : Vgt * Vgt / 2 / (1 - ld(V) / Lm)) / Lm;
      return { dL, lam, I, Vgt };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('夹断点向源端移动：有效沟道 L′ = L − ΔL', 'The pinch-off point moves toward the source: L′ = L − ΔL'));
      const frac = clamp(M.dL / P.L, 0, 0.6);
      const f = (u) => (u > 1 - frac ? 0 : Math.sqrt(Math.max(0, 1 - u / (1 - frac))));
      const o = drawFET(g, { x: r.x + 10, y: r.y + 14, w: r.w - 20, h: r.h - 110 }, { Vgs: 1.5, dep: 0.3, qch: P.Vds > M.Vgt ? f : (u) => Math.sqrt(Math.max(0, 1 - u * (2 * P.Vds - P.Vds * P.Vds) / 1)), elec: [] });
      const xp = o.gx0 + (1 - frac) * (o.gx1 - o.gx0);
      if (P.Vds > M.Vgt) { g.line(xp, o.top - 4, xp, o.top + 40, COL.ef, 1.5, [3, 3]); g.text(tr('夹断点', 'pinch-off'), xp, o.top + 52, { size: 10, color: COL.ef, align: 'center' }); g.ctx.fillStyle = 'rgba(199,146,234,0.25)'; g.ctx.fillRect(xp, o.top, o.gx1 - xp, 30); g.text('ΔL', (xp + o.gx1) / 2, o.top + 20, { size: 11, color: COL.field, align: 'center' }); }
      for (let i = 0; i < 5; i++) { const u = (S.t * 0.3 + i / 5) % 1; g.electron(o.gx0 + u * (o.gx1 - o.gx0), o.top + 3 + (u > 1 - frac ? (u - 1 + frac) * 60 : 0), 3.5); }
      g.text(`ΔL ≈ √(2ε_s(V_DS − V_DS,sat)/qN) = ${M.dL.toFixed(3)} µm   (${(frac * 100).toFixed(1)}% of L)`, r.x + r.w / 2, r.y + r.h - 50, { size: 12, align: 'center' });
      g.text(`λ ≈ ${M.lam.toFixed(3)} V⁻¹   r_o = 1/(λI_D)`, r.x + r.w / 2, r.y + r.h - 28, { size: 12, align: 'center', color: COL.ef });
      const Pf = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 4], y: [0, M.I(4, Math.min(P.L, 0.2)) * 1.05 / 1], title: tr('饱和区电流随 V_DS 上翘：L 越短越明显', 'Saturation current tilts up with V_DS: worse for short L'), xl: 'V_DS (V)', yl: tr('I_D（相对）', 'I_D (rel.)') });
      [[P.L, COL.a4, 2.5], [Math.max(0.2, P.L / 2), COL.a2, 1.4], [P.L * 2, COL.a1, 1.4]].forEach(([Lm, c, lw2]) => Pf.fn((V) => M.I(V, Lm), c, lw2));
      g.legend(Pf.X0 + 8, Pf.Y1 + 10, [[COL.a4, `L = ${P.L} µm`], [COL.a2, `L/2`], [COL.a1, `2L`]]);
      Pf.dot(P.Vds, M.I(P.Vds, P.L), COL.ef);
    },
    caption(P, M) {
      return ['超过夹断后，多出的漏压降在漏端一小段高场区 ΔL 上；导电沟道缩短为 L − ΔL，电流 ∝ 1/(L − ΔL) 略增。这就是 MOSFET 的“厄利效应”。它决定了模拟电路的本征增益 g_m·r_o：长沟道管增益高，因此模拟设计常用比数字更长的 L。',
        'Beyond pinch-off the extra drain voltage drops across a short high-field region ΔL at the drain; the channel shortens to L − ΔL and current ∝ 1/(L − ΔL) rises slightly — the MOSFET\'s "Early effect". It sets the intrinsic gain g_m·r_o of analogue circuits, which is why analogue designs use longer L than digital.'];
    },
  });

  /* ───── mobility_degradation ───── */
  L.define('mobility_degradation', {
    params: [
      { k: 'E', zh: '有效纵向电场 E_eff', en: 'Effective vertical field E_eff', min: 0.05, max: 2, step: 0.01, def: 0.8, unit: 'MV/cm' },
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 77, max: 400, step: 1, def: 300, unit: 'K' },
      { k: 'Ns', zh: '沟道杂质 N_A', en: 'Channel doping N_A', min: 1e15, max: 1e18, def: 1e17, unit: 'cm⁻³', log: true },
    ],
    model(P) {
      // Matthiessen: 1/μ = 1/μ_C + 1/μ_ph + 1/μ_sr (Takagi universal-curve style fits)
      const muC = (E) => 3.5e3 * Math.pow(P.Ns / 1e17, -1) * Math.pow(Math.max(E, 0.02) / 0.1, 1) * (P.T / 300);
      const muPh = (E) => 1150 * Math.pow(E / 0.5, -0.3) * Math.pow(P.T / 300, -1.75) * 0.9;
      const muSr = (E) => 900 * Math.pow(E / 1, -2.6) ;
      const tot = (E) => 1 / (1 / muC(E) + 1 / muPh(E) + 1 / muSr(E));
      return { muC, muPh, muSr, tot };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('反型层电子：被栅场压向粗糙的 Si/SiO₂ 界面', 'Inversion electrons pressed against the rough Si/SiO₂ interface'));
      const yi = r.y + 90, x0 = r.x + 16, x1 = r.x + r.w - 16;
      g.rect(x0, r.y + 40, x1 - x0, yi - r.y - 40, COL.ox); g.text('SiO₂', x0 + 6, r.y + 52, { size: 10, color: '#2a2a2a' });
      g.ctx.strokeStyle = '#d6b37a'; g.ctx.lineWidth = 2; g.ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = x0 + i * (x1 - x0) / 120, y = yi + 2.5 * Math.sin(i * 1.7) + 2 * Math.sin(i * 0.53); i ? g.ctx.lineTo(x, y) : g.ctx.moveTo(x, y); } g.ctx.stroke();
      g.rect(x0, yi + 4, x1 - x0, r.h - (yi - r.y) - 40, COL.p);
      const depth = clamp(30 / Math.sqrt(P.E), 6, 60);
      for (let i = 0; i < 16; i++) { const u = (S.t * 0.15 * (1 + (i % 3) * 0.2) + i / 16) % 1; const x = x0 + u * (x1 - x0), y = yi + 6 + Math.abs(Math.sin(S.t * 3 + i * 1.3)) * depth; g.electron(x, y, 3.5); if (y < yi + 9) { g.ctx.strokeStyle = 'rgba(255,209,102,0.7)'; g.ctx.beginPath(); g.ctx.arc(x, y, 7, 0, 7); g.ctx.stroke(); } }
      g.arrow(x1 - 20, r.y + 30, x1 - 20, yi + depth, COL.field, 1.5, 5); g.text('E_eff', x1 - 26, r.y + 34, { size: 11, color: COL.field, align: 'right' });
      g.text(tr(`反型层厚度 ~${(depth / 6).toFixed(1)} nm（电场越强越薄）`, `inversion layer ~${(depth / 6).toFixed(1)} nm thick (thinner at high field)`), r.x + r.w / 2, r.y + r.h - 50, { size: 11.5, align: 'center' });
      g.text(tr('黄圈 = 界面粗糙度散射', 'yellow ring = surface-roughness scattering'), r.x + r.w / 2, r.y + r.h - 28, { size: 11, align: 'center', color: COL.dim });
      const Pm = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0.05, 2], y: [30, 3000], logx: true, logy: true, title: tr('“普适迁移率曲线”与 Matthiessen 规则', '"Universal mobility curve" and Matthiessen\'s rule'), xl: 'E_eff (MV/cm)', yl: 'μ_eff (cm²/V·s)' });
      Pm.fn(M.muC, COL.a3, 1.5, [5, 3]); Pm.fn(M.muPh, COL.a1, 1.5, [5, 3]); Pm.fn(M.muSr, COL.a2, 1.5, [5, 3]); Pm.fn(M.tot, COL.text, 2.6);
      Pm.dot(P.E, M.tot(P.E), COL.ef);
      g.legend(Pm.X0 + 8, Pm.Y0 - 12, [[COL.a3, tr('库仑', 'Coulomb'), 'dash'], [COL.a1, tr('声子', 'phonon'), 'dash'], [COL.a2, tr('表面粗糙度', 'roughness'), 'dash'], [COL.text, 'μ_eff']]);
    },
    caption(P, M) {
      return [`1/μ_eff = 1/μ_库仑 + 1/μ_声子 + 1/μ_粗糙度。低场时电离杂质（库仑）散射主导，中场声子主导，高场时电子被压在界面上、粗糙度散射使 μ 急剧下降（∝ E^−2.6）。当前 μ_eff ≈ ${M.tot(P.E).toFixed(0)} cm²/V·s，远低于体硅的 ~1400——这是应变硅、高 k/金属栅界面工程的动机。`,
        `1/μ_eff = 1/μ_Coulomb + 1/μ_phonon + 1/μ_roughness. At low field ionised-impurity (Coulomb) scattering dominates, at mid field phonons, and at high field electrons are squeezed against the interface where roughness scattering makes μ plunge (∝ E^−2.6). Now μ_eff ≈ ${M.tot(P.E).toFixed(0)} cm²/V·s, far below bulk Si (~1400) — the motivation for strained silicon and interface engineering.`];
    },
  });

  /* ───── cmos_inverter ───── */
  L.define('cmos_inverter', {
    params: [
      { k: 'Vdd', zh: '电源电压 V_DD', en: 'Supply V_DD', min: 0.4, max: 1.8, step: 0.01, def: 1.0, unit: 'V' },
      { k: 'r', zh: 'PMOS/NMOS 宽度比', en: 'PMOS/NMOS width ratio', min: 0.5, max: 4, step: 0.05, def: 2, unit: '' },
      { k: 'Vt', zh: '阈值 |V_T|', en: 'Threshold |V_T|', min: 0.15, max: 0.6, step: 0.01, def: 0.35, unit: 'V' },
    ],
    model(P) {
      const nmos = { Vt: P.Vt, mu: 400, W: 1e-4, L: 0.1e-4, tox: 1.5e-7, Na: 3e17 }, pmos = { Vt: P.Vt, mu: 160, W: P.r * 1e-4, L: 0.1e-4, tox: 1.5e-7, Na: 3e17, vsat: 8e6 };
      const v = D().cmos.vtc({ Vdd: P.Vdd, nmos, pmos, npts: 121 });
      const isc = v.Vin.map((vi, i) => Math.abs(D().mosfet.id(Object.assign({ type: 'n', mat: 'si', Vgs: vi, Vds: v.Vout[i] }, nmos))));
      // noise margins from unity-gain points
      let VIL = 0, VIH = P.Vdd;
      for (let i = 1; i < v.Vin.length; i++) { const gain = (v.Vout[i] - v.Vout[i - 1]) / (v.Vin[i] - v.Vin[i - 1]); if (gain < -1 && !VIL) VIL = v.Vin[i - 1]; if (gain > -1 && VIL && v.Vin[i] > v.VM && VIH === P.Vdd) VIH = v.Vin[i]; }
      const VOH = P.Vdd, VOL = 0;
      return { v, isc, VIL, VIH, NML: VIL - VOL, NMH: VOH - VIH, nmos, pmos };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('反相器：输入方波 → 负载电容充放电', 'Inverter: square-wave input → load capacitor charges/discharges'));
      const cx = r.x + r.w / 2, yT = r.y + 50, yM = r.y + 160, yB = r.y + 270;
      const ph = (S.t * 0.35) % 1, vin = ph < 0.5 ? P.Vdd : 0;
      const tt = ph < 0.5 ? ph / 0.5 : (ph - 0.5) / 0.5, vout = vin > 0 ? P.Vdd * Math.exp(-tt * 8) : P.Vdd * (1 - Math.exp(-tt * 8));
      g.line(cx - 60, yT - 20, cx + 60, yT - 20, COL.h, 2); g.text('V_DD', cx + 66, yT - 20, { color: COL.h, size: 11 });
      g.line(cx - 60, yB + 20, cx + 60, yB + 20, COL.dim, 2); g.text('GND', cx + 66, yB + 20, { color: COL.dim, size: 11 });
      const fetSym = (y, p, on) => { g.line(cx, y - 40, cx, y - 18, COL.text, 1.5); g.line(cx, y + 18, cx, y + 40, COL.text, 1.5); g.rect(cx - 4, y - 20, 8, 40, on ? COL.a1 : '#3a4656'); g.line(cx - 16, y - 18, cx - 16, y + 18, COL.text, 2); if (p) { g.ctx.strokeStyle = COL.text; g.ctx.beginPath(); g.ctx.arc(cx - 22, y, 4, 0, 7); g.ctx.stroke(); } g.text(p ? 'PMOS' : 'NMOS', cx + 14, y, { size: 11, color: on ? COL.a1 : COL.dim }); };
      fetSym(yT + 30, true, vin < P.Vdd / 2); fetSym(yB - 30, false, vin > P.Vdd / 2);
      g.line(cx - 40, yT + 30, cx - 40, yB - 30, COL.text, 1.5); g.line(cx - 60, yM, cx - 40, yM, COL.text, 1.5); g.text('V_in', cx - 66, yM, { align: 'right', color: COL.a3 });
      g.line(cx, yM, cx + 60, yM, COL.text, 1.5); g.text('V_out', cx + 64, yM - 12, { color: COL.a4 });
      g.line(cx + 60, yM, cx + 60, yM + 30, COL.text, 1.5); g.line(cx + 48, yM + 30, cx + 72, yM + 30, COL.text, 2); g.line(cx + 48, yM + 36, cx + 72, yM + 36, COL.text, 2); g.line(cx + 60, yM + 36, cx + 60, yB + 20, COL.text, 1.5); g.text('C_L', cx + 78, yM + 33, { size: 11, color: COL.dim });
      const up = vin < P.Vdd / 2; for (let i = 0; i < 3; i++) { const u = ((S.t * 0.8 + i / 3) % 1); if (up && tt < 0.6) g.electron(cx + 2, yT - 20 + u * (yM - yT + 20), 3); if (!up && tt < 0.6) g.electron(cx + 2, yM + u * (yB + 20 - yM), 3); }
      // waveforms
      const wy = r.y + 330, wh = 40;
      g.text('V_in', r.x + 14, wy, { size: 11, color: COL.a3 }); g.text('V_out', r.x + 14, wy + wh + 16, { size: 11, color: COL.a4 });
      g.ctx.lineWidth = 2; [[COL.a3, wy, (p) => ((p % 1) < 0.5 ? 1 : 0)], [COL.a4, wy + wh + 16, (p) => { const f = p % 1, t2 = f < 0.5 ? f / 0.5 : (f - 0.5) / 0.5; return f < 0.5 ? Math.exp(-t2 * 8) : 1 - Math.exp(-t2 * 8); }]].forEach(([c, y, fn]) => { g.ctx.strokeStyle = c; g.ctx.beginPath(); for (let i = 0; i <= 200; i++) { const p = ph - 1 + i / 100; const x = r.x + 50 + i * (r.w - 70) / 200; const yy = y + 12 - fn(p + 2) * 24; i ? g.ctx.lineTo(x, yy) : g.ctx.moveTo(x, yy); } g.ctx.stroke(); });
      void vout;
      const ih = Math.round((h - 18) * 0.6);
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, P.Vdd], y: [0, P.Vdd * 1.05], title: tr(`电压传输特性 VTC（V_M = ${M.v.VM.toFixed(3)} V，增益 ${Math.abs(M.v.gain).toFixed(1)}）`, `Voltage transfer curve (V_M = ${M.v.VM.toFixed(3)} V, gain ${Math.abs(M.v.gain).toFixed(1)})`), xl: 'V_in (V)', yl: 'V_out (V)' });
      Pv.fn((x) => x, COL.grid, 1, [3, 3]); Pv.curve(M.v.Vin, M.v.Vout, COL.a4, 2.5); Pv.dot(M.v.VM, M.v.VM, COL.ef);
      Pv.vline(M.VIL, COL.a1, [3, 3], 'V_IL'); Pv.vline(M.VIH, COL.a1, [3, 3], 'V_IH');
      const Pi = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [0, P.Vdd], y: [0, Math.max(...M.isc) * 1.15 * 1e6 || 1], title: tr('翻转时的直通电流（短路功耗）', 'Crowbar current during switching (short-circuit power)'), xl: 'V_in (V)', yl: 'I (µA)' });
      Pi.curve(M.v.Vin, M.isc.map((v) => v * 1e6), COL.h, 2);
    },
    caption(P, M) {
      return [`静态时总有一个管子关断，几乎不耗电——这是 CMOS 统治数字电路的原因。动态功耗 P = αC_LV_DD²f：V_DD 从 ${P.Vdd} V 降一半，功耗降为 1/4。PMOS 迁移率约为 NMOS 的 1/2–1/3，所以通常把 PMOS 做宽（W_p/W_n ≈ 2）让 V_M ≈ V_DD/2。噪声容限 NM_L = ${M.NML.toFixed(2)} V，NM_H = ${M.NMH.toFixed(2)} V。`,
        `At rest one transistor is always off, so almost no static power — why CMOS rules digital logic. Dynamic power P = αC_LV_DD²f: halving V_DD from ${P.Vdd} V cuts it 4×. PMOS mobility is ~1/2–1/3 of NMOS, so PMOS is made wider (W_p/W_n ≈ 2) to centre V_M ≈ V_DD/2. Noise margins NM_L = ${M.NML.toFixed(2)} V, NM_H = ${M.NMH.toFixed(2)} V.`];
    },
  });

  /* ───── jfet_mesfet ───── */
  L.define('jfet_mesfet', {
    params: [
      { k: 'Vgs', zh: '栅压 V_GS（反偏）', en: 'Gate bias V_GS (reverse)', min: -4, max: 0.3, step: 0.02, def: -1, unit: 'V' },
      { k: 'Vds', zh: 'V_DS', en: 'V_DS', min: 0, max: 6, step: 0.02, def: 1.5, unit: 'V' },
    ],
    choices: [{ k: 'kind', zh: '栅结构', en: 'Gate', opts: [['jfet', 'JFET：p⁺n 结栅（双侧）', 'JFET: p⁺n junction gates (two-sided)'], ['mesfet', 'MESFET：肖特基栅（GaAs）', 'MESFET: Schottky gate (GaAs)']] }],
    model(P) {
      const a = 1, Vbi = P.kind === 'jfet' ? 0.8 : 0.7, Vp = 3.2;   // pinch-off voltage (internal)
      const h = (V) => clamp(Math.sqrt(Math.max(0, Vbi - P.Vgs + V) / Vp), 0, 1);   // depletion fraction of half-channel
      const VP = Vbi - Vp;   // gate voltage to pinch off at V=0
      const Id = (vgs, vds) => { const Vsat = Math.max(0, vgs - VP); const v = Math.min(vds, Vsat); const f = (V) => V - (2 / 3) * Math.pow(Math.max(0, Vbi - vgs + V), 1.5) / Math.sqrt(Vp); return Math.max(0, f(v) - f(0)); };
      return { h, VP, Id, Vbi, Vp };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.52);
      const r = g.panel(6, 6, lw - 8, h - 12, P.kind === 'jfet' ? tr('JFET：上下两个 p⁺ 栅的耗尽层挤压 n 沟道', 'JFET: depletion from two p⁺ gates squeezes the n channel') : tr('MESFET：肖特基栅耗尽层从上方挤压沟道', 'MESFET: the Schottky depletion squeezes the channel from above'));
      const x0 = r.x + 40, x1 = r.x + r.w - 40, yc = r.y + r.h / 2 - 10, half = 70;
      const two = P.kind === 'jfet';
      g.rect(x0, yc - half, x1 - x0, 2 * half, COL.n);
      g.rect(x0 - 30, yc - half, 30, 2 * half, '#2b5a8f'); g.rect(x1, yc - half, 30, 2 * half, '#2b5a8f'); g.text('S', x0 - 15, yc, { align: 'center', bold: true }); g.text('D', x1 + 15, yc, { align: 'center', bold: true });
      g.rect(x0 + 30, yc - half - 18, x1 - x0 - 60, 18, two ? COL.p : COL.metal); g.text(two ? 'p⁺ gate' : tr('肖特基栅', 'Schottky gate'), (x0 + x1) / 2, yc - half - 9, { align: 'center', size: 11 });
      if (two) { g.rect(x0 + 30, yc + half, x1 - x0 - 60, 18, COL.p); } else g.rect(x0, yc + half, x1 - x0, 18, '#3a3f4a');
      const span = two ? half : 2 * half;
      g.ctx.fillStyle = 'rgba(255,255,255,0.13)';
      g.ctx.beginPath(); g.ctx.moveTo(x0 + 30, yc - half);
      for (let i = 0; i <= 60; i++) { const u = i / 60, V = P.Vds * u; g.ctx.lineTo(x0 + 30 + u * (x1 - x0 - 60), yc - half + M.h(V) * span); }
      g.ctx.lineTo(x1 - 30, yc - half); g.ctx.fill();
      if (two) { g.ctx.beginPath(); g.ctx.moveTo(x0 + 30, yc + half); for (let i = 0; i <= 60; i++) { const u = i / 60, V = P.Vds * u; g.ctx.lineTo(x0 + 30 + u * (x1 - x0 - 60), yc + half - M.h(V) * span); } g.ctx.lineTo(x1 - 30, yc + half); g.ctx.fill(); }
      const Id = M.Id(P.Vgs, P.Vds);
      for (let i = 0; i < clamp(Math.round(Id * 8), 0, 14); i++) { const u = (S.t * 0.25 + i / 14) % 1, V = P.Vds * u, open = 1 - M.h(V); const yy = two ? yc + (((i * 0.618) % 1) - 0.5) * 2 * half * open * 0.9 : yc + half - (((i * 0.618) % 1)) * 2 * half * open * 0.9; g.electron(x0 + 30 + u * (x1 - x0 - 60), yy, 3.5); }
      g.text(tr(`夹断电压 V_P ≈ ${M.VP.toFixed(2)} V：V_GS < V_P 时沟道完全耗尽（常开型器件）`, `pinch-off V_P ≈ ${M.VP.toFixed(2)} V: below it the channel is fully depleted (normally-on device)`), r.x + r.w / 2, r.y + r.h - 20, { size: 11, align: 'center', color: COL.dim });
      const Pf = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 6], y: [0, M.Id(0.3, 6) * 1.1], title: tr('输出特性：耗尽型，栅压越负电流越小', 'Output: depletion mode, more negative gate → less current'), xl: 'V_DS (V)', yl: tr('I_D（相对）', 'I_D (rel.)') });
      [0, -0.8, -1.6, -2.4].forEach((vg) => Pf.fn((v) => M.Id(vg, v), 'rgba(121,192,255,0.35)', 1.2));
      Pf.fn((v) => M.Id(P.Vgs, v), COL.a4, 2.5);   // selected V_GS
      Pf.dot(P.Vds, Id, COL.ef);
    },
    caption(P) {
      return ['JFET/MESFET 不靠反型层，而是用反偏结（或肖特基结）的耗尽层“关小”一个本来导通的掺杂沟道——像捏水管。电流由多子承载、没有栅氧界面散射，噪声低；GaAs MESFET 曾是微波电路的主力，后来演化为 HEMT。', 'A JFET/MESFET has no inversion layer: the depletion of a reverse-biased junction (or Schottky contact) pinches an already-conducting doped channel — like squeezing a hose. Majority carriers, no gate-oxide interface scattering, low noise; GaAs MESFETs once ruled microwave circuits and evolved into HEMTs.'];
    },
  });

  /* ───── tft ───── */
  const TFTM = [['asi', 'a-Si:H（非晶硅）', 'a-Si:H (amorphous)'], ['igzo', 'IGZO（氧化物）', 'IGZO (oxide)'], ['ltps', 'LTPS（低温多晶硅）', 'LTPS (low-temp poly-Si)']];
  const TFTP = { asi: { mu: 0.7, ss: 0.4, vt: 1.5, ioff: 1e-12 }, igzo: { mu: 12, ss: 0.15, vt: 0.5, ioff: 1e-15 }, ltps: { mu: 90, ss: 0.25, vt: 1, ioff: 1e-12 } };
  L.define('tft', {
    params: [{ k: 'Vg', zh: '栅压 V_G', en: 'Gate V_G', min: -10, max: 20, step: 0.1, def: 10, unit: 'V' }],
    choices: [{ k: 'm', zh: '沟道材料', en: 'Channel material', opts: TFTM, def: 'igzo' }],
    model(P) {
      const p = TFTP[P.m];
      const Cox = 3.9 * eps0 / 200e-7, WL = 10;
      const I = (vg) => { const ov = vg - p.vt; const above = 0.5 * p.mu * Cox * WL * 2 * Math.max(0, ov) * 1; const sub = 1e-9 * Math.pow(10, ov / p.ss); return p.ioff + 1 / (1 / Math.max(1e-30, sub) + 1 / Math.max(1e-30, above + 1e-30)) + (ov > 0 ? above * 0 : 0); };
      return { p, I };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('底栅 TFT（显示面板像素开关）', 'Bottom-gate TFT (display pixel switch)'));
      const x0 = r.x + 30, x1 = r.x + r.w - 30, yb = r.y + 220;
      g.rect(x0 - 10, yb + 30, x1 - x0 + 20, 14, '#8fa3b8'); g.text(tr('玻璃衬底', 'glass substrate'), (x0 + x1) / 2, yb + 56, { size: 10, align: 'center', color: COL.dim });
      g.rect(x0 + 60, yb + 14, x1 - x0 - 120, 16, '#5b6573'); g.text(tr('栅', 'gate'), (x0 + x1) / 2, yb + 22, { size: 10, align: 'center' });
      g.rect(x0, yb, x1 - x0, 14, COL.ox); g.rect(x0 + 20, yb - 12, x1 - x0 - 40, 12, { asi: '#7a6a5a', igzo: '#5a7a6a', ltps: '#6a6a8a' }[P.m]);
      g.rect(x0 + 10, yb - 28, 70, 16, COL.metal); g.rect(x1 - 80, yb - 28, 70, 16, COL.metal); g.text('S', x0 + 45, yb - 20, { size: 10, align: 'center', color: '#222' }); g.text('D', x1 - 45, yb - 20, { size: 10, align: 'center', color: '#222' });
      const on = P.Vg > M.p.vt;
      for (let i = 0; i < (on ? 8 : 1); i++) { const u = (S.t * 0.04 * Math.sqrt(M.p.mu) + i / 8) % 1; g.electron(x0 + 30 + u * (x1 - x0 - 60), yb - 4, 3); }
      // pixel
      const px = r.x + r.w / 2 - 50, py = r.y + 50, lum = clamp(Math.log10(M.I(P.Vg) / M.p.ioff) / 8, 0, 1);
      g.rect(px, py, 100, 70, `rgba(255,255,255,${0.05 + 0.85 * lum})`, '#5a6a80'); g.text(tr('像素亮度（示意）', 'pixel (sketch)'), px + 50, py + 84, { size: 10, align: 'center', color: COL.dim });
      const rows = [[tr('迁移率 μ', 'mobility μ'), M.p.mu + ' cm²/V·s'], ['SS', M.p.ss * 1000 + ' mV/dec'], ['I_on / I_off', sci(M.I(20) / M.p.ioff, 1)]];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + r.h - 70 + i * 20, { color: COL.dim, size: 11.5 }); g.text(b, r.x + r.w - 16, r.y + r.h - 70 + i * 20, { align: 'right', size: 12 }); });
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [-10, 20], y: [1e-16, 1e-3], logy: true, title: tr('转移特性（三种沟道材料）', 'Transfer curves (three channel materials)'), xl: 'V_G (V)', yl: 'I_D (A)', ny: 6 });
      TFTM.forEach(([k], i) => { const p = TFTP[k]; const f = (vg) => { const ov = vg - p.vt; const above = 0.5 * p.mu * (3.9 * eps0 / 200e-7) * 10 * 2 * Math.max(0, ov); const sub = 1e-9 * Math.pow(10, ov / p.ss); return p.ioff + 1 / (1 / Math.max(1e-30, sub) + 1 / Math.max(1e-30, above + 1e-30)); }; Pl.fn(f, [COL.a3, COL.a1, COL.a2][i], k === P.m ? 2.6 : 1.3, k === P.m ? null : [4, 3]); });
      g.legend(Pl.X0 + 8, Pl.Y1 + 10, [[COL.a3, 'a-Si:H'], [COL.a1, 'IGZO'], [COL.a2, 'LTPS']]);
      Pl.dot(P.Vg, M.I(P.Vg), COL.ef);
    },
    caption(P) {
      return ['TFT 的沟道是沉积在玻璃上的薄膜，而非单晶：非晶硅缺陷态多、迁移率 <1；IGZO 的导带由金属 s 轨道球对称重叠构成，非晶也有 ~10 的迁移率且关态电流极低（适合低刷新率省电）；LTPS 迁移率高但均匀性差、成本高。每块手机屏幕都有数百万个 TFT。', 'A TFT\'s channel is a film deposited on glass, not a single crystal: amorphous Si has many defect states and μ < 1; IGZO\'s conduction band is built from spherical metal-s orbitals, so even amorphous it reaches ~10 with ultra-low off-current (great for low refresh rates); LTPS is fast but less uniform and costlier. Every phone screen holds millions of TFTs.'];
    },
  });

  L.util.drawFET = drawFET; L.util.fet = fet;
})(typeof window !== 'undefined' ? window : globalThis);
