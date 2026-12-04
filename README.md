# 芯理 DeviceLab — 半导体器件实验室

[English](README.en.md) · 姊妹项目：[FabPath 芯路 — 半导体工艺实验室](https://github.com/zkx1234567/semi-process-lab) · **在线体验：<https://zkx1234567.github.io/semi-device-lab/>**

**芯理 DeviceLab** 是一个纯静态、离线可用的交互式半导体**器件**教学实验室。FabPath 讲“芯片怎么造”，DeviceLab 讲“造出来的器件为什么这样工作”：从能带与载流子统计，到 pn 结、BJT、MOSFET，再到 FinFET/GAA、功率与宽禁带器件、光电器件、存储器和可靠性。每个器件、原理和效应都配有**可调参数的实时动画**、**带变量说明的公式**和**通俗讲解**，力求易懂而不失严谨。

![screenshot](docs/screenshot.png)

## 核心功能

- **89 个主题、10 大类别**：半导体物理基础（14）· PN 结与二极管（9）· 金属–半导体与异质结（4）· 双极型晶体管（7）· MOS 结构与 MOSFET（11）· 短沟道效应与先进晶体管（16）· 功率与宽禁带器件（8）· 光电器件（7）· 存储器件（7）· 可靠性与寄生效应（7）。
- **89 个交互实验，每个主题一个**：拖动掺杂、偏压、温度、栅长、波长等滑块，能带图、I–V/C–V 曲线、载流子与光子动画和数值读数会同步重算。读数与画面来自同一模型，不是预录的动画。例如：
  - pn 结的耗尽区、内建电场与准费米能级随偏压实时变化；
  - MOSFET 从积累、耗尽到反型，亚阈值摆幅、DIBL 与 V_T roll-off 随沟道长度变化；
  - 激光二极管的速率方程模拟：阈值以上载流子浓度被钳位，光子数开始线性增长；
  - SRAM 蝴蝶曲线与静态噪声容限、Flash 的 FN 隧穿编程、TDDB 渗流击穿与 Weibull 统计。
- **结构化讲解**：每个主题包含一句话概要、物理原理、关键公式（每个变量都有含义和单位）、推导、生活类比、数值算例、典型数量级、常见误区、发展历史、应用和小测验。
- **严谨性约定**：统一使用 cm、eV、V、K 和 cm⁻³，物理常数与材料参数集中在 `js/phys.js`，并有单元测试校验（如 300 K 下硅的 nᵢ、内建电势、肖克利方程）。近似模型会在讲解中注明适用范围。
- **双语、零依赖、离线运行**：中文 / English 一键切换（也可用 `?lang=en` 打开英文版）。纯静态 HTML/JS，无需构建，双击 `index.html` 即可运行。

## 快速开始

克隆或下载后直接双击 `index.html`，或启动无缓存静态服务器：

```bash
python dev/serve.py
```

单独浏览全部 89 个实验：打开 `dev/gallery.html`。

运行测试（Node.js 18+）：

```bash
node tests/phys.test.js      # 物理公式与常数
node tests/anim.smoke.js     # 89 个实验的模型、绘制与读数冒烟测试
node tests/ui.smoke.js       # 目录、链接与导出检查；加 --browser 运行 Chromium 界面测试（需 Playwright）
```

## 项目结构

| 路径 | 内容 |
|---|---|
| `data/catalog.js` | 类别与主题目录 |
| `data/text.zh.js`, `data/text.en.js` | 主题讲解（中英文） |
| `js/phys.js` | `DevPhys`：常数、材料参数与器件物理公式 |
| `js/anim/` | `DevAnim`：绘图核心与 89 个实验（按类别分文件） |
| `js/math.js` | 公式渲染（有 KaTeX 时使用 KaTeX，否则内置回退） |
| `js/app.js`, `css/` | 界面 |
| `docs/ARCHITECTURE.md` | 架构与协作约定 |

## 协作方式

本项目由三个 AI 代理分工完成，按 `docs/ARCHITECTURE.md` 中的接口约定协作：

- **Claude**（Anthropic）：总体架构与 89 个交互实验动画，并统稿。
- **Codex**（OpenAI）：物理引擎 `DevPhys`、界面，以及浏览器视觉 QA（审查记录见 `docs/REVIEW-codex*.md`）。
- **Antigravity**（Google Gemini）：中英文主题讲解、公式与小测验。

## 许可

[MIT](LICENSE)
