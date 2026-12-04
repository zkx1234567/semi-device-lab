'use strict';

const assert = require('node:assert/strict');
const { performance } = require('node:perf_hooks');
const p = require('../js/phys');

const checks = [];
const close = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} vs ${expected} ± ${tolerance}`);
function range(label, actual, lo, hi, unit) {
  assert.ok(actual >= lo && actual <= hi, `${label}: ${actual} outside [${lo}, ${hi}]`);
  checks.push({ Check: label, Calculated: Number(actual.toPrecision(5)), Range: `${lo}–${hi}`, Unit: unit });
}

range('Si intrinsic concentration', p.ni('si', 300), 9e9, 1.1e10, 'cm^-3');
range('Si gap', p.Eg('si'), 1.11, 1.13, 'eV');
range('Si conduction DOS', p.Nc('si'), 2.8e19, 3.2e19, 'cm^-3');
range('Si valence DOS', p.Nv('si'), 1e19, 1.9e19, 'cm^-3');
// Green (2008), Table 1. Intrinsic Si absorption at 300 K in cm^-1.
for (const [wavelength, expected] of [[800, 850], [850, 534], [1000, 64]]) {
  close(p.opto.alpha('si', wavelength), expected, 1e-10);
}
close(p.opto.alpha('si', 855), Math.sqrt(534 * 479), 1e-10);
close(p.Nc('ge', 600) / p.Nc('ge'), 2 ** 1.5, 1e-14);
close(p.fd(0.2, 0.2), 0.5, 0);
assert.equal(p.dopants.si.As, 0.054);
assert.equal(p.mat('si3n4').epsr, 7.5);
assert.equal(p.mat('sio2').epsr, 3.9);
assert.equal(p.mat('hfo2').epsr, 22);
close(p.C.hc, 1239.842, 0.001);

const eq = p.equilibrium({ Nd: 1e16 });
range('Si extrinsic electrons', eq.n, 0.98e16, 1.01e16, 'cm^-3');
range('Si EF − Ei', eq.EFminusEi, 0.35, 0.36, 'eV');
close(eq.n / eq.NdIon, 1, 1e-8);
range('Si P donors ionized at 50 K', p.equilibrium({ T: 50 }).NdIon / 1e16, 0.04, 0.09, 'fraction');
const hot = p.equilibrium({ T: 700, Nd: 1e14 });
range('700 K electron/intrinsic ratio', hot.n / hot.ni, 0.99, 1.01, 'ratio');
const compensated = p.equilibrium({ Nd: 1e17, Na: 3e16, T: 200 });
close((compensated.n + compensated.NaIon) / (compensated.p + compensated.NdIon), 1, 1e-12);

range('Si low-doping electron mobility', p.mobility(), 1350, 1450, 'cm²/(V s)');
range('Si 1e18 electron mobility', p.mobility({ Ntot: 1e18 }), 250, 350, 'cm²/(V s)');
range('Si low-doping hole mobility', p.mobility({ carrier: 'p' }), 450, 500, 'cm²/(V s)');
range('Si electron drift at 1e5 V/cm', p.vdrift({ E: 1e5 }), 9e6, 1.1e7, 'cm/s');
close(p.D(1400, 300), 36.193, 0.001);
close(p.srh({ n: 2e10, p: 2e10, ni: 1e10, taun: 1e-6, taup: 1e-6 }), 5e15, 1);
close(p.radiative({ n: 2e10, p: 2e10, ni: 1e10, B: 1e-10 }), 3e10, 0.01);
close(p.auger({ n: 2e10, p: 2e10, ni: 1e10, Cn: 1e-30, Cp: 1e-30 }), 12, 1e-12);
assert.equal(p.srh({ n: 0, p: 0, ni: 0 }), 0);

const pn = { Na: 1e17, Nd: 1e16 };
const j = p.pn.eq(pn);
range('PN built-in potential', j.Vbi, 0.75, 0.78, 'V');
range('PN depletion width', j.W * 1e4, 0.30, 0.34, 'µm');
assert.equal(pn.Na * j.xp, pn.Nd * j.xn);
const pnPlot = p.pn.profile({ ...pn, npts: 81, Va: 0.25 });
close(pnPlot.V.at(-1), j.Vbi - 0.25, 1e-12);
close(pnPlot.EFn[40] - pnPlot.EFp[40], 0.25, 1e-12);
const pnEq = p.pn.profile(pn);
assert.ok(pnEq.EFn.every((value, i) => value === pnEq.EFp[i]));
close(p.pn.cj(pn), p.mat('si').eps / j.W, 1e-20);
close(p.pn.cdiff({ ...pn, J0: 1e-12, highInjection: false, V: 0.4 }) /
  (1e-6 * 1e-12 * Math.exp(0.4 / (p.C.k * 300)) / (p.C.k * 300)), 1, 1e-6);
const slope = (f, V, dV) => 1e3 * dV / Math.log10(f(V + dV) / f(V));
range('PN ideal slope', slope(V => p.pn.iv({ ...pn, V }), 0.30, 0.03), 58, 62, 'mV/dec');
range('PN SCR slope', slope(V => p.pn.iv({ ...pn, V, taus: 1e-10 }), 0.23, 0.02), 114, 122, 'mV/dec');
range('PN high-injection slope', slope(V => p.pn.iv({ ...pn, V }), 0.90, 0.02), 112, 122, 'mV/dec');
const rDiode = { ...pn, V: 0.8, Rs: 0.1 };
const limited = p.pn.iv(rDiode);
close(p.pn.iv({ ...pn, V: rDiode.V - limited * rDiode.Rs }), limited, 1e-9);
const BV = p.pn.breakdown({ Nd: 1e16 }).BV;
range('One-sided Si BV, Nd=1e16', BV, 50, 65, 'V');
range('One-sided Si BV, Nd=1e17', p.pn.breakdown({ Nd: 1e17 }).BV, 10, 15, 'V');
assert.ok(Math.abs(p.pn.iv({ V: -0.999 * BV, BV })) > 250 * Math.abs(p.pn.iv({ V: -1, BV })));
assert.equal(p.pn.breakdown({ Na: 1e19, Nd: 1e19 }).zener, true);
range('Si alpha_n at 3e5 V/cm', p.impact.alpha({ E: 3e5 }), 1.15e4, 1.18e4, 'cm^-1');

const sch = p.schottky({ phiB: 0.7 });
range('Si Schottky J0, 0.7 eV', sch.J0, 1.73e-5, 1.77e-5, 'A/cm²');
assert.ok(sch.deltaPhi > 0 && sch.J0eff > sch.J0);
close(p.schottky({ metalWF: 4.75 }).phiB, 0.7, 1e-14);

const width = 2e-7;
const kappa = Math.sqrt(2 * p.C.m0 * p.C.q * 0.5) * 0.01 / p.C.hbar;
const transmission = p.tunnel.rect({ V0: 1, E: 0.5, width });
range('Thick rectangular barrier prefactor', transmission / Math.exp(-2 * kappa * width), 3.98, 4.01, 'ratio');
close(p.tunnel.wkb({ V0: 1, E: 0.5, width }), Math.exp(-2 * kappa * width), 1e-18);
close(p.tunnel.rect({ V0: 1, E: 1 + 0.5 * (Math.PI / (kappa * width)) ** 2, width }), 1, 1e-14);
assert.ok(p.tunnel.rect({ V0: 1, E: 50, width }) > 0.999);
close(p.tunnel.rect({ V0: 1, E: 1, width }),
  p.tunnel.rect({ V0: 1, E: 1 + 1e-8, width }), 2e-8);
range('FN SiO₂, 10 MV/cm, m*=0.5', p.tunnel.fn(), 1.75e-4, 1.79e-4, 'A/cm²');

const mos = { Na: 1e17, tox: 1e-6, Vfb: -0.8 };
close(p.mos.surface({ ...mos, Vg: mos.Vfb }).psis, 0, 0);
const threshold = p.mos.vt(mos), surface = p.mos.surface({ ...mos, Vg: threshold });
range('MOS Vt with Vfb=−0.80 V', threshold, 0.5, 0.9, 'V');
close(surface.psis, 2 * surface.phiF, 1e-5);
const polyVfb = -p.Eg('si') / 2 - p.C.k * 300 / 2 * Math.log(p.Nc('si') / p.Nv('si')) - surface.phiF;
range('Ideal Ec-aligned n+ poly MOS Vt', p.mos.vt({ ...mos, Vfb: polyVfb }), 0.32, 0.35, 'V');
const eps = p.mat('si').eps, Cdmax = Math.sqrt(p.C.q * eps * mos.Na / (4 * surface.phiF));
const inversion = { ...mos, Vg: 7 };
close(p.mos.cv({ ...inversion, hf: true }), surface.Cox * Cdmax / (surface.Cox + Cdmax), 1e-19);
range('MOS LF C/Cox in inversion', p.mos.cv(inversion) / surface.Cox, 0.98, 1, 'ratio');
const bent = p.mos.profile({ ...mos, Vg: 1, npts: 91 });
close(bent.psi[0], bent.psis, 1e-12);
assert.ok(bent.x.every((value, i, a) => !i || value > a[i - 1]));
assert.ok(p.mos.vt({ ...mos, Vsb: 1 }) > threshold);
const deltaV = 1e-5;
const mosBias = Vg => p.mos.surface({ ...mos, Vg }).Qs;
close(p.mos.cv({ ...mos, Vg: 0.8 }), -(mosBias(0.8 + deltaV) - mosBias(0.8 - deltaV)) / (2 * deltaV), 1e-12);

const fet = { Vt: 0.5, lambda: 0, Vds: 1.6, L: 1e-2, mu: 450 };
range('MOSFET weak-inversion slope', slope(Vgs => p.mosfet.id({ ...fet, Vgs }), 0.01, 0.04), 60, 100, 'mV/dec');
const outputRatio = L => p.mosfet.id({ ...fet, L, Vgs: 1.5 }) / p.mosfet.id({ ...fet, L, Vgs: 1 });
range('Long-channel Id ratio, overdrive ×2', outputRatio(1e-2), 3.9, 4.02, 'ratio');
range('Velocity-limited Id ratio, overdrive ×2', outputRatio(1e-7), 1.99, 2.03, 'ratio');
close(p.mosfet.id({ ...fet, Vgs: 0.5, dibl: 0.1 }),
  p.mosfet.id({ ...fet, Vgs: 0.5, Vt: 0.5 - 0.1 * fet.Vds }), 1e-18);
for (const [f, x] of [[Vgs => p.mosfet.id({ ...fet, Vgs }), 0.5],
  [Vds => p.mosfet.id({ ...fet, Vgs: 1, Vds }), 0.5]]) {
  const left = f(x) - f(x - 1e-5), right = f(x + 1e-5) - f(x);
  close(right / left, 1, 0.001);
}
assert.ok(p.mosfet.scl({ L: 1e-6 }).dVt < p.mosfet.scl({ L: 1e-4 }).dVt);
assert.ok(p.mosfet.id({ type: 'p', Vgs: -1, Vds: -1, Vt: -0.3 }) < 0);

const mid = p.bjt.ic({ Vbe: 0.68, Vce: 0.4, VAF: 100 });
range('BJT mid-current beta (BF=100)', mid.beta, 94, 102, 'ratio');
assert.ok(p.bjt.ic({ Vbe: 0.12 }).beta < mid.beta / 2);
assert.ok(p.bjt.ic({ Vbe: 0.9 }).beta < mid.beta / 2);
const output = Vce => p.bjt.ic({ Vbe: 0.68, Vce, VAF: 100 }).Ic;
close((output(5.01) - output(4.99)) / 0.02, output(5) / 105, 1e-12);
const inverter = p.cmos.vtc({ Vdd: 1.2, npts: 101 });
range('Symmetric inverter VM', inverter.VM, 0.59999, 0.60001, 'V');
assert.ok(inverter.gain < -10);
close(inverter.Vout[50], 0.6, 1e-8);

const solar = p.solar.metrics({ Jsc: 0.04, J0: 1e-12 });
range('Si solar Voc', solar.Voc, 0.60, 0.65, 'V');
range('Si solar FF', solar.FF, 0.80, 0.85, 'fraction');
close(p.solar.iv({ V: solar.Voc }), 0, 1e-12);
const lossy = p.solar.metrics({ Rs: 1, Rsh: 200 });
assert.ok(lossy.FF < solar.FF);
assert.ok(lossy.Voc < solar.Voc);
assert.ok(lossy.Jsc < solar.Jsc);
close(p.solar.iv({ Rs: 1, Rsh: 200, V: lossy.Vmp }), lossy.Jmp, 1e-10);

const bands = p.bands.kp({ npts: 101 });
assert.equal(bands.bands.length, 4);
assert.equal(bands.gaps.length, 3);
range('KP first gap, a=0.5 nm, b=a/4, V0=4 eV', bands.gaps[0].hi - bands.gaps[0].lo, 1.57, 1.60, 'eV');
close(bands.bands[0].E.at(-1), bands.bands[0].max, 1e-8);
close(bands.bands[1].E.at(-1), bands.bands[1].min, 1e-8);
const free = p.bands.kp({ V0: 0, npts: 400 });
assert.equal(free.gaps.length, 0);
assert.equal(free.E.length, 400);
close(free.bands[0].E.at(-1), p.C.hbar ** 2 * (free.zoneEdge * 100) ** 2 / (2 * p.C.m0 * p.C.q), 1e-12);
close(p.hall({ I: 1e-3, B: 0.5, t: 1e-3, n: 1e16, type: 'n' }).Vh, -3.1207545e-2, 1e-9);
assert.equal(p.opto.alpha('gaas', 1000), 0);
assert.ok(p.opto.alpha('gaas', 800) > 5e3);
range('LED 20 mA, 25% EQE, 630 nm', p.opto.ledLI({}), 0.0098, 0.0099, 'W');
close(p.opto.laserLI({ I: 0.04, Ith: 0.02, slope: 0.5 }), 0.01, 1e-16);

function finite(value, label) {
  if (typeof value === 'number') assert.ok(Number.isFinite(value), label + ': ' + value);
  else if (typeof value === 'object') for (const [key, child] of Object.entries(value)) finite(child, label + '.' + key);
}
const scalar = { mat: p.mat, Eg: p.Eg, Nc: p.Nc, Nv: p.Nv, ni: p.ni, fd: p.fd, D: p.D, alpha: p.opto.alpha };
const models = Object.entries({
  equilibrium: p.equilibrium, mobility: p.mobility, vdrift: p.vdrift, srh: p.srh, radiative: p.radiative, auger: p.auger,
  schottky: p.schottky, hall: p.hall, ...p.pn,
  rect: p.tunnel.rect, wkb: p.tunnel.wkb, fn: p.tunnel.fn, ...p.mos, mosProfile: p.mos.profile,
  mosfet: p.mosfet.id, scl: p.mosfet.scl, bjt: p.bjt.ic, vtc: p.cmos.vtc, solarIV: p.solar.iv,
  solarMetrics: p.solar.metrics, led: p.opto.ledLI, laser: p.opto.laserLI,
  kp: p.bands.kp, impact: p.impact.alpha, pnProfile: p.pn.profile, pnIV: p.pn.iv
});
for (const [label, run] of [...models, ...Object.entries(scalar)]) finite(run(), label + ' defaults');
let seed = 78134;
const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2 ** 32);
const logUniform = (lo, hi) => 10 ** (lo + random() * (hi - lo));
const materials = ['si', 'ge', 'gaas', 'gan', 'sic4h', 'inp', 'sio2', 'hfo2', 'si3n4', 'unknown'];
for (let i = 0; i < 180; i++) {
  const mat = materials[i % materials.length], T = i % 8 === 0 ? 4 : 20 + 1000 * random(), V = 8 * random() - 4;
  const N = () => logUniform(10, 22), F = () => logUniform(0, 8);
  const o = {
    mat, T, V, Va: V, Vg: V, Vgs: V, Vds: V, Vbs: -V, Vsb: V, Vdd: Math.abs(V), Vbe: V, Vbc: -V,
    Na: N(), Nd: N(), n: N(), p: N(), Ntot: N(), NdIon: 0, I: random(), B: random(),
    t: logUniform(-6, -1), BV: 100 * random(), Rs: random(), Rsh: F(), E: F(), Eox: F(), Et: V,
    Ed: random(), Ea: random(), V0: 8 * random(), phiB: random(), Vfb: V / 3, tox: logUniform(-8, -4),
    width: logUniform(-9, -5), L: logUniform(-8, -2), W: logUniform(-6, -1), a: logUniform(-8, -6),
    b: logUniform(-9, -7), m: random(), npts: 3 + i % 54, taus: logUniform(-12, -4),
    taun: logUniform(-12, 0), taup: logUniform(-12, 0), ni: p.ni(mat, T), lambda_nm: logUniform(2, 5),
    carrier: i % 2 ? 'n' : 'p', type: i % 2 ? 'n' : 'p'
  };
  for (const [label, run] of models) finite(run(o), label + ' sweep ' + i);
  for (const key of ['Eg', 'Nc', 'Nv', 'ni']) finite(p[key](mat, T), key + ' sweep');
  finite(p.fd(V, -V, T), 'fd sweep');
  finite(p.D(F(), T), 'D sweep');
  finite(p.opto.alpha(mat, o.lambda_nm), 'absorption sweep');
  finite(p.mat(mat), 'material sweep');
}

console.table(checks);
const timings = [
  ['equilibrium', () => p.equilibrium({ T: 50 })], ['avalanche', () => p.pn.breakdown()],
  ['MOS surface', () => p.mos.surface({ Vg: 2 })], ['PN profile (400)', () => p.pn.profile({ npts: 400 })],
  ['CMOS VTC (400)', () => p.cmos.vtc({ npts: 400 })], ['KP (400)', () => p.bands.kp({ npts: 400 })]
];
console.table(timings.map(([Model, run]) => {
  for (let i = 0; i < 10; i++) run();
  const start = performance.now();
  for (let i = 0; i < 60; i++) run();
  return { Model, 'ms/call': +((performance.now() - start) / 60).toFixed(3) };
}));
console.log(`Passed ${checks.length} numeric ranges, model invariants, and 180 finite-output sweeps.`);



