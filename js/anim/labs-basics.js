/* 芯理 DeviceLab — labs: semiconductor fundamentals (Claude). Physics via DevX (js/anim/physx.js → DevPhys). */
(function (root) {
  const L = root.DevLabs, U = L.util, { COL, sci, eng, clamp, tr } = U;
  const X = () => root.DevX;
  const KT = (T) => 8.617333e-5 * T;

  /* ───── crystal_bands: atoms → bands, Kronig–Penney E(k) ───── */
  L.define('crystal_bands', {
    params: [
      { k: 'V0', zh: '势垒高度 V₀', en: 'Barrier height V₀', min: 0, max: 12, step: 0.1, def: 4, unit: 'eV' },
      { k: 'b', zh: '势垒宽度 b', en: 'Barrier width b', min: 0.05, max: 0.4, step: 0.01, def: 0.15, unit: 'nm' },
    ],
    model(P) { return { kp: X().kp(P.V0, 0.4, P.b) }; },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.42);
      // left: N atoms brought together → levels split into bands
      const r = g.panel(6, 6, lw - 8, h - 12, tr('原子靠近：能级分裂成能带（N = 8 个原子）', 'Atoms approach: levels split into bands (N = 8 atoms)'));
      const x0 = r.x + 40, x1 = r.x + r.w - 14, y0 = r.y + r.h - 34, y1 = r.y + 30;
      g.line(x0, y0, x1, y0); g.line(x0, y0, x0, y1);
      g.text(tr('原子间距 r →（右侧为孤立原子）', 'spacing r → (isolated atoms at right)'), (x0 + x1) / 2, y0 + 16, { size: 11, color: COL.dim, align: 'center' });
      g.text('E', x0 - 14, y1, { color: COL.dim });
      const N = 8, levels = [{ E: 0.30, t: 0.11, c: COL.ev, n: 's' }, { E: 0.72, t: 0.15, c: COL.ec, n: 'p' }];
      const rx = (u) => x0 + 10 + u * (x1 - x0 - 20);   // u: 0 = compressed, 1 = isolated
      const ry = (E) => y0 - E * (y0 - y1);
      const ua = 0.28;                                   // equilibrium lattice spacing
      const uCur = 0.28 + 0.62 * (0.5 + 0.5 * Math.cos(S.t * 0.6));
      for (const lv of levels) {
        for (let i = 1; i <= N; i++) {
          g.ctx.strokeStyle = lv.c; g.ctx.globalAlpha = 0.75; g.ctx.lineWidth = 1; g.ctx.beginPath();
          for (let s = 0; s <= 60; s++) {
            const u = s / 60, tt = lv.t * Math.exp(-(u - 0.0) / 0.22) / Math.exp(0);
            const E = lv.E + 2 * tt * Math.cos((i * Math.PI) / (N + 1)) * (lv.n === 'p' ? 1 : -1);
            s ? g.ctx.lineTo(rx(u), ry(E)) : g.ctx.moveTo(rx(u), ry(E));
          }
          g.ctx.stroke(); g.ctx.globalAlpha = 1;
        }
      }
      g.line(rx(ua), y0, rx(ua), y1, COL.dim, 1, [3, 3]);
      g.text(tr('晶格常数 a', 'lattice const. a'), rx(ua) + 3, y1 + 6, { size: 10, color: COL.dim });
      g.line(rx(uCur), y0, rx(uCur), y1, COL.ef, 1.5);
      // atoms row at bottom whose spacing follows uCur
      const sp = 8 + uCur * 26;
      for (let i = 0; i < N; i++) { const ax = (x0 + x1) / 2 + (i - (N - 1) / 2) * sp; g.ctx.fillStyle = '#9fb3c8'; g.ctx.beginPath(); g.ctx.arc(ax, y0 - 12, 4, 0, 7); g.ctx.fill(); }
      g.text(tr('导带（由 p 态演化）', 'conduction band (from p)'), x1 - 4, ry(0.95), { size: 10, color: COL.ec, align: 'right' });
      g.text(tr('价带（由 s 态演化）', 'valence band (from s)'), x1 - 4, ry(0.06), { size: 10, color: COL.ev, align: 'right' });

      // right: Kronig–Penney E(k)
      const rr = { x: lw + 4, y: 6, w: w - lw - 10, h: Math.round(h * 0.62) };
      const kp = M.kp, Emax = 8;
      const Pk = g.plot(rr, { x: [-1, 1], y: [0, Emax], title: tr('Kronig–Penney 模型：E(k)（约化布里渊区）', 'Kronig–Penney: E(k), reduced zone'), xl: 'k · a/π', yl: 'E (eV)' });
      // shade gaps
      kp.gaps.forEach(([a, b]) => { if (a < Emax) { g.ctx.fillStyle = 'rgba(255,209,102,0.10)'; g.ctx.fillRect(Pk.X0, Pk.sy(Math.min(b, Emax)), Pk.X1 - Pk.X0, Pk.sy(a) - Pk.sy(Math.min(b, Emax))); Pk.label(0.62, Math.min((a + b) / 2, Emax - 0.2), tr('禁带', 'gap') + ' ' + (b - a).toFixed(2) + ' eV', COL.ef, { size: 10 }); } });
      kp.bands.forEach((bd, bi) => {
        const ks = bd.map((p) => p[0]), Es = bd.map((p) => p[1]);
        Pk.curve(ks, Es, bi % 2 ? COL.a2 : COL.a4, 2); Pk.curve(ks.map((k) => -k), Es, bi % 2 ? COL.a2 : COL.a4, 2);
      });
      Pk.fn((k) => (0.0381 / (0.4 * 0.4)) * Math.PI * Math.PI * k * k, COL.dim, 1, [3, 4]);   // free electron, ħ²k²/2m with a = 0.4 nm (cm units folded)
      Pk.label(-0.95, Emax - 0.5, tr('虚线：自由电子 ħ²k²/2m', 'dashed: free electron ħ²k²/2m'), COL.dim, { size: 10 });
      // bottom right: metal / semiconductor / insulator filling
      const br = g.panel(lw + 4, rr.y + rr.h + 6, w - lw - 10, h - rr.h - 18, tr('能带填充决定导电性（T > 0）', 'Band filling decides conduction (T > 0)'));
      const cols = [[tr('金属', 'Metal'), 0, 0.55], ['Si  Eg=1.12 eV', 1.12, 0], ['SiO₂  Eg≈9 eV', 9, 0]];
      const cw = br.w / 3;
      cols.forEach(([nm, Eg, part], i) => {
        const cx = br.x + cw * i + 14, bw = cw - 28, top = br.y + 26, bot = br.y + br.h - 22, mid = (top + bot) / 2;
        const gap = Eg === 0 ? 0 : Math.min(bot - top - 30, 10 + Eg * 5);
        const vTop = mid + gap / 2, cBot = mid - gap / 2;
        if (Eg === 0) { g.rect(cx, top, bw, bot - top, '#2a3442'); g.rect(cx, mid - 4, bw, bot - mid + 4, 'rgba(78,168,255,0.55)'); }
        else {
          g.rect(cx, top, bw, cBot - top, '#2a3442'); g.rect(cx, vTop, bw, bot - vTop, 'rgba(255,107,107,0.35)');
          const nexc = Eg < 2 ? 4 : 0;
          for (let j = 0; j < nexc; j++) { const ex = cx + 6 + ((j * 37 + S.t * 18) % (bw - 12)); g.electron(ex, cBot - 5, 3); g.hole(cx + 6 + ((j * 53 + S.t * 11) % (bw - 12)), vTop + 5, 3); }
        }
        g.text(nm, cx + bw / 2, bot + 11, { size: 10, align: 'center', color: COL.dim });
      });
    },
    caption(P, M) {
      const g1 = M.kp.gaps[0] ? (M.kp.gaps[0][1] - M.kp.gaps[0][0]).toFixed(2) : '0';
      return [`周期势在 k = ±π/a 处打开禁带（第一禁带 ≈ ${g1} eV）；V₀ → 0 时禁带消失，回到自由电子抛物线。左图：原子越靠近，轨道交叠越大，N 个相同能级分裂成 N 个能级组成的能带。`,
        `The periodic potential opens gaps at k = ±π/a (first gap ≈ ${g1} eV); as V₀ → 0 the gaps close and the free-electron parabola returns. Left: as atoms approach, orbital overlap splits N identical levels into a band of N levels.`];
    },
  });

  /* ───── effective_mass: wave packet in a band, holes ───── */
  L.define('effective_mass', {
    params: [
      { k: 'E', zh: '外加电场 E', en: 'Applied field E', min: 0, max: 1, step: 0.01, def: 0.4, unit: tr('（相对）', '(rel.)'), fmt: (v) => v.toFixed(2) },
      { k: 'tau', zh: '散射时间 τ', en: 'Scattering time τ', min: 0.2, max: 20, def: 1.5, unit: 's(anim)', log: true },
    ],
    choices: [{ k: 'who', zh: '载流子', en: 'Carrier', opts: [['e', '导带电子', 'CB electron'], ['h', '价带空穴', 'VB hole']] }],
    resetOn: ['who'],
    init(S) { S.k = 0; S.x = 0; S.trail = []; S.flash = 0; },
    step(S, dt, P) {
      // tight-binding band E = ∓2t cos(ka); ħ dk/dt = −qE for electrons (hole state moves the same way in k)
      S.k += P.E * dt * 1.2;   // field arrow points −x ⇒ ħ dk/dt = −qE > 0 (the hole state shifts the same way in k)
      if (S.k < -1) S.k += 2; if (S.k > 1) S.k -= 2;                      // Bloch: k wraps in the zone
      if (S.R() < dt / P.tau) { S.k = 0; S.flash = 0.3; }                  // scattering resets the distribution
      S.flash = Math.max(0, S.flash - dt);
      const v = P.who === 'e' ? Math.sin(Math.PI * S.k) : -Math.sin(Math.PI * S.k); // group velocity ∝ dE/dk
      S.x += v * dt * 40; S.trail.push(S.x); if (S.trail.length > 300) S.trail.shift();
    },
    draw(g, S, P) {
      const w = g.w, h = g.h, hw = Math.round(w * 0.5);
      const Pk = g.plot({ x: 6, y: 6, w: hw - 10, h: h - 12 }, { x: [-1, 1], y: [-2.6, 2.6], title: tr('E–k 色散关系（紧束缚带）', 'E–k dispersion (tight-binding band)'), xl: 'k · a/π', yl: 'E', yticks: false });
      const isE = P.who === 'e';
      const Eb = (k) => (isE ? 1.4 - Math.cos(Math.PI * k) : -1.4 + Math.cos(Math.PI * k));
      Pk.fn(Eb, isE ? COL.ec : COL.ev, 2.5);
      Pk.fn((k) => (isE ? 0.4 + 0.5 * Math.PI * Math.PI * k * k : -0.4 - 0.5 * Math.PI * Math.PI * k * k), COL.dim, 1, [4, 4]);
      Pk.label(0.05, isE ? 0.5 : -0.5, tr('抛物线近似 → 有效质量 m* = ħ²/(d²E/dk²)', 'parabolic fit → m* = ħ²/(d²E/dk²)'), COL.dim, { size: 10, base: isE ? 'top' : 'bottom' });
      if (isE) { Pk.dot(S.k, Eb(S.k), COL.e, 7); }
      else {
        for (let i = -20; i <= 20; i++) { const k = i / 20; if (Math.abs(k - S.k) > 0.04) Pk.dot(k, Eb(k), COL.e, 3); }
        g.hole(Pk.sx(S.k), Pk.sy(Eb(S.k)), 7);
      }
      Pk.label(-0.95, 2.3, tr('band top: m* < 0', 'band top: m* < 0'), COL.dim, { size: 10 });
      if (S.flash > 0) Pk.label(S.k, Eb(S.k) + (isE ? 0.4 : -0.4), tr('散射！', 'scatter!'), COL.ef, { align: 'center' });
      // right: real-space motion
      const rp = g.panel(hw + 2, 6, w - hw - 8, h - 12, tr('实空间运动（群速度 v = (1/ħ)dE/dk）', 'Real-space motion (group velocity v = (1/ħ) dE/dk)'));
      const cy = rp.y + rp.h * 0.42, cx = rp.x + rp.w / 2;
      g.arrow(rp.x + rp.w - 30, rp.y + 40, rp.x + rp.w - 110, rp.y + 40, COL.field, 2);
      g.text(tr('电场 E', 'field E'), rp.x + rp.w - 120, rp.y + 40, { color: COL.field, align: 'right' });
      const xs = S.trail, base = xs.length ? xs[xs.length - 1] : 0;
      g.ctx.strokeStyle = 'rgba(255,255,255,0.25)'; g.ctx.beginPath();
      xs.forEach((x, i) => { const px = cx + (x - base) * 0 + (x - xs[0]) * 0.0 + ((x % (rp.w - 40) + (rp.w - 40)) % (rp.w - 40)) - rp.w / 2 + 20; const py = cy + 70 - i * 0.2; i ? g.ctx.lineTo(px, py) : g.ctx.moveTo(px, py); });
      g.ctx.stroke();
      const px = cx + ((base % (rp.w - 40) + (rp.w - 40)) % (rp.w - 40)) - rp.w / 2 + 20;
      isE ? g.electron(px, cy, 8) : g.hole(px, cy, 8);
      const v = isE ? Math.sin(Math.PI * S.k) : -Math.sin(Math.PI * S.k);
      g.arrow(px, cy + 18, px + v * 60, cy + 18, COL.ef, 2);
      g.text('v', px + v * 60 + (v > 0 ? 6 : -12), cy + 18, { color: COL.ef });
      const lines = isE
        ? [tr('电子在电场中加速：ħ dk/dt = −qE', 'Electron in a field: ħ dk/dt = −qE'), tr('能带底附近 m* > 0：像自由粒子一样被加速', 'Near the band bottom m* > 0: accelerates like a free particle'), tr('越过拐点后 dE/dk 减小 → 减速；无散射时发生布洛赫振荡', 'Past the inflection dE/dk falls → it slows; without scattering: Bloch oscillation'), tr('实际晶体中 τ ~ 0.1 ps，远在到达区边界前就被散射', 'Real crystals: τ ~ 0.1 ps, scattering long before the zone edge')]
        : [tr('满带中的一个空态 = 空穴', 'An empty state in a full band = a hole'), tr('所有电子（含空态）的 k 一起移动', 'All electrons (and the vacancy) shift in k together'), tr('价带顶 m* < 0 的“缺失电子”行为等效于 +q、m*ₕ > 0 的粒子', 'The missing electron at the band top (m* < 0) acts as +q, m*ₕ > 0'), tr('空穴沿电场方向漂移，与电子相反', 'Holes drift along the field, opposite to electrons')];
      lines.forEach((s, i) => g.text(s, rp.x + 14, rp.y + rp.h - 86 + i * 19, { size: 12, color: i ? COL.dim : COL.text }));
    },
    caption(P) {
      return P.who === 'e'
        ? ['有效质量把晶格周期势的全部影响“打包”进 m*：Si 电子 m*ₗ = 0.98 m₀、m*ₜ = 0.19 m₀，GaAs 电子 0.067 m₀（越轻迁移率越高）。', 'The effective mass packs the whole periodic-potential effect into m*: Si electrons mₗ* = 0.98 m₀, mₜ* = 0.19 m₀; GaAs 0.067 m₀ (lighter → higher mobility).']
        : ['空穴不是“真实粒子”，而是近满价带的集体描述：带正电荷、正有效质量（Si 重空穴 ≈ 0.49 m₀，轻空穴 ≈ 0.16 m₀）。', 'A hole is not a real particle but a description of a nearly full band: positive charge, positive effective mass (Si heavy hole ≈ 0.49 m₀, light hole ≈ 0.16 m₀).'];
    },
  });

  /* ───── carrier_stats: DOS × Fermi function ───── */
  L.define('carrier_stats', {
    params: [
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 50, max: 700, step: 5, def: 300, unit: 'K' },
      { k: 'ef', zh: '费米能级 E_F − Eᵢ', en: 'Fermi level E_F − Eᵢ', min: -0.62, max: 0.62, step: 0.005, def: 0.2, unit: 'eV', fmt: (v) => v.toFixed(3) },
    ],
    model(P) {
      const m = X().mat('si'), Eg = X().Eg('si', P.T), ni = X().ni('si', P.T), Nc = X().Nc('si', P.T), Nv = X().Nv('si', P.T);
      const kT = KT(P.T);
      const Ei = Eg / 2 + 0.5 * kT * Math.log(Nv / Nc);                 // true intrinsic level (slightly below midgap in Si)
      const niI = Math.sqrt(Nc * Nv) * Math.exp(-Eg / (2 * kT));         // nᵢ consistent with the N꜀, Nᵥ, E_g used here
      const EF = Ei + P.ef; void m;
      const nB = Nc * Math.exp(-(Eg - EF) / kT), pB = Nv * Math.exp(-EF / kT);
      const n = Nc * X().F12((EF - Eg) / kT), p = Nv * X().F12(-EF / kT);
      return { Eg, ni, niI, Ei, Nc, Nv, EF, kT, n, p, nB, pB };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, pw = Math.round(w * 0.62);
      const r = g.panel(6, 6, pw - 8, h - 12, tr('态密度 g(E) × 占据概率 f(E) = 载流子分布', 'Density of states g(E) × occupancy f(E) = carriers'));
      const yE = (E) => r.y + r.h - 24 - ((E + 0.45) / (M.Eg + 0.9)) * (r.h - 50);
      const ax = r.x + 70, f0 = r.x + 230, gx = r.x + 280, gw = r.w - 300;
      // energy axis and bands
      g.line(ax, yE(-0.45), ax, yE(M.Eg + 0.45));
      g.rect(ax - 50, yE(M.Eg + 0.45), 50, yE(M.Eg) - yE(M.Eg + 0.45), 'rgba(95,179,255,0.18)');
      g.rect(ax - 50, yE(0), 50, yE(-0.45) - yE(0), 'rgba(255,123,114,0.18)');
      g.text('E꜀', ax - 56, yE(M.Eg), { color: COL.ec, align: 'right' }); g.text('Eᵥ', ax - 56, yE(0), { color: COL.ev, align: 'right' });
      g.line(ax - 50, yE(M.EF), r.x + r.w - 10, yE(M.EF), COL.ef, 1.4, [6, 4]); g.text('E_F', ax - 56, yE(M.EF), { color: COL.ef, align: 'right' });
      g.line(ax - 50, yE(M.Ei), ax, yE(M.Ei), COL.ei, 1, [2, 3]); g.text('Eᵢ', ax - 56, yE(M.Ei) + 1, { color: COL.ei, align: 'right', size: 10 });
      // Fermi function
      g.text('f(E)', (ax + f0) / 2, r.y + 26, { color: COL.ef, align: 'center' });
      g.ctx.strokeStyle = COL.ef; g.ctx.lineWidth = 2; g.ctx.beginPath();
      for (let i = 0; i <= 200; i++) { const E = -0.45 + (M.Eg + 0.9) * i / 200, f = 1 / (1 + Math.exp((E - M.EF) / M.kT)); const x = ax + 8 + f * (f0 - ax - 16); i ? g.ctx.lineTo(x, yE(E)) : g.ctx.moveTo(x, yE(E)); }
      g.ctx.stroke(); g.text('0', ax + 8, r.y + r.h - 12, { size: 10, color: COL.dim, align: 'center' }); g.text('1', f0 - 8, r.y + r.h - 12, { size: 10, color: COL.dim, align: 'center' });
      g.line(f0 - 8, yE(-0.45), f0 - 8, yE(M.Eg + 0.45), COL.grid, 1, [2, 3]);
      // DOS and carrier densities (normalised for display)
      g.text('g(E)  ·  n(E) = g꜀f  ·  p(E) = gᵥ(1−f)', gx + gw / 2, r.y + 26, { color: COL.dim, align: 'center', size: 11 });
      const sc = gw / 0.55;
      const drawDOS = (sign) => {
        g.ctx.strokeStyle = sign > 0 ? COL.ec : COL.ev; g.ctx.lineWidth = 1.4; g.ctx.beginPath();
        for (let i = 0; i <= 80; i++) { const d = 0.45 * i / 80, E = sign > 0 ? M.Eg + d : -d; const x = gx + Math.sqrt(d) * sc * 0.6; i ? g.ctx.lineTo(x, yE(E)) : g.ctx.moveTo(x, yE(E)); }
        g.ctx.stroke();
        // occupied part, amplified so it is visible
        let mx = 0; const vals = [];
        for (let i = 0; i <= 120; i++) { const d = 0.45 * i / 120, E = sign > 0 ? M.Eg + d : -d, f = 1 / (1 + Math.exp((E - M.EF) / M.kT)); const occ = Math.sqrt(d) * (sign > 0 ? f : 1 - f); vals.push([E, occ]); mx = Math.max(mx, occ); }
        const amp = mx > 0 ? Math.min(1e30, 0.7 / mx) : 1;
        g.ctx.fillStyle = sign > 0 ? 'rgba(78,168,255,0.55)' : 'rgba(255,107,107,0.55)'; g.ctx.beginPath(); g.ctx.moveTo(gx, yE(vals[0][0]));
        vals.forEach(([E, o]) => g.ctx.lineTo(gx + o * amp * sc * 0.6, yE(E))); g.ctx.lineTo(gx, yE(vals[vals.length - 1][0])); g.ctx.fill();
        g.text(tr('×', '×') + sci(amp, 1) + tr(' 放大', ' magnified'), gx + gw - 4, yE(sign > 0 ? M.Eg + 0.3 : -0.3), { size: 10, color: COL.dim, align: 'right' });
      };
      drawDOS(1); drawDOS(-1);
      // thermal jiggle of a few carriers
      for (let i = 0; i < 10; i++) { const R = Math.sin(i * 12.9898 + S.t * (0.7 + i * 0.05)); const d = M.kT * (1 + Math.abs(R) * 2); g.electron(gx + 30 + i * 18, yE(M.Eg + d), 3, 0.8); g.hole(gx + 40 + i * 18, yE(-d), 3, 0.8); }
      // readouts
      const rx = pw + 4, rw = w - pw - 10;
      const rp = g.panel(rx, 6, rw, h - 12, tr('计算结果（Si）', 'Results (Si)'));
      const L1 = [
        ['E_g(T)', M.Eg.toFixed(3) + ' eV'], ['kT', (M.kT * 1000).toFixed(1) + ' meV'],
        ['N꜀', sci(M.Nc) + ' cm⁻³'], ['Nᵥ', sci(M.Nv) + ' cm⁻³'], ['nᵢ = √(N꜀Nᵥ)e^(−E_g/2kT)', sci(M.niI) + ' cm⁻³'], [tr('nᵢ（实验校准）', 'nᵢ (calibrated)'), sci(M.ni) + ' cm⁻³'],
        ['n (FD)', sci(M.n) + ' cm⁻³'], ['p (FD)', sci(M.p) + ' cm⁻³'],
        ['n (Boltzmann)', sci(M.nB) + ' cm⁻³'], ['n·p / nᵢ²', (M.n * M.p / (M.niI * M.niI)).toPrecision(3)],
      ];
      L1.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 36 + i * 24, { color: COL.dim }); g.text(b, rp.x + rp.w - 12, rp.y + 36 + i * 24, { align: 'right' }); });
      const deg = Math.abs(M.n - M.nB) / M.n > 0.05 || Math.abs(M.p - M.pB) / M.p > 0.05;
      g.text(deg ? tr('⚠ 简并：E_F 距带边 < 3kT，玻尔兹曼近似失效', '⚠ degenerate: E_F within 3kT of a band edge; Boltzmann fails') : tr('✓ 非简并：玻尔兹曼近似成立', '✓ non-degenerate: Boltzmann holds'),
        rp.x + 12, rp.y + rp.h - 22, { size: 11, color: deg ? COL.h : COL.a1 });
    },
    caption(P, M) {
      return [`E_F 每上移 kT（${(M.kT * 1000).toFixed(0)} meV），n 增大 e 倍、p 减小 e 倍，乘积 np = nᵢ² 保持不变（质量作用定律，非简并时成立）。`,
        `Raising E_F by kT (${(M.kT * 1000).toFixed(0)} meV) multiplies n by e and divides p by e; the product np = nᵢ² stays fixed (mass-action law, non-degenerate case).`];
    },
  });

  /* ───── doping: lattice with donors/acceptors and ionisation ───── */
  L.define('doping', {
    params: [
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 20, max: 500, step: 5, def: 300, unit: 'K' },
      { k: 'N', zh: '掺杂浓度', en: 'Doping', min: 1e14, max: 1e18, def: 1e16, unit: 'cm⁻³', log: true },
    ],
    choices: [{ k: 'type', zh: '杂质', en: 'Dopant', opts: [['n', '磷 P（施主）', 'Phosphorus (donor)'], ['p', '硼 B（受主）', 'Boron (acceptor)']] }],
    resetOn: ['type'],
    model(P) {
      const n = P.type === 'n';
      const eq = X().eq({ mat: 'si', T: P.T, Nd: n ? P.N : 0, Na: n ? 0 : P.N });
      const frac = n ? eq.NdIon / P.N : eq.NaIon / P.N;
      return { eq, frac: clamp(frac, 0, 1), n };
    },
    init(S) { S.sites = []; for (let i = 0; i < 6; i++) S.sites.push({ ion: true, ph: i * 1.7, ex: 0, ey: 0, vx: 0, vy: 0 }); },
    step(S, dt, P, M) {
      const kT = KT(P.T), Ed = 0.045, rate = 3 * Math.exp(-Ed / kT) * 0 + 1.5;
      S.sites.forEach((s, i) => {
        // each site is ionised with probability = ionisation fraction; flip with a rate so it looks dynamic
        if (S.R() < dt * rate * 0.5) s.ion = S.R() < M.frac;
        if (s.ion) { s.vx += (S.R() - 0.5) * 900 * dt * Math.sqrt(P.T / 300); s.vy += (S.R() - 0.5) * 900 * dt * Math.sqrt(P.T / 300); s.vx *= 0.97; s.vy *= 0.97; s.ex += s.vx * dt; s.ey += s.vy * dt; }
        else { s.ex *= 0.85; s.ey *= 0.85; s.vx = s.vy = 0; }
        s.ph += dt * 3;
      });
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.56);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('硅晶格（二维示意，每个 Si 有 4 个共价键）', 'Si lattice (2-D sketch: each Si has 4 covalent bonds)'));
      const nx = 7, ny = 5, sp = Math.min((r.w - 40) / nx, (r.h - 60) / ny), ox = r.x + (r.w - sp * (nx - 1)) / 2, oy = r.y + 40 + (r.h - 60 - sp * (ny - 1)) / 2;
      const dop = [[1, 1], [4, 1], [2, 3], [5, 3], [0, 4], [6, 0]];
      const isD = (i, j) => dop.findIndex(([a, b]) => a === i && b === j);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = ox + i * sp, y = oy + j * sp;
        if (i < nx - 1) { g.line(x + 9, y - 2, x + sp - 9, y - 2, '#4a5b70', 1.5); g.line(x + 9, y + 2, x + sp - 9, y + 2, '#4a5b70', 1.5); }
        if (j < ny - 1) { g.line(x - 2, y + 9, x - 2, y + sp - 9, '#4a5b70', 1.5); g.line(x + 2, y + 9, x + 2, y + sp - 9, '#4a5b70', 1.5); }
      }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = ox + i * sp, y = oy + j * sp, d = isD(i, j);
        g.ctx.fillStyle = d >= 0 ? (M.n ? COL.donor : COL.acceptor) : '#7d8ea3';
        g.ctx.beginPath(); g.ctx.arc(x, y, 9, 0, 7); g.ctx.fill();
        g.text(d >= 0 ? (M.n ? 'P' : 'B') : 'Si', x, y + 0.5, { size: 9, color: '#0f141b', align: 'center', bold: true });
        if (d >= 0) {
          const s = S.sites[d];
          if (M.n) {
            if (!s.ion) { const rr = sp * 0.55; g.ctx.strokeStyle = 'rgba(78,168,255,0.35)'; g.ctx.setLineDash([3, 3]); g.ctx.beginPath(); g.ctx.arc(x, y, rr, 0, 7); g.ctx.stroke(); g.ctx.setLineDash([]); g.electron(x + rr * Math.cos(s.ph), y + rr * Math.sin(s.ph), 4); }
            else { g.text('+', x + 11, y - 10, { size: 12, color: COL.donor, bold: true }); g.electron(x + clamp(s.ex, -r.w / 2, r.w / 2), y + clamp(s.ey, -sp, sp), 4); }
          } else {
            if (!s.ion) { g.hole(x + sp * 0.5, y - 2, 4); }
            else { g.text('−', x + 11, y - 10, { size: 13, color: COL.acceptor, bold: true }); g.hole(x + clamp(s.ex, -r.w / 2, r.w / 2), y + clamp(s.ey, -sp, sp), 4); }
          }
        }
      }
      g.text(M.n ? tr('P 有 5 个价电子：第 5 个只被约 45 meV 束缚，室温下几乎都电离成自由电子', 'P has 5 valence electrons: the 5th is bound by only ~45 meV and is ionised at room T')
        : tr('B 有 3 个价电子：缺一个键 = 被束缚的空穴（≈45 meV），电离后空穴自由移动', 'B has 3 valence electrons: the missing bond is a bound hole (~45 meV); once ionised the hole roams'),
      r.x + r.w / 2, r.y + r.h - 14, { size: 11, color: COL.dim, align: 'center' });
      // right: band diagram with dopant level
      const rr = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('能带图中的杂质能级', 'Dopant level in the band diagram'));
      const Eg = 1.12, yE = (E) => rr.y + rr.h - 70 - (E / Eg) * (rr.h - 150), x0 = rr.x + 20, x1 = rr.x + rr.w - 20;
      g.rect(x0, rr.y + 30, x1 - x0, yE(Eg) - rr.y - 30, 'rgba(95,179,255,0.15)'); g.line(x0, yE(Eg), x1, yE(Eg), COL.ec, 2);
      g.rect(x0, yE(0), x1 - x0, rr.y + rr.h - 70 + 20 - yE(0), 'rgba(255,123,114,0.15)'); g.line(x0, yE(0), x1, yE(0), COL.ev, 2);
      const Ed = M.n ? Eg - 0.045 : 0.045;
      const yl = yE(Ed) + (M.n ? 8 : -8);
      g.text(M.n ? 'E_d (E꜀ − 0.045 eV)' : 'E_a (Eᵥ + 0.045 eV)', x1, yl + (M.n ? 10 : -10), { size: 10, color: M.n ? COL.donor : COL.acceptor, align: 'right' });
      for (let i = 0; i < 12; i++) {
        const x = x0 + 14 + i * (x1 - x0 - 28) / 11; g.line(x - 6, yl, x + 6, yl, M.n ? COL.donor : COL.acceptor, 2);
        const ion = i < Math.round(M.frac * 12);
        if (M.n) { ion ? g.electron(x + 4 * Math.sin(S.t * 2 + i), yE(Eg) - 8 - 6 * Math.abs(Math.sin(S.t + i)), 4) : g.electron(x, yl - 6, 4); }
        else { ion ? g.hole(x + 4 * Math.sin(S.t * 2 + i), yE(0) + 8 + 6 * Math.abs(Math.sin(S.t + i)), 4) : g.hole(x, yl + 6, 4); }
      }
      const EFy = yE(M.eq.EFv != null ? M.eq.EFv : Eg / 2);
      g.line(x0, EFy, x1, EFy, COL.ef, 1.5, [6, 4]); g.text('E_F', x0 + 2, EFy - 8, { color: COL.ef, size: 11 });
      const rows = [[tr('电离比例', 'ionised fraction'), (M.frac * 100).toFixed(1) + ' %'], ['n', sci(M.eq.n) + ' cm⁻³'], ['p', sci(M.eq.p) + ' cm⁻³']];
      rows.forEach(([a, b], i) => { g.text(a, rr.x + 14, rr.y + rr.h - 52 + i * 18, { color: COL.dim, size: 11 }); g.text(b, rr.x + rr.w - 14, rr.y + rr.h - 52 + i * 18, { align: 'right', size: 11 }); });
    },
    caption(P, M) {
      return M.n
        ? [`n 型：多子为电子（n ≈ ${sci(M.eq.n)} cm⁻³），少子空穴 p = nᵢ²/n ≈ ${sci(M.eq.p)} cm⁻³。降低温度看看“冻析”：电子回到施主能级上。`, `n-type: electrons are majority (n ≈ ${sci(M.eq.n)} cm⁻³), minority holes p = nᵢ²/n ≈ ${sci(M.eq.p)} cm⁻³. Lower T to see freeze-out: electrons fall back onto donors.`]
        : [`p 型：多子为空穴（p ≈ ${sci(M.eq.p)} cm⁻³），少子电子 n ≈ ${sci(M.eq.n)} cm⁻³。受主接受一个价带电子，在价带留下空穴。`, `p-type: holes are majority (p ≈ ${sci(M.eq.p)} cm⁻³), minority electrons n ≈ ${sci(M.eq.n)} cm⁻³. An acceptor captures a valence electron, leaving a hole.`];
    },
  });

  /* ───── freeze_out: n vs 1000/T ───── */
  L.define('freeze_out', {
    params: [{ k: 'Nd', zh: '施主浓度 N_d', en: 'Donor density N_d', min: 1e13, max: 1e18, def: 1e15, unit: 'cm⁻³', log: true }],
    model(P) {
      const Ts = [], ns = [], nis = [], efs = [];
      for (let i = 0; i <= 160; i++) { const T = 20 + i * 5.5; const eq = X().eq({ mat: 'si', T, Nd: P.Nd, Na: 0 }); Ts.push(T); ns.push(eq.n); nis.push(X().ni('si', T)); efs.push(eq.EFc); }
      return { Ts, ns, nis, efs };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, pw = Math.round(w * 0.6);
      const Tcur = 20 + (0.5 - 0.5 * Math.cos(S.t * 0.35)) * 860;
      const i = Math.round((Tcur - 20) / 5.5);
      const Pn = g.plot({ x: 6, y: 6, w: pw - 8, h: h - 12 }, { x: [20, 900], y: [Math.max(1e8, P.Nd / 1e5), Math.max(P.Nd * 30, 1e17)], logy: true, title: tr('电子浓度随温度变化（Si）', 'Electron density vs temperature (Si)'), xl: 'T (K)', yl: 'n (cm⁻³)' });
      Pn.curve(M.Ts, M.nis, COL.dim, 1.2, [5, 4]); Pn.label(860, M.nis[150], 'nᵢ(T)', COL.dim, { align: 'right', base: 'bottom' });
      Pn.curve(M.Ts, M.ns, COL.e, 2.5); Pn.hline(P.Nd, COL.donor, [3, 3], 'N_d');
      Pn.dot(M.Ts[i], M.ns[i], COL.ef, 5);
      const iA = M.ns.findIndex((v) => v > 0.9 * P.Nd), iB = M.ns.findIndex((v, k) => k > iA && v > 1.1 * P.Nd);
      const tA = iA >= 0 ? M.Ts[iA] : 100, tB = iB >= 0 ? M.Ts[iB] : 900;
      Pn.label((20 + tA) / 2, P.Nd * 3, tr('冻析区', 'freeze-out'), COL.a3, { align: 'center' });
      Pn.label((tA + tB) / 2, P.Nd * 3, tr('非本征（饱和）区', 'extrinsic (saturation)'), COL.a1, { align: 'center' });
      if (iB >= 0) Pn.label((tB + 900) / 2, P.Nd * 3, tr('本征区', 'intrinsic'), COL.a2, { align: 'center' });
      // right: band diagram at current T
      const rp = g.panel(pw + 2, 6, w - pw - 8, h - 12, `T = ${Tcur.toFixed(0)} K`);
      const Eg = X().Eg('si', Tcur), yE = (E) => rp.y + rp.h - 60 - (E / 1.2) * (rp.h - 110);
      const x0 = rp.x + 20, x1 = rp.x + rp.w - 20;
      g.line(x0, yE(Eg), x1, yE(Eg), COL.ec, 2); g.line(x0, yE(0), x1, yE(0), COL.ev, 2);
      g.line(x0, yE(Eg - 0.045), x1, yE(Eg - 0.045), COL.donor, 1, [2, 2]);
      const EFv = Eg + M.efs[i]; g.line(x0, yE(EFv), x1, yE(EFv), COL.ef, 1.5, [6, 4]); g.text('E_F', x1, yE(EFv) - 8, { color: COL.ef, align: 'right', size: 11 });
      g.text('E꜀', x0, yE(Eg) - 8, { color: COL.ec, size: 11 }); g.text('Eᵥ', x0, yE(0) + 10, { color: COL.ev, size: 11 });
      const frac = clamp(M.ns[i] / P.Nd, 0, 3);
      g.text(`n / N_d = ${frac.toFixed(2)}`, rp.x + rp.w / 2, rp.y + rp.h - 30, { align: 'center', size: 13 });
      g.text(`nᵢ = ${sci(M.nis[i])} cm⁻³`, rp.x + rp.w / 2, rp.y + rp.h - 12, { align: 'center', size: 11, color: COL.dim });
    },
    caption(P) {
      return ['低温：热能不足以电离施主（kT ≪ 45 meV），n ≪ N_d；中温：施主全电离，n ≈ N_d 几乎不随温度变化——器件就工作在这里；高温：本征激发 nᵢ 超过 N_d，掺杂失去控制。掺杂越高，进入本征区的温度越高。',
        'Low T: too little thermal energy to ionise donors (kT ≪ 45 meV), n ≪ N_d. Mid T: all donors ionised, n ≈ N_d, nearly T-independent — devices operate here. High T: intrinsic nᵢ exceeds N_d and doping loses control. Heavier doping pushes the intrinsic onset higher.'];
    },
  });

  /* ───── drift_mobility: random walk + drift ───── */
  L.define('drift_mobility', {
    params: [
      { k: 'E', zh: '电场 E', en: 'Field E', min: 0, max: 1e5, step: 100, def: 1000, unit: 'V/cm', fmt: (v) => sci(v, 2) },
      { k: 'N', zh: '杂质浓度 N', en: 'Impurity density N', min: 1e14, max: 1e19, def: 1e15, unit: 'cm⁻³', log: true },
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 100, max: 500, step: 5, def: 300, unit: 'K' },
    ],
    model(P) {
      const mu = X().mob('si', P.T, P.N, 'n'), muh = X().mob('si', P.T, P.N, 'p');
      const vd = X().vd('si', P.E, 'n', P.T, P.N);
      const vth = Math.sqrt(3 * 1.380649e-23 * P.T / (0.26 * 9.109e-31)) * 100;  // cm/s, conductivity mass
      const tau = mu * 1e-4 * 0.26 * 9.109e-31 / 1.602e-19;                         // s
      return { mu, muh, vd, vth, tau };
    },
    init(S) { S.ps = []; for (let i = 0; i < 40; i++) S.ps.push({ x: S.R(), y: S.R(), vx: U.gauss(S.R), vy: U.gauss(S.R), fl: 0 }); S.imp = []; },
    step(S, dt, P, M) {
      const rate = clamp(2.5e-13 / M.tau, 0.5, 30) * 1.4;      // scattering events per anim-second (∝ 1/τ)
      const vdrift = clamp(M.vd / M.vth, 0, 3) * 0.25;          // drift as fraction of thermal speed (display)
      const th = 0.18 * Math.sqrt(P.T / 300);
      S.ps.forEach((p) => {
        p.x += (p.vx * th - vdrift) * dt; p.y += p.vy * th * dt;     // electrons drift against E (E points +x)
        if (S.R() < rate * dt) { p.vx = U.gauss(S.R); p.vy = U.gauss(S.R); p.fl = 0.25; }
        p.fl = Math.max(0, p.fl - dt);
        if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1; if (p.y < 0) { p.y = -p.y; p.vy = -p.vy; } if (p.y > 1) { p.y = 2 - p.y; p.vy = -p.vy; }
      });
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('n 型 Si 中的电子：热运动 + 漂移', 'Electrons in n-Si: thermal motion + drift'));
      const bx = r.x + 30, by = r.y + 50, bw = r.w - 60, bh = r.h - 140;
      g.rect(bx, by, bw, bh, '#1b2430', '#3a4656');
      const nImp = Math.round(clamp(Math.log10(P.N) - 13, 0, 6) * 5);
      for (let i = 0; i < nImp; i++) g.ion(bx + ((i * 97.3) % 1) * 0 + ((i * 0.6180339) % 1) * bw, by + ((i * 0.7548776) % 1) * bh, 1, 4);
      S.ps.forEach((p) => { g.electron(bx + p.x * bw, by + p.y * bh, 4); if (p.fl > 0) { g.ctx.strokeStyle = 'rgba(255,209,102,' + p.fl * 3 + ')'; g.ctx.beginPath(); g.ctx.arc(bx + p.x * bw, by + p.y * bh, 9, 0, 7); g.ctx.stroke(); } });
      if (P.E > 0) { g.arrow(bx + 20, by - 18, bx + 120, by - 18, COL.field, 2); g.text(tr('电场 E', 'field E'), bx + 128, by - 18, { color: COL.field }); g.arrow(bx + bw - 20, by + bh + 18, bx + bw - 120, by + bh + 18, COL.e, 2); g.text(tr('电子漂移方向', 'electron drift'), bx + bw - 128, by + bh + 18, { color: COL.e, align: 'right' }); }
      const rows = [['μₙ', M.mu.toFixed(0) + ' cm²/(V·s)'], ['τ_m = μm*/q', eng(M.tau, 's')], ['v_th', sci(M.vth, 2) + ' cm/s'], ['v_d', sci(M.vd, 2) + ' cm/s']];
      rows.forEach(([a, b], i) => { g.text(a, r.x + 30, r.y + r.h - 70 + i * 17, { color: COL.dim, size: 11 }); g.text(b, r.x + r.w - 30, r.y + r.h - 70 + i * 17, { align: 'right', size: 11 }); });
      // mobility vs doping
      const rh = Math.round((h - 18) / 2);
      const Pm = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: rh }, { x: [1e14, 1e20], y: [30, Math.max(2000, X().mob('si', P.T, 1e14, 'n') * 1.6)], logx: true, logy: true, title: tr('迁移率 vs 掺杂（Si）', 'Mobility vs doping (Si)'), xl: 'N (cm⁻³)', yl: 'μ' });
      Pm.fn((N) => X().mob('si', P.T, N, 'n'), COL.e, 2); Pm.fn((N) => X().mob('si', P.T, N, 'p'), COL.h, 2);
      Pm.dot(P.N, M.mu, COL.ef); Pm.label(2e14, X().mob('si', P.T, 1e14, 'n') * 0.75, tr('电子', 'electrons'), COL.e, { size: 10 }); Pm.label(2e14, X().mob('si', P.T, 1e14, 'p') * 0.75, tr('空穴', 'holes'), COL.h, { size: 10 });
      const Pv = g.plot({ x: lw + 2, y: rh + 12, w: w - lw - 8, h: h - rh - 18 }, { x: [1e2, 1e6], y: [1e4, 3e7], logx: true, logy: true, title: tr('漂移速度 vs 电场：高场速度饱和', 'Drift velocity vs field: saturation'), xl: 'E (V/cm)', yl: 'v (cm/s)' });
      Pv.fn((E) => X().vd('si', E, 'n', P.T, P.N), COL.e, 2); Pv.fn((E) => X().vd('si', E, 'p', P.T, P.N), COL.h, 2); Pv.fn((E) => M.mu * E, COL.dim, 1, [4, 4]);
      if (P.E > 0) Pv.dot(P.E, M.vd, COL.ef); else Pv.label(1.2e2, 2e4, tr('E = 0：v_d = 0（只有热运动）', 'E = 0: v_d = 0 (thermal motion only)'), COL.ef, { size: 10 });
      Pv.label(1.2e2, 6e4, tr('虚线：低场近似 μE', 'dashed: low-field μE'), COL.dim, { size: 10 }); Pv.label(3e2, 1.6e7, 'v_sat ≈ 1×10⁷ cm/s', COL.dim, { size: 10 });
    },
    caption(P, M) {
      return [`漂移速度 v_d ≈ ${sci(M.vd, 2)} cm/s（低场时 = μE，高场饱和），远小于热速度 ~${sci(M.vth, 1)} cm/s：电子是在“乱跑”中被电场缓慢推着走。掺杂越高，电离杂质散射越强，μ 越低；温度越高，晶格（声子）散射越强。`,
        `Drift velocity v_d ≈ ${sci(M.vd, 2)} cm/s (= μE at low field, saturating at high field), far below the thermal speed ~${sci(M.vth, 1)} cm/s: carriers wander randomly and the field only biases the walk. Heavier doping → more ionised-impurity scattering → lower μ; higher T → more phonon scattering.`];
    },
  });

  /* ───── diffusion_einstein: spreading pulse ───── */
  L.define('diffusion_einstein', {
    params: [
      { k: 'mu', zh: '迁移率 μ', en: 'Mobility μ', min: 100, max: 8000, step: 10, def: 1400, unit: 'cm²/(V·s)' },
      { k: 'T', zh: '温度 T', en: 'Temperature T', min: 77, max: 500, step: 1, def: 300, unit: 'K' },
      { k: 'E', zh: '外加电场（叠加漂移）', en: 'Applied field (adds drift)', min: 0, max: 20, step: 0.5, def: 0, unit: 'V/cm' },
    ],
    resetOn: ['mu', 'T', 'E'],
    model(P) { return { D: P.mu * KT(P.T) }; },
    init(S, P) { S.ps = []; for (let i = 0; i < 260; i++) S.ps.push({ x: U.gauss(S.R) * 0.004, y: S.R() }); S.time = 0; },
    step(S, dt, P, M) {
      // 1 anim-second = 1 µs of physics; x in cm
      const tph = dt * 1e-6; S.time += tph;
      const sd = Math.sqrt(2 * M.D * tph), drift = -P.mu * P.E * tph;  // electrons move against E
      S.ps.forEach((p) => { p.x += U.gauss(S.R) * sd + drift; });
      if (S.time > 12e-6) { S.ps.forEach((p) => { p.x = U.gauss(S.R) * 0.004; }); S.time = 0; }
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, half = 0.6;  // ±0.6 cm display
      const P1 = g.plot({ x: 6, y: 6, w: w - 12, h: h - 12 }, { x: [-half, half], y: [0, 1.15], title: tr('一团电子的扩散（1 动画秒 = 1 µs）', 'A packet of electrons spreading (1 anim-s = 1 µs)'), xl: 'x (cm)', yl: tr('浓度（归一化）', 'conc. (norm.)'), margin: { b: 30 } });
      const nb = 60, hist = new Array(nb).fill(0), bw = (2 * half) / nb;
      S.ps.forEach((p) => { const b = Math.floor((p.x + half) / bw); if (b >= 0 && b < nb) hist[b]++; });
      const t = Math.max(S.time, 1e-9), sig = Math.sqrt(2 * M.D * t + 0.004 * 0.004), x0 = -P.mu * P.E * t;
      const peak = 1, scale = S.ps.length * bw / (Math.sqrt(2 * Math.PI) * sig);
      hist.forEach((c, i) => { const x = -half + i * bw; g.rect(P1.sx(x), P1.sy(c / scale), P1.sx(x + bw) - P1.sx(x) - 1, P1.sy(0) - P1.sy(c / scale), 'rgba(78,168,255,0.35)'); });
      P1.fn((x) => peak * Math.exp(-((x - x0) * (x - x0)) / (2 * sig * sig)), COL.ef, 2, null, 300);
      S.ps.slice(0, 120).forEach((p, i) => { const px = P1.sx(p.x); if (px > P1.X0 && px < P1.X1) g.electron(px, P1.Y1 + 30 + (p.y * (P1.Y0 - P1.Y1 - 60)), 2.5, 0.8); });
      g.text(`D = μkT/q = ${M.D.toFixed(1)} cm²/s     t = ${(S.time * 1e6).toFixed(2)} µs     σ = √(σ₀² + 2Dt) = ${(sig * 1e4).toFixed(0)} µm (σ₀ = 40 µm)`, P1.X0 + 8, P1.Y1 + 10, { size: 12, color: COL.ef });
      if (P.E > 0) g.text(tr(`漂移：峰位以 μE = ${sci(P.mu * P.E, 2)} cm/s 向左移动`, `drift: peak moves left at μE = ${sci(P.mu * P.E, 2)} cm/s`), P1.X1 - 8, P1.Y1 + 10, { size: 12, color: COL.field, align: 'right' });
    },
    caption(P, M) {
      return [`扩散无需外力：粒子随机行走，净通量从浓处流向稀处（J = qD dn/dx）。爱因斯坦关系 D/μ = kT/q（= ${(KT(P.T) * 1000).toFixed(1)} mV）把两者联系起来：散射越少，既跑得快（μ 大）也扩散得快（D 大）。`,
        `Diffusion needs no force: random walks give a net flux from high to low concentration (J = qD dn/dx). The Einstein relation D/μ = kT/q (= ${(KT(P.T) * 1000).toFixed(1)} mV) ties them: less scattering means both faster drift (large μ) and faster spreading (large D).`];
    },
  });

  /* ───── generation_recomb: three mechanisms ───── */
  L.define('generation_recomb', {
    params: [
      { k: 'tau', zh: 'SRH 寿命 τ（缺陷越多越短）', en: 'SRH lifetime τ (more defects → shorter)', min: 1e-9, max: 1e-3, def: 1e-6, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
      { k: 'dn', zh: '注入水平 Δn', en: 'Injection Δn', min: 1e12, max: 1e19, def: 1e15, unit: 'cm⁻³', log: true },
      { k: 'N', zh: '掺杂（p 型）N_A', en: 'Doping (p-type) N_A', min: 1e14, max: 1e18, def: 1e16, unit: 'cm⁻³', log: true },
    ],
    choices: [{ k: 'mat', zh: '材料', en: 'Material', opts: [['si', 'Si（间接）', 'Si (indirect)'], ['gaas', 'GaAs（直接）', 'GaAs (direct)']] }],
    model(P) {
      const r = X().recomb({ mat: P.mat, Na: P.N, dn: P.dn, tau: P.tau });
      const sweep = []; for (let i = 0; i <= 70; i++) { const dn = Math.pow(10, 11 + i * 0.1); sweep.push([dn, X().recomb({ mat: P.mat, Na: P.N, dn, tau: P.tau })]); }
      return { r, sweep };
    },
    init(S) { S.ev = []; S.cool = 0; },
    step(S, dt, P, M) {
      S.cool -= dt;
      if (S.cool <= 0) {
        const tot = M.r.srh + M.r.rad + M.r.aug, u = S.R() * tot;
        const kind = u < M.r.srh ? 'srh' : u < M.r.srh + M.r.rad ? 'rad' : 'aug';
        S.ev.push({ kind, t: 0, x: 0.12 + S.R() * 0.76 }); S.cool = 0.55;
      }
      S.ev.forEach((e) => { e.t += dt; }); S.ev = S.ev.filter((e) => e.t < 2.2);
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.52);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('三种复合机制（按当前速率比例随机出现）', 'Three recombination paths (appear in proportion to their rates)'));
      const yc = r.y + 80, yv = r.y + r.h - 70, yt = (yc + yv) / 2, x0 = r.x + 16, x1 = r.x + r.w - 16;
      g.rect(x0, r.y + 30, x1 - x0, yc - r.y - 30, 'rgba(95,179,255,0.14)'); g.line(x0, yc, x1, yc, COL.ec, 2); g.text('E꜀', x0 + 2, yc - 9, { color: COL.ec, size: 11 });
      g.rect(x0, yv, x1 - x0, r.y + r.h - 30 - yv, 'rgba(255,123,114,0.14)'); g.line(x0, yv, x1, yv, COL.ev, 2); g.text('Eᵥ', x0 + 2, yv + 10, { color: COL.ev, size: 11 });
      for (let i = 0; i < 6; i++) g.line(x0 + 30 + i * (x1 - x0 - 60) / 5 - 8, yt, x0 + 30 + i * (x1 - x0 - 60) / 5 + 8, yt, COL.a3, 2);
      g.text(tr('缺陷能级 E_t', 'trap level E_t'), x1 - 2, yt - 10, { size: 10, color: COL.a3, align: 'right' });
      S.ev.forEach((e) => {
        const x = x0 + e.x * (x1 - x0), u = clamp(e.t / 1.6, 0, 1), fade = e.t > 1.6 ? 1 - (e.t - 1.6) / 0.6 : 1;
        g.ctx.globalAlpha = fade;
        if (e.kind === 'rad') {
          const y = yc + 5 + u * (yv - yc - 10); if (u < 1) { g.electron(x, y, 5); g.hole(x, yv + 6, 5); } else g.photon(x, yt, x + 70, yt - 40, e.t * 12);
          g.text(tr('辐射复合：发光', 'radiative: light'), x, r.y + 40, { size: 10, color: COL.photon, align: 'center' });
        } else if (e.kind === 'srh') {
          const y = u < 0.5 ? yc + 5 + (u / 0.5) * (yt - yc - 5) : yt; if (u < 1) g.electron(x, y, 5);
          const yh = u < 0.5 ? yv + 6 : yv + 6 - ((u - 0.5) / 0.5) * (yv + 6 - yt); if (u < 1) g.hole(x, yh, 5);
          if (u >= 1) g.text('≈ ' + tr('热（声子）', 'heat (phonons)'), x, yt, { size: 10, color: COL.a3, align: 'center' });
          g.text(tr('SRH：经缺陷两步', 'SRH: two steps via a trap'), x, r.y + 40, { size: 10, color: COL.a3, align: 'center' });
        } else {
          const y = yc + 5 + u * (yv - yc - 10); if (u < 1) { g.electron(x, y, 5); g.hole(x, yv + 6, 5); }
          g.electron(x + 22, yc + 6 - u * 40, 5); g.text(tr('俄歇：能量交给第三个载流子', 'Auger: energy to a 3rd carrier'), x, r.y + 40, { size: 10, color: COL.a2, align: 'center' });
        }
        g.ctx.globalAlpha = 1;
      });
      // rates vs injection
      const Pr = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [1e11, 1e18], y: [1e-12, 1e-2], logx: true, logy: true, title: tr('有效寿命 τ_eff 与注入水平', 'Effective lifetime vs injection'), xl: 'Δn (cm⁻³)', yl: 'τ (s)' });
      const xs = M.sweep.map((s) => s[0]);
      Pr.curve(xs, M.sweep.map((s) => s[0] / s[1].srh), COL.a3, 1.5, [5, 3]);
      Pr.curve(xs, M.sweep.map((s) => s[0] / s[1].rad), COL.photon, 1.5, [5, 3]);
      Pr.curve(xs, M.sweep.map((s) => s[0] / s[1].aug), COL.a2, 1.5, [5, 3]);
      Pr.curve(xs, M.sweep.map((s) => s[0] / (s[1].srh + s[1].rad + s[1].aug)), COL.text, 2.5);
      Pr.dot(P.dn, P.dn / (M.r.srh + M.r.rad + M.r.aug), COL.ef);
      g.legend(Pr.X0 + 6, Pr.Y0 - 12, [[COL.a3, 'SRH', 'dash'], [COL.photon, tr('辐射', 'radiative'), 'dash'], [COL.a2, tr('俄歇', 'Auger'), 'dash'], [COL.text, 'τ_eff']]);
    },
    caption(P, M) {
      const tot = M.r.srh + M.r.rad + M.r.aug, pct = (v) => ((v / tot) * 100).toFixed(0) + '%';
      return [`当前：SRH ${pct(M.r.srh)}、辐射 ${pct(M.r.rad)}、俄歇 ${pct(M.r.aug)}，τ_eff = ${eng(P.dn / tot, 's')}。Si 是间接带隙，辐射系数 B 很小，SRH 主导；GaAs 直接带隙，B 大约高 3–4 个数量级，所以能做 LED；大注入时俄歇（∝ n²p）最终占主导。`,
        `Now: SRH ${pct(M.r.srh)}, radiative ${pct(M.r.rad)}, Auger ${pct(M.r.aug)}; τ_eff = ${eng(P.dn / tot, 's')}. Si is indirect, so B is tiny and SRH dominates; GaAs is direct with B ~3–4 decades higher, hence LEDs; at high injection Auger (∝ n²p) eventually wins.`];
    },
  });

  /* ───── continuity: steady-state diffusion length & Haynes–Shockley ───── */
  L.define('continuity', {
    params: [
      { k: 'tau', zh: '少子寿命 τₚ', en: 'Minority lifetime τₚ', min: 1e-8, max: 1e-4, def: 1e-6, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
      { k: 'N', zh: 'n 型掺杂 N_d', en: 'n-type doping N_d', min: 1e14, max: 1e18, def: 1e16, unit: 'cm⁻³', log: true },
      { k: 'E', zh: '电场（Haynes–Shockley）', en: 'Field (Haynes–Shockley)', min: 0, max: 50, step: 1, def: 10, unit: 'V/cm', hidden: (P) => P.mode !== 'pulse' },
    ],
    choices: [{ k: 'mode', zh: '情形', en: 'Case', opts: [['steady', '稳态：表面持续注入', 'Steady: surface injection'], ['pulse', '瞬态：光脉冲 (Haynes–Shockley)', 'Transient: light pulse (Haynes–Shockley)']] }],
    resetOn: ['mode', 'tau', 'N', 'E'],
    model(P) { const mu = X().mob('si', 300, P.N, 'p'), D = mu * KT(300), Lp = Math.sqrt(D * P.tau); return { mu, D, Lp }; },
    init(S, P, M) { S.ps = []; S.time = 0; S.born = 0; if (P.mode === 'pulse') for (let i = 0; i < 400; i++) S.ps.push({ x: 0.2 + U.gauss(S.R) * 0.004, y: S.R(), a: 1 }); },
    step(S, dt, P, M) {
      const span = P.mode === 'steady' ? 5 * M.Lp : 1;            // display width in units of x
      const tph = dt * (P.mode === 'steady' ? P.tau * 0.6 : P.tau * 0.5);
      S.time += tph;
      if (P.mode === 'steady') {
        S.born += dt * 140; while (S.born > 1) { S.born--; S.ps.push({ x: 0, y: S.R(), a: 1 }); }
      }
      const sd = Math.sqrt(2 * M.D * tph);
      S.ps.forEach((p) => {
        if (P.mode === 'steady') { p.x = Math.abs(p.x + (U.gauss(S.R) * sd) / span); }
        else { p.x += (U.gauss(S.R) * sd + M.mu * P.E * tph) / span; }   // holes drift along E
        if (S.R() < tph / P.tau) p.dead = 0.4;
      });
      S.ps.forEach((p) => { if (p.dead != null) p.dead -= dt; });
      S.ps = S.ps.filter((p) => p.dead == null || p.dead > 0);
      if (P.mode === 'pulse' && S.time > 3 * P.tau) { S.ps = []; for (let i = 0; i < 400; i++) S.ps.push({ x: 0.2 + U.gauss(S.R) * 0.004, y: S.R(), a: 1 }); S.time = 0; }
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h;
      const steady = P.mode === 'steady';
      const span = steady ? 5 * M.Lp : 1;
      const top = g.panel(6, 6, w - 12, Math.round(h * 0.42), steady ? tr('左侧表面持续注入空穴（光照），空穴边扩散边复合', 'Holes injected at the left surface diffuse while recombining') : tr('光脉冲在 x = 0.2 cm 注入一团空穴：漂移 + 扩散 + 复合', 'A light pulse at x = 0.2 cm: drift + diffusion + recombination'));
      const bx = top.x + 30, bw = top.w - 60, by = top.y + 26, bh = top.h - 40;
      g.rect(bx, by, bw, bh, '#1b2430', '#3a4656');
      if (steady) for (let i = 0; i < 4; i++) g.photon(bx - 28, by + 12 + i * (bh - 24) / 3, bx - 2, by + 12 + i * (bh - 24) / 3, S.t * 10);
      S.ps.forEach((p) => { const x = bx + (p.x / (steady ? 1 : 1)) * bw; if (x < bx + bw) { if (p.dead != null) { g.ctx.fillStyle = 'rgba(255,209,102,' + p.dead * 2 + ')'; g.ctx.beginPath(); g.ctx.arc(x, by + 6 + p.y * (bh - 12), 4, 0, 7); g.ctx.fill(); } else g.hole(x, by + 6 + p.y * (bh - 12), 3); } });
      if (!steady && P.E > 0) { g.arrow(bx + bw - 120, by - 8 + 0, bx + bw - 30, by - 8, COL.field, 2); }
      const Pp = g.plot({ x: 6, y: top.y + top.h + 6, w: w - 12, h: h - top.h - 18 }, { x: [0, steady ? 5 * M.Lp * 1e4 : 1e4], y: [0, 1.1], xl: 'x (µm)', yl: 'Δp (norm.)', title: steady ? tr('稳态分布 Δp(x) = Δp(0)·e^(−x/Lₚ)', 'Steady state Δp(x) = Δp(0)·e^(−x/Lₚ)') : tr('Δp(x, t)：高斯峰展宽、平移、面积按 e^(−t/τ) 衰减', 'Δp(x, t): the Gaussian spreads, moves and its area decays as e^(−t/τ)') });
      const nb = 50, hist = new Array(nb).fill(0);
      S.ps.forEach((p) => { if (p.dead == null) { const b = Math.floor(p.x * nb); if (b >= 0 && b < nb) hist[b]++; } });
      const mx = steady ? Math.max(1, hist[0], hist[1]) : (400 / (nb * Math.sqrt(2 * Math.PI) * Math.max(0.004, Math.sqrt(2 * M.D * Math.max(S.time, 1e-12))))) / nb * nb;
      hist.forEach((c, i) => { const x0 = (i / nb) * span * 1e4, x1 = ((i + 1) / nb) * span * 1e4; g.rect(Pp.sx(x0), Pp.sy(c / (steady ? mx : Math.max(mx, 1))), Pp.sx(x1) - Pp.sx(x0) - 1, Pp.sy(0) - Pp.sy(c / (steady ? mx : Math.max(mx, 1))), 'rgba(255,107,107,0.35)'); });
      if (steady) { Pp.fn((x) => Math.exp(-x / (M.Lp * 1e4)), COL.ef, 2); Pp.vline(M.Lp * 1e4, COL.ef, [4, 3], `Lₚ = √(Dₚτₚ) = ${eng(M.Lp / 100, 'm')}`); }
      else { const t = Math.max(S.time, 1e-12), sg = Math.sqrt(2 * M.D * t + 1.6e-5), xc = 0.2 + M.mu * P.E * t, A = Math.exp(-t / P.tau) * 0.004 / sg; Pp.fn((x) => A * Math.exp(-Math.pow(x / 1e4 - xc, 2) / (2 * sg * sg)) / (0.004 / Math.max(0.004, Math.sqrt(1.6e-5))), COL.ef, 2, null, 300); g.text(`t = ${eng(t, 's')}`, Pp.X1 - 8, Pp.Y1 + 10, { align: 'right', color: COL.ef }); }
    },
    caption(P, M) {
      return [`Dₚ = ${M.D.toFixed(1)} cm²/s，τₚ = ${eng(P.tau, 's')}，扩散长度 Lₚ = ${eng(M.Lp / 100, 'm')}：少子在复合前平均能扩散这么远。连续性方程 ∂Δp/∂t = Dₚ∂²Δp/∂x² − μₚE∂Δp/∂x − Δp/τₚ + G 是一切双极器件分析的出发点。`,
        `Dₚ = ${M.D.toFixed(1)} cm²/s, τₚ = ${eng(P.tau, 's')}, diffusion length Lₚ = ${eng(M.Lp / 100, 'm')}: how far minority carriers travel before recombining. The continuity equation ∂Δp/∂t = Dₚ∂²Δp/∂x² − μₚE∂Δp/∂x − Δp/τₚ + G underlies every bipolar device.`];
    },
  });

  /* ───── quasi_fermi: illumination splits E_F ───── */
  L.define('quasi_fermi', {
    params: [
      { k: 'G', zh: '光生速率 G', en: 'Generation rate G', min: 1e15, max: 1e24, def: 1e20, unit: 'cm⁻³s⁻¹', log: true },
      { k: 'N', zh: 'n 型掺杂 N_d', en: 'n-type doping N_d', min: 1e14, max: 1e18, def: 1e15, unit: 'cm⁻³', log: true },
      { k: 'tau', zh: '寿命 τ', en: 'Lifetime τ', min: 1e-8, max: 1e-3, def: 1e-6, unit: 's', log: true, fmt: (v) => eng(v, '').trim() },
    ],
    model(P) {
      const ni = X().ni('si', 300), kT = KT(300), n0 = P.N, p0 = ni * ni / P.N, dn = P.G * P.tau;
      const n = n0 + dn, p = p0 + dn, Eg = X().Eg('si', 300);
      return { ni, kT, n0, p0, dn, n, p, Eg, EFn: Eg / 2 + kT * Math.log(n / ni), EFp: Eg / 2 - kT * Math.log(p / ni), EF0: Eg / 2 + kT * Math.log(n0 / ni) };
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.58);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('光照下的能带：E_F 分裂成 E_Fn 与 E_Fp', 'Under illumination: E_F splits into E_Fn and E_Fp'));
      const yE = (E) => r.y + r.h - 40 - ((E + 0.1) / (M.Eg + 0.2)) * (r.h - 80), x0 = r.x + 60, x1 = r.x + r.w - 20;
      g.line(x0, yE(M.Eg), x1, yE(M.Eg), COL.ec, 2); g.line(x0, yE(0), x1, yE(0), COL.ev, 2);
      g.text('E꜀', x0 - 8, yE(M.Eg), { color: COL.ec, align: 'right' }); g.text('Eᵥ', x0 - 8, yE(0), { color: COL.ev, align: 'right' });
      g.line(x0, yE(M.EF0), x1, yE(M.EF0), COL.ef, 1, [2, 4]); g.text(tr('暗态 E_F', 'dark E_F'), x0 - 8, yE(M.EF0), { color: COL.ef, align: 'right', size: 10 });
      g.line(x0, yE(M.EFn), x1, yE(M.EFn), COL.efn, 2, [7, 4]); g.text('E_Fn', x1 - 2, yE(M.EFn) - 9, { color: COL.efn, align: 'right' });
      g.line(x0, yE(M.EFp), x1, yE(M.EFp), COL.efp, 2, [7, 4]); g.text('E_Fp', x1 - 2, yE(M.EFp) + 10, { color: COL.efp, align: 'right' });
      const nPh = clamp(Math.round(Math.log10(P.G) - 14), 1, 10);
      for (let i = 0; i < nPh; i++) { const ph = (S.t * 0.8 + i / nPh) % 1, x = x0 + 30 + (i * 0.618 % 1) * (x1 - x0 - 60); if (ph < 0.4) g.photon(x - 40 + ph * 60, r.y + 30, x - 10 + ph * 60, r.y + 60, S.t * 12); else { const u = (ph - 0.4) / 0.6; g.electron(x + u * 20, yE(M.Eg) - 6, 4, 1 - u * 0.5); g.hole(x - u * 20, yE(0) + 6, 4, 1 - u * 0.5); } }
      const dq = M.EFn - M.EFp;
      g.arrow(x0 + 20, yE(M.EFp), x0 + 20, yE(M.EFn), COL.a1, 1.5, 6);
      g.text(`E_Fn − E_Fp = ${dq.toFixed(3)} eV`, x0 + 28, (yE(M.EFn) + yE(M.EFp)) / 2, { color: COL.a1 });
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('数值', 'Numbers'));
      const rows = [['Δn = Δp = Gτ', sci(M.dn) + ' cm⁻³'], ['n = n₀ + Δn', sci(M.n) + ' cm⁻³'], ['p = p₀ + Δp', sci(M.p) + ' cm⁻³'], ['p₀', sci(M.p0) + ' cm⁻³'], ['np / nᵢ²', sci(M.n * M.p / (M.ni * M.ni), 2)], ['= exp[(E_Fn−E_Fp)/kT]', sci(Math.exp(dq / M.kT), 2)],
        [tr('注入水平', 'injection'), M.dn < 0.1 * M.n0 ? tr('小注入', 'low') : tr('大注入', 'high')]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 36 + i * 26, { color: COL.dim, size: 12 }); g.text(b, rp.x + rp.w - 12, rp.y + 36 + i * 26, { align: 'right', size: 12 }); });
    },
    caption(P, M) {
      return [`非平衡时电子与空穴各自在带内很快热平衡（~ps），但带间复合慢（~${eng(P.tau, 's')}），所以各用一个准费米能级描述。小注入时多子 E_Fn 几乎不动，少子 E_Fp 大幅移动；分裂量 qV = E_Fn − E_Fp 就是太阳能电池/二极管能给出的最大电压。`,
        `Out of equilibrium, electrons and holes each thermalise within their band quickly (~ps) but recombine slowly (~${eng(P.tau, 's')}), so each gets its own quasi-Fermi level. Under low injection the majority E_Fn barely moves while the minority E_Fp moves a lot; the split qV = E_Fn − E_Fp is the most voltage a solar cell/diode can deliver.`];
    },
  });

  /* ───── hall_effect ───── */
  L.define('hall_effect', {
    params: [
      { k: 'B', zh: '磁场 B', en: 'Field B', min: 0, max: 1, step: 0.01, def: 0.5, unit: 'T' },
      { k: 'I', zh: '电流 I', en: 'Current I', min: 0.1, max: 10, step: 0.1, def: 1, unit: 'mA' },
      { k: 'n', zh: '载流子浓度', en: 'Carrier density', min: 1e14, max: 1e18, def: 1e15, unit: 'cm⁻³', log: true },
    ],
    choices: [{ k: 'type', zh: '样品', en: 'Sample', opts: [['n', 'n 型', 'n-type'], ['p', 'p 型', 'p-type']] }],
    resetOn: ['type', 'B', 'I', 'n'],
    model(P) { const t = 0.05; /* cm thick */ return { VH: X().hall({ I: P.I * 1e-3, B: P.B, t, n: P.n, type: P.type }), t }; },
    init(S) { S.ps = []; S.build = 0; for (let i = 0; i < 46; i++) S.ps.push({ x: S.R(), y: 0.15 + S.R() * 0.7 }); },
    step(S, dt, P) {
      S.build = Math.min(1, S.build + dt * 0.35);
      const sgn = P.type === 'n' ? -1 : 1;               // carrier charge sign
      const vx = 0.12 * sgn * -1 * (P.type === 'n' ? 1 : -1); // electrons flow opposite to I (I to +x)
      const vxc = P.type === 'n' ? -0.12 : 0.12;
      void vx;
      S.ps.forEach((p) => {
        p.x += vxc * dt; if (p.x < 0) p.x += 1; if (p.x > 1) p.x -= 1;
        // Lorentz F = q v × B (B out of screen, +z). For both types force is toward −y (top in screen coords y-up?) → choose screen-up = +y
        const lorentz = 0.5 * P.B * (1 - S.build);         // decays as Hall field builds
        p.y += -lorentz * dt * 0.6 + (S.R() - 0.5) * 0.02;
        p.y = clamp(p.y, 0.04, 0.96);
      });
    },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.62);
      const r = g.panel(6, 6, lw - 8, h - 12, tr('霍尔条：电流 I 沿 +x，磁场 B 垂直纸面向外 (⊙)', 'Hall bar: current I along +x, B out of the page (⊙)'));
      const bx = r.x + 50, by = r.y + 70, bw = r.w - 100, bh = r.h - 170;
      g.rect(bx, by, bw, bh, '#1b2430', '#5a6a80');
      if (P.B > 0) for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const cx = bx + 30 + i * (bw - 60) / 5, cy = by + 20 + j * (bh - 40) / 2; g.ctx.strokeStyle = 'rgba(199,146,234,0.25)'; g.ctx.beginPath(); g.ctx.arc(cx, cy, 6, 0, 7); g.ctx.stroke(); g.ctx.fillStyle = 'rgba(199,146,234,0.35)'; g.ctx.beginPath(); g.ctx.arc(cx, cy, 1.8, 0, 7); g.ctx.fill(); }
      S.ps.forEach((p) => { const x = bx + p.x * bw, y = by + bh - p.y * bh; P.type === 'n' ? g.electron(x, y, 4) : g.hole(x, y, 4); });
      g.arrow(bx - 40, by + bh / 2, bx - 6, by + bh / 2, COL.ef, 2); g.text('I', bx - 44, by + bh / 2 - 12, { color: COL.ef });
      // accumulated charge on edges
      // F = qv × B with I ∥ +x, B ∥ +z pushes BOTH carrier types toward −y (the bottom edge): n-type bottom becomes −, p-type bottom +
      const q = P.B > 0 ? S.build : 0;
      const botSign = P.type === 'n' ? '−' : '+', topSign = P.type === 'n' ? '+' : '−';
      const cTop = topSign === '−' ? COL.e : COL.h, cBot = botSign === '−' ? COL.e : COL.h;
      for (let i = 0; i < Math.round(q * 10); i++) { g.text(topSign, bx + 20 + i * (bw - 40) / 9, by - 10, { color: cTop, size: 15, align: 'center', bold: true }); g.text(botSign, bx + 20 + i * (bw - 40) / 9, by + bh + 12, { color: cBot, size: 15, align: 'center', bold: true }); }
      g.text(tr('洛伦兹力 F = qv × B 把两种载流子都推向同一侧', 'Lorentz force F = qv × B pushes both carrier types to the same side'), r.x + r.w / 2, by + bh + 40, { size: 11, color: COL.dim, align: 'center' });
      g.text(tr('→ 霍尔电压符号直接告诉你多子是电子还是空穴', '→ the sign of V_H tells you whether carriers are electrons or holes'), r.x + r.w / 2, by + bh + 58, { size: 11, color: COL.dim, align: 'center' });
      // voltmeter
      const vm = M.VH * q;
      g.text(tr(`电压表 V_H(t) = ${(vm * 1000).toFixed(2)} mV`, `meter V_H(t) = ${(vm * 1000).toFixed(2)} mV`), r.x + r.w / 2, r.y + 40, { size: 16, align: 'center', color: P.B > 0 ? (vm < 0 ? COL.e : COL.h) : COL.dim, bold: true });
      if (P.B === 0) g.text(tr('B = 0：无洛伦兹力，载流子直线通过，没有霍尔电压', 'B = 0: no Lorentz force, carriers go straight, no Hall voltage'), r.x + r.w / 2, r.y + 58, { size: 11, align: 'center', color: COL.dim });
      const rp = g.panel(lw + 2, 6, w - lw - 8, h - 12, tr('测量出的量', 'What you measure'));
      const RH = 1 / ((P.type === 'n' ? -1 : 1) * 1.602e-19 * P.n);
      const rows = [[tr('稳态 V_H = R_H I B / t', 'steady V_H = R_H I B / t'), (M.VH * 1000).toFixed(3) + ' mV'], [P.type === 'n' ? 'R_H = −1/(qn)' : 'R_H = +1/(qp)', sci(RH, 2) + ' cm³/C'], [tr('单位换算', 'units'), '1 T = 10⁻⁴ V·s/cm²'], ['t', (M.t * 1e4).toFixed(0) + ' µm'], [tr('符号 → 类型', 'sign → type'), P.B === 0 ? tr('B = 0：无法判断', 'B = 0: undetermined') : P.type === 'n' ? tr('负 → n 型', 'negative → n') : tr('正 → p 型', 'positive → p')], [tr('结合电阻率', 'with resistivity'), 'μ_H = |R_H| / ρ'], [tr('约定', 'convention'), tr('V_H ≡ V(下) − V(上)', 'V_H ≡ V(bottom) − V(top)')]];
      rows.forEach(([a, b], i) => { g.text(a, rp.x + 12, rp.y + 40 + i * 30, { color: COL.dim, size: 12 }); g.text(b, rp.x + rp.w - 12, rp.y + 40 + i * 30, { align: 'right', size: 12 }); });
    },
    caption(P, M) {
      return ['载流子刚进入磁场时轨迹偏转，边缘积累电荷形成横向霍尔电场；当 qE_H 恰好抵消 qvB，后续载流子直线通过——稳态。霍尔测量是确定掺杂类型、浓度与迁移率的标准方法（范德堡法）。', 'Carriers first curve, charge piles up on the edges and builds a transverse Hall field; once qE_H balances qvB the rest pass straight — steady state. Hall measurement (van der Pauw) is the standard way to get carrier type, density and mobility.'];
    },
  });

  /* ───── direct_indirect: E–k with photon & phonon ───── */
  L.define('direct_indirect', {
    choices: [{ k: 'mat', zh: '材料', en: 'Material', opts: [['gaas', 'GaAs（直接带隙）', 'GaAs (direct)'], ['si', 'Si（间接带隙）', 'Si (indirect)']] }],
    resetOn: ['mat'],
    model(P) { return {}; },
    draw(g, S, P) {
      const w = g.w, h = g.h, lw = Math.round(w * 0.5), d = P.mat === 'gaas';
      const Pk = g.plot({ x: 6, y: 6, w: lw - 8, h: h - 12 }, { x: [-1, 1], y: [-1.2, 2.6], title: d ? tr('GaAs：导带底与价带顶都在 Γ 点 (k=0)', 'GaAs: CB minimum and VB maximum both at Γ (k = 0)') : tr('Si：导带底在 X 方向 k≈0.85(2π/a)', 'Si: CB minimum along X at k ≈ 0.85 (2π/a)'), xl: tr('波矢 k（相对）', 'wavevector k (rel.)'), yl: 'E (eV)' });
      const Eg = d ? 1.42 : 1.12;
      const cb = d ? (k) => Eg + 2.2 * k * k : (k) => Math.min(Eg + 2.4 * (Math.abs(k) - 0.85) ** 2, 3.4 + 0.5 * k * k - 0.1);
      const vb = (k) => -2.4 * k * k;
      Pk.fn(cb, COL.ec, 2.5); Pk.fn(vb, COL.ev, 2.5); Pk.fn((k) => -0.6 * k * k - 0.04, COL.ev, 1.5, [4, 3]);
      const ph = (S.t % 4) / 4;
      if (d) {
        g.electron(Pk.sx(0), Pk.sy(Eg) - 2, 6); if (ph < 0.6) g.hole(Pk.sx(0), Pk.sy(0) + 2, 6);
        const y = Pk.sy(Eg) + (Pk.sy(0) - Pk.sy(Eg)) * Math.min(1, ph / 0.5);
        if (ph < 0.5) g.electron(Pk.sx(0) + 18, y, 5, 0.6); else g.photon(Pk.sx(0) + 10, Pk.sy(Eg / 2), Pk.sx(0) + 110, Pk.sy(Eg / 2) - 40, S.t * 12);
        Pk.label(0.05, Eg / 2, tr('  垂直跃迁：只需光子（k≈0）', '  vertical: photon only (k ≈ 0)'), COL.photon, { size: 11 });
      } else {
        const kc = 0.85; g.electron(Pk.sx(kc), Pk.sy(Eg) - 2, 6); g.hole(Pk.sx(0), Pk.sy(0) + 2, 6);
        g.line(Pk.sx(kc), Pk.sy(Eg), Pk.sx(0), Pk.sy(0), COL.a3, 1.5, [5, 4]);
        g.arrow(Pk.sx(kc) - 4, Pk.sy(Eg) + 30, Pk.sx(0.2), Pk.sy(Eg) + 30, COL.a3, 2);
        Pk.label(0.5, Eg - 0.35, tr('需要声子提供 Δk', 'a phonon must supply Δk'), COL.a3, { align: 'center', size: 11 });
        if (ph > 0.6) g.photon(Pk.sx(0.3), Pk.sy(Eg / 2), Pk.sx(0.3) + 60, Pk.sy(Eg / 2) - 30, S.t * 12, 'rgba(255,224,102,0.35)');
        Pk.label(-0.95, 2.3, tr('光子动量 ≈ 0：单独的光子无法完成跃迁', 'a photon carries ~zero momentum: alone it cannot do it'), COL.dim, { size: 10 });
      }
      const Pa = g.plot({ x: lw + 2, y: 6, w: w - lw - 8, h: h - 12 }, { x: [400, 1200], y: [1e0, 1e6], logy: true, title: tr('吸收系数 α(λ)', 'Absorption coefficient α(λ)'), xl: 'λ (nm)', yl: 'α (cm⁻¹)' });
      Pa.fn((l) => X().alpha('si', l), COL.a4, 2); Pa.fn((l) => X().alpha('gaas', l), COL.a2, 2);
      g.legend(Pa.X0 + 10, Pa.Y1 + 12, [[COL.a4, 'Si'], [COL.a2, 'GaAs']]);
      Pa.label(1000, 3e4, tr('直接带隙：带边吸收陡峭', 'direct: sharp edge'), COL.a2, { size: 10, align: 'center' });
      Pa.label(1000, 3, tr('间接带隙：尾巴很长', 'indirect: long tail'), COL.a4, { size: 10, align: 'center' });
    },
    caption(P) {
      return P.mat === 'gaas'
        ? ['直接带隙：电子与空穴在 k 空间同一位置，复合时只需发射一个光子，发光效率高（辐射系数 B ≈ 7×10⁻¹⁰ cm³/s）→ LED、激光器。', 'Direct gap: electron and hole sit at the same k, so recombination only needs a photon; efficient light emission (B ≈ 7×10⁻¹⁰ cm³/s) → LEDs, lasers.']
        : ['间接带隙：动量守恒要求同时吸收/发射一个声子，是三体过程，概率低（Si 的 B ≈ 1×10⁻¹⁴ cm³/s）。所以 Si 发光极弱、吸收边很“软”，光伏需要 ~100 µm 厚度。', 'Indirect gap: momentum conservation needs a phonon too — a three-body, low-probability process (Si B ≈ 1×10⁻¹⁴ cm³/s). Hence Si barely emits light and absorbs weakly near the edge; solar wafers need ~100 µm.'];
    },
  });

  /* ───── quantum_tunneling: stationary wave through a rectangular barrier ───── */
  function tmatrix(E, V0, d, m) {      // returns {T, A,B (left), C,D (inside), F (right)} for incidence from left, units: eV, nm
    const c = 26.24684 * m;             // 2m₀/ħ² = 26.25 eV⁻¹nm⁻² (m in units of m₀)
    const k = Math.sqrt(c * E);
    const kb2 = c * (E - V0);           // inside: q² (may be negative → κ)
    const q = kb2 >= 0 ? { re: Math.sqrt(kb2), im: 0 } : { re: 0, im: Math.sqrt(-kb2) };
    // complex helpers
    const C = (re, im) => ({ re, im: im || 0 }), add = (a, b) => C(a.re + b.re, a.im + b.im), sub = (a, b) => C(a.re - b.re, a.im - b.im);
    const mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
    const div = (a, b) => { const den = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / den, (a.im * b.re - a.re * b.im) / den); };
    const cexp = (z) => C(Math.exp(z.re) * Math.cos(z.im), Math.exp(z.re) * Math.sin(z.im));
    const iq = C(-q.im, q.re);          // i·q
    const K = C(k);
    // F e^{ikd} on right; inside C e^{iqx} + D e^{-iqx}; match at x = d then x = 0
    const F = C(1);
    const eikd = cexp(C(0, k * d)), eiqd = cexp(mul(iq, C(d))), emiqd = cexp(mul(iq, C(-d)));
    // at d: C e^{iqd} + D e^{-iqd} = F e^{ikd};  iq(C e^{iqd} − D e^{-iqd}) = ik F e^{ikd}
    const rhs1 = mul(F, eikd), rhs2 = div(mul(C(0, k), rhs1), iq);
    const Cc = div(mul(add(rhs1, rhs2), C(0.5)), eiqd), Dc = div(mul(sub(rhs1, rhs2), C(0.5)), emiqd);
    // at 0: A + B = C + D;  ik(A − B) = iq(C − D)
    const s = add(Cc, Dc), dfx = div(mul(iq, sub(Cc, Dc)), C(0, k));
    const A = mul(add(s, dfx), C(0.5)), B = mul(sub(s, dfx), C(0.5));
    const T = 1 / (A.re * A.re + A.im * A.im);
    return { T, k, q, A, B, Cc, Dc, F, K, mul, add, cexp, C };
  }
  L.define('quantum_tunneling', {
    params: [
      { k: 'E', zh: '电子能量 E', en: 'Electron energy E', min: 0.05, max: 3, step: 0.01, def: 0.6, unit: 'eV' },
      { k: 'V0', zh: '势垒高度 V₀', en: 'Barrier height V₀', min: 0.1, max: 3, step: 0.01, def: 1.0, unit: 'eV' },
      { k: 'd', zh: '势垒宽度 d', en: 'Barrier width d', min: 0.1, max: 3, step: 0.01, def: 0.8, unit: 'nm' },
    ],
    choices: [{ k: 'm', zh: '质量', en: 'Mass', opts: [[1, '自由电子 m₀', 'free electron m₀'], [0.42, 'SiO₂ 中 0.42m₀', '0.42m₀ (in SiO₂)'], [0.067, 'GaAs 0.067m₀', 'GaAs 0.067m₀']] }],
    model(P) { return { s: tmatrix(P.E, P.V0, P.d, P.m) }; },
    draw(g, S, P, M) {
      const w = g.w, h = g.h, th = Math.round(h * 0.58);
      const s = M.s, xL = -2.5, xR = P.d + 2.5;
      const Pw = g.plot({ x: 6, y: 6, w: w - 12, h: th }, { x: [xL, xR], y: [-0.2, Math.max(P.V0, P.E) * 1.6 + 0.3], title: tr('定态波函数 Re ψ(x,t)（叠加在能量图上）', 'Stationary wave Re ψ(x, t) drawn on the energy diagram'), xl: 'x (nm)', yl: 'E (eV)' });
      g.rect(Pw.sx(0), Pw.sy(P.V0), Pw.sx(P.d) - Pw.sx(0), Pw.sy(0) - Pw.sy(P.V0), 'rgba(199,146,234,0.18)', '#7d5aa0');
      Pw.hline(P.E, COL.ef, [5, 4], `E = ${P.E.toFixed(2)} eV`);
      const amp = Math.max(P.V0, P.E) * 0.28, wt = S.t * 2.5;
      const { mul, add, cexp, C } = s;
      const psi = (x) => {
        let z;
        if (x < 0) z = add(mul(s.A, cexp(C(0, s.k * x))), mul(s.B, cexp(C(0, -s.k * x))));
        else if (x <= P.d) { const iq = C(-s.q.im, s.q.re); z = add(mul(s.Cc, cexp(mul(iq, C(x)))), mul(s.Dc, cexp(mul(iq, C(-x))))); }
        else z = mul(s.F, cexp(C(0, s.k * x)));
        z = mul(z, cexp(C(0, -wt)));
        const nA = Math.hypot(s.A.re, s.A.im);
        return { re: z.re / nA, mag: Math.hypot(z.re, z.im) / nA };
      };
      const xs = [], re = [], mg = [];
      for (let i = 0; i <= 600; i++) { const x = xL + (xR - xL) * i / 600, v = psi(x); xs.push(x); re.push(P.E + v.re * amp); mg.push(P.E + v.mag * amp); }
      Pw.curve(xs, mg, 'rgba(255,255,255,0.35)', 1, [2, 3]);
      Pw.curve(xs, re, COL.a4, 2);
      Pw.label(xL + 0.1, P.E + amp * 1.25, tr('入射 + 反射', 'incident + reflected'), COL.dim, { size: 10 });
      Pw.label(xR - 0.1, P.E + amp * 1.25, tr('透射：振幅 √T', 'transmitted: amplitude √T'), COL.dim, { size: 10, align: 'right' });
      if (P.E < P.V0) Pw.label(P.d / 2, P.V0 + 0.08, tr('势垒内指数衰减 e^(−κx)', 'decays as e^(−κx) inside'), COL.a2, { size: 10, align: 'center', base: 'bottom' });
      // T vs d and T vs E
      const bw = Math.round((w - 18) / 2);
      const Pd = g.plot({ x: 6, y: th + 12, w: bw, h: h - th - 18 }, { x: [0.1, 3], y: [1e-12, 1.5], logy: true, title: tr('透射系数 T vs 宽度 d', 'Transmission T vs width d'), xl: 'd (nm)', yl: 'T' });
      Pd.fn((d) => tmatrix(P.E, P.V0, d, P.m).T, COL.a4, 2); Pd.dot(P.d, s.T, COL.ef);
      const Pe = g.plot({ x: bw + 12, y: th + 12, w: w - bw - 18, h: h - th - 18 }, { x: [0.02, 3], y: [1e-12, 1.5], logy: true, title: tr('透射系数 T vs 能量 E（E > V₀ 出现共振）', 'T vs energy E (resonances above V₀)'), xl: 'E (eV)', yl: 'T' });
      Pe.fn((E) => tmatrix(E, P.V0, P.d, P.m).T, COL.a2, 2, null, 400); Pe.vline(P.V0, COL.dim, [3, 3], 'V₀'); Pe.dot(P.E, s.T, COL.ef);
    },
    caption(P, M) {
      const kap = P.E < P.V0 ? Math.sqrt(26.24684 * P.m * (P.V0 - P.E)) : 0;
      return [`T = ${sci(M.s.T, 3)}。${P.E < P.V0 ? `势垒内衰减常数 κ = √(2m(V₀−E))/ħ = ${kap.toFixed(2)} nm⁻¹，厚势垒近似 T ≈ 16(E/V₀)(1−E/V₀)e^(−2κd)：宽度每增加 ${(0.5 / kap * Math.log(10)).toFixed(2)} nm，T 降低一个数量级——这就是 1.2 nm 栅氧漏电失控的原因。` : '能量高于势垒时经典粒子必然通过，量子力学却仍有反射，并在 qd = nπ 处出现完全透射（共振）。'}`,
        `T = ${sci(M.s.T, 3)}. ${P.E < P.V0 ? `Inside, κ = √(2m(V₀−E))/ħ = ${kap.toFixed(2)} nm⁻¹; for thick barriers T ≈ 16(E/V₀)(1−E/V₀)e^(−2κd): every ${(0.5 / kap * Math.log(10)).toFixed(2)} nm of extra width cuts T tenfold — why 1.2 nm gate oxides leak.` : 'Above the barrier a classical particle always passes, yet quantum mechanics still reflects, with perfect transmission (resonance) at qd = nπ.'}`];
    },
  });
  L.util.tmatrix = tmatrix;
})(typeof window !== 'undefined' ? window : globalThis);
