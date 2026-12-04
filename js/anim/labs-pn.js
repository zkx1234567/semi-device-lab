/* 芯理 DeviceLab — labs: PN junctions, diodes, metal–semiconductor & heterojunctions (Claude). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, eng, clamp, tr } = U;
  const D = () => root.DevPhys;
  const KT = (T) => 8.617333e-5 * T;
  const um = (x) => x * 1e4;

  const MAT = { k: 'mat', zh: '材料', en: 'Material', opts: [['si', 'Si', 'Si'], ['ge', 'Ge', 'Ge'], ['gaas', 'GaAs', 'GaAs']] };
  const NA = (def) => ({ k: 'Na', zh: 'p 区受主 N_A', en: 'p-side N_A', min: 1e14, max: 1e19, def: def || 1e17, unit: 'cm⁻³', log: true });
  const ND = (def) => ({ k: 'Nd', zh: 'n 区施主 N_D', en: 'n-side N_D', min: 1e14, max: 1e19, def: def || 1e16, unit: 'cm⁻³', log: true });

  /* profile restricted to a display window around the junction, x in µm */
  function pnWin(o, span) {
    const pr = D().pn.profile(Object.assign({ npts: 400, taun: 1e-7, taup: 1e-7 }, o));
    // near/above flat band W → 0: keep a minimum window so the plot stays meaningful
    const W = Math.max(pr.W, 0.05e-4), a = -pr.xp - (span || 1.4) * W, b = pr.xn + (span || 1.4) * W;
    const keep = [];
    pr.x.forEach((x, i) => { if (x >= a && x <= b) keep.push(i); });
    if (keep.length < 2) { let k = 0; pr.x.forEach((x, i) => { if (Math.abs(x) < Math.abs(pr.x[k])) k = i; }); keep.push(Math.max(0, k - 1), Math.min(pr.x.length - 1, k + 1)); }
    const pick = (arr) => keep.map((i) => arr[i]);
    const out = { raw: pr, a: um(a), b: um(b), W: pr.W, xp: pr.xp, xn: pr.xn, Vbi: pr.Vbi, Emax: pr.Emax };
    ['rho', 'E', 'V', 'Ec', 'Ev', 'Ei', 'EFn', 'EFp', 'n', 'p'].forEach((k) => { out[k] = pick(pr[k]); });
    out.x = pick(pr.x).map(um);
    // pad window edges with flat bulk values so the curves reach the frame
    const first = keep[0], last = keep[keep.length - 1];
    out.x.unshift(um(a)); out.x.push(um(b));
    ['rho', 'E', 'V', 'Ec', 'Ev', 'Ei', 'EFn', 'EFp', 'n', 'p'].forEach((k) => { out[k].unshift(pr[k][first]); out[k].push(pr[k][last]); });
    return out;
  }

  /* cross-section with ions in the SCR and mobile carriers in the neutral regions */
  function pnSection(g, r, pw, S, o) {
    o = o || {};
    const sx = (x) => r.x + ((x - pw.a) / (pw.b - pw.a)) * r.w;
    const x0 = sx(0), xl = sx(-um(pw.xp)), xr = sx(um(pw.xn));
    g.rect(r.x, r.y, x0 - r.x, r.h, COL.p); g.rect(x0, r.y, r.x + r.w - x0, r.h, COL.n);
    g.rect(xl, r.y, xr - xl, r.h, 'rgba(255,255,255,0.07)');
    g.line(xl, r.y, xl, r.y + r.h, 'rgba(255,255,255,0.45)', 1, [4, 3]); g.line(xr, r.y, xr, r.y + r.h, 'rgba(255,255,255,0.45)', 1, [4, 3]);
    g.text('p', r.x + 10, r.y + 12, { bold: true, color: '#ffb3b3' }); g.text('n', r.x + r.w - 10, r.y + 12, { bold: true, color: '#b3d4ff', align: 'right' });
    const rows = 4, dy = r.h / (rows + 1);
    // ions: count proportional to doping × width so charge balance Na·xp = Nd·xn is visible
    const nIon = (w) => clamp(Math.round(w / 9), 1, 40);
    for (let j = 1; j <= rows; j++) {
      const y = r.y + j * dy;
      const na = nIon(x0 - xl), nd = nIon(xr - x0);
      for (let i = 0; i < na; i++) g.ion(xl + (i + 0.5) * (x0 - xl) / na, y, -1, 3.5);
      for (let i = 0; i < nd; i++) g.ion(x0 + (i + 0.5) * (xr - x0) / nd, y, 1, 3.5);
    }
    // mobile carriers in neutral regions (positions stored in S.car)
    if (!S.car) { S.car = []; for (let i = 0; i < 60; i++) S.car.push({ side: i % 2 ? 'n' : 'p', u: S.R(), v: S.R(), ph: S.R() * 6 }); }
    S.car.forEach((c) => {
      const jig = 3 * Math.sin(S.t * 3 + c.ph);
      if (c.side === 'p') { const x = r.x + 6 + c.u * Math.max(0, xl - r.x - 12); g.hole(x + jig, r.y + 8 + c.v * (r.h - 16), 3.5); }
      else { const x = xr + 6 + c.u * Math.max(0, r.x + r.w - xr - 12); g.electron(x - jig, r.y + 8 + c.v * (r.h - 16), 3.5); }
    });
    if (o.minority) o.minority(sx);
    return sx;
  }

  /* ───── pn_equilibrium ───── */
  L.define('pn_equilibrium', {
    params: [NA(), ND(), { k: 'T', zh: '温度 T', en: 'Temperature T', min: 200, max: 500, step: 5, def: 300, unit: 'K' }],
    choices: [MAT],
    model(P) { return { pw: pnWin({ mat: P.mat, T: P.T, Na: P.Na, Nd: P.Nd, Va: 0 }), ni: D().ni(P.mat, P.T) }; },
    init(S) { S.jump = []; S.cool = 0; },
    step(S, dt, P, M) {
      S.cool -= dt;
      if (S.cool < 0) { S.cool = 0.35; S.jump.push({ e: S.R() < 0.5, t: 0, y: 0.15 + S.R() * 0.7, back: S.R() < 0.85 }); }
      S.jump.forEach((j) => { j.t += dt; }); S.jump = S.jump.filter((j) => j.t < 2);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, pw = M.pw;
      const top = g.panel(6, 6, w - 12, 128, tr('PN 结剖面：空间电荷区（耗尽区）只剩电离杂质', 'PN cross-section: the space-charge (depletion) region holds only ionised dopants'));
      const r = { x: top.x + 10, y: top.y + 22, w: top.w - 20, h: top.h - 30 };
      const sx = pnSection(g, r, pw, S);
      // carriers trying to diffuse across and being swept back by the field
      S.jump.forEach((j) => {
        const u = j.t / 2, y = r.y + j.y * r.h, x0 = sx(0), xl = sx(-um(pw.xp)), xr = sx(um(pw.xn));
        const go = u < 0.5 ? u / 0.5 : j.back ? 1 - (u - 0.5) / 0.5 : 1 + (u - 0.5) / 0.5 * 0.5;
        if (j.e) g.electron(xr + 8 - go * (xr - xl + 4), y, 4); else g.hole(xl - 8 + go * (xr - xl + 4), y, 4);
        void x0;
      });
      const yF = r.y + r.h - 12;   // field arrow inside the cross-section, clear of the panel title
      g.arrow(sx(um(pw.xn)) - 6, yF, sx(-um(pw.xp)) + 6, yF, COL.field, 1.5, 6);
      g.text('ℰ', (sx(um(pw.xn)) + sx(-um(pw.xp))) / 2, yF - 9, { color: COL.field, align: 'center', size: 11, bg: 'rgba(15,20,27,0.7)' });
      // band diagram
      const by = top.y + top.h + 6, bh = h - by - 6, bw = Math.round(w * 0.56);
      const Pb = U.bandDiagram(g, { x: 6, y: by, w: bw - 6, h: bh }, pw.x, { Ec: pw.Ec, Ev: pw.Ev, EF: pw.EFn, Ei: pw.Ei }, { title: tr('能带图：E_F 处处水平（平衡）', 'Band diagram: E_F flat everywhere (equilibrium)'), xl: 'x (µm)' });
      const xa = pw.x[2], ya = pw.Ec[2], yb = pw.Ec[pw.Ec.length - 3];
      g.arrow(Pb.sx(xa) + 30, Pb.sy(yb), Pb.sx(xa) + 30, Pb.sy(ya), COL.a1, 1.5, 6);
      g.text(`qV_bi = ${pw.Vbi.toFixed(3)} eV`, Pb.sx(xa) + 36, (Pb.sy(ya) + Pb.sy(yb)) / 2, { color: COL.a1, size: 12 });
      // rho, E, V stack
      const sw = w - bw - 6, sh = Math.floor((bh - 8) / 3);
      const Pr = g.plot({ x: bw + 2, y: by, w: sw - 2, h: sh }, { x: [pw.a, pw.b], y: [-1.15, 1.15], title: 'ρ(x)', yticks: false, margin: { l: 22, b: 14 }, xticks: false, zeroY: true });
      const rmax = Math.max(...pw.rho.map(Math.abs)) || 1;
      Pr.fill(pw.x, pw.rho.map((v) => v / rmax), 0, 'rgba(255,255,255,0.2)'); Pr.curve(pw.x, pw.rho.map((v) => v / rmax), COL.text, 1.5);
      Pr.label(-um(pw.xp) / 2, -0.7, '−qN_A', COL.acceptor, { align: 'center', size: 10 }); Pr.label(um(pw.xn) / 2, 0.7, '+qN_D', COL.donor, { align: 'center', size: 10 });
      const Pe = g.plot({ x: bw + 2, y: by + sh + 4, w: sw - 2, h: sh }, { x: [pw.a, pw.b], y: [-1.15, 0.15], title: `ℰ(x)   |ℰ|max = ${sci(pw.Emax, 2)} V/cm`, yticks: false, margin: { l: 22, b: 14 }, xticks: false });
      Pe.fill(pw.x, pw.E.map((v) => v / pw.Emax), 0, 'rgba(199,146,234,0.25)'); Pe.curve(pw.x, pw.E.map((v) => v / pw.Emax), COL.field, 1.8);
      const Pv = g.plot({ x: bw + 2, y: by + 2 * sh + 8, w: sw - 2, h: bh - 2 * sh - 8 }, { x: [pw.a, pw.b], y: [-0.1, 1.1], title: 'V(x)', yticks: false, xl: 'x (µm)', margin: { l: 22, b: 28 } });
      Pv.curve(pw.x, pw.V.map((v) => v / pw.Vbi), COL.a1, 2);
    },
    caption(P, M) {
      const pw = M.pw;
      return [`V_bi = (kT/q)ln(N_AN_D/nᵢ²) = ${pw.Vbi.toFixed(3)} V；W = ${(pw.W * 1e4).toFixed(3)} µm（p 侧 ${(pw.xp * 1e4).toFixed(3)}、n 侧 ${(pw.xn * 1e4).toFixed(3)} µm，N_A·x_p = N_D·x_n：耗尽区主要伸向轻掺杂一侧）。扩散流被内建电场驱动的漂移流精确抵消。`,
        `V_bi = (kT/q)ln(N_AN_D/nᵢ²) = ${pw.Vbi.toFixed(3)} V; W = ${(pw.W * 1e4).toFixed(3)} µm (p side ${(pw.xp * 1e4).toFixed(3)}, n side ${(pw.xn * 1e4).toFixed(3)} µm; N_A·x_p = N_D·x_n, so depletion extends into the lighter side). Diffusion is exactly balanced by drift in the built-in field.`];
    },
  });

  /* ───── pn_iv ───── */
  const ivSweep = (o, a, b, n) => { const V = [], J = []; for (let i = 0; i <= (n || 160); i++) { const v = a + (b - a) * i / (n || 160); V.push(v); J.push(D().pn.iv(Object.assign({}, o, { V: v }))); } return { V, J }; };
  L.define('pn_iv', {
    params: [
      { k: 'V', zh: '外加电压 V', en: 'Applied voltage V', min: -2, max: 0.8, step: 0.005, def: 0.55, unit: 'V' },
      NA(1e17), ND(1e16),
      { k: 'tau', zh: '少子寿命 τ', en: 'Minority lifetime τ', min: 1e-9, max: 1e-4, def: 1e-6, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
    ],
    choices: [MAT],
    model(P) {
      const o = { mat: P.mat, Na: P.Na, Nd: P.Nd, taun: P.tau, taup: P.tau, highInjection: true };
      return { o, J: D().pn.iv(Object.assign({ V: P.V }, o)), sw: ivSweep(o, -2, 0.8), pw: pnWin({ mat: P.mat, Na: P.Na, Nd: P.Nd, Va: P.V, taun: P.tau, taup: P.tau }, 3) };
    },
    init(S) { S.fl = []; S.acc = 0; },
    step(S, dt, P, M) {
      const lg = Math.log10(Math.abs(M.J) + 1e-30), rate = clamp((lg + 9) * 1.4, 0.3, 14);
      S.acc += dt * rate;
      while (S.acc > 1) { S.acc--; S.fl.push({ e: S.R() < 0.5, t: 0, y: S.R() }); }
      S.fl.forEach((f) => { f.t += dt; }); S.fl = S.fl.filter((f) => f.t < 2.2);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5), pw = M.pw;
      const Pb = U.bandDiagram(g, { x: 6, y: 6, w: lw - 8, h: Math.round(h * 0.56) }, pw.x, { Ec: pw.Ec, Ev: pw.Ev, EFn: pw.EFn, EFp: pw.EFp }, { title: P.V >= 0 ? tr('正偏：势垒降低 q(V_bi−V)，准费米能级分裂 qV', 'Forward: barrier drops to q(V_bi−V), quasi-Fermi split qV') : tr('反偏：势垒升高，只剩微小的漂移（产生）电流', 'Reverse: barrier rises; only a tiny drift (generation) current'), xl: 'x (µm)' });
      // carriers injected over the barrier (forward) or minority carriers swept (reverse)
      const fw = P.V > 0;
      S.fl.forEach((f) => {
        const u = f.t / 2.2;
        if (f.e) { // electrons from n side (right) to p side (left)
          const x = fw ? pw.b - (pw.b - pw.a) * u : pw.a + (pw.b - pw.a) * u * 0.5, i = Math.round(((x - pw.a) / (pw.b - pw.a)) * (pw.x.length - 1));
          const y = pw.Ec[clamp(i, 0, pw.x.length - 1)] + 0.04 + (fw ? 0 : 0);
          if (fw) g.electron(Pb.sx(x), Pb.sy(y) - 4, 3.5, 1 - u * 0.6);
          else g.electron(Pb.sx(pw.a + (pw.b - pw.a) * (0.1 + 0.8 * u)), Pb.sy(pw.Ec[clamp(Math.round((0.1 + 0.8 * u) * (pw.x.length - 1)), 0, pw.x.length - 1)]) - 4, 3, 0.8);
        } else {
          const x = fw ? pw.a + (pw.b - pw.a) * u : pw.b - (pw.b - pw.a) * u * 0.5, i = Math.round(((x - pw.a) / (pw.b - pw.a)) * (pw.x.length - 1));
          if (fw) g.hole(Pb.sx(x), Pb.sy(pw.Ev[clamp(i, 0, pw.x.length - 1)]) + 4, 3.5, 1 - u * 0.6);
          else g.hole(Pb.sx(pw.b - (pw.b - pw.a) * (0.1 + 0.8 * u)), Pb.sy(pw.Ev[clamp(Math.round((0.9 - 0.8 * u) * (pw.x.length - 1)), 0, pw.x.length - 1)]) + 4, 3, 0.8);
        }
      });
      // minority-carrier profiles
      const Pm = g.plot({ x: 6, y: Math.round(h * 0.56) + 12, w: lw - 8, h: h - Math.round(h * 0.56) - 18 }, { x: [pw.a, pw.b], y: [1, 1e20], logy: true, title: tr('载流子浓度（对数）', 'Carrier densities (log)'), xl: 'x (µm)', ny: 4 });
      Pm.curve(pw.x, pw.n, COL.e, 2); Pm.curve(pw.x, pw.p, COL.h, 2);
      g.legend(Pm.X0 + 8, Pm.Y1 + 8, [[COL.e, 'n(x)'], [COL.h, 'p(x)']]);
      // I–V
      const ih = Math.round((h - 18) / 2);
      const Jmax = Math.max(1e-3, Math.abs(D().pn.iv(Object.assign({ V: 0.8 }, M.o))));
      const Pi = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [-2, 0.8], y: [-Jmax * 0.08, Jmax * 1.05], title: tr('I–V（线性）：指数型整流', 'I–V (linear): exponential rectifier'), xl: 'V (V)', yl: 'J (A/cm²)', zeroX: true, zeroY: true });
      Pi.curve(M.sw.V, M.sw.J, COL.a4, 2); Pi.dot(P.V, M.J, COL.ef);
      const Pl = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [-2, 0.8], y: [1e-16, 1e4], logy: true, title: tr('log|J|–V：正向斜率 ≈ 60 mV/dec（300 K, n = 1）', 'log|J|–V: forward slope ≈ 60 mV/dec (300 K, n = 1)'), xl: 'V (V)', yl: '|J|', ny: 5 });
      Pl.curve(M.sw.V, M.sw.J.map(Math.abs), COL.a4, 2); Pl.dot(P.V, Math.abs(M.J), COL.ef);
    },
    caption(P, M) {
      const J0 = Math.abs(D().pn.iv(Object.assign({ V: -1 }, M.o)));
      return [`J = ${eng(M.J, 'A/cm²')}。肖克利方程 J = J₀(e^(qV/kT) − 1)，J₀ ≈ ${sci(J0, 2)} A/cm²：正偏每增加 60 mV 电流约增 10 倍；反偏饱和在 −J₀。注意 J₀ ∝ nᵢ² ∝ e^(−E_g/kT)，所以 Ge 管漏电远大于 Si，GaAs 更小。`,
        `J = ${eng(M.J, 'A/cm²')}. Shockley: J = J₀(e^(qV/kT) − 1), J₀ ≈ ${sci(J0, 2)} A/cm²: each 60 mV of forward bias multiplies the current ~10×; reverse saturates at −J₀. Note J₀ ∝ nᵢ² ∝ e^(−E_g/kT): Ge leaks far more than Si, GaAs far less.`];
    },
  });

  /* ───── pn_nonideal ───── */
  L.define('pn_nonideal', {
    params: [
      { k: 'taus', zh: '耗尽区复合寿命 τ_SCR', en: 'SCR lifetime τ_SCR', min: 1e-9, max: 1e-4, def: 1e-7, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
      { k: 'Rs', zh: '串联电阻 R_s（面积归一）', en: 'Series resistance R_s (area-norm.)', min: 1e-4, max: 1, def: 1e-2, unit: 'Ω·cm²', log: true },
      ND(1e16),
    ],
    model(P) {
      const base = { mat: 'si', Na: 1e19, Nd: P.Nd, taun: 1e-6, taup: 1e-6 };
      const V = [], tot = [], dif = [], scr = [], hi = [];
      const ni = D().ni('si', 300), W = D().pn.eq({ mat: 'si', Na: 1e19, Nd: P.Nd }).W, kT = KT(300);
      const J0 = D().pn.iv(Object.assign({}, base, { V: -0.5, highInjection: false }));
      for (let i = 0; i <= 160; i++) {
        const v = 0.02 + i * 0.9 / 160; V.push(v);
        tot.push(D().pn.iv(Object.assign({}, base, { V: v, taus: P.taus, Rs: P.Rs })));
        dif.push(Math.abs(J0) * Math.expm1(v / kT));
        scr.push(1.602e-19 * ni * W / (2 * P.taus) * Math.expm1(v / (2 * kT)));
        hi.push(D().pn.iv(Object.assign({}, base, { V: v })));
      }
      const nloc = []; for (let i = 1; i < V.length; i++) nloc.push((V[i] - V[i - 1]) / (kT * Math.log(tot[i] / tot[i - 1])));
      return { V, tot, dif, scr, hi, nloc, kT };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.62);
      const Pl = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [0, 0.92], y: [1e-12, 1e3], logy: true, title: tr('实际二极管 log J–V：四个区域', 'Real diode log J–V: four regimes'), xl: 'V (V)', yl: 'J (A/cm²)', ny: 5 });
      Pl.curve(M.V, M.scr, COL.a3, 1.5, [5, 3]); Pl.curve(M.V, M.dif, COL.a1, 1.5, [5, 3]); Pl.curve(M.V, M.hi, COL.a2, 1.5, [2, 3]); Pl.curve(M.V, M.tot, COL.text, 2.6);
      g.legend(Pl.X0 + 8, Pl.Y1 + 10, [[COL.a3, tr('耗尽区复合 (n=2)', 'SCR recomb. (n=2)'), 'dash'], [COL.a1, tr('理想扩散 (n=1)', 'ideal diffusion (n=1)'), 'dash'], [COL.a2, tr('含大注入', 'with high inj.'), 'dash'], [COL.text, tr('总电流（含 R_s）', 'total (with R_s)')]]);
      const k = Math.round(((S.t * 0.12) % 1) * (M.V.length - 1)); Pl.dot(M.V[k], M.tot[k], COL.ef, 5);
      const Pn = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 0.92], y: [0.8, 4], title: tr('局部理想因子 n = (1/kT)·dV/d lnJ', 'Local ideality n = (1/kT)·dV/d lnJ'), xl: 'V (V)', yl: 'n' });
      Pn.curve(M.V.slice(1), M.nloc, COL.ef, 2); Pn.hline(1, COL.a1, [3, 3], 'n = 1'); Pn.hline(2, COL.a3, [3, 3], 'n = 2');
      Pn.dot(M.V[Math.max(1, k)], M.nloc[Math.max(0, k - 1)], COL.ef);
      const zones = [[0.12, tr('① 复合', '① recomb.')], [0.45, tr('② 扩散', '② diffusion')], [0.7, tr('③ 大注入', '③ high inj.')], [0.86, tr('④ R_s', '④ R_s')]];
      zones.forEach(([v, s]) => Pn.label(v, 3.7, s, COL.dim, { size: 10, align: 'center' }));
    },
    caption(P) {
      return ['① 小电流：耗尽区中经缺陷的 SRH 复合主导，J ∝ e^(qV/2kT)（n≈2）；② 中电流：理想扩散 n = 1；③ 大注入：注入的少子浓度超过掺杂，n 回到≈2；④ 再往上被串联电阻“压平”，电压大部分降在 R_s 上。测 n(V) 是判断工艺缺陷与寿命的常用手段。',
        '① Low current: SRH recombination via traps in the depletion region dominates, J ∝ e^(qV/2kT) (n ≈ 2); ② mid current: ideal diffusion, n = 1; ③ high injection: injected minority density exceeds the doping, n → ≈2; ④ finally series resistance flattens the curve. Measuring n(V) is a standard way to diagnose defects and lifetime.'];
    },
  });

  /* ───── junction_cap ───── */
  L.define('junction_cap', {
    params: [
      { k: 'V', zh: '直流偏压 V', en: 'DC bias V', min: -10, max: 0.5, step: 0.05, def: -2, unit: 'V' },
      NA(1e19), ND(1e16),
    ],
    model(P) {
      const o = { mat: 'si', Na: P.Na, Nd: P.Nd };
      const Vs = [], C = [], inv = [], Cd = [];
      for (let i = 0; i <= 120; i++) { const v = -10 + i * 10.6 / 120; Vs.push(v); const c = D().pn.cj(Object.assign({ V: v }, o)); C.push(c * 1e9); inv.push(1 / (c * c) / 1e15); Cd.push(D().pn.cdiff(Object.assign({ V: v, tau: 1e-7, taun: 1e-7, taup: 1e-7 }, o)) * 1e9); }
      return { o, Vs, C, inv, Cd, eq: D().pn.eq(Object.assign({ Va: P.V }, o)), c: D().pn.cj(Object.assign({ V: P.V }, o)) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('小信号电压 v·sin ωt 使耗尽区边缘来回移动 → 电容', 'A small ac voltage moves the depletion edges → capacitance'));
      const Wmax = D().pn.eq(Object.assign({ Va: -10 }, M.o)).W, wig = 0.08 * Math.sin(S.t * 3);
      const Wn = D().pn.eq(Object.assign({ Va: P.V + wig }, M.o));
      const bx = r.x + 20, bw = r.w - 40, by = r.y + 40, bh = r.h - 140;
      const sc = (bw * 0.75) / (Wmax * 1.05), x0 = bx + bw * 0.18;
      g.rect(bx, by, x0 - bx, bh, COL.p); g.rect(x0, by, bx + bw - x0, bh, COL.n);
      const xl = x0 - Wn.xp * sc, xr = x0 + Wn.xn * sc;
      g.rect(xl, by, xr - xl, bh, 'rgba(255,255,255,0.08)');
      for (let j = 1; j <= 5; j++) for (let i = 0; i < Math.max(1, Math.round((xr - x0) / 12)); i++) g.ion(x0 + 6 + i * 12, by + j * bh / 6, 1, 3.5);
      g.ctx.fillStyle = 'rgba(255,209,102,0.35)'; g.ctx.fillRect(xr - 4, by, 8, bh); g.ctx.fillRect(xl - 3, by, 6, bh);
      g.text(tr('+dQ / −dQ 在两边缘进出', '+dQ / −dQ enter and leave at the two edges'), r.x + r.w / 2, by + bh + 16, { size: 11, color: COL.ef, align: 'center' });
      g.text(`W = ${(Wn.W * 1e4).toFixed(3)} µm    C_j = ε_s / W = ${(M.c * 1e9).toFixed(2)} nF/cm²`, r.x + r.w / 2, by + bh + 40, { size: 13, align: 'center' });
      g.text(tr('像一个平行板电容器，但“板间距”W 随偏压变 → 可变电容', 'Like a parallel-plate capacitor whose gap W changes with bias → variable capacitor'), r.x + r.w / 2, by + bh + 62, { size: 11, color: COL.dim, align: 'center' });
      const ih = Math.round((h - 18) / 2);
      const Pc = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [-10, 0.6], y: [0, Math.max(...M.C) * 1.3], title: tr('C–V：势垒电容（实线）与扩散电容（虚线）', 'C–V: depletion (solid) and diffusion (dashed) capacitance'), xl: 'V (V)', yl: 'C (nF/cm²)' });
      Pc.curve(M.Vs, M.C, COL.a4, 2); Pc.curve(M.Vs, M.Cd, COL.a3, 1.5, [5, 3]); Pc.dot(P.V, M.c * 1e9, COL.ef);
      const Pi = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [-10, 0.8], y: [0, Math.max(...M.inv) * 1.05], title: tr('1/C² – V：直线，斜率 → 掺杂，截距 → V_bi', '1/C² vs V: straight line; slope → doping, intercept → V_bi'), xl: 'V (V)', yl: '1/C² (×10¹⁵)' });
      Pi.curve(M.Vs, M.inv, COL.a2, 2); Pi.vline(D().pn.eq(M.o).Vbi, COL.a1, [3, 3], 'V_bi');
    },
    caption(P, M) {
      return [`突变结 1/C² = 2(V_bi − V)/(qε_sN_eff)，N_eff = N_AN_D/(N_A + N_D) ≈ 轻掺杂侧浓度（当前 ${sci(P.Na * P.Nd / (P.Na + P.Nd), 2)} cm⁻³，${P.Na < P.Nd ? 'p' : 'n'} 侧较轻）：由斜率可反推掺杂（C–V 剖面测量）。正偏时少子存储带来扩散电容 C_d = τ·dJ/dV，随电流指数增大，决定二极管的开关速度。`,
        `Abrupt junction: 1/C² = 2(V_bi − V)/(qε_sN_eff) with N_eff = N_AN_D/(N_A + N_D) ≈ the lighter side (now ${sci(P.Na * P.Nd / (P.Na + P.Nd), 2)} cm⁻³, ${P.Na < P.Nd ? 'p' : 'n'} side lighter); the slope gives the doping (C–V profiling). Under forward bias stored minority charge adds the diffusion capacitance C_d = τ·dJ/dV, growing exponentially with current and limiting switching speed.`];
    },
  });

  /* ───── avalanche ───── */
  L.define('avalanche', {
    params: [
      ND(1e16),
      { k: 'f', zh: '反偏 / 击穿电压', en: 'Reverse bias / BV', min: 0.1, max: 1.02, step: 0.01, def: 0.9, fmt: (v) => (v * 100).toFixed(0) + ' %' },
    ],
    model(P) {
      const bd = D().pn.breakdown({ mat: 'si', Na: 1e19, Nd: P.Nd });
      const Vr = P.f * bd.BV, eq = D().pn.eq({ mat: 'si', Na: 1e19, Nd: P.Nd, Va: -Vr });
      const M = 1 / Math.max(0.02, 1 - Math.pow(Math.min(P.f, 0.999), 3));
      const curve = []; for (let i = 0; i <= 100; i++) { const N = Math.pow(10, 14 + i * 0.05); curve.push([N, D().pn.breakdown({ mat: 'si', Na: 1e19, Nd: N }).BV]); }
      return { bd, Vr, eq, Mult: P.f >= 1 ? 1e3 : M, curve };
    },
    init(S) { S.c = []; S.cool = 0; },
    step(S, dt, P, M) {
      S.cool -= dt; if (S.cool < 0) { S.cool = 0.9; S.c.push({ x: 0, y: 0.5, e: true, gen: 0 }); }
      const pr = clamp((P.f - 0.55) * 2.2, 0, 1.4);     // ionisation probability per unit path (display)
      const add = [];
      S.c.forEach((c) => {
        c.x += (c.e ? 1 : -1) * dt * 0.45; c.y += (S.R() - 0.5) * dt * 0.3;
        if (c.x > 0 && c.x < 1 && S.R() < pr * dt * 2.4 * c.x && S.c.length + add.length < 120) { add.push({ x: c.x, y: c.y + 0.06, e: true, gen: c.gen + 1, fl: 0.3 }, { x: c.x, y: c.y - 0.06, e: false, gen: c.gen + 1 }); c.fl = 0.3; }
        if (c.fl) c.fl = Math.max(0, c.fl - dt);
      });
      S.c = S.c.concat(add).filter((c) => c.x > -0.05 && c.x < 1.05);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.56);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('耗尽区内的碰撞电离：一个电子引发雪崩', 'Impact ionisation in the depletion region: one electron triggers an avalanche'));
      const bx = r.x + 20, bw = r.w - 40, by = r.y + 40, bh = r.h - 150;
      g.rect(bx, by, bw, bh, 'rgba(255,255,255,0.05)', '#3a4656');
      const grad = g.ctx.createLinearGradient(bx, 0, bx + bw, 0); grad.addColorStop(0, 'rgba(199,146,234,0.35)'); grad.addColorStop(1, 'rgba(199,146,234,0.03)');
      g.ctx.fillStyle = grad; g.ctx.fillRect(bx, by + bh + 6, bw, 14); g.text(tr('电场：p⁺ 侧边界最强（三角分布）', 'field: strongest at the p⁺ edge (triangular)'), bx + bw / 2, by + bh + 32, { size: 11, color: COL.field, align: 'center' });
      S.c.forEach((c) => { const x = bx + c.x * bw, y = by + clamp(c.y, 0.03, 0.97) * bh; c.e ? g.electron(x, y, 4) : g.hole(x, y, 4); if (c.fl) { g.ctx.strokeStyle = 'rgba(255,209,102,' + c.fl * 3 + ')'; g.ctx.beginPath(); g.ctx.arc(x, y, 10, 0, 7); g.ctx.stroke(); } });
      g.text('p⁺', bx - 12, by + bh / 2, { color: '#ffb3b3', align: 'center', bold: true }); g.text('n', bx + bw + 12, by + bh / 2, { color: '#b3d4ff', align: 'center', bold: true });
      const rows = [[tr('击穿电压 BV（电离积分 = 1）', 'BV (ionisation integral = 1)'), M.bd.BV.toFixed(1) + ' V'], [tr('当前反偏', 'reverse bias'), M.Vr.toFixed(1) + ' V'], [tr('峰值电场', 'peak field'), sci(M.eq.Emax, 2) + ' V/cm'], [tr('倍增因子 M ≈ 1/[1−(V/BV)³]', 'multiplication M ≈ 1/[1−(V/BV)³]'), P.f >= 1 ? '→ ∞' : M.Mult.toFixed(2)]];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 16, r.y + r.h - 78 + i * 18, { color: COL.dim, size: 11 }); g.text(b, r.x + r.w - 16, r.y + r.h - 78 + i * 18, { align: 'right', size: 11 }); });
      const ih = Math.round((h - 18) / 2);
      const Pb = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [1e14, 1e19], y: [1, 2000], logx: true, logy: true, title: tr('单边突变结 Si：BV vs 轻掺杂侧浓度', 'One-sided abrupt Si junction: BV vs light-side doping'), xl: 'N_D (cm⁻³)', yl: 'BV (V)' });
      Pb.curve(M.curve.map((c) => c[0]), M.curve.map((c) => c[1]), COL.a3, 2); Pb.dot(P.Nd, M.bd.BV, COL.ef);
      const Pa = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [1e5, 1e6], y: [1e0, 1e6], logx: true, logy: true, title: tr('电离系数 α(ℰ)（Chynoweth）', 'Ionisation coefficients α(ℰ) (Chynoweth)'), xl: 'ℰ (V/cm)', yl: 'α (cm⁻¹)' });
      Pa.fn((E) => D().impact.alpha({ mat: 'si', E, carrier: 'n' }), COL.e, 2); Pa.fn((E) => D().impact.alpha({ mat: 'si', E, carrier: 'p' }), COL.h, 2); Pa.vline(M.eq.Emax, COL.ef, [3, 3], 'ℰ_max');
    },
    caption(P, M) {
      return [`在强场下载流子在两次散射之间获得的能量超过 ~1.5E_g，就能把价带电子“撞”到导带，产生新的电子–空穴对。当 ∫α dx → 1，每个载流子平均产生一个新载流子，电流失控——雪崩击穿。掺杂越低，耗尽区越宽，BV 越高（BV ∝ N_D^−0.75）。`,
        `In a high field, a carrier gains more than ~1.5E_g between collisions and knocks a valence electron into the conduction band, creating a new pair. When ∫α dx → 1 each carrier creates another on average and the current runs away — avalanche breakdown. Lighter doping → wider depletion → higher BV (BV ∝ N_D^−0.75).`];
    },
  });

  /* ───── zener ───── */
  L.define('zener', {
    params: [
      { k: 'N', zh: '两侧掺杂 N', en: 'Doping on both sides N', min: 1e17, max: 2e19, def: 5e18, unit: 'cm⁻³', log: true },
      { k: 'Vr', zh: '反偏电压', en: 'Reverse bias', min: 0, max: 8, step: 0.05, def: 3, unit: 'V' },
    ],
    model(P) {
      const pw = pnWin({ mat: 'si', Na: P.N, Nd: P.N, Va: -P.Vr }, 1.2);
      const Eg = D().Eg('si', 300), wt = Eg / Math.max(pw.Emax, 1);      // tunnelling distance (cm)
      const T = Math.exp(-4 * Math.sqrt(2 * 0.2 * 9.109e-31) * Math.pow(Eg * 1.602e-19, 1.5) / (3 * 1.0546e-34 * 1.602e-19 * pw.Emax * 100));
      const bd = D().pn.breakdown({ mat: 'si', Na: P.N, Nd: P.N });
      return { pw, Eg, wt, T, bd };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.6), pw = M.pw;
      const Pb = U.bandDiagram(g, { x: 6, y: 6, w: lw - 8, h: h - 12 }, pw.x, { Ec: pw.Ec, Ev: pw.Ev, EFn: pw.EFn, EFp: pw.EFp }, { title: tr('重掺杂结反偏：p 区价带与 n 区导带“面对面”', 'Heavily doped junction in reverse: p-side VB faces n-side CB'), xl: 'x (µm)' });
      // tunnelling electrons: horizontal arrows from VB (left) to CB (right) at energies inside the overlap
      const lo = pw.Ec[pw.Ec.length - 1], hi = pw.Ev[0];
      const tun = M.T > 1e-20;
      if (hi > lo && tun) {
        for (let i = 0; i < 4; i++) {
          const E = lo + (hi - lo) * (0.15 + 0.7 * i / 3), u = ((S.t * 0.5 + i * 0.25) % 1);
          const iv = pw.Ev.findIndex((v) => v < E), ic = pw.Ec.findIndex((v) => v < E);
          if (iv > 0 && ic > 0) {
            const xa = pw.x[iv], xb = pw.x[ic];
            g.line(Pb.sx(xa), Pb.sy(E), Pb.sx(xb), Pb.sy(E), 'rgba(255,209,102,0.5)', 1, [3, 3]);
            g.electron(Pb.sx(xa + (xb - xa) * u), Pb.sy(E), 4, u < 0.15 ? u / 0.15 : 1);
          }
        }
        Pb.label(pw.x[Math.round(pw.x.length / 2)], hi + 0.08, tr(`隧穿距离 ≈ E_g/(qℰ) = ${(M.wt * 1e7).toFixed(1)} nm`, `tunnel distance ≈ E_g/(qℰ) = ${(M.wt * 1e7).toFixed(1)} nm`), COL.ef, { align: 'center', base: 'bottom' });
      } else Pb.label(pw.x[Math.round(pw.x.length / 2)], pw.Ec[0], hi > lo ? tr(`能带交叠但势垒太宽（W = ${(pw.W * 1e7).toFixed(0)} nm）：隧穿可忽略`, `bands overlap but the barrier is too wide (W = ${(pw.W * 1e7).toFixed(0)} nm): tunnelling negligible`) : tr('能带尚未交叠：无隧穿', 'bands not yet overlapping: no tunnelling'), COL.dim, { align: 'center' });
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('齐纳 vs 雪崩', 'Zener vs avalanche'));
      const rows = [['ℰ_max', sci(M.pw.Emax, 2) + ' V/cm'], [tr('W（耗尽宽度）', 'W (depletion)'), (M.pw.W * 1e7).toFixed(1) + ' nm'], [tr('WKB 隧穿因子', 'WKB tunnelling factor'), sci(M.T, 2)], [tr('计算的雪崩 BV', 'avalanche BV'), M.bd.BV.toFixed(2) + ' V'], [tr('击穿时的机制（预测）', 'mechanism at breakdown (predicted)'), M.bd.zener ? tr('齐纳（隧穿）', 'Zener (tunnelling)') : tr('雪崩', 'avalanche')], [tr('相对雪崩阈值', 'vs avalanche threshold'), P.Vr >= M.bd.BV ? tr('V_R ≥ BV：雪崩倍增', 'V_R ≥ BV: avalanche multiplication') : tr('V_R < 计算的雪崩 BV', 'V_R < calculated avalanche BV')], [tr('此刻的隧穿电流', 'tunnelling current now'), M.T > 1e-20 ? tr('显著（齐纳电流）', 'significant (Zener current)') : tr('可忽略', 'negligible')]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 40 + i * 26, { color: COL.dim, size: 12 }); g.text(b, rp.x + rp.w - 12, rp.y + 40 + i * 26, { align: 'right', size: 12 }); });
      const notes = [tr('经验：BV < 4E_g/q（≈4.5 V）→ 齐纳', 'Rule of thumb: BV < 4E_g/q (≈4.5 V) → Zener'), tr('BV > 6E_g/q（≈6.7 V）→ 雪崩', 'BV > 6E_g/q (≈6.7 V) → avalanche'), tr('齐纳：温度系数为负（E_g 随 T 减小）', 'Zener: negative TC (E_g shrinks with T)'), tr('雪崩：温度系数为正（声子散射增强）', 'Avalanche: positive TC (more phonon scattering)'), tr('≈5.6 V 的稳压管两者抵消，温漂最小', '≈5.6 V references cancel the two: minimal drift')];
      notes.forEach((s, i) => g.text(s, rp.x + 12, rp.y + 232 + i * 22, { size: 11.5, color: i < 2 ? COL.text : COL.dim }));
    },
    caption(P, M) {
      const tun = M.T > 1e-20;
      return [(tun ? '两侧都重掺杂时耗尽区只有几到十几纳米，场强 > 10⁶ V/cm，价带电子可以“横穿”禁带直接隧穿到导带——齐纳击穿。' : '齐纳隧穿需要两侧都重掺杂：耗尽区只有几到十几纳米、场强 > 10⁶ V/cm。此掺杂下耗尽区太宽，价带电子无法隧穿，击穿只能靠雪崩。') + `当前 W = ${(M.pw.W * 1e7).toFixed(0)} nm、ℰ_max = ${sci(M.pw.Emax, 2)} V/cm，隧穿因子 ${sci(M.T, 1)}${M.T > 1e-20 ? '，隧穿显著' : '，隧穿可忽略'}。齐纳与雪崩是两种不同机制，稳压二极管（统称 Zener）按电压分别由两者主导。`, (tun ? 'With both sides heavily doped the depletion region is only a few to ~20 nm and the field exceeds 10⁶ V/cm, so valence electrons tunnel straight through the gap into the conduction band — Zener breakdown. ' : 'Zener tunnelling needs both sides heavily doped: a depletion region of only a few to ~20 nm and a field above 10⁶ V/cm. At this doping the depletion region is too wide for valence electrons to tunnel, so breakdown can only be by avalanche. ') + `Now W = ${(M.pw.W * 1e7).toFixed(0)} nm, ℰ_max = ${sci(M.pw.Emax, 2)} V/cm, tunnelling factor ${sci(M.T, 1)}${M.T > 1e-20 ? ' — significant' : ' — negligible'}. Zener and avalanche are different mechanisms; "Zener" reference diodes are dominated by one or the other depending on voltage.`];
    },
  });

  /* ───── diode_switching: charge-control with a 1-D diffusion solve ───── */
  L.define('diode_switching', {
    params: [
      { k: 'IR', zh: '反向抽取电流 I_R / I_F', en: 'Reverse current I_R / I_F', min: 0.2, max: 5, step: 0.05, def: 1 },
      { k: 'tau', zh: '少子寿命 τ', en: 'Lifetime τ', min: 1e-9, max: 1e-5, def: 1e-7, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
    ],
    resetOn: ['IR', 'tau'],
    init(S, P) {
      const N = 400; S.N = N; S.dx = 6 / N; S.p = []; for (let i = 0; i <= N; i++) S.p.push(Math.exp(-i * S.dx)); // forward steady state, L = 1, I_F → slope −1
      S.tt = 0; S.phase = 'fwd'; S.hist = []; S.ts = null;
    },
    step(S, dt, P) {
      // dimensionless: x in L, t in τ, p in I_F·L/(qD); ∂p/∂t = ∂²p/∂x² − p, current i = −∂p/∂x at x = 0.
      // Backward Euler (unconditionally stable) with a Thomas solve; flux boundary via a ghost node (2nd order in x).
      // Storage ends when p(0) reaches 0; the crossing time is interpolated within the step.
      const H = 5e-4, n = S.N, dx2 = S.dx * S.dx, r = H / dx2;
      let left = dt * 1.2;
      const a_ = new Float64Array(n + 1), b_ = new Float64Array(n + 1), c_ = new Float64Array(n + 1), d_ = new Float64Array(n + 1);
      while (left > 1e-12) {
        const h = Math.min(H, left), rr = h / dx2; left -= h; void r;
        if (S.phase === 'fwd' && S.tt + h > 1) S.phase = 'stor';
        const flux = S.phase === 'fwd' ? 1 : -P.IR;          // i = −∂p/∂x imposed during forward and storage phases
        for (let i = 0; i <= n; i++) { a_[i] = -rr; b_[i] = 1 + 2 * rr + h; c_[i] = -rr; d_[i] = S.p[i]; }
        if (S.phase === 'rec') { b_[0] = 1; c_[0] = 0; d_[0] = 0; }
        else { c_[0] = -2 * rr; d_[0] += 2 * rr * S.dx * flux; }   // ghost p₋₁ = p₁ + 2Δx·i
        a_[n] = 0; b_[n] = 1; d_[n] = 0;
        for (let i = 1; i <= n; i++) { const m = a_[i] / b_[i - 1]; b_[i] -= m * c_[i - 1]; d_[i] -= m * d_[i - 1]; }
        const q = new Array(n + 1); q[n] = d_[n] / b_[n];
        for (let i = n - 1; i >= 0; i--) q[i] = (d_[i] - c_[i] * q[i + 1]) / b_[i];
        const p0 = S.p[0];
        S.tt += h;
        if (S.phase === 'stor' && q[0] <= 0) { S.phase = 'rec'; S.ts = S.tt - h * (q[0] / (q[0] - p0)) - 1; q[0] = 0; }
        S.I = S.phase === 'rec' ? -(-3 * q[0] + 4 * q[1] - q[2]) / (2 * S.dx) : flux;
        S.p = q;
      }
      S.hist.push([S.tt, S.I, S.p[0]]);
      if (S.tt > 5) { const p = P; S.p = []; for (let i = 0; i <= S.N; i++) S.p.push(Math.exp(-i * S.dx)); S.tt = 0; S.phase = 'fwd'; S.hist = []; S.ts = null; void p; }
    },
    draw(g, S, P) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const Pp = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [0, 4], y: [-0.1, 1.15], title: tr('n 区存储的少子空穴 p(x, t)', 'Stored minority holes p(x, t) in the n region'), xl: tr('x / Lₚ（从结边缘起）', 'x / Lₚ (from junction edge)'), yl: tr('Δp（归一化）', 'Δp (norm.)') });
      const xs = S.p.map((_, i) => i * S.dx);
      Pp.fill(xs, S.p, 0, 'rgba(255,107,107,0.25)'); Pp.curve(xs, S.p, COL.h, 2.5);
      const ph = { fwd: tr('正向导通：稳态指数分布', 'forward: steady exponential'), stor: tr('存储期：电流反向，但结电压仍为正（p(0) > 0）', 'storage: current reversed but junction still forward (p(0) > 0)'), rec: tr('恢复期：p(0) = 0，结开始承受反压，电流衰减', 'recovery: p(0) = 0, junction blocks, current decays') }[S.phase];
      g.text(ph, Pp.X0 + 8, Pp.Y1 + 12, { color: COL.ef, size: 12 });
      if (S.phase !== 'fwd') g.text(tr('斜率 ∝ 电流：被反向“抽走”', 'slope ∝ current: carriers pulled back'), Pp.X0 + 8, Pp.Y1 + 30, { color: COL.dim, size: 11 });
      const Pi = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 5], y: [-P.IR * 1.15 - 0.1, 1.3], title: tr('电流波形 i(t)/I_F', 'Current waveform i(t)/I_F'), xl: 't / τ', zeroY: true, margin: { t: 44 } });
      Pi.curve(S.hist.map((v) => v[0]), S.hist.map((v) => v[1]), COL.a4, 2.5);
      Pi.vline(1, COL.dim, [3, 3]); g.text(tr('切换', 'switch'), Pi.sx(1) - 3, Pi.Y1 + 8, { size: 10, color: COL.dim, align: 'right' });
      const tsA = Math.log(1 + 1 / P.IR) * 0 + (Math.pow(Math.asin ? 1 : 1, 1)) * 0;
      void tsA;
      // textbook (erf) result: erf(√(ts/τ)) = I_F/(I_F+I_R)
      const target = 1 / (1 + P.IR); let lo = 0, hi = 10; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; (erf(Math.sqrt(m)) < target) ? lo = m : hi = m; }
      Pi.vline(1 + lo, COL.ef, [5, 3]); g.text('t_s', Pi.sx(1 + lo) + 3, Pi.Y1 + 24, { size: 10, color: COL.ef });
      if (S.ts != null) Pi.label(1 + S.ts, -P.IR - 0.05, tr(`仿真 t_s = ${S.ts.toFixed(2)}τ`, `sim t_s = ${S.ts.toFixed(2)}τ`), COL.ef, { size: 10, base: 'top', align: 'center' });
      g.text(tr(`解析：erf√(t_s/τ) = I_F/(I_F+I_R) → t_s = ${lo.toFixed(2)}τ = ${eng(lo * P.tau, 's')}`, `analytic: erf√(t_s/τ) = I_F/(I_F+I_R) → t_s = ${lo.toFixed(2)}τ = ${eng(lo * P.tau, 's')}`), Pi.X0 + 4, Pi.Y1 - 12, { size: 11, color: COL.ef });
    },
    caption(P) {
      return ['二极管不能瞬间关断：正向导通时 n 区存储了少子电荷 Q = I_F·τ。反向切换后必须先把这些电荷抽走（存储时间 t_s）或让其复合，结才能恢复阻断。缩短 τ（金扩散、电子辐照、快恢复二极管）或用无少子存储的肖特基二极管可以加快开关。',
        'A diode cannot turn off instantly: forward conduction stores minority charge Q = I_F·τ in the n region. After reversal this charge must be extracted (storage time t_s) or recombine before the junction blocks. Shorter τ (gold doping, electron irradiation, fast-recovery diodes) or a Schottky diode with no minority storage speeds switching.'];
    },
  });
  function erf(x) { const t = 1 / (1 + 0.3275911 * x); return 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); }

  /* ───── tunnel_diode ───── */
  L.define('tunnel_diode', {
    params: [{ k: 'V', zh: '正向电压 V', en: 'Forward voltage V', min: 0, max: 0.55, step: 0.002, def: 0.06, unit: 'V' }],
    model(P) {
      // empirical three-component model (Sze & Ng ch. 8): tunnelling + excess + diffusion, Ge-like values
      const Ip = 1, Vp = 0.065, Iv = 0.08, Vv = 0.3, I0 = 1e-7, kT = 0.02585;
      const f = (V) => Ip * (V / Vp) * Math.exp(1 - V / Vp) + Iv * Math.exp(2.5 * (V - Vv)) * (V > 0 ? 1 : 0) * Math.min(1, V / 0.05) + I0 * Math.expm1(V / kT);
      const Vs = [], Is = []; for (let i = 0; i <= 200; i++) { const v = i * 0.55 / 200; Vs.push(v); Is.push(f(v)); }
      return { f, Vs, Is, Vp, Vv };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.55);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('简并 p⁺⁺/n⁺⁺ 结：E_F 进入能带内部', 'Degenerate p⁺⁺/n⁺⁺: E_F inside the bands'));
      const Eg = 0.66, dF = 0.1, yE = (E) => r.y + r.h / 2 - E * 150, mid = r.x + r.w / 2, wid = 26;
      // p side: Ev at +dF above EFp; n side: Ec at EFn − dF. Bias V raises n side by qV.
      const EFp = 0, EFn = P.V, EvP = EFp + dF, EcP = EvP + Eg, EcN = EFn - dF, EvN = EcN - Eg;
      // p side (left)
      g.rect(r.x + 20, yE(EvP), mid - wid - r.x - 20, yE(EvP - 0.35) - yE(EvP), 'rgba(255,107,107,0.25)');
      g.rect(r.x + 20, yE(EvP), mid - wid - r.x - 20, yE(EFp) - yE(EvP), 'rgba(255,255,255,0.12)');  // empty states above EF
      g.line(r.x + 20, yE(EvP), mid - wid, yE(EvP), COL.ev, 2); g.line(r.x + 20, yE(EcP), mid - wid, yE(EcP), COL.ec, 2);
      // n side (right)
      g.rect(mid + wid, yE(EcN), r.x + r.w - 20 - mid - wid, yE(EcN) - yE(EcN + 0.35), 'rgba(95,179,255,0.12)');
      g.rect(mid + wid, yE(EFn), r.x + r.w - 20 - mid - wid, yE(EcN) - yE(EFn), 'rgba(78,168,255,0.55)');   // filled CB states
      g.line(mid + wid, yE(EcN), r.x + r.w - 20, yE(EcN), COL.ec, 2); g.line(mid + wid, yE(EvN), r.x + r.w - 20, yE(EvN), COL.ev, 2);
      g.line(mid - wid, yE(EvP), mid + wid, yE(EvN), COL.ev, 1.5); g.line(mid - wid, yE(EcP), mid + wid, yE(EcN), COL.ec, 1.5);
      g.line(r.x + 20, yE(EFp), mid - wid, yE(EFp), COL.efp, 1.5, [6, 3]); g.line(mid + wid, yE(EFn), r.x + r.w - 20, yE(EFn), COL.efn, 1.5, [6, 3]);
      g.text('E_Fp', r.x + 22, yE(EFp) + 10, { color: COL.efp, size: 11 }); g.text('E_Fn', r.x + r.w - 22, yE(EFn) - 10, { color: COL.efn, size: 11, align: 'right' });
      g.text(tr('空态（p 侧价带顶部）', 'empty VB states (p side)'), r.x + 24, yE(EvP) - 12, { size: 10, color: COL.dim });
      g.text(tr('已占态（n 侧导带底部）', 'filled CB states (n side)'), r.x + r.w - 24, yE(EcN) + 34, { size: 10, color: COL.dim, align: 'right' });
      // overlap window where filled n-CB faces empty p-VB
      const top = Math.min(EFn, EvP), bot = Math.max(EcN, EFp);
      if (top > bot) {
        g.rect(mid - wid, yE(top), 2 * wid, yE(bot) - yE(top), 'rgba(255,209,102,0.35)');
        for (let i = 0; i < 3; i++) { const E = bot + (top - bot) * (i + 0.5) / 3, u = (S.t * 0.8 + i / 3) % 1; g.electron(mid + wid - u * 2 * wid, yE(E), 3.5); }
        g.text(tr('隧穿窗口', 'tunnelling window'), mid, yE(top) - 10, { size: 11, color: COL.ef, align: 'center' });
      } else g.text(tr('无重叠：隧穿电流消失', 'no overlap: tunnelling stops'), mid, r.y + 40, { size: 12, color: COL.dim, align: 'center' });
      const Pi = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [0, 0.55], y: [0, 1.25], title: tr('I–V：峰值、负微分电阻区、谷值', 'I–V: peak, negative differential resistance, valley'), xl: 'V (V)', yl: 'I / I_p' });
      g.ctx.fillStyle = 'rgba(210,168,255,0.10)'; g.ctx.fillRect(Pi.sx(M.Vp), Pi.Y1, Pi.sx(M.Vv) - Pi.sx(M.Vp), Pi.Y0 - Pi.Y1);
      Pi.label((M.Vp + M.Vv) / 2, 1.15, tr('负阻区 dI/dV < 0', 'NDR: dI/dV < 0'), COL.a2, { align: 'center', size: 11 });
      Pi.curve(M.Vs, M.Is, COL.a4, 2.5); Pi.dot(P.V, M.f(P.V), COL.ef);
    },
    caption(P, M) {
      return ['两侧简并掺杂（>10¹⁹ cm⁻³）使耗尽区只有 ~10 nm。小正偏时 n 侧导带中的电子正对 p 侧价带中的空态，可直接隧穿（峰值）；电压继续增大，二者错开，隧穿电流反而下降（负微分电阻）；最后普通扩散电流接管。江崎玲於奈因此获 1973 年诺贝尔物理学奖。', 'Degenerate doping on both sides (>10¹⁹ cm⁻³) leaves a ~10 nm depletion region. At small forward bias, filled n-side CB states face empty p-side VB states and electrons tunnel directly (peak); with more bias they misalign and the tunnel current falls (negative differential resistance); finally ordinary diffusion takes over. Leo Esaki shared the 1973 Nobel Prize for it.'];
    },
  });

  /* ───── varactor ───── */
  L.define('varactor', {
    params: [
      { k: 'VR', zh: '反偏控制电压 V_R', en: 'Reverse control voltage V_R', min: 0, max: 10, step: 0.05, def: 2, unit: 'V' },
      { k: 'Lh', zh: '电感 L', en: 'Inductance L', min: 1, max: 100, step: 1, def: 10, unit: 'nH' },
    ],
    choices: [{ k: 'prof', zh: '掺杂剖面', en: 'Doping profile', opts: [[0.5, '突变结 (m = 1/2)', 'abrupt (m = 1/2)'], [0.333, '线性缓变 (m = 1/3)', 'linearly graded (m = 1/3)'], [1.5, '超突变 (m ≈ 1.5)', 'hyperabrupt (m ≈ 1.5)']] }],
    model(P) {
      const C0 = 20e-12, Vbi = 0.8, A = 1;
      const C = (V) => C0 * A * Math.pow(1 + V / Vbi, -P.prof);
      const f = (V) => 1 / (2 * Math.PI * Math.sqrt(P.Lh * 1e-9 * C(V)));
      return { C, f };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('LC 谐振腔：变容管调谐频率', 'LC tank: the varactor tunes the frequency'));
      const f = M.f(P.VR), cx = r.x + r.w / 2, cy = r.y + 140;
      g.text(`C = ${(M.C(P.VR) * 1e12).toFixed(2)} pF`, cx, r.y + 40, { size: 15, align: 'center', bold: true, color: COL.a4 });
      g.text(`f₀ = 1/(2π√LC) = ${eng(f, 'Hz')}`, cx, r.y + 64, { size: 15, align: 'center', bold: true, color: COL.ef });
      // oscillating waveform whose visual frequency scales with f
      g.ctx.strokeStyle = COL.ef; g.ctx.lineWidth = 2; g.ctx.beginPath();
      const k = f / 3e8 * 6;
      for (let i = 0; i <= 300; i++) { const x = r.x + 20 + i * (r.w - 40) / 300, y = cy + 34 * Math.sin(i * k * 0.05 * 10 - S.t * 6); i ? g.ctx.lineTo(x, y) : g.ctx.moveTo(x, y); }
      g.ctx.stroke();
      // diode cross-section with depletion width ∝ 1/C
      const W = (1 / (M.C(P.VR) / M.C(0))) * 30, by = r.y + 220, bx = r.x + 30, bw = r.w - 60;
      g.rect(bx, by, bw * 0.25, 70, COL.p); g.rect(bx + bw * 0.25, by, bw * 0.75, 70, COL.n);
      g.rect(bx + bw * 0.25 - 3, by, Math.min(bw * 0.73, W + 3), 70, 'rgba(255,255,255,0.12)');
      g.text(tr('耗尽层随 V_R 变宽 → C 变小', 'depletion widens with V_R → C drops'), cx, by + 88, { size: 11, color: COL.dim, align: 'center' });
      const ih = Math.round((h - 18) / 2);
      const Pc = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: ih }, { x: [0, 10], y: [0, 21], title: 'C(V_R) ∝ (1 + V_R/V_bi)^(−m)', xl: 'V_R (V)', yl: 'C (pF)' });
      [[0.5, COL.a4], [0.333, COL.a1], [1.5, COL.a2]].forEach(([m, c]) => Pc.fn((V) => 20 * Math.pow(1 + V / 0.8, -m), c, m === P.prof ? 2.5 : 1, m === P.prof ? null : [4, 3]));
      Pc.dot(P.VR, M.C(P.VR) * 1e12, COL.ef);
      const Pf = g.plot({ x: lw + 2, y: ih + 12, w: w - lw - 8, h: h - ih - 18 }, { x: [0, 10], y: [0, M.f(10) * 1.1 / 1e6], title: tr('谐振频率 f₀(V_R)：超突变结调谐范围最宽、最线性', 'f₀(V_R): hyperabrupt gives the widest, most linear tuning'), xl: 'V_R (V)', yl: 'f₀ (MHz)' });
      Pf.fn((V) => M.f(V) / 1e6, COL.ef, 2.5); Pf.dot(P.VR, f / 1e6, COL.ef);
    },
    caption(P) {
      return ['变容二极管就是“故意利用”的势垒电容：反偏 → 无直流电流、无少子存储，电容只由耗尽宽度决定。突变结 C ∝ V^(−1/2)；用离子注入做成“超突变”剖面可得 m > 1，使 f₀ ∝ V 近似线性——用于压控振荡器（VCO）、电视/收音机调谐。', 'A varactor is depletion capacitance put to work: reverse-biased, so no DC current or stored charge; C depends only on the depletion width. Abrupt junctions give C ∝ V^(−1/2); an implanted hyperabrupt profile gives m > 1 so f₀ is nearly linear in V — used in VCOs and radio/TV tuners.'];
    },
  });

  /* ───── schottky ───── */
  const METALS = [['4.28', 'Al (4.28 eV)', 'Al (4.28 eV)'], ['4.33', 'Ti (4.33 eV)', 'Ti (4.33 eV)'], ['4.55', 'W (4.55 eV)', 'W (4.55 eV)'], ['5.1', 'Au (5.1 eV)', 'Au (5.1 eV)'], ['5.65', 'Pt (5.65 eV)', 'Pt (5.65 eV)']];
  L.define('schottky', {
    params: [
      { k: 'V', zh: '偏压 V（金属接正）', en: 'Bias V (metal +)', min: -1, max: 0.5, step: 0.005, def: 0.2, unit: 'V' },
      ND(1e16),
    ],
    choices: [{ k: 'wm', zh: '金属功函数 φ_m', en: 'Metal work function φ_m', opts: METALS, def: '4.55' }],
    model(P) {
      const s = D().schottky({ metalWF: +P.wm, mat: 'si', Nd: P.Nd, V: P.V });
      const sw = []; for (let i = 0; i <= 150; i++) { const v = -1 + i * 1.5 / 150; sw.push([v, D().schottky({ metalWF: +P.wm, mat: 'si', Nd: P.Nd, V: v }).J]); }
      const pn = []; for (let i = 0; i <= 150; i++) { const v = -1 + i * 1.5 / 150; pn.push([v, D().pn.iv({ mat: 'si', Na: 1e19, Nd: P.Nd, V: v, highInjection: false })]); }
      return { s, sw, pn, chi: 4.05, Eg: 1.12, Ecf: KT(300) * Math.log(D().Nc('si', 300) / P.Nd) };
    },
    init(S) { S.e = []; S.acc = 0; },
    step(S, dt, P, M) {
      const rate = clamp((Math.log10(Math.abs(M.s.J) + 1e-12) + 8) * 1.3, 0.2, 12); S.acc += dt * rate;
      while (S.acc > 1) { S.acc--; S.e.push({ t: 0, y: S.R(), dir: M.s.J >= 0 ? -1 : 1 }); }
      S.e.forEach((e) => { e.t += dt; }); S.e = S.e.filter((e) => e.t < 1.8);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.56), s = M.s;
      const r = g.panel(6, 6, lw - 8, h - 12, tr('金属 / n-Si 接触能带图（理想 Schottky–Mott）', 'Metal / n-Si band diagram (ideal Schottky–Mott)'));
      const W = s.W, xs = Math.max(W * 1.6, 1e-5), sx0 = r.x + r.w * 0.28, sxw = r.w * 0.68;
      const sx = (x) => sx0 + (x / xs) * sxw;
      const EF = 0, Ecb = M.Ecf, phiB = s.phiB, drop = Math.max(0, s.Vbi - P.V);
      const yE = (E) => r.y + r.h * 0.62 - E * 120;
      // metal
      g.rect(r.x + 14, yE(EF), sx0 - r.x - 14, yE(-0.9) - yE(EF), 'rgba(154,164,177,0.45)');
      g.line(r.x + 14, yE(EF + P.V * 0), sx0, yE(EF), COL.ef, 2); g.text('E_Fm', r.x + 18, yE(EF) + 10, { color: COL.ef, size: 11 });
      // semiconductor bands: Ec(x) = Ecb − V_S + ... with parabolic bending across W
      const EFs = EF + P.V;  // forward bias lifts semiconductor Fermi level relative to metal
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2; g.ctx.beginPath();
      const Ec = (x) => (x >= W ? EFs + Ecb : EFs + Ecb + drop * Math.pow(1 - x / W, 2));
      for (let i = 0; i <= 120; i++) { const x = xs * i / 120; i ? g.ctx.lineTo(sx(x), yE(Ec(x))) : g.ctx.moveTo(sx(x), yE(Ec(x))); }
      g.ctx.stroke();
      g.ctx.strokeStyle = COL.ev; g.ctx.beginPath(); for (let i = 0; i <= 120; i++) { const x = xs * i / 120; i ? g.ctx.lineTo(sx(x), yE(Ec(x) - M.Eg)) : g.ctx.moveTo(sx(x), yE(Ec(x) - M.Eg)); } g.ctx.stroke();
      g.line(sx(0), yE(EFs), sx(xs), yE(EFs), COL.ef, 1.5, [6, 4]); g.text('E_Fs', sx(xs) - 2, yE(EFs) + 10, { color: COL.ef, size: 11, align: 'right' });
      g.line(sx0, yE(EF), sx0, yE(Ec(0)), 'rgba(255,255,255,0.3)', 1);
      g.arrow(sx0 - 10, yE(EF), sx0 - 10, yE(EF + phiB), COL.a1, 1.5, 5); g.text(`qφ_B = ${phiB.toFixed(2)} eV`, sx0 - 14, yE(EF + phiB / 2), { color: COL.a1, size: 11, align: 'right' });
      g.text(`qφ_B = φ_m − χ = ${(+P.wm).toFixed(2)} − 4.05`, r.x + 18, yE(-0.9) + 14, { color: COL.dim, size: 10 });
      g.arrow(sx(xs) - 30, yE(EFs + Ecb), sx(xs) - 30, yE(EFs + Ecb + drop), COL.a2, 1.5, 5); g.text(`q(V_bi − V) = ${drop.toFixed(2)} eV`, sx(xs) - 36, yE(EFs + Ecb + drop / 2), { color: COL.a2, size: 11, align: 'right' });
      // thermionic electrons hopping over the barrier
      S.e.forEach((e) => {
        const u = e.t / 1.8, x = e.dir < 0 ? xs * (1 - u) : xs * u * 0.4;
        const y = Ec(Math.max(0, x)) + 0.05 + (e.dir < 0 && x < W ? 0 : 0);
        g.electron(sx(Math.max(0, x)) - (x <= 0 ? u * 20 : 0), yE(Math.max(y, Ec(0) + 0.03)) - 4 - e.y * 6, 3.5, 1 - Math.max(0, u - 0.7) * 3);
      });
      g.text(tr('多子电子越过势垒（热电子发射），无少子存储', 'majority electrons hop over the barrier (thermionic emission); no minority storage'), r.x + r.w / 2, r.y + r.h - 18, { size: 11, color: COL.dim, align: 'center' });
      const Pl = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [-1, 0.5], y: [1e-12, 1e3], logy: true, title: tr('log|J|–V：肖特基 vs pn 结', 'log|J|–V: Schottky vs pn junction'), xl: 'V (V)', yl: '|J| (A/cm²)', ny: 5 });
      Pl.curve(M.sw.map((p) => p[0]), M.sw.map((p) => Math.abs(p[1])), COL.a4, 2.5); Pl.curve(M.pn.map((p) => p[0]), M.pn.map((p) => Math.abs(p[1])), COL.dim, 1.5, [5, 3]);
      Pl.dot(P.V, Math.abs(s.J), COL.ef);
      g.legend(Pl.X0 + 8, Pl.Y1 + 10, [[COL.a4, 'Schottky'], [COL.dim, 'pn (Si)', 'dash']]);
    },
    caption(P, M) {
      return [`J₀ = A*T²e^(−qφ_B/kT) = ${sci(M.s.J0, 2)} A/cm²（A* = 112 A/cm²K²），比同材料 pn 结大好几个数量级 → 开启电压低（约 0.2–0.4 V）、反向漏电大。镜像力使势垒降低 Δφ = ${(M.s.deltaPhi * 1000).toFixed(0)} meV。电流由多子承载，开关极快——用于电源整流和射频检波。`,
        `J₀ = A*T²e^(−qφ_B/kT) = ${sci(M.s.J0, 2)} A/cm² (A* = 112 A/cm²K²), orders above a pn junction of the same material → low turn-on (~0.2–0.4 V) but higher leakage. Image force lowers the barrier by Δφ = ${(M.s.deltaPhi * 1000).toFixed(0)} meV. Majority carriers carry the current, so switching is very fast — power rectifiers, RF detectors.`];
    },
  });

  /* ───── fermi_pinning ───── */
  L.define('fermi_pinning', {
    params: [
      { k: 'Dit', zh: '界面态密度 D_it', en: 'Interface-state density D_it', min: 1e11, max: 1e15, def: 3e13, unit: 'cm⁻²eV⁻¹', log: true },
      { k: 'E', zh: '界面电场（镜像力）', en: 'Interface field (image force)', min: 1e3, max: 1e6, def: 1e5, unit: 'V/cm', log: true },
    ],
    model(P) {
      // Cowley–Sze: S = 1/(1 + q²·δ·D_it/ε_i), δ = 0.5 nm interfacial layer, ε_i ≈ ε₀
      const delta = 5e-8, eps = 8.854e-14, S = 1 / (1 + 1.602e-19 * delta * P.Dit / eps);
      const phi0 = 0.3 * 1.12;   // charge-neutrality level above Ev (eV)
      const dphi = Math.sqrt(1.602e-19 * P.E / (4 * Math.PI * 11.7 * eps));
      return { S, phi0, dphi };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const Pp = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [4, 6], y: [0, 1.2], title: tr('n-Si 势垒高度 φ_B vs 金属功函数 φ_m', 'n-Si barrier height φ_B vs metal work function φ_m'), xl: 'φ_m (eV)', yl: 'φ_B (eV)' });
      Pp.fn((wm) => clamp(wm - 4.05, 0, 1.12), COL.dim, 1.5, [5, 3]);
      Pp.fn((wm) => clamp(M.S * (wm - 4.05) + (1 - M.S) * (1.12 - M.phi0), 0, 1.12), COL.a4, 2.5);
      const meas = [['Al', 4.28, 0.72], ['Ti', 4.33, 0.50], ['W', 4.55, 0.67], ['Mo', 4.6, 0.68], ['Au', 5.1, 0.80], ['Pt', 5.65, 0.90], ['Ni', 5.15, 0.61]];
      meas.forEach(([n, x, y]) => { Pp.dot(x, y, COL.ef, 4); Pp.label(x + 0.03, y + 0.04, n, COL.ef, { size: 10 }); });
      Pp.label(4.1, 1.12, tr('虚线：Schottky–Mott 理想（S = 1）', 'dashed: Schottky–Mott ideal (S = 1)'), COL.dim, { size: 10 });
      Pp.label(4.1, 1.03, tr(`实线：S = ${M.S.toFixed(2)}（Bardeen 极限 S → 0）`, `solid: S = ${M.S.toFixed(2)} (Bardeen limit S → 0)`), COL.a4, { size: 10 });
      Pp.label(4.1, 0.94, tr('点：典型实测值（离散较大）', 'dots: typical measured values (large scatter)'), COL.ef, { size: 10 });
      const r = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('镜像力降低：电子感到自己的“镜像”吸引', 'Image-force lowering: an electron is attracted by its own image'));
      const x0 = r.x + 40, x1 = r.x + r.w - 20, y0 = r.y + 70, sc = 260;
      const xm = Math.sqrt(1.602e-19 / (16 * Math.PI * 11.7 * 8.854e-14 * P.E));   // cm
      const span = Math.max(6 * xm, 2e-7);
      const phi = (x) => 0.7 - P.E * x - 1.602e-19 / (16 * Math.PI * 11.7 * 8.854e-14 * Math.max(x, 1e-9));
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2.5; g.ctx.beginPath();
      for (let i = 1; i <= 200; i++) { const x = span * i / 200, y = y0 + (0.7 - phi(x)) * sc; i > 1 ? g.ctx.lineTo(x0 + (x / span) * (x1 - x0), Math.min(r.y + r.h - 30, y)) : g.ctx.moveTo(x0 + (x / span) * (x1 - x0), Math.min(r.y + r.h - 30, y)); }
      g.ctx.stroke();
      g.ctx.strokeStyle = COL.dim; g.ctx.setLineDash([4, 3]); g.ctx.lineWidth = 1; g.ctx.beginPath(); g.ctx.moveTo(x0, y0); g.ctx.lineTo(x1, y0 + P.E * span * sc); g.ctx.stroke(); g.ctx.setLineDash([]);
      g.rect(r.x + 10, r.y + 30, x0 - r.x - 10, r.h - 50, 'rgba(154,164,177,0.4)'); g.text(tr('金属', 'metal'), r.x + 24, r.y + r.h - 34, { size: 10, color: COL.dim, align: 'center' });
      const ym = y0 + (0.7 - phi(xm)) * sc;
      g.line(x0 + (xm / span) * (x1 - x0), ym, x0 + (xm / span) * (x1 - x0), y0, COL.a1, 1.5); g.line(x0, y0, x1, y0, COL.grid, 1);
      g.text(`Δφ = √(qℰ/4πε_s) = ${(M.dphi * 1000).toFixed(1)} meV`, r.x + r.w / 2, r.y + r.h - 60, { size: 13, align: 'center', color: COL.a1 });
      g.text(`x_m = ${(xm * 1e7).toFixed(2)} nm`, r.x + r.w / 2, r.y + r.h - 40, { size: 12, align: 'center', color: COL.dim });
    },
    caption(P, M) {
      return [`界面态（悬挂键、金属诱生带隙态 MIGS）像一个“电荷水库”，把 E_F 钉在电中性能级附近，使 φ_B 对金属几乎不敏感（Si 实测 S ≈ 0.27，GaAs ≈ 0.07）。所以选金属很难调势垒，工程上改用硅化物、界面偶极层或重掺杂隧穿来做接触。`,
        `Interface states (dangling bonds, metal-induced gap states) act as a charge reservoir that pins E_F near the charge-neutrality level, making φ_B nearly metal-independent (Si: measured S ≈ 0.27; GaAs ≈ 0.07). So choosing the metal barely tunes the barrier; contacts use silicides, interface dipoles or heavy doping for tunnelling.`];
    },
  });

  /* ───── ohmic_contact ───── */
  L.define('ohmic_contact', {
    params: [
      ND(1e19),
      { k: 'phiB', zh: '势垒高度 φ_B', en: 'Barrier height φ_B', min: 0.2, max: 0.9, step: 0.01, def: 0.6, unit: 'eV' },
    ],
    model(P) {
      const kT = KT(300), ms = 0.26 * 9.109e-31, eps = 11.7 * 8.854e-12, hbar = 1.0546e-34, q = 1.602e-19;
      // E00 = (ħ/2)√(N/m*ε) evaluates directly in volts (= eV per q): 33.5 meV at 1e19 cm⁻³ in Si
      const E00 = (N) => (hbar / 2) * Math.sqrt((N * 1e6) / (ms * eps));
      // Padovani–Stratton / Yu: ρc ≈ (k/qA*T)·exp(qφB/E0), E0 = E00·coth(E00/kT) (TE when E00 ≪ kT, FE when ≫)
      const rho = (N) => { const e00 = E00(N), E0 = e00 / Math.tanh(e00 / kT); return (kT / (112 * 300 * 300)) * Math.exp(P.phiB / E0); };
      void q;
      const sw = []; for (let i = 0; i <= 120; i++) { const N = Math.pow(10, 15 + i * 6 / 120); sw.push([N, rho(N)]); }
      const W = Math.sqrt(2 * 11.7 * 8.854e-14 * P.phiB / (1.602e-19 * P.Nd));
      return { e00: E00(P.Nd), kT, rho: rho(P.Nd), sw, W };
    },
    init(S) { S.e = []; S.acc = 0; },
    step(S, dt, P, M) {
      S.acc += dt * 6; while (S.acc > 1) { S.acc--; S.e.push({ t: 0, y: S.R(), mode: M.e00 > 1.5 * M.kT ? 'fe' : M.e00 > 0.5 * M.kT ? 'tfe' : 'te' }); }
      S.e.forEach((e) => { e.t += dt; }); S.e = S.e.filter((e) => e.t < 1.6);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('金属 / n⁺ 半导体：掺杂越重，势垒越薄', 'Metal / n⁺ semiconductor: heavier doping → thinner barrier'));
      const x0 = r.x + r.w * 0.3, x1 = r.x + r.w - 20, yF = r.y + r.h * 0.66, sc = 220;
      const span = 60e-7, W = Math.min(M.W, span);
      g.rect(r.x + 14, yF, x0 - r.x - 14, 120, 'rgba(154,164,177,0.45)'); g.line(r.x + 14, yF, x0, yF, COL.ef, 2);
      g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2.5; g.ctx.beginPath();
      for (let i = 0; i <= 120; i++) { const x = span * i / 120, E = x < W ? P.phiB * Math.pow(1 - x / W, 2) : 0; const px = x0 + (x / span) * (x1 - x0), py = yF - E * sc - 6; i ? g.ctx.lineTo(px, py) : g.ctx.moveTo(px, py); }
      g.ctx.stroke(); g.line(x0, yF, x1, yF, COL.ef, 1.5, [6, 4]);
      g.text(tr(`耗尽宽度 W = ${(M.W * 1e7).toFixed(1)} nm`, `depletion W = ${(M.W * 1e7).toFixed(1)} nm`), r.x + r.w / 2, r.y + 40, { size: 13, align: 'center' });
      const mode = M.e00 > 1.5 * M.kT ? 'fe' : M.e00 > 0.5 * M.kT ? 'tfe' : 'te';
      S.e.forEach((e) => {
        const u = e.t / 1.6, E = mode === 'fe' ? 0.03 : mode === 'tfe' ? P.phiB * 0.45 : P.phiB + 0.05;
        const px = x1 - u * (x1 - r.x - 30), xx = ((px - x0) / (x1 - x0)) * span;
        const barrier = xx > 0 && xx < W ? P.phiB * Math.pow(1 - xx / W, 2) : 0;
        const yy = mode === 'te' ? Math.max(barrier, 0) + 0.03 : E;
        g.electron(px, yF - yy * sc - 10 - e.y * 6, 3.5, 0.9);
      });
      const lab = { te: tr('热电子发射 (TE)：E₀₀ ≪ kT，整流', 'thermionic emission (TE): E₀₀ ≪ kT, rectifying'), tfe: tr('热–场发射 (TFE)：E₀₀ ≈ kT', 'thermionic-field emission (TFE): E₀₀ ≈ kT'), fe: tr('场发射 (FE)：E₀₀ ≫ kT，直接隧穿 → 欧姆', 'field emission (FE): E₀₀ ≫ kT, direct tunnelling → ohmic') }[mode];
      g.text(lab, r.x + r.w / 2, r.y + r.h - 46, { size: 12, align: 'center', color: COL.ef });
      g.text(`E₀₀ = (qħ/2)√(N_D/m*ε_s) = ${(M.e00 * 1000).toFixed(1)} meV   kT = ${(M.kT * 1000).toFixed(1)} meV`, r.x + r.w / 2, r.y + r.h - 24, { size: 11, align: 'center', color: COL.dim });
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [1e15, 1e21], y: [1e-9, 1e5], logx: true, logy: true, title: tr('比接触电阻率 ρ_c vs 掺杂', 'Specific contact resistivity ρ_c vs doping'), xl: 'N_D (cm⁻³)', yl: 'ρ_c (Ω·cm²)' });
      Pr.curve(M.sw.map((s) => s[0]), M.sw.map((s) => s[1]), COL.a3, 2.5); Pr.dot(P.Nd, M.rho, COL.ef);
      Pr.hline(1e-8, COL.dim, [3, 3], tr('先进节点需求 ~10⁻⁹–10⁻⁸', 'advanced-node target ~10⁻⁹–10⁻⁸'));
    },
    caption(P, M) {
      return [`欧姆接触不靠“没有势垒”，而靠势垒薄到电子可以直接隧穿：W ∝ 1/√N_D，ρ_c ∝ exp(qφ_B/E₀₀) ∝ exp(φ_B/√N_D)。当前 ρ_c ≈ ${sci(M.rho, 2)} Ω·cm²。所以接触区都做 n⁺/p⁺（>10²⁰ cm⁻³）再加硅化物。`,
        `An ohmic contact is not "no barrier" but a barrier thin enough to tunnel through: W ∝ 1/√N_D and ρ_c ∝ exp(qφ_B/E₀₀) ∝ exp(φ_B/√N_D). Now ρ_c ≈ ${sci(M.rho, 2)} Ω·cm². Hence contacts are n⁺/p⁺ (>10²⁰ cm⁻³) plus a silicide.`];
    },
  });

  /* ───── heterojunction ───── */
  L.define('heterojunction', {
    params: [
      { k: 'x', zh: 'AlₓGa₁₋ₓAs 中 Al 组分 x', en: 'Al fraction x in AlₓGa₁₋ₓAs', min: 0, max: 0.45, step: 0.01, def: 0.3 },
      { k: 'Nd', zh: 'AlGaAs 掺杂 N_D', en: 'AlGaAs doping N_D', min: 1e16, max: 3e18, def: 1e18, unit: 'cm⁻³', log: true },
    ],
    choices: [{ k: 'view', zh: '视图', en: 'View', opts: [['before', '接触前（真空能级对齐）', 'before contact (vacuum aligned)'], ['after', '接触后：调制掺杂 2DEG', 'after contact: modulation-doped 2DEG']], def: 'after' }],
    model(P) {
      const Eg1 = 1.424 + 1.247 * P.x, Eg2 = 1.424, dEg = Eg1 - Eg2, dEc = 0.62 * dEg, dEv = dEg - dEc;   // 62:38 rule (Sze)
      const chi1 = 4.07 - dEc, chi2 = 4.07;
      // triangular well: ns from simple charge-control estimate with 5 nm spacer
      const ns = Math.min(1.5e12, 2.5e12 * Math.max(0, dEc - 0.1) * Math.min(1, Math.log10(P.Nd / 1e16) / 2));
      const F = 1.602e-19 * ns / (12.9 * 8.854e-14);     // V/cm at interface
      const E1 = Math.pow(1.0546e-34 * 1.0546e-34 / (2 * 0.067 * 9.109e-31), 1 / 3) * Math.pow(9 * Math.PI * 1.602e-19 * F * 100 / 8, 2 / 3) / 1.602e-19;
      return { Eg1, Eg2, dEc, dEv, chi1, chi2, ns, E1 };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.6);
      const r = g.panel(6, 6, lw - 8, h - 12, P.view === 'before' ? tr('接触前：Anderson 规则 ΔE_c = χ₂ − χ₁', 'Before contact: Anderson rule ΔE_c = χ₂ − χ₁') : tr('n-AlGaAs / i-GaAs：电子落入界面三角势阱 → 二维电子气', 'n-AlGaAs / i-GaAs: electrons fall into the interface well → 2DEG'));
      const mid = r.x + r.w / 2, yE = (E) => r.y + r.h * 0.62 - E * 120;
      if (P.view === 'before') {
        const vac = 1.9;
        g.line(r.x + 20, yE(vac), r.x + r.w - 20, yE(vac), COL.dim, 1, [4, 3]); g.text(tr('真空能级', 'vacuum level'), mid, yE(vac) - 9, { size: 10, color: COL.dim, align: 'center' });
        const draw1 = (xa, xb, chi, Eg, nm) => { const Ec = vac - (chi - 4.07) - 4.07 * 0 - chi + 4.07 - 4.07 + 4.07 - chi + 0; void Ec; };
        void draw1;
        const EcL = vac - (M.chi1 - 3.0), EcR = vac - (M.chi2 - 3.0);
        g.line(r.x + 20, yE(EcL), mid - 10, yE(EcL), COL.ec, 2.5); g.line(r.x + 20, yE(EcL - M.Eg1), mid - 10, yE(EcL - M.Eg1), COL.ev, 2.5);
        g.line(mid + 10, yE(EcR), r.x + r.w - 20, yE(EcR), COL.ec, 2.5); g.line(mid + 10, yE(EcR - M.Eg2), r.x + r.w - 20, yE(EcR - M.Eg2), COL.ev, 2.5);
        g.text(`AlGaAs  E_g = ${M.Eg1.toFixed(3)} eV`, (r.x + mid) / 2, yE(EcL - M.Eg1) + 18, { size: 11, align: 'center' });
        g.text(`GaAs  E_g = ${M.Eg2.toFixed(3)} eV`, (mid + r.x + r.w) / 2, yE(EcR - M.Eg2) + 18, { size: 11, align: 'center' });
        g.arrow(mid, yE(EcL), mid, yE(EcR), COL.a1, 1.5, 5); g.text(`ΔE_c = ${M.dEc.toFixed(3)} eV`, mid + 6, (yE(EcL) + yE(EcR)) / 2, { color: COL.a1, size: 11 });
        g.arrow(mid, yE(EcL - M.Eg1), mid, yE(EcR - M.Eg2), COL.a3, 1.5, 5); g.text(`ΔE_v = ${M.dEv.toFixed(3)} eV`, mid + 6, (yE(EcL - M.Eg1) + yE(EcR - M.Eg2)) / 2, { color: COL.a3, size: 11 });
        g.text(tr('I 型（跨立）：窄带隙材料的导带底和价带顶都在宽带隙材料之内', 'Type I (straddling): the narrow-gap material\'s band edges lie inside the wide gap'), mid, r.y + r.h - 20, { size: 11, color: COL.dim, align: 'center' });
      } else {
        const EF = 0, EcR0 = 0.08, xi = mid;
        // GaAs side: triangular well dipping below EF near the interface
        g.ctx.strokeStyle = COL.ec; g.ctx.lineWidth = 2.5; g.ctx.beginPath();
        for (let i = 0; i <= 100; i++) { const u = i / 100, x = xi + u * (r.x + r.w - 20 - xi), E = EcR0 + 0.25 * (1 - Math.exp(-u * 5)) - 0.12; i ? g.ctx.lineTo(x, yE(E)) : g.ctx.moveTo(x, yE(E)); }
        g.ctx.stroke();
        g.ctx.beginPath(); g.ctx.strokeStyle = COL.ec;
        for (let i = 0; i <= 100; i++) { const u = i / 100, x = xi - u * (xi - r.x - 20), E = -0.04 + M.dEc + 0.18 * Math.min(1, u * 2.2) * (2 - Math.min(1, u * 2.2)) - 0.15 * Math.max(0, u - 0.5); i ? g.ctx.lineTo(x, yE(E)) : g.ctx.moveTo(x, yE(E)); }
        g.ctx.stroke();
        g.line(xi, yE(-0.04 + M.dEc), xi, yE(-0.04), COL.ec, 2.5);
        g.line(r.x + 20, yE(EF), r.x + r.w - 20, yE(EF), COL.ef, 1.5, [6, 4]); g.text('E_F', r.x + r.w - 22, yE(EF) - 9, { color: COL.ef, align: 'right', size: 11 });
        g.line(xi + 2, yE(-0.04 + M.E1), xi + 60, yE(-0.04 + M.E1), COL.a1, 1.5); g.text(`E₁ ≈ ${(M.E1 * 1000).toFixed(0)} meV`, xi + 64, yE(-0.04 + M.E1), { size: 10, color: COL.a1 });
        for (let i = 0; i < 10; i++) g.electron(xi + 8 + ((i * 9 + S.t * 30) % 46), yE(-0.04 + M.E1 * 0.5) + Math.sin(S.t * 4 + i) * 2, 3.5);
        for (let i = 0; i < 8; i++) g.ion(r.x + 40 + i * (xi - r.x - 90) / 7, yE(M.dEc + 0.25), 1, 4);
        g.text(tr('n-AlGaAs：施主电离（留下正电荷）', 'n-AlGaAs: ionised donors (left behind)'), (r.x + xi) / 2, yE(M.dEc + 0.25) - 18, { size: 10, color: COL.donor, align: 'center' });
        g.text(tr('i-GaAs：电子在界面形成二维电子气，远离电离杂质 → 迁移率极高', 'i-GaAs: 2DEG at the interface, far from ionised donors → very high mobility'), mid, r.y + r.h - 20, { size: 11, color: COL.dim, align: 'center' });
      }
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('数值', 'Numbers'));
      const rows = [['E_g(AlGaAs) = 1.424 + 1.247x', M.Eg1.toFixed(3) + ' eV'], ['ΔE_g', M.dEg ? M.dEg : (M.Eg1 - M.Eg2).toFixed(3) + ' eV'], ['ΔE_c ≈ 0.62ΔE_g', M.dEc.toFixed(3) + ' eV'], ['ΔE_v ≈ 0.38ΔE_g', M.dEv.toFixed(3) + ' eV'], [tr('2DEG 面密度 n_s（估算）', '2DEG sheet density n_s (est.)'), sci(M.ns, 2) + ' cm⁻²'], [tr('μ(77 K) 典型', 'typical μ (77 K)'), '~10⁵ cm²/V·s']];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 40 + i * 28, { color: COL.dim, size: 12 }); g.text(String(b), rp.x + rp.w - 12, rp.y + 40 + i * 28, { align: 'right', size: 12 }); });
      g.text(tr('x > 0.45 后 AlGaAs 变为间接带隙', 'AlGaAs turns indirect above x ≈ 0.45'), rp.x + 12, rp.y + rp.h - 20, { size: 11, color: COL.dim });
    },
    caption(P, M) {
      return ['两种不同禁带的半导体接触时，带边不连续量 ΔE_c、ΔE_v 由材料本身决定（Anderson 规则只是一级近似，实测更准）。这一“能带工程”造就了 HEMT 的二维电子气、HBT 的发射效率、激光器的载流子与光场限制（克罗默、阿尔费罗夫 2000 年诺贝尔奖）。',
        'When two semiconductors with different gaps meet, the band-edge discontinuities ΔE_c and ΔE_v are set by the materials (Anderson\'s rule is only first order; measured offsets are better). This "band engineering" gives the HEMT 2DEG, HBT injection efficiency and laser carrier/optical confinement (Kroemer & Alferov, Nobel 2000).'];
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
