/* 芯理 DeviceLab — labs: memory devices (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, clamp, tr } = U;
  const q = 1.602e-19;
  const sig = (x) => 1 / (1 + Math.exp(-x));

  /* ───── sram ───── */
  L.define('sram', {
    params: [
      { k: 'beta', zh: '单元比 β = W_PD/W_PG', en: 'Cell ratio β = W_PD/W_PG', min: 0.6, max: 3, step: 0.05, def: 1.8 },
      { k: 'Vdd', zh: 'V_DD', en: 'V_DD', min: 0.4, max: 1.2, step: 0.01, def: 0.9, unit: 'V' },
      { k: 'dvt', zh: 'V_T 失配 σ', en: 'V_T mismatch σ', min: 0, max: 60, step: 1, def: 20, unit: 'mV' },
    ],
    choices: [{ k: 'mode', zh: '状态', en: 'Condition', opts: [['hold', '保持（WL = 0）', 'hold (WL = 0)'], ['read', '读（WL = 1，BL 预充电）', 'read (WL = 1, BLs precharged)']] }],
    model(P) {
      const Vt = 0.3, g = 0.08 * P.Vdd / 0.9;
      // inverter VTC (logistic); in read mode the '0' node settles where the pass gate (saturated, V_GS = V_DS = V_DD − V)
      // and the pull-down (linear, V_GS = V_DD) carry the same square-law current:
      //   ½(V_DD − V − V_T)² = β[(V_DD − V_T)V − ½V²]   (β = W_PD/W_PG, equal V_T and k')
      const readV = () => { const ov = Math.max(0, P.Vdd - Vt); let lo = 0, hi = ov; for (let i = 0; i < 60; i++) { const v = (lo + hi) / 2, d = 0.5 * (ov - v) ** 2 - P.beta * (ov * v - 0.5 * v * v); d > 0 ? (lo = v) : (hi = v); } return (lo + hi) / 2; };
      const vread = P.mode === 'read' ? readV() : 0;
      const f = (vin, off) => vread + (P.Vdd - vread) * sig(-(vin - (P.Vdd / 2 + off)) / (g * 0.35));
      // SNM by Seevinck's method: rotate 45°, largest separation of the two curves in each lobe, divided by √2
      const snm = (o1, o2) => {
        const A = [], B = []; for (let i = 0; i <= 400; i++) { const t = P.Vdd * i / 400, ya = f(t, o1), xb = f(t, o2); A.push([(t - ya) / Math.SQRT2, (t + ya) / Math.SQRT2]); B.push([(xb - t) / Math.SQRT2, (xb + t) / Math.SQRT2]); }
        B.reverse();
        const interp = (arr, u) => { if (u <= arr[0][0]) return arr[0][1]; for (let i = 1; i < arr.length; i++) if (arr[i][0] >= u) { const [u0, v0] = arr[i - 1], [u1, v1] = arr[i]; return v0 + (v1 - v0) * (u - u0) / ((u1 - u0) || 1); } return arr[arr.length - 1][1]; };
        let l1 = 0, l2 = 0, u1 = 0, u2 = 0; const lo = Math.max(A[0][0], B[0][0]), hi = Math.min(A[A.length - 1][0], B[B.length - 1][0]);
        for (let i = 0; i <= 300; i++) { const u = lo + (hi - lo) * i / 300, d = interp(A, u) - interp(B, u); if (d > l1) { l1 = d; u1 = u; } if (-d > l2) { l2 = -d; u2 = u; } }
        // the limiting lobe's two curve points are opposite corners of the inscribed square (diagonal along x = y)
        const u = l1 < l2 ? u1 : u2, va = interp(A, u), vb = interp(B, u);
        const xa = (u + va) / Math.SQRT2, ya = (va - u) / Math.SQRT2, xb = (u + vb) / Math.SQRT2, yb = (vb - u) / Math.SQRT2;
        const out = new Number(Math.min(l1, l2) / Math.SQRT2); out.sq = { x: Math.min(xa, xb), y: Math.min(ya, yb) }; return out;
      };
      const sn = snm(-P.dvt * 1e-3 / 2, P.dvt * 1e-3 / 2), SNM = +sn, SNM0 = +snm(0, 0);
      return { f, SNM, SNM0, sq: sn.sq, Vt, vread };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('6T SRAM：两个交叉耦合反相器 + 两个传输管', '6T SRAM: cross-coupled inverters + two pass gates'));
      const cx = r.x + r.w / 2, cy = r.y + 150;
      const read = P.mode === 'read', Q = 1, bit = Math.sin(S.t * 0.6) > -2;
      // inverters
      const inv = (x, y, flip) => { g.ctx.strokeStyle = COL.text; g.ctx.lineWidth = 2; g.ctx.beginPath(); const s = flip ? -1 : 1; g.ctx.moveTo(x - 20 * s, y - 18); g.ctx.lineTo(x - 20 * s, y + 18); g.ctx.lineTo(x + 16 * s, y); g.ctx.closePath(); g.ctx.stroke(); g.ctx.beginPath(); g.ctx.arc(x + 20 * s, y, 4, 0, 7); g.ctx.stroke(); };
      inv(cx, cy - 36, false); inv(cx, cy + 36, true);
      g.line(cx + 24, cy - 36, cx + 70, cy - 36, COL.text, 2); g.line(cx + 70, cy - 36, cx + 70, cy + 36, COL.text, 2); g.line(cx + 70, cy + 36, cx + 20, cy + 36, COL.text, 2);
      g.line(cx - 24, cy + 36, cx - 70, cy + 36, COL.text, 2); g.line(cx - 70, cy + 36, cx - 70, cy - 36, COL.text, 2); g.line(cx - 70, cy - 36, cx - 20, cy - 36, COL.text, 2);
      g.text('Q = 1', cx + 76, cy - 16, { size: 12, color: COL.a1 }); g.text('= 0', cx - 76, cy - 16, { size: 12, color: COL.h, align: 'right' }); g.text('Q', cx - 76 - g.ctx.measureText('= 0').width - 3, cy - 16, { size: 12, color: COL.h, align: 'right', bar: true });
      // pass gates & bitlines
      const xbl = cx + 140, xblb = cx - 140;
      g.line(xbl, r.y + 40, xbl, r.y + r.h - 90, COL.metal, 2); g.line(xblb, r.y + 40, xblb, r.y + r.h - 90, COL.metal, 2);
      g.text('BL', xbl, r.y + 34, { align: 'center' }); g.text('BL', xblb, r.y + 34, { align: 'center', bar: true });
      g.line(r.x + 20, cy + 90, r.x + r.w - 20, cy + 90, read ? COL.ef : COL.dim, 2.5); g.text('WL', r.x + 24, cy + 82, { size: 11, color: read ? COL.ef : COL.dim });
      [[cx + 70, xbl], [cx - 70, xblb]].forEach(([a, b]) => { g.line(a, cy, (a + b) / 2 - 10, cy, COL.text, 2); g.rect((a + b) / 2 - 10, cy - 10, 20, 20, read ? 'rgba(255,209,102,0.3)' : 'rgba(135,150,168,0.15)', read ? COL.ef : COL.dim); g.line((a + b) / 2 + 10, cy, b, cy, COL.text, 2); g.line((a + b) / 2, cy + 10, (a + b) / 2, cy + 90, read ? COL.ef : COL.dim, 1, [2, 2]); });
      if (read) { const u = (S.t * 0.7) % 1; g.electron(xblb, r.y + 60 + u * 40, 3); g.electron(xblb + u * (cx - 70 - xblb) * 0.5, cy, 3); g.text(tr('BL̄ 经 PG→PD 放电：读出“0”', 'BL̄ discharges through PG→PD: read "0"'), cx, r.y + r.h - 70, { size: 11, align: 'center', color: COL.ef }); g.text(tr(`读干扰：Q̄ 节点被抬高到 ≈ ${(M.vread * 1000).toFixed(0)} mV（β 越大越低）`, `read disturb: Q̄ lifts to ≈ ${(M.vread * 1000).toFixed(0)} mV (lower for larger β)`), cx, r.y + r.h - 50, { size: 11, align: 'center', color: COL.h }); }
      void bit; void Q;
      g.text(tr(`静态噪声容限 SNM = ${(M.SNM * 1000).toFixed(0)} mV（无失配 ${(M.SNM0 * 1000).toFixed(0)} mV）`, `static noise margin SNM = ${(M.SNM * 1000).toFixed(0)} mV (no mismatch ${(M.SNM0 * 1000).toFixed(0)} mV)`), cx, r.y + r.h - 22, { size: 12.5, align: 'center', color: M.SNM > 0.05 * P.Vdd ? COL.a1 : COL.h });
      const side = Math.min(w - lw - 8, hh - 12), Pb = g.plot({ x: lw + 2 + (w - lw - 8 - side) / 2, y: 6, w: side, h: side }, { margin: { l: 48, r: 10, t: 28, b: 30 }, x: [0, P.Vdd], y: [0, P.Vdd], title: tr('“蝴蝶曲线”：两条 VTC 互为镜像，内切最大正方形 = SNM', 'Butterfly curve: two mirrored VTCs; the largest inscribed square = SNM'), xl: 'V_Q (V)', yl: 'V_Q̄ (V)' });
      const o1 = -P.dvt * 1e-3 / 2, o2 = P.dvt * 1e-3 / 2;
      Pb.fn((x) => M.f(x, o1), COL.a4, 2.5);
      const ys = [], xs = []; for (let i = 0; i <= 200; i++) { const y = P.Vdd * i / 200; ys.push(y); xs.push(M.f(y, o2)); } Pb.curve(xs, ys, COL.a3, 2.5);
      const s = M.SNM; if (s > 0) { g.ctx.strokeStyle = COL.ef; g.ctx.lineWidth = 1.5; const x0 = M.sq.x, y0 = M.sq.y; g.ctx.strokeRect(Pb.sx(x0), Pb.sy(y0 + s), Pb.sx(x0 + s) - Pb.sx(x0), Pb.sy(y0) - Pb.sy(y0 + s)); }
    },
    caption(P, M) {
      return [`6T SRAM 用两个交叉耦合的反相器形成双稳态锁存，只要供电就保持数据，速度最快（CPU 缓存）。读操作时字线打开，存“0”的节点被位线电荷抬高；若抬高超过反相器翻转点，数据被破坏——因此下拉管要比传输管强（β = ${P.beta}）。SNM 随 V_DD 降低、晶体管随机失配（σV_T ∝ 1/√(WL)）而减小，是 SRAM 最低工作电压与面积缩放的瓶颈（当前 ${(M.SNM * 1000).toFixed(0)} mV）。`,
        `A 6T SRAM latches data in two cross-coupled inverters: it holds as long as power is on and is the fastest memory (CPU caches). During a read the word line opens and the '0' node is pulled up by bit-line charge; if it rises past the inverter trip point the data flips — so the pull-down must be stronger than the pass gate (β = ${P.beta}). SNM shrinks with lower V_DD and random mismatch (σV_T ∝ 1/√(WL)), limiting SRAM minimum voltage and area scaling (now ${(M.SNM * 1000).toFixed(0)} mV).`];
    },
  });

  /* ───── dram ───── */
  L.define('dram', {
    params: [
      { k: 'Cs', zh: '存储电容 C_s', en: 'Storage C_s', min: 5, max: 40, step: 0.5, def: 15, unit: 'fF' },
      { k: 'Cbl', zh: '位线电容 C_BL', en: 'Bit-line C_BL', min: 20, max: 200, step: 1, def: 80, unit: 'fF' },
      { k: 'Ileak', zh: '漏电流', en: 'Leakage', min: 1e-17, max: 1e-13, def: 1e-15, unit: 'A', log: true },
    ],
    model(P) {
      const Vdd = 1.1, Vpre = Vdd / 2;
      const dV = (Vc) => (Vc - Vpre) * P.Cs / (P.Cs + P.Cbl);
      const Vcell = (t) => Math.max(Vpre * 0, Vdd - P.Ileak * t / (P.Cs * 1e-15));
      const sense = 0.05;   // sense-amp minimum (V)
      // retention: time until ΔV for a '1' drops to the sense margin
      const Vmin = Vpre + sense * (P.Cs + P.Cbl) / P.Cs;
      const readable = Vmin < Vdd, tret = readable ? (Vdd - Vmin) * P.Cs * 1e-15 / P.Ileak : 0;
      return { Vdd, Vpre, dV, Vcell, tret, Vmin, readable };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.45), ih = Math.round((hh - 18) / 2);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('1T1C：一个晶体管 + 一个电容存一位', '1T1C: one transistor + one capacitor per bit'));
      const cx = r.x + r.w / 2 - 20, top = r.y + 60;
      const phase = (S.t * 0.25) % 1, reading = phase > 0.7;
      g.line(cx + 100, top - 20, cx + 100, r.y + r.h - 100, COL.metal, 3); g.text('BL', cx + 100, top - 28, { align: 'center' });
      g.line(r.x + 20, top + 60, r.x + r.w - 20, top + 60, reading ? COL.ef : COL.dim, 2.5); g.text('WL', r.x + 24, top + 52, { size: 11, color: reading ? COL.ef : COL.dim });
      g.rect(cx + 30, top + 20, 40, 20, reading ? 'rgba(255,209,102,0.35)' : 'rgba(135,150,168,0.2)', COL.text); g.line(cx + 50, top + 40, cx + 50, top + 60, COL.dim, 1, [2, 2]); g.line(cx + 70, top + 30, cx + 100, top + 30, COL.text, 2); g.line(cx + 30, top + 30, cx, top + 30, COL.text, 2);
      g.line(cx, top + 30, cx, top + 100, COL.text, 2);
      g.line(cx - 30, top + 100, cx + 30, top + 100, COL.text, 3); g.line(cx - 30, top + 110, cx + 30, top + 110, COL.text, 3); g.line(cx, top + 110, cx, top + 140, COL.text, 2); g.line(cx - 14, top + 140, cx + 14, top + 140, COL.text, 2);
      const tNow = phase * 0.7 * Math.max(M.tret * 1.4, 1e-3), Vc = reading ? M.Vcell(Math.max(0, 0.7 * M.tret * 1.4)) : M.Vcell(tNow);
      const frac = clamp(Vc / M.Vdd, 0, 1);
      for (let i = 0; i < Math.round(frac * 10); i++) g.hole(cx - 24 + i * 5.3, top + 94, 2.4);
      if (!reading) { const u = (S.t * 2) % 1; g.hole(cx + 6, top + 100 + u * 40, 2.2, 0.6); g.text(tr('漏电 →', 'leak →'), cx + 10, top + 130, { size: 10, color: COL.dim }); }
      g.text(`C_s = ${P.Cs} fF`, cx - 40, top + 104, { size: 11, align: 'right' });
      g.text(tr(reading ? '读：电荷与位线共享 → 小信号 → 灵敏放大器放大并回写' : `存“1”后经过 ${tNow < 1 ? (tNow * 1000).toFixed(0) + ' ms' : tNow.toFixed(2) + ' s'}`, reading ? 'read: charge shares with the bit line → small signal → sense amp restores' : `after storing '1' for ${tNow < 1 ? (tNow * 1000).toFixed(0) + ' ms' : tNow.toFixed(2) + ' s'}`), r.x + r.w / 2, r.y + r.h - 76, { size: 11.5, align: 'center', color: reading ? COL.ef : COL.text });
      g.text(tr(`电荷共享信号 ΔV = (V_c − V_DD/2)·C_s/(C_s + C_BL) = ${(M.dV(M.Vdd) * 1000).toFixed(0)} mV`, `charge-sharing ΔV = (V_c − V_DD/2)·C_s/(C_s + C_BL) = ${(M.dV(M.Vdd) * 1000).toFixed(0)} mV`), r.x + r.w / 2, r.y + r.h - 46, { size: 11.5, align: 'center' });
      g.text(!M.readable ? tr('即使满电荷也读不出：ΔV < 50 mV（C_s 太小或 C_BL 太大）', 'unreadable even at full charge: ΔV < 50 mV (C_s too small or C_BL too large)') : tr(`保持时间 ≈ ${M.tret < 1 ? (M.tret * 1000).toFixed(1) + ' ms' : M.tret.toFixed(2) + ' s'}（标准刷新周期 64 ms）`, `retention ≈ ${M.tret < 1 ? (M.tret * 1000).toFixed(1) + ' ms' : M.tret.toFixed(2) + ' s'} (standard refresh 64 ms)`), r.x + r.w / 2, r.y + r.h - 22, { size: 12, align: 'center', color: M.tret > 0.064 ? COL.a1 : COL.h });
      const Pv = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, Math.max(0.2, M.tret * 1.5)], y: [0.4, Math.max(1.15, M.Vmin + 0.08)], title: tr('存储节点电压衰减 V_c(t)', 'Storage-node decay V_c(t)'), xl: 't (s)', yl: 'V_c (V)' });
      Pv.fn(M.Vcell, COL.a3, 2.5); Pv.hline(M.Vmin, COL.h, [3, 3], tr('可读下限', 'min readable')); Pv.vline(0.064, COL.a1, [3, 3], '64 ms');
      const Ps = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [5, 40], y: [0, 300], title: tr('读出信号 ΔV vs C_s（C_BL 固定）', 'Read signal ΔV vs C_s (fixed C_BL)'), xl: 'C_s (fF)', yl: 'ΔV (mV)' });
      Ps.fn((c) => (M.Vdd - M.Vpre) * c / (c + P.Cbl) * 1000, COL.a4, 2.5); Ps.hline(50, COL.h, [3, 3], tr('灵敏放大器需要 ~50 mV', 'sense amp needs ~50 mV')); Ps.dot(P.Cs, M.dV(M.Vdd) * 1000, COL.ef);
    },
    caption(P, M) {
      return ['DRAM 用电容上有无电荷表示 1/0，单元极小、密度高（主存）。但电荷会通过结漏电、亚阈值漏电和 GIDL 慢慢流失，必须每 64 ms 读出并回写（刷新）；读出本身是破坏性的电荷共享，信号只有几十到一两百 mV。缩放的难题是：面积缩小，电容却必须保持 ~10–20 fF——于是电容做成深宽比 > 50 的高圆柱，晶体管变成埋入式字线（BCAT）。',
        'DRAM stores 1/0 as charge on a capacitor — tiny cells, high density (main memory). Charge leaks away through junction, subthreshold and GIDL currents, so every row is read and rewritten every 64 ms (refresh); the read itself is destructive charge sharing yielding only tens to a couple hundred mV. The scaling problem: area shrinks but the capacitor must stay ~10–20 fF — hence pillar capacitors with aspect ratios > 50 and buried-word-line transistors (BCAT).'];
    },
  });

  /* ───── flash ───── */
  L.define('flash', {
    params: [
      { k: 'Vg', zh: '编程栅压 V_G', en: 'Program gate V_G', min: 10, max: 22, step: 0.1, def: 18, unit: 'V' },
      { k: 'tox', zh: '隧穿氧化层 t_tun', en: 'Tunnel oxide t_tun', min: 6, max: 10, step: 0.1, def: 8, unit: 'nm' },
    ],
    choices: [{ k: 'op', zh: '操作', en: 'Operation', opts: [['prog', '编程（FN 隧穿注入）', 'program (FN injection)'], ['erase', '擦除（FN 隧穿拉出）', 'erase (FN extraction)']] }],
    resetOn: ['Vg', 'tox', 'op'],
    model(P) {
      const GCR = 0.6, Cpp = 1.0;   // gate coupling ratio; normalised C_pp (fF)
      const A = 1.25e-6, B = 2.4e8;   // FN constants for SiO₂ (A/V², V/cm) per cm² ~ (Lenzlinger–Snow)
      const area = 1e-10;   // cm² (~100 nm × 100 nm)
      const Ctot = 1e-15;   // F
      const run = () => {
        let Qfg = 0, t = 1e-9; const ts = [], dVt = [];
        const sgn = P.op === 'prog' ? 1 : -1;
        if (P.op === 'erase') Qfg = -3.5 * GCR * Ctot;   // start programmed (ΔV_T ≈ +3.5 V)
        let tPrev = 0;
        for (let i = 0; i <= 160; i++) {
          t = 1e-9 * Math.pow(10, 7 * i / 160);
          const dt = t - tPrev; tPrev = t;
          const Vfg = sgn * GCR * P.Vg + Qfg / Ctot;
          const E = Math.abs(Vfg) / (P.tox * 1e-7);
          const J = A * E * E * Math.exp(-B / E);
          const dQ = -Math.sign(Vfg) * J * area * dt;
          Qfg += clamp(dQ, -Math.abs(Vfg) * Ctot, Math.abs(Vfg) * Ctot);
          ts.push(t); dVt.push(-Qfg / (GCR * Ctot));   // ΔV_T = −Q_FG/C_CG, C_CG = GCR·C_T
        }
        return { ts, dVt };
      };
      return { run, GCR };
    },
    init(S, P, M) { S.tr = M.run(); },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.5);
      const k = clamp(Math.round(((S.t * 0.2) % 1) * (S.tr.ts.length - 1)), 0, S.tr.ts.length - 1), dV = S.tr.dVt[k];
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('浮栅晶体管：电荷被绝缘层包围，断电不丢失', 'Floating-gate transistor: charge is surrounded by insulator, kept without power'));
      const x0 = r.x + 40, x1 = r.x + r.w - 40, cx = (x0 + x1) / 2, ys = r.y + r.h - 140;
      g.rect(x0, ys, x1 - x0, 80, COL.p); g.rect(x0, ys, 70, 30, COL.n); g.rect(x1 - 70, ys, 70, 30, COL.n);
      g.rect(x0 + 60, ys - 12, x1 - x0 - 120, 12, COL.ox); g.text(tr(`隧穿氧化层 ${P.tox} nm`, `tunnel oxide ${P.tox} nm`), x1 - 56, ys - 2, { size: 10, color: COL.ox });
      g.rect(x0 + 60, ys - 52, x1 - x0 - 120, 40, '#6a5a7a'); g.text(tr('浮栅 FG', 'floating gate FG'), cx, ys - 32, { align: 'center', size: 11 });
      g.rect(x0 + 60, ys - 70, x1 - x0 - 120, 18, COL.ox); g.text('ONO', x0 + 66, ys - 60, { size: 10, color: '#1a1a1a' });
      g.rect(x0 + 60, ys - 110, x1 - x0 - 120, 40, '#5b6573'); g.text(tr(`控制栅 CG  V = ${P.op === 'prog' ? '+' : '−'}${P.Vg} V`, `control gate CG  V = ${P.op === 'prog' ? '+' : '−'}${P.Vg} V`), cx, ys - 90, { align: 'center', size: 11, bold: true });
      const nE = clamp(Math.round(dV / 0.35), 0, 14);
      for (let i = 0; i < nE; i++) g.electron(x0 + 74 + i * (x1 - x0 - 148) / 13, ys - 42 + (i % 2) * 18, 3.5);
      const u = (S.t * 1.5) % 1;
      if (P.op === 'prog') g.electron(cx - 30 + 10 * Math.sin(S.t * 5), ys + 10 - u * 30, 3.5, 0.8); else g.electron(cx + 30, ys - 20 + u * 30, 3.5, 0.8);
      g.arrow(cx + 60, P.op === 'prog' ? ys + 14 : ys - 18, cx + 60, P.op === 'prog' ? ys - 18 : ys + 14, COL.ef, 1.5);
      g.text(tr('FN 隧穿', 'FN tunnelling'), cx + 66, ys - 2, { size: 10, color: COL.ef });
      g.text(tr(`V_FG = GCR·V_CG + Q_FG/C_T，GCR ≈ ${M.GCR}`, `V_FG = GCR·V_CG + Q_FG/C_T, GCR ≈ ${M.GCR}`), cx, r.y + 36, { size: 12, align: 'center' });
      g.text(tr(`阈值漂移 ΔV_T = −Q_FG/C_CG ≈ ${dV.toFixed(2)} V`, `threshold shift ΔV_T = −Q_FG/C_CG ≈ ${dV.toFixed(2)} V`), cx, r.y + r.h - 34, { size: 13, align: 'center', color: COL.ef });
      g.text(tr('读：在两个 V_T 之间加读电压，导通 = “1”（擦除），截止 = “0”（已编程）', 'read: apply a voltage between the two V_Ts; conducts = "1" (erased), off = "0" (programmed)'), cx, r.y + r.h - 12, { size: 10.5, align: 'center', color: COL.dim });
      const ih = Math.round((hh - 18) / 2);
      const Pt = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [1e-9, 1e-2], y: [-7, 7], logx: true, title: tr('ΔV_T 随时间：先快后慢（电荷屏蔽电场，自限）', 'ΔV_T vs time: fast then slow (stored charge screens the field, self-limiting)'), xl: 't (s)', yl: 'ΔV_T (V)' });
      Pt.curve(S.tr.ts, S.tr.dVt, COL.a3, 2.5); Pt.dot(S.tr.ts[k], dV, COL.ef);
      const Pi = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [0, 7], y: [1e-12, 1e-4], logy: true, title: tr('读出 I_D–V_CG：编程使曲线右移', 'Read I_D–V_CG: programming shifts the curve right'), xl: 'V_CG (V)', yl: 'I_D (A)', ny: 5 });
      const id = (v, sh) => { const x = v - 1 - sh; return 1e-5 * Math.log1p(Math.exp(x / 0.12)) ** 2 * 0.01 + 1e-12; };
      Pi.fn((v) => id(v, 0), COL.a1, 2, [5, 3]); Pi.fn((v) => id(v, Math.max(0, dV)), COL.a3, 2.5);
      g.legend(Pi.X0 + 8, Pi.Y1 + 10, [[COL.a1, tr('擦除态', 'erased'), 'dash'], [COL.a3, tr('当前', 'current')]]);
    },
    caption(P) {
      return [`闪存在控制栅与沟道之间夹一个被氧化物完全包围的浮栅。编程时在控制栅加 ~${P.Vg} V 高压，隧穿氧化层中电场 > 10 MV/cm，电子按 Fowler–Nordheim 机制 J = AE²exp(−B/E) 隧穿进入浮栅；储存电荷使 V_T 上升。由于 J 对电场指数敏感，电荷越多、电场越弱，注入自动变慢。氧化层太薄会让数据漏掉（保持 10 年需 ~8 nm），太厚则编程太慢——每次编程都会损伤氧化层，寿命约 10³–10⁵ 次。`,
        `Flash places a floating gate, fully surrounded by oxide, between the control gate and channel. Programming puts ~${P.Vg} V on the control gate; the tunnel-oxide field exceeds 10 MV/cm and electrons Fowler–Nordheim tunnel (J = AE²exp(−B/E)) onto the floating gate, raising V_T. Since J is exponential in field, injection self-limits as charge builds. Too thin an oxide leaks data (10-year retention needs ~8 nm), too thick programs too slowly — and every cycle damages the oxide, giving 10³–10⁵ cycles endurance.`];
    },
  });

  /* ───── nand_3d ───── */
  L.define('nand_3d', {
    params: [
      { k: 'layers', zh: '堆叠层数', en: 'Word-line layers', min: 24, max: 400, step: 8, def: 232 },
      { k: 'bits', zh: '每单元比特数', en: 'Bits per cell', min: 1, max: 4, step: 1, def: 3 },
    ],
    model(P) {
      const n = 2 ** P.bits, win = 6;   // V_T window (V)
      const sig = 0.18 + 0.02 * (P.layers / 100);   // distribution width grows with layer count (variability)
      const margin = win / n - 6 * sig * 0.5;
      const dens = P.layers * P.bits * 0.0105;   // Gb/mm²: fixed model coefficient 0.0105 Gb/mm² per layer·bit (232L TLC → 7.3), shown in the drawing
      return { n, sig, margin, dens, win };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.48);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('3D NAND：垂直沟道孔穿过层层叠叠的字线', '3D NAND: vertical channel holes pierce stacked word lines'));
      const nShow = clamp(Math.round(P.layers / 16), 4, 22), x0 = r.x + 40, x1 = r.x + r.w - 40, y0 = r.y + 40, y1 = r.y + r.h - 80, lh = (y1 - y0) / nShow;
      for (let i = 0; i < nShow; i++) { g.rect(x0, y0 + i * lh, x1 - x0, lh * 0.55, '#5b6573'); g.rect(x0, y0 + i * lh + lh * 0.55, x1 - x0, lh * 0.45, COL.ox); }
      const holes = 5;
      for (let j = 0; j < holes; j++) {
        const xc = x0 + (j + 0.5) * (x1 - x0) / holes, rt = 14, rb = 9;
        g.ctx.fillStyle = '#2a3340'; g.ctx.beginPath(); g.ctx.moveTo(xc - rt, y0); g.ctx.lineTo(xc + rt, y0); g.ctx.lineTo(xc + rb, y1); g.ctx.lineTo(xc - rb, y1); g.ctx.fill();
        g.ctx.strokeStyle = COL.a2; g.ctx.lineWidth = 2; g.ctx.beginPath(); g.ctx.moveTo(xc - rt + 4, y0); g.ctx.lineTo(xc - rb + 3, y1); g.ctx.moveTo(xc + rt - 4, y0); g.ctx.lineTo(xc + rb - 3, y1); g.ctx.stroke();
        const u = (S.t * 0.3 + j * 0.2) % 1; g.electron(xc, y0 + u * (y1 - y0), 2.8);
      }
      g.text(tr(`真实层数 ${P.layers}（示意 ${nShow} 层）`, `${P.layers} real layers (${nShow} drawn)`), r.x + r.w / 2, y1 + 18, { size: 11, align: 'center', color: COL.dim });
      g.text(tr('紫色：ONO 电荷俘获层（SiN 取代浮栅）', 'purple: ONO charge-trap layer (SiN replaces the floating gate)'), r.x + r.w / 2, y1 + 38, { size: 11, align: 'center', color: COL.a2 });
      g.text(tr(`面密度 ≈ ${M.dens.toFixed(1)} Gb/mm²（示意：0.0105 Gb/mm² × 层数 × 比特/单元）`, `areal density ≈ ${M.dens.toFixed(1)} Gb/mm² (illustrative: 0.0105 Gb/mm² × layers × bits/cell)`), r.x + r.w / 2, y1 + 60, { size: 11.5, align: 'center', color: COL.ef });
      const Pd = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [-3, 6], y: [0, 1.1], title: tr(`${['SLC', 'MLC', 'TLC', 'QLC'][P.bits - 1]}：${M.n} 个 V_T 态挤在同一窗口中`, `${['SLC', 'MLC', 'TLC', 'QLC'][P.bits - 1]}: ${M.n} V_T states share one window`), xl: 'V_T (V)', yl: tr('单元数（归一化）', 'cells (norm.)') });
      const cols = [COL.a4, COL.a1, COL.a3, COL.a2];
      for (let s = 0; s < M.n; s++) { const mu = s === 0 ? -2 : -0.5 + (s - 0.5) * (M.win - 0.5) / (M.n - 0.5) * 0.92; const sg = s === 0 ? 0.45 : M.sig; Pd.fn((v) => Math.exp(-((v - mu) ** 2) / (2 * sg * sg)), cols[s % 4], 2); if (s < M.n - 1) { const mu2 = -0.5 + (s + 0.5) * (M.win - 0.5) / (M.n - 0.5) * 0.92; Pd.vline((mu + mu2) / 2, COL.dim, [2, 3]); } }
      Pd.label(1.5, 1.05, tr(`每态间隔 ≈ ${(M.win / M.n * 1000).toFixed(0)} mV，分布宽 σ ≈ ${(M.sig * 1000).toFixed(0)} mV`, `spacing ≈ ${(M.win / M.n * 1000).toFixed(0)} mV, σ ≈ ${(M.sig * 1000).toFixed(0)} mV`), M.margin > 0 ? COL.text : COL.h, { align: 'center', size: 11 });
    },
    caption(P, M) {
      return [`平面 NAND 在 ~15 nm 停止缩小：相邻浮栅耦合与每个单元只剩几十个电子。3D NAND 换一个方向增长——交替沉积数百层字线/氧化物，再刻蚀深宽比 > 60 的沟道孔，沿孔壁形成 ONO 电荷俘获层和多晶硅沟道，每个“孔×层”交点就是一个单元。再配合每单元存多位（TLC/QLC），需要把阈值电压窗口切成 ${M.n} 份，读写更慢、寿命更短。`,
        `Planar NAND stopped near 15 nm: neighbouring floating gates coupled and each cell held only a few dozen electrons. 3D NAND grows upward instead — hundreds of alternating word-line/oxide layers, channel holes etched at aspect ratios > 60, an ONO charge-trap layer and poly-Si channel lining each hole; every hole × layer crossing is a cell. Storing several bits per cell (TLC/QLC) means slicing the V_T window into ${M.n} states, slowing reads/writes and reducing endurance.`];
    },
  });

  /* ───── fefet ───── */
  L.define('fefet', {
    params: [
      { k: 'Vg', zh: '栅压脉冲幅度', en: 'Gate pulse amplitude', min: 0, max: 5, step: 0.05, def: 3.5, unit: 'V' },
    ],
    model(P) {
      const Ec = 1.2, Ps = 20, Pr = 18;   // effective coercive voltage (V), µC/cm²
      const branch = (v, up) => Ps * Math.tanh((v + (up ? -Ec : Ec)) / 0.6);
      return { Ec, Ps, Pr, branch };
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.42);
      const ph = (S.t * 0.25) % 1, v = P.Vg * Math.sin(ph * 2 * Math.PI), up = Math.cos(ph * 2 * Math.PI) > 0;
      const pol = P.Vg > M.Ec ? M.branch(v, up) : M.Pr * Math.tanh(0) + M.branch(v, true) * 0.15;
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('铁电 HfZrO₂ 栅介质：极化方向记住 0/1', 'Ferroelectric HfZrO₂ gate: polarisation direction stores 0/1'));
      const cx = r.x + r.w / 2, yf = r.y + 120;
      g.rect(cx - 120, yf - 40, 240, 30, '#5b6573'); g.text(tr(`栅 V = ${v.toFixed(2)} V`, `gate V = ${v.toFixed(2)} V`), cx, yf - 25, { align: 'center', size: 11 });
      g.rect(cx - 120, yf - 10, 240, 50, 'rgba(126,231,135,0.25)');
      const pn = clamp(pol / M.Ps, -1, 1);
      for (let i = 0; i < 8; i++) { const x = cx - 105 + i * 30; g.arrow(x, yf + 15 + 14 * pn, x, yf + 15 - 14 * pn, pn > 0 ? COL.a1 : COL.h, 2); const ox = x + 8, oy = yf + 15 - 8 * pn; g.ctx.fillStyle = '#ffffff'; g.ctx.beginPath(); g.ctx.arc(ox, oy, 2.5, 0, 7); g.ctx.fill(); }
      g.text('HZO', cx + 128, yf + 18, { size: 11, color: COL.a1 });
      g.rect(cx - 160, yf + 40, 320, 60, COL.p); g.rect(cx - 160, yf + 40, 60, 24, COL.n); g.rect(cx + 100, yf + 40, 60, 24, COL.n);
      if (pn > 0.2) for (let i = 0; i < 8; i++) g.electron(cx - 90 + i * 25, yf + 46, 3); else if (pn < -0.2) for (let i = 0; i < 6; i++) g.hole(cx - 80 + i * 30, yf + 50, 3);
      g.text(pn > 0 ? tr('极化向下 → 吸引电子 → 低 V_T（“1”）', 'polarisation down → attracts electrons → low V_T ("1")') : tr('极化向上 → 排斥电子 → 高 V_T（“0”）', 'polarisation up → repels electrons → high V_T ("0")'), cx, yf + 130, { size: 11.5, align: 'center', color: pn > 0 ? COL.a1 : COL.h });
      g.text(tr(`存储窗口 MW ≈ 2E_c·t_FE ≈ ${(2 * M.Ec * 0.9).toFixed(1)} V（示意）`, `memory window MW ≈ 2E_c·t_FE ≈ ${(2 * M.Ec * 0.9).toFixed(1)} V (illustrative)`), cx, r.y + r.h - 46, { size: 12, align: 'center', color: COL.ef });
      g.text(tr('写入只需电场，不需电流 → 能耗 fJ 级；非易失', 'writing needs field, not current → fJ energy; non-volatile'), cx, r.y + r.h - 22, { size: 11, align: 'center', color: COL.dim });
      const ih = Math.round((hh - 18) / 2);
      const Pp = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [-5, 5], y: [-25, 25], title: tr('P–V 电滞回线', 'P–V hysteresis loop'), xl: 'V (V)', yl: 'P (µC/cm²)', zeroX: true, zeroY: true });
      Pp.fn((x) => M.branch(x, true), COL.a1, 2); Pp.fn((x) => M.branch(x, false), COL.a3, 2); Pp.dot(v, pol, COL.ef);
      Pp.vline(M.Ec, COL.dim, [2, 3], '+V_c'); Pp.vline(-M.Ec, COL.dim, [2, 3], '−V_c');
      const Pi = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [-1, 3], y: [1e-12, 1e-4], logy: true, title: tr('两种极化态下的 I_D–V_G', 'I_D–V_G for the two polarisation states'), xl: 'V_G (V)', yl: 'I_D (A)', ny: 5 });
      const id = (vg, vt) => 1e-12 + 1e-5 * Math.log1p(Math.exp((vg - vt) / 0.1)) ** 2 * 0.01;
      Pi.fn((x) => id(x, 0.2), COL.a1, pn > 0 ? 2.5 : 1.3); Pi.fn((x) => id(x, 0.2 + 2 * M.Ec * 0.9), COL.h, pn < 0 ? 2.5 : 1.3);
      g.legend(Pi.X0 + 8, Pi.Y1 + 10, [[COL.a1, tr('低 V_T “1”', 'low V_T "1"')], [COL.h, tr('高 V_T “0”', 'high V_T "0"')]]);
    },
    caption(P, M) {
      return [`2011 年 Böscke 等报道 SiO₂ 掺杂的 HfO₂ 薄膜（~10 nm）具有铁电性，随后 Hf₀.₅Zr₀.₅O₂（HZO）等体系相继出现。这些薄膜与 CMOS 工艺兼容，使 FeFET 重新受到关注。铁电层的剩余极化 P_r 在断电后保持，方向决定沟道是否被吸引出电子，相当于平移 V_T。写入脉冲需超过矫顽电压（当前幅度 ${P.Vg} V ${P.Vg > M.Ec ? '> V_c：可翻转' : '< V_c：无法翻转'}）。挑战：耐久性（界面层击穿、唤醒/疲劳效应）与小尺寸下的畴涨落。`,
        `In 2011 Böscke et al. reported ferroelectricity in ~10 nm SiO₂-doped HfO₂ films, and Hf₀.₅Zr₀.₅O₂ (HZO) and other systems followed. These films are CMOS-compatible, which revived FeFETs. The remanent polarisation P_r persists without power and its direction decides whether electrons are drawn into the channel — a V_T shift. A write pulse must exceed the coercive voltage (now ${P.Vg} V ${P.Vg > M.Ec ? '> V_c: switches' : '< V_c: cannot switch'}). Challenges: endurance (interfacial-layer breakdown, wake-up/fatigue) and domain variability at small size.`];
    },
  });

  /* ───── rram_pcm ───── */
  L.define('rram_pcm', {
    params: [{ k: 'Vmax', zh: '扫描电压幅度', en: 'Sweep amplitude', min: 0.5, max: 2, step: 0.02, def: 1.5, unit: 'V' }],
    choices: [{ k: 'dev', zh: '器件', en: 'Device', opts: [['rram', 'RRAM（氧空位导电丝）', 'RRAM (oxygen-vacancy filament)'], ['pcm', 'PCM（相变 GST）', 'PCM (phase-change GST)']] }],
    model(P) {
      const Vset = P.dev === 'rram' ? 0.9 : 1.1, Vreset = P.dev === 'rram' ? -0.8 : 0;
      const Ron = 2e3, Roff = P.dev === 'rram' ? 1e5 : 1e6;
      return { Vset, Vreset, Ron, Roff };
    },
    init(S) { S.state = 0; S.prevV = 0; S.trace = []; },
    step(S, dt, P, M) {
      const ph = (S.t * 0.2) % 1;
      let V; if (P.dev === 'rram') V = P.Vmax * Math.sin(ph * 2 * Math.PI); else V = ph < 0.5 ? P.Vmax * Math.sin(ph * 2 * Math.PI) : (ph < 0.55 ? 2.2 : 0);
      if (P.dev === 'rram') { if (V > M.Vset) S.state = 1; if (V < M.Vreset) S.state = 0; }
      else { if (V > M.Vset && V < 2) S.state = 1; if (V >= 2) S.state = 0; }
      const R = S.state ? M.Ron : M.Roff; let I = V / R; if (S.state && P.dev === 'rram') I = Math.min(I, 1e-4);   // compliance
      S.trace.push([V, Math.abs(I)]); if (S.trace.length > 400) S.trace.shift();
      S.V = V; S.I = I; S.ph = ph;
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.45);
      const on = S.state === 1, rram = P.dev === 'rram';
      const r = g.panel(6, 6, lw - 8, hh - 12, rram ? tr('HfOₓ 中氧空位导电丝的形成与断裂', 'Oxygen-vacancy filament in HfOₓ') : tr('相变存储：GST 晶态 ↔ 非晶态', 'Phase change: GST crystalline ↔ amorphous'));
      const cx = r.x + r.w / 2, yt = r.y + 70, yb = r.y + r.h - 110;
      g.rect(cx - 110, yt - 30, 220, 30, COL.metal); g.rect(cx - 110, yb, 220, 30, COL.metal); g.text(tr('顶电极', 'top electrode'), cx, yt - 15, { align: 'center', size: 11, color: '#1a1a1a' }); g.text(tr('底电极', 'bottom electrode'), cx, yb + 15, { align: 'center', size: 11, color: '#1a1a1a' });
      if (rram) {
        g.rect(cx - 110, yt, 220, yb - yt, 'rgba(199,164,107,0.25)');
        for (let i = 0; i < 40; i++) { const x = cx - 100 + ((i * 47) % 200), y = yt + 6 + ((i * 31) % 100) / 100 * (yb - yt - 12); g.ctx.strokeStyle = 'rgba(255,255,255,0.25)'; g.ctx.strokeRect(x - 2, y - 2, 4, 4); }
        const top = on ? 0 : 0.45; const fw = 10;
        g.ctx.fillStyle = 'rgba(255,209,102,0.7)'; g.ctx.beginPath(); g.ctx.moveTo(cx - fw * 1.6, yb); g.ctx.lineTo(cx + fw * 1.6, yb); g.ctx.lineTo(cx + fw * 0.6, yt + (yb - yt) * top); g.ctx.lineTo(cx - fw * 0.6, yt + (yb - yt) * top); g.ctx.fill();
        if (on) for (let i = 0; i < 4; i++) g.electron(cx, yt + ((S.t * 0.8 + i / 4) % 1) * (yb - yt), 3);
        g.text(on ? tr('导电丝连通：低阻 LRS', 'filament connected: low-resistance state') : tr('导电丝断开（间隙）：高阻 HRS', 'filament ruptured (gap): high-resistance state'), cx, yb + 52, { size: 12, align: 'center', color: on ? COL.a1 : COL.h });
      } else {
        g.rect(cx - 110, yt, 220, yb - yt, on ? 'rgba(126,231,135,0.25)' : 'rgba(126,231,135,0.1)');
        const mush = 60; g.rect(cx - 12, yb - 30, 24, 30, '#c0c8d0'); g.text(tr('加热电极', 'heater'), cx + 16, yb - 14, { size: 9, color: COL.dim });
        for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const x = cx - mush + i * 15, y = yb - 34 - j * 14; const d = Math.hypot(x - cx, (y - yb) * 1.5); if (d > mush) continue; const jit = on ? 0 : ((i * 7 + j * 13) % 5 - 2) * 2.2; g.ctx.fillStyle = on ? COL.a1 : COL.a3; g.ctx.beginPath(); g.ctx.arc(x + jit, y - jit * 0.7, 3, 0, 7); g.ctx.fill(); }
        g.text(on ? tr('晶态（有序）：低阻 SET', 'crystalline (ordered): low R, SET') : tr('非晶态“蘑菇”（无序）：高阻 RESET', 'amorphous "mushroom" (disordered): high R, RESET'), cx, yb + 52, { size: 12, align: 'center', color: on ? COL.a1 : COL.a3 });
        g.text(tr('SET：中等长脉冲加热至结晶温度 ~150–400 °C；RESET：短强脉冲熔化 >600 °C 后淬火', 'SET: longer moderate pulse to ~150–400 °C crystallises; RESET: short strong pulse melts (>600 °C) then quenches'), r.x + 14, yb + 70, { size: 10, color: COL.dim, maxW: r.w - 28 });
      }
      g.text(`V = ${(S.V || 0).toFixed(2)} V,  R = ${sci(on ? M.Ron : M.Roff, 2)} Ω`, cx, r.y + 34, { size: 12, align: 'center', color: COL.ef });
      const Pi = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: hh - 12 }, { x: [-2.1, 2.3], y: [1e-7, 1e-3], logy: true, title: rram ? tr('双极 I–V（限流 100 µA）', 'Bipolar I–V (100 µA compliance)') : tr('PCM I–V：阈值开关 / 熔化', 'PCM I–V: threshold switch / melt'), xl: 'V (V)', yl: '|I| (A)', ny: 5 });
      if (S.trace.length > 1) Pi.curve(S.trace.map((p) => p[0]), S.trace.map((p) => Math.max(1e-7, p[1])), COL.a3, 2);
      if (S.V != null) Pi.dot(S.V, Math.max(1e-7, Math.abs(S.I)), COL.ef);
      Pi.vline(M.Vset, COL.a1, [3, 3], 'V_SET'); if (rram) Pi.vline(M.Vreset, COL.h, [3, 3], 'V_RESET');
    },
    caption(P) {
      return P.dev === 'rram'
        ? ['RRAM 是两端“忆阻器”：在电场下，氧化物（HfOₓ、TaOₓ）中的氧离子迁移，留下的氧空位连成纳米尺度导电丝（SET，低阻）；反向电压使氧离子回填、导电丝断开（RESET，高阻）。结构简单、可三维交叉阵列，也是存内计算/类脑突触候选，但导电丝的随机性带来较大的器件波动。', 'RRAM is a two-terminal "memristor": under field, oxygen ions in an oxide (HfOₓ, TaOₓ) migrate and the vacancies left behind link into a nanoscale conductive filament (SET, low R); reverse bias drives ions back and ruptures it (RESET, high R). Simple and stackable into 3-D crosspoints, a candidate for in-memory computing and synapses, but filament randomness causes large variability.']
        : ['PCM 利用 Ge₂Sb₂Te₅ 等硫系材料的晶态（电阻低）与非晶态（电阻高 100–1000 倍）。RESET 用短而强的电流脉冲把一小块熔化，快速冷却“冻结”成非晶；SET 用较长的中等脉冲加热到结晶温度以上让其重新结晶。非晶态有阈值开关效应，使 SET 无需极高电压。Intel/美光 3D XPoint（Optane）曾量产；存在电阻漂移与 RESET 电流大的问题。', 'PCM uses chalcogenides such as Ge₂Sb₂Te₅: crystalline (low R) vs amorphous (100–1000× higher R). RESET melts a small volume with a short strong pulse and quenches it amorphous; SET heats it above the crystallisation temperature with a longer moderate pulse. Threshold switching in the amorphous phase lets SET work at modest voltage. Intel/Micron 3D XPoint (Optane) shipped it; resistance drift and high RESET current are issues.'];
    },
  });

  /* ───── mram ───── */
  L.define('mram', {
    params: [
      { k: 'TMR', zh: '隧穿磁阻比 TMR', en: 'Tunnel magnetoresistance TMR', min: 20, max: 300, step: 5, def: 150, unit: '%' },
      { k: 'J', zh: '写入电流密度', en: 'Write current density', min: 0, max: 3, step: 0.02, def: 1.5, unit: 'MA/cm²' },
      { k: 'delta', zh: '热稳定因子 Δ = E_b/kT', en: 'Thermal stability Δ = E_b/kT', min: 30, max: 90, step: 1, def: 60 },
    ],
    resetOn: ['J', 'delta'],
    model(P) {
      const Jc0 = 1.0;   // MA/cm² critical current at 0 K-like
      const tsw = P.J > Jc0 ? 2 / (P.J / Jc0 - 1) : Infinity;   // ns, precessional regime τ ∝ 1/(J/Jc0 − 1)
      const tret = 1e-9 * Math.exp(P.delta);   // s, Néel–Arrhenius τ = τ₀e^Δ
      const Rp = 5e3, Rap = Rp * (1 + P.TMR / 100);
      return { Jc0, tsw, tret, Rp, Rap };
    },
    init(S) { S.ang = 0; S.phi = 0; S.done = false; },
    step(S, dt, P, M) {
      if (P.J > M.Jc0) { const rate = 1 / Math.max(M.tsw, 0.1); S.ang = Math.min(Math.PI, S.ang + dt * rate * 1.2 * (0.15 + Math.sin(S.ang) + 0.05)); S.phi += dt * 14; if (S.ang >= Math.PI) S.done = true; }
      else { S.ang = Math.max(0, S.ang - dt); S.phi += dt * 8; }
      if (S.done && S.t % 6 > 5.9) { S.ang = 0; S.done = false; }
    },
    draw(g, S, P, M) {
      const w = g.w, hh = g.h, lw = Math.round(w * 0.45);
      const r = g.panel(6, 6, lw - 8, hh - 12, tr('磁隧道结 MTJ：自由层 / MgO 隧穿势垒 / 参考层', 'MTJ: free layer / MgO tunnel barrier / reference layer'));
      const cx = r.x + r.w / 2, y0 = r.y + 70;
      g.rect(cx - 90, y0, 180, 40, '#4e7fb8'); g.rect(cx - 90, y0 + 40, 180, 14, COL.ox); g.rect(cx - 90, y0 + 54, 180, 40, '#7a6a8a');
      g.text(tr('自由层 CoFeB', 'free layer CoFeB'), cx + 100, y0 + 20, { size: 11 }); g.text('MgO', cx + 100, y0 + 48, { size: 11, color: COL.ox }); g.text(tr('参考层（钉扎）', 'reference (pinned)'), cx + 100, y0 + 74, { size: 11 });
      g.arrow(cx, y0 + 88, cx, y0 + 60, COL.a3, 3);
      const mz = Math.cos(S.ang), mx = Math.sin(S.ang) * Math.cos(S.phi);
      g.arrow(cx - mx * 14, y0 + 20 + mz * 14, cx + mx * 14, y0 + 20 - mz * 14, mz > 0 ? COL.a3 : COL.a4, 3);
      g.ctx.strokeStyle = 'rgba(255,255,255,0.2)'; g.ctx.beginPath(); g.ctx.ellipse(cx, y0 + 20 - mz * 14, Math.abs(Math.sin(S.ang)) * 14 + 0.1, 4, 0, 0, 7); g.ctx.stroke();
      const par = mz > 0;
      g.text(par ? tr('平行 P：低阻 “0”', 'parallel P: low R "0"') : tr('反平行 AP：高阻 “1”', 'antiparallel AP: high R "1"'), cx, y0 + 120, { size: 13, align: 'center', bold: true, color: par ? COL.a3 : COL.a4 });
      if (P.J > 0) for (let i = 0; i < 5; i++) { const u = (S.t * 0.8 + i / 5) % 1; g.electron(cx - 60 + i * 30, y0 + 94 - u * 94, 2.6); }
      g.text(tr('自旋极化电流把角动量转移给自由层（STT）', 'spin-polarised current transfers angular momentum to the free layer (STT)'), cx, y0 + 148, { size: 11, align: 'center', color: COL.dim });
      const rows = [['R_P', sci(M.Rp, 2) + ' Ω'], ['R_AP', sci(M.Rap, 2) + ' Ω'], [tr('翻转时间', 'switching time'), isFinite(M.tsw) ? M.tsw.toFixed(1) + ' ns' : tr('不翻转（J < J_c0）', 'no switch (J < J_c0)')], [tr('数据保持 τ₀e^Δ', 'retention τ₀e^Δ'), M.tret > 3.15e7 ? (M.tret / 3.15e7).toPrecision(2) + tr(' 年', ' yr') : sci(M.tret, 2) + ' s']];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 30, r.y + r.h - 110 + i * 24, { size: 12, color: COL.dim }); g.text(b, r.x + r.w - 30, r.y + r.h - 110 + i * 24, { size: 12.5, align: 'right' }); });
      const ih = Math.round((hh - 18) / 2);
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [-1, 1], y: [0, 16], title: tr('R–H 回线：TMR = (R_AP − R_P)/R_P', 'R–H loop: TMR = (R_AP − R_P)/R_P'), xl: tr('磁场 H（归一化）', 'field H (norm.)'), yl: 'R (kΩ)' });
      Pr.fn((h) => (h < 0.4 ? M.Rap : M.Rp) / 1e3, COL.a4, 2); Pr.fn((h) => (h > -0.4 ? M.Rp : M.Rap) / 1e3, COL.a3, 2, [5, 3]);
      const Pt = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: hh - ih - 18 }, { x: [1.02, 3], y: [0.5, 200], logy: true, title: tr('STT 翻转时间 τ ∝ 1/(J/J_c0 − 1)', 'STT switching time τ ∝ 1/(J/J_c0 − 1)'), xl: 'J (MA/cm²)', yl: 'τ (ns)' });
      Pt.fn((j) => 2 / (j / M.Jc0 - 1), COL.a2, 2.5); if (isFinite(M.tsw)) Pt.dot(P.J, M.tsw, COL.ef);
    },
    caption(P, M) {
      return [`MRAM 用磁化方向存数据：MgO 势垒两侧磁化平行时电子容易隧穿（低阻），反平行时难（高阻），TMR 可达 100–300%。STT 写入：自旋极化电流对自由层施加力矩，超过临界电流 J_c0 后磁矩进动并翻转。热稳定因子 Δ ≥ 60 才能保存 10 年（当前 Δ = ${P.delta}）；但 Δ 越大写入电流越大——能耗与保持时间的折中。非易失、近乎无限次擦写、速度接近 SRAM，已作为嵌入式存储（eMRAM）量产。`,
        `MRAM stores data in magnetisation: with the layers either side of MgO parallel, electrons tunnel easily (low R); antiparallel, they don't (high R), with TMR of 100–300%. STT writing: a spin-polarised current exerts torque on the free layer; above J_c0 the moment precesses and flips. Δ ≥ 60 is needed for 10-year retention (now Δ = ${P.delta}), but larger Δ needs more write current — the energy/retention trade-off. Non-volatile, nearly unlimited endurance and near-SRAM speed; in production as embedded MRAM.`];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
