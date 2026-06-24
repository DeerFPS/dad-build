# Dark and Darker 配装计算说明

数据版本：Patch 6.11 / Hotfix 117-1，2026-06-24 按 Dark and Darker Wiki 校对。

## 已实现

- 实时装备库：启动页面时从 Dark and Darker Wiki 的 `Data:Armor.json`、`Data:Weapon.json`、`Data:Accessory.json` 拉取最新装备数据。
- 10 个职业基础七维属性。
- Strength / Vigor 到最大生命的分段曲线，包含玩家额外 25 生命。
- Agility 到 Move Speed 的分段曲线，并应用 330 硬上限。
- Agility / Dexterity 到 Action Speed 的混合评分与分段曲线。
- Strength 到 Physical Power Bonus。
- Will 到 Magical Power、Magic Resistance、Magic Power Bonus、Magical Damage Reduction、Buff Duration。
- Armor Rating 到 Physical Damage Reduction。
- 装备词条汇总、配置导入导出、本地保存。
- 通用伤害公式：基础伤害、装备伤害、强度加成、额外伤害、目标减伤、穿透、命中部位、真实伤害、技能缩放。

## 输入约定

- 装备库的基础属性按所选稀有度自动填入；如果 Wiki 给的是区间值，可选最小/平均/最大。
- 随机附魔词条和你手上装备的具体 roll 仍在装备槽下方手动补入。
- UI 里所有带“%”含义的词条按百分数输入，例如 2 表示 2%，不是 0.02。
- 护甲值、魔抗、武器伤害、额外伤害、真实伤害按游戏面板数值输入。
- 伤害模拟的“目标减伤 %”可直接填对手详情页的 PDR/MDR。

## 注意

实时装备库依赖 Wiki 的公开 JSON 数据。若 Wiki 字段新增或改名，页面会继续显示装备，但未映射字段会在装备预览里显示“未计入字段”。这类字段需要补到 `src/equipment.js` 的映射表。
