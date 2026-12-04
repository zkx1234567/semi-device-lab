# 芯理 DeviceLab — 架构与协作契约 / Architecture & Collaboration Contract

姊妹项目：[FabPath 芯路](https://github.com/zkx1234567/semi-process-lab)（工艺）。本项目讲**器件**：每个器件、原理与效应都配**可交互的动画 + 公式 + 通俗讲解**，做到通俗易懂且不失严谨。
Sister project of FabPath (processes). This one teaches **devices**: every device, principle and effect gets a **live animation + equations + plain-language explanation**, accessible yet rigorous.

纯静态网页，无构建步骤，必须能从 `file://` 打开 → 所有数据用 `<script>` 挂到 `window`（不用 fetch/JSON/ES modules）。零外部 CDN。
Pure static site, no build. Must work from `file://` → all data loaded via `<script>` as globals. No CDNs.

## 1. 分工 / Ownership

| 部分 / Part | 文件 / Files | 负责 / Owner |
|---|---|---|
| 主题目录（ID 契约） | `data/catalog.js` → `window.DevCatalog` | Claude |
| 本文档 | `docs/ARCHITECTURE.md` | Claude |
| 动画与交互实验 | `js/anim/*.js` → `window.DevAnim`; `tests/anim.smoke.js` | Claude |
| 物理模型库（数值核心） | `js/phys.js` → `window.DevPhys`; `tests/phys.test.js` | Codex |
| 界面 + 公式渲染 | `index.html`, `css/style.css`, `js/app.js`, `js/ui-strings.js`, `js/math.js` | Codex |
| 讲解文字 + 公式 + 测验（中/英） | `data/text.zh.js`, `data/text.en.js` → `window.DevText.zh / .en` | Antigravity |
| README 中/英 | `README.md`, `README.en.md` | Antigravity 起草，Claude 定稿 |

不要修改别人负责的文件；发现问题写进 `docs/REVIEW-<who>.md`（`REVIEW-claude.md` / `REVIEW-codex.md` / `REVIEW-agy.md`）。
Never edit files owned by someone else; write findings into `docs/REVIEW-<who>.md`.

交叉审查 / cross-review：Codex 用 `DevPhys` 数值核对 Antigravity 的公式与典型数值；Antigravity 审查动画字幕与物理表述；Claude 审查物理模型的适用范围与 UI。

Script load order in `index.html`:
`vendor/katex/katex.min.js`(optional), `data/catalog.js`, `data/text.zh.js`, `data/text.en.js`, `js/ui-strings.js`, `js/math.js`, `js/phys.js`, `js/anim/core.js`, `js/anim/physx.js`, `js/anim/labs-*.js`, `js/anim/api.js`, `js/app.js`.

## 2. 单位与常数 / Units & constants (rigour rules)

- 半导体惯用 CGS 混合单位：长度 **cm**（显示时可换 µm/nm），浓度 **cm⁻³**，能量 **eV**，电压 **V**，温度 **K**，电流密度 **A/cm²**，迁移率 **cm²/(V·s)**，电容 **F/cm²**。函数名或注释必须写明单位。
- 常数取 CODATA 2018：q = 1.602176634e-19 C, k = 8.617333262e-5 eV/K, ε₀ = 8.8541878128e-14 F/cm, h = 6.62607015e-34 J·s, m₀ = 9.1093837015e-31 kg.
- 材料参数以 Sze & Ng《Physics of Semiconductor Devices》3rd ed. 与 Ioffe NSM 数据库为准；Si 在 300 K：Eg = 1.12 eV, nᵢ ≈ 9.65e9 cm⁻³（Altermatt 2003 的 9.65e9；教材常用 1.0e10/1.5e10，文字中需说明差异）, εr = 11.7, χ = 4.05 eV。
- 每个简化模型必须在文字或注释中说明**近似条件**（耗尽近似、长沟道、低注入、玻尔兹曼近似……）。动画为示意，不按真实比例；数值曲线来自 `DevPhys`，量级正确。

## 3. DevPhys (Codex) — `js/phys.js`

纯函数，无 DOM，`window.DevPhys` 且 `module.exports`。所有输入用对象参数并有默认值（Si，300 K）。必须提供（可再加）：

```js
DevPhys.C                         // constants {q,k,eps0,h,hbar,m0,...}
DevPhys.mat(id)                   // 'si'|'ge'|'gaas'|'gan'|'sic4h'|'inp'|'sio2'|'hfo2' → params
DevPhys.Eg(mat,T), ni(mat,T), Nc(mat,T), Nv(mat,T)
DevPhys.fd(E, EF, T)              // Fermi–Dirac occupancy
DevPhys.equilibrium({mat,T,Nd,Na,Ed,Ea})   // charge-neutrality solve incl. incomplete ionization → {EF (rel. Ei & Ec), n, p, NdIon, NaIon}
DevPhys.mobility({mat,T,Ntot,carrier})     // Caughey–Thomas / Arora, lattice+impurity
DevPhys.vdrift({mat,E,carrier,T})          // field-dependent velocity with saturation
DevPhys.D(mu,T)                             // Einstein relation
DevPhys.srh({n,p,ni,taun,taup,Et}), radiative(...), auger(...)
DevPhys.pn.eq({mat,T,Na,Nd})               // {Vbi, W, xp, xn, Emax}
DevPhys.pn.profile({mat,T,Na,Nd,Va,npts})  // arrays: x(cm), rho, E, V, Ec, Ev, Ei, EFn, EFp, n, p (depletion approx + quasi-neutral tails)
DevPhys.pn.iv({..., V, Rs, n_ideal, taus, BV}) // ideal + SCR recomb + high injection + Rs + breakdown
DevPhys.pn.cj({..., V}), pn.cdiff({..., V})
DevPhys.pn.breakdown({mat,Na,Nd}) // ionization-integral avalanche BV (one-sided), plus Zener tunnelling indicator
DevPhys.schottky({metalWF,mat,Nd,T,V}) // barrier, image-force lowering, thermionic J
DevPhys.tunnel.rect({V0,E,width,m})  // exact transmission through rectangular barrier
DevPhys.tunnel.wkb({...}), tunnel.fn({Eox,phiB,mox}) // Fowler–Nordheim J
DevPhys.mos.surface({mat,Na,tox,epsOx,Vg,Vfb,T}) // exact psi_s solve → {psis, Qs, Qinv, Qdep, regime}
DevPhys.mos.profile({...})          // band bending vs depth
DevPhys.mos.cv({..., Vg, hf})       // LF / HF C–V
DevPhys.mos.vt({mat,Na,tox,Vfb,Vsb,Qox})
DevPhys.mosfet.id({type,mat,Na,tox,L,W,mu,Vt,Vgs,Vds,Vbs,lambda,vsat,dibl,ss}) // smooth sub/above threshold (EKV-like interpolation), CLM, vsat, DIBL, body effect
DevPhys.mosfet.scl({L,tox,xj,Na,Vds}) // short-channel Vt roll-off (charge sharing / natural length λ)
DevPhys.bjt.ic({IS,BF,BR,VAF,IKF,Vbe,Vbc}) // Gummel–Poon-lite: Ebers–Moll + Early + high injection
DevPhys.cmos.vtc({Vdd,nmos,pmos})    // inverter transfer curve by solving In = Ip
DevPhys.solar.iv({Jsc,J0,n,Rs,Rsh,T,V}), solar.metrics(...) → {Voc,Jsc,FF,eta}
DevPhys.opto.alpha(mat, lambda_nm), opto.ledLI({...}), opto.laserLI({...})
DevPhys.bands.kp({V0,a,b,npts})      // Kronig–Penney E(k) for crystal_bands
DevPhys.hall({I,B,t,n,type})
DevPhys.impact.alpha({mat,E,carrier}) // Chynoweth
```
数值稳定性：大指数用 log 空间或截断；任何返回值不得为 NaN/Infinity（测试中断言）。

## 4. DevAnim (Claude) — `js/anim/*`

```js
DevAnim.has(id) -> boolean
DevAnim.setLang('zh'|'en')
const lab = DevAnim.createLab(container, id, { lang })  // builds canvas(es) + sliders + caption inside container
lab.play(); lab.pause(); lab.restart(); lab.destroy();
lab.onCaption = (text) => {}                         // optional
DevAnim.thumbnail(canvas, id)                        // static preview for the library grid
```
每个 lab 自带参数滑块（掺杂、偏压、温度、栅长……），滑块驱动 `DevPhys` 实时重算并画能带图 / I–V / 剖面载流子动画等。容器宽度由 CSS 决定；lab 自己处理 devicePixelRatio 与 resize。

| 文件 / File | 内容 / Contents |
|---|---|
| `core.js` → `DevLabs` | canvas 绘图助手（`panel`, `plot`, `bandDiagram`, 载流子/光子精灵, 自动换行 `text`）、配色 `COL`、滑块/选择控件、`DevLabs.define(id, spec)` 注册表。超出坐标轴的点/线/标签被夹到边缘并加箭头。 |
| `physx.js` → `DevX` | labs 到 `DevPhys` 的薄适配层：DevPhys 签名变化只需改这里。 |
| `labs-basics.js` | 能带、有效质量、载流子统计、漂移/扩散、霍尔效应等 |
| `labs-pn.js` | pn 结平衡/偏置、结电容、击穿、齐纳、开关、肖特基 |
| `labs-bjt.js` | BJT 工作原理、Early 效应、HBT 等 |
| `labs-mos.js` | MOS 电容、MOSFET I–V、亚阈值、JFET/MESFET |
| `labs-scaling.js` | 短沟道效应（速度饱和、V_T roll-off、DIBL、穿通、GIDL、栅漏电、EOT）、缩放规律、应变、SOI、FinFET/GAA/CFET、TFET、NCFET、2D FET |
| `labs-power.js` | PIN、功率 MOSFET/超结、LDMOS、IGBT、晶闸管、宽禁带、SiC MOSFET、GaN HEMT |
| `labs-opto.js` | 光吸收、光电二极管、APD、太阳能电池、LED、激光二极管、图像传感器 |
| `labs-memory.js` | SRAM、DRAM、Flash、3D NAND、FeFET、RRAM/PCM、MRAM |
| `labs-reliab.js` | 热载流子、BTI、TDDB、闩锁、ESD、自热、噪声 |
| `api.js` → `DevAnim` | 对外 API（上面的代码块） |

Lab spec: `DevLabs.define(id, { params, choices, resetOn, init(S,P,M), model(P), step(S,dt,P,M), draw(g,S,P,M), caption(P,M,S) })` — `model` 是纯函数（可被 `tests/anim.smoke.js` 校验），`caption` 每帧重算，读数必须与画面一致。

## 5. DevText (Antigravity) — `data/text.zh.js`, `data/text.en.js`

```js
window.DevText = window.DevText || {};
window.DevText.zh = {
  topic: {
    pn_equilibrium: {
      summary: '一句话概括',
      analogy: '通俗类比（2–4 句，生活化，但要指出类比在哪里失效）',
      principle: ['段落1', '段落2', '...'],        // 2–5 段，严谨物理机理；行内公式用 $...$（LaTeX）
      equations: [{
        name: '内建电势',
        tex: 'V_{bi} = \\frac{kT}{q}\\ln\\frac{N_A N_D}{n_i^2}',   // KaTeX 可渲染的 LaTeX
        meaning: '这个式子说明了什么、何时成立（近似条件）',
        vars: [['V_{bi}', '内建电势', 'V'], ['N_A', '受主浓度', 'cm^{-3}'], ...]
      }, ...],                                   // 2–6 条
      derivation: ['推导步骤1（可含 $...$）', ...], // 可选，3–8 步，从基本方程到结论
      example: '一个带具体数字的计算例子（Si, 300 K ...），给出结果与单位',
      numbers: '典型数值/量级',
      history: '历史：谁、何时、意义',
      applications: '应用',
      misconceptions: ['常见误区1', ...],          // 2–4 条
      quiz: [{ q: '问题', options: ['A','B','C','D'], answer: 0, explain: '解析' }] // 2–3 题
    }, ...
  },
  cat: { basics: '分类简介', ... }
};
```

## 6. UI (Codex)

- 左：按类别 / 年代 / 学习路径（按 `pre` 拓扑排序）浏览，中英搜索，级别标签（入门 / 核心 / 进阶），类型标签（概念 / 器件 / 效应）。
- 右：主题页 = 标题 + 类型/年代/级别 → **交互实验区**（`DevAnim.createLab`；无动画时占位）→ 一句话 → 通俗类比卡片 → 原理 → **公式卡片**（渲染 + 变量表 + 含义）→ 推导（可折叠）→ 算例 → 典型数值 → 历史 / 应用 → 常见误区 → 测验（点击作答显示解析）→ 先读 / 相关主题链接。
- 公式渲染 `js/math.js`：`DevMath.render(tex, el, {display})` 与 `DevMath.renderInline(text, el)`（处理 `$...$`）。有 `window.katex` 时用 KaTeX，否则回退到内置的小型 LaTeX→HTML 转换（上下标、\frac、希腊字母、常用符号），保证无 KaTeX 也可读。
- 中英切换（`?lang=en`、localStorage），深色主题，与 FabPath 风格一致；页脚致谢三方。
