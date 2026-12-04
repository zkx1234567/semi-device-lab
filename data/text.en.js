/* 芯理 DeviceLab — topic text (English). Author: Antigravity (Google Gemini); assembled by docs/briefs/agy-assemble.js. */
window.DevText = window.DevText || {};
window.DevText.en = {
 "topic": {
  "crystal_bands": {
   "summary": "When a macroscopic number of atoms arrange into a periodic crystal lattice, their discrete atomic orbitals overlap and split into continuous allowed energy bands separated by forbidden bandgaps, fundamentally distinguishing metals, semiconductors, and insulators.",
   "analogy": "Coupling two identical pendulums splits their single resonant frequency into two closely spaced modes; bringing $N \\sim 10^{23}$ silicon atoms together splits each atomic level into $N$ densely packed levels forming continuous 'floors' (energy bands) separated by unreachable 'voids' (bandgaps). This classical picture breaks down in two crucial ways: classical oscillators do not obey the Pauli exclusion principle that forces electrons to fill the valence band from the bottom up, and real crystal electrons are quantum Bloch waves carrying crystal momentum $k$, which creates the distinction between direct and indirect bandgaps.",
   "principle": [
    "In an isolated silicon atom, the four valence electrons occupy discrete $3s$ and $3p$ orbitals. When you drag the interatomic spacing slider in the interactive animation down to silicon's equilibrium lattice constant ($a = 5.43\\text{ Å}$), neighboring orbitals overlap to form $sp^3$ covalent bonds, splitting the degenerate levels into a bonding valence band and an antibonding conduction band separated by an energy gap $E_g = E_c - E_v$. At $T = 0\\text{ K}$, the Pauli exclusion principle leaves the valence band completely full and the conduction band completely empty.",
    "From a wave-mechanics perspective, the periodic lattice creates a potential $V(x+a) = V(x)$. By Bloch's theorem, every electron eigenstate takes the form of a plane wave modulated by a lattice-periodic function, $\\psi_{n,k}(x) = u_{n,k}(x)e^{ikx}$. At the Brillouin zone boundaries ($k = \\pm\\pi/a$), Bragg reflection mixes counter-propagating waves into two standing waves—one concentrating electron density on the positive ion cores (lower potential energy) and the other between them (higher energy)—opening the bandgap. Note the underlying approximations: an ideal infinite periodic crystal (no defects or surfaces), the independent one-electron approximation, and the Born–Oppenheimer adiabatic separation of heavy ions from electrons.",
    "Plotting allowed energies versus wavevector yields the $E(k)$ band structure. In a direct-bandgap semiconductor such as GaAs ($E_g = 1.42\\text{ eV}$), the conduction-band minimum (CBM) and valence-band maximum (VBM) sit at the same $k$ (the $\\Gamma$ point, $k=0$), allowing efficient direct emission or absorption of photons. In silicon ($E_g = 1.12\\text{ eV}$), the VBM lies at $\\Gamma$ whereas the CBM resides in six equivalent $\\Delta$ valleys about $85\\%$ of the way along $\\langle 100\\rangle$; because a photon carries negligible momentum, band-to-band radiative recombination in Si requires a lattice vibration (phonon) to conserve crystal momentum, making Si a very poor light emitter.",
    "As you raise the temperature slider $T$ in the animation, you will see the bandgap narrow slightly. Thermal lattice expansion and stronger electron–phonon interactions shift the band edges closer together, an effect captured accurately over normal device operating ranges by the empirical Varshni relation."
   ],
   "equations": [
    {
     "name": "Bloch's Theorem (1D)",
     "tex": "\\psi_{n,k}(x) = u_{n,k}(x)e^{ikx}, \\quad u_{n,k}(x+a) = u_{n,k}(x)",
     "meaning": "Electron eigenstates in a periodic crystal are lattice-modulated plane waves; assumes an ideal infinite crystal and the one-electron approximation.",
     "vars": [
      [
       "\\psi_{n,k}",
       "Electron wavefunction in band $n$ at wavevector $k$",
       "\\text{m}^{-1/2}"
      ],
      [
       "u_{n,k}",
       "Cell-periodic Bloch amplitude with period $a$",
       "\\text{m}^{-1/2}"
      ],
      [
       "k",
       "Wavevector in the first Brillouin zone (crystal momentum $\\hbar k$)",
       "\\text{m}^{-1}"
      ],
      [
       "a",
       "Lattice constant",
       "\\text{m}"
      ]
     ]
    },
    {
     "name": "Bandgap Definition",
     "tex": "E_g = E_c - E_v",
     "meaning": "Minimum energy separating conduction-band states from valence-band states; sets the threshold for thermal carrier generation and intrinsic optical absorption.",
     "vars": [
      [
       "E_g",
       "Energy bandgap (1.12 eV for Si at 300 K)",
       "\\text{eV}"
      ],
      [
       "E_c",
       "Conduction-band minimum energy",
       "\\text{eV}"
      ],
      [
       "E_v",
       "Valence-band maximum energy",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Optical Absorption Cutoff Wavelength",
     "tex": "\\lambda_c = \\frac{hc}{E_g} \\approx \\frac{1.24\\ \\mu\\text{m}\\cdot\\text{eV}}{E_g}",
     "meaning": "Photons with wavelength $\\lambda > \\lambda_c$ carry less energy than $E_g$ and cannot drive band-to-band absorption; neglects excitonic binding and phonon assistance.",
     "vars": [
      [
       "\\lambda_c",
       "Cutoff wavelength for intrinsic absorption",
       "\\mu\\text{m}"
      ],
      [
       "h",
       "Planck's constant ($6.626\\times 10^{-34}$)",
       "\\text{J}\\cdot\\text{s}"
      ],
      [
       "c",
       "Speed of light in vacuum ($2.998\\times 10^8$)",
       "\\text{m/s}"
      ]
     ]
    },
    {
     "name": "Varshni Empirical Relation",
     "tex": "E_g(T) = E_g(0) - \\frac{\\alpha T^2}{T + \\beta}",
     "meaning": "Empirical formula describing bandgap shrinkage with temperature; valid across typical semiconductor operating temperatures (0–600 K).",
     "vars": [
      [
       "E_g(0)",
       "Extrapolated bandgap at 0 K (1.166 eV for Si)",
       "\\text{eV}"
      ],
      [
       "\\alpha",
       "Temperature coefficient ($4.73\\times 10^{-4}$ for Si)",
       "\\text{eV/K}"
      ],
      [
       "\\beta",
       "Debye-related constant (636 for Si)",
       "\\text{K}"
      ],
      [
       "T",
       "Absolute temperature",
       "\\text{K}"
      ]
     ]
    }
   ],
   "derivation": [
    "Start with the 1D single-electron time-independent Schrödinger equation in a periodic potential $V(x+a)=V(x)$: $-\\frac{\\hbar^2}{2m_0}\\frac{d^2\\psi}{dx^2} + V(x)\\psi = E\\psi$.",
    "Invoke lattice translational symmetry to write solutions in Bloch form $\\psi_k(x) = u_k(x)e^{ikx}$ and expand the potential in reciprocal lattice vectors $G = 2\\pi m/a$ as $V(x) = \\sum_G V_G e^{iGx}$.",
    "In the nearly-free-electron approximation, energies follow the free parabola $E(k) \\approx \\hbar^2 k^2/(2m_0)$ far from zone edges, but at $k = \\pi/a$ the states $k$ and $k - G = -\\pi/a$ become degenerate and couple via Bragg reflection.",
    "Solving the resulting $2\\times 2$ degenerate perturbation secular equation yields two standing waves: $\\psi_+ \\propto \\cos(\\pi x/a)$ (charge piled on ion cores) and $\\psi_- \\propto \\sin(\\pi x/a)$ (charge piled between ions).",
    "Their potential-energy difference splits the energy at $k = \\pm\\pi/a$ by $E_g = 2|V_1|$, opening the forbidden bandgap between consecutive allowed bands."
   ],
   "example": "Using Varshni's relation for silicon ($E_g(0)=1.166\\text{ eV}$, $\\alpha=4.73\\times 10^{-4}\\text{ eV/K}$, $\\beta=636\\text{ K}$), compute $E_g$ at $T=300\\text{ K}$ and $T=400\\text{ K}$, plus the 300 K optical cutoff wavelength. At $300\\text{ K}$: $E_g(300) = 1.166 - \\frac{4.73\\times 10^{-4}\\times 300^2}{300+636} = 1.166 - \\frac{42.57}{936} = 1.1205 \\approx 1.12\\text{ eV}$. At $400\\text{ K}$: $E_g(400) = 1.166 - \\frac{4.73\\times 10^{-4}\\times 400^2}{400+636} = 1.166 - \\frac{75.68}{1036} = 1.093 \\approx 1.09\\text{ eV}$. At $300\\text{ K}$, $\\lambda_c = 1.24 / 1.12 \\approx 1.11\\ \\mu\\text{m}$ (near-infrared), explaining why silicon absorbs all visible light ($0.4\\text{–}0.7\\ \\mu\\text{m}$) and looks opaque gray, yet transmits $1.55\\ \\mu\\text{m}$ telecom fiber light.",
   "numbers": "Bandgaps at 300 K: Ge 0.66 eV (indirect), Si 1.12 eV (indirect; $a=5.43\\text{ Å}$, $\\varepsilon_r=11.7$, atomic density $5.0\\times 10^{22}\\text{ cm}^{-3}$), GaAs 1.42 eV (direct), 4H-SiC 3.26 eV (indirect), GaN 3.4 eV (direct), $\\text{SiO}_2 \\approx 9\\text{ eV}$ (insulator).",
   "history": "Felix Bloch formulated the wavefunctions of electrons in periodic crystals in 1928; Rudolf Peierls (1930) and Alan Wilson (1931) then built band-filling theory to explain why solids divide sharply into metals, semiconductors, and insulators, turning semiconductor physics into a predictive quantum discipline.",
   "applications": "Bandgap engineering sets solar-cell efficiency limits, selects emission colors in direct-gap GaAs/GaN LEDs and lasers, and enables high-voltage, high-temperature operation in SiC and GaN power electronics.",
   "misconceptions": [
    "Misconception: 'The bandgap is a physical empty space between atoms.' Correction: The bandgap is an interval of forbidden energies with no extended quantum states; conduction and valence electrons inhabit the exact same crystal volume.",
    "Misconception: 'Conduction-band electrons move freely just like electrons in vacuum.' Correction: They are Bloch waves continually interacting with the periodic lattice potential, which modifies their inertia (effective mass) and valley structure.",
    "Misconception: 'With the right doping, silicon can make an LED as efficient as GaN or GaAs.' Correction: Silicon's indirect bandgap requires a phonon to conserve crystal momentum during radiative recombination, keeping its luminescence orders of magnitude weaker than direct-gap III-V semiconductors."
   ],
   "quiz": [
    {
     "q": "Why is silicon opaque to visible light yet nearly transparent to $1.55\\ \\mu\\text{m}$ optical-fiber signals?",
     "options": [
      "Silicon's refractive index drops to 1 at $1.55\\ \\mu\\text{m}$",
      "A $1.55\\ \\mu\\text{m}$ photon carries $\\approx 0.80\\text{ eV}$, which is smaller than Si's $1.12\\text{ eV}$ bandgap and cannot trigger band-to-band absorption",
      "Indirect bandgaps only absorb visible photons via phonons",
      "Silicon behaves as a reflecting metal in the infrared"
     ],
     "answer": 1,
     "explain": "Since $E = hc/\\lambda \\approx 1.24/1.55 = 0.80\\text{ eV} < E_g = 1.12\\text{ eV}$, the photon lacks enough energy to promote a valence electron across the bandgap."
    },
    {
     "q": "How does silicon's bandgap $E_g$ change when temperature increases from $300\\text{ K}$ to $400\\text{ K}$?",
     "options": [
      "It remains strictly constant at $1.12\\text{ eV}$",
      "It widens slightly to about $1.15\\text{ eV}$",
      "It narrows slightly to about $1.09\\text{ eV}$",
      "It collapses below $0.5\\text{ eV}$"
     ],
     "answer": 2,
     "explain": "Thermal lattice expansion and enhanced electron–phonon interaction shrink $E_g$ from $\\approx 1.12\\text{ eV}$ at $300\\text{ K}$ to $\\approx 1.09\\text{ eV}$ at $400\\text{ K}$ per Varshni's relation."
    },
    {
     "q": "Why are direct-bandgap semiconductors (like GaAs) far superior to indirect-bandgap semiconductors (like Si) for LEDs and lasers?",
     "options": [
      "Direct-bandgap materials always have $E_g > 3\\text{ eV}$",
      "The conduction-band minimum and valence-band maximum share the same $k$, letting electrons recombine radiatively without needing a phonon for momentum conservation",
      "Direct-bandgap crystals contain no lattice defects",
      "Indirect-bandgap semiconductors lack holes"
     ],
     "answer": 1,
     "explain": "Because photons carry negligible momentum, vertical transitions at the same $k$ conserve momentum directly, giving radiative recombination rates orders of magnitude faster than phonon-assisted indirect transitions."
    }
   ]
  },
  "effective_mass": {
   "summary": "Effective mass folds the complex internal forces of the periodic lattice into band curvature via $m^* = \\hbar^2/(d^2E/dk^2)$, letting carriers obey a simple Newton's law under external fields and naturally introducing holes to represent the collective motion of a nearly full valence band.",
   "analogy": "Pushing a beach ball underwater feels much heavier than in air because the surrounding fluid drags along and changes its apparent inertia—effective mass similarly packages periodic lattice forces into an electron's apparent inertia. Likewise, a bubble rising in a tilted water-filled tube acts like a single buoyant particle moving upward even though physically billions of water molecules are shifting downward, mirroring how a hole represents a missing valence electron. The analogy breaks down because an electron's true rest mass $m_0$ never changes (effective mass is strictly a dynamical parameter of the parabolic band approximation and fails at high carrier energies), and a bubble misses the quantum origin of negative band curvature and Bragg reflection.",
   "principle": [
    "An electron in a crystal experiences both an external force $F_{\\text{ext}} = -q\\mathcal{E}$ and enormous internal periodic forces from the lattice ions. Under the semiclassical approximation—valid when external fields vary slowly over a lattice constant and stay too weak to trigger Zener tunneling—a Bloch wavepacket moves at group velocity $v_g = \\frac{1}{\\hbar}\\frac{dE}{dk}$, while its crystal momentum responds solely to the external force: $\\frac{d(\\hbar k)}{dt} = F_{\\text{ext}}$.",
    "Differentiating $v_g$ with respect to time hides all internal lattice forces inside a single curvature term, recovering Newton's second law $F_{\\text{ext}} = m^* a$ with $m^* = \\hbar^2 (d^2E/dk^2)^{-1}$. When you sharpen the $E(k)$ parabola using the curvature slider in the interactive animation, $m^*$ shrinks and the wavepacket accelerates faster under the same electric field. Near a band extremum, the parabolic band approximation treats $m^*$ as constant; at high kinetic energies, band non-parabolicity causes $m^*$ to increase.",
    "Near the top of the valence band, $E(k)$ curves downward so $d^2E/dk^2 < 0$, giving electrons a negative effective mass: an electric field pulling an electron left actually accelerates it to the right. Because a completely filled band carries zero net current, tracking $\\sim 10^{22}\\text{ cm}^{-3}$ valence electrons is equivalent to tracking the few empty states—holes—each assigned positive charge $+q$, positive effective mass $m_p^* = -m_e^* > 0$, and energy measured downward from $E_v$. Turning on a rightward electric field in the animation shows the empty state accelerating right while the sea of valence electrons shifts left.",
    "In 3D crystals, effective mass is generally a tensor. Silicon's conduction band has $M_c = 6$ equivalent ellipsoidal valleys along $\\langle 100\\rangle$ with longitudinal mass $m_l^* = 0.98m_0$ and transverse mass $m_t^* = 0.19m_0$. Averaging transport over all valleys yields the conductivity effective mass $m_{cn}^* = 0.26m_0$, whereas counting available states across all six valleys yields the much larger density-of-states effective mass $m_{dn}^* = 1.08m_0$. Silicon's valence-band top consists of degenerate heavy-hole ($m_{hh}^* \\approx 0.49m_0$) and light-hole ($m_{lh}^* \\approx 0.16m_0$) bands, plus a spin–orbit split-off band $44\\text{ meV}$ below."
   ],
   "equations": [
    {
     "name": "Wavepacket Group Velocity",
     "tex": "v_g = \\frac{1}{\\hbar}\\frac{dE}{dk}",
     "meaning": "Mean velocity of a Bloch electron wavepacket in a crystal; valid in the semiclassical limit of slowly varying external fields.",
     "vars": [
      [
       "v_g",
       "Wavepacket group velocity",
       "\\text{m/s}"
      ],
      [
       "\\hbar",
       "Reduced Planck constant ($1.055\\times 10^{-34}$)",
       "\\text{J}\\cdot\\text{s}"
      ],
      [
       "E(k)",
       "Band dispersion relation",
       "\\text{J}"
      ],
      [
       "k",
       "Wavevector",
       "\\text{m}^{-1}"
      ]
     ]
    },
    {
     "name": "Effective Mass (1D)",
     "tex": "m^* = \\hbar^2 \\left(\\frac{d^2 E}{dk^2}\\right)^{-1}",
     "meaning": "Encodes periodic lattice forces as apparent inertia; constant near extrema under the parabolic band approximation, generalizing in 3D to the inverse-mass tensor $(m^{*-1})_{ij} = \\frac{1}{\\hbar^2}\\frac{\\partial^2 E}{\\partial k_i \\partial k_j}$.",
     "vars": [
      [
       "m^*",
       "Carrier effective mass",
       "\\text{kg}"
      ]
     ]
    },
    {
     "name": "Parabolic Conduction Band",
     "tex": "E(k) = E_c + \\frac{\\hbar^2 (k - k_0)^2}{2 m_n^*}",
     "meaning": "Second-order Taylor expansion near the conduction-band minimum $k_0$; underpins standard carrier statistics and drift–diffusion transport.",
     "vars": [
      [
       "E_c",
       "Conduction-band minimum energy",
       "\\text{J}"
      ],
      [
       "k_0",
       "Wavevector of the band minimum",
       "\\text{m}^{-1}"
      ],
      [
       "m_n^*",
       "Electron effective mass",
       "\\text{kg}"
      ]
     ]
    },
    {
     "name": "Conductivity Effective Mass (Si Electrons)",
     "tex": "\\frac{1}{m_{cn}^*} = \\frac{1}{3}\\left(\\frac{1}{m_l^*} + \\frac{2}{m_t^*}\\right)",
     "meaning": "Isotropic harmonic average over Si's six ellipsoidal valleys, used for electron mobility and conductivity.",
     "vars": [
      [
       "m_{cn}^*",
       "Electron conductivity effective mass ($0.26m_0$ in Si)",
       "\\text{kg}"
      ],
      [
       "m_l^*",
       "Longitudinal valley effective mass ($0.98m_0$ in Si)",
       "\\text{kg}"
      ],
      [
       "m_t^*",
       "Transverse valley effective mass ($0.19m_0$ in Si)",
       "\\text{kg}"
      ]
     ]
    },
    {
     "name": "Density-of-States Effective Mass (Si Electrons)",
     "tex": "m_{dn}^* = M_c^{2/3}\\left(m_l^* {m_t^*}^2\\right)^{1/3}",
     "meaning": "Single isotropic mass reproducing the total conduction-band density of states across all equivalent valleys, used to compute $N_c$.",
     "vars": [
      [
       "m_{dn}^*",
       "Electron density-of-states effective mass ($1.08m_0$ in Si)",
       "\\text{kg}"
      ],
      [
       "M_c",
       "Number of equivalent conduction valleys (6 in Si)",
       "1"
      ]
     ]
    }
   ],
   "derivation": [
    "Begin with the Bloch wavepacket group velocity $v_g = \\frac{1}{\\hbar}\\frac{dE}{dk}$.",
    "Work done by an external force over $dt$ gives $dE = F_{\\text{ext}} v_g\\,dt$, while the chain rule gives $dE = \\frac{dE}{dk}dk = \\hbar v_g\\,dk$.",
    "Equating the two expressions and canceling $v_g$ yields the semiclassical equation of motion $\\frac{d(\\hbar k)}{dt} = F_{\\text{ext}}$.",
    "Differentiating $v_g$ with respect to time gives acceleration $a = \\frac{dv_g}{dt} = \\frac{1}{\\hbar}\\frac{d^2E}{dk^2}\\frac{dk}{dt} = \\frac{1}{\\hbar^2}\\frac{d^2E}{dk^2}F_{\\text{ext}}$.",
    "Matching $F_{\\text{ext}} = m^* a$ defines $m^* = \\hbar^2(d^2E/dk^2)^{-1}$. Near the valence-band top, $m_e^* = -|m_e^*| < 0$, so an electron under field $\\mathcal{E}$ accelerates as $a = (-q\\mathcal{E})/(-|m_e^*|) = (+q\\mathcal{E})/|m_e^*|$—identical to a hole of charge $+q$ and positive mass $m_p^* = |m_e^*|$."
   ],
   "example": "Given Si's $M_c = 6$ equivalent ellipsoidal conduction valleys with $m_l^* = 0.98m_0$ and $m_t^* = 0.19m_0$, calculate the electron conductivity effective mass $m_{cn}^*$ and density-of-states effective mass $m_{dn}^*$. First, $\\frac{1}{m_{cn}^*} = \\frac{1}{3}\\left(\\frac{1}{0.98} + \\frac{2}{0.19}\\right)m_0^{-1} = \\frac{1}{3}(1.020 + 10.526)m_0^{-1} = 3.849m_0^{-1}$, yielding $m_{cn}^* \\approx 0.26m_0$. Next, $m_l^*{m_t^*}^2 = 0.98 \\times 0.19^2 m_0^3 = 0.03538m_0^3$, whose cube root is $0.3283m_0$; multiplying by $M_c^{2/3} = 6^{2/3} \\approx 3.302$ gives $m_{dn}^* = 3.302 \\times 0.3283m_0 \\approx 1.08m_0$. Thus transport and statistical masses differ by more than a factor of four in the same crystal.",
   "numbers": "Free electron mass $m_0 = 9.109\\times 10^{-31}\\text{ kg}$; Si: $m_l^*=0.98m_0$, $m_t^*=0.19m_0$, $m_{cn}^*=0.26m_0$, $m_{dn}^*=1.08m_0$, $m_{hh}^*=0.49m_0$, $m_{lh}^*=0.16m_0$; GaAs: $m_n^*=0.067m_0$ (enabling $\\mu_n \\approx 8500\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ vs. $\\approx 1400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ in Si).",
   "history": "Werner Heisenberg introduced the hole concept for nearly full bands in 1931 alongside Peierls and Wilson's effective-mass formalism; Dresselhaus, Kip, and Kittel (1955) then used cyclotron resonance to directly measure the anisotropic effective-mass tensors of silicon and germanium.",
   "applications": "Effective mass explains why Si nMOS transistors switch faster than pMOS, why low-mass GaAs ($0.067m_0$) powers microwave RF amplifiers, and how strained-silicon channel engineering in modern FinFET/GAAFETs warps the valence band to lower hole effective mass and boost pMOS drive current.",
   "misconceptions": [
    "Misconception: 'An electron's physical mass changes inside a semiconductor.' Correction: Its rest mass is always $m_0$; effective mass is a dynamical bookkeeping parameter absorbing periodic lattice forces into $F_{\\text{ext}} = m^* a$.",
    "Misconception: 'A hole is a positron or a mobile positively charged nucleus.' Correction: A hole is a quasiparticle representing a missing electron in a nearly full valence band—a collective response of the remaining valence electrons, not antimatter or a drifting ion.",
    "Misconception: 'Each semiconductor has only one electron effective mass.' Correction: Valley anisotropy and multi-valley degeneracy mean conductivity effective mass ($0.26m_0$ in Si) and density-of-states effective mass ($1.08m_0$) differ sharply and must not be interchanged."
   ],
   "quiz": [
    {
     "q": "Near the conduction-band minimum, semiconductor A has a much more tightly curved $E(k)$ parabola than semiconductor B. How do their electron effective masses compare?",
     "options": [
      "A has a larger effective mass",
      "A has a smaller effective mass and accelerates more readily under an electric field",
      "Both have the same effective mass; only their bandgaps differ",
      "A has a negative effective mass"
     ],
     "answer": 1,
     "explain": "Since $m^* = \\hbar^2/(d^2E/dk^2)$, stronger band curvature means smaller effective mass and greater acceleration for a given external force."
    },
    {
     "q": "Why is silicon's electron density-of-states effective mass ($1.08m_0$) over four times larger than its conductivity effective mass ($0.26m_0$)?",
     "options": [
      "Conductivity ignores the longitudinal mass $m_l^*$",
      "$m_{dn}^*$ includes the six-valley degeneracy factor $6^{2/3} \\approx 3.30$, whereas $m_{cn}^*$ is dominated by the lighter transverse mass $m_t^*$ via harmonic averaging",
      "$m_{dn}^*$ combines electrons and holes together",
      "They are measured at different temperatures"
     ],
     "answer": 1,
     "explain": "Six equivalent valleys multiply the available states (entering as $M_c^{2/3}$), whereas harmonic averaging for conductivity weights the smaller transverse mass $m_t^* = 0.19m_0$ most heavily."
    },
    {
     "q": "Under a uniform electric field pointing in the $+x$ direction, which way do holes in the valence band accelerate?",
     "options": [
      "In the $-x$ direction",
      "In the $+x$ direction",
      "They remain stationary",
      "Perpendicular to the field"
     ],
     "answer": 1,
     "explain": "A hole behaves as a quasiparticle with positive charge $+q$ and positive effective mass $m_p^*$, so it accelerates along the electric field ($+x$)."
    }
   ]
  },
  "carrier_stats": {
   "summary": "Equilibrium electron and hole densities come from integrating the band density of states against the Fermi–Dirac occupancy probability, which simplifies in the non-degenerate Boltzmann limit to exponential laws and the mass-action law $n_0 p_0 = n_i^2$.",
   "analogy": "Picture a two-deck stadium where the density of states $g(E)$ is the number of seats on each tier (zero seats in the gap between decks, growing as $\\sqrt{\\Delta E}$ above the upper-deck edge) and $f(E)$ is the chance a seat is filled around a 'waterline' $E_F$ with a thermal splash thickness of $\\sim k_B T$. Raising temperature splashes more fans from the packed lower deck across the gap into the upper deck. This analogy fails because electrons are indistinguishable fermions obeying the Pauli exclusion principle (at most one electron per state, capping occupancy strictly at 1), so once $E_F$ rises into the upper deck (degeneracy), the simple exponential Boltzmann tail breaks down completely.",
   "principle": [
    "In thermal equilibrium, the conduction-band electron density is found by integrating the density of states $g_c(E)$ times the Fermi–Dirac occupancy probability $f(E)$: $n_0 = \\int_{E_c}^{\\infty} g_c(E)f(E)\\,dE$. Similarly, the valence-band hole density integrates unoccupied states: $p_0 = \\int_{-\\infty}^{E_v} g_v(E)[1-f(E)]\\,dE$. The Fermi level $E_F$ is the chemical potential where $f(E_F) = 1/2$ for all $T > 0$.",
    "Whenever $E_F$ stays inside the bandgap at least $\\sim 3k_B T$ ($\\approx 78\\text{ meV}$ at $300\\text{ K}$) away from both band edges, the non-degenerate Boltzmann approximation drops the '1' in the Fermi–Dirac denominator with $<5\\%$ error. The integrals then evaluate in closed form to $n_0 = N_c \\exp\\left(-\\frac{E_c - E_F}{k_B T}\\right)$ and $p_0 = N_v \\exp\\left(-\\frac{E_F - E_v}{k_B T}\\right)$, where the effective densities of states $N_c, N_v \\propto T^{3/2}$ behave as though all band states were compressed right onto $E_c$ and $E_v$.",
    "As you drag the $E_F$ slider in the interactive animation, notice that every $60\\text{ meV}$ upward shift at $300\\text{ K}$ ($k_B T\\ln 10 \\approx 59.5\\text{ meV}$) boosts $n_0$ by $10\\times$ while cutting $p_0$ by $10\\times$, leaving their product $n_0 p_0 = n_i^2$ strictly unchanged—the mass-action law. In pure (intrinsic) material, $n_0 = p_0 = n_i$, and the Fermi level sits at the intrinsic level $E_i$, offset from exact midgap by only a few to a dozen meV due to the $N_v / N_c$ ratio.",
    "Moving the temperature slider $T$ broadens the Fermi–Dirac transition zone over $\\sim k_B T$ and causes $n_i = \\sqrt{N_c N_v}\\exp(-E_g / 2k_B T)$ to surge exponentially. Always keep the validity limits in mind: these closed forms require thermal equilibrium, parabolic bands, and non-degenerate statistics; under heavy doping where $E_F$ nears or enters a band (degenerate semiconductor), Fermi–Dirac integrals $F_{1/2}(\\eta)$ must be used and bandgap narrowing shifts $n_0 p_0$ away from the standard $n_i^2$."
   ],
   "equations": [
    {
     "name": "Fermi–Dirac Distribution",
     "tex": "f(E) = \\frac{1}{1 + \\exp\\left(\\frac{E - E_F}{k_B T}\\right)}",
     "meaning": "Thermal-equilibrium probability that a quantum state at energy $E$ is occupied by an electron, obeying Pauli exclusion.",
     "vars": [
      [
       "f(E)",
       "Electron occupancy probability at energy $E$",
       "1"
      ],
      [
       "E_F",
       "Fermi level (electrochemical potential)",
       "\\text{eV}"
      ],
      [
       "k_B",
       "Boltzmann constant ($8.617\\times 10^{-5}$)",
       "\\text{eV/K}"
      ],
      [
       "T",
       "Absolute temperature",
       "\\text{K}"
      ]
     ]
    },
    {
     "name": "Equilibrium Electron Density (Boltzmann)",
     "tex": "n_0 = N_c \\exp\\left(-\\frac{E_c - E_F}{k_B T}\\right) = n_i \\exp\\left(\\frac{E_F - E_i}{k_B T}\\right)",
     "meaning": "Conduction-band electron concentration in thermal equilibrium; requires non-degenerate condition $E_c - E_F \\gtrsim 3k_B T$ and parabolic bands.",
     "vars": [
      [
       "n_0",
       "Equilibrium electron concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "N_c",
       "Effective conduction-band density of states",
       "\\text{cm}^{-3}"
      ],
      [
       "n_i",
       "Intrinsic carrier concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "E_i",
       "Intrinsic Fermi level",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Effective Density of States",
     "tex": "N_c = 2\\left(\\frac{2\\pi m_{dn}^* k_B T}{h^2}\\right)^{3/2}",
     "meaning": "Effective conduction-band density of states for a 3D parabolic band, scaling as $T^{3/2}$; $N_v$ has the identical form with $m_{dp}^*$.",
     "vars": [
      [
       "m_{dn}^*",
       "Electron density-of-states effective mass",
       "\\text{kg}"
      ],
      [
       "h",
       "Planck's constant",
       "\\text{J}\\cdot\\text{s}"
      ]
     ]
    },
    {
     "name": "Mass-Action Law & Intrinsic Concentration",
     "tex": "n_0 p_0 = n_i^2 = N_c N_v \\exp\\left(-\\frac{E_g}{k_B T}\\right)",
     "meaning": "In thermal equilibrium and the non-degenerate limit, the $n_0 p_0$ product depends only on material and temperature, independent of $E_F$ or doping.",
     "vars": [
      [
       "p_0",
       "Equilibrium hole concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "N_v",
       "Effective valence-band density of states",
       "\\text{cm}^{-3}"
      ],
      [
       "E_g",
       "Energy bandgap",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Intrinsic Fermi Level",
     "tex": "E_i = \\frac{E_c + E_v}{2} + \\frac{k_B T}{2}\\ln\\left(\\frac{N_v}{N_c}\\right)",
     "meaning": "Fermi-level position in pure intrinsic semiconductor where $n_0 = p_0$, lying very close to midgap.",
     "vars": [
      [
       "E_i",
       "Intrinsic Fermi level",
       "\\text{eV}"
      ]
     ]
    }
   ],
   "derivation": [
    "Start from $n_0 = \\int_{E_c}^{\\infty} g_c(E)f(E)\\,dE$ with the 3D parabolic conduction-band density of states $g_c(E) = \\frac{4\\pi(2m_{dn}^*)^{3/2}}{h^3}\\sqrt{E - E_c}$.",
    "Apply the non-degenerate Boltzmann approximation ($E_c - E_F \\gtrsim 3k_B T$): $f(E) \\approx \\exp\\left(-\\frac{E - E_F}{k_B T}\\right) = \\exp\\left(-\\frac{E_c - E_F}{k_B T}\\right)\\exp\\left(-\\frac{E - E_c}{k_B T}\\right)$.",
    "Substitute $x = (E - E_c)/(k_B T)$ and evaluate the standard gamma integral $\\int_0^{\\infty} x^{1/2}e^{-x}\\,dx = \\frac{\\sqrt{\\pi}}{2}$.",
    "Collect prefactors to obtain $n_0 = N_c\\exp\\left(-\\frac{E_c - E_F}{k_B T}\\right)$ with $N_c = 2(2\\pi m_{dn}^* k_B T / h^2)^{3/2}$, and analogously $p_0 = N_v\\exp\\left(-\\frac{E_F - E_v}{k_B T}\\right)$.",
    "Multiply $n_0$ and $p_0$ so $E_F$ cancels identically, yielding the mass-action law $n_0 p_0 = N_c N_v \\exp\\left(-\\frac{E_g}{k_B T}\\right) = n_i^2$; setting $n_0 = p_0$ yields $E_i$."
   ],
   "example": "In silicon at $300\\text{ K}$ ($k_B T = 0.02585\\text{ eV}$, $N_c = 2.86\\times 10^{19}\\text{ cm}^{-3}$, textbook $n_i \\approx 1.0\\times 10^{10}\\text{ cm}^{-3}$ vs. modern precision $9.65\\times 10^9\\text{ cm}^{-3}$), suppose $E_F$ lies $0.25\\text{ eV}$ below $E_c$. Checking non-degeneracy: $(E_c - E_F)/(k_B T) = 0.25/0.02585 = 9.67 \\gg 3$, so Boltzmann statistics are highly accurate ($f(E_c) = 1/(1+e^{9.67}) = 6.31\\times 10^{-5}$). Thus $n_0 = 2.86\\times 10^{19} \\times e^{-9.67} = 2.86\\times 10^{19} \\times 6.31\\times 10^{-5} \\approx 1.80\\times 10^{15}\\text{ cm}^{-3}$. From the mass-action law, $p_0 = n_i^2 / n_0 = (1.0\\times 10^{10})^2 / (1.80\\times 10^{15}) \\approx 5.54\\times 10^4\\text{ cm}^{-3}$ (or $5.16\\times 10^4\\text{ cm}^{-3}$ using $n_i = 9.65\\times 10^9\\text{ cm}^{-3}$).",
   "numbers": "At 300 K: $k_B T \\approx 25.85\\text{ meV}$; Si: $N_c \\approx 2.86\\times 10^{19}\\text{ cm}^{-3}$, $N_v \\approx 3.10\\times 10^{19}\\text{ cm}^{-3}$ (older texts also list $2.8\\times 10^{19}$ and $1.04\\times 10^{19}$), $n_i \\approx 1.0\\times 10^{10}\\text{ cm}^{-3}$ (modern $9.65\\times 10^9\\text{ cm}^{-3}$); Ge: $n_i \\approx 2.0\\times 10^{13}\\text{ cm}^{-3}$; GaAs: $n_i \\approx 2.1\\times 10^6\\text{ cm}^{-3}$.",
   "history": "Enrico Fermi and Paul Dirac independently derived quantum statistics for spin-1/2 particles in 1926; Arnold Sommerfeld applied them to metals in 1928, and Alan Wilson (1931) united Fermi–Dirac statistics with band theory to predict the exponential temperature dependence of semiconductor carrier densities.",
   "applications": "The mass-action law and exponential sensitivity of carrier densities to $E_F$ underlie PN-junction built-in potentials, diode saturation currents, and MOSFET threshold and subthreshold behavior.",
   "misconceptions": [
    "Misconception: 'Because $f(E_F) = 1/2$, half the states at $E_F$ contain electrons.' Correction: $f(E)$ is the occupancy probability *if* a state exists at $E$; when $E_F$ sits inside the bandgap, $g(E_F) = 0$, so zero electrons reside at $E_F$.",
    "Misconception: '$n_0 p_0 = n_i^2$ holds at all times, including under bias or illumination.' Correction: It applies strictly in thermal equilibrium (and the non-degenerate limit); under bias or light, $np = n_i^2 \\exp[(E_{Fn}-E_{Fp})/(k_B T)] \\ne n_i^2$.",
    "Misconception: 'The conduction-band electron distribution $n(E) = g_c(E)f(E)$ peaks right at $E_c$.' Correction: Since $g_c(E_c) = 0$, $n(E)$ starts at zero at $E_c$ and peaks at $E_c + \\frac{1}{2}k_B T$ (about $13\\text{ meV}$ above $E_c$ at $300\\text{ K}$)."
   ],
   "quiz": [
    {
     "q": "At $300\\text{ K}$ in non-degenerate silicon, shifting $E_F$ upward by $\\approx 60\\text{ meV}$ changes $n_0$ and $p_0$ by roughly what factors?",
     "options": [
      "Both $n_0$ and $p_0$ increase by $10\\times$",
      "$n_0$ increases by $10\\times$ and $p_0$ decreases by $10\\times$",
      "$n_0$ doubles while $p_0$ stays constant",
      "Neither $n_0$ nor $p_0$ changes noticeably"
     ],
     "answer": 1,
     "explain": "Because $k_B T\\ln 10 \\approx 59.5\\text{ meV}$ at $300\\text{ K}$, a $60\\text{ meV}$ upward shift multiplies $n_0$ by $10$ and divides $p_0$ by $10$, preserving $n_0 p_0 = n_i^2$."
    },
    {
     "q": "When does the Boltzmann approximation fail for conduction-band electrons?",
     "options": [
      "When $E_F$ lies at midgap",
      "When $E_F$ approaches within $\\sim 3k_B T$ of $E_c$ or enters the conduction band (degenerate heavy doping)",
      "In pure intrinsic silicon",
      "When temperature drops to $250\\text{ K}$"
     ],
     "answer": 1,
     "explain": "Once $E_c - E_F < 3k_B T$, $\\exp[(E_c-E_F)/(k_B T)]$ is no longer much larger than 1, so full Fermi–Dirac integrals are required."
    },
    {
     "q": "In the Boltzmann limit, at what energy does the equilibrium conduction-band electron distribution $n(E) = g_c(E)f(E)$ reach its maximum?",
     "options": [
      "Exactly at $E = E_c$",
      "At $E = E_c + \\frac{1}{2}k_B T$",
      "At $E = E_F$",
      "At $E = E_c + E_g$"
     ],
     "answer": 1,
     "explain": "Differentiating $\\sqrt{E-E_c}\\exp[-(E-E_c)/(k_B T)]$ with respect to $E$ gives the peak at $E - E_c = \\frac{1}{2}k_B T$."
    }
   ]
  },
  "doping": {
   "summary": "Introducing tiny controlled amounts of substitutional Group-V donors or Group-III acceptors tunes a semiconductor's majority carrier concentration over more than ten orders of magnitude while preserving its crystal structure, creating tailored n-type and p-type regions.",
   "analogy": "Pure silicon at $300\\text{ K}$ resembles an ultra-pure water tank where only about one in five trillion atoms has thermally dissociated into an electron–hole pair; doping adds a few parts per million of strong acid or base, dramatically shifting the balance (pH $\\leftrightarrow E_F$), while adding both neutralizes their net excess (compensation). The analogy breaks down because acid and base ions both drift freely in water, whereas ionized donors ($N_D^+$) and acceptors ($N_A^-$) are covalently locked in the crystal lattice and cannot carry current—only the liberated electrons and holes move. Furthermore, very heavy doping alters the band structure itself via bandgap narrowing and degeneracy.",
   "principle": [
    "When a Group-V donor atom (P, As, or Sb) replaces a silicon atom in the lattice, four of its five valence electrons complete $sp^3$ covalent bonds, leaving the fifth weakly bound to the $+q$ donor core. Because silicon's high dielectric constant ($\\varepsilon_r = 11.7$) screens the Coulomb attraction and the electron effective mass is smaller than $m_0$, a scaled hydrogen-atom model predicts a tiny ionization energy of $\\sim 25\\text{–}50\\text{ meV}$ (measured $45\\text{ meV}$ below $E_c$ for P). At $300\\text{ K}$, thermal energy and the huge conduction-band density of states ionize virtually all shallow donors (the complete ionization approximation), producing n-type silicon dominated by electrons.",
    "Conversely, a Group-III acceptor atom (such as B) brings only three valence electrons, creating a shallow empty level $45\\text{ meV}$ above $E_v$. Capturing a valence electron ionizes the fixed acceptor negatively ($N_A^-$) and leaves behind a mobile valence-band hole, producing p-type silicon dominated by holes.",
    "Any uniform, field-free semiconductor must obey exact bulk charge neutrality: $n_0 + N_A^- = p_0 + N_D^+$. Combining complete ionization ($N_D^+ \\approx N_D$, $N_A^- \\approx N_A$) with the non-degenerate mass-action law $n_0 p_0 = n_i^2$ yields a quadratic equation for the equilibrium concentrations. As you slide the $N_D$ and $N_A$ controls in the interactive animation, you will see that whenever $|N_D - N_A| \\gg n_i$, the majority concentration tracks the net doping almost one-for-one, the minority concentration plunges by many orders of magnitude, and $E_F$ shifts strongly toward $E_c$ (n-type) or $E_v$ (p-type).",
    "When both donors and acceptors are present, compensation sets the net carrier count to $|N_D - N_A|$—the principle enabling ion implantation to convert a p-type substrate into an n-well or $n^+$ source/drain. Keep the approximations in sight: complete ionization fails at cryogenic temperatures (freeze-out), Boltzmann statistics break down above $N_D \\gtrsim 10^{19}\\text{ cm}^{-3}$ (degeneracy and bandgap narrowing), and ionized-impurity scattering depends on the sum $N_D + N_A$, so heavily compensated silicon suffers lower mobility than uncompensated silicon of the same net doping."
   ],
   "equations": [
    {
     "name": "Hydrogenic Donor Ionization Energy",
     "tex": "\\Delta E_D = \\frac{m^*}{m_0 \\varepsilon_r^2} \\cdot 13.6\\text{ eV}",
     "meaning": "Effective-mass hydrogenic estimate explaining why shallow dopants bind electrons tens of meV below $E_c$ instead of 13.6 eV; ignores central-cell chemical corrections.",
     "vars": [
      [
       "\\Delta E_D",
       "Donor ionization energy $E_c - E_D$",
       "\\text{eV}"
      ],
      [
       "\\varepsilon_r",
       "Relative permittivity (11.7 for Si)",
       "1"
      ],
      [
       "m^*",
       "Carrier effective mass",
       "\\text{kg}"
      ],
      [
       "m_0",
       "Free electron rest mass",
       "\\text{kg}"
      ]
     ]
    },
    {
     "name": "Bulk Charge Neutrality",
     "tex": "n_0 + N_A^- = p_0 + N_D^+",
     "meaning": "Exact statement of electrical neutrality in a uniform, field-free semiconductor at any temperature or degeneracy.",
     "vars": [
      [
       "N_D^+",
       "Ionized donor concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "N_A^-",
       "Ionized acceptor concentration",
       "\\text{cm}^{-3}"
      ]
     ]
    },
    {
     "name": "Exact n-Type Carrier Density (Complete Ionization)",
     "tex": "n_0 = \\frac{N_D - N_A}{2} + \\sqrt{\\left(\\frac{N_D - N_A}{2}\\right)^2 + n_i^2}",
     "meaning": "Exact solution of charge neutrality with $n_0 p_0 = n_i^2$; valid for complete ionization, non-degenerate thermal equilibrium, and $N_D \\ge N_A$.",
     "vars": [
      [
       "N_D",
       "Donor concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "N_A",
       "Acceptor concentration",
       "\\text{cm}^{-3}"
      ]
     ]
    },
    {
     "name": "Extrinsic Majority & Minority Approximation",
     "tex": "n_0 \\approx N_D - N_A, \\quad p_0 \\approx \\frac{n_i^2}{N_D - N_A}",
     "meaning": "Standard device-engineering simplification valid when $N_D - N_A \\gg n_i$ under complete ionization and non-degenerate equilibrium.",
     "vars": [
      [
       "n_0",
       "Majority carrier (electron) density",
       "\\text{cm}^{-3}"
      ],
      [
       "p_0",
       "Minority carrier (hole) density",
       "\\text{cm}^{-3}"
      ]
     ]
    },
    {
     "name": "Fermi Level Position (n-Type)",
     "tex": "E_F - E_i = k_B T \\ln\\left(\\frac{n_0}{n_i}\\right), \\quad E_c - E_F = k_B T \\ln\\left(\\frac{N_c}{n_0}\\right)",
     "meaning": "Shows how doping shifts the Fermi level toward $E_c$; requires non-degenerate Boltzmann statistics.",
     "vars": [
      [
       "E_F",
       "Fermi level",
       "\\text{eV}"
      ],
      [
       "E_i",
       "Intrinsic Fermi level",
       "\\text{eV}"
      ]
     ]
    }
   ],
   "derivation": [
    "Begin with bulk charge neutrality: $n_0 + N_A^- = p_0 + N_D^+$.",
    "Apply the room-temperature complete ionization approximation ($N_D^+ \\approx N_D$, $N_A^- \\approx N_A$), giving $n_0 - p_0 = N_D - N_A$.",
    "Substitute the thermal-equilibrium non-degenerate mass-action law $p_0 = n_i^2 / n_0$ to eliminate $p_0$.",
    "Rearrange into the quadratic equation $n_0^2 - (N_D - N_A)n_0 - n_i^2 = 0$.",
    "Take the physical positive root $n_0 = \\frac{N_D - N_A}{2} + \\sqrt{\\left(\\frac{N_D - N_A}{2}\\right)^2 + n_i^2}$; in the extrinsic limit $N_D - N_A \\gg n_i$, this simplifies to $n_0 \\approx N_D - N_A$, $p_0 \\approx n_i^2/(N_D - N_A)$, and $E_F - E_i = k_B T \\ln[(N_D - N_A)/n_i]$."
   ],
   "example": "A silicon wafer at $300\\text{ K}$ ($n_i = 1.0\\times 10^{10}\\text{ cm}^{-3}$, $N_c = 2.86\\times 10^{19}\\text{ cm}^{-3}$, $k_B T = 0.02585\\text{ eV}$) is doped with $N_D = 5.0\\times 10^{16}\\text{ cm}^{-3}$ phosphorus and compensated with $N_A = 1.0\\times 10^{16}\\text{ cm}^{-3}$ boron. The net doping is $N_D - N_A = 4.0\\times 10^{16}\\text{ cm}^{-3} \\gg n_i$, giving majority electrons $n_0 \\approx 4.0\\times 10^{16}\\text{ cm}^{-3}$ and minority holes $p_0 = n_i^2/n_0 = (1.0\\times 10^{10})^2/(4.0\\times 10^{16}) = 2.5\\times 10^3\\text{ cm}^{-3}$ ($2.33\\times 10^3\\text{ cm}^{-3}$ using $n_i = 9.65\\times 10^9\\text{ cm}^{-3}$)—13 orders of magnitude smaller! The Fermi level sits at $E_F - E_i = 0.02585\\times \\ln(4.0\\times 10^6) = 0.02585\\times 15.202 \\approx 0.393\\text{ eV}$ above midgap, and $E_c - E_F = 0.02585\\times \\ln(2.86\\times 10^{19}/4.0\\times 10^{16}) = 0.02585\\times 6.572 \\approx 0.170\\text{ eV} \\approx 6.6 k_B T > 3k_B T$, confirming non-degeneracy.",
   "numbers": "Si atomic density $5.0\\times 10^{22}\\text{ cm}^{-3}$; device doping spans $10^{14}\\text{–}10^{20}\\text{ cm}^{-3}$ (1 dopant per $10^8$ to $10^3$ Si atoms); shallow ionization energies in Si: P $45\\text{ meV}$, As $54\\text{ meV}$, Sb $39\\text{ meV}$, B $45\\text{ meV}$; donor Bohr radius $\\sim 2\\text{–}3\\text{ nm}$.",
   "history": "In the 1940s at Bell Labs, Russell Ohl discovered accidental p/n regions in cast silicon, and Gordon Teal, Morgan Sparks, and William Shockley (1948–1951) perfected zone refining and controlled impurity doping, transforming semiconductors into reproducible transistors and integrated circuits.",
   "applications": "Tailored doping profiles build every active structure in microelectronics—PN junctions, MOSFET threshold channels, lightly doped drains (LDD), and heavily doped $n^+/p^+$ ohmic contacts—via dozens of ion-implantation steps spanning six orders of magnitude in modern CMOS.",
   "misconceptions": [
    "Misconception: 'An n-type semiconductor carries a net negative electrical charge.' Correction: Every phosphorus atom brings both an extra proton and an extra electron; even after ionization, mobile electrons and fixed $N_D^+$ ion cores balance to exact electrical neutrality.",
    "Misconception: 'Ionized donor atoms ($N_D^+$) move under an electric field to carry current.' Correction: Substitutional dopant ions are bonded rigidly in the crystal lattice and cannot move; only the freed electrons and holes carry current.",
    "Misconception: 'Adding equal concentrations of donors and acceptors ($N_D = N_A$) restores pristine intrinsic silicon.' Correction: While $n_0 = p_0 = n_i$, the $2N_D$ ionized impurities still scatter carriers strongly, degrading mobility and minority-carrier lifetime compared to truly undoped silicon."
   ],
   "quiz": [
    {
     "q": "Why is the ionization energy of phosphorus in silicon only $\\sim 45\\text{ meV}$ instead of $13.6\\text{ eV}$ as in an isolated hydrogen atom?",
     "options": [
      "Phosphorus atoms are lighter than hydrogen atoms",
      "Silicon's high dielectric constant ($\\varepsilon_r = 11.7$) screens the Coulomb attraction by $\\varepsilon_r^2 \\approx 137$, and the smaller electron effective mass lowers binding energy further",
      "Phosphorus sits at interstitial sites without forming bonds",
      "The silicon lattice pushes electrons directly above $E_c$"
     ],
     "answer": 1,
     "explain": "In the hydrogenic model $\\Delta E_D = (m^*/m_0)(1/\\varepsilon_r^2)\\cdot 13.6\\text{ eV}$, dielectric screening and small effective mass shrink the binding energy by over two orders of magnitude."
    },
    {
     "q": "What is the net electrical charge density inside a uniform n-type silicon wafer doped with $N_D = 10^{17}\\text{ cm}^{-3}$ phosphorus in thermal equilibrium?",
     "options": [
      "$-q\\times 10^{17}\\text{ C/cm}^3$",
      "$+q\\times 10^{17}\\text{ C/cm}^3$",
      "Strictly zero (electrically neutral)",
      "$-q\\times 10^{10}\\text{ C/cm}^3$"
     ],
     "answer": 2,
     "explain": "Negative mobile electrons are balanced exactly by the fixed positively charged donor cores $N_D^+$ via bulk charge neutrality $n_0 = p_0 + N_D^+$."
    },
    {
     "q": "A p-type silicon wafer ($N_A = 1.0\\times 10^{16}\\text{ cm}^{-3}$ boron) is implanted with $N_D = 3.0\\times 10^{16}\\text{ cm}^{-3}$ arsenic and fully activated. At $300\\text{ K}$, what is its type and majority carrier density?",
     "options": [
      "Still p-type with $p_0 \\approx 1.0\\times 10^{16}\\text{ cm}^{-3}$",
      "Converted to n-type with $n_0 \\approx 2.0\\times 10^{16}\\text{ cm}^{-3}$",
      "Converted to n-type with $n_0 \\approx 3.0\\times 10^{16}\\text{ cm}^{-3}$",
      "Intrinsic silicon with $n_0 = p_0 = n_i$"
     ],
     "answer": 1,
     "explain": "Because $N_D > N_A$, compensation leaves a net donor density $N_D - N_A = 2.0\\times 10^{16}\\text{ cm}^{-3}$, inverting the silicon to n-type with $n_0 \\approx 2.0\\times 10^{16}\\text{ cm}^{-3}$."
    }
   ]
  },
  "freeze_out": {
   "summary": "As temperature sweeps from cryogenic to high temperatures, a doped semiconductor's majority carrier concentration passes through three distinct regimes—low-$T$ freeze-out, a flat mid-$T$ extrinsic plateau, and a high-$T$ intrinsic regime—which set the practical thermal operating window of semiconductor devices.",
   "analogy": "Imagine a mountain ski resort with a fixed local staff ($N_D$) and a massive city down in the valley (valence electrons). In a severe blizzard (freeze-out), even local staff stay snowed in and few workers appear; in normal weather (extrinsic plateau), the full local staff is on duty and headcount is rock-steady; during a huge summer festival (intrinsic regime), crowds surge up from the valley and completely swamp the locals so you can no longer tell staff from visitors. The analogy breaks down because real donor ionization involves quantum spin degeneracy ($g_D = 2$) and $T^{3/2}$ density-of-states scaling, and above the Mott doping density donor orbitals merge into the conduction band so the material never freezes out even at $0\\text{ K}$.",
   "principle": [
    "A doped semiconductor's free carrier concentration does not equal $N_D$ at every temperature. Because a neutral shallow donor can bind one electron in either spin-up or spin-down state—while Coulomb repulsion forbids binding two—its ground-state spin degeneracy is $g_D = 2$ (for Si acceptors facing heavy- and light-hole valence bands, $g_A = 4$), giving the ionized donor fraction $N_D^+ = N_D / [1 + g_D \\exp((E_F - E_D)/k_B T)]$.",
    "Dragging the temperature slider $T$ in the interactive animation along the Arrhenius plot of $\\ln n_0$ versus $1000/T$ reveals three clear regimes. First is the low-temperature **freeze-out regime** (typically below $\\sim 100\\text{ K}$ for moderately doped Si): thermal energy $k_B T$ becomes too weak to keep donors ionized, electrons freeze back onto donor sites, $E_F$ climbs between $E_D$ and $E_c$, and $n_0$ falls exponentially as $\\exp[-\\Delta E_D/(2k_B T)]$ in uncompensated material (or steeper, $\\exp[-\\Delta E_D/(k_B T)]$, when slight compensation yields $n_0 \\ll N_A$).",
    "Warming into the intermediate **extrinsic (saturation) regime** (roughly $150\\text{–}450\\text{ K}$ for Si with $N_D \\sim 10^{15}\\text{–}10^{17}\\text{ cm}^{-3}$) ionizes virtually all donors ($N_D^+ \\approx N_D$) while keeping $n_i(T) \\ll N_D$. Carrier density locks onto a flat, predictable plateau $n_0 \\approx N_D$, which is where virtually all silicon integrated circuits are designed to operate.",
    "At high temperatures, the semiconductor enters the **intrinsic regime**: thermally generated electron–hole pairs $n_i(T) \\propto T^{3/2}\\exp[-E_g(T)/(2k_B T)]$ overtake $N_D$, driving $n_0 \\approx p_0 \\approx n_i(T)$ and collapsing $E_F$ back to midgap $E_i$. The n-type/p-type distinction vanishes, PN junctions lose their rectifying barriers, and thermal runaway ensues. Moving the $N_D$ slider upward raises the plateau and pushes the intrinsic crossover temperature $T_i$ higher, while wider-bandgap materials (SiC, GaN) extend $T_i$ well past $1000\\text{ K}$. Note the approximations: these analytic formulas assume non-degenerate Boltzmann statistics and isolated discrete dopant levels; heavily doped regions above the Mott density ($\\sim 3.7\\times 10^{18}\\text{ cm}^{-3}$ in Si) form an impurity band merged with $E_c$ and do not freeze out."
   ],
   "equations": [
    {
     "name": "Ionized Donor Concentration",
     "tex": "N_D^+ = \\frac{N_D}{1 + g_D \\exp\\left(\\frac{E_F - E_D}{k_B T}\\right)}",
     "meaning": "Exact equilibrium ionized donor density at any temperature; uses $g_D = 2$ for shallow donors in Si assuming a discrete non-interacting donor level below the Mott density.",
     "vars": [
      [
       "N_D^+",
       "Ionized donor concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "g_D",
       "Donor ground-state spin degeneracy (2 in Si)",
       "1"
      ],
      [
       "E_D",
       "Donor energy level",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Uncompensated Deep Freeze-out Approximation",
     "tex": "n_0 \\approx \\sqrt{\\frac{N_c N_D}{g_D}} \\exp\\left(-\\frac{\\Delta E_D}{2 k_B T}\\right)",
     "meaning": "Low-temperature freeze-out electron density for negligible compensation ($N_A = 0$, $n_0 \\ll N_D$); gives Arrhenius slope $-\\Delta E_D/(2k_B)$.",
     "vars": [
      [
       "\\Delta E_D",
       "Donor ionization energy $E_c - E_D$",
       "\\text{eV}"
      ],
      [
       "N_c",
       "Temperature-dependent conduction-band DOS ($\\propto T^{3/2}$)",
       "\\text{cm}^{-3}"
      ]
     ]
    },
    {
     "name": "Intrinsic Concentration Temperature Scaling",
     "tex": "n_i(T) = \\sqrt{N_c(T) N_v(T)} \\exp\\left(-\\frac{E_g(T)}{2 k_B T}\\right)",
     "meaning": "Governs the steep exponential surge in the high-temperature intrinsic regime, with Arrhenius slope $\\approx -E_g/(2k_B)$.",
     "vars": [
      [
       "n_i(T)",
       "Intrinsic carrier concentration at temperature $T$",
       "\\text{cm}^{-3}"
      ],
      [
       "E_g(T)",
       "Temperature-dependent bandgap",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Extrinsic-to-Intrinsic Transition Criterion",
     "tex": "n_i(T_i) = N_D \\implies \\frac{n_0}{N_D} = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618",
     "meaning": "Characteristic temperature $T_i$ marking intrinsic onset; practical device junction limits occur well below $T_i$ once minority leakage becomes excessive.",
     "vars": [
      [
       "T_i",
       "Intrinsic crossover temperature",
       "\\text{K}"
      ]
     ]
    }
   ],
   "derivation": [
    "At low temperature, neglect valence-band holes and compensation so charge neutrality reads $n_0 = N_D^+ = \\frac{N_D}{1 + g_D \\exp[(E_F - E_D)/(k_B T)]}$.",
    "Use the non-degenerate relation $n_0 = N_c \\exp[-(E_c - E_F)/(k_B T)]$ to eliminate $\\exp(E_F / k_B T)$, yielding $\\exp[(E_F - E_D)/(k_B T)] = \\frac{n_0}{N_c}\\exp(\\Delta E_D / k_B T)$.",
    "Substitute back into neutrality to obtain $n_0\\left[1 + \\frac{g_D n_0}{N_c}\\exp\\left(\\frac{\\Delta E_D}{k_B T}\\right)\\right] = N_D$.",
    "In the deep freeze-out limit where the second term in brackets dominates, solve directly for $n_0 \\approx \\sqrt{\\frac{N_c N_D}{g_D}}\\exp\\left(-\\frac{\\Delta E_D}{2k_B T}\\right)$; at moderate $T$ where the second term is negligible, recover the extrinsic plateau $n_0 \\approx N_D$.",
    "At high temperature, restore $p_0 = n_i^2(T)/n_0$ so $n_0 = \\frac{N_D}{2} + \\sqrt{(N_D/2)^2 + n_i^2(T)}$, which crosses over to $n_0 \\approx p_0 \\approx n_i(T)$ once $n_i(T) \\gg N_D$."
   ],
   "example": "Consider phosphorus-doped Si with $N_D = 1.0\\times 10^{15}\\text{ cm}^{-3}$ ($\\Delta E_D = 0.045\\text{ eV}$, $g_D = 2$, $N_c(300\\text{ K}) = 2.86\\times 10^{19}\\text{ cm}^{-3}$, $N_v(300\\text{ K}) = 3.10\\times 10^{19}\\text{ cm}^{-3}$). (1) Freeze-out at $T = 40\\text{ K}$: $k_B T = 3.447\\text{ meV}$ and $N_c(40\\text{ K}) = 2.86\\times 10^{19}\\times(40/300)^{3/2} = 1.39\\times 10^{18}\\text{ cm}^{-3}$; the deep freeze-out formula gives $n_0 \\approx \\sqrt{\\frac{1.39\\times 10^{18}\\times 10^{15}}{2}}\\exp\\left(-\\frac{0.045}{2\\times 0.003447}\\right) = 2.64\\times 10^{16}\\times 1.46\\times 10^{-3} \\approx 3.86\\times 10^{13}\\text{ cm}^{-3}$—only $\\approx 3.9\\%$ of donors remain ionized! (2) High temperature at $T = 550\\text{ K}$ ($277\\ ^\\circ\\text{C}$): Varshni gives $E_g(550\\text{ K}) = 1.045\\text{ eV}$, $k_B T = 0.0474\\text{ eV}$, and $\\sqrt{N_c N_v}(550\\text{ K}) = 2.98\\times 10^{19}\\times(550/300)^{3/2} = 7.39\\times 10^{19}\\text{ cm}^{-3}$, yielding $n_i(550\\text{ K}) = 7.39\\times 10^{19}\\times e^{-11.03} \\approx 1.20\\times 10^{15}\\text{ cm}^{-3} > N_D$. Then $n_0 = (0.5 + \\sqrt{0.5^2 + 1.2^2})\\times 10^{15} = 1.80\\times 10^{15}\\text{ cm}^{-3}$ and $p_0 = 0.80\\times 10^{15}\\text{ cm}^{-3}$—doping control is already overwhelmed.",
   "numbers": "Si ($N_D = 10^{15}\\text{ cm}^{-3}$): freeze-out $<100\\text{ K}$, extrinsic plateau $\\sim 150\\text{–}450\\text{ K}$, intrinsic onset $T_i \\approx 543\\text{ K}$ ($270\\ ^\\circ\\text{C}$); Si ($N_D = 10^{17}\\text{ cm}^{-3}$): $T_i \\approx 750\\text{ K}$; 4H-SiC ($E_g = 3.26\\text{ eV}$): $T_i > 1200\\text{ K}$, though deep Al acceptors ($\\sim 190\\text{ meV}$) remain only partially ionized even at $300\\text{ K}$.",
   "history": "Between 1949 and 1954, Bell Labs researchers Pearson & Bardeen and Morin & Maita mapped the full three-regime $\\ln n_0$ vs. $1/T$ curves of silicon and germanium via wide-temperature Hall measurements, establishing accurate dopant ionization energies and discovering impurity-band merging at heavy doping.",
   "applications": "Carrier temperature dependence sets the thermal envelope of commercial silicon ICs (typically $-55\\ ^\\circ\\text{C}$ to $+150\\ ^\\circ\\text{C}$), guides cryogenic CMOS design at $4\\text{ K}$ for quantum computing, and drives the shift to wide-bandgap SiC and GaN in high-temperature automotive and aerospace power electronics.",
   "misconceptions": [
    "Misconception: 'A semiconductor's conductivity always increases monotonically with temperature.' Correction: Across the extrinsic plateau $n_0 \\approx N_D$ is flat while stronger phonon scattering reduces mobility $\\mu \\propto T^{-3/2}$ to $T^{-2.4}$, so resistivity actually *rises* with temperature until the intrinsic regime begins.",
    "Misconception: 'All doped silicon freezes out completely at liquid-helium temperature ($4\\text{ K}$).' Correction: Heavily doped regions above the Mott density ($\\sim 3.7\\times 10^{18}\\text{ cm}^{-3}$ in Si, such as MOSFET source/drains) form an impurity band overlapping the conduction band and remain metallic down to $4\\text{ K}$.",
    "Misconception: 'Room temperature ($300\\text{ K}$) always guarantees complete dopant ionization in any semiconductor.' Correction: In wide-bandgap p-type GaN (Mg acceptor $\\Delta E_A \\approx 160\\text{–}200\\text{ meV}$) or p-type 4H-SiC (Al acceptor $\\Delta E_A \\approx 190\\text{ meV}$), only a small fraction of acceptors ionize at $300\\text{ K}$—partial freeze-out happens right at room temperature."
   ],
   "quiz": [
    {
     "q": "On a $\\ln n_0$ versus $1/T$ plot for moderately doped n-type silicon, what happens when you raise $N_D$ from $10^{15}$ to $10^{17}\\text{ cm}^{-3}$?",
     "options": [
      "The extrinsic plateau stays at the same height but narrows in temperature",
      "The plateau rises by $100\\times$ and the intrinsic crossover temperature $T_i$ shifts substantially higher",
      "The intrinsic crossover temperature $T_i$ drops, making the device fail earlier",
      "Freeze-out disappears and the material turns intrinsic"
     ],
     "answer": 1,
     "explain": "In the extrinsic regime $n_0 \\approx N_D$ increases $100\\times$, so $n_i(T)$ must reach a much higher temperature before overtaking $N_D$."
    },
    {
     "q": "Why does a lightly doped silicon PN diode stop rectifying above roughly $250\\text{–}300\\ ^\\circ\\text{C}$?",
     "options": [
      "Silicon melts at $300\\ ^\\circ\\text{C}$",
      "Thermally generated $n_i(T)$ overwhelms the doping, turning both p- and n-regions intrinsic ($n_0 \\approx p_0 \\approx n_i$), collapsing the built-in barrier and flooding the junction with leakage",
      "Phosphorus dopants evaporate instantly at $300\\ ^\\circ\\text{C}$",
      "Electron effective mass becomes infinite"
     ],
     "answer": 1,
     "explain": "Once $n_i(T)$ exceeds doping, $E_F$ collapses to $E_i$ on both sides, erasing the junction barrier and inviting thermal runaway."
    },
    {
     "q": "Why does the donor ionization formula $N_D^+ = N_D / [1 + g_D \\exp((E_F-E_D)/k_B T)]$ include the degeneracy factor $g_D = 2$?",
     "options": [
      "Each donor atom can release two conduction electrons",
      "A neutral donor can bind one electron in either spin-up or spin-down state (two neutral microstates per one ionized state), while Coulomb repulsion forbids double occupancy",
      "Phosphorus atoms always pair up inside the silicon lattice",
      "The conduction band has two spin-split subbands"
     ],
     "answer": 1,
     "explain": "An ionized donor has one empty state whereas a neutral donor has two spin-degenerate microstates for its single bound electron, producing the statistical weight $g_D = 2$."
    }
   ]
  },
  "drift_mobility": {
   "summary": "Drift is the net directional motion of charge carriers driven by an electric field atop their random thermal agitation, and mobility quantifies how swiftly carriers respond against lattice and impurity scattering.",
   "analogy": "Picture electrons as marbles rolling down a tilted pinball board dense with pegs: each collision wipes out forward momentum, so the marbles settle into a steady average speed down the slope—steeper tilt (stronger field) means faster drift, while denser pegs (stronger scattering) slow them down. The analogy breaks down at high fields and in quantum transport: thermal speeds ($\\sim 10^7\\text{ cm/s}$) dwarf low-field drift speeds, scattering occurs off quantized phonons and Coulomb potentials rather than hard pegs, and at high fields optical-phonon emission caps the drift speed at a flat plateau instead of rising indefinitely with tilt.",
   "principle": [
    "In thermal equilibrium with zero electric field, free electrons and holes bounce randomly at thermal speeds $v_{\\text{th}}\\approx 10^7\\text{ cm/s}$, yielding zero net velocity. Applying an electric field $\\mathcal{E}$ accelerates electrons opposite to $\\mathcal{E}$ and holes along $\\mathcal{E}$ between collisions separated by a mean free time $\\tau_c$, producing a steady average drift velocity $v_{dn}=-\\mu_n\\mathcal{E}$ and $v_{dp}=\\mu_p\\mathcal{E}$. In the low-field ohmic regime ($\\mathcal{E}\\lesssim 10^3\\text{ V/cm}$ in Si), the mobility $\\mu=q\\tau_c/m^*$ is field-independent, giving the microscopic origin of Ohm's law $J=\\sigma\\mathcal{E}$. Because electrons in silicon have a lighter conductivity effective mass ($m_{cn}^*\\approx 0.26\\,m_0$) than holes ($m_{cp}^*\\approx 0.38\\,m_0$), lightly doped Si exhibits $\\mu_n\\approx 1400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$, roughly triple $\\mu_p\\approx 450\\text{--}480\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$.",
    "Total mobility is set by competing scattering mechanisms, approximated via Matthiessen's rule as $1/\\mu\\approx 1/\\mu_L+1/\\mu_I$ under independent-scattering and constant-relaxation-time assumptions. Lattice (phonon) scattering intensifies with temperature: ideally $\\mu_L\\propto T^{-3/2}$, while real Si near $300\\text{ K}$ shows $\\mu_n\\propto T^{-2.4}$ and $\\mu_p\\propto T^{-2.2}$ due to intervalley and optical phonons. Ionized-impurity scattering deflects carriers via dopant Coulomb fields, scaling as $\\mu_I\\propto T^{3/2}/N_I$ because faster thermal carriers spend less time near each ion. As you raise the doping slider in the animation, $N_I$ grows and pulls mobility downward; sweeping the temperature slider up raises mobility at cryogenic $T$ (weaker impurity deflection) before lattice vibrations take over and push mobility down above room temperature.",
    "Pushing the electric-field slider higher heats carriers above the lattice temperature $T$ until rapid optical-phonon emission dissipates field energy as fast as it is gained. Beyond $\\mathcal{E}\\sim 10^4\\text{ V/cm}$ in Si at $300\\text{ K}$, $v_d(\\mathcal{E})$ bends away from the low-field line and flattens onto the saturation velocity $v_{\\text{sat}}\\approx 1\\times 10^7\\text{ cm/s}$, captured empirically by the Caughey-Thomas relation. Keep in mind the underlying assumptions: Drude constant-relaxation-time kinetics, parabolic bands, non-degenerate Boltzmann statistics, and uniform bulk crystal; nanometer MOSFET inversion layers additionally suffer surface-roughness scattering and quasi-ballistic effects."
   ],
   "equations": [
    {
     "name": "Low-Field Drift Velocity & Mobility",
     "tex": "v_{dn}=-\\mu_n\\mathcal{E},\\quad v_{dp}=\\mu_p\\mathcal{E},\\quad \\mu=\\frac{q\\tau_c}{m^*}",
     "meaning": "Linear relation between average drift velocity and field in the low-field ohmic regime ($\\mathcal{E}\\ll 10^4\\text{ V/cm}$ in Si), with microscopic Drude expression assuming constant $\\tau_c$ and scalar conductivity effective mass.",
     "vars": [
      [
       "v_{dn}, v_{dp}",
       "electron and hole average drift velocities",
       "cm/s"
      ],
      [
       "\\mu_n, \\mu_p",
       "electron and hole mobilities",
       "cm²/(V·s)"
      ],
      [
       "\\mathcal{E}",
       "electric field",
       "V/cm"
      ],
      [
       "\\tau_c",
       "mean free time between collisions",
       "s"
      ],
      [
       "m^*",
       "conductivity effective mass",
       "kg"
      ]
     ]
    },
    {
     "name": "Drift Current Density & Conductivity",
     "tex": "J_{\\text{drift}}=q(n\\mu_n+p\\mu_p)\\mathcal{E}=\\sigma\\mathcal{E}=\\frac{\\mathcal{E}}{\\rho}",
     "meaning": "Total drift current density summing electron and hole contributions, defining bulk conductivity $\\sigma$ and resistivity $\\rho$; valid for uniform, non-degenerate low-field regions.",
     "vars": [
      [
       "J_{\\text{drift}}",
       "total drift current density",
       "A/cm²"
      ],
      [
       "q",
       "elementary charge ($1.602\\times 10^{-19}$)",
       "C"
      ],
      [
       "n, p",
       "electron and hole concentrations",
       "cm⁻³"
      ],
      [
       "\\sigma",
       "electrical conductivity",
       "S/cm"
      ],
      [
       "\\rho",
       "electrical resistivity",
       "Ω·cm"
      ]
     ]
    },
    {
     "name": "Matthiessen's Rule",
     "tex": "\\frac{1}{\\mu}\\approx\\frac{1}{\\mu_L}+\\frac{1}{\\mu_I}",
     "meaning": "Combines lattice-scattering mobility $\\mu_L$ and ionized-impurity-scattering mobility $\\mu_I$ in parallel; assumes independent scattering processes with similar energy dependence.",
     "vars": [
      [
       "\\mu",
       "net effective mobility",
       "cm²/(V·s)"
      ],
      [
       "\\mu_L",
       "lattice (phonon)-limited mobility",
       "cm²/(V·s)"
      ],
      [
       "\\mu_I",
       "ionized-impurity-limited mobility",
       "cm²/(V·s)"
      ]
     ]
    },
    {
     "name": "High-Field Velocity Saturation",
     "tex": "v_d(\\mathcal{E})=\\frac{\\mu_0\\mathcal{E}}{\\left[1+(\\mu_0\\mathcal{E}/v_{\\text{sat}})^\\beta\\right]^{1/\\beta}}",
     "meaning": "Empirical Caughey-Thomas model bridging linear low-field drift and high-field velocity saturation; in $300\\text{ K}$ Si, $\\beta\\approx 2$ for electrons, $\\beta\\approx 1$ for holes, and $v_{\\text{sat}}\\approx 1\\times 10^7\\text{ cm/s}$.",
     "vars": [
      [
       "v_d",
       "field-dependent drift speed",
       "cm/s"
      ],
      [
       "\\mu_0",
       "low-field mobility",
       "cm²/(V·s)"
      ],
      [
       "v_{\\text{sat}}",
       "saturation velocity",
       "cm/s"
      ],
      [
       "\\beta",
       "empirical curvature exponent (~2 for e⁻, ~1 for h⁺ in Si)",
       "dimensionless"
      ]
     ]
    }
   ],
   "derivation": [
    "Assume carriers scatter randomly with mean free time $\\tau_c$, completely randomizing their directed momentum after each collision (Drude approximation).",
    "Under a uniform field $\\mathcal{E}$, an electron accelerates at $a=-q\\mathcal{E}/m_{cn}^*$, gaining directed velocity $v(t)=a\\,t$ over a free flight of duration $t$.",
    "For Poissonian collisions, free-flight times follow $P(t)=\\tau_c^{-1}e^{-t/\\tau_c}$, so the average drift velocity is $v_{dn}=\\int_0^\\infty (a\\,t)\\tau_c^{-1}e^{-t/\\tau_c}\\,dt=a\\tau_c=-\\frac{q\\tau_c}{m_{cn}^*}\\mathcal{E}$.",
    "Defining electron mobility as $\\mu_n\\equiv q\\tau_c/m_{cn}^*$ yields $v_{dn}=-\\mu_n\\mathcal{E}$; repeating for holes (charge $+q$) yields $v_{dp}=+\\mu_p\\mathcal{E}$.",
    "Multiplying charge density by drift velocity gives $J_{n,\\text{drift}}=(-q)n v_{dn}=q n\\mu_n\\mathcal{E}$ and $J_{p,\\text{drift}}=(+q)p v_{dp}=q p\\mu_p\\mathcal{E}$. Both currents point along $\\mathcal{E}$ and add: $J_{\\text{drift}}=q(n\\mu_n+p\\mu_p)\\mathcal{E}=\\sigma\\mathcal{E}$."
   ],
   "example": "Consider n-type Si at $300\\text{ K}$ with $N_D=1.0\\times 10^{16}\\text{ cm}^{-3}$ (complete ionization: $n\\approx 1.0\\times 10^{16}\\text{ cm}^{-3}$, $p=n_i^2/n\\approx 10^4\\text{ cm}^{-3}\\ll n$), where $\\mu_n\\approx 1200\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$. Apply $V=2.0\\text{ V}$ across a bar of length $L=100\\,\\mu\\text{m}=0.01\\text{ cm}$: (1) Electric field $\\mathcal{E}=V/L=2.0/0.01=200\\text{ V/cm}$, well inside the low-field linear regime ($\\ll 10^4\\text{ V/cm}$). (2) Electron drift speed $|v_{dn}|=\\mu_n\\mathcal{E}=1200\\times 200=2.4\\times 10^5\\text{ cm/s}$ (only $2.4\\%$ of $v_{\\text{sat}}$). (3) Conductivity $\\sigma\\approx q n\\mu_n=1.602\\times 10^{-19}\\times 10^{16}\\times 1200=1.92\\text{ S/cm}$, so resistivity $\\rho=1/\\sigma=0.520\\,\\Omega\\cdot\\text{cm}$. (4) Drift current density $J_n=\\sigma\\mathcal{E}=1.92\\times 200=384\\text{ A/cm}^2$ (matching $q n |v_{dn}|=384.5\\text{ A/cm}^2$).",
   "numbers": "Lightly doped Si at $300\\text{ K}$: $\\mu_n\\approx 1350\\text{--}1450\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$, $\\mu_p\\approx 450\\text{--}480\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$; at $N_D=10^{19}\\text{ cm}^{-3}$, $\\mu_n$ drops to $\\sim 100\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$; $v_{\\text{sat}}\\approx 1\\times 10^7\\text{ cm/s}$, $v_{\\text{th}}\\approx 10^7\\text{ cm/s}$, $\\tau_c\\sim 0.1\\text{--}0.2\\text{ ps}$.",
   "history": "Paul Drude introduced the free-electron collision model of conduction in 1900. Between 1949 and 1951, William Shockley, J. R. Haynes, John Bardeen, and Esther Conwell directly measured drift mobility in Ge and Si and formulated deformation-potential phonon and ionized-impurity scattering theory, turning mobility into a core transistor design metric.",
   "applications": "Mobility directly sets MOSFET transconductance, series resistance, and CMOS NMOS/PMOS sizing ratios (since $\\mu_n\\approx 2\\text{--}3\\,\\mu_p$), motivating strained-silicon engineering and high-mobility III-V channels.",
   "misconceptions": [
    "Misconception: \"Under an electric field, electrons zip straight toward the positive terminal.\" Correction: Thermal velocity ($\\sim 10^7\\text{ cm/s}$) vastly exceeds typical low-field drift speeds ($10^4\\text{--}10^5\\text{ cm/s}$), so electrons still zig-zag violently while their center of mass slowly drifts opposite to the field.",
    "Misconception: \"Doubling doping always halves resistivity.\" Correction: Extra dopant ions add ionized-impurity scattering that lowers mobility, so resistivity drops less than proportionally—raising $N_D$ from $10^{15}$ to $10^{18}\\text{ cm}^{-3}$ ($1000\\times$) cuts $\\mu_n$ from $\\sim 1350$ to $\\sim 280\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$.",
    "Misconception: \"Electrons and holes drift in opposite directions, so their currents cancel.\" Correction: Electrons carry negative charge while moving opposite to $\\mathcal{E}$, and holes carry positive charge while moving along $\\mathcal{E}$; both produce conventional current in the exact same direction (along $\\mathcal{E}$)."
   ],
   "quiz": [
    {
     "q": "In lightly doped silicon near $300\\text{ K}$, how does electron mobility $\\mu_n$ behave as temperature rises?",
     "options": [
      "It increases because thermal velocity grows",
      "It decreases because stronger lattice (phonon) scattering shortens mean free time",
      "It remains strictly constant",
      "It drops abruptly to zero at $350\\text{ K}$"
     ],
     "answer": 1,
     "explain": "Near room temperature in lightly doped Si, lattice (phonon) scattering dominates; raising temperature intensifies lattice vibrations, lowering $\\mu_n$ roughly as $T^{-2.4}$."
    },
    {
     "q": "Why does carrier drift velocity saturate near $v_{\\text{sat}}\\approx 10^7\\text{ cm/s}$ above $\\sim 10^4\\text{ V/cm}$ in silicon?",
     "options": [
      "Carrier concentration drops to zero",
      "Dopant atoms freeze out",
      "Hot carriers emit optical phonons rapidly, balancing energy gained from the field",
      "Effective mass diverges to infinity at $10^4\\text{ V/cm}$"
     ],
     "answer": 2,
     "explain": "At high fields, carriers gain enough kinetic energy to emit optical phonons continuously, capping their average drift speed at $v_{\\text{sat}}$."
    },
    {
     "q": "When donor doping $N_D$ in n-type Si doubles from $10^{16}$ to $2\\times 10^{16}\\text{ cm}^{-3}$, why does conductivity $\\sigma$ slightly less than double?",
     "options": [
      "Elementary charge $q$ decreases",
      "Added ionized-impurity scattering slightly lowers $\\mu_n$",
      "The bandgap $E_g$ doubles",
      "Holes begin to dominate conduction"
     ],
     "answer": 1,
     "explain": "Because $\\sigma\\approx q N_D\\mu_n$, doubling $N_D$ also increases ionized-impurity scattering, slightly reducing $\\mu_n$ so $\\sigma$ grows by slightly less than a factor of two."
    }
   ]
  },
  "diffusion_einstein": {
   "summary": "Diffusion is the net spreading of carriers down a concentration gradient by random thermal motion, and the Einstein relation rigidly links diffusivity to mobility via the thermal voltage $k_B T/q$.",
   "analogy": "Think of a drop of ink spreading through still water: even with no current pushing it, random molecular jostling moves more particles out of dense regions than into them until the concentration evens out. Unlike neutral ink, semiconductor carriers break the analogy in two crucial ways: electrons carry negative charge, so their conventional diffusion current points *up* their concentration gradient, and any imbalance between diffusing electrons, holes, and fixed dopant ions immediately builds an internal electric field that triggers opposing drift.",
   "principle": [
    "Even where the electric field is strictly zero, a spatial concentration gradient means more carriers randomly cross any imaginary plane from the crowded side than from the sparse side. Fick's first law quantifies this particle flux as $F_n=-D_n\\frac{dn}{dx}$ and $F_p=-D_p\\frac{dp}{dx}$. Multiplying flux by carrier charge gives the diffusion current densities: holes carry $+q$, yielding $J_{p,\\text{diff}}=-q D_p\\frac{dp}{dx}$, while electrons carry $-q$, flipping the sign to $J_{n,\\text{diff}}=+q D_n\\frac{dn}{dx}$. Combining drift and diffusion produces the drift-diffusion equations that govern nearly all classical semiconductor devices.",
    "Although drift responds to an electric field and diffusion responds to a concentration gradient, both are impeded by the exact same phonon and impurity collisions and fueled by the same thermal bath. In a non-degenerate semiconductor obeying Maxwell-Boltzmann statistics ($E_c-E_F\\gg k_B T$, $E_F-E_v\\gg k_B T$), the two coefficients obey the Einstein relation: $D_n/\\mu_n=D_p/\\mu_p=k_B T/q\\equiv V_T$, where $V_T\\approx 25.85\\text{ mV}$ at $300\\text{ K}$. Consequently, lightly doped Si with $\\mu_n\\approx 1400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ has $D_n\\approx 36.2\\text{ cm}^2/\\text{s}$, while $\\mu_p\\approx 450\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ gives $D_p\\approx 11.6\\text{ cm}^2/\\text{s}$.",
    "In the interactive visual, steepening the concentration-gradient slider scales the diffusion current arrows proportionally. Increasing the doping slider lowers $\\mu$ via ionized-impurity scattering and therefore lowers $D$ in lockstep. Raising the temperature slider expands the ratio $D/\\mu=k_B T/q$ linearly, while $D$ itself reflects the tug-of-war between rising thermal energy $T$ and falling lattice-limited $\\mu(T)$. Watch the limits of the simple relation: in degenerate semiconductors ($n\\gtrsim N_c$), Fermi-Dirac statistics replace Boltzmann statistics and boost $D/\\mu$ above $k_B T/q$; likewise, hot carriers in strong electric fields depart from the equilibrium Einstein ratio."
   ],
   "equations": [
    {
     "name": "Fick's Law & Diffusion Current Density",
     "tex": "J_{n,\\text{diff}}=q D_n\\frac{dn}{dx},\\quad J_{p,\\text{diff}}=-q D_p\\frac{dp}{dx}",
     "meaning": "Current density driven by carrier concentration gradients; note the plus sign for negatively charged electrons (conventional current points up $dn/dx$) and minus sign for holes.",
     "vars": [
      [
       "J_{n,\\text{diff}}, J_{p,\\text{diff}}",
       "electron and hole diffusion current densities",
       "A/cm²"
      ],
      [
       "D_n, D_p",
       "electron and hole diffusion coefficients",
       "cm²/s"
      ],
      [
       "\\frac{dn}{dx}, \\frac{dp}{dx}",
       "spatial concentration gradients",
       "cm⁻⁴"
      ]
     ]
    },
    {
     "name": "Drift-Diffusion Current Equations",
     "tex": "J_n=q\\mu_n n\\mathcal{E}+q D_n\\frac{dn}{dx},\\quad J_p=q\\mu_p p\\mathcal{E}-q D_p\\frac{dp}{dx}",
     "meaning": "Combined transport equations for electrons and holes; valid under near-equilibrium local distributions, non-degenerate statistics, and low-field linear mobility.",
     "vars": [
      [
       "J_n, J_p",
       "total electron and hole current densities",
       "A/cm²"
      ],
      [
       "\\mu_n, \\mu_p",
       "electron and hole mobilities",
       "cm²/(V·s)"
      ],
      [
       "\\mathcal{E}",
       "local electric field",
       "V/cm"
      ]
     ]
    },
    {
     "name": "Einstein Relation",
     "tex": "\\frac{D_n}{\\mu_n}=\\frac{D_p}{\\mu_p}=\\frac{k_B T}{q}=V_T",
     "meaning": "Links diffusivity and mobility through the thermal voltage $V_T$; valid for non-degenerate semiconductors (Boltzmann statistics) when carriers share the lattice temperature $T$.",
     "vars": [
      [
       "k_B",
       "Boltzmann constant ($1.381\\times 10^{-23}$)",
       "J/K"
      ],
      [
       "T",
       "absolute temperature",
       "K"
      ],
      [
       "V_T",
       "thermal voltage ($\\approx 0.02585$ at $300\\text{ K}$)",
       "V"
      ]
     ]
    }
   ],
   "derivation": [
    "Consider a non-uniformly doped, non-degenerate n-type semiconductor in thermal equilibrium (zero bias, no light): the Fermi level $E_F$ is spatially flat and net electron current vanishes everywhere ($J_n=0$).",
    "The doping gradient produces a built-in electric field $\\mathcal{E}=-\\frac{d\\phi}{dx}=\\frac{1}{q}\\frac{dE_i}{dx}$, where $E_i(x)$ is the intrinsic energy level.",
    "From Boltzmann statistics, $n(x)=n_i\\exp\\!\\left(\\frac{E_F-E_i(x)}{k_B T}\\right)$; differentiating with respect to $x$ gives $\\frac{dn}{dx}=-\\frac{n}{k_B T}\\frac{dE_i}{dx}=-\\frac{q n\\mathcal{E}}{k_B T}$.",
    "Substitute this gradient into the total electron current equation and enforce equilibrium $J_n=0$: $0=q\\mu_n n\\mathcal{E}+q D_n\\left(-\\frac{q n\\mathcal{E}}{k_B T}\\right)$.",
    "Canceling the common factor $q n\\mathcal{E}$ directly yields $\\frac{D_n}{\\mu_n}=\\frac{k_B T}{q}$; repeating the derivation for holes gives $\\frac{D_p}{\\mu_p}=\\frac{k_B T}{q}$."
   ],
   "example": "Take lightly doped Si at $300\\text{ K}$ with $\\mu_n=1350\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$ and $\\mu_p=480\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$. (1) Thermal voltage: $V_T=k_B T/q=(1.381\\times 10^{-23}\\times 300)/(1.602\\times 10^{-19})=0.02585\\text{ V}\\approx 25.9\\text{ mV}$. (2) Diffusivities via Einstein's relation: $D_n=\\mu_n V_T=1350\\times 0.02585=34.9\\text{ cm}^2/\\text{s}$ and $D_p=\\mu_p V_T=480\\times 0.02585=12.4\\text{ cm}^2/\\text{s}$. (3) Suppose an electron profile in a field-free region drops linearly from $1.0\\times 10^{15}\\text{ cm}^{-3}$ to $0$ over $\\Delta x=10\\,\\mu\\text{m}=1.0\\times 10^{-3}\\text{ cm}$, so $dn/dx=-1.0\\times 10^{18}\\text{ cm}^{-4}$. (4) Electron diffusion current density: $J_{n,\\text{diff}}=q D_n\\frac{dn}{dx}=1.602\\times 10^{-19}\\times 34.9\\times(-1.0\\times 10^{18})=-5.59\\text{ A/cm}^2$ (electrons diffuse along $+x$, so conventional current points along $-x$).",
   "numbers": "At $300\\text{ K}$, $V_T=k_B T/q\\approx 25.85\\text{ mV}$; lightly doped Si has $D_n\\approx 35\\text{--}37\\text{ cm}^2/\\text{s}$ and $D_p\\approx 11.6\\text{--}12.4\\text{ cm}^2/\\text{s}$, falling to $D_n\\approx 2.5\\text{ cm}^2/\\text{s}$ at $10^{19}\\text{ cm}^{-3}$.",
   "history": "Adolf Fick formulated the laws of diffusion in 1855; Albert Einstein (1905) and Marian Smoluchowski (1906) proved that diffusion and mobility spring from the same thermal fluctuations in Brownian motion. William Shockley adapted the Einstein relation to semiconductor carriers in 1949, uniting drift and diffusion into modern device physics.",
   "applications": "Minority-carrier diffusion dominates forward-biased p-n diode current, bipolar transistor (BJT) base transport, subthreshold MOSFET leakage, and photocarrier collection in solar cells.",
   "misconceptions": [
    "Misconception: \"No electric field means no current can flow.\" Correction: A steep concentration gradient drives strong diffusion current even at $\\mathcal{E}=0$—for example, across the nearly field-free base of a BJT.",
    "Misconception: \"Because electrons diffuse from high to low concentration, electron diffusion current points the same way.\" Correction: Electrons carry negative charge, so conventional current points opposite to particle flow, giving $J_{n,\\text{diff}}=+q D_n\\frac{dn}{dx}$ (pointing up the gradient).",
    "Misconception: \"$D/\\mu=k_B T/q$ holds at every doping level.\" Correction: It assumes non-degenerate Boltzmann statistics; in degenerate regions (like heavily doped emitters), Pauli exclusion raises $D/\\mu$ above $k_B T/q$ via Fermi-Dirac integrals."
   ],
   "quiz": [
    {
     "q": "If electron concentration $n(x)$ decreases from left to right ($dn/dx<0$), which way do electrons diffuse and which way does $J_{n,\\text{diff}}$ point?",
     "options": [
      "Electrons diffuse right ($+x$); $J_{n,\\text{diff}}$ points right ($+x$)",
      "Electrons diffuse right ($+x$); $J_{n,\\text{diff}}$ points left ($-x$)",
      "Electrons diffuse left ($-x$); $J_{n,\\text{diff}}$ points right ($+x$)",
      "Electrons diffuse left ($-x$); $J_{n,\\text{diff}}$ points left ($-x$)"
     ],
     "answer": 1,
     "explain": "Electrons diffuse down the gradient toward $+x$; because they are negatively charged, conventional current $J_{n,\\text{diff}}=q D_n(dn/dx)<0$ points toward $-x$."
    },
    {
     "q": "Using the Einstein relation in non-degenerate Si at $300\\text{ K}$, if $\\mu_p=400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$, what is $D_p$ approximately?",
     "options": [
      "$1.03\\text{ cm}^2/\\text{s}$",
      "$10.3\\text{ cm}^2/\\text{s}$",
      "$103\\text{ cm}^2/\\text{s}$",
      "$15500\\text{ cm}^2/\\text{s}$"
     ],
     "answer": 1,
     "explain": "$D_p=\\mu_p(k_B T/q)=400\\times 0.02585\\approx 10.34\\text{ cm}^2/\\text{s}$."
    },
    {
     "q": "Under which condition does the standard Einstein relation $D/\\mu=k_B T/q$ break down?",
     "options": [
      "Lightly doped Si at $300\\text{ K}$ with a gentle gradient",
      "Moderately doped Si ($10^{16}\\text{ cm}^{-3}$) in thermal equilibrium",
      "Degenerate semiconductors ($n\\gtrsim N_c$) governed by Fermi-Dirac statistics",
      "Intrinsic Si at $300\\text{ K}$"
     ],
     "answer": 2,
     "explain": "The simple $k_B T/q$ ratio relies on Maxwell-Boltzmann statistics; degenerate carrier populations require Fermi-Dirac integrals, making $D/\\mu > k_B T/q$."
    }
   ]
  },
  "generation_recomb": {
   "summary": "Generation and recombination restore out-of-equilibrium carrier densities ($np\\neq n_i^2$) toward balance through three parallel channels: trap-assisted SRH, band-to-band radiative, and three-carrier Auger processes.",
   "analogy": "Imagine the conduction and valence bands as the second and first floors of a building: radiative recombination is jumping straight down while flashing a burst of light; SRH recombination is taking a mid-level stair landing (a trap in the bandgap) in two easy steps, fastest when the landing sits halfway; Auger recombination is jumping into a crowd so your fall energy kicks a third person higher up the stairs. The analogy stops at quantum conservation rules: crystal momentum conservation separates direct from indirect bandgaps, and generation and recombination run simultaneously at all times—only their net difference $U=R-G$ matters macroscopically.",
   "principle": [
    "Thermal equilibrium is a dynamic balance where thermal generation equals recombination ($G_0=R_0$), locking $np=n_i^2$ (textbook value $n_i\\approx 1\\times 10^{10}\\text{ cm}^{-3}$ in $300\\text{ K}$ Si; modern value $9.65\\times 10^9\\text{ cm}^{-3}$). Injecting excess carriers by light or forward bias gives $np>n_i^2$ and net recombination $U=R-G>0$, whereas depleting carriers under reverse bias yields $np<n_i^2$ and net thermal generation $U<0$ (producing leakage current). Three bulk mechanisms act in parallel, so inverse lifetimes add: $1/\\tau_{\\text{eff}}=1/\\tau_{\\text{SRH}}+1/\\tau_{\\text{rad}}+1/\\tau_{\\text{Auger}}$.",
    "Because silicon and germanium have indirect bandgaps, band-to-band transitions require a phonon to conserve crystal momentum, making radiative recombination exceedingly weak ($B\\approx 1.1\\times 10^{-14}\\text{ cm}^3/\\text{s}$ in Si versus $\\sim 10^{-10}\\text{ cm}^3/\\text{s}$ in direct-gap GaAs). At low-to-moderate doping, Shockley-Read-Hall (SRH) recombination through defect or deep-impurity levels $E_t$ (such as Au or Fe) dominates in Si, capturing an electron and hole sequentially and releasing energy as phonons. The SRH formula shows that traps near midgap ($E_t\\approx E_i$) minimize $n_1+p_1$ and act as the most efficient recombination-generation centers. Under low-level injection in n-type Si ($n\\approx N_D\\gg p,n_1,p_1$), SRH reduces simply to $U_{\\text{SRH}}\\approx\\Delta p/\\tau_{p0}$.",
    "Above $\\sim 10^{18}\\text{--}10^{19}\\text{ cm}^{-3}$ doping or under intense high-level injection, three-carrier Auger recombination takes over: the energy released by an electron-hole pair excites a third electron (eeh) or hole (ehh) deep into its band, which then thermalizes via phonons. Because three particles must meet, $U_{\\text{Auger}}=(C_n n+C_p p)(np-n_i^2)$, causing the lifetime in heavily doped n-type Si to plunge as $1/(C_n N_D^2)$. In the interactive view, sweeping the doping or injection slider reveals a flat SRH plateau at low density followed by a steep Auger cliff at high density; moving the trap-level slider $E_t$ toward $E_i$ sharply spikes the SRH rate; switching from indirect Si to direct GaAs elevates the radiative channel to dominance. These expressions assume a single non-interacting trap level, negligible excess charge stored on traps ($\\Delta n\\approx\\Delta p$), non-degenerate Boltzmann statistics, and uniform bulk material (surface recombination is treated separately via surface recombination velocity $S$)."
   ],
   "equations": [
    {
     "name": "SRH Net Recombination Rate",
     "tex": "U_{\\text{SRH}}=\\frac{np-n_i^2}{\\tau_{p0}(n+n_1)+\\tau_{n0}(p+p_1)},\\quad n_1=n_i e^{\\frac{E_t-E_i}{k_B T}},\\; p_1=n_i e^{\\frac{E_i-E_t}{k_B T}}",
     "meaning": "Steady-state net trap-assisted recombination rate; peaks when $E_t\\approx E_i$ ($n_1=p_1=n_i$). Assumes quasi-steady trap occupancy and non-degenerate Boltzmann statistics.",
     "vars": [
      [
       "U_{\\text{SRH}}",
       "net SRH recombination rate ($<0$ for net generation)",
       "cm⁻³·s⁻¹"
      ],
      [
       "\\tau_{n0}, \\tau_{p0}",
       "electron and hole SRH lifetimes $(v_{\\text{th}}\\sigma_{n,p}N_t)^{-1}$",
       "s"
      ],
      [
       "E_t",
       "trap energy level in the bandgap",
       "eV"
      ],
      [
       "n_1, p_1",
       "characteristic densities when $E_F=E_t$",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Radiative Recombination Rate",
     "tex": "U_{\\text{rad}}=B(np-n_i^2)",
     "meaning": "Net band-to-band photon-emitting recombination rate; huge in direct-bandgap materials (GaAs, GaN) and tiny in indirect-bandgap Si.",
     "vars": [
      [
       "U_{\\text{rad}}",
       "net radiative recombination rate",
       "cm⁻³·s⁻¹"
      ],
      [
       "B",
       "radiative coefficient ($\\sim 1.1\\times 10^{-14}$ in Si; $\\sim 10^{-10}$ in GaAs)",
       "cm³/s"
      ]
     ]
    },
    {
     "name": "Auger Recombination Rate",
     "tex": "U_{\\text{Auger}}=(C_n n+C_p p)(np-n_i^2)",
     "meaning": "Three-carrier recombination rate dominating at heavy doping ($\\gtrsim 10^{18}\\text{ cm}^{-3}$) or high injection; sets intrinsic efficiency limits in Si emitters and solar cells.",
     "vars": [
      [
       "U_{\\text{Auger}}",
       "net Auger recombination rate",
       "cm⁻³·s⁻¹"
      ],
      [
       "C_n, C_p",
       "eeh and ehh Auger coefficients ($\\sim 2.8\\times 10^{-31}$, $9.9\\times 10^{-32}$ in Si)",
       "cm⁶/s"
      ]
     ]
    },
    {
     "name": "Effective Bulk Minority Lifetime",
     "tex": "\\frac{1}{\\tau_{\\text{eff}}}=\\frac{1}{\\tau_{\\text{SRH}}}+\\frac{1}{\\tau_{\\text{rad}}}+\\frac{1}{\\tau_{\\text{Auger}}}",
     "meaning": "Combined bulk minority-carrier lifetime from parallel recombination channels (excluding surface recombination); the shortest single lifetime dominates.",
     "vars": [
      [
       "\\tau_{\\text{eff}}",
       "effective bulk carrier lifetime",
       "s"
      ],
      [
       "\\tau_{\\text{SRH}}, \\tau_{\\text{rad}}, \\tau_{\\text{Auger}}",
       "individual channel lifetimes",
       "s"
      ]
     ]
    }
   ],
   "derivation": [
    "For a single trap level $E_t$ with density $N_t$ and electron occupancy $f_t$, write the four transition rates: electron capture $r_1=c_n n N_t(1-f_t)$, electron emission $r_2=e_n N_t f_t$, hole capture $r_3=c_p p N_t f_t$, and hole emission $r_4=e_p N_t(1-f_t)$, where $c_{n,p}=v_{\\text{th}}\\sigma_{n,p}$.",
    "Enforce detailed balance at thermal equilibrium ($r_1=r_2$ and $r_3=r_4$) with $f_{t0}=[1+e^{(E_t-E_F)/k_B T}]^{-1}$ to obtain $e_n=c_n n_1$ and $e_p=c_p p_1$.",
    "In steady state, trap occupancy is constant, so net electron capture equals net hole capture ($r_1-r_2=r_3-r_4$), giving $f_t=\\frac{c_n n+c_p p_1}{c_n(n+n_1)+c_p(p+p_1)}$.",
    "Substitute $f_t$ back into $U_{\\text{SRH}}=r_1-r_2$ and use $n_1 p_1=n_i^2$ with $\\tau_{n0}=(c_n N_t)^{-1}$, $\\tau_{p0}=(c_p N_t)^{-1}$ to arrive at $U_{\\text{SRH}}=\\frac{np-n_i^2}{\\tau_{p0}(n+n_1)+\\tau_{n0}(p+p_1)}$.",
    "Under low-level injection in n-type material ($n\\approx N_D\\gg p,n_1,p_1$), $U_{\\text{SRH}}\\approx\\Delta p/\\tau_{p0}$; in a depleted reverse-biased region ($n,p\\ll n_i$, $E_t=E_i$), it reduces to net thermal generation $U_{\\text{SRH}}\\approx -n_i/(\\tau_{p0}+\\tau_{n0})\\equiv -n_i/\\tau_g$."
   ],
   "example": "Compare the three lifetimes in heavily doped n-type Si at $300\\text{ K}$ with $N_D=1.0\\times 10^{19}\\text{ cm}^{-3}$ under low-level injection ($\\Delta p\\ll N_D$), taking $\\tau_{p0}=10\\,\\mu\\text{s}$, $B=1.1\\times 10^{-14}\\text{ cm}^3/\\text{s}$, and $C_n=2.8\\times 10^{-31}\\text{ cm}^6/\\text{s}$. (1) SRH lifetime: $\\tau_{\\text{SRH}}\\approx\\tau_{p0}=10\\,\\mu\\text{s}$. (2) Radiative lifetime: $\\tau_{\\text{rad}}=1/(B N_D)=1/(1.1\\times 10^{-14}\\times 10^{19})=9.09\\,\\mu\\text{s}$. (3) Auger lifetime: $\\tau_{\\text{Auger}}=1/(C_n N_D^2)=1/(2.8\\times 10^{-31}\\times 10^{38})=3.57\\times 10^{-8}\\text{ s}=35.7\\text{ ns}$. (4) Effective lifetime: $\\tau_{\\text{eff}}=(10^5+1.1\\times 10^5+2.8\\times 10^7)^{-1}=35.4\\text{ ns}$. Auger accounts for over $99\\%$ of recombination in this emitter.",
   "numbers": "In $300\\text{ K}$ Si, $\\tau_{\\text{SRH}}$ spans $\\sim 1\\text{ ns}$ (Au-doped fast switches), $1\\text{--}100\\,\\mu\\text{s}$ (device-grade Si), to $>1\\text{ ms}$ (ultra-pure float-zone Si); Si $B\\approx 1.1\\times 10^{-14}\\text{ cm}^3/\\text{s}$, $C_n\\approx 2.8\\times 10^{-31}\\text{ cm}^6/\\text{s}$, $C_p\\approx 9.9\\times 10^{-32}\\text{ cm}^6/\\text{s}$; GaAs $B\\approx 1\\text{--}7\\times 10^{-10}\\text{ cm}^3/\\text{s}$.",
   "history": "William Shockley and W. T. Read Jr., and independently Robert N. Hall, published the SRH trap-recombination statistics in 1952. Building on Pierre Auger's 1925 atomic effect, Beattie & Landsberg (1959) and Dziewior & Schmid (1977) quantified semiconductor Auger recombination, defining the fundamental efficiency limits of silicon solar cells and heavily doped emitters.",
   "applications": "Radiative recombination in direct-gap semiconductors powers LEDs and diode lasers; controlled SRH lifetime killing (Au/Pt or irradiation) speeds up silicon power switches, whereas solar cells and image sensors rely on ultra-low defect density and optimized doping to suppress both SRH and Auger losses.",
   "misconceptions": [
    "Misconception: \"Silicon should emit light efficiently when forward biased, just like an LED.\" Correction: Silicon has an indirect bandgap, so its radiative coefficient $B$ is roughly four orders of magnitude smaller than GaAs; nearly all recombination energy becomes heat via SRH or Auger processes.",
    "Misconception: \"Shallow dopant levels near the band edges are the strongest SRH recombination centers.\" Correction: Carriers captured by shallow traps are almost immediately re-emitted thermally before meeting an opposite carrier; deep midgap traps ($E_t\\approx E_i$) are far more effective.",
    "Misconception: \"With almost no free carriers in a reverse-biased depletion region, SRH rate must be zero.\" Correction: When $n,p\\ll n_i$, $np-n_i^2\\approx -n_i^2<0$, turning SRH into net thermal generation ($U_{\\text{SRH}}\\approx -n_i/\\tau_g$) that feeds reverse leakage current."
   ],
   "quiz": [
    {
     "q": "Which trap energy position $E_t$ inside the silicon bandgap makes the most efficient SRH recombination-generation center?",
     "options": [
      "Right next to the conduction band edge $E_c$",
      "Right next to the valence band edge $E_v$",
      "Near the middle of the bandgap ($E_t\\approx E_i$)",
      "Above $E_c$ inside the conduction band"
     ],
     "answer": 2,
     "explain": "At $E_t\\approx E_i$, $n_1+p_1$ hits its minimum ($2n_i$), balancing electron and hole capture/emission and maximizing the SRH rate."
    },
    {
     "q": "Why does Auger recombination overpower SRH and radiative recombination in a $N_D=10^{19}\\text{ cm}^{-3}$ Si emitter?",
     "options": [
      "Heavy doping converts Si into a direct-bandgap semiconductor",
      "Auger is a three-carrier process whose lifetime falls as $1/(C_n N_D^2)$",
      "All crystal traps vanish above $10^{18}\\text{ cm}^{-3}$",
      "Photons cannot exit heavily doped Si"
     ],
     "answer": 1,
     "explain": "In heavily doped n-type Si under low injection, $\\tau_{\\text{Auger}}=1/(C_n N_D^2)$ shrinks quadratically with $N_D$, dropping to tens of nanoseconds at $10^{19}\\text{ cm}^{-3}$."
    },
    {
     "q": "Inside a reverse-biased p-n junction depletion region where $n,p\\ll n_i$, what is the sign and meaning of $U_{\\text{SRH}}=R-G$?",
     "options": [
      "Zero, because no carriers are present",
      "Positive, indicating net recombination",
      "Negative, indicating net thermal generation that drives reverse leakage current",
      "Infinite"
     ],
     "answer": 2,
     "explain": "Because $np\\ll n_i^2$, $U_{\\text{SRH}}\\approx -n_i/\\tau_g<0$: traps continuously generate electron-hole pairs that the junction field sweeps out as leakage current."
    }
   ]
  },
  "continuity": {
   "summary": "The continuity equation unifies drift, diffusion, generation, and recombination into carrier conservation, yielding the minority-carrier diffusion length $L=\\sqrt{D\\tau}$ that measures how far injected carriers travel before recombining.",
   "analogy": "Picture a thin slice of semiconductor as a café: the rate at which the headcount changes equals the net inflow through the doors (current divergence), plus anyone newly arriving inside (generation), minus anyone leaving (recombination). The diffusion length is the average depth patrons wander into the hall before exiting. This fluid analogy breaks down under high-level injection—where majority and minority carriers couple via space-charge neutrality (ambipolar transport)—and at nanoscale lengths below the mean free path, where continuum diffusion gives way to ballistic transport.",
   "principle": [
    "In any infinitesimal slice $[x,x+dx]$, the rate of change of carrier density equals the net particle inflow plus local generation minus recombination. Because hole particle flux is $F_p=+J_p/q$, net hole inflow is $-\\frac{\\partial F_p}{\\partial x}=-\\frac{1}{q}\\frac{\\partial J_p}{\\partial x}$; because electrons carry $-q$, $F_n=-J_n/q$, giving a plus sign $+\\frac{1}{q}\\frac{\\partial J_n}{\\partial x}$. Together with the drift-diffusion equations and Poisson's equation, these 1D continuity equations form the complete classical system governing semiconductor devices.",
    "In a uniformly doped, quasi-neutral region under low-level injection (e.g., $\\Delta p\\ll n_0$ in n-type bulk, so $\\tau_p$ stays constant and majority perturbations are negligible), substituting drift-diffusion current into the continuity equation gives the minority-carrier diffusion equation. With zero external generation ($G_L=0$), negligible electric field ($\\mathcal{E}\\approx 0$), and steady state ($\\partial\\Delta p/\\partial t=0$), this simplifies to $d^2\\Delta p/dx^2-\\Delta p/L_p^2=0$, where $L_p=\\sqrt{D_p\\tau_p}$ is the hole diffusion length (and $L_n=\\sqrt{D_n\\tau_n}$ for electrons). In a semi-infinite bar with excess density $\\Delta p(0)$ maintained at $x=0$, the solution decays exponentially as $\\Delta p(x)=\\Delta p(0)e^{-x/L_p}$, so $L_p$ is the characteristic distance over which excess holes fall to $1/e\\approx 36.8\\%$.",
    "In the interactive animation, raising the lifetime $\\tau$ or diffusivity $D$ slider stretches the exponential decay tail as $L=\\sqrt{D\\tau}$ grows. In the time-dependent Haynes-Shockley pulse mode, turning up the electric-field slider lets you watch all three terms act together: the pulse center drifts at $\\mu_p\\mathcal{E}$, its width spreads as $\\sqrt{4 D_p t}$, and its area shrinks as $e^{-t/\\tau_p}$. Shrinking the region-width slider $W$ well below $L_p$ (the short-base limit, $W\\ll L_p$) straightens the exponential curve into a nearly linear slope, sharpening the gradient and boosting diffusion current—the exact design principle behind thin BJT bases."
   ],
   "equations": [
    {
     "name": "1D Carrier Continuity Equations",
     "tex": "\\frac{\\partial n}{\\partial t}=\\frac{1}{q}\\frac{\\partial J_n}{\\partial x}+G_n-R_n,\\quad \\frac{\\partial p}{\\partial t}=-\\frac{1}{q}\\frac{\\partial J_p}{\\partial x}+G_p-R_p",
     "meaning": "General 1D particle-conservation laws for electrons and holes; valid without low-injection or zero-field assumptions wherever continuum transport holds.",
     "vars": [
      [
       "J_n, J_p",
       "total electron and hole current densities",
       "A/cm²"
      ],
      [
       "G_n, G_p",
       "total electron and hole generation rates",
       "cm⁻³·s⁻¹"
      ],
      [
       "R_n, R_p",
       "total electron and hole recombination rates",
       "cm⁻³·s⁻¹"
      ]
     ]
    },
    {
     "name": "Minority-Carrier Diffusion Equation (Holes in n-Type)",
     "tex": "\\frac{\\partial \\Delta p}{\\partial t}=D_p\\frac{\\partial^2 \\Delta p}{\\partial x^2}-\\mu_p\\mathcal{E}\\frac{\\partial \\Delta p}{\\partial x}-\\frac{\\Delta p}{\\tau_p}+G_L",
     "meaning": "Governs excess minority holes $\\Delta p=p-p_0$ in a uniform, quasi-neutral n-type region; assumes low-level injection ($\\Delta p\\ll n_0$), uniform $\\mathcal{E}$, and constant $D_p,\\tau_p$.",
     "vars": [
      [
       "\\Delta p",
       "excess minority hole concentration",
       "cm⁻³"
      ],
      [
       "\\tau_p",
       "minority hole lifetime",
       "s"
      ],
      [
       "G_L",
       "external (e.g., optical) generation rate",
       "cm⁻³·s⁻¹"
      ]
     ]
    },
    {
     "name": "Steady-State Decay & Diffusion Length",
     "tex": "\\Delta p(x)=\\Delta p(0)\\,e^{-x/L_p},\\quad L_p=\\sqrt{D_p\\tau_p},\\quad L_n=\\sqrt{D_n\\tau_n}",
     "meaning": "Steady-state excess profile in a semi-infinite field-free quasi-neutral region ($W\\gg L_p$, $G_L=0$); $L$ is the mean distance a minority carrier diffuses before recombining.",
     "vars": [
      [
       "L_p, L_n",
       "hole and electron diffusion lengths",
       "cm"
      ],
      [
       "\\Delta p(0)",
       "excess hole density maintained at $x=0$",
       "cm⁻³"
      ]
     ]
    }
   ],
   "derivation": [
    "Consider a slab of area $A$ and thickness $dx$; hole conservation reads $A\\,dx\\,\\frac{\\partial p}{\\partial t}=A\\left[F_p(x)-F_p(x+dx)\\right]+A\\,dx\\,(G_p-R_p)$.",
    "Expand $F_p(x+dx)\\approx F_p(x)+\\frac{\\partial F_p}{\\partial x}dx$ with $F_p=J_p/q$ and divide by $A\\,dx$ to obtain $\\frac{\\partial p}{\\partial t}=-\\frac{1}{q}\\frac{\\partial J_p}{\\partial x}+G_p-R_p$.",
    "In a uniform quasi-neutral n-type region ($p=p_0+\\Delta p$, low injection so $R_p-G_{p,\\text{th}}=\\Delta p/\\tau_p$, $G_L=0$) with $\\mathcal{E}=0$, insert $J_p=-q D_p\\frac{\\partial\\Delta p}{\\partial x}$ to get $\\frac{\\partial\\Delta p}{\\partial t}=D_p\\frac{\\partial^2\\Delta p}{\\partial x^2}-\\frac{\\Delta p}{\\tau_p}$.",
    "Set $\\frac{\\partial\\Delta p}{\\partial t}=0$ for steady state and define $L_p\\equiv\\sqrt{D_p\\tau_p}$, reducing the PDE to $\\frac{d^2\\Delta p}{dx^2}-\\frac{\\Delta p}{L_p^2}=0$.",
    "The general solution is $\\Delta p(x)=A e^{-x/L_p}+B e^{+x/L_p}$. Applying $\\Delta p(0)=\\Delta p_0$ and $\\Delta p(\\infty)=0$ forces $B=0$ and yields $\\Delta p(x)=\\Delta p(0)e^{-x/L_p}$, with boundary diffusion current $J_p(0)=-q D_p\\left.\\frac{d\\Delta p}{dx}\\right|_{x=0}=\\frac{q D_p\\Delta p(0)}{L_p}$."
   ],
   "example": "Take n-type Si at $300\\text{ K}$ with $N_D=1.0\\times 10^{16}\\text{ cm}^{-3}$, minority hole mobility $\\mu_p=400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$, and $\\tau_p=10\\,\\mu\\text{s}$. Steady injection holds $\\Delta p(0)=1.0\\times 10^{13}\\text{ cm}^{-3}$ at $x=0$ of a semi-infinite, field-free bar. (1) Check low-level injection: $10^{13}\\ll 10^{16}\\text{ cm}^{-3}$ (valid). (2) Hole diffusivity via Einstein's relation: $D_p=\\mu_p V_T=400\\times 0.02585=10.34\\text{ cm}^2/\\text{s}$. (3) Hole diffusion length: $L_p=\\sqrt{D_p\\tau_p}=\\sqrt{10.34\\times 10^{-5}}=1.017\\times 10^{-2}\\text{ cm}\\approx 102\\,\\mu\\text{m}$. (4) At $x=102\\,\\mu\\text{m}$, $\\Delta p=10^{13}e^{-1}\\approx 3.68\\times 10^{12}\\text{ cm}^{-3}$. (5) Boundary hole current density: $J_p(0)=q D_p\\Delta p(0)/L_p=(1.602\\times 10^{-19}\\times 10.34\\times 10^{13})/0.01017\\approx 1.63\\text{ mA/cm}^2$.",
   "numbers": "In device-grade Si, $L_n$ and $L_p$ typically span $10\\,\\mu\\text{m}$ to several millimeters (solar-grade wafers reach $0.5\\text{--}2\\text{ mm}$, thicker than a $150\\,\\mu\\text{m}$ wafer); heavily doped Si emitters shrink to $L<1\\,\\mu\\text{m}$ via Auger recombination, and direct-gap GaAs typically has $L\\sim 1\\text{--}10\\,\\mu\\text{m}$.",
   "history": "In 1949, William Shockley solved the minority-carrier continuity equation to derive the ideal p-n diode law and bipolar transistor gain. Between 1949 and 1951, J. R. Haynes and Shockley visually confirmed the equation by injecting minority-carrier pulses in germanium and tracking their simultaneous drift, diffusive broadening, and recombination decay.",
   "applications": "Diffusion length directly governs p-n diode reverse saturation current $J_0$, BJT base transport efficiency (requiring base width $W_B\\ll L_B$), and solar-cell quantum efficiency (requiring $L$ to exceed the optical absorption depth).",
   "misconceptions": [
    "Misconception: \"Injected minority carriers stop dead at distance $L$ and vanish beyond it.\" Correction: $L=\\sqrt{D\\tau}$ is an exponential decay length—$36.8\\%$ ($1/e$) of the excess carriers still remain at $x=L$, and about $5\\%$ survive even at $x=3L$.",
    "Misconception: \"Steady state means carrier density cannot vary with position $x$.\" Correction: Steady state only means $\\partial\\Delta p/\\partial t=0$; $\\Delta p(x)$ and $J_p(x)$ still decay with $x$ as holes recombine, while majority electron current rises to keep total current $J_n+J_p$ spatially constant.",
    "Misconception: \"The minority lifetime $\\tau_p$ in the continuity equation stays constant at any injection level.\" Correction: Linear decay $\\Delta p/\\tau_p$ assumes low-level injection ($\\Delta p\\ll n_0$); high injection requires full SRH/Auger rates and coupled ambipolar diffusion $D_a$."
   ],
   "quiz": [
    {
     "q": "In a field-free quasi-neutral n-type Si bar, if hole lifetime $\\tau_p$ increases by $4\\times$ while $D_p$ stays fixed, how does $L_p$ change?",
     "options": [
      "Increases by $4\\times$",
      "Increases by $2\\times$",
      "Decreases by $2\\times$",
      "Stays unchanged"
     ],
     "answer": 1,
     "explain": "Since $L_p=\\sqrt{D_p\\tau_p}$, quadrupling $\\tau_p$ doubles the diffusion length $L_p$."
    },
    {
     "q": "Why does the electron continuity equation have $+\\frac{1}{q}\\frac{\\partial J_n}{\\partial x}$ while the hole equation has $-\\frac{1}{q}\\frac{\\partial J_p}{\\partial x}$?",
     "options": [
      "Electrons have smaller effective mass",
      "Electrons carry negative charge $-q$, so particle flux $F_n=-J_n/q$ has the opposite sign to $F_p=+J_p/q$",
      "Electrons only drift while holes only diffuse",
      "Electron recombination rate is defined as negative"
     ],
     "answer": 1,
     "explain": "Particle conservation always enters as $-\\partial F/\\partial x$; inserting $F_p=+J_p/q$ leaves a minus sign, whereas inserting $F_n=-J_n/q$ flips it to a plus sign."
    },
    {
     "q": "In a Haynes-Shockley experiment, how does an injected minority-carrier pulse evolve over time under a uniform electric field?",
     "options": [
      "It stays narrow and constant in height",
      "It drifts at $\\mu\\mathcal{E}$, widens via diffusion ($\\propto\\sqrt{D t}$), and loses area via recombination ($\\propto e^{-t/\\tau}$)",
      "It widens due to recombination and drifts due to diffusion",
      "It moves opposite to the field and grows in area"
     ],
     "answer": 1,
     "explain": "The three terms of the continuity equation produce simultaneous drift of the pulse center, Gaussian broadening ($\\propto\\sqrt{D t}$), and exponential area decay ($e^{-t/\\tau}$)."
    }
   ]
  },
  "quasi_fermi": {
   "summary": "Quasi-Fermi levels assign separate local equilibrium yardsticks to electrons and holes out of equilibrium: their splitting quantifies how far $np$ departs from $n_i^2$, and their spatial slope is the sole driving force for net current.",
   "analogy": "Imagine a swimming pool divided by a central wall: at equilibrium a connecting valve keeps both sides at one flat water level (the single Fermi level $E_F$). When a pump or hose disturbs the pool (applied bias or light), water on each side still levels out quickly on its own, creating two distinct heights $E_{Fn}$ and $E_{Fp}$—the height difference drives overflow across the wall (recombination), while any tilt in a surface drives flow along that side (total current). The analogy breaks down under ultrafast pulses or extreme fields where hot carriers cannot even thermalize to lattice temperature $T$ within their own band, leaving no well-defined flat water level.",
   "principle": [
    "In thermal equilibrium, a single flat Fermi level $E_F$ governs both electrons and holes simultaneously, enforcing $np=n_i^2$ and zero net current. Under illumination or applied bias, the two populations fall out of equilibrium with each other ($np\\neq n_i^2$), yet a huge separation of timescales rescues statistical thermodynamics: carriers thermalize *within their own band* in $\\sim 10^{-13}\\text{--}10^{-12}\\text{ s}$, orders of magnitude faster than interband recombination ($\\sim 10^{-9}\\text{--}10^{-3}\\text{ s}$). Consequently, conduction electrons and valence holes each settle into their own internal quasi-equilibrium described by separate quasi-Fermi levels (imrefs), $E_{Fn}$ and $E_{Fp}$.",
    "Within the non-degenerate Boltzmann approximation, $n=n_i\\exp[(E_{Fn}-E_i)/(k_B T)]$ and $p=n_i\\exp[(E_i-E_{Fp})/(k_B T)]$. Multiplying them yields the generalized mass-action law: $np=n_i^2\\exp[(E_{Fn}-E_{Fp})/(k_B T)]$. Excess injection (forward bias or light) splits $E_{Fn}>E_{Fp}$ ($np>n_i^2$), reverse-bias depletion flips $E_{Fn}<E_{Fp}$ ($np<n_i^2$), and equilibrium reunites them at $E_F$. Notice the stark asymmetry between majority and minority carriers: under low-level injection in n-type Si, $n$ barely budges so $E_{Fn}$ stays practically pinned to $E_F$, whereas $p$ leaps by orders of magnitude and sends $E_{Fp}$ plunging toward $E_v$.",
    "Even more powerfully, applying the Einstein relation collapses drift and diffusion into a single unified law: $J_n=\\mu_n n\\frac{dE_{Fn}}{dx}$ and $J_p=\\mu_p p\\frac{dE_{Fp}}{dx}$. Regardless of how huge the electric field or concentration gradient may be individually, a flat $E_{Fn}$ guarantees exact drift-diffusion cancellation and zero net electron current; current flows *if and only if* a quasi-Fermi level tilts in space. Moving the bias or illumination slider in the animation splits $E_{Fn}$ and $E_{Fp}$ apart under forward bias/light (reaching $qV_a$ across an ideal junction or $qV_{\\text{oc}}$ in an open-circuit solar cell) and flips them under reverse bias, with visible slope wherever current flows; raising the temperature slider pulls both levels toward midgap $E_i$ as $n_i$ surges. Note the limits: the exponential forms require non-degenerate statistics and carrier temperature equal to lattice temperature $T$; in degenerate regimes (such as the laser population-inversion condition $E_{Fn}-E_{Fp}>E_g$), quasi-Fermi levels remain valid via Fermi-Dirac integrals."
   ],
   "equations": [
    {
     "name": "Quasi-Fermi Carrier Densities",
     "tex": "n=n_i\\exp\\!\\left(\\frac{E_{Fn}-E_i}{k_B T}\\right),\\quad p=n_i\\exp\\!\\left(\\frac{E_i-E_{Fp}}{k_B T}\\right)",
     "meaning": "Expresses non-equilibrium electron and hole concentrations via separate quasi-Fermi levels; assumes rapid intraband thermalization to lattice temperature $T$ and non-degenerate Boltzmann statistics.",
     "vars": [
      [
       "E_{Fn}, E_{Fp}",
       "electron and hole quasi-Fermi levels",
       "eV"
      ],
      [
       "E_i",
       "intrinsic energy level (tracks electrostatic potential)",
       "eV"
      ],
      [
       "n_i",
       "intrinsic carrier concentration ($\\approx 1\\times 10^{10}$ in $300\\text{ K}$ Si)",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Generalized Mass-Action Law",
     "tex": "np=n_i^2\\exp\\!\\left(\\frac{E_{Fn}-E_{Fp}}{k_B T}\\right)",
     "meaning": "Shows how the quasi-Fermi splitting $E_{Fn}-E_{Fp}$ exponentially controls the departure of $np$ from equilibrium ($E_{Fn}>E_{Fp}$ for injection, $E_{Fn}<E_{Fp}$ for depletion).",
     "vars": [
      [
       "E_{Fn}-E_{Fp}",
       "quasi-Fermi level splitting",
       "eV"
      ],
      [
       "k_B T",
       "thermal energy ($\\approx 0.02585$ at $300\\text{ K}$)",
       "eV"
      ]
     ]
    },
    {
     "name": "Unified Current from Quasi-Fermi Gradient",
     "tex": "J_n=\\mu_n n\\frac{dE_{Fn}}{dx},\\quad J_p=\\mu_p p\\frac{dE_{Fp}}{dx}",
     "meaning": "Combines drift and diffusion into one electrochemical-potential gradient; requires the non-degenerate Einstein relation and uniform temperature. Flat $E_{Fn}$ strictly implies $J_n=0$.",
     "vars": [
      [
       "J_n, J_p",
       "total electron and hole current densities (drift + diffusion)",
       "A/cm²"
      ],
      [
       "\\frac{dE_{Fn}}{dx}, \\frac{dE_{Fp}}{dx}",
       "spatial gradient of quasi-Fermi energy",
       "eV/cm (converted to J/cm)"
      ]
     ]
    }
   ],
   "derivation": [
    "Start from the electron drift-diffusion current $J_n=q\\mu_n n\\mathcal{E}+q D_n\\frac{dn}{dx}$, where the field relates to band bending via $\\mathcal{E}=-\\frac{d\\phi}{dx}=\\frac{1}{q}\\frac{dE_i}{dx}$ (with energies in joules, or $E=q\\cdot\\text{eV}$).",
    "Differentiate $n(x)=n_i\\exp\\!\\left(\\frac{E_{Fn}(x)-E_i(x)}{k_B T}\\right)$ at uniform temperature (constant $n_i$) to obtain $\\frac{dn}{dx}=\\frac{n}{k_B T}\\left(\\frac{dE_{Fn}}{dx}-\\frac{dE_i}{dx}\\right)$.",
    "Apply the non-degenerate Einstein relation $q D_n=\\mu_n k_B T$ and $\\frac{dE_i}{dx}=q\\mathcal{E}$ to rewrite the diffusion term as $q D_n\\frac{dn}{dx}=\\mu_n n\\frac{dE_{Fn}}{dx}-q\\mu_n n\\mathcal{E}$.",
    "Add the drift term $+q\\mu_n n\\mathcal{E}$; the explicit field terms cancel identically, leaving $J_n=\\mu_n n\\frac{dE_{Fn}}{dx}$.",
    "Repeating the exact steps with $p=n_i\\exp\\!\\left(\\frac{E_i-E_{Fp}}{k_B T}\\right)$ inside $J_p=q\\mu_p p\\mathcal{E}-q D_p\\frac{dp}{dx}$ likewise cancels the explicit field and gives $J_p=\\mu_p p\\frac{dE_{Fp}}{dx}$."
   ],
   "example": "Take n-type Si at $300\\text{ K}$ with $N_D=1.0\\times 10^{16}\\text{ cm}^{-3}$, textbook $n_i=1.0\\times 10^{10}\\text{ cm}^{-3}$ (the modern $9.65\\times 10^9\\text{ cm}^{-3}$ shifts levels by $<1\\text{ meV}$), and $k_B T=0.02585\\text{ eV}$. Steady illumination creates $\\Delta n=\\Delta p=1.0\\times 10^{13}\\text{ cm}^{-3}$. (1) In equilibrium, $n_0=10^{16}\\text{ cm}^{-3}$ and $p_0=10^4\\text{ cm}^{-3}$, giving $E_F-E_i=0.02585\\ln(10^6)=+0.357\\text{ eV}$. (2) Under light, $n=1.001\\times 10^{16}\\text{ cm}^{-3}$, so $E_{Fn}-E_i=0.02585\\ln(1.001\\times 10^6)=+0.3572\\text{ eV}$ (a tiny $+0.026\\text{ meV}$ shift—effectively pinned). (3) Holes surge $10^9\\times$ to $p\\approx 1.0\\times 10^{13}\\text{ cm}^{-3}$, pulling $E_{Fp}-E_i=-0.02585\\ln(10^3)=-0.179\\text{ eV}$. (4) The splitting is $E_{Fn}-E_{Fp}=0.3572-(-0.1786)=0.536\\text{ eV}$ (matching $k_B T\\ln(np/n_i^2)=0.536\\text{ eV}$), setting an ideal open-circuit voltage ceiling of $V_{\\text{oc}}\\approx 0.536\\text{ V}$.",
   "numbers": "Intraband thermalization takes $\\sim 0.1\\text{--}1\\text{ ps}$ vs. interband recombination $\\sim 1\\text{ ns--}1\\text{ ms}$; under 1-sun illumination Si solar cells reach $E_{Fn}-E_{Fp}\\approx 0.6\\text{--}0.75\\text{ eV}$; semiconductor laser optical gain requires the Bernard-Duraffourg condition $E_{Fn}-E_{Fp}>E_g$.",
   "history": "William Shockley introduced quasi-Fermi levels—playfully calling them \"imrefs\" (\"Fermi\" spelled backward)—in his 1949–1950 papers and book *Electrons and Holes in Semiconductors*. They quickly became indispensable across TCAD device simulation, the Shockley-Queisser solar efficiency limit (1961), and the Bernard-Duraffourg semiconductor laser threshold condition (1961).",
   "applications": "Quasi-Fermi levels anchor band-diagram analysis of p-n junctions and transistors, cap open-circuit voltage in solar cells, define population inversion in diode lasers, and serve as primary solution variables in numerical TCAD simulators.",
   "misconceptions": [
    "Misconception: \"Once light or bias pushes a semiconductor out of equilibrium, the Fermi-level concept becomes useless.\" Correction: While a single global $E_F$ disappears, ultrafast intraband scattering keeps electrons and holes internally thermalized, so separate $E_{Fn}$ and $E_{Fp}$ remain quantitatively accurate.",
    "Misconception: \"Under low-level illumination, $E_{Fn}$ and $E_{Fp}$ split symmetrically by equal distances from $E_F$.\" Correction: Majority density barely changes in percentage terms, pinning the majority quasi-Fermi level near $E_F$; nearly all the movement occurs in the minority quasi-Fermi level.",
    "Misconception: \"A strong electric field always drives a large net current regardless of the quasi-Fermi level.\" Correction: Inside a zero-bias p-n depletion region, built-in fields reach $10^4\\text{--}10^5\\text{ V/cm}$, yet flat $E_{Fn}=E_{Fp}=E_F$ ($dE_F/dx=0$) means huge drift and diffusion currents cancel to zero."
   ],
   "quiz": [
    {
     "q": "When n-type Si ($N_D=10^{16}\\text{ cm}^{-3}$) experiences steady low-level illumination ($\\Delta n=\\Delta p=10^{13}\\text{ cm}^{-3}$), how do $E_{Fn}$ and $E_{Fp}$ shift relative to equilibrium $E_F$?",
     "options": [
      "Both shift by equal distances in opposite directions",
      "$E_{Fn}$ barely moves while $E_{Fp}$ drops dramatically toward $E_v$",
      "$E_{Fp}$ barely moves while $E_{Fn}$ rises dramatically toward $E_c$",
      "Both remain equal to $E_F$"
     ],
     "answer": 1,
     "explain": "Majority electron density rises by only $0.1\\%$, shifting $E_{Fn}$ by just $0.026\\text{ meV}$, whereas minority hole density jumps $10^9\\times$, pulling $E_{Fp}$ down by over $0.5\\text{ eV}$."
    },
    {
     "q": "If $E_{Fn}(x)$ is spatially flat ($dE_{Fn}/dx=0$) across a region containing a strong built-in electric field, what is the net electron current density $J_n$?",
     "options": [
      "Large and purely drift",
      "Large and purely diffusion",
      "Zero, because drift and diffusion cancel each other exactly",
      "Equal to $q n_i v_{\\text{sat}}$"
     ],
     "answer": 2,
     "explain": "Because $J_n=\\mu_n n\\frac{dE_{Fn}}{dx}$, a flat $E_{Fn}$ guarantees exact cancellation between drift and diffusion, giving $J_n=0$."
    },
    {
     "q": "What does the quasi-Fermi level splitting $E_{Fn}-E_{Fp}$ directly govern in a non-degenerate semiconductor?",
     "options": [
      "The mobility ratio $\\mu_n/\\mu_p$",
      "The departure of the $np$ product from equilibrium via $np=n_i^2\\exp[(E_{Fn}-E_{Fp})/(k_B T)]$",
      "The temperature-independent intrinsic bandgap $E_g$",
      "The net ionized dopant density $N_D-N_A$"
     ],
     "answer": 1,
     "explain": "By the generalized mass-action law, $E_{Fn}-E_{Fp}$ is the thermodynamic splitting that exponentially sets $np/n_i^2$."
    }
   ]
  },
  "hall_effect": {
   "summary": "The Hall effect occurs when a perpendicular magnetic field deflects charge carriers in a current-carrying semiconductor to one side, establishing a transverse Hall electric field that directly reveals carrier polarity, concentration, and mobility.",
   "analogy": "Picture boats motoring straight down a canal when a steady crosswind pushes them toward the south bank. As boats pile up against the south bank, the water level rises there until the resulting downhill slope pushes back just hard enough to cancel the crosswind, letting incoming boats travel straight again. Where this picture breaks down is charge sign: for a fixed current and magnetic field in a semiconductor, electrons and holes are actually pushed toward the exact same edge, and it is their opposite electric charge—not opposite deflection—that flips the sign of the Hall voltage.",
   "principle": [
    "Consider a uniformly doped rectangular semiconductor bar carrying current $I_x$ along $+x$ in a uniform magnetic field $B_z$ along $+z$. Each moving carrier experiences the Lorentz force $\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$. In a p-type bar (holes of charge $+q$ drifting in $+x$), the magnetic force $-q v_{dx} B_z \\hat{y}$ pushes holes toward the $-y$ face. In an n-type bar (electrons of charge $-q$ drifting in $-x$), both the charge sign and the velocity reverse, so the magnetic force $(-q)(-|v_{dx}|\\hat{x} \\times B_z\\hat{z}) = -q|v_{dx}|B_z\\hat{y}$ pushes electrons toward the exact same $-y$ face.",
    "Charge accumulates on the $-y$ face within a dielectric relaxation time (picoseconds to nanoseconds), creating a transverse Hall electric field $E_y$ across the bar width $W$. Under open-circuit transverse boundary conditions, steady state is reached when the electric force balances the magnetic force and no net transverse current flows, giving $E_y = R_H J_x B_z$ and a measurable Hall voltage $V_H = E_y W = R_H I_x B_z / t$. Because electrons and holes deposit opposite charge on that same face, $R_H < 0$ ($V_H < 0$) identifies n-type material while $R_H > 0$ ($V_H > 0$) identifies p-type material.",
    "Moving the sliders in the interactive animation illustrates these dependencies directly: increasing magnetic field $B_z$ or drive current $I_x$ increases the deflection and scales $V_H$ linearly; reducing sample thickness $t$ raises current density $J_x = I_x/(Wt)$ and boosts $V_H$ inversely; switching between n-type and p-type keeps carriers piling onto the same edge while immediately reversing the edge polarity and voltmeter sign; raising doping $N_D$ or $N_A$ lowers the drift velocity $v_d = J/(qn)$ needed to carry the same current, shrinking $|V_H|$ inversely with carrier density.",
    "The simple single-carrier expression relies on explicit approximations: uniform doping, weak magnetic field ($\\mu B \\ll 1$), strong majority-carrier dominance ($n \\gg p$ or $p \\gg n$), and a unity Hall scattering factor ($r_H \\approx 1$). Accounting for energy-dependent scattering gives $r_H = \\langle \\tau^2 \\rangle / \\langle \\tau \\rangle^2$ ($3\\pi/8 \\approx 1.18$ for acoustic phonon scattering, up to $315\\pi/512 \\approx 1.93$ for ionized impurity scattering, and $1$ in degenerate semiconductors or the high-field limit). If you raise the temperature slider into the intrinsic regime, both electrons and holes conduct simultaneously and the two-carrier expression $R_H = r_H(p\\mu_p^2 - n\\mu_n^2)/[q(p\\mu_p + n\\mu_n)^2]$ governs the signal—causing a lightly doped p-type Si bar to flip from positive to negative $V_H$ because $\\mu_n > \\mu_p$."
   ],
   "equations": [
    {
     "name": "Steady-State Lorentz Force Balance",
     "tex": "\\mathbf{F} = q(\\mathbf{E} + \\mathbf{v}_d \\times \\mathbf{B}) = 0",
     "meaning": "In transverse open-circuit steady state, the Hall electric force cancels the magnetic Lorentz force; valid for single-carrier conduction and weak magnetic fields ($\\mu B \\ll 1$).",
     "vars": [
      [
       "\\mathbf{F}",
       "Net electromagnetic force on a carrier",
       "N"
      ],
      [
       "q",
       "Carrier charge ($+q$ for holes, $-q$ for electrons)",
       "C"
      ],
      [
       "\\mathbf{E}",
       "Internal electric field (transverse component $E_y$)",
       "V/m"
      ],
      [
       "\\mathbf{v}_d",
       "Average carrier drift velocity",
       "m/s"
      ],
      [
       "\\mathbf{B}",
       "Applied magnetic flux density",
       "T"
      ]
     ]
    },
    {
     "name": "Hall Voltage",
     "tex": "V_H = \\frac{R_H I_x B_z}{t}",
     "meaning": "Transverse Hall voltage scales linearly with current $I_x$, field $B_z$, and Hall coefficient $R_H$, and inversely with thickness $t$ (independent of width $W$ for long bars with $L \\gg W$).",
     "vars": [
      [
       "V_H",
       "Hall voltage, $V(y=0) - V(y=W)$",
       "V"
      ],
      [
       "R_H",
       "Hall coefficient",
       "cm³/C"
      ],
      [
       "I_x",
       "Longitudinal current along $x$",
       "A"
      ],
      [
       "B_z",
       "Perpendicular magnetic field along $z$",
       "T"
      ],
      [
       "t",
       "Sample thickness along the magnetic field",
       "cm"
      ]
     ]
    },
    {
     "name": "Single-Carrier Hall Coefficient",
     "tex": "R_H = -\\frac{r_H}{q n} \\quad (\\text{n-type}), \\qquad R_H = +\\frac{r_H}{q p} \\quad (\\text{p-type})",
     "meaning": "In extrinsic single-carrier material ($n \\gg p$ or $p \\gg n$), $R_H$ is inversely proportional to the majority carrier density; introductory estimates often approximate $r_H \\approx 1$.",
     "vars": [
      [
       "R_H",
       "Hall coefficient",
       "cm³/C"
      ],
      [
       "r_H",
       "Hall scattering factor $\\langle \\tau^2 \\rangle / \\langle \\tau \\rangle^2$ (typically $1\\text{–}2$)",
       "dimensionless"
      ],
      [
       "q",
       "Elementary charge, $1.602 \\times 10^{-19}$",
       "C"
      ],
      [
       "n, p",
       "Electron and hole concentrations",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Two-Carrier Hall Coefficient",
     "tex": "R_H = \\frac{r_H (p \\mu_p^2 - n \\mu_n^2)}{q (p \\mu_p + n \\mu_n)^2}",
     "meaning": "Required when electrons and holes both contribute (near-intrinsic or high-temperature regime). Mobilities enter squared, making intrinsic Si ($\\mu_n > \\mu_p$) appear n-type; assumes equal $r_H$ and $\\mu B \\ll 1$.",
     "vars": [
      [
       "n, p",
       "Electron and hole concentrations",
       "cm⁻³"
      ],
      [
       "\\mu_n, \\mu_p",
       "Electron and hole drift mobilities",
       "cm²/(V·s)"
      ],
      [
       "r_H",
       "Hall scattering factor",
       "dimensionless"
      ],
      [
       "q",
       "Elementary charge",
       "C"
      ]
     ]
    },
    {
     "name": "Hall Mobility",
     "tex": "\\mu_H = |R_H| \\sigma = r_H \\mu",
     "meaning": "Combining $R_H$ with the longitudinal conductivity $\\sigma = 1/\\rho$ yields the Hall mobility $\\mu_H$, which equals the drift mobility $\\mu$ scaled by $r_H$.",
     "vars": [
      [
       "\\mu_H",
       "Hall mobility",
       "cm²/(V·s)"
      ],
      [
       "\\sigma",
       "Electrical conductivity",
       "S/cm"
      ],
      [
       "\\mu",
       "Carrier drift mobility",
       "cm²/(V·s)"
      ],
      [
       "r_H",
       "Hall scattering factor",
       "dimensionless"
      ]
     ]
    }
   ],
   "derivation": [
    "Take a uniform n-type bar of length $L$, width $W$, and thickness $t$ carrying current $I_x$ along $+x$ (current density $J_x = I_x/(Wt)$) in a magnetic field $B_z$ along $+z$.",
    "Electrons carry charge $-q$, so to produce $+x$ conventional current they drift along $-x$ with $v_{dx} = -\\frac{J_x}{q n}$.",
    "Using $\\hat{x} \\times \\hat{z} = -\\hat{y}$, the $y$-component of the Lorentz force on an electron is $F_y = (-q)(E_y - v_{dx} B_z) = -q E_y - q |v_{dx}| B_z$.",
    "Setting $F_y = 0$ in open-circuit steady state gives the Hall field $E_y = -|v_{dx}| B_z = -\\frac{J_x B_z}{q n}$. Defining $R_H = E_y / (J_x B_z)$ yields $R_H = -\\frac{1}{qn}$ for a single relaxation time, or $R_H = -\\frac{r_H}{qn}$ after averaging over carrier energies.",
    "Integrating across the width gives $V_H = V(y=0) - V(y=W) = E_y W = R_H J_x B_z W = \\frac{R_H I_x B_z}{t}$. Pairing $|R_H|$ with longitudinal conductivity $\\sigma = q n \\mu_n$ cancels $qn$ and yields $\\mu_H = |R_H|\\sigma = r_H \\mu_n$."
   ],
   "example": "A silicon bar at $300\\text{ K}$ has length $L = 1.0\\text{ cm}$, width $W = 0.20\\text{ cm}$, and thickness $t = 50\\ \\mu\\text{m} = 5.0\\times 10^{-3}\\text{ cm}$. With $I_x = 1.0\\text{ mA}$ and $B_z = 0.50\\text{ T}$, measurements give $V_H = -6.25\\text{ mV}$ and longitudinal drop $V_x = 0.50\\text{ V}$. Assume $r_H = 1$. Step 1: Since $V_H < 0$, $R_H < 0$ and the sample is n-type. Step 2: In SI units, $R_H = \\frac{V_H t}{I_x B_z} = \\frac{(-6.25\\times 10^{-3}\\text{ V})(5.0\\times 10^{-5}\\text{ m})}{(1.0\\times 10^{-3}\\text{ A})(0.50\\text{ T})} = -6.25\\times 10^{-4}\\text{ m}^3/\\text{C} = -625\\text{ cm}^3/\\text{C}$. Step 3: $n = \\frac{1}{q |R_H|} = \\frac{1}{(1.60\\times 10^{-19}\\text{ C})(625\\text{ cm}^3/\\text{C})} = 1.0\\times 10^{16}\\text{ cm}^{-3}$. Step 4: Conductivity $\\sigma = \\frac{I_x L}{V_x W t} = \\frac{(1.0\\times 10^{-3}\\text{ A})(1.0\\text{ cm})}{(0.50\\text{ V})(0.20\\text{ cm})(5.0\\times 10^{-3}\\text{ cm})} = 2.0\\text{ S/cm}$ ($\\rho = 0.50\\ \\Omega\\cdot\\text{cm}$). Step 5: Hall mobility $\\mu_H = |R_H|\\sigma = (625\\text{ cm}^3/\\text{C})(2.0\\text{ S/cm}) = 1250\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$. Consistency check: $\\mu_H B_z = (0.125\\text{ m}^2/(\\text{V}\\cdot\\text{s}))(0.50\\text{ T}) = 0.0625 \\ll 1$, confirming the weak-field regime.",
   "numbers": "Metals such as Cu ($n \\approx 8.5\\times 10^{22}\\text{ cm}^{-3}$) have tiny $|R_H| \\sim 10^{-4}\\text{ cm}^3/\\text{C}$ and nanovolt signals, whereas doped Si ($10^{15}\\text{–}10^{18}\\text{ cm}^{-3}$) gives $|R_H| \\sim 6\\text{–}6000\\text{ cm}^3/\\text{C}$ and millivolt signals. At $300\\text{ K}$, lightly doped Si has $\\mu_n \\approx 1400$ and $\\mu_p \\approx 450\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$, while high-mobility InSb Hall sensors reach $\\mu_n \\approx 7.7\\times 10^4\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$.",
   "history": "Edwin Hall discovered the effect in thin gold leaf in 1879 while a PhD student at Johns Hopkins University—eighteen years before J. J. Thomson identified the electron. In the mid-20th century, Hall measurements became indispensable to semiconductor physics because they directly proved the positive-charge behavior of holes and, paired with the van der Pauw geometry, enabled rapid wafer-level characterization.",
   "applications": "In semiconductor R&D and fabs, Hall-effect systems routinely quantify carrier density and mobility in epitaxial and implanted layers. As magnetic sensors, semiconductor Hall elements drive brushless DC motor commutation, automotive wheel-speed and current sensing, and smartphone compasses.",
   "misconceptions": [
    "Misconception: \"Under the same current and magnetic field, electrons and holes deflect to opposite edges of the bar.\" Correction: Because both charge and drift velocity reverse between electrons and holes at fixed $I_x$, the magnetic force $q(\\mathbf{v}_d \\times \\mathbf{B})$ pushes both to the same edge; only the sign of the accumulated charge reverses $V_H$.",
    "Misconception: \"Hall measurements always return the exact dopant concentration $N_D$ or $N_A$.\" Correction: Hall measurements probe free carriers, which differ from total dopant density under freeze-out, compensation ($n \\approx N_D - N_A$), or high-temperature intrinsic excitation, and are scaled by $r_H \\neq 1$.",
    "Misconception: \"An intrinsic semiconductor has $n = p$, so its Hall voltage must be zero.\" Correction: Mobilities enter the two-carrier Hall coefficient squared ($R_H \\propto p\\mu_p^2 - n\\mu_n^2$); because $\\mu_n \\approx 3\\mu_p$ in Si, intrinsic Si exhibits a distinctly negative Hall voltage."
   ],
   "quiz": [
    {
     "q": "If you replace an n-type Si bar with a p-type Si bar while keeping current $I_x$ and magnetic field $B_z$ in the same directions, what happens to the carrier deflection side and Hall voltage polarity?",
     "options": [
      "Opposite deflection side and opposite Hall voltage polarity",
      "Same deflection side and opposite Hall voltage polarity",
      "Same deflection side and same Hall voltage polarity",
      "Opposite deflection side and same Hall voltage polarity"
     ],
     "answer": 1,
     "explain": "Keeping $I_x$ fixed reverses the drift velocity when switching from electrons to holes, and the charge sign also reverses, so $q(\\mathbf{v}_d \\times \\mathbf{B})$ points to the same edge; accumulating opposite charge there flips the sign of $V_H$."
    },
    {
     "q": "At $300\\text{ K}$ with fixed $I_x$, $B_z$, and bar dimensions, raising the donor doping of an n-type Si sample from $10^{16}\\text{ cm}^{-3}$ to $10^{17}\\text{ cm}^{-3}$ (complete ionization, single-carrier regime) changes $|V_H|$ approximately by what factor?",
     "options": [
      "Increases by 10x",
      "Remains unchanged",
      "Decreases by 10x",
      "Increases first, then decreases"
     ],
     "answer": 2,
     "explain": "In the extrinsic single-carrier regime, $|V_H| = r_H I_x B_z / (q n t)$ scales inversely with $n$. Ten times more electrons carry the same current at one-tenth the drift velocity, cutting the magnetic deflection and Hall voltage to roughly one-tenth."
    },
    {
     "q": "A lightly doped p-type Si sample ($N_A = 10^{14}\\text{ cm}^{-3}$) is heated continuously from $300\\text{ K}$ well into the intrinsic regime ($n \\approx p \\approx n_i \\gg N_A$). How does the sign of its Hall coefficient $R_H$ evolve?",
     "options": [
      "Remains positive and grows larger",
      "Remains positive and approaches zero",
      "Switches from positive to negative",
      "Switches from negative to positive"
     ],
     "answer": 2,
     "explain": "At $300\\text{ K}$ holes dominate ($R_H > 0$). Once $n_i \\gg N_A$, $n \\approx p$ and $R_H \\propto p\\mu_p^2 - n\\mu_n^2 < 0$ because $\\mu_n > \\mu_p$ in Si, so the Hall coefficient crosses zero and turns negative."
    }
   ]
  },
  "direct_indirect": {
   "summary": "In a direct-bandgap semiconductor the conduction band minimum and valence band maximum align at the same wavevector $\\mathbf{k}$, allowing fast vertical photon transitions, whereas an indirect bandgap separates them in $\\mathbf{k}$-space so optical transitions require a phonon to conserve crystal momentum.",
   "analogy": "Imagine jumping from the ground floor to an upper walkway. In a direct-bandgap crystal, the opening on the second floor sits straight overhead, so a photon acts like a vertical lift carrying an electron straight up. In an indirect-bandgap crystal, the opening is shifted far down the hallway, so the electron needs a vertical lift (photon) plus a horizontal skateboard push (phonon) at the same time. The analogy breaks down because crystal momentum $\\hbar\\mathbf{k}$ is not true mechanical momentum in vacuum—it is a Bloch-wave quasi-momentum conserved only up to a reciprocal lattice vector.",
   "principle": [
    "On a crystal's $E(\\mathbf{k})$ dispersion diagram, every interband transition must conserve both energy and crystal momentum ($\\hbar\\mathbf{k}$). When the conduction band minimum (CBM) and valence band maximum (VBM) lie at the same wavevector (usually the zone center $\\Gamma$, $\\mathbf{k} = 0$), the material has a **direct bandgap** (e.g., GaAs, InP, GaN). When they sit at different wavevectors—such as Si, whose VBM is at $\\Gamma$ while its six equivalent CBM valleys sit along $\\langle 100 \\rangle$ at $k_0 \\approx 0.85\\,(2\\pi/a)$, or Ge with CBM at the $L$ point—the material has an **indirect bandgap**.",
    "A visible or near-infrared photon carries plenty of energy ($h\\nu \\sim 1\\text{–}3\\text{ eV}$) to cross the bandgap, yet its wavevector $k_{\\text{ph}} = 2\\pi n_r / \\lambda_0 \\sim 10^7\\text{ m}^{-1}$ is roughly three orders of magnitude smaller than the Brillouin zone boundary $2\\pi/a \\sim 10^{10}\\text{ m}^{-1}$. Optical transitions on an $E$-$k$ plot are therefore virtually vertical ($\\Delta k \\approx 0$). In a direct-bandgap semiconductor, a single photon completes a first-order transition cleanly, yielding a steep absorption onset $\\alpha(h\\nu) \\propto \\sqrt{h\\nu - E_g}$ (under the parabolic-band, allowed-transition approximation, neglecting excitons) and fast radiative recombination.",
    "In an indirect-bandgap semiconductor, bridging the momentum gap $\\Delta\\mathbf{k} \\approx \\mathbf{k}_0$ near the band edge requires simultaneous interaction with a lattice vibration quantum—a phonon of energy $E_p = \\hbar\\omega_p \\sim 0.02\\text{–}0.06\\text{ eV}$ and wavevector $q_p \\sim 10^{10}\\text{ m}^{-1}$. This three-particle (electron–photon–phonon) second-order process proceeds via phonon absorption ($h\\nu \\ge E_g - E_p$) or phonon emission ($h\\nu \\ge E_g + E_p$). Because second-order probabilities are much lower, silicon's near-bandgap absorption coefficient is only $10\\text{–}10^3\\text{ cm}^{-1}$ (1–3 orders of magnitude below GaAs) and its radiative recombination coefficient $B_{\\text{rad}}$ is 4–5 orders of magnitude smaller.",
    "In the interactive animation, toggling between GaAs and Si lets you see the CBM shift away from $\\Gamma$. As you sweep photon energy $h\\nu$ across $E_g$, the direct material turns on sharply with vertical arrows and a steep square-root absorption edge, whereas the indirect material shows gentler quadratic thresholds at $E_g - E_p$ and $E_g + E_p$ bridged by slanted phonon arrows. Raising the temperature slider $T$ boosts the Bose–Einstein phonon occupation $N_p = [\\exp(E_p/k_B T) - 1]^{-1}$, visibly strengthening the phonon-absorption branch below $E_g$, which freezes out as $T \\to 0$."
   ],
   "equations": [
    {
     "name": "Energy and Crystal Momentum Conservation",
     "tex": "E_f - E_i = h\\nu \\pm E_p, \\qquad \\mathbf{k}_f - \\mathbf{k}_i = \\mathbf{k}_{\\text{ph}} \\pm \\mathbf{q}_p \\approx \\pm \\mathbf{q}_p",
     "meaning": "Interband optical transitions must satisfy both conservation laws simultaneously; direct transitions omit the phonon terms ($E_p = 0, \\mathbf{q}_p = 0$), and $k_{\\text{ph}}$ is negligible compared to Brillouin-zone wavevectors.",
     "vars": [
      [
       "E_i, E_f",
       "Initial and final electron energies",
       "eV"
      ],
      [
       "h\\nu",
       "Photon energy",
       "eV"
      ],
      [
       "E_p",
       "Phonon energy $\\hbar\\omega_p$",
       "eV"
      ],
      [
       "\\mathbf{k}_i, \\mathbf{k}_f",
       "Initial and final electron wavevectors",
       "m⁻¹"
      ],
      [
       "\\mathbf{q}_p",
       "Phonon wavevector",
       "m⁻¹"
      ]
     ]
    },
    {
     "name": "Photon vs. Zone-Boundary Wavevector Ratio",
     "tex": "\\frac{k_{\\text{ph}}}{k_{\\text{ZB}}} = \\frac{2\\pi n_r / \\lambda_0}{2\\pi / a} = \\frac{n_r a}{\\lambda_0} \\ll 1",
     "meaning": "Shows why photon momentum is negligible on an $E$-$k$ diagram: the lattice constant $a \\sim 0.5\\text{ nm}$ is three orders of magnitude smaller than the optical wavelength $\\lambda_0 \\sim 1\\ \\mu\\text{m}$.",
     "vars": [
      [
       "k_{\\text{ph}}",
       "Photon wavevector inside the semiconductor",
       "m⁻¹"
      ],
      [
       "k_{\\text{ZB}}",
       "Zone-boundary wavevector $2\\pi/a$ along $\\langle 100 \\rangle$",
       "m⁻¹"
      ],
      [
       "n_r",
       "Refractive index",
       "dimensionless"
      ],
      [
       "a",
       "Cubic lattice constant",
       "nm"
      ],
      [
       "\\lambda_0",
       "Free-space optical wavelength",
       "nm"
      ]
     ]
    },
    {
     "name": "Direct-Bandgap Absorption Coefficient",
     "tex": "\\alpha_{\\text{dir}}(h\\nu) = A (h\\nu - E_g)^{1/2} \\quad (h\\nu \\ge E_g)",
     "meaning": "Follows the square-root 3D joint density of states for dipole-allowed vertical transitions; assumes parabolic isotropic bands, constant momentum matrix element, and neglects excitons and band filling.",
     "vars": [
      [
       "\\alpha_{\\text{dir}}",
       "Direct absorption coefficient",
       "cm⁻¹"
      ],
      [
       "A",
       "Material constant depending on reduced mass and matrix element",
       "cm⁻¹·eV⁻¹/²"
      ],
      [
       "h\\nu",
       "Incident photon energy",
       "eV"
      ],
      [
       "E_g",
       "Direct bandgap energy",
       "eV"
      ]
     ]
    },
    {
     "name": "Indirect-Bandgap Absorption Coefficient",
     "tex": "\\alpha_{\\text{ind}}(h\\nu) = C \\left[ \\frac{(h\\nu - E_g + E_p)^2}{\\exp(E_p / k_B T) - 1} + \\frac{(h\\nu - E_g - E_p)^2}{1 - \\exp(-E_p / k_B T)} \\right]",
     "meaning": "The first term represents phonon absorption (active for $h\\nu \\ge E_g - E_p$, vanishing as $T \\to 0$) and the second represents phonon emission (active for $h\\nu \\ge E_g + E_p$); derived from second-order perturbation theory with parabolic bands.",
     "vars": [
      [
       "\\alpha_{\\text{ind}}",
       "Indirect absorption coefficient",
       "cm⁻¹"
      ],
      [
       "C",
       "Coupling constant for electron–photon and electron–phonon interactions",
       "cm⁻¹·eV⁻²"
      ],
      [
       "E_p",
       "Characteristic phonon energy",
       "eV"
      ],
      [
       "k_B T",
       "Thermal energy ($\\approx 0.0259\\text{ eV}$ at $300\\text{ K}$)",
       "eV"
      ]
     ]
    }
   ],
   "derivation": [
    "In a periodic crystal, Bloch's theorem labels electron states by wavevector $\\mathbf{k}$. Absorbing a photon from $|v, \\mathbf{k}_i\\rangle$ to $|c, \\mathbf{k}_f\\rangle$ enforces crystal momentum conservation $\\mathbf{k}_f = \\mathbf{k}_i + \\mathbf{k}_{\\text{ph}}$.",
    "Since a near-bandgap photon has $k_{\\text{ph}} = 2\\pi n_r/\\lambda_0 \\sim 10^7\\text{ m}^{-1} \\ll 2\\pi/a \\sim 10^{10}\\text{ m}^{-1}$, first-order optical transitions are effectively vertical ($\\mathbf{k}_f \\approx \\mathbf{k}_i$).",
    "For a direct bandgap aligned at $\\mathbf{k} = 0$, parabolic bands give $E_c(k) - E_v(k) = E_g + \\hbar^2 k^2 / (2 m_r^*)$, where $m_r^*$ is the reduced effective mass. By Fermi's golden rule, $\\alpha(h\\nu)$ tracks the 3D joint density of states $g_J(h\\nu) \\propto \\sqrt{h\\nu - E_g}$.",
    "For an indirect bandgap with CBM at $\\mathbf{k}_0 \\neq 0$, vertical transitions at $h\\nu \\approx E_g$ are forbidden. The electron must transition via a virtual intermediate state in second-order perturbation theory, exchanging a phonon of wavevector $\\mathbf{q}_p \\approx \\pm\\mathbf{k}_0$ and energy $E_p$.",
    "Because the phonon relaxes the $\\mathbf{k}$-matching constraint, all initial valence states can couple to all energy-conserving final conduction states; convolving the two square-root 3D densities of states yields the quadratic threshold $(h\\nu - E_g \\pm E_p)^2$, weighted by the phonon occupation factors $N_p$ (absorption) and $N_p + 1$ (emission)."
   ],
   "example": "Compare indirect Si ($E_g = 1.12\\text{ eV}$, $a = 0.543\\text{ nm}$, $n_r \\approx 3.5$, CBM at $k_0 \\approx 0.85\\times 2\\pi/a$) with direct GaAs ($E_g = 1.42\\text{ eV}$) at $300\\text{ K}$. Part 1 (Momentum gap): A bandgap photon in Si has $\\lambda_0 = hc/E_g = 1.240/1.12 = 1.11\\ \\mu\\text{m}$, giving an internal wavevector $k_{\\text{ph}} = 2\\pi n_r/\\lambda_0 = 2\\pi(3.5)/(1.11\\times 10^{-6}\\text{ m}) \\approx 1.98\\times 10^7\\text{ m}^{-1}$. The CBM offset is $k_0 = 0.85\\times 2\\pi/(5.43\\times 10^{-10}\\text{ m}) \\approx 9.84\\times 10^9\\text{ m}^{-1}$, so $k_0/k_{\\text{ph}} \\approx 500$—the photon supplies only $0.2\\%$ of the required momentum, proving a phonon is essential. Part 2 (Absorption depth): At $\\lambda_0 = 800\\text{ nm}$ ($h\\nu = 1.55\\text{ eV}$, above both bandgaps), $\\alpha_{\\text{GaAs}} \\approx 1.4\\times 10^4\\text{ cm}^{-1}$, so $90\\%$ absorption ($1 - e^{-\\alpha d} = 0.90$) requires $d_{90} = \\ln(10)/\\alpha \\approx 2.303/(1.4\\times 10^4\\text{ cm}^{-1}) = 1.65\\ \\mu\\text{m}$. In Si at $800\\text{ nm}$, $\\alpha_{\\text{Si}} \\approx 850\\text{ cm}^{-1}$, requiring $d_{90} = 2.303/850 = 27.1\\ \\mu\\text{m}$ ($>16\\times$ thicker), and near Si's band edge at $1000\\text{ nm}$ ($\\alpha_{\\text{Si}} \\approx 64\\text{ cm}^{-1}$), $d_{90}$ reaches $360\\ \\mu\\text{m}$.",
   "numbers": "Bandgaps at $300\\text{ K}$: direct GaAs $1.42\\text{ eV}$, InP $1.34\\text{ eV}$, GaN $3.4\\text{ eV}$; indirect Si $1.12\\text{ eV}$ (direct gap at $\\Gamma$ is $\\sim 3.4\\text{ eV}$), Ge $0.66\\text{ eV}$, 4H-SiC $3.26\\text{ eV}$. Radiative coefficient $B_{\\text{rad}}$: $\\sim 10^{-10}\\text{ cm}^3/\\text{s}$ in GaAs vs. $\\sim 10^{-14}\\text{–}10^{-15}\\text{ cm}^3/\\text{s}$ in Si.",
   "history": "Between 1954 and 1956, John Bardeen, Frank Blatt, and L. H. Hall formulated the theory of phonon-assisted indirect transitions, while G. G. Macfarlane and V. Roberts (1955) experimentally resolved the dual phonon-absorption and phonon-emission thresholds in Ge and Si. Understanding this distinction explained why silicon is an inherently poor light emitter and launched III-V direct-bandgap optoelectronics.",
   "applications": "LEDs, laser diodes, and optical communication emitters rely on direct-bandgap III-V alloys (GaAs, InP, InGaN) for high internal quantum efficiency. Conversely, silicon's weak radiative recombination yields microsecond-to-millisecond minority carrier lifetimes that benefit bipolar/power devices and crystalline Si solar cells (which use $150\\text{–}200\\ \\mu\\text{m}$ wafers with light trapping to compensate for weaker near-IR absorption).",
   "misconceptions": [
    "Misconception: \"Indirect-bandgap semiconductors cannot absorb or emit light at all.\" Correction: They do both via phonon assistance, just far more weakly near the band edge; Si photodiodes and solar cells work precisely through indirect absorption, requiring thicker absorbing regions.",
    "Misconception: \"Silicon makes a poor LED because its $1.12\\text{ eV}$ bandgap is too small.\" Correction: Bandgap size sets wavelength, not efficiency—direct-bandgap InGaAs ($E_g \\approx 0.75\\text{ eV}$) powers fiber-optic lasers. Silicon emits poorly because its indirect radiative rate loses out to non-radiative SRH and Auger recombination.",
    "Misconception: \"An indirect-bandgap semiconductor can never undergo direct optical transitions.\" Correction: Once photon energy exceeds the higher direct gap at the same $\\mathbf{k}$ (about $3.4\\text{ eV}$ in Si at $\\Gamma$), vertical direct absorption turns on strongly, absorbing UV light within tens of nanometers."
   ],
   "quiz": [
    {
     "q": "Why are pure photon-induced interband transitions essentially vertical ($\\Delta k \\approx 0$) on a semiconductor $E$-$k$ diagram?",
     "options": [
      "Photons have zero rest mass and therefore zero energy",
      "Visible/near-IR photon wavevectors are roughly three orders of magnitude smaller than the Brillouin zone width",
      "Electrons in the conduction band cannot change velocity",
      "The Pauli exclusion principle forbids horizontal transitions"
     ],
     "answer": 1,
     "explain": "A near-bandgap photon has wavevector $k_{\\text{ph}} \\sim 10^7\\text{ m}^{-1}$ compared to the Brillouin zone scale $2\\pi/a \\sim 10^{10}\\text{ m}^{-1}$, so it transfers energy without appreciable crystal momentum."
    },
    {
     "q": "Suppose indirect-bandgap Si is illuminated with sub-bandgap photons of energy $E_g - E_p < h\\nu < E_g$, and the sample is cooled from $300\\text{ K}$ toward $0\\text{ K}$. What happens to this weak absorption?",
     "options": [
      "It increases sharply because lattice scattering drops",
      "It stays constant because $E_g$ barely changes",
      "It disappears because thermal phonons required for phonon absorption freeze out",
      "It converts into a direct transition"
     ],
     "answer": 2,
     "explain": "Transitions with $h\\nu < E_g$ require absorbing an existing lattice phonon; as $T \\to 0$, the Bose–Einstein phonon occupation $N_p = [\\exp(E_p/k_B T) - 1]^{-1} \\to 0$, shutting off this channel."
    },
    {
     "q": "Why does a single-junction GaAs solar cell need only $\\sim 2\\ \\mu\\text{m}$ of absorber material, whereas a conventional crystalline Si cell uses $150\\text{–}200\\ \\mu\\text{m}$?",
     "options": [
      "GaAs has a much smaller bandgap than Si and captures more infrared light",
      "GaAs has a direct bandgap, giving 1–2 orders of magnitude higher absorption coefficient above $E_g$ than indirect Si",
      "Silicon's refractive index is too low to couple sunlight in",
      "Silicon cannot support a built-in pn-junction field"
     ],
     "answer": 1,
     "explain": "First-order vertical transitions in direct-bandgap GaAs yield $\\alpha > 10^4\\text{ cm}^{-1}$, absorbing $>90\\%$ of above-bandgap light in $\\sim 2\\ \\mu\\text{m}$, whereas indirect Si has much lower $\\alpha$ in the red and near-IR."
    }
   ]
  },
  "quantum_tunneling": {
   "summary": "Quantum tunneling is the wave-mechanical penetration of an electron through a nanometer-scale potential barrier taller than its energy, acting simultaneously as a severe leakage bottleneck in scaled MOSFETs and the enabling mechanism of Flash memory, Zener diodes, and tunnel devices.",
   "analogy": "In classical mechanics, a ball rolled toward a hill taller than its kinetic energy always stops and rolls back. In quantum mechanics, an electron behaves more like a light wave hitting a thin opaque gap (frustrated total internal reflection): inside the gap the wave amplitude decays exponentially, yet if the wall is thin enough it reaches the far side before vanishing and emerges as a weaker transmitted wave. The analogy breaks down because a classical wave splits its energy continuously, whereas an electron is indivisible—the transmission probability $T$ gives the odds that the entire electron appears on the far side, never a fraction of an electron.",
   "principle": [
    "Classically, an electron with energy $E$ below a potential barrier $U_0$ ($E < U_0$) reflects with $100\\%$ certainty. Within the single-band effective-mass approximation, however, the electron obeys the 1D time-independent Schrödinger equation $-\\frac{\\hbar^2}{2m^*}\\frac{d^2\\psi}{dx^2} + U(x)\\psi(x) = E\\psi(x)$. Inside the classically forbidden barrier ($U(x) > E$), the wavefunction decays exponentially as $\\psi(x) \\propto e^{-\\kappa x}$ with decay constant $\\kappa = \\sqrt{2m^*(U_0 - E)}/\\hbar$. When the barrier thickness $d$ shrinks to the nanometer scale—comparable to $1/\\kappa$—this evanescent tail reaches the far boundary and resumes propagating as an oscillating wave with a nonzero transmission probability $T$.",
    "For an arbitrary smoothly varying barrier $U(x)$ in the WKB approximation (slowly varying potential on the scale of the de Broglie wavelength and $T \\ll 1$), transmission is governed exponentially by the barrier area between classical turning points $x_1$ and $x_2$: $T_{\\text{WKB}} \\approx \\exp\\!\\left(-2\\int_{x_1}^{x_2}\\sqrt{\\frac{2m^*[U(x)-E]}{\\hbar^2}}\\,dx\\right)$. This exponential sensitivity makes tunneling current extraordinarily responsive to thickness $d$, barrier height $\\Phi_B$, and tunneling effective mass $m^*$—in $\\text{Si/SiO}_2$, thinning the gate oxide by just $\\sim 0.2\\text{ nm}$ (less than one atomic monolayer) raises direct-tunneling leakage by roughly an order of magnitude.",
    "Three tunneling regimes dominate semiconductor devices: (1) **Direct tunneling** across a rectangular or trapezoidal barrier at low bias ($qV_{\\text{ox}} < \\Phi_B$), which drives gate leakage in sub-$3\\text{ nm}$ $\\text{SiO}_2$ MOSFETs; (2) **Fowler–Nordheim (FN) tunneling** through a high-field triangular barrier ($qV_{\\text{ox}} > \\Phi_B$) where electrons tunnel into the oxide conduction band, obeying $J_{\\text{FN}} = A\\mathcal{E}^2\\exp(-B/\\mathcal{E})$ and powering NAND Flash program/erase; and (3) **Band-to-band tunneling (BTBT / Zener tunneling)** across a heavily doped pn junction where strong fields align valence and conduction bands across the bandgap barrier $E_g$ (Zener diodes, Esaki tunnel diodes, and TFETs).",
    "Moving the sliders in the interactive animation makes each effect unmistakable: narrowing the barrier thickness $d$ slightly lifts the evanescent tail dramatically and sends transmitted amplitude and current soaring by orders of magnitude; raising barrier height $\\Phi_B$ or effective mass $m^*$ steepens the decay constant $\\kappa$ and suppresses leakage; increasing the electric-field or bias slider tilts a rectangular barrier into a trapezoid and then a triangle, shortening the effective tunneling distance $x_2 = \\Phi_B/(q\\mathcal{E})$ as FN tunneling takes over. Unlike thermionic emission, pure tunneling has very weak intrinsic temperature dependence (entering only indirectly through $E_g(T)$ or Fermi-tail broadening), a key experimental fingerprint in device diagnostics."
   ],
   "equations": [
    {
     "name": "1D Effective-Mass Schrödinger Equation",
     "tex": "-\\frac{\\hbar^2}{2 m^*} \\frac{d^2 \\psi(x)}{dx^2} + U(x) \\psi(x) = E \\psi(x)",
     "meaning": "Governs the stationary electron wavefunction across a semiconductor barrier under the parabolic effective-mass approximation, assuming elastic (scattering-free) transport.",
     "vars": [
      [
       "\\hbar",
       "Reduced Planck constant, $1.055\\times 10^{-34}$",
       "J·s"
      ],
      [
       "m^*",
       "Tunneling effective mass inside the barrier",
       "kg"
      ],
      [
       "\\psi(x)",
       "Stationary electron wavefunction",
       "m⁻¹/²"
      ],
      [
       "U(x)",
       "Potential energy profile",
       "J or eV"
      ],
      [
       "E",
       "Incident electron energy",
       "J or eV"
      ]
     ]
    },
    {
     "name": "WKB Tunneling Transmission Probability",
     "tex": "T_{\\text{WKB}} \\approx \\exp\\!\\left( -2 \\int_{x_1}^{x_2} \\sqrt{\\frac{2 m^* [U(x) - E]}{\\hbar^2}}\\, dx \\right)",
     "meaning": "Semiclassical estimate for any 1D barrier shape, valid when $U(x)$ varies smoothly and transmission is small ($T \\ll 1$, omitting the pre-exponential factor).",
     "vars": [
      [
       "T_{\\text{WKB}}",
       "Tunneling transmission probability",
       "dimensionless"
      ],
      [
       "x_1, x_2",
       "Classical turning points where $U(x) = E$",
       "m"
      ],
      [
       "U(x) - E",
       "Local barrier height above electron energy",
       "J"
      ]
     ]
    },
    {
     "name": "Rectangular-Barrier Direct Tunneling",
     "tex": "T \\approx \\frac{16 E (U_0 - E)}{U_0^2} e^{-2 \\kappa d}, \\qquad \\kappa = \\frac{\\sqrt{2 m^* \\Phi_B}}{\\hbar}",
     "meaning": "Valid in the thick-barrier limit ($\\kappa d \\gg 1$) for a flat barrier of height $\\Phi_B = U_0 - E$ and thickness $d$, showing pure exponential decay with thickness.",
     "vars": [
      [
       "d",
       "Physical thickness of the rectangular barrier",
       "m or nm"
      ],
      [
       "\\kappa",
       "Wavefunction decay constant inside the barrier",
       "m⁻¹ or nm⁻¹"
      ],
      [
       "\\Phi_B",
       "Effective barrier height $U_0 - E$",
       "eV"
      ],
      [
       "U_0",
       "Total barrier potential height",
       "eV"
      ]
     ]
    },
    {
     "name": "Fowler–Nordheim Tunneling Current Density",
     "tex": "J_{\\text{FN}} = A \\mathcal{E}^2 \\exp\\!\\left( -\\frac{B}{\\mathcal{E}} \\right), \\qquad B = \\frac{4 \\sqrt{2 m^*} \\Phi_B^{3/2}}{3 q \\hbar}",
     "meaning": "Describes high-field triangular-barrier tunneling ($qV_{\\text{ox}} > \\Phi_B$); plotting $\\ln(J/\\mathcal{E}^2)$ vs. $1/\\mathcal{E}$ yields a straight line whose slope extracts $\\Phi_B$. Assumes $T = 0\\text{ K}$ Fermi statistics and neglects image-force barrier lowering.",
     "vars": [
      [
       "J_{\\text{FN}}",
       "Fowler–Nordheim current density",
       "A/cm²"
      ],
      [
       "\\mathcal{E}",
       "Electric field inside the barrier/oxide",
       "V/cm or MV/cm"
      ],
      [
       "A, B",
       "FN parameters determined by $m^*$ and $\\Phi_B$",
       "A/V², V/cm"
      ],
      [
       "\\Phi_B",
       "Injection interface barrier height",
       "eV"
      ]
     ]
    }
   ],
   "derivation": [
    "Inside a rectangular barrier ($0 < x < d$, $U(x) = U_0 > E$), the Schrödinger equation becomes $\\frac{d^2\\psi}{dx^2} = \\kappa^2\\psi$ with $\\kappa = \\frac{\\sqrt{2m^*(U_0-E)}}{\\hbar}$, yielding real exponentials $C e^{-\\kappa x} + D e^{+\\kappa x}$.",
    "Matching continuity of $\\psi$ and probability current ($\\frac{1}{m^*}\\frac{d\\psi}{dx}$) at $x = 0$ and $x = d$ and applying the thick-barrier limit ($\\kappa d \\gg 1$) gives $T \\approx \\frac{16E(U_0-E)}{U_0^2}e^{-2\\kappa d}$.",
    "Treating an arbitrary smoothly varying barrier $U(x)$ as a cascade of thin rectangular slices multiplies their attenuation factors into a single exponential integral, yielding the WKB formula $T_{\\text{WKB}} \\approx \\exp\\!\\left(-2\\int_{x_1}^{x_2}\\kappa(x)\\,dx\\right)$.",
    "For a high-field triangular barrier (FN tunneling), the potential profile is $U(x) - E = \\Phi_B - q\\mathcal{E}x$, with turning points $x_1 = 0$ and $x_2 = \\Phi_B/(q\\mathcal{E})$.",
    "Evaluating the integral $\\int_0^{\\Phi_B/(q\\mathcal{E})}\\sqrt{\\Phi_B - q\\mathcal{E}x}\\,dx = \\frac{2}{3q\\mathcal{E}}\\Phi_B^{3/2}$ and substituting into $T_{\\text{WKB}}$ gives $T_{\\text{FN}} \\approx \\exp\\!\\left(-\\frac{4\\sqrt{2m^*}\\Phi_B^{3/2}}{3q\\hbar\\mathcal{E}}\\right)$.",
    "Integrating this transmission probability over the incident electron supply function from the cathode yields the Fowler–Nordheim current law $J_{\\text{FN}} = A\\mathcal{E}^2\\exp(-B/\\mathcal{E})$."
   ],
   "example": "Estimate direct-tunneling transmission of Si channel electrons through an ultrathin $\\text{SiO}_2$ gate oxide at low bias, using barrier height $\\Phi_B = 3.1\\text{ eV} = 4.97\\times 10^{-19}\\text{ J}$, tunneling effective mass $m^* = 0.50\\,m_0 = 4.55\\times 10^{-31}\\text{ kg}$, and $\\hbar = 1.055\\times 10^{-34}\\text{ J}\\cdot\\text{s}$. Step 1: Decay constant $\\kappa = \\frac{\\sqrt{2m^*\\Phi_B}}{\\hbar} = \\frac{\\sqrt{2(4.55\\times 10^{-31}\\text{ kg})(4.97\\times 10^{-19}\\text{ J})}}{1.055\\times 10^{-34}\\text{ J}\\cdot\\text{s}} = \\frac{6.73\\times 10^{-25}}{1.055\\times 10^{-34}} \\approx 6.38\\times 10^9\\text{ m}^{-1} = 6.38\\text{ nm}^{-1}$, so $2\\kappa \\approx 12.76\\text{ nm}^{-1}$. Step 2: Using the WKB exponential $T \\approx e^{-2\\kappa d}$, at $d_1 = 2.0\\text{ nm}$ we get $T_1 \\approx e^{-12.76\\times 2.0} = e^{-25.51} \\approx 8.3\\times 10^{-12}$. Step 3: Halving the thickness to $d_2 = 1.0\\text{ nm}$ yields $T_2 \\approx e^{-12.76\\times 1.0} = e^{-12.76} \\approx 2.9\\times 10^{-6}$. Step 4: The ratio is $T_2/T_1 = e^{12.76} \\approx 3.5\\times 10^5$—cutting oxide thickness by $1.0\\text{ nm}$ amplifies tunneling by over 350,000 times ($\\sim 10\\times$ per $0.18\\text{ nm}$), explaining why CMOS had to adopt physically thicker high-$k$ $\\text{HfO}_2$ gate dielectrics at the $45\\text{ nm}$ node.",
   "numbers": "For $\\text{Si/SiO}_2$, $\\Phi_B \\approx 3.1\\text{ eV}$ and $\\kappa \\approx 6.4\\text{ nm}^{-1}$; direct-tunneling gate leakage exceeds $1\\text{–}100\\text{ A/cm}^2$ once $t_{\\text{ox}} < 1.5\\text{ nm}$. NAND Flash FN programming typically operates at oxide fields of $8\\text{–}12\\text{ MV/cm}$ across $7\\text{–}9\\text{ nm}$ tunnel oxides.",
   "history": "In 1928, George Gamow (and independently Ronald Gurney and Edward Condon) explained nuclear alpha decay via tunneling, while Ralph Fowler and Lothar Nordheim explained cold field emission from metals in the same year. Clarence Zener proposed interband tunneling in 1934, and Leo Esaki's 1957 tunnel diode in heavily doped Ge (1973 Nobel Prize) transformed tunneling into an engineered semiconductor device mechanism.",
   "applications": "Advanced logic MOSFETs deploy high-$k$/metal-gate stacks to keep gate dielectrics physically thick and suppress unwanted direct tunneling. Meanwhile, engineered tunneling drives NAND Flash program/erase (FN tunneling), Zener voltage references (BTBT), low-resistance ohmic contacts to heavily doped semiconductors, and magnetic tunnel junctions (MTJs) in MRAM.",
   "misconceptions": [
    "Misconception: \"A tunneling electron temporarily borrows energy to hop over the top of the barrier and pays it back afterward.\" Correction: In stationary elastic tunneling, electron energy $E$ is conserved throughout; the electron penetrates through the classically forbidden region as an exponentially decaying matter wave rather than climbing over the barrier.",
    "Misconception: \"Heating a device makes pure quantum tunneling shoot up exponentially, just like thermionic emission.\" Correction: The tunneling probability itself contains no explicit temperature factor; weak temperature sensitivity is in fact a primary diagnostic separating tunneling leakage from thermally activated leakage.",
    "Misconception: \"High-$k$ dielectrics like $\\text{HfO}_2$ cut gate leakage because they present a taller energy barrier than $\\text{SiO}_2$.\" Correction: $\\text{HfO}_2$ actually has a lower conduction-band offset to Si ($\\sim 1.5\\text{–}2.0\\text{ eV}$ vs. $3.1\\text{ eV}$ for $\\text{SiO}_2$); it slashes leakage because its high permittivity ($\\varepsilon_r \\approx 20\\text{–}25$ vs. $3.9$) allows a much larger physical thickness $d$ for the same capacitance (EOT), winning decisively in the exponent $e^{-2\\kappa d}$."
   ],
   "quiz": [
    {
     "q": "Holding barrier height $\\Phi_B$ and effective mass $m^*$ constant in the thick rectangular-barrier limit, if you cut barrier thickness $d$ in half ($d \\to d/2$), how does the leading exponential factor $T_0 = e^{-2\\kappa d}$ change?",
     "options": [
      "Doubles to $2 T_0$",
      "Increases dramatically to $\\sqrt{T_0}$",
      "Drops to $T_0 / 2$",
      "Remains unchanged"
     ],
     "answer": 1,
     "explain": "Halving $d$ turns $e^{-2\\kappa d}$ into $e^{-\\kappa d} = \\sqrt{T_0}$. Because $T_0 \\ll 1$ (e.g., $10^{-12}$), taking the square root ($10^{-6}$) increases transmission by many orders of magnitude."
    },
    {
     "q": "What is the classic experimental signature used to distinguish quantum tunneling current from thermionic emission or thermal generation current in a diode or gate oxide?",
     "options": [
      "Temperature dependence: tunneling is nearly temperature-insensitive, whereas thermionic current grows exponentially with $T$",
      "Illumination dependence: tunneling occurs only under light",
      "Magnetic-field dependence: tunneling scales linearly with $B$",
      "Frequency dependence: tunneling cannot occur under DC bias"
     ],
     "answer": 0,
     "explain": "Thermionic currents contain the Boltzmann factor $\\exp(-\\Phi_B/k_B T)$ and vary steeply with temperature, whereas pure tunneling probability has no explicit $T$ dependence and shifts only weakly via $E_g(T)$."
    },
    {
     "q": "Why did replacing ultrathin $\\text{SiO}_2$ with high-$k$ $\\text{HfO}_2$ at the 45 nm CMOS node dramatically reduce direct-tunneling gate leakage?",
     "options": [
      "$\\text{HfO}_2$ has double the barrier height of $\\text{SiO}_2$",
      "Its higher dielectric constant lets engineers use a much thicker physical film $d$ for the same gate capacitance (EOT), suppressing $e^{-2\\kappa d}$ by orders of magnitude",
      "$\\text{HfO}_2$ prevents electron wavefunctions from entering the dielectric",
      "It increases the kinetic energy of channel electrons"
     ],
     "answer": 1,
     "explain": "Since gate capacitance scales as $C = \\varepsilon_0\\varepsilon_r/d$, a higher $\\varepsilon_r$ permits a proportionally larger physical thickness $d$ at fixed EOT; despite a lower barrier height, the larger $d$ reduces $\\exp(-2\\kappa d)$ by orders of magnitude."
    }
   ]
  },
  "pn_equilibrium": {
   "summary": "When P-type and N-type semiconductors meet with zero applied bias, carrier diffusion and drift reach dynamic equilibrium, creating a depletion region of fixed space charge and a built-in potential $V_{bi}$ that prevents net current.",
   "analogy": "Imagine removing a divider between a tank of red dye (holes) and a tank of blue dye (electrons): each diffuses into the other side, but every mobile carrier leaves behind a lattice-locked footprint of opposite charge (an ionized dopant) that builds an electrostatic hill opposing further diffusion until the push back matches the urge to diffuse. The analogy breaks in two key ways: dye diffusion creates no long-range electric field governed by Poisson's equation, and thermal equilibrium is not static—it is a continual, equal two-way exchange of energetic majority carriers diffusing over the barrier and minority carriers drifting back down it.",
   "principle": [
    "In thermal equilibrium (zero bias, dark, uniform temperature), the Fermi level $E_F$ must be flat throughout the crystal. Because $E_F$ lies near the valence band $E_V$ in isolated P-type Si and near the conduction band $E_C$ in N-type Si, electrons diffuse from N to P and holes from P to N upon joining, recombining near the interface and uncovering immobile negative acceptors ($N_A^-$) on the P side and positive donors ($N_D^+$) on the N side.",
    "This dipole layer of uncovered ions sets up a built-in electric field $E(x)$ pointing from N to P, bending the energy bands upward from N to P by the built-in potential $V_{bi}$. At every point, the drift current driven by $E(x)$ exactly cancels the diffusion current driven by concentration gradients ($J_n = 0$ and $J_p = 0$ separately), yielding zero net terminal current. For silicon at $300\\text{ K}$ ($E_g = 1.12\\text{ eV}$), $V_{bi}$ typically lies in the $0.6\\text{–}0.9\\text{ V}$ range.",
    "Analytical solutions rely on four textbook approximations: an abrupt (step) metallurgical junction, the depletion approximation (negligible mobile carriers inside $[-x_p, x_n]$ and strict charge neutrality outside), complete dopant ionization, and non-degenerate Boltzmann statistics. Under these assumptions, space charge forms two rectangular blocks, $E(x)$ is triangular with its peak $|E_{\\max}|$ right at $x=0$, and the electrostatic potential consists of two smoothly joined parabolas.",
    "Moving the interactive sliders reveals these dependencies directly: raising $N_A$ or $N_D$ increases $V_{bi}$ only logarithmically while shrinking the depletion width $W$ and boosting $|E_{\\max}|$; making the junction one-sided ($N_A \\gg N_D$) forces the depletion layer almost entirely into the lightly doped side to satisfy $N_A x_p = N_D x_n$; and raising temperature $T$ drives $n_i$ up exponentially, pulling $V_{bi}$ down and flattening the band bending."
   ],
   "equations": [
    {
     "name": "Built-in potential",
     "tex": "V_{bi} = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)",
     "meaning": "Electrostatic potential barrier across the junction at equilibrium; valid for non-degenerate doping (Boltzmann statistics) with full ionization, independent of the junction grading profile.",
     "vars": [
      [
       "V_{bi}",
       "Built-in potential",
       "V"
      ],
      [
       "V_T",
       "Thermal voltage $k_B T / q$ (25.85 mV at 300 K)",
       "V"
      ],
      [
       "N_A",
       "P-side acceptor concentration",
       "cm⁻³"
      ],
      [
       "N_D",
       "N-side donor concentration",
       "cm⁻³"
      ],
      [
       "n_i",
       "Intrinsic carrier concentration (Si 300 K: 1×10¹⁰ textbook, 9.65×10⁹ modern)",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Depletion charge neutrality",
     "tex": "N_A x_p = N_D x_n",
     "meaning": "Total uncovered negative charge on the P side equals total positive charge on the N side; shows that depletion penetrates deeper into the more lightly doped side ($x_p/x_n = N_D/N_A$) under the abrupt depletion approximation.",
     "vars": [
      [
       "x_p",
       "P-side depletion width",
       "cm"
      ],
      [
       "x_n",
       "N-side depletion width",
       "cm"
      ],
      [
       "N_A",
       "P-side acceptor concentration",
       "cm⁻³"
      ],
      [
       "N_D",
       "N-side donor concentration",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Total depletion width",
     "tex": "W = x_p + x_n = \\sqrt{\\frac{2 \\varepsilon_s V_{bi}}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)}",
     "meaning": "Zero-bias depletion width of an abrupt junction; for a one-sided $p^+n$ junction ($N_A \\gg N_D$), simplifies to $W \\approx \\sqrt{2\\varepsilon_s V_{bi}/(q N_D)}$, controlled by the lighter doping.",
     "vars": [
      [
       "W",
       "Total depletion width",
       "cm"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor permittivity $\\varepsilon_r \\varepsilon_0$ (1.036×10⁻¹² for Si)",
       "F/cm"
      ],
      [
       "q",
       "Elementary charge 1.602×10⁻¹⁹",
       "C"
      ]
     ]
    },
    {
     "name": "Peak electric field",
     "tex": "|E_{\\max}| = \\frac{q N_A x_p}{\\varepsilon_s} = \\frac{q N_D x_n}{\\varepsilon_s} = \\frac{2 V_{bi}}{W}",
     "meaning": "Maximum electric field magnitude at $x = 0$ for the triangular field profile; because the average field is half the peak, $V_{bi} = \\frac{1}{2}|E_{\\max}| W$.",
     "vars": [
      [
       "|E_{\\max}|",
       "Peak electric field at metallurgical junction",
       "V/cm"
      ],
      [
       "V_{bi}",
       "Built-in potential",
       "V"
      ],
      [
       "W",
       "Total depletion width",
       "cm"
      ]
     ]
    }
   ],
   "derivation": [
    "At thermal equilibrium, net electron current vanishes: $J_n = q \\mu_n n E + q D_n \\frac{dn}{dx} = 0$.",
    "Apply the Einstein relation $D_n/\\mu_n = k_B T / q = V_T$ and $E = -d\\psi/dx$ to separate variables: $\\frac{d\\psi}{dx} = V_T \\frac{1}{n}\\frac{dn}{dx}$.",
    "Integrate from the neutral P side ($n_{p0} = n_i^2/N_A$) to the neutral N side ($n_{n0} = N_D$) to obtain $V_{bi} = \\psi_n - \\psi_p = V_T \\ln\\left(\\frac{N_A N_D}{n_i^2}\\right)$.",
    "Under the abrupt depletion approximation, Poisson's equation reads $\\frac{dE}{dx} = -\\frac{q N_A}{\\varepsilon_s}$ for $-x_p < x < 0$ and $\\frac{dE}{dx} = \\frac{q N_D}{\\varepsilon_s}$ for $0 < x < x_n$.",
    "Integrate with boundary conditions $E(-x_p) = E(x_n) = 0$ to obtain linear fields on both sides; matching $E(0)$ yields $N_A x_p = N_D x_n$ and $|E_{\\max}| = q N_A x_p / \\varepsilon_s$.",
    "The potential drop across the junction equals the area of the triangular field: $V_{bi} = -\\int_{-x_p}^{x_n} E(x)\\,dx = \\frac{1}{2}|E_{\\max}| W$.",
    "Substitute $x_p = W \\frac{N_D}{N_A + N_D}$ into $|E_{\\max}| = q N_A x_p / \\varepsilon_s$ and solve with $V_{bi} = \\frac{1}{2}|E_{\\max}| W$ to get $W = \\sqrt{\\frac{2\\varepsilon_s V_{bi}}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)}$."
   ],
   "example": "Take an abrupt Si PN junction at $300\\text{ K}$ with $N_A = 10^{17}\\text{ cm}^{-3}$, $N_D = 10^{16}\\text{ cm}^{-3}$, $n_i = 1.0\\times 10^{10}\\text{ cm}^{-3}$, $\\varepsilon_s = 11.7 \\times 8.854\\times 10^{-14} = 1.036\\times 10^{-12}\\text{ F/cm}$, and $V_T = 0.02585\\text{ V}$. First, $V_{bi} = 0.02585\\ln(10^{17}\\times 10^{16}/10^{20}) = 0.02585 \\times 29.934 = 0.774\\text{ V}$ (using the modern $n_i = 9.65\\times 10^9\\text{ cm}^{-3}$ gives $0.776\\text{ V}$, only $2\\text{ mV}$ higher). Second, $\\frac{1}{N_A} + \\frac{1}{N_D} = 1.1\\times 10^{-16}\\text{ cm}^3$, so $W = \\sqrt{\\frac{2\\times 1.036\\times 10^{-12}\\times 0.774}{1.602\\times 10^{-19}} \\times 1.1\\times 10^{-16}} = \\sqrt{1.101\\times 10^{-9}} = 3.32\\times 10^{-5}\\text{ cm} = 0.332\\ \\mu\\text{m}$. Third, $x_p = 332\\text{ nm}\\times (1/11) = 30.2\\text{ nm}$ and $x_n = 332\\text{ nm}\\times (10/11) = 301.8\\text{ nm}$, so $91\\%$ of the depletion region sits in the lightly doped N side. Finally, $|E_{\\max}| = 2 V_{bi}/W = 2\\times 0.774 / (3.32\\times 10^{-5}) = 4.67\\times 10^4\\text{ V/cm} \\approx 46.7\\text{ kV/cm}$.",
   "numbers": "Si at 300 K: $V_{bi} \\approx 0.6\\text{–}0.9\\text{ V}$; equilibrium depletion width $W \\approx 0.05\\text{–}2\\ \\mu\\text{m}$ (for $10^{18}\\text{–}10^{15}\\text{ cm}^{-3}$ doping); zero-bias peak field $|E_{\\max}| \\approx 10^4\\text{–}10^5\\text{ V/cm}$.",
   "history": "Russell Ohl at Bell Labs accidentally discovered the first silicon p–n junction and its photovoltaic effect in a cracked silicon ingot in 1940. In 1949, William Shockley published his landmark Bell System Technical Journal paper establishing the quantitative theory of the depletion layer and built-in potential, laying the foundation for modern semiconductor device physics.",
   "applications": "The built-in field separates photogenerated electron–hole pairs without an external battery in solar cells and photodiodes, and forms the basic junction-isolation and source/drain structures in CMOS integrated circuits.",
   "misconceptions": [
    "Misconception: \"A voltmeter connected across an open-circuited PN junction reads $V_{bi} \\approx 0.77\\text{ V}$.\" Correction: It reads exactly $0\\text{ V}$. The metal–semiconductor contact potentials around the closed loop cancel $V_{bi}$ identically; otherwise an equilibrium diode would act as a perpetual-motion battery, violating the second law of thermodynamics.",
    "Misconception: \"The depletion region contains literally zero mobile carriers.\" Correction: That is an idealization of the depletion approximation. Real junctions have Debye-length ($L_D$) transition tails at the edges and a tiny carrier density ($n = p = n_i$ at the crossing point) inside.",
    "Misconception: \"The more heavily doped side has a wider depletion layer because it holds more charge.\" Correction: The opposite is true. Equal uncovered charge on both sides ($N_A x_p = N_D x_n$) means the heavily doped side supplies the needed charge within a thin slice, pushing most of the depletion region into the lightly doped side."
   ],
   "quiz": [
    {
     "q": "For an abrupt Si PN junction with $N_A = 10^{18}\\text{ cm}^{-3}$ and $N_D = 10^{15}\\text{ cm}^{-3}$, what is the equilibrium ratio $x_n / x_p$?",
     "options": [
      "1000",
      "1",
      "0.001",
      "About 31.6"
     ],
     "answer": 0,
     "explain": "Charge neutrality requires $N_A x_p = N_D x_n$, giving $x_n / x_p = N_A / N_D = 10^{18}/10^{15} = 1000$; depletion sits almost entirely in the lightly doped N side."
    },
    {
     "q": "If a Si PN junction with fixed doping is heated from $300\\text{ K}$ to $400\\text{ K}$, what happens to $V_{bi}$?",
     "options": [
      "It increases significantly because $V_T = k_B T / q$ grows",
      "It decreases significantly because $n_i$ rises exponentially, overwhelming the linear rise in $V_T$",
      "It stays constant because $N_A$ and $N_D$ do not change",
      "It first rises and then falls"
     ],
     "answer": 1,
     "explain": "Although $V_T$ increases linearly with $T$, $n_i^2 \\propto T^3 \\exp(-E_g/k_B T)$ grows exponentially, shrinking $\\ln(N_A N_D/n_i^2)$ much faster so $V_{bi}$ drops at roughly $-1.5$ to $-2\\text{ mV/K}$."
    },
    {
     "q": "Under the abrupt depletion approximation at equilibrium, which statement about the electric field and potential is correct?",
     "options": [
      "The electric field is uniform throughout the depletion region",
      "The electric field is zero at $x = 0$ and peaks at the depletion edges",
      "The electric field peaks at $x = 0$, and the potential forms two joined parabolas across the depletion region",
      "Increasing both $N_A$ and $N_D$ by $10\\times$ lowers the peak electric field"
     ],
     "answer": 2,
     "explain": "Integrating constant space-charge blocks once gives a triangular field peaking at $x=0$, and integrating twice gives piecewise-parabolic potential; higher doping narrows $W$ and raises $|E_{\\max}| = 2V_{bi}/W$."
    }
   ]
  },
  "pn_iv": {
   "summary": "Applying bias alters the PN junction barrier height and upsets the drift–diffusion balance, driving exponential minority-carrier injection and the rectifying Shockley ideal $I\\text{–}V$ characteristic.",
   "analogy": "Picture a PN junction as a one-way floodgate: at equilibrium its crest holds back nearly all the water (majority carriers), while forward bias lowers the crest by $V_a$ so exponentially more energetic carriers spill over; reverse bias raises the crest even higher, shutting off forward flow and leaving only a tiny trickle from the opposite side. Where the analogy breaks is that forward current is not simply ballistic spillover over a barrier—its actual rate-limiting step is how fast injected minority carriers diffuse and recombine inside the neutral regions, which is why $I_S$ depends on diffusion lengths $L_p, L_n$ and lifetimes $\\tau_p, \\tau_n$.",
   "principle": [
    "When a voltage $V_a$ is applied to the P side relative to the N side, the much lower resistance of the neutral regions means nearly all of $V_a$ drops across the depletion region, changing the barrier height to $V_{bi} - V_a$ and splitting the Fermi level into quasi-Fermi levels separated by $E_{Fn} - E_{Fp} = q V_a$. Forward bias ($V_a > 0$) lowers the barrier and injects majority carriers across the junction as excess minority carriers; reverse bias ($V_a < 0$) raises the barrier and widens the depletion region, choking off injection and leaving only thermally generated minority carriers diffusing from the neutral regions to be swept across as a tiny saturation current $-I_S$.",
    "Under Boltzmann statistics and low-level injection (excess minority density far below majority doping, e.g., $\\Delta p_n \\ll N_D$), the minority-carrier densities at the depletion edges obey the law of the junction: $p_n(x_n) = p_{n0} e^{V_a/V_T}$ and $n_p(-x_p) = n_{p0} e^{V_a/V_T}$. Assuming negligible recombination/generation inside the depletion region, zero electric field in the neutral regions, and long neutral bases ($W_n \\gg L_p, W_p \\gg L_n$), excess minority carriers decay exponentially with distance: $\\Delta p_n(x) = \\Delta p_n(x_n) e^{-(x-x_n)/L_p}$.",
    "Summing the hole diffusion current at $x_n$ and the electron diffusion current at $-x_p$ yields the Shockley ideal diode equation $I = I_S (e^{V_a/V_T} - 1)$. In a one-sided $p^+n$ diode ($N_A \\gg N_D$), hole injection into the lightly doped N side overwhelms electron injection into the $p^+$ side, so $I_S$ is governed almost entirely by $D_p/(L_p N_D)$.",
    "Adjusting the interactive controls illustrates these effects clearly: increasing forward bias $V_a$ lowers the barrier and pushes minority concentrations and current up by a factor of 10 every $\\approx 59.5\\text{ mV}$ ($60\\text{ mV/dec}$) at $300\\text{ K}$; raising temperature $T$ boosts $I_S \\propto n_i^2$ sharply (roughly doubling every $5\\text{–}10\\text{ K}$ in Si), shifting the constant-current turn-on voltage left by $\\approx -2\\text{ mV/K}$; and raising the lighter-side doping lowers $I_S$, nudging the turn-on curve slightly to the right."
   ],
   "equations": [
    {
     "name": "Law of the junction",
     "tex": "p_n(x_n) = p_{n0} e^{V_a / V_T}, \\quad n_p(-x_p) = n_{p0} e^{V_a / V_T}",
     "meaning": "Minority-carrier boundary concentrations at the depletion edges under bias $V_a$; requires Boltzmann statistics, low-level injection ($p_n(x_n) \\ll N_D$), and flat quasi-Fermi levels across the depletion region.",
     "vars": [
      [
       "p_n(x_n)",
       "Hole density at N-side depletion edge",
       "cm⁻³"
      ],
      [
       "p_{n0}",
       "Equilibrium hole density $n_i^2/N_D$ in N region",
       "cm⁻³"
      ],
      [
       "V_a",
       "Applied bias voltage (positive for forward)",
       "V"
      ],
      [
       "V_T",
       "Thermal voltage $k_B T / q$",
       "V"
      ]
     ]
    },
    {
     "name": "Shockley ideal diode equation",
     "tex": "I = I_S \\left(e^{V_a / V_T} - 1\\right)",
     "meaning": "Ideal rectifying $I\\text{–}V$ law; assumes abrupt junction, low-level injection, no depletion-region recombination/generation, pure minority diffusion in neutral regions, and zero series resistance.",
     "vars": [
      [
       "I",
       "Total diode current",
       "A"
      ],
      [
       "I_S",
       "Reverse saturation current",
       "A"
      ],
      [
       "V_a",
       "Applied bias voltage",
       "V"
      ],
      [
       "V_T",
       "Thermal voltage (25.85 mV at 300 K)",
       "V"
      ]
     ]
    },
    {
     "name": "Long-base saturation current",
     "tex": "I_S = q A n_i^2 \\left(\\frac{D_p}{L_p N_D} + \\frac{D_n}{L_n N_A}\\right)",
     "meaning": "Sets the current scale; because $I_S \\propto n_i^2$, wide-bandgap semiconductors (SiC, GaN) have far smaller $I_S$ and higher turn-on voltages. For short bases ($W'_n \\ll L_p$), replace $L_p$ with neutral width $W'_n$.",
     "vars": [
      [
       "A",
       "Junction cross-sectional area",
       "cm²"
      ],
      [
       "D_p, D_n",
       "Hole and electron diffusion coefficients",
       "cm²/s"
      ],
      [
       "L_p, L_n",
       "Minority-carrier diffusion lengths",
       "cm"
      ],
      [
       "N_D, N_A",
       "N-side and P-side doping concentrations",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "Minority diffusion length",
     "tex": "L_p = \\sqrt{D_p \\tau_p}, \\quad L_n = \\sqrt{D_n \\tau_n}",
     "meaning": "Average distance a minority carrier diffuses before recombining; longer lifetime flattens the concentration profile, reducing the gradient and thus lowering ideal $I_S$.",
     "vars": [
      [
       "L_p, L_n",
       "Minority diffusion lengths",
       "cm"
      ],
      [
       "\\tau_p, \\tau_n",
       "Minority-carrier lifetimes",
       "s"
      ]
     ]
    }
   ],
   "derivation": [
    "Assuming flat quasi-Fermi levels $E_{Fn}, E_{Fp}$ across the depletion region, the carrier product obeys $p n = n_i^2 e^{V_a/V_T}$.",
    "Under low-level injection, majority density at the N-side edge remains $n_n(x_n) \\approx N_D$, yielding the law of the junction $p_n(x_n) = (n_i^2/N_D)e^{V_a/V_T} = p_{n0}e^{V_a/V_T}$, and similarly $n_p(-x_p) = n_{p0}e^{V_a/V_T}$.",
    "In the field-free quasi-neutral N region ($x \\ge x_n$), steady-state continuity reduces to the diffusion equation $D_p \\frac{d^2\\Delta p_n}{dx^2} - \\frac{\\Delta p_n}{\\tau_p} = 0$, where $\\Delta p_n(x) = p_n(x) - p_{n0}$.",
    "With $L_p = \\sqrt{D_p \\tau_p}$ and the long-base condition $\\Delta p_n(\\infty) = 0$, the solution decays exponentially: $\\Delta p_n(x) = p_{n0}(e^{V_a/V_T} - 1)e^{-(x-x_n)/L_p}$.",
    "Differentiating at $x = x_n$ gives the injected hole diffusion current density $J_p(x_n) = -q D_p \\left.\\frac{d\\Delta p_n}{dx}\\right|_{x_n} = \\frac{q D_p p_{n0}}{L_p}(e^{V_a/V_T} - 1)$.",
    "By symmetry, the electron diffusion current density at the P-side edge is $J_n(-x_p) = \\frac{q D_n n_{p0}}{L_n}(e^{V_a/V_T} - 1)$.",
    "Neglecting recombination/generation inside the depletion region makes both currents constant across it, so $I = A[J_p(x_n) + J_n(-x_p)] = I_S(e^{V_a/V_T} - 1)$, with $p_{n0} = n_i^2/N_D$ and $n_{p0} = n_i^2/N_A$."
   ],
   "example": "Consider a long-base Si $p^+n$ diode at $300\\text{ K}$ with $A = 10^{-4}\\text{ cm}^2$, $N_A = 10^{18}\\text{ cm}^{-3} \\gg N_D = 10^{16}\\text{ cm}^{-3}$, $n_i = 1.0\\times 10^{10}\\text{ cm}^{-3}$, $D_p = 12\\text{ cm}^2/\\text{s}$, $\\tau_p = 1.0\\ \\mu\\text{s}$, and $V_T = 0.02585\\text{ V}$. First, $L_p = \\sqrt{12\\times 10^{-6}} = 3.46\\times 10^{-3}\\text{ cm} = 34.6\\ \\mu\\text{m}$. Since $N_A \\gg N_D$, hole injection provides $>97\\%$ of the current: $I_S \\approx q A n_i^2 \\frac{D_p}{L_p N_D} = (1.602\\times 10^{-19})(10^{-4})(10^{20}) \\frac{12}{3.464\\times 10^{-3}\\times 10^{16}} = 5.55\\times 10^{-16}\\text{ A} = 0.555\\text{ fA}$. At $V_a = 0.60\\text{ V}$, $e^{V_a/V_T} = e^{23.211} = 1.203\\times 10^{10}$, giving $I = 5.55\\times 10^{-16}\\times 1.203\\times 10^{10} = 6.68\\ \\mu\\text{A}$ (here $p_n(x_n) = 1.20\\times 10^{14}\\text{ cm}^{-3} \\ll N_D$, confirming low-level injection). Raising $V_a$ by $60\\text{ mV}$ to $0.66\\text{ V}$ increases $I$ by $10.2\\times$ to $68.0\\ \\mu\\text{A}$. Under $-5\\text{ V}$ reverse bias, the ideal formula predicts $-0.555\\text{ fA}$ (real Si diodes leak much more due to depletion-region generation).",
   "numbers": "Si at 300 K: ideal $I_S \\sim 10^{-16}\\text{–}10^{-12}\\text{ A}$; typical forward drop $V_F \\approx 0.6\\text{–}0.75\\text{ V}$; ideal slope $2.303 V_T \\approx 59.5\\text{ mV/dec}$; constant-current tempco $\\approx -2\\text{ mV/K}$.",
   "history": "In 1949, William Shockley coupled Boltzmann boundary conditions with minority-carrier diffusion continuity equations to derive the ideal diode equation. It provided the first quantitative explanation of semiconductor rectification and immediately underpinned the physics of the bipolar junction transistor (BJT).",
   "applications": "Used in power rectification, signal detection, clamping, and ESD protection, while the highly linear $-2\\text{ mV/K}$ forward voltage drift serves as the sensing core of integrated temperature sensors and bandgap voltage references.",
   "misconceptions": [
    "Misconception: \"A silicon diode blocks all current below $0.7\\text{ V}$ and snaps on at $0.7\\text{ V}$.\" Correction: The Shockley curve is a smooth exponential with no hard threshold; \"$0.7\\text{ V}$\" simply marks where the $10\\times$-per-$60\\text{ mV}$ rise becomes visible on a linear milliampere scale.",
    "Misconception: \"Reverse saturation current $I_S$ consists of majority carriers forced backward by the reverse voltage.\" Correction: It comes from thermally generated minority carriers diffusing from the neutral regions to the depletion edges and being swept across, making $I_S$ nearly voltage-independent but extremely sensitive to temperature and bandgap.",
    "Misconception: \"Applying $V_a > V_{bi}$ inverts the barrier and keeps current growing exponentially.\" Correction: High-level injection and ohmic series resistance $R_s$ take over well before $V_a$ reaches $V_{bi}$, so the internal junction voltage always stays below $V_{bi}$."
   ],
   "quiz": [
    {
     "q": "For an ideal Si diode in forward bias ($V_a \\gg V_T$) at $300\\text{ K}$, roughly how much must $V_a$ increase to raise the current by a factor of 100?",
     "options": [
      "About 60 mV",
      "About 120 mV",
      "About 26 mV",
      "About 700 mV"
     ],
     "answer": 1,
     "explain": "At $300\\text{ K}$, $2.303 V_T \\approx 59.5\\text{ mV}$ per decade of current, so two decades ($100\\times$) require roughly $119\\text{ mV} \\approx 120\\text{ mV}$."
    },
    {
     "q": "In a long-base one-sided $p^+n$ diode ($N_A \\gg N_D$), if the lighter N-side doping $N_D$ is increased by $10\\times$ (ignoring mobility/lifetime changes), how does ideal $I_S$ change?",
     "options": [
      "Increases by 10×",
      "Decreases by 10×",
      "Remains unchanged",
      "Decreases by 100×"
     ],
     "answer": 1,
     "explain": "In a $p^+n$ diode, $I_S \\approx q A n_i^2 D_p / (L_p N_D)$; increasing $N_D$ by $10\\times$ cuts the equilibrium minority density $p_{n0} = n_i^2/N_D$ by $10\\times$, lowering $I_S$ by $10\\times$."
    },
    {
     "q": "At a fixed forward current $I_F$, heating a silicon diode from $300\\text{ K}$ to $350\\text{ K}$ causes its forward voltage $V_F$ to:",
     "options": [
      "Increase by about 100 mV",
      "Decrease by about 100 mV",
      "Remain constant",
      "Drop first and then rise"
     ],
     "answer": 1,
     "explain": "Higher temperature increases $I_S \\propto n_i^2$ exponentially, so maintaining constant current requires a lower $V_F$—roughly $-2\\text{ mV/K}$, or about $-100\\text{ mV}$ for a $50\\text{ K}$ rise."
    }
   ]
  },
  "pn_nonideal": {
   "summary": "Real silicon diodes deviate from the ideal Shockley law at low forward bias, high forward bias, and reverse bias due to space-charge-region recombination/generation, high-level injection, and series resistance.",
   "analogy": "If the ideal diode is a straight highway, a real diode hits roadwork at both ends: at low forward bias, mid-gap traps inside the depletion region act like potholes that divert carriers before they reach the neutral road (halving the semilog slope to $n \\approx 2$); at high current, traffic congestion (high-level injection) and tollbooth queues (series resistance $R_s$) bend the curve downward. The analogy misses reverse bias, where those same depletion-region traps flip into springs generating leakage carriers—the wider the depletion region, the more springs turn on.",
   "principle": [
    "Plotting $\\ln I$ versus $V_a$ for a real silicon diode reveals four distinct forward regimes: space-charge-region (SCR) recombination at low bias, ideal diffusion at intermediate bias, high-level injection at high bias, and ohmic series-resistance roll-off at the top end. Compact engineering models often capture the first three locally with an ideality factor $n \\in [1, 2]$ and lump ohmic drop into $R_s$: $I = I_0[\\exp((V_a - I R_s)/(n V_T)) - 1]$.",
    "At low forward bias, minority injection into the neutral regions is still tiny, yet inside the depletion region electrons and holes cross at comparable densities ($n \\approx p \\approx n_i e^{V_a/(2V_T)}$), maximizing Shockley–Read–Hall (SRH) recombination through mid-gap traps ($E_t \\approx E_i$). Sah–Noyce–Shockley (SNS) theory gives $I_{\\text{rec}} \\propto e^{V_a/(2V_T)}$, i.e., $n = 2$ ($\\approx 119\\text{ mV/dec}$ at $300\\text{ K}$). Because $I_{\\text{rec}} \\propto n_i$ whereas $I_{\\text{diff}} \\propto n_i^2$, silicon's relatively small room-temperature $n_i$ makes $I_{\\text{rec}}$ dominate at low forward bias—and under reverse bias, the same SRH traps emit electron–hole pairs across the depleted volume, giving $I_{\\text{gen}} = q A n_i W(V_R)/\\tau_g$ orders of magnitude above ideal $I_S$ and growing smoothly as $\\sqrt{V_{bi} + V_R}$.",
    "When forward bias rises until injected minority density rivals or exceeds the lighter-side doping ($\\Delta p_n \\gtrsim N_D$), quasi-neutrality forces majority carriers to increase in lockstep ($n_n \\approx p_n$). Plugging $n_n \\approx p_n$ into $p n = n_i^2 e^{V_a/V_T}$ gives $p_n \\approx n_i e^{V_a/(2V_T)}$, bending the slope back toward $n \\to 2$ (high-level injection). At still higher current, the ohmic voltage drop $I R_s$ across neutral bulk regions and contacts leaves only $V_j = V_a - I R_s$ across the junction, causing the semilog curve to droop sharply.",
    "Tweaking the interactive sliders isolates each non-ideality: shortening the SCR lifetime $\\tau_0$ lifts both the low-bias $n=2$ shoulder and reverse leakage while pushing the crossover to $n=1$ to higher voltage; raising $R_s$ bends the upper end of the curve over sooner; lowering $N_D$ triggers high-level injection earlier; and raising temperature boosts $I_{\\text{diff}} \\propto n_i^2$ faster than $I_{\\text{rec}} \\propto n_i$, widening the ideal $n \\approx 1$ window."
   ],
   "equations": [
    {
     "name": "Non-ideal diode equation with series resistance",
     "tex": "I = I_0 \\left[\\exp\\left(\\frac{V_a - I R_s}{n V_T}\\right) - 1\\right]",
     "meaning": "Engineering compact form using a local ideality factor $n \\in [1, 2]$ and lumped series resistance $R_s$ (neglecting conductivity modulation of bulk resistance at extreme injection).",
     "vars": [
      [
       "I_0",
       "Effective saturation prefactor",
       "A"
      ],
      [
       "n",
       "Ideality factor (1 for diffusion, ~2 for SCR recombination or high injection)",
       "1 (dimensionless)"
      ],
      [
       "R_s",
       "Series resistance",
       "Ω"
      ],
      [
       "V_a",
       "Applied terminal voltage",
       "V"
      ]
     ]
    },
    {
     "name": "SCR recombination current (forward)",
     "tex": "I_{\\text{rec}} \\approx \\frac{q A n_i W}{2 \\tau_0} e^{V_a / (2 V_T)}",
     "meaning": "Sah–Noyce–Shockley approximation assuming single mid-gap SRH traps ($E_t \\approx E_i$), $\\tau_n \\approx \\tau_p = \\tau_0$, and $V_a \\gg 2 V_T$; explains the low-bias $n = 2$ slope.",
     "vars": [
      [
       "I_{\\text{rec}}",
       "SCR recombination current",
       "A"
      ],
      [
       "W",
       "Depletion width at bias $V_a$",
       "cm"
      ],
      [
       "\\tau_0",
       "Effective SCR recombination lifetime",
       "s"
      ],
      [
       "n_i",
       "Intrinsic carrier concentration",
       "cm⁻³"
      ]
     ]
    },
    {
     "name": "SCR generation current (reverse)",
     "tex": "I_{\\text{gen}} = \\frac{q A n_i W(V_R)}{\\tau_g}",
     "meaning": "Under reverse bias ($n, p \\ll n_i$), traps inside the SCR thermally generate electron–hole pairs swept out by the field; scales with $W(V_R) \\propto \\sqrt{V_{bi}+V_R}$ rather than saturating flat.",
     "vars": [
      [
       "I_{\\text{gen}}",
       "Reverse generation leakage current",
       "A"
      ],
      [
       "W(V_R)",
       "Depletion width at reverse bias $V_R$",
       "cm"
      ],
      [
       "\\tau_g",
       "Effective generation lifetime ($\\approx 2\\tau_0$ for mid-gap traps)",
       "s"
      ]
     ]
    },
    {
     "name": "High-level injection scaling",
     "tex": "p_n(x_n) \\approx n_n(x_n) \\approx n_i e^{V_a / (2 V_T)} \\implies I \\propto e^{V_a / (2 V_T)}",
     "meaning": "Once excess minority density exceeds background doping ($\\Delta p_n \\gg N_D$), quasi-neutrality forces $n \\approx p$, shifting the exponential slope from $V_T$ to $2 V_T$ ($n \\to 2$).",
     "vars": [
      [
       "p_n(x_n)",
       "Hole density at N-side edge",
       "cm⁻³"
      ],
      [
       "n_n(x_n)",
       "Electron density at N-side edge",
       "cm⁻³"
      ],
      [
       "V_a",
       "Internal junction forward voltage",
       "V"
      ]
     ]
    }
   ],
   "derivation": [
    "Start from the steady-state Shockley–Read–Hall (SRH) net recombination rate: $U = \\frac{p n - n_i^2}{\\tau_p (n + n_1) + \\tau_n (p + p_1)}$.",
    "Take the most active mid-gap traps ($E_t = E_i$, so $n_1 = p_1 = n_i$) with $\\tau_n = \\tau_p = \\tau_0$, and substitute $p n = n_i^2 e^{V_a/V_T}$ inside the SCR: $U = \\frac{n_i^2(e^{V_a/V_T} - 1)}{\\tau_0(n + p + 2 n_i)}$.",
    "Under forward bias ($V_a \\gg 2 V_T$), the denominator is minimized where $n = p = n_i e^{V_a/(2V_T)}$, giving a sharp recombination peak $U_{\\max} \\approx \\frac{n_i}{2\\tau_0} e^{V_a/(2V_T)}$.",
    "Integrating $U(x)$ across the depletion width $W$ yields $I_{\\text{rec}} = q A \\int_{-x_p}^{x_n} U(x)\\,dx \\approx \\frac{q A n_i W}{2\\tau_0} e^{V_a/(2V_T)}$, establishing the $n = 2$ slope.",
    "Under reverse bias ($V_a \\ll -V_T$), carriers are swept out ($n, p \\ll n_i$), reducing $U$ to a uniform generation rate $U \\approx -\\frac{n_i}{2\\tau_0} = -\\frac{n_i}{\\tau_g}$, whose integral gives $I_{\\text{gen}} = \\frac{q A n_i W(V_R)}{\\tau_g}$.",
    "At high forward bias, enforcing $n_n \\approx p_n$ in $p n = n_i^2 e^{V_a/V_T}$ gives $p_n \\approx n_i e^{V_a/(2V_T)}$, and replacing $V_a$ with internal junction voltage $V_j = V_a - I R_s$ completes all four regimes."
   ],
   "example": "Consider a $300\\text{ K}$ Si diode with ideal diffusion $I_S = 1.0\\times 10^{-15}\\text{ A}$, SCR recombination prefactor $I_{R0} = \\frac{q A n_i W}{2\\tau_0} = 1.0\\times 10^{-10}\\text{ A}$, series resistance $R_s = 10\\ \\Omega$, and $V_T = 0.02585\\text{ V}$. At low bias $V_a = 0.30\\text{ V}$, $I_{\\text{diff}} = 10^{-15} e^{11.605} = 0.11\\text{ nA}$ while $I_{\\text{rec}} = 10^{-10} e^{5.803} = 33.1\\text{ nA}$—recombination dominates by $300\\times$ ($n \\approx 2$). The two terms cross at $V_c = 2 V_T \\ln(I_{R0}/I_S) = 2\\times 0.02585\\times\\ln(10^5) = 0.595\\text{ V}$. By $V_a = 0.70\\text{ V}$, $I_{\\text{diff}} = 0.576\\text{ mA}$ exceeds $I_{\\text{rec}} = 0.076\\text{ mA}$ by $7.6\\times$ ($n \\approx 1$, with negligible $I R_s \\approx 6\\text{ mV}$). At $I = 50\\text{ mA}$, however, $I R_s = 0.050\\times 10 = 0.50\\text{ V}$, raising the terminal voltage to $V_a \\approx 0.815 + 0.50 = 1.32\\text{ V}$—nearly $40\\%$ of the applied voltage is lost across $R_s$, visibly bending the $\\ln I\\text{–}V$ curve downward.",
   "numbers": "Si at 300 K: low-bias $n \\approx 1.8\\text{–}2.0$, mid-bias $n \\approx 1.0\\text{–}1.2$; reverse generation leakage typically $10^3\\text{–}10^6\\times$ larger than ideal $I_S$ (nA vs. fA); typical $R_s \\sim 1\\text{–}20\\ \\Omega$ (signal diodes), $0.01\\text{–}0.1\\ \\Omega$ (power diodes).",
   "history": "In 1957, C. T. Sah, R. N. Noyce, and W. Shockley published their landmark Proc. IRE paper incorporating SRH trap-assisted recombination and generation inside the depletion region, resolving why silicon diodes showed $n \\approx 2$ slopes and much higher reverse leakage than ideal theory; Webster (1954) and Fletcher (1957) similarly elucidated high-level injection.",
   "applications": "Suppressing SCR traps ($n=2$ recombination and dark current) while minimizing $R_s$ is central to achieving high fill factor in solar cells, high internal quantum efficiency in LEDs, and low noise in photodiodes.",
   "misconceptions": [
    "Misconception: \"Measuring $n \\approx 1.6$ in a silicon diode disproves the Shockley equation.\" Correction: An intermediate $n$ simply reflects the smooth sum of the $n=2$ SCR recombination current and the $n=1$ ideal diffusion current in their crossover region.",
    "Misconception: \"Below breakdown, a real silicon diode's reverse leakage should stay perfectly flat.\" Correction: Only ideal diffusion saturation is flat; room-temperature Si leakage is dominated by SCR generation, which rises with $W(V_R) \\propto \\sqrt{V_{bi}+V_R}$.",
    "Misconception: \"Series resistance $R_s$ comes only from bond wires and external pins.\" Correction: Neutral lightly doped semiconductor bulk regions and ohmic contacts often dominate $R_s$, which is why power diodes and LEDs carefully engineer epitaxial thickness and doping."
   ],
   "quiz": [
    {
     "q": "As forward bias is swept from very low voltage to high current on a $\\log_{10} I$ vs. $V_a$ plot of a real silicon diode, what is the typical progression of the local ideality factor $n$?",
     "options": [
      "Constant at 1 throughout",
      "Starts near 1, shifts to 2, then bends from $R_s$",
      "Starts near 2 (SCR recombination), transitions to ~1 (ideal diffusion), then moves toward 2 (high injection) before rolling off due to $R_s$",
      "Starts above 2 and drops below 1"
     ],
     "answer": 2,
     "explain": "SCR recombination dominates at low forward bias ($n \\approx 2$), ideal diffusion takes over at mid bias ($n \\approx 1$), and high-level injection ($n \\to 2$) plus $I R_s$ roll-off appear at high current."
    },
    {
     "q": "Why is reverse-bias SCR generation current $I_{\\text{gen}}$ typically orders of magnitude larger than ideal diffusion saturation current $I_S$ in silicon at $300\\text{ K}$?",
     "options": [
      "Because $I_{\\text{gen}} \\propto n_i$ whereas $I_S \\propto n_i^2$, and Si has a small room-temperature $n_i$",
      "Because silicon has a narrower bandgap than germanium",
      "Because $R_s$ becomes negative in reverse bias",
      "Because carrier mobility is higher inside the depletion region"
     ],
     "answer": 0,
     "explain": "With $n_i \\approx 10^{10}\\text{ cm}^{-3} \\ll N_D$, the $n_i$-proportional SCR generation term overwhelms the $n_i^2/N_D$-proportional ideal diffusion term by many orders of magnitude."
    },
    {
     "q": "In the high-level injection regime ($\\Delta p_n \\gg N_D$) with negligible $R_s$, how does forward diode current scale with voltage?",
     "options": [
      "$I \\propto e^{V_a / V_T}$",
      "$I \\propto e^{V_a / (2 V_T)}$",
      "$I \\propto V_a^2$",
      "Independent of $V_a$"
     ],
     "answer": 1,
     "explain": "Quasi-neutrality enforces $n_n \\approx p_n$, so $p n = n_i^2 e^{V_a/V_T}$ gives $p_n \\approx n_i e^{V_a/(2V_T)}$, shifting the slope to $I \\propto e^{V_a/(2V_T)}$ ($n \\to 2$)."
    }
   ]
  },
  "junction_cap": {
   "summary": "A PN junction stores AC charge through two distinct mechanisms: depletion-width modulation giving junction capacitance $C_j$ (dominant in reverse bias) and neutral-region minority-carrier storage giving diffusion capacitance $C_d$ (dominant in forward bias).",
   "analogy": "Junction capacitance $C_j$ behaves like a parallel-plate capacitor whose plate spacing grows as reverse voltage widens the insulating depletion gap, lowering capacitance; diffusion capacitance $C_d$ is like water temporarily held in a canal—the larger the forward flow, the more stored water must be drained before the valve can shut. The analogy breaks because $C_j$ adds or removes fixed ionized dopants at the depletion edges rather than surface charge on metal plates, and the stored minority carriers behind $C_d$ continually recombine along the way—so during a low-frequency AC cycle in a long diode, only half the naive quasi-static charge derivative $dQ_p/dV$ returns to the junction.",
   "principle": [
    "Under AC or switching signals, a PN junction exhibits strong bias-dependent charge storage in addition to rectification. The first mechanism is junction (depletion) capacitance $C_j = dQ_{\\text{dep}}/dV_R$: a small voltage change $\\delta V_a$ shifts the depletion edges by $\\delta W$, uncovering or covering equal and opposite sheets of ionized dopants. Within the depletion approximation, this matches a parallel-plate capacitor of gap $W(V_a)$ and permittivity $\\varepsilon_s$: $C_j = \\varepsilon_s A / W(V_a)$. For an abrupt junction, $W \\propto (V_{bi} - V_a)^{1/2}$, giving $C_j = C_{j0}(1 - V_a/V_{bi})^{-m}$ with grading exponent $m = 1/2$ ($m = 1/3$ for a linearly graded junction).",
    "Plotting $1/C_j^2$ against reverse voltage $V_R = -V_a$ for a one-sided abrupt $p^+n$ diode produces the linear Mott–Schottky relation $1/C_j^2 = 2(V_{bi} + V_R)/(q\\varepsilon_s A^2 N_D)$. The slope yields the lighter-side doping $N_D$ (and even non-uniform doping profiles $N(W)$ point by point), while extrapolating to $1/C_j^2 = 0$ extracts the built-in potential $V_{bi}$.",
    "The second mechanism is diffusion capacitance $C_d$, arising from excess minority-carrier charge $Q_p = \\tau_p I_F$ stored in the neutral regions under forward bias. Negligible in reverse bias, it dominates once the diode conducts. Solving the small-signal AC diffusion equation ($\\tilde{v} \\ll V_T$, low injection, long base $W_n \\gg L_p$) gives the exact admittance $Y(\\omega) = g_d\\sqrt{1 + j\\omega\\tau_p} + j\\omega C_j$. Expanding for low frequencies ($\\omega\\tau_p \\ll 1$) via $\\sqrt{1 + j\\omega\\tau_p} \\approx 1 + j\\omega\\tau_p/2$ yields $C_d = g_d \\tau_p / 2 = \\tau_p I_F / (2 V_T)$. In a short-base diode ($W_n \\ll L_p$), the transit time $\\tau_t = W_n^2/(2D_p)$ replaces lifetime and $C_d = (W_n^2 / 3 D_p) g_d$.",
    "Moving the interactive bias and lifetime knobs shows the contrast vividly: sweeping into reverse bias widens $W$, lowers $C_j$ smoothly, and traces a straight $1/C_j^2\\text{–}V_R$ line; sweeping into forward conduction makes $C_d$ explode exponentially with $I_F$ until it exceeds $C_j$ by two to three orders of magnitude; and increasing $\\tau_p$ scales up forward $C_d$ proportionally while leaving reverse $C_j$ completely untouched."
   ],
   "equations": [
    {
     "name": "Junction (depletion) capacitance",
     "tex": "C_j(V_a) = \\frac{\\varepsilon_s A}{W(V_a)} = \\frac{C_{j0}}{\\left(1 - V_a / V_{bi}\\right)^m}",
     "meaning": "Dominant capacitance in reverse and weak forward bias under the depletion approximation; $m = 1/2$ for abrupt junctions and $m = 1/3$ for linearly graded junctions (the formula breaks down as $V_a \\to V_{bi}$ where mobile carriers flood the SCR).",
     "vars": [
      [
       "C_j",
       "Junction (depletion) capacitance",
       "F"
      ],
      [
       "C_{j0}",
       "Zero-bias junction capacitance $\\varepsilon_s A / W_0$",
       "F"
      ],
      [
       "m",
       "Grading coefficient (1/2 abrupt, 1/3 graded)",
       "1 (dimensionless)"
      ],
      [
       "W(V_a)",
       "Depletion width at bias $V_a$",
       "cm"
      ]
     ]
    },
    {
     "name": "Mott–Schottky $C\\text{–}V$ relation (one-sided $p^+n$)",
     "tex": "\\frac{1}{C_j^2} = \\frac{2\\left(V_{bi} - V_a\\right)}{q \\varepsilon_s A^2 N_D}",
     "meaning": "Linear relation between $1/C_j^2$ and reverse bias $V_R = -V_a$: slope extracts $N_D$ and intercept extracts $V_{bi}$; assumes $N_A \\gg N_D$, abrupt junction, and low deep-trap density.",
     "vars": [
      [
       "C_j",
       "Junction capacitance",
       "F"
      ],
      [
       "N_D",
       "Lighter N-side donor concentration",
       "cm⁻³"
      ],
      [
       "A",
       "Junction area",
       "cm²"
      ],
      [
       "V_{bi}",
       "Built-in potential",
       "V"
      ]
     ]
    },
    {
     "name": "Low-frequency diffusion capacitance (long-base $p^+n$)",
     "tex": "C_d = \\frac{g_d \\tau_p}{2} = \\frac{\\tau_p I_F}{2 V_T}",
     "meaning": "Small-signal minority-storage capacitance under forward bias; valid for long bases ($W_n \\gg L_p$), low injection, and $\\omega\\tau_p \\ll 1$. The factor of $1/2$ reflects AC diffusion phase lag rather than naive $dQ_p/dV$.",
     "vars": [
      [
       "C_d",
       "Low-frequency diffusion capacitance",
       "F"
      ],
      [
       "g_d",
       "Small-signal conductance $I_F / V_T$",
       "S"
      ],
      [
       "\\tau_p",
       "Minority hole lifetime in N region",
       "s"
      ],
      [
       "I_F",
       "DC forward current",
       "A"
      ]
     ]
    },
    {
     "name": "Total small-signal admittance (long-base $p^+n$)",
     "tex": "Y(\\omega) = g_d \\sqrt{1 + j\\omega \\tau_p} + j\\omega C_j",
     "meaning": "Exact small-signal response across frequency; at high frequency ($\\omega\\tau_p \\gg 1$), diffusion conductance grows as $\\sqrt{\\omega}$ while effective $C_d$ rolls off as $1/\\sqrt{\\omega}$.",
     "vars": [
      [
       "Y(\\omega)",
       "Total small-signal complex admittance",
       "S"
      ],
      [
       "\\omega",
       "Angular frequency $2\\pi f$",
       "rad/s"
      ],
      [
       "g_d",
       "Low-frequency conductance",
       "S"
      ],
      [
       "C_j",
       "Junction capacitance",
       "F"
      ]
     ]
    }
   ],
   "derivation": [
    "For a one-sided abrupt $p^+n$ junction at bias $V_a$, $W(V_a) = \\sqrt{\\frac{2\\varepsilon_s(V_{bi}-V_a)}{q N_D}}$ and uncovered N-side charge is $Q_{\\text{dep}} = q A N_D W(V_a)$.",
    "Differentiating with respect to reverse voltage $V_R = -V_a$ yields $C_j = \\frac{dQ_{\\text{dep}}}{dV_R} = q A N_D \\frac{dW}{dV_R} = \\frac{\\varepsilon_s A}{W(V_a)} = A\\sqrt{\\frac{q\\varepsilon_s N_D}{2(V_{bi}-V_a)}}$.",
    "Squaring and inverting immediately produces the $C\\text{–}V$ profiling equation $\\frac{1}{C_j^2} = \\frac{2(V_{bi} - V_a)}{q\\varepsilon_s A^2 N_D}$.",
    "For forward-bias diffusion capacitance, superimpose a small AC signal $\\tilde{v} e^{j\\omega t}$ ($\\tilde{v} \\ll V_T$) on DC bias $V_0$; linearizing the law of the junction gives boundary perturbation $\\tilde{p}(0) \\approx p_n(0)(\\tilde{v}/V_T)$.",
    "Substitute the AC phasor into the N-side hole continuity equation $j\\omega\\tilde{p} = D_p \\frac{d^2\\tilde{p}}{dx^2} - \\frac{\\tilde{p}}{\\tau_p}$, defining the complex diffusion length $L_p^* = \\frac{L_p}{\\sqrt{1 + j\\omega\\tau_p}}$.",
    "The resulting AC hole current is $\\tilde{I} = q A (D_p / L_p^*)\\tilde{p}(0) = g_d\\sqrt{1 + j\\omega\\tau_p}\\,\\tilde{v}$, giving diffusion admittance $Y_d(\\omega) = g_d\\sqrt{1 + j\\omega\\tau_p}$.",
    "Expanding for $\\omega\\tau_p \\ll 1$ gives $\\sqrt{1 + j\\omega\\tau_p} \\approx 1 + j\\omega\\tau_p/2$, so comparing with $Y_d = g_d + j\\omega C_d$ yields $C_d = \\frac{g_d \\tau_p}{2} = \\frac{\\tau_p I_F}{2 V_T}$."
   ],
   "example": "Take a one-sided abrupt Si $p^+n$ diode at $300\\text{ K}$ with $A = 10^{-4}\\text{ cm}^2$, $N_A = 10^{18}\\text{ cm}^{-3}$, $N_D = 10^{16}\\text{ cm}^{-3}$, $n_i = 1.0\\times 10^{10}\\text{ cm}^{-3}$, $\\varepsilon_s = 1.036\\times 10^{-12}\\text{ F/cm}$, and $\\tau_p = 100\\text{ ns}$. First, $V_{bi} = 0.02585\\ln(10^{34}/10^{20}) = 0.833\\text{ V}$. Second, zero-bias junction capacitance is $C_{j0} = A\\sqrt{\\frac{q\\varepsilon_s N_D}{2 V_{bi}}} = 10^{-4}\\sqrt{\\frac{1.602\\times 10^{-19}\\times 1.036\\times 10^{-12}\\times 10^{16}}{2\\times 0.833}} = 3.16\\text{ pF}$. Third, at reverse bias $V_R = 5\\text{ V}$, $C_j(-5\\text{ V}) = \\frac{3.16}{\\sqrt{1 + 5/0.833}} = 1.19\\text{ pF}$; the $1/C_j^2$ slope $(1/1.194^2 - 1/3.156^2)/5 = 0.120\\text{ pF}^{-2}\\text{V}^{-1}$ recovers $N_D = 1.0\\times 10^{16}\\text{ cm}^{-3}$. Fourth, at forward current $I_F = 1.0\\text{ mA}$, low-frequency diffusion capacitance is $C_d = \\frac{\\tau_p I_F}{2 V_T} = \\frac{10^{-7}\\times 10^{-3}}{2\\times 0.02585} = 1.93\\text{ nF} = 1934\\text{ pF}$—nearly $300\\times$ larger than the $\\approx 6.7\\text{ pF}$ junction capacitance at the same forward bias.",
   "numbers": "Typical small-signal Si diode: reverse $C_j \\sim 0.5\\text{–}20\\text{ pF}$ ($10\\text{–}100\\text{ nF/cm}^2$); forward $C_d \\sim 0.1\\text{–}10\\text{ nF}$ at mA bias, exceeding $C_j$ by $10^2\\text{–}10^3\\times$.",
   "history": "William Shockley introduced both transition (junction) and diffusion capacitances along with the frequency-dependent admittance in his 1949 paper. Through the 1950s (e.g., Giacoletto & O'Connell, Hilibrand & Gold), $C\\text{–}V$ profiling became the standard non-destructive method for extracting doping profiles, while voltage-tuned junction capacitors spawned RF varactors.",
   "applications": "Reverse-biased $C_j$ powers voltage-controlled oscillators (varactors) and semiconductor fab $C\\text{–}V$ doping metrology, whereas minimizing forward $C_d$ drives fast-recovery diode design (gold lifetime-killing or majority-carrier Schottky diodes).",
   "misconceptions": [
    "Misconception: \"Diffusion capacitance is simply $dQ_p/dV = \\tau_p I_F / V_T$.\" Correction: That quasi-static derivative overestimates the long-base low-frequency $C_d$ by $2\\times$ because deep-neutral carriers recombine before returning to the junction during an AC cycle; the exact small-signal result is $C_d = \\tau_p I_F / (2 V_T)$ (SPICE absorbs this by setting transit-time parameter `TT` $= \\tau_p/2$).",
    "Misconception: \"Junction capacitance exists because an insulating oxide layer sits inside the PN junction.\" Correction: The depletion region is the same semiconductor crystal emptied of free carriers, and the incremental charge is added or removed at its two moving boundaries.",
    "Misconception: \"Diffusion capacitance gets worse at higher AC frequencies.\" Correction: For small signals with $\\omega\\tau_p \\gg 1$, minority carriers cannot follow the rapid oscillation so effective $C_d$ rolls off as $1/\\sqrt{\\omega}$; however, during large-signal turn-off from DC conduction, stored minority charge still causes a large reverse-recovery current spike."
   ],
   "quiz": [
    {
     "q": "On a reverse-bias $1/C_j^2$ vs. $V_R$ plot for a one-sided abrupt $p^+n$ diode of fixed area, if the measured slope doubles, what changed in the lighter N-side doping $N_D$?",
     "options": [
      "$N_D$ doubled",
      "$N_D$ was cut in half",
      "$N_D$ quadrupled",
      "$N_D$ stayed the same"
     ],
     "answer": 1,
     "explain": "Since $d(1/C_j^2)/dV_R = 2/(q\\varepsilon_s A^2 N_D)$, the slope is inversely proportional to $N_D$; doubling the slope means $N_D$ halved."
    },
    {
     "q": "When a long-base $p^+n$ silicon diode carries $1\\text{ mA}$ of forward current at low frequency ($\\omega\\tau_p \\ll 1$), which capacitance dominates and what does it scale with?",
     "options": [
      "$C_j$, proportional to reverse voltage",
      "$C_d$, proportional to forward current $I_F$ and minority lifetime $\\tau_p$",
      "$C_j$, proportional to minority lifetime $\\tau_p$",
      "Both are always equal"
     ],
     "answer": 1,
     "explain": "Forward bias stores large excess minority charge in the neutral region, making $C_d = \\tau_p I_F / (2 V_T)$ hundreds of times larger than $C_j$."
    },
    {
     "q": "Why do high-speed switching circuits prefer Schottky diodes or lifetime-killed PN diodes over ordinary long-lifetime silicon PN diodes?",
     "options": [
      "To increase junction capacitance $C_j$",
      "To eliminate or drastically shorten minority-carrier storage, reducing $C_d$ and reverse-recovery time",
      "To raise the built-in potential $V_{bi}$",
      "To increase series resistance $R_s$"
     ],
     "answer": 1,
     "explain": "Long minority lifetime produces large forward stored charge ($C_d$) that must be swept out or recombined before the diode can block reverse voltage; shortening $\\tau_p$ or switching to a majority-carrier Schottky diode speeds turn-off dramatically."
    }
   ]
  },
  "avalanche": {
   "summary": "Under high reverse bias, intense depletion-region electric fields accelerate carriers enough to create new electron–hole pairs via impact ionization, triggering chain multiplication and an abrupt rise in reverse current at $V_{BR}$.",
   "analogy": "Avalanche breakdown resembles a snowball rolling down a steep snowy mountain: if the slope (electric field) is steep enough and the run (depletion width) is long enough, one snowball dislodges two, two dislodge four, and a cascade erupts. The analogy falls short in two ways: electrons and holes have opposite charges and travel in opposite directions, creating two-way positive feedback across the junction, and avalanche breakdown itself is completely reversible and non-destructive as long as external circuitry limits current and Joule heating ($I \\cdot V_{BR}$).",
   "principle": [
    "As reverse bias $V_R$ increases across a lightly to moderately doped PN junction, the peak electric field $|E_{\\max}|$ grows roughly as $\\sqrt{V_R}$. Carriers entering the depletion region gain kinetic energy from the field between phonon-scattering collisions. Once a carrier acquires enough kinetic energy—typically around $1.5 E_g \\approx 1.7\\text{ eV}$ in Si due to energy and momentum conservation—it can strike a lattice atom and promote a valence electron to the conduction band, generating a fresh electron–hole pair through impact ionization.",
    "The newly created electron and hole accelerate in opposite directions and can initiate further ionizations. The process is quantified by electron and hole ionization coefficients $\\alpha_n(E), \\alpha_p(E)$ (pairs generated per unit path length), which rise steeply as $\\alpha \\propto \\exp(-b/E)$. Under the local-field approximation (valid when the depletion width far exceeds the acceleration \"dead space\"), self-sustaining avalanche breakdown ($M \\to \\infty$) occurs when the ionization integral across the depletion region reaches unity.",
    "For a non-punch-through (NPT) one-sided abrupt junction, the extreme steepness of $\\alpha(E)$ allows engineering design in terms of an effective critical field $E_{\\text{crit}}$ that varies only weakly with doping ($\\propto N_B^{1/8}$, around $4\\times 10^5\\text{ V/cm}$ in Si at $10^{16}\\text{ cm}^{-3}$), giving $V_{BR} = \\varepsilon_s E_{\\text{crit}}^2 / (2 q N_B)$. Accounting for that weak doping dependence yields Sze's universal scaling $V_{BR} \\propto E_g^{3/2} N_B^{-3/4}$, explaining why high-voltage power devices use lightly doped drift regions or wide-bandgap semiconductors (SiC, GaN). Unlike Zener tunneling—which dominates in heavily doped Si junctions ($N_B > 10^{18}\\text{ cm}^{-3}$, $V_{BR} < 4\\text{ V}$) with a negative temperature coefficient—avalanche dominates above $\\approx 6\\text{ V}$ in Si and exhibits a positive temperature coefficient.",
    "Adjusting the interactive sliders makes each mechanism transparent: raising reverse bias pushes the triangular $E(x)$ peak toward $E_{\\text{crit}}$ until multiplication $M$ explodes and the $I\\text{–}V$ curve bends nearly vertically; lowering lighter-side doping $N_B$ widens the depletion region so a much higher $V_R$ is needed to hit $E_{\\text{crit}}$; and raising temperature intensifies optical-phonon scattering, shortening the mean free path so a higher voltage $V_{BR}$ is required to reach ionization energy—the hallmark positive temperature coefficient of avalanche breakdown."
   ],
   "equations": [
    {
     "name": "Avalanche ionization integral",
     "tex": "\\int_0^W \\alpha_n(E) \\exp\\left[-\\int_0^x (\\alpha_n - \\alpha_p)\\,dx'\\right] dx = 1",
     "meaning": "Exact breakdown criterion under the local-field approximation for electron-initiated multiplication ($M_n \\to \\infty$); swapping $\\alpha_n$ and $\\alpha_p$ gives the identical breakdown voltage for hole initiation.",
     "vars": [
      [
       "\\alpha_n, \\alpha_p",
       "Electron and hole impact ionization coefficients",
       "cm⁻¹"
      ],
      [
       "W",
       "Depletion width at breakdown",
       "cm"
      ],
      [
       "E",
       "Local electric field magnitude",
       "V/cm"
      ]
     ]
    },
    {
     "name": "Equal-rate simplified criterion",
     "tex": "\\int_0^W \\alpha(E(x))\\,dx = 1",
     "meaning": "Intuitive limit when $\\alpha_n \\approx \\alpha_p = \\alpha$: breakdown occurs when a single carrier generates on average one additional pair while traversing the depletion layer.",
     "vars": [
      [
       "\\alpha",
       "Effective ionization coefficient",
       "cm⁻¹"
      ],
      [
       "W",
       "Depletion width",
       "cm"
      ]
     ]
    },
    {
     "name": "One-sided abrupt breakdown voltage",
     "tex": "V_{BR} = \\frac{\\varepsilon_s E_{\\text{crit}}^2}{2 q N_B} \\approx 60\\left(\\frac{E_g}{1.1\\text{ eV}}\\right)^{3/2}\\left(\\frac{N_B}{10^{16}\\text{ cm}^{-3}}\\right)^{-3/4}\\text{ V}",
     "meaning": "Valid for planar non-punch-through one-sided abrupt junctions, neglecting edge-curvature field crowding; because $E_{\\text{crit}}$ increases weakly as $N_B^{1/8}$, $V_{BR}$ scales roughly as $N_B^{-3/4}$.",
     "vars": [
      [
       "V_{BR}",
       "Avalanche breakdown voltage",
       "V"
      ],
      [
       "E_{\\text{crit}}",
       "Critical breakdown field (~4×10⁵ for Si at 10¹⁶ cm⁻³)",
       "V/cm"
      ],
      [
       "N_B",
       "Lightly doped background concentration",
       "cm⁻³"
      ],
      [
       "E_g",
       "Bandgap energy (1.12 for Si at 300 K)",
       "eV"
      ]
     ]
    },
    {
     "name": "Miller empirical multiplication factor",
     "tex": "M = \\frac{1}{1 - \\left(V_R / V_{BR}\\right)^n}",
     "meaning": "Describes pre-breakdown current or photocurrent gain $I = M I_0$; empirical exponent $n$ typically ranges from $2$ to $6$ in Si depending on doping and injecting carrier type.",
     "vars": [
      [
       "M",
       "Avalanche multiplication factor",
       "1 (dimensionless)"
      ],
      [
       "V_R",
       "Applied reverse voltage magnitude",
       "V"
      ],
      [
       "n",
       "Miller empirical exponent",
       "1 (dimensionless)"
      ]
     ]
    }
   ],
   "derivation": [
    "Inside the depletion region $0 \\le x \\le W$, with electrons drifting toward $+x$ and holes toward $-x$, steady-state impact ionization gives $\\frac{d J_n}{dx} = \\alpha_n J_n + \\alpha_p J_p$.",
    "Because total current $J = J_n(x) + J_p(x)$ is spatially constant, substitute $J_p = J - J_n$ to obtain $\\frac{d J_n}{dx} - (\\alpha_n - \\alpha_p) J_n = \\alpha_p J$.",
    "For pure electron injection at $x = 0$ ($J_n(0) = J_{n0}$) and zero hole injection at $x = W$ ($J_n(W) = J$), define electron multiplication $M_n = J / J_{n0}$.",
    "Multiply by the integrating factor $\\exp[-\\int_0^x (\\alpha_n - \\alpha_p)\\,dx']$ and integrate from $0$ to $W$ to find $1 - \\frac{1}{M_n} = \\int_0^W \\alpha_n \\exp\\left[-\\int_0^x (\\alpha_n - \\alpha_p)\\,dx'\\right] dx$.",
    "Setting $M_n \\to \\infty$ yields the exact ionization integral condition, which reduces to $\\int_0^W \\alpha\\,dx = 1$ when $\\alpha_n = \\alpha_p = \\alpha$.",
    "For a one-sided abrupt junction with triangular field $E(x) = E_m(1 - x/W)$ and $V_R = \\frac{1}{2} E_m W = \\frac{\\varepsilon_s E_m^2}{2 q N_B}$, setting $E_m = E_{\\text{crit}}$ gives $V_{BR} = \\frac{\\varepsilon_s E_{\\text{crit}}^2}{2 q N_B}$."
   ],
   "example": "Estimate the avalanche breakdown of a one-sided abrupt Si $p^+n$ diode at $300\\text{ K}$ with $N_D = 1.0\\times 10^{16}\\text{ cm}^{-3}$ and $\\varepsilon_s = 1.036\\times 10^{-12}\\text{ F/cm}$. At this doping, $E_{\\text{crit}} \\approx 4.0\\times 10^5\\text{ V/cm}$, yielding $V_{BR} = \\frac{1.036\\times 10^{-12} \\times (4.0\\times 10^5)^2}{2 \\times 1.602\\times 10^{-19} \\times 10^{16}} = \\frac{0.1658}{3.204\\times 10^{-3}} = 51.7\\text{ V}$ (consistent with Baliga's $53\\text{ V}$ and Sze's $\\approx 60\\text{ V}$ estimates), with breakdown depletion width $W_{BR} = 2 V_{BR}/E_{\\text{crit}} = 2.59\\ \\mu\\text{m}$. Using Miller exponent $n = 4$, the multiplication factor is $M = [1 - (45/51.7)^4]^{-1} = 2.35$ at $V_R = 45\\text{ V}$, jumping to $M = 8.0$ at $V_R = 50\\text{ V}$. Lowering $N_D$ tenfold to $10^{15}\\text{ cm}^{-3}$ reduces $E_{\\text{crit}}$ only slightly (to $\\approx 3.0\\times 10^5\\text{ V/cm}$) while boosting $V_{BR}$ to $\\approx 290\\text{–}300\\text{ V}$ and widening $W_{BR}$ to $\\approx 19\\ \\mu\\text{m}$.",
   "numbers": "Si at 300 K: $E_{\\text{crit}} \\approx 2\\text{–}6\\times 10^5\\text{ V/cm}$ ($10^{14}\\text{–}10^{17}\\text{ cm}^{-3}$); $V_{BR} \\approx 52\\text{–}60\\text{ V}$ at $10^{16}\\text{ cm}^{-3}$ and $\\approx 1.6\\text{–}1.9\\text{ kV}$ at $10^{14}\\text{ cm}^{-3}$; SiC/GaN $E_{\\text{crit}} \\approx 2.5\\text{–}3.5\\times 10^6\\text{ V/cm}$.",
   "history": "In 1953, Kenneth G. McKay and Kenneth B. McAfee at Bell Labs experimentally discovered carrier multiplication by impact ionization in silicon and germanium junctions, followed by McKay's 1954 quantitative theory distinguishing avalanche from Zener tunneling; Stewart L. Miller (1955–1957) then introduced the empirical multiplication factor $M$.",
   "applications": "Avalanche breakdown sets the voltage rating of power MOSFETs, IGBTs, and high-voltage diodes, while controlled avalanche multiplication powers fiber-optic avalanche photodiodes (APDs), LiDAR single-photon detectors (SPADs), voltage regulators, and TVS surge protectors.",
   "misconceptions": [
    "Misconception: \"Entering avalanche breakdown instantly destroys a diode.\" Correction: Impact ionization is inherently reversible and non-destructive; as long as external circuitry limits current and thermal dissipation, diodes safely operate in avalanche continuously (as in voltage regulators, TVS clamps, and SPADs).",
    "Misconception: \"Every component sold as a 'Zener diode' breaks down via Zener tunneling.\" Correction: In silicon, true Zener tunneling dominates only below $\\approx 4\\text{ V}$ (very heavy doping); $4\\text{–}6\\text{ V}$ is a mixed transition, and devices rated above $\\approx 6\\text{ V}$ actually rely on avalanche breakdown.",
    "Misconception: \"Any junction reaching $E_{\\text{crit}}$ will avalanche regardless of how thin the depletion layer is.\" Correction: Carriers need a minimum 'dead-space' distance to accelerate to the $\\approx 1.5 E_g$ ionization threshold; in ultra-narrow heavily doped junctions, band-to-band tunneling takes over before avalanche can develop."
   ],
   "quiz": [
    {
     "q": "What is the most reliable experimental signature that a silicon breakdown diode operates by avalanche breakdown rather than Zener tunneling?",
     "options": [
      "Its breakdown voltage increases with rising temperature (positive temperature coefficient)",
      "Its breakdown voltage decreases with rising temperature (negative temperature coefficient)",
      "Its breakdown voltage is completely independent of temperature",
      "It only breaks down at cryogenic temperatures"
     ],
     "answer": 0,
     "explain": "Higher temperature intensifies phonon scattering and shortens the mean free path, requiring a higher field (and thus higher $V_{BR}$) for carriers to reach ionization energy; Zener tunneling has a negative temperature coefficient because the bandgap shrinks with temperature."
    },
    {
     "q": "To increase the avalanche breakdown voltage of a one-sided abrupt silicon power diode from roughly $60\\text{ V}$ to $300\\text{ V}$, how should the lightly doped drift region $N_B$ be modified?",
     "options": [
      "Increase $N_B$ by about 10×",
      "Decrease $N_B$ by about 10× (while making the drift layer thick enough to avoid punch-through)",
      "Simply increase the junction area $A$",
      "Increase the heavily doped side by 100×"
     ],
     "answer": 1,
     "explain": "Because $V_{BR} \\propto N_B^{-3/4}$, cutting $N_B$ by $10\\times$ raises $V_{BR}$ by $10^{3/4} \\approx 5.6\\times$ (from ~55 V to ~300 V), provided the drift layer is wide enough to hold the expanded depletion region."
    },
    {
     "q": "Why does a silicon carbide (SiC, $E_g \\approx 3.26\\text{ eV}$) PN junction achieve a vastly higher avalanche breakdown voltage than a silicon ($E_g = 1.12\\text{ eV}$) junction at the same doping concentration?",
     "options": [
      "SiC has a dielectric constant 10× larger than silicon",
      "Its wider bandgap raises the ionization energy threshold and boosts $E_{\\text{crit}}$ by roughly 8–10×",
      "SiC has no phonon scattering",
      "SiC has a much higher intrinsic carrier concentration than silicon"
     ],
     "answer": 1,
     "explain": "A wider bandgap demands greater kinetic energy for impact ionization, raising $E_{\\text{crit}}$ nearly an order of magnitude; since $V_{BR} \\propto E_{\\text{crit}}^2/N_B$, SiC supports much higher voltage per unit thickness and doping."
    }
   ]
  },
  "zener": {
   "summary": "Zener breakdown is a reversible surge in reverse current caused by band-to-band quantum tunneling across a heavily doped p-n junction under high electric field, forming the basis of low-voltage regulator and reference diodes.",
   "analogy": "Picture the forbidden bandgap of a heavily doped p-n junction as a tall but razor-thin floodwall: under normal reverse bias, electrons cannot climb over the top, yet once the wall narrows to around ten nanometers, they leak straight through it quantum-mechanically, producing a torrent of current as soon as the voltage crosses threshold. The analogy breaks down because water leaks through physical pores driven by classical pressure, whereas Zener tunneling is the exponential decay of an electron wavefunction through a pristine crystal bandgap without damaging the lattice.",
   "principle": [
    "In a heavily doped p-n junction ($N_A, N_D \\sim 10^{18}\\text{--}10^{19}\\,\\text{cm}^{-3}$), the depletion width $W$ shrinks to a few tens of nanometers. Applying only a few volts of reverse bias $V_R$ creates a peak electric field $\\mathcal{E}_{\\max} \\sim 10^6\\,\\text{V/cm}$, bending the energy bands so steeply that the filled valence band on the p-side aligns in energy with the empty conduction band on the n-side across a spatial separation of only $d_t \\approx E_g/(q\\mathcal{E}) \\approx 10\\,\\text{nm}$.",
    "Valence electrons on the p-side can then cross this roughly triangular forbidden-gap barrier of height $E_g$ by band-to-band tunneling (BTBT), emerging directly as free electrons in the n-side conduction band and leaving behind holes on the p-side. Under the abrupt-junction, depletion, and WKB triangular-barrier approximations, the tunneling probability $T_t$ depends exponentially on $-1/\\mathcal{E}$: raising the field by just $10\\%$ multiplies the current by more than an order of magnitude, producing the sharp voltage-clamping knee on the reverse I-V curve.",
    "Zener breakdown must be distinguished from avalanche breakdown. In silicon at $300\\,\\text{K}$, breakdown voltages $V_Z \\lesssim 4E_g/q \\approx 4.5\\,\\text{V}$ are dominated by Zener tunneling, $V_Z \\gtrsim 6E_g/q \\approx 6.7\\,\\text{V}$ are dominated by avalanche impact ionization, and $4.5\\text{--}6.5\\,\\text{V}$ exhibit a mixture of both. Crucially, their temperature coefficients have opposite signs: warming silicon narrows $E_g$ ($dE_g/dT \\approx -0.24\\,\\text{mV/K}$), lowering the tunneling barrier so Zener breakdown has a negative temperature coefficient ($dV_Z/dT < 0$); warming also increases phonon scattering and shortens mean free paths, so avalanche breakdown requires a higher field and has a positive temperature coefficient ($dV_{\\text{BR}}/dT > 0$).",
    "In the interactive animation, increasing doping $N_D$ compresses the depletion region, steepens the band slope, and shifts $V_Z$ to lower reverse voltages. Pushing reverse bias past $V_Z$ unleashes dense tunneling arrows while the terminal voltage remains nearly pinned at $V_Z$ (rising only with a small dynamic resistance $r_z = dV_R/dI_R$). Dragging the temperature slider shifts a $3\\text{--}4\\,\\text{V}$ Zener diode downward in breakdown voltage, pushes a $>7\\,\\text{V}$ avalanche diode upward, and leaves a $\\sim 5.6\\,\\text{V}$ device nearly stationary where the two effects cancel."
   ],
   "equations": [
    {
     "name": "One-Sided Abrupt Zener Breakdown Voltage",
     "tex": "V_Z \\approx \\frac{\\varepsilon_s \\mathcal{E}_Z^2}{2 q N_D} - V_{bi}",
     "meaning": "Reverse voltage at which the peak field of a one-sided $p^+\\text{-}n$ abrupt junction (depletion approximation) reaches the critical Zener tunneling field $\\mathcal{E}_Z \\approx 10^6\\,\\text{V/cm}$; heavier doping lowers $V_Z$.",
     "vars": [
      [
       "V_Z",
       "Zener breakdown voltage",
       "V"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor permittivity ($11.7\\varepsilon_0$ for Si)",
       "F/cm"
      ],
      [
       "\\mathcal{E}_Z",
       "Critical Zener peak electric field",
       "V/cm"
      ],
      [
       "q",
       "Elementary charge",
       "C"
      ],
      [
       "N_D",
       "Lightly doped side donor concentration",
       "cm^{-3}"
      ],
      [
       "V_{bi}",
       "Built-in potential",
       "V"
      ]
     ]
    },
    {
     "name": "WKB Triangular-Barrier Tunneling Probability",
     "tex": "T_t \\approx \\exp\\!\\left(-\\frac{4\\sqrt{2 m_r^*}\\, E_g^{3/2}}{3 q \\hbar \\mathcal{E}}\\right)",
     "meaning": "Band-to-band tunneling transmission across a uniform-field triangular barrier of height $E_g$ (WKB approximation; indirect-gap Si additionally requires phonon assistance for momentum conservation).",
     "vars": [
      [
       "T_t",
       "Band-to-band tunneling probability",
       "1"
      ],
      [
       "m_r^*",
       "Reduced electron-hole effective mass",
       "kg"
      ],
      [
       "E_g",
       "Bandgap energy (1.12 eV for Si at 300 K)",
       "J"
      ],
      [
       "\\hbar",
       "Reduced Planck constant",
       "J\\cdot s"
      ],
      [
       "\\mathcal{E}",
       "Local electric field in the tunneling window",
       "V/cm"
      ]
     ]
    },
    {
     "name": "Piecewise-Linear Regulator Model",
     "tex": "V_R = V_{Z0} + I_R r_z, \\quad r_z = \\left.\\frac{dV_R}{dI_R}\\right|_{I_R}",
     "meaning": "Small-signal / piecewise-linear voltage-clamping model valid between the knee current $I_{ZK}$ and the thermal-limit maximum current $I_{ZM}$.",
     "vars": [
      [
       "V_R",
       "Reverse terminal voltage",
       "V"
      ],
      [
       "V_{Z0}",
       "Linearized breakdown intercept voltage",
       "V"
      ],
      [
       "I_R",
       "Reverse operating current",
       "A"
      ],
      [
       "r_z",
       "Zener dynamic (differential) resistance",
       "\\Omega"
      ]
     ]
    }
   ],
   "derivation": [
    "From Poisson's equation under the depletion approximation for a one-sided abrupt $p^+\\text{-}n$ junction, the electric field peaks at the metallurgical junction with $\\mathcal{E}_{\\max} = \\frac{q N_D W}{\\varepsilon_s}$.",
    "Integrating the triangular field profile gives total potential drop $V_{bi} + V_R = \\frac{1}{2}\\mathcal{E}_{\\max} W$; eliminating $W$ yields $\\mathcal{E}_{\\max}^2 = \\frac{2 q N_D}{\\varepsilon_s}(V_{bi} + V_R)$.",
    "Near the peak field, a tunneling electron sees an approximately triangular barrier $U(x) = E_g - q\\mathcal{E}x$ across a tunneling distance $d_t = \\frac{E_g}{q\\mathcal{E}}$.",
    "Evaluating the WKB exponent $T_t \\approx \\exp\\!\\left(-2\\int_0^{d_t}\\sqrt{\\frac{2m_r^*}{\\hbar^2}U(x)}\\,dx\\right)$ using $\\int_0^{d_t}(E_g - q\\mathcal{E}x)^{1/2}\\,dx = \\frac{2E_g^{3/2}}{3q\\mathcal{E}}$ produces $T_t \\approx \\exp\\!\\left(-\\frac{4\\sqrt{2m_r^*}E_g^{3/2}}{3q\\hbar\\mathcal{E}}\\right)$.",
    "Combining $T_t$ with the valence-band attempt flux (Kane's BTBT model, $J_t \\propto \\mathcal{E}^2 T_t$), current surges to milliampere levels in Si once $\\mathcal{E}_{\\max}$ reaches $\\mathcal{E}_Z \\approx 1.0\\times 10^6\\,\\text{V/cm}$, defining $V_Z \\approx \\frac{\\varepsilon_s \\mathcal{E}_Z^2}{2 q N_D} - V_{bi}$."
   ],
   "example": "Consider a one-sided abrupt Si $p^+\\text{-}n$ Zener diode at $300\\,\\text{K}$ with $N_D = 8.0\\times 10^{17}\\,\\text{cm}^{-3}$, nearly degenerate $p^+$ side ($E_{Fp} \\approx E_v$), $\\varepsilon_s = 11.7\\varepsilon_0 = 1.036\\times 10^{-12}\\,\\text{F/cm}$, $N_c = 2.8\\times 10^{19}\\,\\text{cm}^{-3}$, $E_g = 1.12\\,\\text{eV}$, and critical Zener field $\\mathcal{E}_Z = 1.0\\times 10^6\\,\\text{V/cm}$.\\n1) Built-in potential: on the n-side, $E_c - E_{Fn} = k_B T \\ln(N_c/N_D) = 0.02585\\times\\ln(35) = 0.092\\,\\text{eV}$, giving $V_{bi} \\approx (1.12 - 0.09)/q = 1.03\\,\\text{V}$.\\n2) Breakdown voltage: $V_{bi} + V_Z = \\frac{\\varepsilon_s \\mathcal{E}_Z^2}{2 q N_D} = \\frac{1.036\\times 10^{-12}\\times (1.0\\times 10^6)^2}{2\\times 1.602\\times 10^{-19}\\times 8.0\\times 10^{17}} = 4.04\\,\\text{V}$, so $V_Z = 4.04 - 1.03 = 3.01\\,\\text{V} \\approx 3.0\\,\\text{V}$.\\n3) Depletion vs. tunneling width at breakdown: $W = \\frac{2(V_{bi}+V_Z)}{\\mathcal{E}_Z} = \\frac{2\\times 4.04}{1.0\\times 10^6} = 8.08\\times 10^{-6}\\,\\text{cm} = 80.8\\,\\text{nm}$, whereas the actual tunneling barrier thickness across $E_g$ at peak field is only $d_t \\approx \\frac{E_g}{q\\mathcal{E}_Z} = 11.2\\,\\text{nm}$. Because $V_Z \\approx 3.0\\,\\text{V} < 4.5\\,\\text{V}$, this diode operates purely in the Zener regime with a negative temperature coefficient.",
   "numbers": "Critical Si Zener field $\\mathcal{E}_Z \\approx 1\\times 10^6\\,\\text{V/cm}$; tunneling distance $d_t \\approx 10\\,\\text{nm}$; pure Zener below $\\sim 4.5\\,\\text{V}$, near-zero TC crossover around $5.1\\text{--}5.6\\,\\text{V}$; typical dynamic resistance $r_z \\approx 1\\text{--}50\\,\\Omega$ and knee current $I_{ZK} \\sim 0.1\\text{--}5\\,\\text{mA}$.",
   "history": "Clarence Zener first predicted field-induced band-to-band quantum tunneling breakdown in dielectrics and semiconductors in 1934. In the early 1950s, McAfee and colleagues at Bell Labs observed tunneling in Ge and Si p-n junctions, shortly before McKay showed that higher-voltage diodes actually break down by avalanche multiplication; despite this distinction, the name \"Zener diode\" stuck across electronics for all reverse-breakdown regulator diodes.",
   "applications": "Used in shunt voltage regulators, precision voltage references (especially temperature-compensated $\\sim 5.6\\,\\text{V}$ or buried-Zener references), overvoltage/ESD clamping, and DC level shifting.",
   "misconceptions": [
    "\"Every commercial Zener diode breaks down by the Zener tunneling mechanism.\" Correction: In silicon, only devices below $\\sim 4.5\\,\\text{V}$ are predominantly Zener; diodes rated above $\\sim 6.7\\,\\text{V}$ actually operate by avalanche breakdown, though industry still calls them Zener diodes.",
    "\"Reverse breakdown permanently destroys the diode.\" Correction: Zener breakdown is a completely reversible electronic tunneling process; as long as an external resistor limits current so power dissipation $P = V_Z I_R$ stays below thermal limits, the diode operates indefinitely without damage.",
    "\"The tunneling barrier thickness equals the full depletion width $W$.\" Correction: While $W$ is typically $50\\text{--}100\\,\\text{nm}$, an electron only tunnels across the narrow high-field slice where the band bends by $E_g$, which is $d_t \\approx E_g/(q\\mathcal{E}) \\approx 10\\,\\text{nm}$."
   ],
   "quiz": [
    {
     "q": "If the ambient temperature of silicon regulator diodes increases by $50\\,\\text{K}$ above $300\\,\\text{K}$, how do their breakdown voltages shift?",
     "options": [
      "A $3.3\\,\\text{V}$ diode increases and a $12\\,\\text{V}$ diode decreases",
      "A $3.3\\,\\text{V}$ diode decreases and a $12\\,\\text{V}$ diode increases",
      "Both breakdown voltages increase",
      "Both breakdown voltages decrease"
     ],
     "answer": 1,
     "explain": "A $3.3\\,\\text{V}$ Si diode is Zener-dominated (bandgap narrows with temperature, easing tunneling, so $dV_Z/dT < 0$), whereas a $12\\,\\text{V}$ diode is avalanche-dominated (stronger phonon scattering requires higher field, so $dV_{\\text{BR}}/dT > 0$)."
    },
    {
     "q": "Doubling the n-side donor concentration $N_D$ in a one-sided abrupt $p^+\\text{-}n$ Si Zener diode will cause its breakdown voltage $V_Z$ to:",
     "options": [
      "Roughly double",
      "Remain unchanged",
      "Drop significantly (roughly halve, accounting for $V_{bi}$)",
      "Switch from Zener to avalanche breakdown"
     ],
     "answer": 2,
     "explain": "Since $V_Z + V_{bi} = \\varepsilon_s \\mathcal{E}_Z^2 / (2 q N_D)$, heavier doping thins the depletion layer so the critical tunneling field $\\mathcal{E}_Z$ is reached at a substantially lower reverse bias."
    },
    {
     "q": "Why is a $\\sim 5.6\\,\\text{V}$ silicon Zener diode prized for low-drift voltage references?",
     "options": [
      "Silicon's bandgap stops varying with temperature at $5.6\\,\\text{V}$",
      "The negative Zener temperature coefficient and positive avalanche temperature coefficient nearly cancel",
      "Its dynamic resistance drops to exactly zero",
      "Carrier mobility reaches a local maximum"
     ],
     "answer": 1,
     "explain": "Around $5\\text{--}6\\,\\text{V}$ in Si, Zener tunneling and avalanche ionization contribute comparably, so their opposite temperature coefficients nearly cancel to give $dV_Z/dT \\approx 0$."
    }
   ]
  },
  "diode_switching": {
   "summary": "When a forward-conducting p-n junction diode is abruptly switched to reverse bias, excess minority carriers stored in the quasi-neutral regions cannot vanish instantly, forcing a large reverse current for a reverse recovery time $t_{rr}$ before the junction blocks voltage.",
   "analogy": "A forward-biased p-n junction acts like a firehose filled with water: reversing the pump does not shut off flow immediately; instead, a strong reverse surge rushes out until the nozzle empties (storage phase), followed by a tapering trickle as water farther down the hose drains (fall phase). The analogy breaks down because water cannot vanish inside the pipe, whereas minority carriers disappear both by reverse current extraction and by internal electron-hole recombination.",
   "principle": [
    "Under steady forward bias with current $I_F$, a one-sided $p^+\\text{-}n$ junction injects excess holes into the quasi-neutral n-region. Under low-level injection and quasi-neutrality, their concentration decays as $p'_n(x) = p'_n(0)e^{-x/L_p}$, storing a total minority charge $Q_S = I_F \\tau_p$ (where $\\tau_p$ is the hole lifetime)—the same stored charge responsible for diffusion capacitance.",
    "When the external supply is abruptly flipped to $-V_R$ through a series resistor $R$ at $t = 0$, turn-off unfolds in two phases. First comes the storage delay time $t_s$: because the excess concentration right at the depletion edge $p'_n(0,t)$ is still positive, the law of the junction $p_n(0) = p_{n0}e^{qV_j/(k_B T)}$ keeps the junction voltage forward-biased at $V_j \\approx 0.6\\text{--}0.7\\,\\text{V}$. Unable to block reverse voltage yet, the diode conducts a constant reverse current plateau set solely by the external loop, $I_R \\approx (V_R + V_j)/R \\approx V_R/R$, while extraction and recombination deplete the stored charge until $p'_n(0, t_s)$ hits zero.",
    "Second comes the fall (transition) time $t_f$: once $p'_n(0) = 0$, the junction voltage swings negative toward $-V_R$, the depletion region widens (charging $C_j$), and remaining minority carriers deeper inside the n-region diffuse back or recombine, so reverse current decays from $-I_R$ toward $-I_0$. The total reverse recovery time is $t_{rr} = t_s + t_f$ (often measured to $10\\%$ or $25\\%$ of peak reverse current). In inductive power converters, recovered charge $Q_{rr}$ drives switching loss, and an overly abrupt snap-off (low softness factor $S = t_f/t_s \\ll 1$) triggers destructive $L\\,di/dt$ voltage spikes and EMI.",
    "In the interactive animation, raising $I_F$ inflates the area under the minority-carrier profile and lengthens the flat reverse-current plateau $t_s$. Raising $I_R$ (smaller $R$ or larger $V_R$) steepens the concentration gradient at the junction edge, sweeping out boundary carriers sooner and shortening $t_s$ at the cost of a higher reverse peak. Lowering minority lifetime $\\tau_p$ (mirroring gold/platinum doping or electron irradiation) compresses the entire $t_{rr}$ transient proportionally."
   ],
   "equations": [
    {
     "name": "Charge-Control Continuity Equation",
     "tex": "\\frac{dQ_S}{dt} = i(t) - \\frac{Q_S}{\\tau_p}",
     "meaning": "Lumped minority-carrier conservation in the quasi-neutral n-region (low-level injection, neglecting junction-capacitance current and surface recombination); yields $Q_S = I_F \\tau_p$ in steady state.",
     "vars": [
      [
       "Q_S",
       "Total stored excess minority-carrier charge",
       "C"
      ],
      [
       "i(t)",
       "Instantaneous diode current",
       "A"
      ],
      [
       "\\tau_p",
       "Minority-carrier (hole) lifetime in the n-region",
       "s"
      ]
     ]
    },
    {
     "name": "Exact Storage Delay Time (Kingston's Equation)",
     "tex": "\\operatorname{erf}\\!\\left(\\sqrt{\\frac{t_s}{\\tau_p}}\\right) = \\frac{I_F}{I_F + I_R}",
     "meaning": "Exact solution of the 1D time-dependent minority-carrier diffusion equation for a long-base abrupt $p^+\\text{-}n$ diode under low injection switched from $I_F$ to constant reverse extraction current $-I_R$.",
     "vars": [
      [
       "t_s",
       "Storage delay time",
       "s"
      ],
      [
       "\\tau_p",
       "Minority-carrier lifetime",
       "s"
      ],
      [
       "I_F",
       "Initial steady-state forward current",
       "A"
      ],
      [
       "I_R",
       "Constant reverse current magnitude during storage",
       "A"
      ]
     ]
    },
    {
     "name": "Charge-Control Estimate & Total Recovery Time",
     "tex": "t_{s,\\text{cc}} = \\tau_p \\ln\\!\\left(1 + \\frac{I_F}{I_R}\\right), \\quad t_{rr} = t_s + t_f",
     "meaning": "Setting lumped $Q_S(t) = 0$ yields a simple closed-form estimate; because residual charge remains deep in the base when $p'_n(0)$ reaches zero, $t_{s,\\text{cc}}$ overestimates $t_s$ and often tracks $t_{rr}$ more closely.",
     "vars": [
      [
       "t_{s,\\text{cc}}",
       "Charge-control estimate of storage time",
       "s"
      ],
      [
       "t_{rr}",
       "Total reverse recovery time",
       "s"
      ],
      [
       "t_f",
       "Reverse-current fall time",
       "s"
      ]
     ]
    }
   ],
   "derivation": [
    "Under low-level injection in a one-sided abrupt $p^+\\text{-}n$ diode, excess holes in the n-region obey the 1D time-dependent diffusion equation $\\frac{\\partial p'_n}{\\partial t} = D_p \\frac{\\partial^2 p'_n}{\\partial x^2} - \\frac{p'_n}{\\tau_p}$.",
    "Integrating over $x \\in [0,\\infty)$, multiplying by $qA$, and using the boundary diffusion current $i(t) = -q A D_p \\left.\\frac{\\partial p'_n}{\\partial x}\\right|_{x=0}$ gives the charge-control equation $\\frac{dQ_S}{dt} = i(t) - \\frac{Q_S}{\\tau_p}$.",
    "In forward steady state ($\\frac{dQ_S}{dt} = 0$), the initial stored charge is $Q_S(0) = I_F \\tau_p$.",
    "During constant reverse extraction $i(t) = -I_R$ ($t > 0$), solving the first-order ODE gives $Q_S(t) = \\tau_p\\left[-I_R + (I_F + I_R)e^{-t/\\tau_p}\\right]$; setting $Q_S(t_{s,\\text{cc}}) = 0$ yields the lumped estimate $t_{s,\\text{cc}} = \\tau_p \\ln\\!\\left(1 + \\frac{I_F}{I_R}\\right)$.",
    "Solving the full diffusion PDE via Laplace transform with initial profile $p'_n(x,0) = \\frac{I_F L_p}{q A D_p}e^{-x/L_p}$ and reverse-current slope $\\left.\\frac{\\partial p'_n}{\\partial x}\\right|_{x=0} = \\frac{I_R}{q A D_p}$ yields the edge concentration $p'_n(0,t) = \\frac{L_p}{q A D_p}\\left[I_F - (I_F + I_R)\\operatorname{erf}\\!\\left(\\sqrt{\\frac{t}{\\tau_p}}\\right)\\right]$.",
    "Setting $p'_n(0, t_s) = 0$ gives the exact storage delay relation $\\operatorname{erf}\\!\\left(\\sqrt{\\frac{t_s}{\\tau_p}}\\right) = \\frac{I_F}{I_F + I_R}$."
   ],
   "example": "A silicon $p^+\\text{-}n$ switching diode has n-region hole lifetime $\\tau_p = 100\\,\\text{ns}$. It conducts steady forward current $I_F = 10\\,\\text{mA}$ and is switched at $t = 0$ to a reverse loop setting $I_R = 10\\,\\text{mA}$ ($I_F/I_R = 1$).\\n1) Initial stored minority charge: $Q_S(0) = I_F \\tau_p = (10\\times 10^{-3}\\,\\text{A})(100\\times 10^{-9}\\,\\text{s}) = 1.0\\,\\text{nC}$.\\n2) Exact storage delay time: $\\operatorname{erf}\\!\\left(\\sqrt{t_s/\\tau_p}\\right) = \\frac{10}{10+10} = 0.50$. Since $\\operatorname{erf}(0.4769) = 0.50$, we get $t_s/\\tau_p = (0.4769)^2 = 0.2275$, so $t_s = 22.8\\,\\text{ns}$.\\n3) Comparison with charge-control estimate: $t_{s,\\text{cc}} = 100\\,\\text{ns}\\times\\ln(2) = 69.3\\,\\text{ns}$. The lumped model is $\\sim 3\\times$ larger because the junction already begins blocking reverse voltage at $22.8\\,\\text{ns}$ once $p'_n(0)$ reaches zero, even though substantial charge remains deeper in the n-region and drains out during $t_f$—making $69.3\\,\\text{ns}$ closer to total $t_{rr}$. Reducing $\\tau_p$ to $5\\,\\text{ns}$ via gold doping shrinks $t_s$ proportionally to $1.1\\,\\text{ns}$.",
   "numbers": "Standard Si line rectifiers: $t_{rr} \\sim 1\\text{--}10\\,\\mu\\text{s}$; fast-recovery diodes (FRDs): $t_{rr} \\sim 30\\text{--}200\\,\\text{ns}$; small-signal switching diodes (e.g., 1N4148): $t_{rr} \\approx 4\\,\\text{ns}$; SiC Schottky diodes: $t_s \\approx 0$ (majority-carrier only, limited by $C_j$ charging).",
   "history": "In 1954, R. H. Kingston (Proc. IRE) and B. Lax & S. F. Neustadter (J. Appl. Phys.) independently derived the exact diffusion theory of p-n diode reverse recovery, giving engineers quantitative tools for pulse and computer switching circuits. By the late 1950s and 1960s, gold/platinum lifetime killing, electron irradiation, and Schottky barrier diodes revolutionized high-frequency switching power supplies and digital logic.",
   "applications": "Critical in choosing freewheeling rectifiers for switched-mode power supplies (SMPS), motor inverters, and high-speed logic clamps, and deliberately exploited in step-recovery diodes (SRDs) for microwave comb generation.",
   "misconceptions": [
    "\"The diode voltage jumps negative and current stops the instant reverse bias is applied.\" Correction: Throughout the storage time $t_s$, residual excess minority carriers at the depletion edge keep the junction forward-biased ($\\sim 0.6\\text{--}0.7\\,\\text{V}$), allowing full circuit-limited reverse current to flow.",
    "\"Cutting minority lifetime $\\tau_p$ speeds up a diode for free.\" Correction: Lifetime-killing recombination centers shorten diffusion length $L_p$, increasing forward voltage drop $V_F$ (higher conduction loss) and reverse leakage current—creating a fundamental $V_F\\text{--}t_{rr}$ trade-off.",
    "\"The charge-control formula $t_s = \\tau_p \\ln(1+I_F/I_R)$ gives the exact storage time.\" Correction: It assumes all stored charge vanishes before the junction blocks voltage, thus overestimating $t_s$; the exact boundary-value solution is $\\operatorname{erf}(\\sqrt{t_s/\\tau_p}) = I_F/(I_F+I_R)$."
   ],
   "quiz": [
    {
     "q": "During the storage delay phase ($0 < t < t_s$) right after switching a forward-biased p-n diode to reverse bias, what are the junction voltage $V_j$ and current?",
     "options": [
      "$V_j$ immediately jumps to $-V_R$ and current drops to zero",
      "$V_j$ stays forward-biased ($\\sim 0.6\\text{--}0.7\\,\\text{V}$) while a nearly constant reverse current $I_R$ flows",
      "$V_j = 0$ and current decays exponentially",
      "The diode enters avalanche breakdown"
     ],
     "answer": 1,
     "explain": "As long as $p'_n(0,t) > 0$, the junction remains forward-biased and cannot block reverse voltage; reverse current stays clamped at the external circuit limit $I_R \\approx (V_R+V_j)/R$."
    },
    {
     "q": "Under fixed external circuit conditions, which change most directly shortens the storage delay time $t_s$ of a p-n junction diode?",
     "options": [
      "Increasing the initial forward current $I_F$",
      "Increasing the series resistor $R$ (lowering $I_R$)",
      "Reducing minority-carrier lifetime $\\tau_p$ via gold doping or irradiation",
      "Increasing junction area to raise depletion capacitance $C_j$"
     ],
     "answer": 2,
     "explain": "$t_s$ scales linearly with $\\tau_p$; shortening $\\tau_p$ directly reduces stored charge $Q_S = I_F \\tau_p$ and speeds recombination, whereas larger $I_F$ or smaller $I_R$ increases $t_s$."
    },
    {
     "q": "Why does a Schottky diode exhibit virtually zero minority-carrier storage delay time $t_s$?",
     "options": [
      "Its bandgap is far wider than silicon",
      "It is a majority-carrier device with negligible minority-carrier injection and storage",
      "Its junction capacitance is strictly zero",
      "Its breakdown voltage is much higher"
     ],
     "answer": 1,
     "explain": "Forward conduction in a Schottky diode relies on thermionic emission of majority carriers over a metal-semiconductor barrier, so there is no quasi-neutral minority-carrier cloud to sweep out upon turn-off."
    }
   ]
  },
  "tunnel_diode": {
   "summary": "The tunnel (Esaki) diode is a heavily, degenerately doped p-n junction whose ultrathin depletion barrier enables elastic band-to-band quantum tunneling at low forward bias, producing an N-shaped negative differential resistance (NDR) ideal for ultrafast oscillation and switching.",
   "analogy": "Imagine two parallel subway cars pulled side-by-side with a tiny gap: one car is packed with passengers (filled n-side conduction states) and the other has an empty front section (empty p-side valence states). As one train slides slightly forward, full seats align with empty seats and passengers hop across at peak flow; sliding farther brings the packed section opposite a solid wall (the forbidden bandgap), so flow drops even though motion continues (negative resistance), until eventually passengers must climb an overpass (thermal diffusion). The analogy fails because real tunnel diodes still leak \"excess current\" through gap-state defects even when bands uncross, and quantum tunneling obeys strict energy and momentum conservation.",
   "principle": [
    "Unlike ordinary diodes, both sides of a tunnel diode are degenerately doped ($N_A, N_D \\gtrsim 10^{19}\\text{--}10^{20}\\,\\text{cm}^{-3}$, exceeding $N_v$ and $N_c$). Boltzmann statistics fail completely here and Fermi-Dirac statistics are mandatory: the Fermi level sits inside the valence band on the p-side (degeneracy depth $V_p = (E_{vp}-E_{Fp})/q$) and inside the conduction band on the n-side ($V_n = (E_{Fn}-E_{cn})/q$), squeezing the zero-bias depletion width to $W_0 \\lesssim 5\\text{--}10\\,\\text{nm}$ so band-to-band tunneling turns on right at zero bias.",
    "Sweeping forward bias $V$ traces the classic N-shaped I-V curve: (1) At $V = 0$, $E_{Fp} = E_{Fn}$ so opposing tunneling fluxes cancel ($I = 0$). (2) At small forward bias ($0 < V < V_P$, typically $V_P \\sim 0.05\\text{--}0.15\\,\\text{V}$), filled n-side conduction states align with empty p-side valence states and elastic tunneling surges to peak current $I_P$. (3) In the negative differential resistance (NDR) window ($V_P < V < V_V$), rising bias lifts the n-side conduction band above the p-side valence band edge, shrinking the overlap window until direct overlap vanishes at $V = V_n + V_p$, causing current to fall as voltage rises ($dI/dV < 0$). (4) Above the valley $V_V$ ($\\sim 0.3\\text{--}0.5\\,\\text{V}$), conventional thermal diffusion over the lowered barrier takes over exponentially. Under reverse bias ($V < 0$), filled p-side valence states face empty n-side conduction states immediately from zero volts, producing large reverse current with no blocking region.",
    "Ideal elastic BTBT predicts zero current at $V = V_n + V_p$, yet real devices show a nonzero valley current $I_V$ dominated by excess current—inelastic tunneling via heavy-doping band tails and mid-gap defect traps. The peak-to-valley current ratio ($\\text{PVCR} = I_P / I_V$) is therefore a key metric: direct-gap GaAs ($\\text{PVCR} \\sim 10\\text{--}20$) and low-mass Ge ($\\sim 5\\text{--}15$) strongly outperform indirect-gap Si ($\\sim 3\\text{--}4$, where phonon-assisted tunneling weakens $I_P$).",
    "Because quantum tunneling traverses the nanometer barrier on sub-picosecond timescales with no minority-carrier storage, speed is bounded mainly by junction capacitance $C_j$, series resistance $R_s$, and negative resistance magnitude $R_n$, yielding resistive cutoff frequencies $f_{r0}$ in the tens to hundreds of GHz. In the interactive animation, dragging the forward-bias slider lets you watch the overlapping band-state ribbon widen to $I_P$, pinch closed through the NDR slope, and finally yield to over-the-barrier diffusion above $V_V$."
   ],
   "equations": [
    {
     "name": "Zero-Bias Degenerate Depletion Width",
     "tex": "W_0 = \\sqrt{\\frac{2\\varepsilon_s}{q}\\left(\\frac{1}{N_A}+\\frac{1}{N_D}\\right)V_{bi}}, \\quad V_{bi} = \\frac{E_g}{q} + V_n + V_p",
     "meaning": "Abrupt-junction depletion-approximation estimate showing why degenerate doping ($W_0 \\lesssim 10\\,\\text{nm}$) is required for zero-bias tunneling (heavy-doping bandgap narrowing slightly lowers effective $E_g$).",
     "vars": [
      [
       "W_0",
       "Zero-bias depletion width",
       "cm"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor permittivity",
       "F/cm"
      ],
      [
       "N_A, N_D",
       "Degenerate acceptor and donor concentrations",
       "cm^{-3}"
      ],
      [
       "V_{bi}",
       "Degenerate built-in potential",
       "V"
      ],
      [
       "V_n, V_p",
       "Conduction- and valence-band degeneracy depths",
       "V"
      ]
     ]
    },
    {
     "name": "Composite Tunnel-Diode Current Model",
     "tex": "I(V) = I_P \\frac{V}{V_P}\\exp\\!\\left(1 - \\frac{V}{V_P}\\right) + I_V \\exp\\!\\left[A_2(V - V_V)\\right] + I_0\\!\\left[\\exp\\!\\left(\\frac{qV}{\\eta k_B T}\\right) - 1\\right]",
     "meaning": "Widely used semi-empirical sum capturing the elastic BTBT peak and NDR region (term 1), trap-assisted excess current around the valley (term 2), and normal minority-carrier diffusion (term 3).",
     "vars": [
      [
       "I_P, V_P",
       "Peak current and peak voltage",
       "A, V"
      ],
      [
       "I_V, V_V",
       "Valley current and valley voltage",
       "A, V"
      ],
      [
       "A_2",
       "Excess-current exponential factor",
       "V^{-1}"
      ],
      [
       "I_0, \\eta",
       "Reverse saturation current and ideality factor",
       "A, 1"
      ]
     ]
    },
    {
     "name": "Resistive Cutoff Frequency",
     "tex": "f_{r0} = \\frac{1}{2\\pi R_n C_j}\\sqrt{\\frac{R_n}{R_s} - 1}",
     "meaning": "Derived from the small-signal NDR circuit ($R_s$ in series with $-R_n \\parallel C_j$) by setting $\\operatorname{Re}(Z) = 0$; above $f_{r0}$ the net resistance turns positive and oscillation or gain ceases (requires $R_n > R_s$).",
     "vars": [
      [
       "f_{r0}",
       "Resistive cutoff frequency",
       "Hz"
      ],
      [
       "R_n",
       "Minimum negative differential resistance magnitude $|dV/dI|$",
       "\\Omega"
      ],
      [
       "C_j",
       "Junction capacitance at bias point",
       "F"
      ],
      [
       "R_s",
       "Series contact and bulk resistance",
       "\\Omega"
      ]
     ]
    }
   ],
   "derivation": [
    "For elastic band-to-band tunneling across a degenerate junction, the net tunneling current scales with the energy overlap integral $I_t \\propto \\int_{E_{cn}}^{E_{vp}} T_t(E)\\,g_c(E)\\,g_v(E)\\left[f_n(E) - f_p(E)\\right] dE$.",
    "At $V = 0$, $f_n(E) = f_p(E)$ so $I_t = 0$. Under forward bias $V > 0$, $E_{Fn} - E_{Fp} = qV$, while the overlap energy window shrinks linearly as $E_{vp} - E_{cn} = q(V_n + V_p - V)$.",
    "For $0 < V < V_P$, the growing occupancy difference $f_n - f_p$ drives current up to $I_P$; for $V_P < V < V_n + V_p$, the collapsing window $q(V_n + V_p - V) \\to 0$ dominates, pulling $I_t$ down to create negative differential resistance $R_d = dV/dI < 0$.",
    "At an NDR operating point, the small-signal impedance of $R_s$ in series with $(-R_n \\parallel C_j)$ (where $R_n = |R_d| > 0$) is $Z(\\omega) = R_s + \\frac{-R_n}{1 - j\\omega R_n C_j}$.",
    "Taking the real part yields $\\operatorname{Re}[Z(\\omega)] = R_s - \\frac{R_n}{1 + \\omega^2 R_n^2 C_j^2}$.",
    "Setting $\\operatorname{Re}[Z(\\omega_{r0})] = 0$ solves directly for the maximum oscillation frequency $f_{r0} = \\frac{\\omega_{r0}}{2\\pi} = \\frac{1}{2\\pi R_n C_j}\\sqrt{\\frac{R_n}{R_s} - 1}$."
   ],
   "example": "1) Zero-bias depletion width in degenerate Si: take a symmetric abrupt Si tunnel diode at $300\\,\\text{K}$ with $N_A = N_D = 8.0\\times 10^{19}\\,\\text{cm}^{-3}$, effective $V_{bi} \\approx 1.20\\,\\text{V}$ (accounting for degeneracy and heavy-doping bandgap narrowing), and $\\varepsilon_s = 1.036\\times 10^{-12}\\,\\text{F/cm}$. Then $W_0 = \\sqrt{\\frac{2\\times 1.036\\times 10^{-12}}{1.602\\times 10^{-19}}\\left(\\frac{2}{8.0\\times 10^{19}}\\right)\\times 1.20} = \\sqrt{3.88\\times 10^{-13}} = 6.23\\times 10^{-7}\\,\\text{cm} = 6.23\\,\\text{nm}$, giving a zero-bias peak field $\\mathcal{E}_{\\max} = 2V_{bi}/W_0 = 3.85\\times 10^6\\,\\text{V/cm}$—strong enough for immediate tunneling.\\n2) Microwave cutoff frequency: a GaAs tunnel diode with minimum negative resistance $R_n = 40\\,\\Omega$, $C_j = 0.50\\,\\text{pF}$, and $R_s = 2.0\\,\\Omega$ has $2\\pi R_n C_j = 1.257\\times 10^{-10}\\,\\text{s}$ and $\\sqrt{R_n/R_s - 1} = \\sqrt{19} = 4.359$, yielding $f_{r0} = \\frac{4.359}{1.257\\times 10^{-10}} = 34.7\\,\\text{GHz}$.",
   "numbers": "Degenerate doping $N_A, N_D \\sim 10^{19}\\text{--}10^{20}\\,\\text{cm}^{-3}$; zero-bias depletion width $W_0 \\approx 5\\text{--}10\\,\\text{nm}$; $V_P \\approx 0.05\\text{--}0.15\\,\\text{V}$, $V_V \\approx 0.3\\text{--}0.5\\,\\text{V}$; typical $\\text{PVCR}$: 3–4 (Si), 5–15 (Ge), 10–20 (GaAs); cutoff frequency $f_{r0} \\sim 10\\text{--}100+\\,\\text{GHz}$.",
   "history": "In 1957, Leo Esaki at Sony discovered anomalous forward negative resistance in heavily doped germanium p-n junctions and explained it via band-to-band quantum tunneling—work that earned him the 1973 Nobel Prize in Physics. As the first practical semiconductor device built squarely on quantum tunneling, the Esaki diode paved the way for resonant tunneling diodes (RTDs) and tunnel FETs (TFETs).",
   "applications": "Employed in microwave/millimeter-wave local oscillators, picosecond pulse triggers and high-speed sampling circuits, radiation-hardened low-noise amplifiers, and (as the slightly less degenerate \"backward diode\") zero-bias microwave detectors.",
   "misconceptions": [
    "\"A tunnel diode is just a lower-voltage Zener diode.\" Correction: Zener diodes are typically not deeply degenerate on both sides, show no forward NDR, and tunnel only under reverse bias; tunnel diodes require bilateral degeneracy so Fermi levels lie inside the bands, yielding forward NDR and immediate reverse conduction from $0\\,\\text{V}$.",
    "\"Negative differential resistance violates conservation of energy by generating power from nothing.\" Correction: Only the local slope $dV/dI$ is negative; total DC power $P = V\\cdot I$ remains strictly positive everywhere, and AC oscillation power comes from the DC bias supply.",
    "\"Silicon tunnel diodes achieve the highest peak-to-valley ratio thanks to mature processing.\" Correction: Silicon's indirect bandgap requires phonon assistance for tunneling, suppressing $I_P$ relative to trap-assisted excess current and limiting Si PVCR to $\\sim 3\\text{--}4$, well below direct-gap GaAs or low-mass Ge."
   ],
   "quiz": [
    {
     "q": "What directly causes the negative differential resistance ($dI/dV < 0$) of a tunnel diode between $V_P$ and $V_V$?",
     "options": [
      "Depletion width expands rapidly under forward bias and blocks diffusion",
      "The energy overlap between filled n-side conduction states and empty p-side valence states shrinks and uncrosses",
      "Minority-carrier lifetime drops abruptly with voltage",
      "Self-heating increases series resistance"
     ],
     "answer": 1,
     "explain": "Increasing forward bias shifts the n-side conduction band upward relative to the p-side valence band, collapsing the elastic-tunneling energy window $q(V_n + V_p - V)$ until direct overlap disappears."
    },
    {
     "q": "Why does the measured valley current $I_V$ exceed the zero current predicted by ideal elastic band-to-band tunneling?",
     "options": [
      "Avalanche multiplication has already started at $V_V$",
      "Heavy-doping band tails and mid-gap defect states enable trap-assisted excess tunneling current",
      "Boltzmann statistics predict infinite current",
      "Ohmic contacts melt under low bias"
     ],
     "answer": 1,
     "explain": "Heavy doping introduces band-tail and defect states inside the forbidden gap, allowing electrons to tunnel inelastically through intermediate states and creating the excess valley current."
    },
    {
     "q": "Why does a tunnel diode conduct strongly even at tiny reverse voltages with no reverse blocking region?",
     "options": [
      "Reverse thermal diffusion current is huge",
      "Degeneracy places filled p-side valence states right beside empty n-side conduction states across a $<10\\,\\text{nm}$ barrier, so any reverse bias opens a wide tunneling window",
      "Its built-in potential is zero",
      "It behaves purely as a metallic resistor"
     ],
     "answer": 1,
     "explain": "With $E_{Fp}$ inside the valence band and $E_{Fn}$ inside the conduction band, any reverse bias immediately aligns occupied p-side valence states with empty n-side conduction states, widening the tunneling window monotonically."
    }
   ]
  },
  "varactor": {
   "summary": "A varactor (varicap) diode is a reverse-biased p-n junction engineered to act as a voltage-controlled capacitor using its bias-dependent depletion capacitance, with tailored doping profiles such as hyperabrupt junctions optimizing tuning range and linearity.",
   "analogy": "Picture a varactor as a parallel-plate capacitor whose plates are pulled apart by voltage instead of a mechanical shaft: the conductive quasi-neutral p and n regions serve as the two plates, and the carrier-free depletion layer acts as the dielectric; increasing reverse bias widens the gap and shrinks the capacitance. The analogy breaks down because real varactors have a nonlinear gap-versus-voltage law, suffer RF loss from bulk series resistance $R_s$, and exhibit self-modulation distortion if the AC signal swing rivals the DC tuning bias.",
   "principle": [
    "Under reverse bias $V_R > 0$ well below breakdown, conduction current and diffusion capacitance $C_d$ are negligible, so the diode behaves nearly purely as a voltage-variable depletion capacitance $C_j(V_R) = \\varepsilon_s A / W(V_R)$. Raising $V_R$ expands the space-charge width $W(V_R)$ and monotonically reduces $C_j$.",
    "The heart of varactor design is doping-profile engineering. For a one-sided $p^+\\text{-}n$ junction with power-law donor profile $N_D(x) = B x^m$, the depletion approximation and small-signal AC assumption ($v_{ac} \\ll V_{bi} + V_R$) yield $C_j(V_R) = C_{j0}(1 + V_R/V_{bi})^{-\\gamma}$, where the grading (sensitivity) exponent is $\\gamma = \\frac{1}{m+2}$. Linearly graded junctions ($m = 1$) give $\\gamma = 1/3$ and abrupt junctions ($m = 0$) give $\\gamma = 1/2$, offering modest tuning ratios. By instead making the doping decrease away from the junction ($m < 0$) in a hyperabrupt junction, engineers achieve $\\gamma \\approx 1\\text{--}2$. Remarkably, when $m = -3/2$ ($\\gamma = 2$), placing the varactor in an LC tank yields $f_0 = \\frac{1}{2\\pi\\sqrt{L C_j}} \\propto (V_{bi} + V_R)^{\\gamma/2} = (V_{bi} + V_R)^1$—perfectly linear frequency tuning with voltage.",
    "At RF and microwave frequencies, performance is governed by quality factor $Q$ and cutoff frequency $f_c$. Parasitic resistance $R_s$ from the undepleted epitaxial layer, substrate, and contacts limits quality factor to $Q(f, V_R) = \\frac{1}{2\\pi f R_s C_j(V_R)} = f_c/f$. This creates a classic trade-off: hyperabrupt profiles deliver wide capacitance tuning ratios ($5\\text{--}20\\times$), but their lightly doped drift layers raise $R_s$ and lower $Q$ compared to abrupt junctions. For millimeter-wave systems, GaAs varactors are favored over silicon because higher electron mobility slashes $R_s$. Under large RF swings, nonlinear modulation of $C_j(V)$ generates harmonics—harnessed intentionally in frequency multipliers and suppressed in VCOs via anti-series back-to-back varactor pairs.",
    "In the interactive animation, sliding reverse bias $V_R$ higher widens the depletion zone, slides $C_j$ down the $C(V)$ curve, and sweeps the LC resonance peak rightward to higher frequency. Switching the doping profile $m$ from graded to abrupt to hyperabrupt steepens $C(V)$ and straightens $f_0(V_R)$ toward a linear ramp, while raising $f$ or $R_s$ flattens and broadens the resonance peak as $Q$ falls."
   ],
   "equations": [
    {
     "name": "Power-Law Varactor C-V Relation",
     "tex": "C_j(V_R) = \\frac{C_{j0}}{\\left(1 + \\dfrac{V_R}{V_{bi}}\\right)^{\\gamma}}, \\quad \\gamma = \\frac{1}{m + 2}",
     "meaning": "Small-signal depletion capacitance under reverse bias ($v_{ac} \\ll V_{bi}+V_R$, depletion approximation) for a one-sided doping profile $N_D(x) = B x^m$: graded ($\\gamma=1/3$), abrupt ($\\gamma=1/2$), hyperabrupt ($\\gamma \\approx 1\\text{--}2$).",
     "vars": [
      [
       "C_j(V_R)",
       "Small-signal depletion capacitance at bias $V_R$",
       "F"
      ],
      [
       "C_{j0}",
       "Zero-bias junction capacitance",
       "F"
      ],
      [
       "V_R",
       "Reverse tuning voltage",
       "V"
      ],
      [
       "V_{bi}",
       "Built-in potential",
       "V"
      ],
      [
       "\\gamma",
       "Capacitance grading (sensitivity) exponent",
       "1"
      ],
      [
       "m",
       "Doping-profile power-law exponent",
       "1"
      ]
     ]
    },
    {
     "name": "LC Tank Resonant Frequency",
     "tex": "f_0(V_R) = \\frac{1}{2\\pi\\sqrt{L\\,C_j(V_R)}} \\propto \\left(V_{bi} + V_R\\right)^{\\gamma / 2}",
     "meaning": "Resonant tuning law for an ideal LC tank (ignoring strays); $\\gamma = 2$ ($m = -3/2$) produces linear frequency-versus-voltage tuning.",
     "vars": [
      [
       "f_0",
       "LC resonant frequency",
       "Hz"
      ],
      [
       "L",
       "Tank inductance",
       "H"
      ],
      [
       "C_j(V_R)",
       "Varactor junction capacitance",
       "F"
      ]
     ]
    },
    {
     "name": "RF Quality Factor & Cutoff Frequency",
     "tex": "Q(f, V_R) = \\frac{1}{2\\pi f R_s C_j(V_R)} = \\frac{f_c(V_R)}{f}, \\quad f_c(V_R) = \\frac{1}{2\\pi R_s C_j(V_R)}",
     "meaning": "Series-RC loss figure of merit at RF/microwave frequencies where parallel leakage resistance $R_p$ is negligible; higher $Q$ reduces oscillator phase noise and filter insertion loss.",
     "vars": [
      [
       "Q",
       "Varactor quality factor",
       "1"
      ],
      [
       "f",
       "Operating RF frequency",
       "Hz"
      ],
      [
       "R_s",
       "Parasitic series resistance",
       "\\Omega"
      ],
      [
       "f_c",
       "Cutoff frequency (where $Q = 1$)",
       "Hz"
      ]
     ]
    }
   ],
   "derivation": [
    "For a one-sided $p^+\\text{-}n$ junction with donor profile $N_D(x) = B x^m$ across $0 \\le x \\le W$, 1D Poisson's equation gives $\\frac{d\\mathcal{E}}{dx} = \\frac{q B}{\\varepsilon_s} x^m$.",
    "Integrating with boundary condition $\\mathcal{E}(W) = 0$ yields $\\mathcal{E}(x) = -\\frac{q B}{\\varepsilon_s(m+1)}(W^{m+1} - x^{m+1})$ (assuming $m > -1$, or a finite inner cutoff for practical hyperabrupt implants).",
    "Integrating again gives the total potential drop $V_{bi} + V_R = -\\int_0^W \\mathcal{E}(x)\\,dx = \\frac{q B}{\\varepsilon_s(m+1)}\\left(W^{m+2} - \\frac{W^{m+2}}{m+2}\\right) = \\frac{q B}{\\varepsilon_s(m+2)} W^{m+2}$.",
    "Solving for depletion width yields $W(V_R) = \\left[\\frac{\\varepsilon_s(m+2)}{q B}(V_{bi}+V_R)\\right]^{\\frac{1}{m+2}} \\propto (V_{bi}+V_R)^{\\gamma}$ with $\\gamma = \\frac{1}{m+2}$.",
    "Substituting into $C_j = \\frac{dQ_j}{dV_R} = \\frac{\\varepsilon_s A}{W(V_R)}$ and normalizing to $C_{j0} = C_j(0)$ gives $C_j(V_R) = C_{j0}\\left(1 + \\frac{V_R}{V_{bi}}\\right)^{-\\gamma}$.",
    "Inserting $C_j(V_R)$ into $f_0 = \\frac{1}{2\\pi\\sqrt{L C_j}}$ gives $f_0 \\propto (V_{bi}+V_R)^{\\gamma/2}$, showing that $\\gamma = 2$ ($m = -3/2$) achieves linear frequency tuning."
   ],
   "example": "An abrupt silicon varactor ($\\gamma = 0.5$) at $300\\,\\text{K}$ has $V_{bi} = 0.75\\,\\text{V}$, $C_{j0} = 40\\,\\text{pF}$, and $R_s = 1.5\\,\\Omega$, tuning an $L = 100\\,\\text{nH}$ tank from $V_R = 1.0\\,\\text{V}$ to $12.0\\,\\text{V}$.\\n1) Capacitance endpoints: $C_j(1\\,\\text{V}) = \\frac{40}{\\sqrt{1 + 1.0/0.75}} = \\frac{40}{1.5275} = 26.2\\,\\text{pF}$; $C_j(12\\,\\text{V}) = \\frac{40}{\\sqrt{1 + 12.0/0.75}} = \\frac{40}{\\sqrt{17}} = 9.70\\,\\text{pF}$, giving a capacitance ratio of $26.2 / 9.70 = 2.70$.\\n2) Resonant frequency sweep: $f_{0,\\min} = \\frac{1}{2\\pi\\sqrt{100\\times 10^{-9}\\times 26.2\\times 10^{-12}}} = 98.4\\,\\text{MHz}$; $f_{0,\\max} = \\frac{1}{2\\pi\\sqrt{100\\times 10^{-9}\\times 9.70\\times 10^{-12}}} = 161.6\\,\\text{MHz}$ (frequency ratio $\\sqrt{2.70} = 1.64$, spanning the FM/VHF band).\\n3) Quality factor at $V_R = 12\\,\\text{V}$ and $f = 161.6\\,\\text{MHz}$: $f_c = \\frac{1}{2\\pi(1.5)(9.70\\times 10^{-12})} = 10.9\\,\\text{GHz}$, yielding $Q = f_c / f = 10.9\\,\\text{GHz} / 161.6\\,\\text{MHz} \\approx 68$.",
   "numbers": "Typical capacitance $C_j \\sim 0.5\\text{--}500\\,\\text{pF}$; tuning ratio $2\\text{--}4\\times$ (abrupt) vs. $5\\text{--}20+\\times$ (hyperabrupt); series resistance $R_s \\sim 0.3\\text{--}3\\,\\Omega$; cutoff frequency $f_c \\sim 10\\text{--}100\\,\\text{GHz}$ (Si) and $500\\,\\text{GHz}\\text{--}1+\\,\\text{THz}$ (GaAs millimeter-wave).",
   "history": "In the late 1950s, Bell Labs and Pacific Semiconductors (which trademarked \"Varicap\" in 1958–1959) commercialized epitaxial and diffused varactor diodes to replace bulky mechanical air-variable capacitors. The introduction of hyperabrupt epitaxial and ion-implanted profiles in the early 1960s unlocked broadband linear electronic tuning, powering phase-locked loops, television tuners, and modern wireless RF front-ends.",
   "applications": "Core tuning elements in voltage-controlled oscillators (VCOs), PLL frequency synthesizers, electronically tunable RF filters, and phase shifters, as well as nonlinear elements in microwave frequency multipliers and low-noise parametric amplifiers.",
   "misconceptions": [
    "\"Varactors use forward-bias diffusion capacitance because it is much larger.\" Correction: Forward bias brings large parallel conductance that destroys quality factor $Q$ and wastes DC power; varactors must stay strictly reverse-biased to exploit low-loss depletion capacitance.",
    "\"Increasing reverse bias lowers capacitance indefinitely.\" Correction: Once the depletion region punches through the epitaxial layer into the heavily doped $n^+$ substrate, $W$ stops growing and $C_j$ flattens out—well before avalanche breakdown $V_{\\text{BR}}$ sets a hard voltage ceiling, while package capacitance adds a fixed floor.",
    "\"Hyperabrupt varactors outperform abrupt varactors in every respect.\" Correction: While hyperabrupt profiles offer wider tuning ratios and linear frequency control ($\\gamma \\approx 1\\text{--}2$), their lightly doped drift region increases $R_s$ and degrades $Q$, so low-phase-noise microwave designs often prefer abrupt or GaAs varactors."
   ],
   "quiz": [
    {
     "q": "In an LC tank with fixed inductance $L$, which capacitance grading exponent $\\gamma$ theoretically yields a strictly linear relation between resonant frequency $f_0$ and $(V_{bi} + V_R)$?",
     "options": [
      "$\\gamma = 1/3$ (linearly graded)",
      "$\\gamma = 1/2$ (abrupt)",
      "$\\gamma = 1$",
      "$\\gamma = 2$ (hyperabrupt, $m = -3/2$)"
     ],
     "answer": 3,
     "explain": "Since $f_0 \\propto C_j^{-1/2} \\propto (V_{bi} + V_R)^{\\gamma/2}$, linear tuning requires $\\gamma/2 = 1$, i.e., $\\gamma = 2$ ($m = -3/2$)."
    },
    {
     "q": "As reverse bias $V_R$ is increased on a varactor (below breakdown and prior to punch-through) at a fixed RF frequency $f$, how do $W$, $C_j$, and $Q$ change?",
     "options": [
      "$W$ widens, $C_j$ decreases, and $Q$ increases",
      "$W$ narrows, $C_j$ increases, and $Q$ increases",
      "$W$ widens, $C_j$ decreases, and $Q$ decreases",
      "$W$ is constant, $C_j$ decreases, and $Q$ is constant"
     ],
     "answer": 0,
     "explain": "Higher reverse bias widens $W$ and lowers $C_j = \\varepsilon_s A/W$ (and slightly reduces $R_s$ by depleting more of the lightly doped epi layer), so $Q = 1/(2\\pi f R_s C_j)$ rises significantly."
    },
    {
     "q": "How do RF VCO designers suppress capacitance self-modulation and even-order harmonic distortion caused by large AC voltage swings across a varactor?",
     "options": [
      "Forward-bias the varactor into conduction",
      "Connect two matched varactors back-to-back in anti-series with the DC tuning bias applied to the center node",
      "Shunt the varactor with a small resistor",
      "Replace the varactor with a slow power rectifier"
     ],
     "answer": 1,
     "explain": "In an anti-series back-to-back pair, an RF swing raises the reverse bias on one diode while lowering it equally on the other, canceling first-order capacitance modulation and even-order distortion."
    }
   ]
  },
  "schottky": {
   "summary": "A Schottky barrier diode (SBD) is a majority-carrier rectifying metal–semiconductor junction governed by thermionic emission over an interfacial energy barrier, combining low forward voltage drop with picosecond-class switching speed.",
   "analogy": "Picture a Schottky barrier as a fixed-height dam separating a reservoir (the n-type semiconductor conduction band) from the ocean (the metal Fermi sea). Forward bias raises the reservoir level so abundant majority-carrier electrons spill over the dam into the metal, while reverse bias lowers it, leaving only a tiny thermal trickle coming back from the sea. The analogy breaks down in two key ways: electron energies follow an exponentially decaying Boltzmann tail rather than a flat water surface—producing an exponential $I\\text{–}V$ law—and the barrier width lives inside a bias-dependent depletion region whose effective height is further perturbed by interface-state pinning and image-force lowering.",
   "principle": [
    "When a metal of work function $q\\phi_m$ contacts an n-type semiconductor with electron affinity $q\\chi$ and work function $q\\phi_s$ (with $\\phi_m > \\phi_s$), electrons flow into the metal until the Fermi levels $E_F$ align. This leaves behind a positively charged depletion region of ionized donors of width $W_d$ in the semiconductor and a sheet of negative charge within $< 0.1\\text{ nm}$ at the metal surface, bending the semiconductor bands upward by a built-in potential $V_{bi} = \\phi_{Bn} - \\phi_n$. In the ideal, trap-free Schottky–Mott limit, the barrier seen from the metal is fixed solely by bulk material constants: $q\\phi_{Bn} = q(\\phi_m - \\chi)$.",
    "Under forward bias $V_A > 0$ (metal positive relative to n-type semiconductor), the semiconductor-side barrier drops to $q(V_{bi} - V_A)$, allowing exponentially more conduction-band electrons to surmount the peak, while the metal-side barrier $q\\phi_{Bn}$ remains nearly constant (neglecting image-force lowering). In high-mobility semiconductors such as Si and GaAs—where the electron mean free path greatly exceeds the distance over which the barrier drops by $k_B T$ near its peak—transport is controlled by Bethe's thermionic emission (TE) theory: $J = J_S [\\exp(qV_A / n k_B T) - 1]$.",
    "Unlike a PN junction that conducts via minority-carrier diffusion and recombination, a Schottky diode is a majority-carrier device: electrons injected into the metal thermalize instantaneously as majority carriers, storing virtually no minority-carrier charge. Switching from forward to reverse bias therefore avoids minority-carrier reverse-recovery tails and is limited mainly by depletion capacitance $C_j$. Because $q\\phi_{Bn}$ is typically much smaller than $E_g$, the saturation current density $J_S$ is $10^5\\text{–}10^7$ times larger than in a Si PN diode of equal area, cutting forward voltage drop to $0.2\\text{–}0.4\\text{ V}$ (versus $0.6\\text{–}0.7\\text{ V}$ for Si PN) at the trade-off of higher reverse leakage and lower breakdown voltage.",
    "Moving the interactive sliders reveals each mechanism directly: raising the metal work function $\\phi_m$ increases $q\\phi_{Bn}$ and suppresses leakage; raising doping $N_D$ compresses $W_d \\propto N_D^{-1/2}$ and intensifies the interface electric field; forward bias $V_A$ flattens the semiconductor band bending and floods thermionic carriers across the junction, whereas reverse bias widens $W_d$; and raising temperature $T$ drives an exponential surge in $J_S$ via $T^2 \\exp(-q\\phi_{Bn}/k_B T)$."
   ],
   "equations": [
    {
     "name": "Schottky–Mott Barrier Height",
     "tex": "q\\phi_{Bn} = q(\\phi_m - \\chi)",
     "meaning": "Ideal electron barrier height for a metal on an n-type semiconductor; for p-type, $q\\phi_{Bp} = E_g - q(\\phi_m - \\chi)$ so $q(\\phi_{Bn} + \\phi_{Bp}) = E_g$. Valid only in the ideal interface limit with negligible interface states and zero image-force lowering.",
     "vars": [
      [
       "q\\phi_{Bn}",
       "Schottky barrier height (n-type)",
       "\\text{eV}"
      ],
      [
       "q\\phi_m",
       "Metal work function",
       "\\text{eV}"
      ],
      [
       "q\\chi",
       "Semiconductor electron affinity",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Built-in Potential & Depletion Width",
     "tex": "V_{bi} = \\phi_{Bn} - \\frac{k_B T}{q}\\ln\\left(\\frac{N_C}{N_D}\\right), \\quad W_d = \\sqrt{\\frac{2\\varepsilon_s (V_{bi} - V_A)}{q N_D}}",
     "meaning": "Equilibrium band bending and bias-dependent one-sided depletion width. Assumes an abrupt junction, full-depletion approximation (neglecting the $k_B T/q$ majority-carrier tail), non-degenerate Boltzmann statistics, and complete donor ionization.",
     "vars": [
      [
       "V_{bi}",
       "Built-in potential",
       "\\text{V}"
      ],
      [
       "N_C",
       "Effective conduction-band density of states",
       "\\text{cm}^{-3}"
      ],
      [
       "N_D",
       "Donor doping concentration",
       "\\text{cm}^{-3}"
      ],
      [
       "W_d",
       "Depletion region width",
       "\\text{cm}"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor permittivity",
       "\\text{F}\\cdot\\text{cm}^{-1}"
      ],
      [
       "V_A",
       "Applied bias (forward positive)",
       "\\text{V}"
      ]
     ]
    },
    {
     "name": "Thermionic Emission Current–Voltage Law",
     "tex": "J = J_S \\left[\\exp\\left(\\frac{q V_A}{n k_B T}\\right) - 1\\right], \\quad J_S = A^* T^2 \\exp\\left(-\\frac{q\\phi_{Bn}}{k_B T}\\right)",
     "meaning": "Bethe thermionic emission law governing high-mobility Schottky diodes. Valid when $q\\phi_{Bn} \\gg k_B T$, carrier thermal equilibrium near the barrier peak holds, and tunneling is negligible (low to moderate doping); the ideality factor $n \\approx 1.0$ (typically $1.02\\text{–}1.15$ with image-force lowering or interfacial layers).",
     "vars": [
      [
       "J",
       "Forward current density",
       "\\text{A}\\cdot\\text{cm}^{-2}"
      ],
      [
       "J_S",
       "Reverse saturation current density",
       "\\text{A}\\cdot\\text{cm}^{-2}"
      ],
      [
       "A^*",
       "Effective Richardson constant ($\\approx 110$ for n-Si)",
       "\\text{A}\\cdot\\text{cm}^{-2}\\cdot\\text{K}^{-2}"
      ],
      [
       "T",
       "Absolute temperature",
       "\\text{K}"
      ],
      [
       "n",
       "Ideality factor",
       "\\text{dimensionless}"
      ]
     ]
    }
   ],
   "derivation": [
    "Align the vacuum and Fermi levels of an ideal trap-free metal and n-type semiconductor: the interfacial barrier is $q\\phi_{Bn} = q(\\phi_m - \\chi)$, while in the bulk $E_C - E_F = q\\phi_n = k_B T \\ln(N_C/N_D)$, giving $V_{bi} = \\phi_{Bn} - \\phi_n$.",
    "Under the full-depletion approximation, solve Poisson's equation $\\frac{d^2\\psi}{dx^2} = -\\frac{q N_D}{\\varepsilon_s}$ for $0 < x < W_d$ with $\\mathcal{E}(W_d) = 0$ and total potential drop $V_{bi} - V_A$ to obtain $W_d = \\sqrt{\\frac{2\\varepsilon_s (V_{bi} - V_A)}{q N_D}}$ and peak field $\\mathcal{E}_m = \\frac{q N_D W_d}{\\varepsilon_s}$.",
    "To find the semiconductor-to-metal thermionic current density $J_{s\\to m}$, note that only electrons whose normal kinetic energy satisfies $\\frac{1}{2} m^* v_x^2 \\ge q(V_{bi} - V_A)$ can surmount the barrier.",
    "Using Boltzmann statistics, the electron density in velocity space is $dn = 2\\left(\\frac{m^*}{h}\\right)^3 \\exp\\left(-\\frac{E_C - E_F + \\frac{1}{2}m^* v^2}{k_B T}\\right) dv_x dv_y dv_z$; integrate $J_{s\\to m} = \\int q v_x\\,dn$ over $v_x \\ge v_{x0} = \\sqrt{2q(V_{bi}-V_A)/m^*}$ and all $v_y, v_z$.",
    "The transverse integrals yield $\\frac{2\\pi k_B T}{m^*}$ and the normal integral yields $\\frac{k_B T}{m^*}\\exp\\left[-\\frac{q(V_{bi}-V_A)}{k_B T}\\right]$. Substituting $\\phi_n + V_{bi} = \\phi_{Bn}$ gives $J_{s\\to m} = \\left(\\frac{4\\pi q m^* k_B^2}{h^3}\\right) T^2 \\exp\\left(-\\frac{q\\phi_{Bn}}{k_B T}\\right)\\exp\\left(\\frac{qV_A}{k_B T}\\right) = A^* T^2 \\exp\\left(-\\frac{q\\phi_{Bn}}{k_B T}\\right)\\exp\\left(\\frac{qV_A}{k_B T}\\right)$.",
    "At thermal equilibrium ($V_A = 0$), net current vanishes, so the bias-independent metal-to-semiconductor flux must equal $J_{m\\to s} = J_S = A^* T^2 \\exp(-q\\phi_{Bn}/k_B T)$. Taking $J = J_{s\\to m} - J_{m\\to s}$ produces $J = J_S[\\exp(qV_A/k_B T) - 1]$."
   ],
   "example": "Consider an n-Si Schottky diode at $T = 300\\text{ K}$ ($E_g = 1.12\\text{ eV}$, $\\varepsilon_r = 11.7$, $N_C = 2.8\\times 10^{19}\\text{ cm}^{-3}$, $A^* = 110\\text{ A}\\cdot\\text{cm}^{-2}\\cdot\\text{K}^{-2}$) with $q\\phi_{Bn} = 0.70\\text{ eV}$, $N_D = 1\\times 10^{16}\\text{ cm}^{-3}$, and $n = 1.0$. At $300\\text{ K}$, $k_B T/q = 0.02585\\text{ V}$, giving $\\phi_n = 0.02585 \\times \\ln(2.8\\times 10^{19}/10^{16}) = 0.205\\text{ V}$ and $V_{bi} = 0.70 - 0.205 = 0.495\\text{ V}$. With $\\varepsilon_s = 11.7 \\times 8.854\\times 10^{-14} = 1.036\\times 10^{-12}\\text{ F/cm}$, the zero-bias depletion width is $W_d(0) = \\sqrt{\\frac{2 \\times 1.036\\times 10^{-12} \\times 0.495}{1.602\\times 10^{-19} \\times 10^{16}}} = 2.53\\times 10^{-5}\\text{ cm} = 253\\text{ nm}$. The saturation current density is $J_S = 110 \\times 300^2 \\times \\exp(-0.70/0.02585) = 9.9\\times 10^6 \\times 1.736\\times 10^{-12} = 1.72\\times 10^{-5}\\text{ A/cm}^2$ ($17.2\\ \\mu\\text{A/cm}^2$). To reach a forward current density of $J = 10\\text{ A/cm}^2$, the required forward drop is $V_F \\approx 0.02585 \\times \\ln(10 / 1.72\\times 10^{-5}) = 0.343\\text{ V}$—roughly $0.37\\text{ V}$ lower than a comparable Si PN diode ($\\approx 0.71\\text{ V}$).",
   "numbers": "Si barrier heights $q\\phi_{Bn} \\approx 0.5\\text{–}0.85\\text{ eV}$; SiC barriers $1.0\\text{–}1.5\\text{ eV}$; Si SBD forward drop $V_F \\approx 0.2\\text{–}0.45\\text{ V}$ with $J_S \\sim 10^{-7}\\text{–}10^{-4}\\text{ A/cm}^2$; negligible minority-carrier reverse recovery ($t_{rr}$ limited only by $C_j$, ps–ns); $A^* \\approx 110\\text{ A}\\cdot\\text{cm}^{-2}\\cdot\\text{K}^{-2}$ (n-Si), $30\\text{ A}\\cdot\\text{cm}^{-2}\\cdot\\text{K}^{-2}$ (p-Si).",
   "history": "Ferdinand Braun observed metal–semiconductor rectification in 1874, but its physical basis awaited Walter Schottky and Nevill Mott's independent depletion-barrier models in 1938 and Hans Bethe's thermionic emission theory in 1942. These breakthroughs enabled wartime radar microwave detectors and remain the cornerstone of modern power rectification and RF semiconductor electronics.",
   "applications": "Used extensively as high-frequency rectifiers and freewheeling diodes in switch-mode power supplies, RF/microwave mixers and detectors, low-drop clamping and reverse-polarity protection, and high-voltage SiC power modules for electric vehicles and solar inverters.",
   "misconceptions": [
    "Misconception: 'A Schottky diode has zero reverse-recovery current and therefore zero switching loss.' Correction: While minority-carrier storage charge is virtually absent, the junction depletion capacitance $C_j$ still charges and discharges during voltage swings, producing capacitive switching current and loss.",
    "Misconception: 'Choosing any metal lets you tune a Si Schottky barrier freely from $0.1\\text{ eV}$ to $1.1\\text{ eV}$.' Correction: High interface-state densities on covalent semiconductors like Si and GaAs pin the Fermi level, clustering most n-Si barriers around $0.6\\text{–}0.8\\text{ eV}$ despite wide metal work-function swings.",
    "Misconception: 'Lower forward drop makes Si Schottky diodes strictly superior to PN diodes at high voltage and high temperature.' Correction: A smaller barrier causes $J_S$ to explode exponentially with temperature, risking thermal runaway; Si SBDs are typically capped below $100\\text{–}200\\text{ V}$, whereas higher voltages require wide-bandgap SiC SBDs."
   ],
   "quiz": [
    {
     "q": "Why does a Si Schottky diode switch faster and turn on at a lower forward voltage than a Si PN diode of the same area and current?",
     "options": [
      "It conducts via majority-carrier thermionic emission with virtually no minority-carrier charge storage and a much higher $J_S$",
      "Its depletion width is identically zero, eliminating both capacitance and series resistance",
      "Heavy hole injection from the metal enhances conductivity modulation in the drift region",
      "Contact with a metal cuts the silicon bandgap in half"
     ],
     "answer": 0,
     "explain": "Majority-carrier thermionic emission over a barrier $q\\phi_{Bn} < E_g$ yields a $J_S$ that is $10^5\\text{–}10^7$ times higher than in a Si PN junction (lowering $V_F$) and eliminates minority-carrier storage delay during turn-off."
    },
    {
     "q": "If an n-Si Schottky barrier height $q\\phi_{Bn}$ is raised from $0.70\\text{ eV}$ to $0.80\\text{ eV}$ at $300\\text{ K}$ with all else fixed, how does $J_S$ change?",
     "options": [
      "It decreases by roughly a factor of $48$",
      "It increases by roughly a factor of $48$",
      "It decreases by roughly a factor of $10$",
      "It remains virtually unchanged"
     ],
     "answer": 0,
     "explain": "From $J_S = A^* T^2 \\exp(-q\\phi_{Bn}/k_B T)$, increasing $q\\phi_{Bn}$ by $0.10\\text{ eV}$ at $k_B T = 0.02585\\text{ eV}$ scales $J_S$ by $\\exp(-0.10/0.02585) = \\exp(-3.87) \\approx 1/48$."
    },
    {
     "q": "In the ideal Schottky–Mott model, raising n-Si doping from $10^{16}\\text{ cm}^{-3}$ to $10^{17}\\text{ cm}^{-3}$ at fixed metal and bias causes which change?",
     "options": [
      "$q\\phi_{Bn}$ is unchanged, $V_{bi}$ increases slightly, and $W_d$ shrinks significantly",
      "$q\\phi_{Bn}$ drops sharply and $W_d$ widens significantly",
      "$q\\phi_{Bn}$ increases sharply while $V_{bi}$ decreases",
      "Both $V_{bi}$ and $W_d$ remain unchanged"
     ],
     "answer": 0,
     "explain": "Ideal $q\\phi_{Bn} = q(\\phi_m - \\chi)$ does not depend on doping; higher $N_D$ shrinks $\\phi_n = (k_B T/q)\\ln(N_C/N_D)$ so $V_{bi}$ rises slightly, while $W_d \\propto \\sqrt{V_{bi}/N_D}$ shrinks by roughly a factor of $3$."
    }
   ]
  },
  "fermi_pinning": {
   "summary": "Fermi-level pinning locks the Schottky barrier height against metal work-function changes, while image-force lowering rounds down the barrier peak under high electric fields—the two dominant non-ideal effects governing real metal–semiconductor junctions.",
   "analogy": "Fermi-level pinning acts like a stiff centering spring on a door hinge: no matter how hard you push with a different metal work function, the interface Fermi level snaps back near its neutral position. Image-force lowering is like holding a magnet near a steel plate: as an electron pulls away from the metal, its induced positive 'image charge' tugs it back, and combining that pull with the depletion field shaves down and rounds the sharp barrier peak. The analogy breaks down because pinning stems from quantum interface states (including metal-induced gap states, MIGS) forming an atomic-scale dipole, and the classical image potential diverges unphysically within an atomic spacing ($\\lesssim 0.2\\text{ nm}$) of the metal where many-body exchange-correlation physics takes over.",
   "principle": [
    "The ideal Schottky–Mott rule $\\phi_{Bn} = \\phi_m - \\chi$ predicts a $> 0.8\\text{ V}$ barrier swing on n-Si ($\\chi \\approx 4.05\\text{ V}$) between Al ($\\phi_m \\approx 4.28\\text{ V}$) and Au ($\\phi_m \\approx 5.10\\text{ V}$), yet experiments measure only $\\sim 0.1\\text{ V}$. In 1947 John Bardeen explained this insensitivity through high-density gap states $D_{it}$ at the semiconductor surface. Later, Heine and Tersoff showed that even an atomically pristine metal–semiconductor interface harbors intrinsic metal-induced gap states (MIGS)—the exponentially decaying tails of metal wavefunctions inside the semiconductor bandgap. These states share a charge neutrality level (CNL) at energy $q\\phi_0$ above $E_V$: pushing $E_F$ above the CNL charges the interface negatively, while pulling it below charges it positively, opposing the shift.",
    "In the Cowley–Sze interfacial-layer model, an ultrathin transition layer of thickness $\\delta \\approx 0.5\\text{ nm}$ and permittivity $\\varepsilon_i$ absorbs part of the work-function difference via an interface dipole. The resulting barrier interpolates linearly as $\\phi_{Bn} = S(\\phi_m - \\chi) + (1-S)(E_g/q - \\phi_0)$, with pinning factor $S = (1 + q\\delta D_{it}/\\varepsilon_i)^{-1}$ (for $D_{it}$ in $\\text{cm}^{-2}\\cdot\\text{eV}^{-1}$). As $D_{it} \\to 0$, $S \\to 1$ recovers the Schottky–Mott limit; as $D_{it} \\gtrsim 10^{14}\\text{ cm}^{-2}\\cdot\\text{eV}^{-1}$, $S \\to 0$ enters the strongly pinned Bardeen limit, locking $q\\phi_{Bn} \\approx E_g - q\\phi_0$ (roughly $\\frac{2}{3} E_g \\approx 0.7\\text{ eV}$ for n-Si).",
    "Even for a fixed zero-field barrier $\\phi_{Bn0}$, an electron at distance $x$ from a metal surface induces a positive image charge $+q$ at $-x$, generating an attractive potential energy $-\\frac{q^2}{16\\pi\\varepsilon_s x}$ (strictly using the high-frequency permittivity $\\varepsilon_s'$, which equals $\\varepsilon_s = 11.7\\varepsilon_0$ for non-polar Si). Superposing this image potential with the nearly uniform interfacial depletion field $\\mathcal{E}_m$ shifts the barrier peak inside the semiconductor to $x_m = \\sqrt{\\frac{q}{16\\pi\\varepsilon_s \\mathcal{E}_m}}$ (typically $1\\text{–}3\\text{ nm}$) and lowers its height by $\\Delta\\phi_B = \\sqrt{\\frac{q\\mathcal{E}_m}{4\\pi\\varepsilon_s}}$.",
    "Image-force lowering directly reshapes device $I\\text{–}V$ curves: as reverse bias $V_R$ increases, $\\mathcal{E}_m \\propto (V_{bi}+V_R)^{1/2}$ grows, so $\\Delta\\phi_B \\propto (V_{bi}+V_R)^{1/4}$ lowers the barrier continuously and causes reverse leakage $J_R \\propto \\exp(q\\Delta\\phi_B/k_B T)$ to climb instead of saturating flat. Under forward bias, the weak voltage dependence of $\\Delta\\phi_B$ also nudges the ideality factor slightly above unity ($n \\approx 1.02\\text{–}1.05$).",
    "In the interactive visualization, increasing the interface-state density $D_{it}$ flattens the $\\phi_{Bn}$ vs. $\\phi_m$ slope $S$ toward the horizontal Bardeen pinning line; raising reverse bias $V_R$ or doping $N_D$ visibly rounds and depresses the barrier crest by $\\Delta\\phi_B$, pulls $x_m$ closer to the metal, and lifts the reverse-leakage curve."
   ],
   "equations": [
    {
     "name": "Cowley–Sze Pinning Relation",
     "tex": "\\phi_{Bn} = S(\\phi_m - \\chi) + (1 - S)\\left(\\frac{E_g}{q} - \\phi_0\\right), \\quad S = \\frac{1}{1 + \\frac{q \\delta D_{it}}{\\varepsilon_i}}",
     "meaning": "Interpolates between the ideal Schottky–Mott limit ($S=1$) and the strongly pinned Bardeen limit ($S=0$). Assumes uniform interface-state density across the gap and an electron-transparent atomic interfacial layer $\\delta \\approx 0.5\\text{ nm}$; $D_{it}$ is expressed in $\\text{cm}^{-2}\\cdot\\text{eV}^{-1}$.",
     "vars": [
      [
       "S",
       "Pinning factor ($\\partial\\phi_{Bn}/\\partial\\phi_m$)",
       "\\text{dimensionless}"
      ],
      [
       "\\phi_0",
       "Charge neutrality level above $E_V$",
       "\\text{V}"
      ],
      [
       "D_{it}",
       "Interface-state density",
       "\\text{cm}^{-2}\\cdot\\text{eV}^{-1}"
      ],
      [
       "\\delta",
       "Interfacial layer thickness ($\\sim 0.5\\text{ nm}$)",
       "\\text{cm}"
      ],
      [
       "\\varepsilon_i",
       "Interfacial layer permittivity",
       "\\text{F}\\cdot\\text{cm}^{-1}"
      ]
     ]
    },
    {
     "name": "Image-Force Lowering & Peak Position",
     "tex": "\\Delta\\phi_B = \\sqrt{\\frac{q \\mathcal{E}_m}{4\\pi \\varepsilon_s}}, \\quad x_m = \\sqrt{\\frac{q}{16\\pi \\varepsilon_s \\mathcal{E}_m}}",
     "meaning": "Barrier reduction and peak offset from combining image attraction with interfacial field $\\mathcal{E}_m$. Valid when $W_d \\gg x_m$ (nearly constant field near the interface) and $x_m$ exceeds lattice spacing ($\\gtrsim 0.5\\text{ nm}$); use the optical permittivity $\\varepsilon_s'$ in polar semiconductors.",
     "vars": [
      [
       "\\Delta\\phi_B",
       "Image-force barrier lowering",
       "\\text{V}"
      ],
      [
       "x_m",
       "Distance of barrier maximum from metal",
       "\\text{cm}"
      ],
      [
       "\\mathcal{E}_m",
       "Peak depletion electric field at interface",
       "\\text{V}\\cdot\\text{cm}^{-1}"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor high-frequency permittivity",
       "\\text{F}\\cdot\\text{cm}^{-1}"
      ]
     ]
    },
    {
     "name": "Effective Barrier & Reverse Leakage",
     "tex": "\\phi_{Bn,\\text{eff}} = \\phi_{Bn0} - \\Delta\\phi_B, \\quad J_R \\approx A^* T^2 \\exp\\left[-\\frac{q(\\phi_{Bn0} - \\Delta\\phi_B)}{k_B T}\\right]",
     "meaning": "Reverse thermionic leakage density for $|V_R| \\gg k_B T/q$, explaining the non-saturating rise $\\ln J_R \\propto (V_{bi}+V_R)^{1/4}$ before tunneling or avalanche breakdown sets in.",
     "vars": [
      [
       "\\phi_{Bn,\\text{eff}}",
       "Effective Schottky barrier height",
       "\\text{V}"
      ],
      [
       "\\phi_{Bn0}",
       "Zero-field (flat-band) barrier height",
       "\\text{V}"
      ],
      [
       "J_R",
       "Reverse leakage current density",
       "\\text{A}\\cdot\\text{cm}^{-2}"
      ]
     ]
    }
   ],
   "derivation": [
    "For Fermi-level pinning across an interfacial layer of thickness $\\delta$, charge neutrality links the metal charge $Q_m$, semiconductor depletion charge $Q_{sc}$, and interface-state charge $Q_{it} = -q D_{it}(E_g/q - \\phi_0 - \\phi_{Bn})$ via $Q_m + Q_{it} + Q_{sc} = 0$.",
    "The dipole voltage across the layer is $\\Delta = -\\frac{Q_m \\delta}{\\varepsilon_i} = \\frac{(Q_{it}+Q_{sc})\\delta}{\\varepsilon_i}$, while energy conservation requires $\\phi_m - \\chi = \\phi_{Bn} + \\Delta$. Neglecting the smaller $Q_{sc}$ term at moderate doping and solving for $\\phi_{Bn}$ yields $\\phi_{Bn} = S(\\phi_m - \\chi) + (1-S)(E_g/q - \\phi_0)$ with $S = (1 + q\\delta D_{it}/\\varepsilon_i)^{-1}$.",
    "For image-force lowering, an electron at position $x > 0$ experiences an attractive Coulomb force from its $+q$ image at $-x$: $F(x) = -\\frac{q^2}{4\\pi\\varepsilon_s(2x)^2} = -\\frac{q^2}{16\\pi\\varepsilon_s x^2}$.",
    "Integrating from $\\infty$ to $x$ gives the image potential energy $U_{\\text{img}}(x) = -\\frac{q^2}{16\\pi\\varepsilon_s x}$. Adding the linear potential of the interfacial field $\\mathcal{E}_m$ (approximately constant for $x \\ll W_d$) yields $U(x) = q\\phi_{Bn0} - q\\mathcal{E}_m x - \\frac{q^2}{16\\pi\\varepsilon_s x}$.",
    "Setting the derivative $\\frac{dU}{dx} = -q\\mathcal{E}_m + \\frac{q^2}{16\\pi\\varepsilon_s x^2} = 0$ locates the rounded barrier maximum at $x_m = \\sqrt{\\frac{q}{16\\pi\\varepsilon_s \\mathcal{E}_m}}$.",
    "Substituting $x_m$ back into $U(x)$ gives the barrier reduction $q\\Delta\\phi_B = q\\mathcal{E}_m x_m + \\frac{q^2}{16\\pi\\varepsilon_s x_m} = 2q\\mathcal{E}_m x_m = q\\sqrt{\\frac{q\\mathcal{E}_m}{4\\pi\\varepsilon_s}}$, hence $\\Delta\\phi_B = \\sqrt{\\frac{q\\mathcal{E}_m}{4\\pi\\varepsilon_s}}$."
   ],
   "example": "(1) Pinning: Take n-Si ($E_g = 1.12\\text{ eV}$, $\\chi = 4.05\\text{ V}$, $\\phi_0 = 0.35\\text{ V}$) with $\\delta = 0.5\\text{ nm} = 5\\times 10^{-8}\\text{ cm}$, $\\varepsilon_i = \\varepsilon_0 = 8.854\\times 10^{-14}\\text{ F/cm}$, and $D_{it} = 5\\times 10^{13}\\text{ cm}^{-2}\\cdot\\text{eV}^{-1}$. Then $q\\delta D_{it}/\\varepsilon_i = (1.602\\times 10^{-19} \\times 5\\times 10^{-8} \\times 5\\times 10^{13})/(8.854\\times 10^{-14}) = 4.52$, yielding $S = 1/(1+4.52) = 0.181$. Whereas the ideal rule predicts $1.05\\text{ V}$ for Au ($\\phi_m = 5.10\\text{ V}$) and $0.23\\text{ V}$ for Al ($\\phi_m = 4.28\\text{ V}$)—a $0.82\\text{ V}$ spread—pinning compresses them to $\\phi_{Bn}(\\text{Au}) = 0.181(1.05) + 0.819(0.77) = 0.82\\text{ V}$ and $\\phi_{Bn}(\\text{Al}) = 0.181(0.23) + 0.819(0.77) = 0.67\\text{ V}$, a spread of only $0.15\\text{ V}$. (2) Image-force lowering: For $N_D = 1\\times 10^{16}\\text{ cm}^{-3}$, $V_{bi} = 0.50\\text{ V}$, $V_R = 10\\text{ V}$, and $\\varepsilon_s = 1.036\\times 10^{-12}\\text{ F/cm}$, the peak field is $\\mathcal{E}_m = \\sqrt{\\frac{2 \\times 1.602\\times 10^{-19} \\times 10^{16} \\times 10.5}{1.036\\times 10^{-12}}} = 1.80\\times 10^5\\text{ V/cm}$. Thus $\\Delta\\phi_B = \\sqrt{\\frac{1.602\\times 10^{-19} \\times 1.80\\times 10^5}{4\\pi \\times 1.036\\times 10^{-12}}} = 0.0471\\text{ V}$ ($47.1\\text{ mV}$) at $x_m = \\Delta\\phi_B/(2\\mathcal{E}_m) = 1.31\\text{ nm}$. At $300\\text{ K}$, this $47.1\\text{ mV}$ drop multiplies reverse leakage by $\\exp(0.0471/0.02585) = 6.2\\times$.",
   "numbers": "Pinning factor $S$: $\\approx 0.1\\text{–}0.2$ (Si), $\\approx 0.05\\text{–}0.1$ (GaAs), up to $0.6\\text{–}1.0$ (ionic wide-gap materials like ZnO, SiO$_2$); image-force lowering $\\Delta\\phi_B \\approx 10\\text{–}110\\text{ mV}$ for $\\mathcal{E}_m = 10^4\\text{–}10^6\\text{ V/cm}$, with $x_m \\approx 0.5\\text{–}5\\text{ nm}$.",
   "history": "In 1947 John Bardeen proposed surface-state pinning to explain why Si and Ge point-contact rectifiers barely responded to changing metals—an insight that catalyzed the invention of the transistor later that year. Cowley and Sze (1965) formalized the interfacial-layer pinning model, while Heine (1965) and Tersoff (1984) established intrinsic MIGS theory; Schottky had predicted the image-force effect back in 1914 for vacuum emission before its application to solid-state junctions.",
   "applications": "In advanced CMOS and 2D-material transistors, engineers insert ultrathin dipole interlayers (e.g., $\\text{TiO}_2$) or van der Waals contacts to 'depin' the Fermi level and slash contact resistance; in high-voltage power Schottky diodes, guard rings and junction-barrier Schottky (JBS) structures shield the interface from high $\\mathcal{E}_m$ to suppress image-force leakage.",
   "misconceptions": [
    "Misconception: 'Cleaning a Si surface to atomic perfection in ultrahigh vacuum completely eliminates Fermi-level pinning.' Correction: Even at an ideal defect-free metal–semiconductor interface, metal wavefunctions decay into the semiconductor bandgap to create intrinsic metal-induced gap states (MIGS), keeping covalent semiconductors strongly pinned unless decoupled by a thin interlayer or van der Waals gap.",
    "Misconception: 'Image-force lowering only happens under reverse bias.' Correction: It operates whenever a nonzero depletion field $\\mathcal{E}_m$ exists—including zero bias and forward bias below flat-band—though it is largest at high reverse bias and causes a slight forward ideality-factor increase ($n > 1$).",
    "Misconception: 'The Schottky barrier peak sits exactly at the geometric interface $x = 0$.' Correction: Image attraction shifts the true barrier maximum $x_m \\approx 1\\text{–}3\\text{ nm}$ inside the semiconductor, while the classical $1/x$ divergence at $x = 0$ is cut off by metallic screening."
   ],
   "quiz": [
    {
     "q": "In the Cowley–Sze model, if semiconductor A has a much higher interface-state density $D_{it}$ than semiconductor B (same interfacial layer), which barrier is less sensitive to the metal work function $\\phi_m$?",
     "options": [
      "Semiconductor A, because its pinning factor $S$ is closer to $0$",
      "Semiconductor B, because its pinning factor $S$ is closer to $0$",
      "Both are equally sensitive since $\\phi_{Bn}$ depends only on $\\phi_m - \\chi$",
      "Semiconductor A, because its pinning factor $S$ is closer to $1$"
     ],
     "answer": 0,
     "explain": "Because $S = (1 + q\\delta D_{it}/\\varepsilon_i)^{-1}$, a much larger $D_{it}$ drives $S \\to 0$, locking $\\phi_{Bn}$ near $E_g/q - \\phi_0$ regardless of $\\phi_m$."
    },
    {
     "q": "Why does the reverse leakage current of a real Si Schottky diode keep rising with reverse voltage well below breakdown instead of saturating flat?",
     "options": [
      "Higher reverse bias increases $\\mathcal{E}_m$, enlarging image-force lowering $\\Delta\\phi_B \\propto \\sqrt{\\mathcal{E}_m}$ and exponentially boosting $J_R$",
      "Reverse bias linearly lowers the metal work function $q\\phi_m$",
      "Reverse bias injects high concentrations of minority carriers across the junction",
      "Reverse bias narrows the silicon bandgap $E_g$"
     ],
     "answer": 0,
     "explain": "Rising reverse voltage raises $\\mathcal{E}_m \\propto (V_{bi}+V_R)^{1/2}$, increasing $\\Delta\\phi_B \\propto (V_{bi}+V_R)^{1/4}$ so $J_R \\propto \\exp(q\\Delta\\phi_B/k_B T)$ climbs steadily (with tunneling adding further leakage at very high fields)."
    },
    {
     "q": "If the interfacial peak electric field $\\mathcal{E}_m$ increases by a factor of $4$ in the same semiconductor, how do $\\Delta\\phi_B$ and $x_m$ change?",
     "options": [
      "$\\Delta\\phi_B$ doubles and $x_m$ halves",
      "$\\Delta\\phi_B$ quadruples and $x_m$ quarters",
      "$\\Delta\\phi_B$ doubles and $x_m$ doubles",
      "$\\Delta\\phi_B$ halves and $x_m$ doubles"
     ],
     "answer": 0,
     "explain": "Since $\\Delta\\phi_B \\propto \\mathcal{E}_m^{1/2}$ and $x_m \\propto \\mathcal{E}_m^{-1/2}$, a $4\\times$ larger field doubles $\\Delta\\phi_B$ and moves the barrier peak $x_m$ twice as close to the metal."
    }
   ]
  },
  "ohmic_contact": {
   "summary": "An ohmic contact is a low-resistance, linear, symmetric metal–semiconductor junction; because Fermi-level pinning prevents barrier-free metals on most semiconductors, practical chips rely on heavy interface doping to thin the barrier to a few nanometers for quantum tunneling.",
   "analogy": "If a Schottky barrier is a tall wall, there are two ways to let traffic flow freely: find a door with no wall at all (an ideal zero-barrier metal), or shave the wall paper-thin so electrons slip straight through it like ghosts (quantum tunneling). Because Fermi-level pinning keeps a $0.6\\text{–}0.8\\text{ eV}$ wall standing for almost any metal on Si or GaAs, chipmakers heavily dope the surface to thin the wall down to $2\\text{–}3\\text{ nm}$. The analogy fails because tunneling is purely wave-mechanical—its transmission decays exponentially with barrier thickness and the square root of barrier height—so losing even half a decade of active doping can send contact resistance soaring by orders of magnitude.",
   "principle": [
    "Every semiconductor device needs metal electrodes whose voltage drop is negligible compared to the active region and whose $I\\text{–}V$ curve is linear and symmetric in both polarities—an ohmic contact. Its figure of merit is the specific contact resistivity $\\rho_c = (\\partial J / \\partial V)^{-1}|_{V=0}$ (in $\\Omega\\cdot\\text{cm}^2$), which should be as small as possible.",
    "In an ideal unpinned semiconductor, choosing a metal with $\\phi_m < \\phi_s$ on n-type (or $\\phi_m > \\phi_s$ on p-type) creates a majority-carrier accumulation layer with zero barrier and effortless ohmic conduction. In real covalent semiconductors such as Si and GaAs, strong Fermi-level pinning locks $q\\phi_{Bn}$ around $0.5\\text{–}0.8\\text{ eV}$ for almost every metal, making barrier-free selection impractical.",
    "Modern fabrication solves this with a tunneling ohmic contact: heavily doping the surface layer beneath the metal ($n^+$ or $p^+$, $N_D \\gtrsim 10^{19}\\text{–}10^{20}\\text{ cm}^{-3}$) shrinks the depletion width $W_d \\propto N_D^{-1/2}$ to just $2\\text{–}5\\text{ nm}$. Even though $q\\phi_{Bn}$ remains tall, electrons readily tunnel bidirectionally through the razor-thin barrier, turning a rectifying diode into a linear resistor. In CMOS, reacting a metal with Si to form a silicide (TiSi$_2$, CoSi$_2$, NiSi) further consumes surface damage to create a clean, uniform interface.",
    "Padovani and Stratton quantified the transition across transport regimes using the characteristic tunneling energy $E_{00} = \\frac{q\\hbar}{2}\\sqrt{\\frac{N_D}{m^*\\varepsilon_s}}$. For $k_B T \\gg E_{00}$ (low doping), thermionic emission (TE) dominates with rectifying behavior and high $\\rho_c \\propto \\exp(q\\phi_{Bn}/k_B T)$. For $k_B T \\sim E_{00}$, carriers thermally excite part-way up the barrier and tunnel through the narrower tip—thermionic-field emission (TFE). For $k_B T \\ll E_{00}$ (degenerate heavy doping), pure field emission (FE, direct tunneling) dominates; under the WKB approximation, $\\rho_c \\propto \\exp(q\\phi_{Bn}/E_{00}) = \\exp\\left(\\frac{2\\sqrt{m^*\\varepsilon_s}}{\\hbar}\\frac{\\phi_{Bn}}{\\sqrt{N_D}}\\right)$, with weak temperature sensitivity.",
    "In the interactive simulation, cranking the doping slider $N_D$ from $10^{16}$ to $10^{20}\\text{ cm}^{-3}$ dramatically shows the mechanism: the barrier height barely moves, yet its width collapses from hundreds of nanometers to under $3\\text{ nm}$, the tunneling transmission surges, and the $I\\text{–}V$ plot morphs from an asymmetric diode knee into a steep straight line through the origin."
   ],
   "equations": [
    {
     "name": "Specific Contact Resistivity & Contact Resistance",
     "tex": "\\rho_c = \\left.\\left(\\frac{\\partial J}{\\partial V}\\right)^{-1}\\right|_{V=0}, \\quad R_c = \\frac{\\rho_c}{A_c}",
     "meaning": "Area-normalized figure of merit for an ohmic contact. $R_c = \\rho_c/A_c$ holds for uniform vertical current flow across contact area $A_c$; in planar lateral contacts longer than the transfer length $L_T = \\sqrt{\\rho_c / R_{sh}}$, current crowds near the leading edge.",
     "vars": [
      [
       "\\rho_c",
       "Specific contact resistivity",
       "\\Omega\\cdot\\text{cm}^2"
      ],
      [
       "J",
       "Interface current density",
       "\\text{A}\\cdot\\text{cm}^{-2}"
      ],
      [
       "R_c",
       "Total contact resistance",
       "\\Omega"
      ],
      [
       "A_c",
       "Effective contact area",
       "\\text{cm}^2"
      ]
     ]
    },
    {
     "name": "Characteristic Tunneling Energy",
     "tex": "E_{00} = \\frac{q\\hbar}{2}\\sqrt{\\frac{N_D}{m^* \\varepsilon_s}}",
     "meaning": "Sets the tunneling scale compared against thermal energy $k_B T$: $E_{00} \\ll k_B T$ (TE), $E_{00} \\sim k_B T$ (TFE), and $E_{00} \\gg k_B T$ (FE). Assumes parabolic bands and the full-depletion approximation, neglecting heavy-doping bandgap narrowing and potential fluctuations.",
     "vars": [
      [
       "E_{00}",
       "Characteristic tunneling energy",
       "\\text{J}\\text{ (often in eV)}"
      ],
      [
       "\\hbar",
       "Reduced Planck constant",
       "\\text{J}\\cdot\\text{s}"
      ],
      [
       "m^*",
       "Tunneling effective mass normal to interface",
       "\\text{kg}"
      ],
      [
       "N_D",
       "Ionized donor density",
       "\\text{m}^{-3}"
      ],
      [
       "\\varepsilon_s",
       "Semiconductor permittivity",
       "\\text{F}\\cdot\\text{m}^{-1}"
      ]
     ]
    },
    {
     "name": "Field-Emission Specific Contact Resistivity Scaling",
     "tex": "\\rho_c \\propto \\exp\\left(\\frac{q\\phi_{Bn}}{E_{00}}\\right) = \\exp\\left(\\frac{2\\sqrt{m^* \\varepsilon_s}}{\\hbar}\\frac{\\phi_{Bn}}{\\sqrt{N_D}}\\right)",
     "meaning": "WKB exponential scaling of tunneling contact resistivity in the degenerate field-emission regime ($E_{00} \\gg k_B T$), highlighting why lowering $\\phi_{Bn}$ and raising active doping $N_D$ are the two exponential levers for ultra-low $\\rho_c$.",
     "vars": [
      [
       "\\rho_c",
       "Specific contact resistivity",
       "\\Omega\\cdot\\text{cm}^2"
      ],
      [
       "\\phi_{Bn}",
       "Schottky barrier height",
       "\\text{V}"
      ],
      [
       "E_{00}",
       "Characteristic tunneling energy",
       "\\text{J}"
      ]
     ]
    }
   ],
   "derivation": [
    "In degenerately doped $n^+$ semiconductor ($E_F \\approx E_C$), the full-depletion approximation yields a parabolic barrier profile $U(x) = q\\phi_{Bn}\\left(1 - \\frac{x}{W_d}\\right)^2$ for $0 \\le x \\le W_d$, with $W_d = \\sqrt{\\frac{2\\varepsilon_s \\phi_{Bn}}{q N_D}}$.",
    "For an electron at the Fermi level ($E = 0$), the 1D WKB tunneling transmission probability across the full barrier is $T \\approx \\exp\\left(-2\\int_0^{W_d} \\sqrt{\\frac{2m^*}{\\hbar^2}\\,U(x)}\\,dx\\right)$.",
    "Substituting the parabolic $U(x)$ cleanly cancels the square root: $\\sqrt{U(x)} = \\sqrt{q\\phi_{Bn}}\\left(1 - \\frac{x}{W_d}\\right)$.",
    "Integrating from $0$ to $W_d$ gives $\\int_0^{W_d}\\left(1 - \\frac{x}{W_d}\\right)dx = \\frac{W_d}{2}$, so the WKB exponent reduces to $2\\sqrt{\\frac{2m^* q\\phi_{Bn}}{\\hbar^2}}\\cdot\\frac{W_d}{2} = \\sqrt{\\frac{2m^* q\\phi_{Bn}}{\\hbar^2}}\\,W_d$.",
    "Inserting $W_d = \\sqrt{\\frac{2\\varepsilon_s \\phi_{Bn}}{q N_D}}$ cancels $q$ and yields the dimensionless exponent $\\frac{2\\phi_{Bn}\\sqrt{m^*\\varepsilon_s}}{\\hbar\\sqrt{N_D}} = \\frac{q\\phi_{Bn}}{E_{00}}$, directly defining $E_{00} = \\frac{q\\hbar}{2}\\sqrt{\\frac{N_D}{m^*\\varepsilon_s}}$.",
    "Near $V = 0$, net tunneling current scales linearly with bias and transmission ($J \\propto T \\cdot V$), so $\\rho_c = (\\partial J/\\partial V)^{-1}_{V=0} \\propto T^{-1} \\propto \\exp(q\\phi_{Bn}/E_{00})$."
   ],
   "example": "Compare low-doped and heavily doped contacts to $\\langle 100\\rangle$ n-Si at $T = 300\\text{ K}$ ($q\\phi_{Bn} = 0.65\\text{ eV}$, $\\varepsilon_r = 11.7$, tunneling mass $m^* = 0.19\\,m_0$). Using $E_{00} = 1.857\\times 10^{-11}\\sqrt{\\frac{N_D(\\text{cm}^{-3})}{(m^*/m_0)\\varepsilon_r}}\\text{ eV}$ with $\\sqrt{0.19 \\times 11.7} = 1.491$, we get $E_{00} = 1.245\\times 10^{-11}\\sqrt{N_D}\\text{ eV}$. (1) At $N_D = 1\\times 10^{16}\\text{ cm}^{-3}$, $E_{00} = 1.25\\text{ meV} \\ll k_B T = 25.9\\text{ meV}$: pure thermionic emission over a $\\sim 240\\text{ nm}$ barrier (rectifying Schottky diode). (2) At $N_D = 1\\times 10^{20}\\text{ cm}^{-3}$, $E_{00} = 124.5\\text{ meV} \\approx 4.8\\,k_B T$, placing transport firmly in field emission. The depletion width collapses to $W_d = \\sqrt{\\frac{2\\times 1.036\\times 10^{-12}\\times 0.65}{1.602\\times 10^{-19}\\times 10^{20}}} = 2.90\\text{ nm}$, giving $q\\phi_{Bn}/E_{00} = 0.65/0.1245 = 5.22$ and tunneling probability $T \\sim \\exp(-5.22) = 5.4\\times 10^{-3}$—nearly $9$ orders of magnitude above the thermionic factor $\\exp(-0.65/0.02585) = 1.2\\times 10^{-11}$. With a typical $\\rho_c \\approx 1\\times 10^{-7}\\ \\Omega\\cdot\\text{cm}^2$, a $1\\ \\mu\\text{m}\\times 1\\ \\mu\\text{m}$ ($10^{-8}\\text{ cm}^2$) contact has $R_c = 10\\ \\Omega$, whereas a scaled $50\\text{ nm}\\times 50\\text{ nm}$ ($2.5\\times 10^{-11}\\text{ cm}^2$) contact would suffer $R_c = 4\\text{ k}\\Omega$, illustrating why leading-edge CMOS targets $\\rho_c \\lesssim 10^{-9}\\ \\Omega\\cdot\\text{cm}^2$.",
   "numbers": "Heavy contact doping $N_D, N_A \\sim 10^{19}\\text{–}3\\times 10^{20}\\text{ cm}^{-3}$; tunneling barrier width $W_d \\approx 1.5\\text{–}4\\text{ nm}$; conventional silicide $\\rho_c \\sim 10^{-7}\\text{–}10^{-6}\\ \\Omega\\cdot\\text{cm}^2$; advanced FinFET/GAAFET target $\\rho_c \\lesssim 10^{-9}\\ \\Omega\\cdot\\text{cm}^2$.",
   "history": "As planar integrated circuits emerged in the 1960s, forming reliable low-resistance contacts to both n- and p-type regions with a single metallization became critical. Padovani and Stratton (1966) and A. Y. C. Yu (1970) established the field- and thermionic-field-emission models of heavily doped contacts, underpinning the modern ion-implanted $n^+/p^+$ plus self-aligned silicide (salicide) process.",
   "applications": "Essential to virtually every semiconductor device—including source/drain silicide contacts in nanoscale CMOS, front-grid metallization on solar cells, electrodes on LEDs and diode lasers, and alloyed contacts on RF GaAs/GaN HEMTs.",
   "misconceptions": [
    "Misconception: 'An ohmic contact has zero Schottky barrier at the interface.' Correction: Most Si and GaAs ohmic contacts still carry a $0.5\\text{–}0.8\\text{ eV}$ barrier; they behave linearly because heavy doping thins the barrier to a few nanometers so electrons tunnel freely in both directions.",
    "Misconception: 'You can keep raising doping indefinitely to push contact resistance to zero.' Correction: Dopants hit solid-solubility and electrical-activation limits (e.g., $\\sim 3\\text{–}5\\times 10^{20}\\text{ cm}^{-3}$ for P in Si), beyond which precipitates degrade mobility; advanced nodes must also reduce $\\phi_{Bn}$ using dipole layers or narrow-gap epitaxial stressors.",
    "Misconception: 'Making a planar contact strip longer always lowers its total resistance proportionally.' Correction: Lateral current crowds into the leading edge within the transfer length $L_T = \\sqrt{\\rho_c / R_{sh}}$; once contact length $L_c > 2 L_T$, extra length contributes almost no reduction in resistance."
   ],
   "quiz": [
    {
     "q": "What is the standard industrial method for making an ohmic contact to n-type silicon?",
     "options": [
      "Heavily dope the surface $n^+$ ($N_D \\gtrsim 10^{19}\\text{–}10^{20}\\text{ cm}^{-3}$) beneath the metal so the depletion barrier thins to a few nanometers for tunneling",
      "Use intrinsic silicon at the interface to eliminate impurity scattering",
      "Grow a $50\\text{ nm}$ thermal oxide layer between the metal and silicon",
      "Lightly dope the contact region to widen the depletion layer"
     ],
     "answer": 0,
     "explain": "Because Fermi-level pinning prevents barrier-free metals on Si, industry heavily dopes the contact surface to compress $W_d$ to $2\\text{–}4\\text{ nm}$, enabling low-resistance bidirectional field-emission tunneling."
    },
    {
     "q": "From the field-emission scaling law $\\rho_c \\propto \\exp\\left(\\frac{2\\sqrt{m^*\\varepsilon_s}}{\\hbar}\\frac{\\phi_{Bn}}{\\sqrt{N_D}}\\right)$, which change most strongly lowers $\\rho_c$?",
     "options": [
      "Simultaneously reducing the barrier height $\\phi_{Bn}$ and increasing active doping $N_D$",
      "Raising temperature to $400\\text{ K}$ at fixed $N_D$",
      "Choosing a crystal orientation with a larger tunneling mass $m^*$",
      "Lowering $N_D$ to widen the depletion region"
     ],
     "answer": 0,
     "explain": "$\\rho_c$ depends exponentially on $\\phi_{Bn}/\\sqrt{N_D}$, so lowering $\\phi_{Bn}$ and raising active $N_D$ rapidly shrink the WKB tunneling exponent, whereas pure field emission is weakly sensitive to temperature."
    },
    {
     "q": "If a transistor contact hole shrinks from $100\\text{ nm}\\times 100\\text{ nm}$ to $25\\text{ nm}\\times 25\\text{ nm}$, how must $\\rho_c$ change to keep contact resistance $R_c = \\rho_c/A_c$ constant?",
     "options": [
      "Decrease by a factor of $16$",
      "Decrease by a factor of $4$",
      "Decrease by a factor of $2$",
      "Stay unchanged"
     ],
     "answer": 0,
     "explain": "Shrinking each side by $4\\times$ cuts contact area $A_c$ by $16\\times$, so $\\rho_c$ must also drop by $16\\times$ to avoid rising parasitic resistance—a central bottleneck in advanced CMOS scaling."
    }
   ]
  },
  "heterojunction": {
   "summary": "A heterojunction joins two chemically distinct single-crystal semiconductors with different bandgaps and electron affinities, producing abrupt conduction- and valence-band offsets ($\\Delta E_C, \\Delta E_V$) that let engineers tailor electron and hole barriers independently.",
   "analogy": "A homojunction PN diode is like placing a sluice gate across one river with identical banks on both sides; a heterojunction splices together two rivers at different elevations and riverbed depths, creating built-in waterfalls at the seam—either trapping both fish (electrons) and crabs (holes) in a single deep pool (Type-I quantum well) or separating them onto opposite sides (Type-II). The analogy breaks down because real crystals must maintain coherent atomic registry (excessive lattice mismatch spawns performance-killing misfit dislocations), and interfacial chemical bond dipoles shift actual band offsets away from a simple subtraction of bulk electron affinities.",
   "principle": [
    "Growing two different single-crystal semiconductors epitaxially on top of one another—lattice-matched (such as $\\text{Al}_x\\text{Ga}_{1-x}\\text{As}/\\text{GaAs}$ or $\\text{In}_{0.53}\\text{Ga}_{0.47}\\text{As}/\\text{InP}$) or coherently strained (such as $\\text{SiGe}/\\text{Si}$)—forms a heterojunction. Because their bandgaps ($E_{g1}, E_{g2}$) and electron affinities ($q\\chi_1, q\\chi_2$) differ, the conduction and valence bands exhibit abrupt discontinuities $\\Delta E_C$ and $\\Delta E_V$ right at the metallurgical interface even in thermal equilibrium.",
    "The textbook starting point for predicting these offsets is Anderson's electron affinity rule (1962): assuming an abrupt, dipole-free interface where the vacuum level $E_{\\text{vac}}$ stays continuous, the offsets (taking material 2 as wider gap, $E_{g2} > E_{g1}$) are $\\Delta E_C = q(\\chi_1 - \\chi_2)$ and $\\Delta E_V = (E_{g2} - E_{g1}) - \\Delta E_C$, so $\\Delta E_C + \\Delta E_V = \\Delta E_g$. Band lineups fall into three archetypes: Type I (straddling, e.g., $\\text{AlGaAs/GaAs}$, $\\text{InGaN/GaN}$), where the narrow gap sits entirely inside the wide gap to confine both electrons and holes together; Type II (staggered, e.g., $\\text{InP/AlInAs}$), which spatially separates electrons and holes across the junction; and Type III (broken-gap, e.g., $\\text{InAs/GaSb}$), where one conduction band lies below the other's valence band, enabling direct band-to-band tunneling.",
    "In electrostatics (abrupt junction, full-depletion approximation, zero interface charge), charge neutrality still enforces $N_1 x_1 = N_2 x_2$, but unequal permittivities ($\\varepsilon_1 \\neq \\varepsilon_2$) mean electric displacement $D = \\varepsilon\\mathcal{E}$—not $\\mathcal{E}$ itself—is continuous across the interface, partitioning the built-in potential as $V_{bi1}/V_{bi2} = (\\varepsilon_2 N_2)/(\\varepsilon_1 N_1)$. Combining the abrupt offset $\\Delta E_C$ with smooth band bending creates a 'spike' on the wide-gap side and a triangular 'notch' on the narrow-gap side: in modulation-doped $\\text{AlGaAs/GaAs}$, electrons spill from doped AlGaAs into the undoped GaAs notch to form a high-mobility two-dimensional electron gas (2DEG) separated from ionized donors. In heterojunction bipolar transistors (HBTs), the valence-band offset $\\Delta E_V$ selectively blocks hole back-injection from base to emitter by $\\exp(\\Delta E_V / k_B T)$.",
    "Anderson's rule is an idealized approximation that neglects interfacial bond dipoles and strain-induced deformation potentials. For $\\text{Al}_{0.3}\\text{Ga}_{0.7}\\text{As}/\\text{GaAs}$, Anderson's rule predicts a $\\Delta E_C : \\Delta E_V \\approx 85:15$ split, whereas experiments establish $\\approx 65:35$ ($\\Delta E_C \\approx 0.25\\text{ eV}$, $\\Delta E_V \\approx 0.13\\text{ eV}$). Real device modeling therefore relies on measured offsets or first-principles branch-point alignment.",
    "Adjusting the interactive controls for alloy composition/affinity, doping, and applied bias lets you watch the lineup transition among Type I, II, and III, see the conduction-band spike and 2DEG notch sharpen or flatten under bias, and observe how depletion voltage and width redistribute according to $\\varepsilon_2 N_2 / (\\varepsilon_1 N_1)$."
   ],
   "equations": [
    {
     "name": "Anderson's Electron Affinity Rule",
     "tex": "\\Delta E_C = q(\\chi_1 - \\chi_2), \\quad \\Delta E_V = (E_{g2} - E_{g1}) - \\Delta E_C",
     "meaning": "Ideal abrupt, dipole-free conduction- and valence-band offsets (taking $E_{g2} > E_{g1}$; both are positive for Type I with $\\Delta E_C + \\Delta E_V = \\Delta E_g$). Neglects interfacial dipoles and strain; treat as a qualitative baseline and use measured offsets for precision design.",
     "vars": [
      [
       "\\Delta E_C",
       "Conduction-band offset ($E_{C2} - E_{C1}$)",
       "\\text{eV}"
      ],
      [
       "\\Delta E_V",
       "Valence-band offset ($E_{V1} - E_{V2}$)",
       "\\text{eV}"
      ],
      [
       "q\\chi_1, q\\chi_2",
       "Electron affinities of materials 1 and 2",
       "\\text{eV}"
      ],
      [
       "E_{g1}, E_{g2}",
       "Bandgaps of materials 1 and 2",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Built-in Potential (Wide-Gap N / Narrow-Gap p)",
     "tex": "q V_{bi} = E_{g1} + \\Delta E_C - (E_{C2} - E_{F2}) - (E_{F1} - E_{V1})",
     "meaning": "Total equilibrium band bending required to align Fermi levels across an anisotype heterojunction (equivalent to work-function difference $q(\\phi_{s1} - \\phi_{s2})$). Valid for non-degenerate abrupt junctions; degenerate doping requires Fermi–Dirac statistics.",
     "vars": [
      [
       "V_{bi}",
       "Total built-in potential",
       "\\text{V}"
      ],
      [
       "E_{C2}-E_{F2}",
       "Conduction-band to Fermi-level spacing in wide-gap N side",
       "\\text{eV}"
      ],
      [
       "E_{F1}-E_{V1}",
       "Fermi-level to valence-band spacing in narrow-gap p side",
       "\\text{eV}"
      ]
     ]
    },
    {
     "name": "Depletion Voltage & Width Partition",
     "tex": "\\frac{V_{bi1}}{V_{bi2}} = \\frac{\\varepsilon_2 N_2}{\\varepsilon_1 N_1}, \\quad x_1 = \\sqrt{\\frac{2\\varepsilon_1 \\varepsilon_2 N_2 (V_{bi}-V_A)}{q N_1 (\\varepsilon_1 N_1 + \\varepsilon_2 N_2)}}",
     "meaning": "Follows from Poisson's equation, charge neutrality $N_1 x_1 = N_2 x_2$, and continuous electric displacement $\\varepsilon_1\\mathcal{E}_1 = \\varepsilon_2\\mathcal{E}_2$ (swap indices $1,2$ for $x_2$). Assumes an abrupt, trap-free interface and full depletion.",
     "vars": [
      [
       "V_{bi1}, V_{bi2}",
       "Built-in potential dropped in materials 1 and 2",
       "\\text{V}"
      ],
      [
       "\\varepsilon_1, \\varepsilon_2",
       "Semiconductor permittivities",
       "\\text{F}\\cdot\\text{cm}^{-1}"
      ],
      [
       "N_1, N_2",
       "Net doping densities",
       "\\text{cm}^{-3}"
      ],
      [
       "x_1",
       "Depletion width in material 1",
       "\\text{cm}"
      ]
     ]
    }
   ],
   "derivation": [
    "Before contact, align the vacuum levels of materials 1 and 2 to obtain the ideal Anderson band discontinuities $\\Delta E_C = E_{C2} - E_{C1} = q(\\chi_1 - \\chi_2)$ and $\\Delta E_V = E_{V1} - E_{V2} = (E_{g2} - E_{g1}) - \\Delta E_C$.",
    "In thermal equilibrium the Fermi levels align, so the total built-in band bending equals the initial Fermi-level mismatch: for a wide-gap N (material 2) / narrow-gap p (material 1) junction, $qV_{bi} = E_{g1} + \\Delta E_C - k_B T\\ln(N_{C2}/N_D) - k_B T\\ln(N_{V1}/N_A)$.",
    "Under the full-depletion approximation with no interface charge, global charge neutrality gives $N_1 x_1 = N_2 x_2$.",
    "Integrating Poisson's equation on each side yields interfacial fields $\\mathcal{E}_1 = \\frac{q N_1 x_1}{\\varepsilon_1}$ and $\\mathcal{E}_2 = \\frac{q N_2 x_2}{\\varepsilon_2}$, automatically satisfying continuous displacement $\\varepsilon_1\\mathcal{E}_1 = \\varepsilon_2\\mathcal{E}_2$.",
    "The potential drops on each side are $V_{bi1} = \\frac{1}{2}\\mathcal{E}_1 x_1 = \\frac{q N_1 x_1^2}{2\\varepsilon_1}$ and $V_{bi2} = \\frac{q N_2 x_2^2}{2\\varepsilon_2}$. Dividing them and substituting $x_1/x_2 = N_2/N_1$ gives $\\frac{V_{bi1}}{V_{bi2}} = \\frac{\\varepsilon_2 N_2}{\\varepsilon_1 N_1}$.",
    "Combining this ratio with $V_{bi1} + V_{bi2} = V_{bi} - V_A$ yields $V_{bi1} = \\frac{\\varepsilon_2 N_2}{\\varepsilon_1 N_1 + \\varepsilon_2 N_2}(V_{bi} - V_A)$, and substituting back produces $x_1 = \\sqrt{\\frac{2\\varepsilon_1\\varepsilon_2 N_2 (V_{bi}-V_A)}{q N_1(\\varepsilon_1 N_1 + \\varepsilon_2 N_2)}}$."
   ],
   "example": "Analyze an abrupt Type-I $\\text{N-Al}_{0.3}\\text{Ga}_{0.7}\\text{As} / \\text{p-GaAs}$ heterojunction at $300\\text{ K}$. Material 1 (p-GaAs): $E_{g1} = 1.42\\text{ eV}$, $\\varepsilon_{r1} = 12.9$, $N_A = 1\\times 10^{17}\\text{ cm}^{-3}$, $N_{V1} = 9.0\\times 10^{18}\\text{ cm}^{-3}$. Material 2 ($\\text{N-Al}_{0.3}\\text{Ga}_{0.7}\\text{As}$): $E_{g2} = 1.80\\text{ eV}$, $\\varepsilon_{r2} = 12.0$, $N_D = 5\\times 10^{16}\\text{ cm}^{-3}$, $N_{C2} = 7.0\\times 10^{17}\\text{ cm}^{-3}$. Using the experimental offsets $\\Delta E_C = 0.25\\text{ eV}$ and $\\Delta E_V = 0.13\\text{ eV}$ (noting Anderson's rule with $\\chi_1=4.07\\text{ V}, \\chi_2=3.74\\text{ V}$ would predict $\\Delta E_C = 0.33\\text{ eV}$): first find $E_{F1}-E_{V1} = 0.02585\\ln(90) = 0.116\\text{ eV}$ and $E_{C2}-E_{F2} = 0.02585\\ln(14) = 0.068\\text{ eV}$. Thus $qV_{bi} = 1.42 + 0.25 - 0.068 - 0.116 = 1.486\\text{ eV}$ ($V_{bi} \\approx 1.49\\text{ V}$). The voltage partition is $V_{bi1}/V_{bi2} = (12.0 \\times 5\\times 10^{16})/(12.9 \\times 1\\times 10^{17}) = 0.465$, so the lighter-doped AlGaAs drops $V_{bi2} = 1.486/1.465 = 1.01\\text{ V}$ and p-GaAs drops $V_{bi1} = 0.47\\text{ V}$. Zero-bias depletion widths are $x_2 = \\sqrt{\\frac{2\\times 12.0\\times 8.854\\times 10^{-14}\\times 1.014}{1.602\\times 10^{-19}\\times 5\\times 10^{16}}} = 164\\text{ nm}$ and $x_1 = (N_D/N_A)x_2 = 82\\text{ nm}$. In an HBT, that $0.13\\text{ eV}$ valence-band step suppresses unwanted hole back-injection by $\\exp(0.13/0.02585) \\approx 153\\times$.",
   "numbers": "Typical offsets: $\\text{Al}_{0.3}\\text{Ga}_{0.7}\\text{As/GaAs}$ (Type I): $\\Delta E_C \\approx 0.25\\text{ eV}, \\Delta E_V \\approx 0.13\\text{ eV}$; $\\text{In}_{0.53}\\text{Ga}_{0.47}\\text{As/InP}$ (Type I): $\\Delta E_C \\approx 0.25\\text{ eV}, \\Delta E_V \\approx 0.35\\text{ eV}$; $\\text{InAs/GaSb}$ (Type III): $E_V(\\text{GaSb}) - E_C(\\text{InAs}) \\approx 0.15\\text{ eV}$; epitaxial lattice mismatch typically kept $\\lesssim 1\\%$ for defect-free layers.",
   "history": "Herbert Kroemer proposed the wide-gap emitter heterojunction transistor in 1957 and—independently with Zhores Alferov in 1963—conceived the double-heterostructure laser that enabled room-temperature continuous-wave lasing, earning both the 2000 Nobel Prize in Physics. R. L. Anderson's 1962 electron affinity rule provided the first analytical band-alignment framework and launched modern bandgap engineering.",
   "applications": "Heterojunctions power modern optoelectronics and RF electronics: quantum-well fiber-optic lasers, high-brightness InGaN LEDs, GaAs and GaN HEMTs for 5G base stations and radar, SiGe/InGaP HBTs in smartphone power amplifiers, and multi-junction solar cells.",
   "misconceptions": [
    "Misconception: 'Anderson's electron affinity rule accurately predicts $\\Delta E_C$ and $\\Delta E_V$ for all heterojunctions.' Correction: Neglecting interfacial bond dipoles and lattice strain often introduces $0.1\\text{–}0.3\\text{ eV}$ errors (as in AlGaAs/GaAs); Anderson's rule is a conceptual starting point, while quantitative design relies on measured offsets.",
    "Misconception: 'The electric field $\\mathcal{E}$ is continuous across a trap-free heterojunction just like in a homojunction.' Correction: Electric displacement $D = \\varepsilon\\mathcal{E}$ is continuous when interface charge is zero; whenever $\\varepsilon_1 \\neq \\varepsilon_2$, the electric field jumps by the ratio $\\mathcal{E}_1/\\mathcal{E}_2 = \\varepsilon_2/\\varepsilon_1$.",
    "Misconception: 'Any two semiconductors can be stacked to make a high-performance heterojunction.' Correction: Large lattice-constant mismatch beyond the critical thickness generates misfit dislocations that act as severe recombination centers and leakage paths, ruining optical and electronic performance."
   ],
   "quiz": [
    {
     "q": "Which band alignment is preferred for quantum-well LEDs and diode lasers to confine both electrons and holes in the same active layer for efficient radiative recombination?",
     "options": [
      "Type I (straddling gap)",
      "Type II (staggered gap)",
      "Type III (broken gap)",
      "An ohmic metal–semiconductor contact"
     ],
     "answer": 0,
     "explain": "In a Type-I heterojunction, the narrow-gap material has both a lower conduction band and a higher valence band than the cladding, trapping electrons and holes in the same quantum well to maximize recombination."
    },
    {
     "q": "Across an abrupt, charge-free heterojunction where material 1 has a smaller permittivity ($\\varepsilon_1 < \\varepsilon_2$) than material 2, how do the interfacial electric fields compare?",
     "options": [
      "$\\mathcal{E}_1 > \\mathcal{E}_2$, because electric displacement $\\varepsilon_1\\mathcal{E}_1 = \\varepsilon_2\\mathcal{E}_2$ is continuous",
      "$\\mathcal{E}_1 < \\mathcal{E}_2$, because higher permittivity produces a stronger field",
      "$\\mathcal{E}_1 = \\mathcal{E}_2$, because Gauss's law makes $\\mathcal{E}$ continuous everywhere",
      "The fields must point in opposite directions"
     ],
     "answer": 0,
     "explain": "With no interfacial sheet charge, normal electric displacement is continuous ($\\varepsilon_1\\mathcal{E}_1 = \\varepsilon_2\\mathcal{E}_2$), so the lower-permittivity side carries the higher electric field."
    },
    {
     "q": "How does the valence-band offset $\\Delta E_V$ in a wide-gap-emitter Npn HBT boost emitter injection efficiency?",
     "options": [
      "It adds an extra energy barrier specifically opposing hole back-injection from base to emitter without raising the electron forward-injection barrier",
      "It forces the base doping to be extremely light",
      "It eliminates the collector–base depletion region",
      "It removes all energy barriers for both electrons and holes"
     ],
     "answer": 0,
     "explain": "The wide-gap emitter creates a larger barrier for holes flowing back from the base than for electrons injected into the base, suppressing unwanted hole current by $\\exp(\\Delta E_V/k_B T)$ and allowing heavy base doping for low base resistance."
    }
   ]
  }
 },
 "cat": {
  "basics": "Semiconductor Fundamentals builds the physical toolkit behind every solid-state device, starting from how periodic crystal lattices give rise to energy bands, effective mass, holes, and Fermi–Dirac carrier statistics. It then shows how controlled doping and temperature steer carrier populations across freeze-out, extrinsic, and intrinsic regimes, preparing you quantitatively for junctions and transistors.",
  "pn": "The PN junction is the fundamental building block of semiconductor devices: joining P-type and N-type regions creates the built-in field and minority-carrier injection behind depletion physics, rectifying $I\\text{–}V$ curves, dynamic capacitance, and avalanche breakdown. Mastering equilibrium, non-idealities, and high-frequency or high-voltage limits here provides the direct foundation for BJTs, MOSFETs, and optoelectronics.",
  "ms": "When a semiconductor meets a metal or a dissimilar semiconductor, interfacial band physics opens an entirely new design space beyond homojunctions. Metal–semiconductor contacts yield either ultrafast, low-drop Schottky rectifiers or—overcoming Fermi-level pinning via heavy-doping tunneling—the low-resistance ohmic contacts every chip depends on; meanwhile, heterojunctions harness engineered band offsets to unlock quantum-well lasers, LEDs, high-mobility HEMTs, and HBTs."
 }
};
