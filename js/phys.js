/* DeviceLab teaching models. Public lengths are cm, energies eV, fields V/cm,
 * densities cm^-3, voltages V and temperatures K unless marked otherwise.
 * Input bounds guard calculator extremes. See REVIEW-codex.md for fit ranges.
 */
(function (root) {
  'use strict';

  const q = 1.602176634e-19, k = 8.617333262e-5, eps0 = 8.8541878128e-14;
  const h = 6.62607015e-34, hbar = h / (2 * Math.PI), m0 = 9.1093837015e-31;
  const C = Object.freeze({ q, k, eps0, h, hbar, m0, kJ: k * q, c: 299792458, hc: h * 299792458 / q * 1e9 });
  const clip = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const val = (x, fallback, lo, hi) => Number.isFinite(x) ? clip(x, lo, hi) : fallback;
  const temp = T => val(T, 300, 4, 1500);
  const volt = (V, fallback = 0) => val(V, fallback, -1e7, 1e7);
  const density = (N, fallback = 0) => val(N, fallback, 0, 1e23);
  const doping = (N, fallback = 1e16) => Math.max(1, density(N, fallback));
  const length = (x, fallback) => val(x, fallback, 1e-10, 1e3);
  const positive = (x, fallback, hi = 1e20) => val(x, fallback, 1e-30, hi);
  const exp = x => Math.exp(clip(x, -690, 230));
  const expm1 = x => Math.expm1(clip(x, -690, 230));
  const softplus = x => Math.max(x, 0) + Math.log1p(Math.exp(-Math.abs(x)));
  const logistic = x => 1 / (1 + exp(-x));
  const holes = carrier => carrier === 'p' || carrier === 'h' || carrier === 'hole' || carrier === 'pmos';
  const points = (n, fallback = 201) => Math.round(val(n, fallback, 3, 400));
  const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => i === n - 1 ? b : a + (b - a) * i / (n - 1));

  // Root of an increasing residual. Bounded iterations are used in all live solves.
  function bisect(a, b, residual, iterations = 46) {
    for (let i = 0; i < iterations; i++) {
      const mid = a + (b - a) / 2;
      if (residual(mid) < 0) a = mid;
      else b = mid;
    }
    return a + (b - a) / 2;
  }

  // Representative bulk parameters near 300 K (Sze & Ng §1, Ioffe NSM).
  // Mobility tuple: [max,min,Nref,exponent,lattice T exponent]; alpha tuple: [A cm^-1,B V/cm].
  // Non-Si mobility/ionization coefficients are representative teaching fits; anisotropy is omitted.
  const materials = Object.create(null);
  function semiconductor(id, name, gap, chi, epsr, dos, muN, muP, vsat, Ecrit, alN, alP, Ed, Ea, kappa, richardson, direct) {
    const [Eg0, a, b] = gap, [Nc300, Nv300] = dos;
    const dosUnit = 2 * (2 * Math.PI * m0 * C.kJ * 300 / (h * h)) ** 1.5 / 1e6;
    materials[id] = Object.freeze({
      id, name, Eg0, a, b, chi, epsr, eps: epsr * eps0, Nc300, Nv300,
      mn: (Nc300 / dosUnit) ** (2 / 3), mp: (Nv300 / dosUnit) ** (2 / 3),
      muN: Object.freeze(muN), muP: Object.freeze(muP),
      vsat: vsat[0], vsatN: vsat[0], vsatP: vsat[1], Ecrit,
      alphaN: Object.freeze(alN), alphaP: Object.freeze(alP),
      Ed, Ea, kappa, richardson, direct, dielectric: false
    });
  }

  semiconductor('si', 'Silicon', [1.17, 4.73e-4, 636], 4.05, 11.7, [2.86e19, 1.04e19],
    [1417, 52.2, 9.68e16, 0.68, 2.42], [486, 44.9, 2.23e17, 0.70, 2.20],
    [1.05e7, 8.37e6], 3e5, [7.03e5, 1.231e6], [1.582e6, 2.036e6], 0.045, 0.045, 1.48, 112, false);
  semiconductor('ge', 'Germanium', [0.7437, 4.774e-4, 235], 4.00, 16.0, [1.04e19, 6e18],
    [3900, 300, 1e17, 0.7, 1.66], [1900, 150, 1e17, 0.7, 2.33],
    [6e6, 6e6], 1e5, [2.7e6, 1.1e6], [1.4e6, 9e5], 0.012, 0.010, 0.60, 140, false);
  semiconductor('gaas', 'Gallium arsenide', [1.519, 5.405e-4, 204], 4.07, 12.9, [4.7e17, 7e18],
    [8500, 500, 1e17, 0.65, 2.1], [400, 40, 2e17, 0.7, 2.2],
    [1e7, 8e6], 4e5, [2.99e5, 6.85e5], [2.22e5, 6.57e5], 0.006, 0.028, 0.46, 8.16, true);
  semiconductor('gan', 'Wurtzite gallium nitride', [3.507, 9.09e-4, 830], 4.10, 9.5, [2.3e18, 4.6e19],
    [1250, 100, 1e17, 0.7, 1.8], [30, 3, 3e17, 0.7, 2],
    [2e7, 8e6], 3.3e6, [2.11e9, 3.69e7], [4.39e6, 1.8e7], 0.030, 0.17, 1.30, 26.4, true);
  semiconductor('sic4h', '4H silicon carbide', [3.265, 6.5e-4, 1300], 3.70, 9.7, [1.7e19, 2.5e19],
    [950, 40, 1.9e17, 0.75, 2.4], [115, 15, 2e18, 0.7, 2.2],
    [2e7, 1.6e7], 3e6, [1.76e8, 3.3e7], [3.41e8, 2.5e7], 0.061, 0.20, 3.7, 146, false);
  semiconductor('inp', 'Indium phosphide', [1.424, 4.9e-4, 327], 4.38, 12.5, [5.7e17, 1.1e19],
    [5400, 400, 1e17, 0.7, 1.7], [200, 20, 2e17, 0.7, 2],
    [1e7, 7e6], 5e5, [1.1e7, 3.1e6], [7.1e6, 2.5e6], 0.007, 0.030, 0.68, 9.4, true);

  for (const [id, name, epsr, Eg0, chi, kappa] of [
    ['sio2', 'Silicon dioxide', 3.9, 8.9, 0.95, 0.014],
    ['si3n4', 'Silicon nitride', 7.5, 5.1, 2.0, 0.03],
    ['hfo2', 'Hafnium dioxide', 22, 5.8, 2.5, 0.01]
  ]) {
    materials[id] = Object.freeze({ id, name, epsr, eps: epsr * eps0, Eg0, chi, kappa, a: 0, b: 1, dielectric: true });
  }
  const mat = id => materials[typeof id === 'object' && id !== null ? id.id : id] || materials.si;
  const bulk = id => mat(id).dielectric ? materials.si : mat(id);
  const dopants = Object.freeze({
    si: Object.freeze({ P: 0.045, As: 0.054, Sb: 0.039, B: 0.045, Al: 0.057, Ga: 0.065, In: 0.157 }),
    ge: Object.freeze({ P: 0.012, As: 0.013, B: 0.010 }),
    gaas: Object.freeze({ Si: 0.006, Zn: 0.028 }),
    gan: Object.freeze({ Si: 0.030, Mg: 0.17 }),
    sic4h: Object.freeze({ N: 0.061, Al: 0.20 }),
    inp: Object.freeze({ S: 0.007, Zn: 0.030 })
  });

  // Varshni Eg=Eg(0)-aT^2/(T+b); parabolic band DOS scales as T^(3/2).
  // Low-field bulk, near room temperature; extrapolated for freeze-out/intrinsic lessons.
  const Eg = (id, T) => {
    const m = mat(id), t = temp(T);
    return Math.max(0.05, m.Eg0 - m.a * t * t / (t + m.b));
  };
  const Nc = (id, T) => (mat(id).Nc300 || 0) * (temp(T) / 300) ** 1.5;
  const Nv = (id, T) => (mat(id).Nv300 || 0) * (temp(T) / 300) ** 1.5;
  // Altermatt et al. JAP 93, 1598 (2003): normalize Si's MB ni to measured 300 K ni.
  // The same constant multiplies both effective prefactors in equilibrium and preserves Nc/Nv.
  const niScaleSi = 9.65e9 / (Math.sqrt(Nc('si') * Nv('si')) * exp(-Eg('si') / (2 * k * 300)));
  const ni = (id, T) => {
    const m = mat(id);
    return (m.id === 'si' ? niScaleSi : 1) * Math.sqrt(Nc(m, T) * Nv(m, T)) * exp(-Eg(m, T) / (2 * k * temp(T)));
  };

  // Single-state Fermi–Dirac occupation, f=1/[1+exp((E-EF)/kT)] (Sze & Ng ch. 1).
  const fd = (E, EF, T) => logistic((volt(EF) - volt(E)) / (k * temp(T)));

  // Boltzmann carriers + isolated donor/acceptor levels, n+Na-=p+Nd+ (Pierret).
  // Dilute, nondegenerate, thermal equilibrium. Positive Ed/Ea measured from Ec/Ev.
  function equilibrium({ mat: id, T, Nd, Na, Ed, Ea } = {}) {
    const m = bulk(id), t = temp(T), U = k * t, gap = Eg(m, t);
    const donors = density(Nd, Na === undefined ? 1e16 : 0), acceptors = density(Na);
    const Ei = gap / 2 + U / 2 * Math.log(Nv(m, t) / Nc(m, t));
    const donor = gap - val(Ed, m.Ed, 0, gap), acceptor = val(Ea, m.Ea, 0, gap);
    const intrinsic = ni(m, t);
    const electrons = E => intrinsic * exp((E - Ei) / U);
    const holeDensity = E => intrinsic * exp((Ei - E) / U);
    const ionD = E => donors * logistic((donor - E) / U - Math.LN2);
    const ionA = E => acceptors * logistic((E - acceptor) / U - Math.log(4));
    const EF = !donors && !acceptors ? Ei : bisect(-2, gap + 2, E => electrons(E) + ionA(E) - holeDensity(E) - ionD(E), 54);
    return { EF, Ei, Ec: gap, Ev: 0, EFminusEi: EF - Ei, EFminusEc: EF - gap,
      n: electrons(EF), p: holeDensity(EF), NdIon: ionD(EF), NaIon: ionA(EF), ni: intrinsic };
  }

  // Caughey–Thomas mu=muMin+(muL-muMin)/(1+(N/Nref)^a), muL~T^-s.
  // Bulk majority-carrier approximation, best near 250–450 K and 10^14–10^20 cm^-3.
  function mobility({ mat: id, T, Ntot, carrier } = {}) {
    const m = bulk(id), [mu300, minimum, ref, exponent, slope] = holes(carrier) ? m.muP : m.muN;
    const ratio = temp(T) / 300;
    const lattice = mu300 * ratio ** -slope;
    return minimum * ratio ** -0.5 + (lattice - minimum * ratio ** -0.5) /
      (1 + (density(Ntot) / (ref * ratio ** 2)) ** exponent);
  }

  // Caughey–Thomas field saturation, signed along E for both carrier selections.
  // Steady bulk drift (cm/s); excludes intervalley negative differential mobility.
  function vdrift({ mat: id, E, carrier, T, Ntot, mu } = {}) {
    const m = bulk(id), hole = holes(carrier), beta = hole ? 1 : 2;
    const sat = (hole ? m.vsatP : m.vsatN) * (temp(T) / 300) ** -0.5;
    const drift = val(mu, mobility({ mat: m, T, carrier, Ntot }), 0, 1e9) * volt(E);
    return drift / (1 + (Math.abs(drift) / sat) ** beta) ** (1 / beta);
  }

  // Einstein relation D=mu kT/q, cm²/s, for nondegenerate thermal carriers (Pierret).
  const D = (mu, T) => val(mu, 1417, 0, 1e9) * k * temp(T);

  // Sze & Ng ch. 1: net SRH, radiative and Auger rates (cm^-3 s^-1).
  // Single midgap-default trap (Et measured from Ei), low/moderate injection, constant lifetimes.
  function srh({ n, p, ni: intrinsic, taun, taup, Et, T } = {}) {
    const i = density(intrinsic, 9.65e9), ne = density(n, i), ph = density(p, i);
    if (!i && !ne && !ph) return 0;
    const e = volt(Et) / (k * temp(T));
    return (ne * ph - i * i) /
      (positive(taup, 1e-6) * (ne + i * exp(e)) + positive(taun, 1e-6) * (ph + i * exp(-e)));
  }

  // Band-to-band R=B(np-ni²), constant B (cm³/s) near room temperature.
  function radiative({ n, p, ni: intrinsic, B } = {}) {
    const i = density(intrinsic, 9.65e9);
    return val(B, 4.73e-15, 0, 1) * (density(n, i) * density(p, i) - i * i);
  }

  // Auger R=(Cn n+Cp p)(np-ni²), constant Cn/Cp (cm^6/s); excludes Coulomb enhancement.
  function auger({ n, p, ni: intrinsic, Cn, Cp } = {}) {
    const i = density(intrinsic, 9.65e9), ne = density(n, i), ph = density(p, i);
    return (val(Cn, 2.8e-31, 0, 1) * ne + val(Cp, 9.9e-32, 0, 1) * ph) * (ne * ph - i * i);
  }

  // Abrupt depletion approximation (Sze & Ng ch. 2), complete ionization.
  // From Poisson and charge neutrality: W²=2 eps (Vbi−Va)/q (1/Na+1/Nd).
  function junction({ mat: id, T, Na, Nd, Va } = {}) {
    const m = bulk(id), t = temp(T), a = doping(Na), d = doping(Nd), intrinsic = ni(m, t);
    const Vbi = clip(k * t * (Math.log(a) + Math.log(d) - 2 * Math.log(intrinsic)), 0, Eg(m, t));
    const drop = Math.max(0, Vbi - volt(Va));
    const W = Math.sqrt(2 * m.eps * drop / q * (1 / a + 1 / d));
    const sheet = W / (1 / a + 1 / d);
    return { Vbi, W, xp: sheet / a, xn: sheet / d, Emax: q * sheet / m.eps };
  }

  // Piecewise Poisson potential with exponential minority tails, low injection (Pierret).
  // V=0 at p bulk, E=-dV/dx; Ei=0 at p bulk, quasi-Fermi levels in eV.
  function pnProfile({ mat: id, T, Na, Nd, Va, V, npts, taun, taup } = {}) {
    const m = bulk(id), t = temp(T), U = k * t, a = doping(Na), d = doping(Nd);
    const bias = volt(Va, volt(V)), intrinsic = ni(m, t), gap = Eg(m, t);
    const j = junction({ mat: m, T: t, Na: a, Nd: d, Va: bias });
    const drop = Math.max(0, j.Vbi - bias), logNi = Math.log(intrinsic);
    const Ln = Math.sqrt(D(mobility({ mat: m, T: t, Ntot: a }), t) * positive(taun, 1e-8, 1));
    const Lp = Math.sqrt(D(mobility({ mat: m, T: t, Ntot: d, carrier: 'p' }), t) * positive(taup, 1e-8, 1));
    const split = clip(bias / U, -75, 75), edgeP = U * (logNi - Math.log(a));
    const edgeN = edgeP + U * split;
    const offset = gap / 2 + U / 2 * Math.log(Nc(m, t) / Nv(m, t));
    const result = { ...j, x: [], rho: [], E: [], V: [], Ec: [], Ev: [], Ei: [], EFn: [], EFp: [], n: [], p: [] };
    // Allocate a fixed share of samples to the SCR even when diffusion lengths dwarf its width.
    const count = points(npts), tail = Math.floor((count - 1) / 4);
    let xs;
    if (tail >= 2 && j.W > 0) {
      const inside = count - 2 * tail;
      const left = clip(Math.round(inside * j.xp / j.W), 2, inside - 2);
      const near = j.W * 1e-7;
      const offsets = linspace(0, 1, tail).map(t => t ** 3);
      xs = [
        ...offsets.slice().reverse().map(f => -j.xp - near - 3 * Ln * f),
        ...linspace(-j.xp, -j.xp * 1e-7, left),
        ...linspace(0, j.xn, inside - left),
        ...offsets.map(f => j.xn + near + 3 * Lp * f)
      ];
    } else {
      xs = linspace(-j.xp - Ln, j.xn + Lp, count);
    }
    for (const x of xs) {
      let rho = 0, E = 0, potential = 0, EFn = edgeN, EFp = edgeP;
      if (x < -j.xp) {
        const minorityRatio = Math.max(1e-32, 1 + expm1(split) * Math.exp((x + j.xp) / Ln));
        EFn = edgeP + U * Math.log(minorityRatio);
      } else if (x < 0) {
        rho = -q * a;
        E = rho * (x + j.xp) / m.eps;
        potential = -E * (x + j.xp) / 2;
      } else if (j.W > 0 && x <= j.xn) {
        rho = q * d;
        E = rho * (x - j.xn) / m.eps;
        potential = drop + E * (j.xn - x) / 2;
      } else {
        potential = drop;
        const minorityRatio = Math.max(1e-32, 1 + expm1(split) * Math.exp((j.xn - x) / Lp));
        EFp = edgeN - U * Math.log(minorityRatio);
      }
      const Ei = -potential;
      result.x.push(x); result.rho.push(rho); result.E.push(E); result.V.push(potential);
      result.Ec.push(Ei + offset); result.Ev.push(Ei + offset - gap); result.Ei.push(Ei);
      result.EFn.push(EFn); result.EFp.push(EFp);
      result.n.push(intrinsic * exp((EFn - Ei) / U)); result.p.push(intrinsic * exp((Ei - EFp) / U));
    }
    return result;
  }

  // Chynoweth alpha=A exp(-B/|E|) (cm^-1), local field, near 300 K.
  // Si uses Van Overstraeten–de Man's two hole branches; other fits are illustrative.
  function ionization(m, E, hole) {
    if (E <= 0) return 0;
    if (hole && m.id === 'si' && E >= 4e5) return 6.71e5 * exp(-1.693e6 / E);
    const [A, B] = hole ? m.alphaP : m.alphaN;
    return A * exp(-B / E);
  }

  const impact = { alpha: ({ mat: id, E, carrier } = {}) => ionization(bulk(id), Math.abs(volt(E)), holes(carrier)) };

  // Local-field avalanche condition: integral alpha_p exp(integral_x^W(alpha_n-alpha_p)) dx = 1.
  // Midpoint integration through a triangular abrupt-junction field (Sze & Ng ch. 2, Baliga).
  // The low-voltage Zener indicator flags overlap; BV remains the calculated avalanche voltage.
  function breakdown({ mat: id, Na, Nd } = {}) {
    const m = bulk(id), a = doping(Na, 1e19), d = doping(Nd);
    const { Vbi } = junction({ mat: m, Na: a, Nd: d });
    const fieldFactor = 2 * q / (m.eps * (1 / a + 1 / d));
    function integral(V) {
      const drop = Vbi + V;
      const peak = Math.sqrt(fieldFactor * drop);
      const width = 2 * drop / Math.max(peak, 1e-30);
      let exponent = 0, sum = 0;
      for (const [share, increasing] of [[a / (a + d), true], [d / (a + d), false]]) {
        const step = width * share / 32;
        for (let i = 0; i < 32; i++) {
          const fraction = (i + 0.5) / 32;
          const E = peak * (increasing ? fraction : 1 - fraction);
          const p = ionization(m, E, true), delta = (ionization(m, E, false) - p) * step;
          sum += p * step * exp(exponent + delta / 2);
          exponent += delta;
          if (sum >= 2) return sum;
        }
      }
      return sum;
    }
    const initial = m.Ecrit ** 2 / fieldFactor;
    let hi = Math.max(1, initial);
    while (hi < 1e9 && integral(hi) < 1) hi *= 2;
    const BV = integral(0) >= 1 ? 0 : bisect(0, hi, V => integral(V) - 1, 35);
    // Rough Si tunnelling field marker (about 1 MV/cm); no Zener current fit.
    const Vz = Math.max(0, (m.id === "si" ? 1e6 : 3 * m.Ecrit) ** 2 / fieldFactor - Vbi);
    const zener = Math.min(BV, Vz) < 4.5 * Eg(m, 300);
    return { BV, Vz, Emax: Math.sqrt(fieldFactor * (Vbi + BV)), zener, zenerDominated: zener };
  }

  // Shockley diffusion + midgap SCR exp(qV/2kT), smooth high-injection correction,
  // empirical reverse multiplication M=[1-(|V|/BV)^m]^-1. Sze & Ng ch. 2.
  // Rs is area-normalized (ohm cm²), J in A/cm². Avalanche knee capped for plotting.
  function diodeModel({ mat: id, Na, Nd, T, n_ideal, taus, taun, taup, J0, Js, Rs, BV, highInjection = true, breakdownExponent } = {}) {
    const m = bulk(id), t = temp(T), U = k * t, a = doping(Na), d = doping(Nd), i = ni(m, t);
    const mn = mobility({ mat: m, T: t, Ntot: a }), mp = mobility({ mat: m, T: t, Ntot: d, carrier: 'p' });
    const tauN = positive(taun, 1e-6), tauP = positive(taup, 1e-6);
    const saturation = val(J0, val(Js, q * i * i * (Math.sqrt(D(mn, t) / tauN) / a +
      Math.sqrt(D(mp, t) / tauP) / d), 0, 1e12), 0, 1e12);
    const scr = Number.isFinite(taus) && taus > 0 ? q * i * junction({ mat: m, T: t, Na: a, Nd: d }).W / (2 * positive(taus, 1e-6)) : 0;
    const ideality = val(n_ideal, 1, 0.5, 10), ld = Math.min(a, d);
    const resistance = val(Rs, 0, 0, 1e12), knee = val(BV, 0, 0, 1e9);
    const power = val(breakdownExponent, 3, 1, 10);
    function at(v) {
      const u = v / (ideality * U);
      const injection = highInjection ? 0.5 * softplus(u + 2 * Math.log(i / ld)) : 0;
      // Subtract the V=0 branch analytically to preserve the origin and small biases.
      const diffusion = saturation * (u > 30 ? exp(u - injection) * -Math.expm1(-u) : exp(-injection) * expm1(u));
      const J = diffusion + scr * expm1(v / (2 * U));
      const M = knee && v < 0 ? 1 / Math.max(1e-8, 1 - (-v / knee) ** power) : 1;
      return J * M;
    }
    return { at, resistance };
  }

  function diodeBias(model, V) {
    return model.resistance && V !== 0
      ? bisect(Math.min(0, V), Math.max(0, V), v => v + model.resistance * model.at(v) - V)
      : V;
  }

  function pnIV(options = {}) {
    const m = diodeModel(options), V = volt(options.V);
    return m.at(diodeBias(m, V));
  }

  // Cj=eps/W (depletion) and Cd=tau dJ_forward/dV (small-signal storage), F/cm².
  // Sze & Ng ch. 2. Cj is capped near forward flat band where the depletion model fails.
  function cj({ mat: id, T, Na, Nd, V } = {}) {
    const m = bulk(id), { Vbi } = junction({ mat: m, T, Na, Nd });
    const drop = Math.max(0.01, Vbi - volt(V));
    return Math.sqrt(q * m.eps / (2 * drop * (1 / doping(Na) + 1 / doping(Nd))));
  }

  function cdiff(options = {}) {
    const clean = { ...options, taus: 0, BV: 0 };
    const m = diodeModel(clean), V = volt(options.V), v = diodeBias(m, V);
    const dv = 1e-5;
    const slope = Math.max(0, (m.at(v + dv) - m.at(v - dv)) / (2 * dv));
    return positive(options.tau, 1e-6) * slope / (1 + m.resistance * slope);
  }

  // Schottky–Mott phiB=phiM−chi, image lowering sqrt(qE/4pi eps) and
  // Richardson thermionic emission J=J0 expm1(V/nU) (Sze & Ng ch. 3).
  // Bulk n-type, planar, thermionic regime; ignores pinning, tunnelling and series resistance.
  function schottky({ metalWF, phiB, mat: id, Nd, T, V, n, Astar } = {}) {
    const m = bulk(id), t = temp(T), U = k * t, v = volt(V), d = doping(Nd);
    const barrier = val(phiB, clip(volt(metalWF, m.chi + 0.7) - m.chi, 0, 10), 0, 10);
    const Vbi = Math.max(0, barrier - Math.max(0, U * Math.log(Nc(m, t) / d)));
    const drop = Math.max(0, Vbi - v), W = Math.sqrt(2 * m.eps * drop / (q * d));
    const Emax = q * d * W / m.eps, deltaPhi = Math.min(barrier, Math.sqrt(q * Emax / (4 * Math.PI * m.eps)));
    const prefactor = positive(Astar, m.richardson) * t * t;
    const J0 = prefactor * exp(-barrier / U), J0eff = prefactor * exp(-(barrier - deltaPhi) / U);
    return { phiB: barrier, phiEff: barrier - deltaPhi, deltaPhi, Vbi, W, Emax, J0, J0eff,
      J: J0eff * expm1(v / (U * val(n, 1, 0.5, 10))) };
  }

  const wave = Math.sqrt(2 * m0 * q) * 0.01 / hbar;
  const sinc = x => Math.abs(x) < 1e-4 ? 1 - x * x / 6 : Math.sin(x) / x;

  // Exact one-dimensional rectangular transmission with equal mass on both sides.
  // T=[1+V0² sin²(kd)/(4E(E−V0))]^-1, analytic continuation sinh below barrier.
  // Sze & Ng ch. 8 (tunnel devices); elastic coherent scattering.
  function rect({ V0, E, width, m } = {}) {
    const barrier = val(V0, 1, 0, 100), energy = val(E, 0.3, 0, 1000);
    const d = val(width, 1e-7, 0, 1e3), mass = val(m, 1, 1e-4, 100);
    if (!d || !barrier) return 1;
    if (!energy) return 0;
    const kd = wave * d * Math.sqrt(mass), z = kd * Math.sqrt(Math.abs(energy - barrier));
    const shape = energy >= barrier ? sinc(z) : z < 1e-4 ? 1 + z * z / 6
      : z < 300 ? Math.sinh(z) / z : exp(z - Math.LN2 - Math.log(z));
    return 1 / (1 + (barrier * kd * shape) ** 2 / (4 * energy));
  }

  // WKB T≈exp[-2 integral kappa dx] through a linear barrier (eV endpoints).
  // Smooth/deep barriers; above-barrier reflection and resonances are excluded.
  function wkb({ V0, E, width, m, V1, Eox } = {}) {
    const v0 = volt(V0, 1), energy = volt(E, 0.3), d = val(width, 1e-7, 0, 1e3);
    const a = v0 - energy, b = volt(V1, v0 - volt(Eox) * d) - energy;
    const sa = Math.sqrt(Math.max(0, a)), sb = Math.sqrt(Math.max(0, b));
    let integral = 0;
    if (a >= 0 && b >= 0 && sa + sb > 0) integral = (2 / 3) * (a + sa * sb + b) / (sa + sb);
    else if (sa || sb) integral = (2 / 3) * Math.max(sa, sb) ** 3 / Math.abs(a - b);
    return exp(-2 * wave * d * Math.sqrt(val(m, 1, 1e-4, 100)) * integral);
  }

  // Fowler–Nordheim triangular-barrier J = q^3 E²/(8πh phiJ) exp(-B sqrt(mox) phiB^1.5/E).
  // A/cm², Eox in V/cm, phiB in eV, mox/m0. Ideal field emission, Sze & Ng ch. 3.
  function fn({ Eox, phiB, mox } = {}) {
    const field = Math.abs(volt(Eox, 1e7)), phi = val(phiB, 3.1, 0.01, 30);
    const mass = val(mox, 0.5, 1e-4, 100);
    return field ? (q * q / (8 * Math.PI * h)) * field * field / phi *
      exp(-4 * wave * Math.sqrt(mass) * phi ** 1.5 / (3 * field)) : 0;
  }

  // MOS electrostatics, p-type body, uniformly doped and fully ionized. Numeric
  // epsOx accepts F/cm or a relative permittivity (a material ID also works).
  function mosBase({ mat: id, Na, tox, epsOx, Vfb, T } = {}) {
    const m = bulk(id), U = k * temp(T), a = doping(Na, 1e17), i = ni(m, T);
    const p0 = (a + Math.hypot(a, 2 * i)) / 2, n0 = i * (i / p0);
    const eps = typeof epsOx === 'string' ? mat(epsOx).eps
      : val(epsOx, 3.9, 1e-16, 1e4) * (epsOx > 0 && epsOx < 1e-8 ? 1 : eps0);
    return { U, p0, n0, eps: m.eps, gap: Eg(m, T), a,
      phiF: U * Math.log(p0 / i), Cox: eps / length(tox, 1e-6), Vfb: volt(Vfb, -0.8),
      offset: Eg(m, T) / 2 + U / 2 * Math.log(Nc(m, T) / Nv(m, T)) };
  }

  // exp(x)-1-x is second order around flat band; avoid subtracting near-equal terms.
  const exp2 = x => Math.abs(x) < 1e-3 ? x * x * (0.5 + x / 6 + x * x / 24)
    : Math.max(0, expm1(x) - x);
  function sheetCharge(b, psi) {
    const u = psi / b.U;
    return -Math.sign(psi) * Math.sqrt(2 * q * b.eps * b.U * (b.p0 * exp2(-u) + b.n0 * exp2(u)));
  }

  // First integral of Poisson–Boltzmann: Vg−Vfb=psis−Qs/Cox. Exact within
  // classical 1D Boltzmann assumptions. Pierret, Sze & Ng ch. 4; no traps/quantum charge.
  function solveSurface(b, Vg) {
    const drive = volt(Vg) - b.Vfb;
    return drive === 0 ? 0 : bisect(Math.min(drive, 0), Math.max(drive, 0),
      psi => psi - sheetCharge(b, psi) / b.Cox - drive, 52);
  }

  function surface(options = {}) {
    const b = mosBase(options), psis = solveSurface(b, options.Vg), Qs = sheetCharge(b, psis);
    // Majority-only sheet charge at the same surface potential gives a depletion proxy.
    const Qdep = psis > 0 ? -Math.sqrt(2 * q * b.eps * b.U * b.p0 * exp2(-psis / b.U)) : 0;
    const regime = psis < -1e-10 ? 'accumulation' : psis <= 1e-10 ? 'flatband'
      : psis < 2 * b.phiF ? 'depletion' : 'inversion';
    return { psis, Qs, Qdep, Qinv: psis > 0 ? Qs - Qdep : 0, regime, Cox: b.Cox, phiF: b.phiF };
  }

  // MOS Poisson profile into the semiconductor: dx=-eps dpsi/|Qs(psi)| in magnitude.
  // Log-spaced potentials resolve the sheet and the Debye tail. Classical 1D as above.
  function mosProfile(options = {}) {
    const b = mosBase(options), state = surface(options), count = points(options.npts);
    const psis = state.psis, debye = Math.sqrt(b.eps * b.U / (q * (b.p0 + b.n0)));
    const psi = linspace(0, 14, count).map(t => psis * Math.exp(-t));
    const x = [0];
    for (let j = 1; j < count; j++) {
      const mid = (psi[j - 1] + psi[j]) / 2;
      x.push(x[j - 1] + (psis === 0 ? 14 * debye / (count - 1)
        : b.eps * Math.abs(psi[j] - psi[j - 1]) / Math.max(1e-300, Math.abs(sheetCharge(b, mid)))));
    }
    const Ec = psi.map(v => b.offset - v), Ev = Ec.map(v => v - b.gap);
    return { ...state, x, psi, V: psi, Ec, Ev, Ei: psi.map(v => -v), EF: -b.phiF,
      E: psi.map(v => -sheetCharge(b, v) / b.eps),
      n: psi.map(v => b.n0 * exp(v / b.U)), p: psi.map(v => b.p0 * exp(-v / b.U)) };
  }

  // C=series(Cox,Cs). LF differentiates equilibrium Qs; HF uses the majority
  // response through depletion and the textbook maximum depletion width in inversion.
  // Quasistatic LF and frozen inversion HF limits (Sze & Ng ch. 4, Taur & Ning).
  function mosCV(options = {}) {
    const b = mosBase(options), psi = solveSurface(b, options.Vg), u = psi / b.U;
    const debyeCap = Math.sqrt(q * b.eps * (b.p0 + b.n0) / b.U);
    const Cdmax = Math.sqrt(q * b.eps * b.a / Math.max(4 * b.phiF, 1e-12));
    let Cs = debyeCap;
    if (options.hf && psi >= 2 * b.phiF) Cs = Cdmax;
    else if (Math.abs(u) > 1e-7) {
      if (options.hf && psi > 0) {
        Cs = Math.max(Cdmax, Math.sqrt(q * b.eps * b.p0 / (2 * b.U)) * (-expm1(-u)) / Math.sqrt(exp2(-u)));
      } else {
        Cs = q * b.eps * Math.abs(b.n0 * expm1(u) - b.p0 * expm1(-u)) / Math.abs(sheetCharge(b, psi));
      }
    }
    return b.Cox * Cs / (b.Cox + Cs);
  }

  // Long-channel threshold Vfb+2phiF+sqrt(2q eps Na (2phiF+Vsb))/Cox−Qox/Cox.
  // Depletion approximation, reverse substrate bias, classical bulk MOS (Taur & Ning).
  function vt(options = {}) {
    const b = mosBase(options), bias = val(options.Vsb, 0, 0, 1e4), Qox = val(options.Qox, 0, -1, 1);
    return b.Vfb + 2 * b.phiF + (Math.sqrt(2 * q * b.eps * b.a * (2 * b.phiF + bias)) - Qox) / b.Cox;
  }

  // EKV-like symmetric softplus charge interpolation, square law when long,
  // velocity limiting at Q/Cox ~ 2Lvsat/mu, plus CLM/DIBL/body effect.
  // Taur & Ning (long-channel and scaling); static teaching model, no terminal charges.
  function fetModel(options) {
    const { type, mat: id, T, L, W, mu, Vt, Vbs, lambda, vsat, dibl, ss } = options;
    const sign = holes(type) ? -1 : 1, m = bulk(id), b = mosBase(options);
    const channel = length(L, 1e-4), width = length(W, 1e-3);
    const mobilityValue = val(mu, sign === 1 ? 450 : 180, 0, 1e8);
    const threshold = Number.isFinite(Vt) ? (sign === 1 ? volt(Vt) : Math.abs(volt(Vt)))
      : vt({ ...options, Vsb: 0 });
    const substrate = Math.max(0, -sign * volt(Vbs));
    const gamma = Math.sqrt(2 * q * m.eps * b.a) / b.Cox;
    const zeroDrainVt = threshold + gamma * (Math.sqrt(2 * b.phiF + substrate) - Math.sqrt(2 * b.phiF));
    let swing = val(ss, 1.3 * b.U * Math.LN10, 0.001, 1000);
    if (swing >= 1) swing /= 1000; // Accept either V/dec or conventional mV/dec.
    const u = swing / Math.LN10;
    const sat = val(vsat, sign === 1 ? m.vsatN : m.vsatP, 1, 1e20);
    const velocity = mobilityValue / (2 * channel * sat);
    const beta = mobilityValue * b.Cox * width / channel;
    const clm = val(lambda, 0.035, 0, 10), eta = val(dibl, 0, 0, 2);
    return function current(Vgs, Vds) {
      let gate = sign * Vgs, drain = sign * Vds;
      const direction = drain < 0 ? -1 : 1;
      if (direction < 0) { gate -= drain; drain = -drain; }
      const ov = gate - zeroDrainVt + eta * drain;
      const f = 2 * u * softplus(ov / (2 * u)), r = 2 * u * softplus((ov - drain) / (2 * u));
      return sign * direction * beta / 2 * (f - r) * (f + r) * (1 + clm * drain) /
        (1 + velocity * (f + r));
    };
  }

  const fetID = (options = {}) => fetModel(options)(volt(options.Vgs), volt(options.Vds));

  // Natural-length roll-off scale proportional to exp(-L/(2 lambda)).
  // Bulk planar depletion/charge sharing proxy; no 2D electrostatic field solution (Taur & Ning).
  function scl({ mat: id, L, tox, xj, Na, Vds } = {}) {
    const m = bulk(id), a = doping(Na, 1e17), t = length(tox, 1e-6), channel = length(L, 1e-5);
    const junctionDepth = length(xj, 5e-6), bias = Math.max(0, volt(Vds));
    const phi = k * 300 * Math.max(0, Math.log(a / ni(m)));
    const xdep = Math.sqrt(4 * m.eps * phi / (q * a));
    const lambda = Math.sqrt(m.epsr / 3.9 * t * Math.max(xdep, junctionDepth));
    const coupling = exp(-channel / (2 * lambda)), rolloff = -2 * phi * coupling;
    return { lambda, xdep, rolloff, dibl: coupling, dVt: rolloff - bias * coupling };
  }

  // Gummel–Poon-lite: two Ebers–Moll junctions, Early multiplier and
  // high-injection base charge qB=(1+sqrt(1+4If/IKF))/2 (Sze & Ng ch. 5).
  // Constant temperature, no avalanche or self-heating. Currents in A.
  function bjtIC({ IS, BF, BR, VAF, IKF, Vbe, Vbc, Vce, T, ISE, NE } = {}) {
    const U = k * temp(T), s = positive(IS, 1e-15, 1e10), f = positive(BF, 100), r = positive(BR, 1);
    const be = volt(Vbe), bc = volt(Vbc, be - volt(Vce, 5)), ce = be - bc;
    const forward = s * expm1(be / U), reverse = s * expm1(bc / U);
    const ideality = val(NE, 2, 1, 4), leakage = val(ISE, s / f * 40, 0, 1e10);
    const baseCharge = (1 + Math.sqrt(1 + 4 * Math.max(0, forward) / positive(IKF, 0.1))) / 2;
    const IbR = reverse / r;
    const Ib = forward / f + IbR + leakage * expm1(be / (ideality * U));
    const Ic = (forward - reverse) / baseCharge * Math.max(0, 1 + ce / positive(VAF, 100)) - IbR;
    const beta = Ib === 0 ? 0 : Ic / Ib;
    return { Ic, Ib, Ie: Ic + Ib, beta: Number.isFinite(beta) ? beta : 0 };
  }

  // Static complementary inverter: signed drain currents sum to zero (Taur & Ning).
  // Ideal voltage source and unloaded output, common source/body at each rail.
  function vtc({ Vdd, nmos = {}, pmos = {}, npts } = {}) {
    const supply = val(Vdd, 1.2, 0, 1e3);
    const n = fetModel({ Vt: 0.35, ...nmos, type: 'n' });
    const p = fetModel({ Vt: 0.35, mu: 450, vsat: bulk(pmos?.mat).vsatN, ...pmos, type: 'p' });
    const balance = (input, output) => n(input, output) + p(input - supply, output - supply);
    const solve = input => bisect(0, supply, output => balance(input, output), 32);
    const Vin = linspace(0, supply, points(npts, 101)), Vout = Vin.map(solve);
    const VM = supply ? bisect(0, supply, input => balance(input, input), 38) : 0;
    const dv = supply * 1e-4;
    const gain = dv ? (solve(clip(VM + dv, 0, supply)) - solve(clip(VM - dv, 0, supply))) / (2 * dv) : 0;
    return { Vin, Vout, VM, gain };
  }

  // Illuminated single-diode cell: J=Jph−J0 expm1((V+JRs)/nU)−(V+JRs)/Rsh.
  // A/cm², area-normalized Rs/Rsh. Uniform steady light (Sze & Ng photovoltaic chapter).
  function solarModel({ Jsc, J0, n, Rs, Rsh, T } = {}) {
    const light = val(Jsc, 0.04, 0, 1e8), sat = positive(J0, 1e-12, 1e8);
    const U = k * temp(T) * val(n, 1, 0.5, 10);
    const series = val(Rs, 0, 0, 1e12), shunt = positive(Rsh, 1e30, 1e30);
    const internal = v => light - sat * expm1(v / U) - v / shunt;
    function at(V) {
      if (!series) return internal(V);
      // At internal voltage 0 and at terminal voltage V+Rs*Jph the residual brackets the root.
      const target = V + series * light;
      const v = bisect(Math.min(0, target), Math.max(0, target),
        junctionV => junctionV - V - series * internal(junctionV), 54);
      return internal(v);
    }
    const idealVoc = U * Math.log1p(light / sat);
    return { at, Voc: idealVoc ? bisect(0, idealVoc, v => -internal(v)) : 0 };
  }

  const solarIV = (options = {}) => solarModel(options).at(volt(options.V));

  // Maximum-power point of the single-diode curve. Pin in W/cm²; FF and eta are fractions.
  function solarMetrics(options = {}) {
    const { at, Voc } = solarModel(options), Jsc = at(0);
    let a = 0, b = Voc;
    for (let i = 0; i < 42; i++) {
      const x = (2 * a + b) / 3, y = (a + 2 * b) / 3;
      if (x * at(x) < y * at(y)) a = x;
      else b = y;
    }
    const Vmp = (a + b) / 2, Jmp = at(Vmp), Pmax = Math.max(0, Vmp * Jmp);
    return { Voc, Jsc, Vmp, Jmp, Pmax, FF: Voc * Jsc > 0 ? clip(Pmax / (Voc * Jsc), 0, 1) : 0,
      eta: Pmax / positive(options.Pin, 0.1) };
  }

  // Green, Sol. Energy Mater. Sol. Cells 92 (2008), Table 1.
  // DOI 10.1016/j.solmat.2008.06.009. Intrinsic Si at 300 K, alpha in cm^-1,
  // sampled every 10 nm from 250 to 1450 nm (vacuum wavelength).
  const siAlpha300K = [
    1.84e+6, 1.97e+6, 2.18e+6, 2.37e+6, 2.29e+6, 1.77e+6, 1.46e+6, 1.3e+6, 1.18e+6, 1.1e+6,
    1.06e+6, 1.04e+6, 7.37e+5, 3.13e+5, 1.43e+5, 93000, 69500, 52700, 40200, 30700,
    24100, 19500, 16600, 14400, 12600, 11100, 9700, 8800, 7850, 7050,
    6390, 5780, 5320, 4880, 4490, 4175, 3800, 3520, 3280, 3030,
    2790, 2570, 2390, 2200, 2040, 1890, 1780, 1680, 1540, 1420,
    1310, 1190, 1100, 1030, 928, 850, 775, 707, 647, 590,
    534, 479, 431, 383, 343, 303, 271, 240, 209, 183,
    156, 134, 113, 96, 79, 64, 51.1, 39.9, 30.2, 22.6,
    16.3, 11.1, 8, 6.2, 4.7, 3.5, 2.7, 2, 1.5, 1,
    0.68, 0.42, 0.22, 0.065, 0.036, 0.022, 0.013, 0.0082, 0.0047, 0.0024,
    0.001, 3.6e-4, 2e-4, 1.2e-4, 7.1e-5, 4.5e-5, 2.7e-5, 1.6e-5, 8e-6, 3.5e-6,
    1.7e-6, 9.5e-7, 6e-7, 3.8e-7, 2.3e-7, 1.4e-7, 8.5e-8, 5e-8, 2.5e-8, 1.8e-8,
    1.2e-8,
  ];
  function alphaSilicon(lambda) {
    const position = Math.max(0, (lambda - 250) / 10);
    const index = Math.min(Math.floor(position), siAlpha300K.length - 2);
    const low = siAlpha300K[index], high = siAlpha300K[index + 1];
    // Interpolate in log(alpha). Below the table hold its first value; above
    // its last point continue the vanishing tail using the last interval slope.
    return low * (high / low) ** (position - index);
  }

  // Bulk 300 K absorption in cm^-1. Other materials use representative near-edge
  // models with direct or phonon-assisted thresholds (Sze & Ng ch. 13).
  function alphaOptical(id, lambda_nm) {
    const m = bulk(id), lambda = val(lambda_nm, 850, 1, 1e7);
    if (m.id === 'si') return alphaSilicon(lambda);
    const photon = C.hc / lambda, excess = photon - Eg(m);
    if (m.direct) {
      const coefficient = { gaas: 2.8e4, gan: 1e5, inp: 3.8e4 }[m.id];
      return Math.min(2e6, coefficient * Math.sqrt(Math.max(0, excess)));
    }
    const phonon = m.id === 'ge' ? 0.030 : 0.10;
    const occupation = 1 / expm1(phonon / (k * 300));
    const indirect = 3.5e3 * (occupation * Math.max(0, excess + phonon) ** 2 +
      (occupation + 1) * Math.max(0, excess - phonon) ** 2);
    const directOnset = m.id === 'ge' ? 3e4 * Math.sqrt(Math.max(0, photon - 0.80)) : 0;
    return Math.min(2e6, indirect + directOnset);
  }

  // LED linear L–I, P=(h nu/q) eta_ext I. W, for constant external QE; no droop.
  // Sze & Ng ch. 12 (LED and laser fundamentals).
  function ledLI({ I, eta, etaExt, lambda_nm } = {}) {
    const efficiency = val(etaExt, val(eta, 0.25, 0, 1), 0, 1);
    return val(I, 0.02, 0, 1e6) * efficiency * C.hc / val(lambda_nm, 630, 1, 1e7);
  }

  // Laser L–I above threshold, P = slope (I−Ith), constant W/A.
  // Below threshold optionally displays linear spontaneous emission; no gain compression.
  function laserLI({ I, Ith, slope, eta, lambda_nm, spontaneous } = {}) {
    const current = val(I, 0.05, 0, 1e6), threshold = val(Ith, 0.025, 0, 1e6);
    const slopeEff = val(slope, val(eta, 0.35, 0, 1) * C.hc / val(lambda_nm, 850, 1, 1e7), 0, 1e6);
    return val(spontaneous, 0, 0, 1e3) * Math.min(current, threshold) + slopeEff * Math.max(0, current - threshold);
  }

  // Kronig–Penney: half trace of the one-cell transfer matrix = cos(ka).
  // Width b is the barrier *inside* period a. Equal mass, 1D square periodic potential,
  // first four bands in the reduced zone, textbook Bloch limit (Pierret).
  function kp({ V0, a, b, m, npts } = {}) {
    const barrier = val(V0, 4, 0, 100), period = val(a, 5e-8, 1e-10, 1e-4);
    const width = val(b, period * 0.25, 0, period), mass = val(m, 1, 0.005, 100);
    const unit = 1 / (wave * wave * mass * period * period), depth = barrier / unit, f = width / period;
    // Scale the discriminant by exp(-z) below the barrier; also scale cos(ka) when solving.
    function residual(e, target) {
      const u = Math.sqrt(e), delta = e - depth, z = Math.sqrt(Math.abs(delta)) * f;
      const cosWell = Math.cos(u * (1 - f)), term = (depth / 2 - e) * (1 - f) * f * sinc(u * (1 - f));
      if (delta >= 0) return cosWell * Math.cos(z) + term * sinc(z) - target;
      const scale = Math.exp(-z), decay = scale * scale;
      const sinhc = z < 1e-5 ? scale * (1 + z * z / 6) : -Math.expm1(-2 * z) / (2 * z);
      return cosWell * (1 + decay) / 2 + term * sinhc - target * scale;
    }

    const bands = [], gaps = [], sampleCount = Math.max(3, Math.floor(points(npts) / 4));
    if (!barrier || !width || width === period) {
      const k = linspace(-Math.PI / period, Math.PI / period, sampleCount);
      for (let j = 0; j < 4; j++) {
        const E = k.map(v => (j % 2 ? (j + 1) * Math.PI - Math.abs(v * period)
          : j * Math.PI + Math.abs(v * period)) ** 2 * unit + (width === period ? barrier : 0));
        const shift = width === period ? barrier : 0;
        bands.push({ k: k.slice(), E, min: (j * Math.PI) ** 2 * unit + shift,
          max: ((j + 1) * Math.PI) ** 2 * unit + shift });
      }
    } else {
      const centers = [], limit = depth + (4.5 * Math.PI) ** 2;
      // Step uniformly in well wavevector: the phase changes slowly even at high energy.
      const topPhase = Math.sqrt(limit), steps = Math.ceil(topPhase / 0.08);
      let previous = 0, value = residual(0, 0);
      for (let step = 1; step <= steps && centers.length < 5; step++) {
        const next = (topPhase * step / steps) ** 2, nextValue = residual(next, 0);
        if (Math.sign(value) !== Math.sign(nextValue)) {
          const sign = value > 0 ? -1 : 1;
          centers.push(bisect(previous, next, e => sign * residual(e, 0), 44));
        }
        previous = next;
        value = nextValue;
      }
      // Find the extremum between adjacent centers so even narrow gaps get a bracket.
      const boundaries = [0];
      for (let j = 0; j + 1 < centers.length; j++) {
        let lo = centers[j], hi = centers[j + 1];
        const sign = j % 2 ? 1 : -1;
        for (let iteration = 0; iteration < 40; iteration++) {
          const left = (2 * lo + hi) / 3, right = (lo + 2 * hi) / 3;
          if (sign * residual(left, sign) < sign * residual(right, sign)) lo = left;
          else hi = right;
        }
        boundaries.push((lo + hi) / 2);
      }
      boundaries.push(limit);
      const k = linspace(-Math.PI / period, Math.PI / period, sampleCount);
      for (let j = 0; j < Math.min(4, centers.length); j++) {
        const sign = j % 2 ? 1 : -1;
        const lo = boundaries[j], hi = boundaries[j + 1];
        const energy = target => unit * bisect(lo, hi, e => sign * residual(e, target), 38);
        const E = Array(sampleCount);
        for (let i = 0; i < Math.ceil(sampleCount / 2); i++) {
          E[i] = E[sampleCount - 1 - i] = energy(Math.cos(k[i] * period));
        }
        bands.push({ k: k.slice(), E, min: energy(-sign), max: energy(sign) });
      }
    }
    for (let j = 1; j < bands.length; j++) {
      if (bands[j].min > bands[j - 1].max) gaps.push({ lo: bands[j - 1].max, hi: bands[j].min });
    }
    return { bands, gaps, k: bands.flatMap(band => band.k), E: bands.flatMap(band => band.E), zoneEdge: Math.PI / period };
  }

  // Single-carrier Hall: RH=sign/(qn) cm³/C; Vh=RH I B / t with T -> SI factor 1e-4.
  // Uniform slab, Hall factor 1, low field (Pierret).
  function hall({ I, B, t, n, type } = {}) {
    const RH = (holes(type) ? 1 : -1) / (q * doping(n));
    return { RH, Vh: 1e-4 * RH * volt(I, 1e-3) * volt(B, 0.5) / length(t, 1e-3) };
  }

  const api = {
    C, mat, dopants, Eg, ni, Nc, Nv, fd, equilibrium, mobility, vdrift, D, srh, radiative, auger,
    pn: { eq: junction, profile: pnProfile, iv: pnIV, cj, cdiff, breakdown }, schottky,
    tunnel: { rect, wkb, fn }, mos: { surface, profile: mosProfile, cv: mosCV, vt },
    mosfet: { id: fetID, scl }, bjt: { ic: bjtIC }, cmos: { vtc },
    solar: { iv: solarIV, metrics: solarMetrics }, opto: { alpha: alphaOptical, ledLI, laserLI },
    bands: { kp }, hall, impact
  };
  if (typeof window !== 'undefined') root.DevPhys = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);





