# project-002-dad-build

## 项目目标

整理 DAD 配装相关内容，包括装备方案、属性优先级、职业流派、预算档位、实战反馈和可复用配置。

## 当前状态

- 状态：已生成本地配装计算器
- 创建日期：2026-06-24
- 项目名称：dad配装

## 快速使用

完全离线/双击打开：

- 打开 `outputs/dad-build-offline.html`
- 或打开根目录 `index.html`

PWA 备用版：

- 目录：`pwa/`
- 本地预览：`npm run serve` 后打开 `http://localhost:5173/pwa/`
- 部署到 GitHub Pages / Vercel / Netlify 后，手机第一次联网打开并添加到主屏幕，之后可离线运行。

本地开发版：

```bash
npm run serve
```

然后打开 `http://localhost:5173`。

## 已有功能

- 选择 Dark and Darker 职业，自动带入基础属性。
- 实时装备库：从 Dark and Darker Wiki 的数据 JSON 拉取武器、防具、饰品。
- 按装备槽搜索装备、选择稀有度和区间取值，自动汇总七维、生命、移速、物强、法强、PDR、MDR、动作速度等派生数值。
- “当前穿戴”会列出每个槽位具体穿了什么装备。
- “数值来源”会按属性汇总每件装备带来的提升。
- 随机附魔词条可继续在装备槽内手动补入。
- 通用伤害模拟，支持物理/魔法、目标减伤、穿透、命中部位、技能缩放、真实伤害。
- 配置自动保存在浏览器本地，支持 JSON 导入/导出。
- 公式说明见 `docs/calculation-notes.md`。

## 目录结构

```text
project-002-dad-build/
├── README.md
├── docs/
├── assets/
├── data/
├── work/
├── outputs/
└── archive/
```

## 目录用途

| 目录 | 用途 |
|---|---|
| `docs/` | 配装思路、职业方案、决策记录、规则说明 |
| `assets/` | 截图、装备图片、参考图 |
| `data/` | 装备数据、属性表、价格表 |
| `work/` | 草稿、实验方案、中间记录 |
| `outputs/` | 最终配装方案、可复用清单 |
| `archive/` | 旧版本、废弃方案 |

## 关键文件

- `README.md`：项目入口
- `index.html`：配装计算器页面
- `src/formulas.js`：核心数值公式
- `src/app.js`：页面交互和状态保存
- `src/equipment.js`：实时装备库加载与字段映射
- `data/equipment-snapshot.json`：离线装备库快照
- `data/enchantments-snapshot.json`：离线随机词条快照
- `outputs/dad-build-offline.html`：可直接打开的完全离线单文件
- `pwa/`：可部署的 PWA 备用版本
- `tests/formulas.test.js`：公式校验测试

## 后续动作

- [ ] 明确 DAD 具体指代的游戏或系统
- [ ] 明确职业、流派或使用场景
- [ ] 收集装备、属性、价格和实战反馈
- [ ] 输出可复用配装方案
