/*
 * 芯理 DeviceLab — topic catalog (the shared contract between physics, text, animation and UI).
 * Owner: Claude. Do not rename ids: text (data/text.*.js), animations (js/anim/*),
 * physics (js/phys.js) and UI (js/app.js) are all keyed by them.
 *
 * Fields
 *   id     unique id (snake_case)
 *   cat    category id (see CATEGORIES)
 *   kind   'concept' (basic physics) | 'device' | 'effect' (a non-ideal / parasitic phenomenon)
 *   year   year of first explanation / demonstration (approximate, for the timeline)
 *   name   { zh, en }
 *   pre    prerequisite topic ids (learning path; UI shows them as "先读 / Read first")
 *   rel    related topic ids
 *   level  1 = intro, 2 = undergraduate core, 3 = advanced
 */
(function (root) {
  const CATEGORIES = [
    { id: 'basics',   color: '#6fa8dc', name: { zh: '半导体物理基础', en: 'Semiconductor Fundamentals' } },
    { id: 'pn',       color: '#e06666', name: { zh: 'PN 结与二极管', en: 'PN Junctions & Diodes' } },
    { id: 'ms',       color: '#bcbcbc', name: { zh: '金属–半导体与异质结', en: 'Metal–Semiconductor & Heterojunctions' } },
    { id: 'bjt',      color: '#f6b26b', name: { zh: '双极型晶体管', en: 'Bipolar Transistors' } },
    { id: 'mos',      color: '#93c47d', name: { zh: 'MOS 结构与 MOSFET', en: 'MOS & MOSFET' } },
    { id: 'scaling',  color: '#8e7cc3', name: { zh: '短沟道效应与先进晶体管', en: 'Short-Channel Effects & Advanced FETs' } },
    { id: 'power',    color: '#e69138', name: { zh: '功率与宽禁带器件', en: 'Power & Wide-Bandgap Devices' } },
    { id: 'opto',     color: '#ffd966', name: { zh: '光电器件', en: 'Optoelectronic Devices' } },
    { id: 'memory',   color: '#c27ba0', name: { zh: '存储器件', en: 'Memory Devices' } },
    { id: 'reliab',   color: '#76a5af', name: { zh: '可靠性与寄生效应', en: 'Reliability & Parasitics' } },
  ];

  const T = (id, cat, kind, year, zh, en, level, pre, rel) => ({ id, cat, kind, year, level, name: { zh, en }, pre: pre || [], rel: rel || [] });

  const TOPICS = [
    /* ── basics ── */
    T('crystal_bands',     'basics', 'concept', 1931, '晶体与能带', 'Crystals & Energy Bands', 1, [], ['effective_mass', 'carrier_stats']),
    T('effective_mass',    'basics', 'concept', 1931, '有效质量与空穴', 'Effective Mass & Holes', 2, ['crystal_bands'], ['drift_mobility']),
    T('carrier_stats',     'basics', 'concept', 1931, '费米–狄拉克统计与载流子浓度', 'Fermi–Dirac Statistics & Carrier Density', 1, ['crystal_bands'], ['doping']),
    T('doping',            'basics', 'concept', 1948, '掺杂：施主与受主', 'Doping: Donors & Acceptors', 1, ['carrier_stats'], ['freeze_out']),
    T('freeze_out',        'basics', 'effect',  1950, '载流子冻析与本征区（温度依赖）', 'Freeze-out & Intrinsic Regime (Temperature)', 2, ['doping'], ['carrier_stats']),
    T('drift_mobility',    'basics', 'concept', 1950, '漂移与迁移率', 'Drift & Mobility', 1, ['doping'], ['velocity_sat', 'hall_effect']),
    T('diffusion_einstein','basics', 'concept', 1905, '扩散与爱因斯坦关系', 'Diffusion & the Einstein Relation', 1, ['drift_mobility'], ['continuity']),
    T('generation_recomb', 'basics', 'concept', 1952, '产生与复合（SRH / 辐射 / 俄歇）', 'Generation & Recombination (SRH / Radiative / Auger)', 2, ['carrier_stats'], ['continuity', 'direct_indirect']),
    T('continuity',        'basics', 'concept', 1949, '连续性方程与少子扩散长度', 'Continuity Equation & Diffusion Length', 2, ['diffusion_einstein', 'generation_recomb'], ['pn_iv']),
    T('quasi_fermi',       'basics', 'concept', 1950, '准费米能级', 'Quasi-Fermi Levels', 2, ['carrier_stats', 'continuity'], ['pn_iv']),
    T('hall_effect',       'basics', 'effect',  1879, '霍尔效应', 'Hall Effect', 1, ['drift_mobility'], []),
    T('direct_indirect',   'basics', 'concept', 1955, '直接带隙与间接带隙', 'Direct vs Indirect Bandgap', 2, ['crystal_bands'], ['led', 'photodiode']),
    T('quantum_tunneling', 'basics', 'effect',  1928, '量子隧穿', 'Quantum Tunneling', 2, ['crystal_bands'], ['tunnel_diode', 'gate_leakage', 'flash']),

    /* ── pn ── */
    T('pn_equilibrium',    'pn', 'concept', 1949, 'PN 结平衡：内建电势与耗尽区', 'PN Junction at Equilibrium: Built-in Potential & Depletion', 1, ['doping', 'diffusion_einstein'], ['pn_iv']),
    T('pn_iv',             'pn', 'device',  1949, 'PN 结二极管 I–V（肖克利方程）', 'PN Diode I–V (Shockley Equation)', 1, ['pn_equilibrium', 'continuity'], ['pn_nonideal']),
    T('pn_nonideal',       'pn', 'effect',  1957, '二极管非理想：复合电流、大注入与串联电阻', 'Diode Non-idealities: Recombination, High Injection & Series Resistance', 2, ['pn_iv'], []),
    T('junction_cap',      'pn', 'effect',  1952, '势垒电容与扩散电容（C–V）', 'Junction & Diffusion Capacitance (C–V)', 2, ['pn_equilibrium'], ['varactor', 'diode_switching']),
    T('avalanche',         'pn', 'effect',  1953, '雪崩击穿（碰撞电离）', 'Avalanche Breakdown (Impact Ionization)', 2, ['pn_iv'], ['zener', 'apd']),
    T('zener',             'pn', 'effect',  1934, '齐纳击穿与稳压二极管', 'Zener Breakdown & Voltage-Reference Diodes', 2, ['pn_iv', 'quantum_tunneling'], ['avalanche']),
    T('diode_switching',   'pn', 'effect',  1955, '二极管开关瞬态与反向恢复', 'Diode Switching Transient & Reverse Recovery', 2, ['pn_iv', 'junction_cap'], ['pin_diode']),
    T('tunnel_diode',      'pn', 'device',  1957, '隧道二极管（江崎二极管）', 'Tunnel (Esaki) Diode', 3, ['zener', 'quantum_tunneling'], []),
    T('varactor',          'pn', 'device',  1959, '变容二极管', 'Varactor Diode', 2, ['junction_cap'], []),

    /* ── metal–semiconductor & heterojunctions ── */
    T('schottky',          'ms', 'device',  1938, '肖特基势垒二极管', 'Schottky Barrier Diode', 2, ['pn_equilibrium'], ['ohmic_contact', 'fermi_pinning']),
    T('fermi_pinning',     'ms', 'effect',  1947, '费米能级钉扎与镜像力降低', 'Fermi-Level Pinning & Image-Force Lowering', 3, ['schottky'], []),
    T('ohmic_contact',     'ms', 'device',  1960, '欧姆接触（隧穿接触）', 'Ohmic Contacts (Tunneling Contacts)', 2, ['schottky', 'quantum_tunneling'], []),
    T('heterojunction',    'ms', 'concept', 1957, '异质结能带对准', 'Heterojunction Band Alignment', 2, ['pn_equilibrium'], ['hemt', 'hbt', 'laser_diode']),

    /* ── BJT ── */
    T('bjt_basic',         'bjt', 'device', 1948, '双极晶体管工作原理', 'Bipolar Transistor Operation', 1, ['pn_iv'], ['bjt_modes', 'ebers_moll']),
    T('bjt_modes',         'bjt', 'concept',1954, 'BJT 四种工作区与输出特性', 'BJT Operating Regions & Output Characteristics', 2, ['bjt_basic'], []),
    T('ebers_moll',        'bjt', 'concept',1954, 'Ebers–Moll 模型与 Gummel 图', 'Ebers–Moll Model & Gummel Plot', 3, ['bjt_modes'], []),
    T('early_effect',      'bjt', 'effect', 1952, '厄利效应（基区宽度调制）', 'Early Effect (Base-Width Modulation)', 2, ['bjt_modes'], ['clm']),
    T('kirk_effect',       'bjt', 'effect', 1962, '柯克效应与大注入（β 下降）', 'Kirk Effect & High Injection (β Fall-off)', 3, ['bjt_modes'], []),
    T('bjt_frequency',     'bjt', 'concept',1955, 'BJT 频率响应：fT 与 fmax', 'BJT Frequency Response: fT & fmax', 3, ['bjt_basic', 'junction_cap'], ['hbt']),
    T('hbt',               'bjt', 'device', 1957, '异质结双极晶体管（SiGe / InP HBT）', 'Heterojunction Bipolar Transistor (SiGe / InP)', 3, ['bjt_basic', 'heterojunction'], []),

    /* ── MOS ── */
    T('mos_cap',           'mos', 'device', 1959, 'MOS 电容：积累、耗尽与反型', 'MOS Capacitor: Accumulation, Depletion & Inversion', 1, ['pn_equilibrium'], ['mos_cv', 'threshold']),
    T('mos_cv',            'mos', 'effect', 1962, 'MOS C–V 特性与界面电荷', 'MOS C–V Characteristics & Interface Charge', 2, ['mos_cap'], ['threshold']),
    T('threshold',         'mos', 'concept',1962, '阈值电压与平带电压', 'Threshold & Flat-Band Voltage', 2, ['mos_cap'], ['body_effect']),
    T('mosfet_iv',         'mos', 'device', 1960, 'MOSFET 工作原理与 I–V（平方律）', 'MOSFET Operation & I–V (Square Law)', 1, ['threshold'], ['subthreshold', 'clm']),
    T('subthreshold',      'mos', 'effect', 1972, '亚阈值导通与亚阈值摆幅', 'Subthreshold Conduction & Swing', 2, ['mosfet_iv'], ['tfet', 'ncfet']),
    T('body_effect',       'mos', 'effect', 1965, '体效应（衬偏效应）', 'Body Effect (Back-Gate Bias)', 2, ['threshold'], []),
    T('clm',               'mos', 'effect', 1968, '沟道长度调制', 'Channel-Length Modulation', 2, ['mosfet_iv'], ['early_effect', 'dibl']),
    T('mobility_degradation','mos','effect',1970, '迁移率退化与表面散射', 'Mobility Degradation & Surface Scattering', 3, ['mosfet_iv', 'drift_mobility'], ['strain']),
    T('cmos_inverter',     'mos', 'device', 1963, 'CMOS 反相器', 'CMOS Inverter', 1, ['mosfet_iv'], ['latchup']),
    T('jfet_mesfet',       'mos', 'device', 1952, 'JFET 与 MESFET', 'JFET & MESFET', 2, ['pn_equilibrium', 'schottky'], ['hemt']),
    T('tft',               'mos', 'device', 1962, '薄膜晶体管（TFT）', 'Thin-Film Transistor (TFT)', 2, ['mosfet_iv'], []),

    /* ── short channel & advanced ── */
    T('velocity_sat',      'scaling', 'effect', 1970, '速度饱和', 'Velocity Saturation', 2, ['drift_mobility', 'mosfet_iv'], []),
    T('vt_rolloff',        'scaling', 'effect', 1974, '阈值电压滚降（电荷共享）', 'Threshold Roll-off (Charge Sharing)', 3, ['threshold'], ['dibl']),
    T('dibl',              'scaling', 'effect', 1979, '漏致势垒降低（DIBL）', 'Drain-Induced Barrier Lowering (DIBL)', 2, ['mosfet_iv', 'subthreshold'], ['punch_through']),
    T('punch_through',     'scaling', 'effect', 1975, '源漏穿通', 'Source–Drain Punch-Through', 3, ['dibl'], []),
    T('gate_leakage',      'scaling', 'effect', 1995, '栅氧隧穿漏电与高 k 介质', 'Gate-Oxide Tunneling Leakage & High-k', 2, ['quantum_tunneling', 'mos_cap'], ['eot']),
    T('eot',               'scaling', 'concept',2000, '等效氧化层厚度与量子化反型层', 'EOT & Inversion-Layer Quantization', 3, ['gate_leakage'], []),
    T('gidl',              'scaling', 'effect', 1987, '栅致漏极漏电（GIDL）', 'Gate-Induced Drain Leakage (GIDL)', 3, ['zener', 'mosfet_iv'], []),
    T('scaling_rules',     'scaling', 'concept',1974, 'Dennard 缩放与功耗墙', 'Dennard Scaling & the Power Wall', 2, ['mosfet_iv', 'subthreshold'], ['finfet']),
    T('strain',            'scaling', 'effect', 2003, '应变硅迁移率增强', 'Strained-Silicon Mobility Enhancement', 3, ['effective_mass', 'mobility_degradation'], []),
    T('soi',               'scaling', 'device', 1998, 'SOI 与全耗尽 FD-SOI', 'SOI & Fully Depleted FD-SOI', 3, ['mosfet_iv', 'dibl'], ['finfet']),
    T('finfet',            'scaling', 'device', 2011, 'FinFET 鳍式晶体管', 'FinFET', 2, ['dibl', 'subthreshold'], ['gaa']),
    T('gaa',               'scaling', 'device', 2022, 'GAA 纳米片环栅晶体管', 'Gate-All-Around Nanosheet FET', 2, ['finfet'], ['cfet']),
    T('cfet',              'scaling', 'device', 2030, '互补 FET（CFET，研究中）', 'Complementary FET (CFET, research)', 3, ['gaa', 'cmos_inverter'], []),
    T('tfet',              'scaling', 'device', 2004, '隧穿场效应晶体管（TFET，研究中）', 'Tunnel FET (TFET, research)', 3, ['subthreshold', 'tunnel_diode'], ['ncfet']),
    T('ncfet',             'scaling', 'device', 2008, '负电容 FET（NCFET，研究中）', 'Negative-Capacitance FET (NCFET, research)', 3, ['subthreshold'], ['fefet']),
    T('fet_2d',            'scaling', 'device', 2011, '二维材料晶体管（MoS₂ 等，研究中）', '2D-Material Transistors (MoS₂ etc., research)', 3, ['finfet'], []),

    /* ── power & wide bandgap ── */
    T('pin_diode',         'power', 'device', 1952, 'PIN 功率二极管', 'PIN Power Diode', 2, ['pn_iv', 'avalanche'], ['diode_switching']),
    T('power_mosfet',      'power', 'device', 1976, '功率 MOSFET（VDMOS / 沟槽栅 / 超结）', 'Power MOSFET (VDMOS / Trench / Superjunction)', 2, ['mosfet_iv', 'avalanche'], ['igbt']),
    T('ldmos',             'power', 'device', 1979, 'LDMOS 横向扩散 MOS 与 RESURF', 'LDMOS & RESURF', 3, ['power_mosfet'], []),
    T('igbt',              'power', 'device', 1982, '绝缘栅双极晶体管（IGBT）', 'Insulated-Gate Bipolar Transistor (IGBT)', 2, ['power_mosfet', 'bjt_basic'], ['thyristor']),
    T('thyristor',         'power', 'device', 1956, '晶闸管（SCR）', 'Thyristor (SCR)', 2, ['bjt_basic'], ['latchup']),
    T('wide_bandgap',      'power', 'concept',1990, '宽禁带材料：SiC 与 GaN 的优势', 'Wide-Bandgap Materials: Why SiC & GaN', 2, ['avalanche'], ['hemt', 'sic_mosfet']),
    T('sic_mosfet',        'power', 'device', 2011, 'SiC 功率 MOSFET', 'SiC Power MOSFET', 3, ['power_mosfet', 'wide_bandgap'], []),
    T('hemt',              'power', 'device', 1980, 'GaN HEMT 与二维电子气', 'GaN HEMT & the 2DEG', 2, ['heterojunction', 'jfet_mesfet'], []),

    /* ── opto ── */
    T('optical_absorption','opto', 'concept',1950, '光吸收与光生载流子', 'Optical Absorption & Photogeneration', 1, ['direct_indirect'], ['photodiode', 'solar_cell']),
    T('photodiode',        'opto', 'device', 1955, '光电二极管（PIN）', 'Photodiode (PIN)', 1, ['optical_absorption', 'pn_iv'], ['apd', 'image_sensor']),
    T('apd',               'opto', 'device', 1965, '雪崩光电二极管与单光子探测器（APD / SPAD）', 'Avalanche Photodiode & SPAD', 3, ['photodiode', 'avalanche'], []),
    T('solar_cell',        'opto', 'device', 1954, '太阳能电池', 'Solar Cell', 1, ['photodiode'], []),
    T('led',               'opto', 'device', 1962, '发光二极管（LED）', 'Light-Emitting Diode (LED)', 1, ['pn_iv', 'direct_indirect'], ['laser_diode']),
    T('laser_diode',       'opto', 'device', 1962, '半导体激光器', 'Semiconductor Laser Diode', 2, ['led', 'heterojunction'], []),
    T('image_sensor',      'opto', 'device', 1969, '图像传感器（CCD 与 CMOS）', 'Image Sensors (CCD & CMOS)', 2, ['photodiode', 'mos_cap'], []),

    /* ── memory ── */
    T('sram',              'memory', 'device', 1964, 'SRAM 静态存储单元', 'SRAM Cell', 2, ['cmos_inverter'], []),
    T('dram',              'memory', 'device', 1968, 'DRAM 1T1C 存储单元', 'DRAM 1T1C Cell', 2, ['mosfet_iv', 'junction_cap'], []),
    T('flash',             'memory', 'device', 1984, '闪存：浮栅与电荷俘获', 'Flash: Floating Gate & Charge Trap', 2, ['threshold', 'quantum_tunneling'], ['nand_3d']),
    T('nand_3d',           'memory', 'device', 2013, '3D NAND', '3D NAND', 3, ['flash'], []),
    T('fefet',             'memory', 'device', 2011, '铁电存储（FeRAM / FeFET）', 'Ferroelectric Memory (FeRAM / FeFET)', 3, ['threshold'], ['ncfet']),
    T('rram_pcm',          'memory', 'device', 2000, '阻变与相变存储（RRAM / PCM）', 'Resistive & Phase-Change Memory (RRAM / PCM)', 3, [], ['mram']),
    T('mram',              'memory', 'device', 1995, '磁隧道结与 MRAM', 'Magnetic Tunnel Junction & MRAM', 3, ['quantum_tunneling'], []),

    /* ── reliability & parasitics ── */
    T('hot_carrier',       'reliab', 'effect', 1977, '热载流子注入（HCI）', 'Hot-Carrier Injection (HCI)', 3, ['velocity_sat', 'avalanche'], []),
    T('bti',               'reliab', 'effect', 1966, '偏压温度不稳定性（NBTI / PBTI）', 'Bias-Temperature Instability (NBTI / PBTI)', 3, ['threshold'], []),
    T('tddb',              'reliab', 'effect', 1970, '栅介质经时击穿（TDDB）', 'Time-Dependent Dielectric Breakdown (TDDB)', 3, ['gate_leakage'], []),
    T('latchup',           'reliab', 'effect', 1976, 'CMOS 闩锁效应', 'CMOS Latch-up', 2, ['cmos_inverter', 'thyristor'], []),
    T('esd',               'reliab', 'effect', 1980, '静电放电（ESD）保护', 'Electrostatic Discharge (ESD) Protection', 3, ['avalanche', 'thyristor'], []),
    T('self_heating',      'reliab', 'effect', 1990, '自热效应', 'Self-Heating', 3, ['finfet', 'soi'], []),
    T('noise',             'reliab', 'effect', 1925, '器件噪声：热噪声、散粒噪声与 1/f', 'Device Noise: Thermal, Shot & 1/f', 3, ['mosfet_iv'], []),
  ];

  const byId = {};
  TOPICS.forEach((t) => { byId[t.id] = t; });
  const api = { CATEGORIES, TOPICS, byId };
  root.DevCatalog = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
