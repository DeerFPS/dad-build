import {
  ATTRIBUTES,
  CLASSES,
  DATA_VERSION,
  EMPTY_BONUSES,
  calculateBuild,
  calculateDamage,
  formatters,
  mergeBonuses,
} from "./formulas.js";
import {
  SLOT_TYPES,
  allowedEnchantmentsForSlot,
  canClassEquip,
  displayItemName,
  displaySlotType,
  ENCHANT_PERCENT_FIELDS,
  itemBonuses,
  loadBundledEnchantments,
  loadBundledEquipment,
  loadLiveEnchantments,
  loadLiveEquipment,
} from "./equipment.js";

const STORAGE_KEY = "dad-build-lab:v2";

const statFields = [
  ["allAttributes", "全属性"],
  ["strength", "力量"],
  ["vigor", "活力"],
  ["agility", "敏捷"],
  ["dexterity", "灵巧"],
  ["will", "意志"],
  ["knowledge", "知识"],
  ["resourcefulness", "资源"],
  ["armorRating", "护甲值"],
  ["itemArmorRatingBonus", "装备护甲加成"],
  ["magicResist", "魔抗"],
  ["maxHealthAdd", "最大生命"],
  ["maxHealthBonus", "最大生命加成"],
  ["moveSpeed", "移速"],
  ["moveSpeedBonus", "移速加成"],
  ["physicalPower", "物理强度"],
  ["physicalPowerBonus", "物理伤害加成"],
  ["magicalPower", "魔法强度"],
  ["magicalPowerBonus", "魔法伤害加成"],
  ["actionSpeedAdd", "动作速度加成"],
  ["armorPenetration", "护甲穿透"],
  ["magicPenetration", "魔法穿透"],
  ["weaponBaseDamage", "武器基础伤害"],
  ["weaponDamage", "武器伤害"],
  ["magicalDamage", "魔法伤害"],
  ["additionalPhysicalDamage", "额外物理"],
  ["additionalMagicalDamage", "额外魔法"],
  ["truePhysicalDamage", "真实物理"],
  ["trueMagicalDamage", "真实魔法"],
  ["projectileReduction", "投射物减伤"],
  ["headshotReduction", "爆头减伤"],
  ["buffDurationBonus", "增益持续加成"],
  ["debuffDurationBonus", "减益持续加成"],
];

const percentFields = new Set([
  "itemArmorRatingBonus",
  "maxHealthBonus",
  "moveSpeedBonus",
  "physicalPowerBonus",
  "magicalPowerBonus",
  "actionSpeedAdd",
  "armorPenetration",
  "magicPenetration",
  "projectileReduction",
  "headshotReduction",
  "buffDurationBonus",
  "debuffDurationBonus",
  ...ENCHANT_PERCENT_FIELDS,
]);

const defaultSlots = [
  ["头部", "Head"],
  ["胸甲", "Chest"],
  ["手部", "Hands"],
  ["腿部", "Legs"],
  ["脚部", "Foot"],
  ["主手", "Main-Hand"],
  ["副手", "Off-Hand"],
  ["项链", "Necklace"],
  ["戒指 1", "Ring"],
  ["戒指 2", "Ring"],
  ["披风", "Back"],
].map(([name, slotType]) => newSlot(name, slotType));

const state = loadState();
let equipment = { loadedAt: "", items: [] };
let enchantments = { loadedAt: "", rolls: {} };

const els = {
  classSelect: document.querySelector("#classSelect"),
  buildName: document.querySelector("#buildName"),
  dataVersion: document.querySelector("#dataVersion"),
  quickStats: document.querySelector("#quickStats"),
  refreshEquipment: document.querySelector("#refreshEquipment"),
  slots: document.querySelector("#slots"),
  slotTemplate: document.querySelector("#slotTemplate"),
  summaryGrid: document.querySelector("#summaryGrid"),
  attributeGrid: document.querySelector("#attributeGrid"),
  equipmentSummary: document.querySelector("#equipmentSummary"),
  sourceSummary: document.querySelector("#sourceSummary"),
  classBadge: document.querySelector("#classBadge"),
  addSlot: document.querySelector("#addSlot"),
  resetBuild: document.querySelector("#resetBuild"),
  copyBuild: document.querySelector("#copyBuild"),
  importText: document.querySelector("#importText"),
  importBuild: document.querySelector("#importBuild"),
  exportBuild: document.querySelector("#exportBuild"),
  damageType: document.querySelector("#damageType"),
  baseDamage: document.querySelector("#baseDamage"),
  gearDamage: document.querySelector("#gearDamage"),
  additionalDamage: document.querySelector("#additionalDamage"),
  trueDamage: document.querySelector("#trueDamage"),
  targetDr: document.querySelector("#targetDr"),
  penetration: document.querySelector("#penetration"),
  hitBonus: document.querySelector("#hitBonus"),
  scaling: document.querySelector("#scaling"),
  damageResult: document.querySelector("#damageResult"),
};

init();

function init() {
  els.dataVersion.innerHTML = `${DATA_VERSION.label}<br>${DATA_VERSION.source}<br>装备库：读取本地快照`;
  for (const [key, cls] of Object.entries(CLASSES)) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = `${cls.zh} / ${cls.name}`;
    els.classSelect.append(option);
  }

  els.classSelect.value = state.classKey;
  els.buildName.value = state.name;
  renderSlots();
  bindEvents();
  update();
  loadOfflineEquipment();
}

function bindEvents() {
  els.classSelect.addEventListener("change", () => {
    state.classKey = els.classSelect.value;
    clearInvalidEquipmentForClass();
    renderSlots();
    update();
  });

  els.buildName.addEventListener("input", () => {
    state.name = els.buildName.value;
    persist();
  });

  els.addSlot.addEventListener("click", () => {
    state.slots.push(newSlot(`槽位 ${state.slots.length + 1}`, "Main-Hand"));
    renderSlots();
    update();
  });

  els.refreshEquipment.addEventListener("click", refreshEquipment);

  els.resetBuild.addEventListener("click", () => {
    Object.assign(state, freshState());
    els.classSelect.value = state.classKey;
    els.buildName.value = state.name;
    renderSlots();
    update();
  });

  els.copyBuild.addEventListener("click", async () => {
    await navigator.clipboard.writeText(JSON.stringify(exportState(), null, 2));
    els.copyBuild.textContent = "已复制";
    setTimeout(() => (els.copyBuild.textContent = "复制配置"), 1200);
  });

  els.exportBuild.addEventListener("click", () => {
    els.importText.value = JSON.stringify(exportState(), null, 2);
  });

  els.importBuild.addEventListener("click", () => {
    try {
      hydrateState(JSON.parse(els.importText.value));
      els.classSelect.value = state.classKey;
      els.buildName.value = state.name;
      renderSlots();
      update();
    } catch {
      els.importText.value = "JSON 格式不对，检查逗号和引号。";
    }
  });

  [
    els.damageType,
    els.baseDamage,
    els.gearDamage,
    els.additionalDamage,
    els.trueDamage,
    els.targetDr,
    els.penetration,
    els.hitBonus,
    els.scaling,
  ].forEach((el) => el.addEventListener("input", update));
}

function renderSlots() {
  els.slots.innerHTML = "";
  state.slots.forEach((slot, index) => {
    const node = els.slotTemplate.content.firstElementChild.cloneNode(true);
    const nameInput = node.querySelector(".slot-name");
    const slotTypeSelect = node.querySelector(".slot-type");
    const remove = node.querySelector(".remove-slot");
    const itemSelect = node.querySelector(".item-select");
    const rarity = node.querySelector(".item-rarity");
    const preview = node.querySelector(".item-preview");
    const editor = node.querySelector(".stat-editor");
    nameInput.value = slot.name;
    nameInput.addEventListener("input", () => {
      slot.name = nameInput.value;
      persist();
    });

    for (const type of SLOT_TYPES) {
      const option = document.createElement("option");
      option.value = type;
      option.textContent = displaySlotType(type);
      slotTypeSelect.append(option);
    }
    slotTypeSelect.value = slot.slotType;
    slotTypeSelect.addEventListener("change", () => {
      slot.slotType = slotTypeSelect.value;
      slot.itemName = "";
      slot.rarity = "";
      cleanInvalidManualBonuses(slot);
      renderSlots();
      fillItemOptions(itemSelect, slot.slotType, slot.itemName);
      fillRarityOptions(rarity, null, "");
      updateSlotPreview(slot, preview);
      update();
    });

    remove.addEventListener("click", () => {
      state.slots.splice(index, 1);
      renderSlots();
      update();
    });

    fillItemOptions(itemSelect, slot.slotType, slot.itemName);
    fillRarityOptions(rarity, getItem(slot.itemName), slot.rarity);

    itemSelect.addEventListener("change", () => {
    const item = getItem(itemSelect.value);
      slot.itemName = item ? item.name : "";
      slot.rarity = item?.rarities?.at(-1) || "";
      cleanInvalidManualBonuses(slot);
      renderSlots();
      fillRarityOptions(rarity, item, slot.rarity);
      updateSlotPreview(slot, preview);
      update();
    });

    rarity.addEventListener("change", () => {
      slot.rarity = rarity.value;
      cleanInvalidManualBonuses(slot);
      renderSlots();
      updateSlotPreview(slot, preview);
      update();
    });

    for (const { key: field, label, min, max, isPercent } of allowedManualFields(slot)) {
      const wrapper = document.createElement("label");
      const span = document.createElement("span");
      const input = document.createElement("input");
      span.textContent = `${label} (${formatRollRange(min, max, isPercent)})`;
      input.type = "number";
      input.step = isPercent ? "0.1" : "0.01";
      input.value = fromStoredValue(field, slot.bonuses[field] || 0);
      input.addEventListener("input", () => {
        slot.bonuses[field] = toStoredValue(field, input.value);
        update();
      });
      wrapper.append(span, input);
      editor.append(wrapper);
    }

    if (!editor.children.length) {
      const empty = document.createElement("div");
      empty.className = "empty-note compact";
      empty.textContent = "当前槽位没有可补的随机词条。";
      editor.append(empty);
    }

    updateSlotPreview(slot, preview);
    els.slots.append(node);
  });
}

function update() {
  state.name = els.buildName.value;
  const bonuses = mergeBonuses(...state.slots.flatMap((slot) => [slotItemBonuses(slot).bonuses, slot.bonuses]));
  const stats = calculateBuild(state.classKey, bonuses);
  renderSummary(stats);
  renderQuickStats(stats);
  renderAttributes(stats);
  renderEquipmentSummary(stats);
  renderSourceSummary(stats);
  renderDamage(stats);
  persist();
}

function renderSummary(stats) {
  els.classBadge.textContent = `${stats.classZh} / ${stats.className}`;
  const d = stats.derived;
  const r = stats.ratings;
  const rows = [
    ["生命", formatters.number(d.maxHealth, 2), `基础 ${formatters.number(d.baseHealth, 2)}`],
    ["移速", formatters.number(d.moveSpeed, 2), `${formatters.number(d.moveSpeedPercent, 2)}%`],
    ["物理强度", formatters.number(r.physicalPower, 2), formatters.percent(d.physicalPowerBonus)],
    ["魔法强度", formatters.number(r.magicalPower, 2), formatters.percent(d.magicalPowerBonus)],
    ["护甲值", formatters.number(r.armorRating, 2), `PDR ${formatters.percent(d.physicalDamageReduction)}`],
    ["魔抗", formatters.number(r.magicResist, 2), `MDR ${formatters.percent(d.magicalDamageReduction)}`],
    ["动作速度", formatters.percent(d.actionSpeed), `rating ${formatters.number(r.actionRating, 2)}`],
    ["增益持续", formatters.percent(d.buffDuration), "按自身 Will 计算"],
  ];
  els.summaryGrid.innerHTML = rows.map(metricTemplate).join("");
}

function renderQuickStats(stats) {
  const d = stats.derived;
  const r = stats.ratings;
  const rows = [
    ["生命", formatters.number(d.maxHealth, 1)],
    ["移速", formatters.number(d.moveSpeed, 1)],
    ["PDR", formatters.percent(d.physicalDamageReduction, 1)],
    ["MDR", formatters.percent(d.magicalDamageReduction, 1)],
    ["物强", formatters.percent(d.physicalPowerBonus, 1)],
    ["法强", formatters.percent(d.magicalPowerBonus, 1)],
    ["动作", formatters.percent(d.actionSpeed, 1)],
    ["护甲", formatters.number(r.armorRating, 0)],
  ];
  els.quickStats.innerHTML = rows.map(([label, value]) => `<div class="quick-stat"><span>${label}</span><strong>${value}</strong></div>`).join("");
}

function renderAttributes(stats) {
  const labels = {
    strength: "力量",
    vigor: "活力",
    agility: "敏捷",
    dexterity: "灵巧",
    will: "意志",
    knowledge: "知识",
    resourcefulness: "资源",
  };
  els.attributeGrid.innerHTML = ATTRIBUTES.map((attr) =>
    metricTemplate([labels[attr], formatters.number(stats.attributes[attr], 2), `基础 ${CLASSES[stats.classKey].stats[attr]}`])
  ).join("");
}

function renderEquipmentSummary() {
  const rows = state.slots
    .map((slot) => {
      const item = getItem(slot.itemName);
      const itemContribution = slotItemBonuses(slot);
      const manualDetails = bonusDetails(slot.bonuses, "手动词条");
      const itemDetails = itemContribution.details
        .filter((detail) => detail.mapped && detail.value)
        .map((detail) => ({ key: detail.key, value: detail.value, label: detail.rawKey, source: "装备基础" }));
      const details = [...itemDetails, ...manualDetails];
      return { slot, item, details };
    })
    .filter((row) => row.item || row.details.length);

  if (!rows.length) {
    els.equipmentSummary.innerHTML = `<div class="empty-note">还没有选择装备。左侧每个槽位都可以直接浏览具体装备名。</div>`;
    return;
  }

  els.equipmentSummary.innerHTML = rows
    .map(({ slot, item, details }) => {
      const statsText = details.length
        ? details.map((detail) => `${statLabel(detail.key)} ${formatBonusValue(detail.key, detail.value)}`).join(" · ")
        : "这件装备没有可计入当前公式的基础属性";
      return `<div class="wear-row">
        <div class="wear-slot">${escapeHtml(slot.name)}</div>
        <div class="wear-main">
          <div class="wear-name">${item ? escapeHtml(displayItemName(item)) : "未选择装备"} ${
            item ? `<span class="wear-stats">${rarityLabel(slot.rarity)}</span>` : ""
          }</div>
          <div class="wear-stats">${statsText}</div>
        </div>
      </div>`;
    })
    .join("");
}

function renderSourceSummary() {
  const sourceMap = new Map();
  for (const slot of state.slots) {
    const item = getItem(slot.itemName);
    const itemDetails = slotItemBonuses(slot).details
      .filter((detail) => detail.mapped && detail.value)
      .map((detail) => ({ key: detail.key, value: detail.value, source: item ? displayItemName(item) : slot.name }));
    const manualDetails = bonusDetails(slot.bonuses, slot.name);
    for (const detail of [...itemDetails, ...manualDetails]) {
      if (!sourceMap.has(detail.key)) sourceMap.set(detail.key, []);
      sourceMap.get(detail.key).push(detail);
    }
  }

  const rows = [...sourceMap.entries()]
    .map(([key, details]) => ({
      key,
      total: details.reduce((sum, detail) => sum + detail.value, 0),
      details,
    }))
    .filter((row) => row.total)
    .sort((a, b) => statLabel(a.key).localeCompare(statLabel(b.key)));

  if (!rows.length) {
    els.sourceSummary.innerHTML = `<div class="empty-note">暂无装备数值来源。</div>`;
    return;
  }

  els.sourceSummary.innerHTML = rows
    .map(
      (row) => `<div class="source-row">
        <div class="source-key">${statLabel(row.key)}<br><span class="wear-stats">${formatBonusValue(row.key, row.total)}</span></div>
        <div class="source-main">
          <div class="source-items">${row.details
            .map((detail) => `${escapeHtml(detail.source)}: ${formatBonusValue(detail.key, detail.value)}`)
            .join(" · ")}</div>
        </div>
      </div>`
    )
    .join("");
}

function renderDamage(stats) {
  const type = els.damageType.value;
  const usingPhysical = type === "physical";
  const result = calculateDamage(stats, {
    type,
    baseDamage: n(els.baseDamage.value) + (usingPhysical ? stats.bonuses.weaponBaseDamage : 0),
    gearDamage: n(els.gearDamage.value) + (usingPhysical ? stats.bonuses.weaponDamage : stats.bonuses.magicalDamage),
    additionalDamage:
      n(els.additionalDamage.value) +
      (usingPhysical ? stats.bonuses.additionalPhysicalDamage : stats.bonuses.additionalMagicalDamage),
    trueDamage:
      n(els.trueDamage.value) + (usingPhysical ? stats.bonuses.truePhysicalDamage : stats.bonuses.trueMagicalDamage),
    targetDamageReduction: n(els.targetDr.value) / 100,
    penetration:
      n(els.penetration.value) / 100 + (usingPhysical ? stats.bonuses.armorPenetration : stats.bonuses.magicPenetration),
    hitLocationBonus: n(els.hitBonus.value) / 100,
    scaling: n(els.scaling.value) / 100,
  });
  els.damageResult.innerHTML = [
    ["防御前", formatters.number(result.core, 3), "含强度加成"],
    ["防御倍率", formatters.number(result.defenseMultiplier, 4), "穿透后"],
    ["最终伤害", formatters.number(result.total, 3), "含真实伤害"],
  ].map(metricTemplate).join("");
}

function bonusDetails(bonuses, source) {
  return Object.entries(bonuses || {})
    .filter(([, value]) => Number(value))
    .map(([key, value]) => ({ key, value: Number(value), source }));
}

function statLabel(key) {
  const labels = {
    allAttributes: "全属性",
    strength: "力量",
    vigor: "活力",
    agility: "敏捷",
    dexterity: "灵巧",
    will: "意志",
    knowledge: "知识",
    resourcefulness: "资源",
    armorRating: "护甲值",
    physicalDamageReductionDirect: "物理减伤",
    itemArmorRatingBonus: "装备护甲加成",
    magicResist: "魔抗",
    maxHealthAdd: "最大生命",
    maxHealthBonus: "最大生命加成",
    moveSpeed: "移速",
    moveSpeedBonus: "移速加成",
    physicalPower: "物理强度",
    physicalPowerBonus: "物理伤害加成",
    magicalPower: "魔法强度",
    magicalPowerBonus: "魔法伤害加成",
    actionSpeedAdd: "动作速度加成",
    armorPenetration: "护甲穿透",
    magicPenetration: "魔法穿透",
    weaponBaseDamage: "武器基础伤害",
    weaponDamage: "武器伤害",
    magicalDamage: "魔法伤害",
    additionalPhysicalDamage: "额外物理",
    additionalMagicalDamage: "额外魔法",
    truePhysicalDamage: "真实物理",
    trueMagicalDamage: "真实魔法",
    projectileReduction: "投射物减伤",
    headshotReduction: "爆头减伤",
    buffDurationBonus: "增益持续加成",
    debuffDurationBonus: "减益持续加成",
    cooldownReductionBonus: "冷却缩减",
    demonRaceDamageBonus: "恶魔伤害加成",
    demonRaceDamageReduction: "恶魔伤害减免",
    headshotDamageModifier: "爆头伤害修正",
    luck: "幸运",
    magicalDamageReductionDirect: "魔法减伤",
    magicalInteractionSpeed: "魔法互动速度",
    memoryCapacityAdd: "记忆容量",
    memoryCapacityBonus: "记忆容量加成",
    outgoingMagicalHealingAdd: "魔法治疗",
    outgoingPhysicalHealingAdd: "物理治疗",
    regularInteractionSpeed: "普通互动速度",
    spellCastingSpeed: "施法速度",
    undeadRaceDamageBonus: "亡灵伤害加成",
    undeadRaceDamageReduction: "亡灵伤害减免",
  };
  return labels[key] || key;
}

function formatBonusValue(key, value) {
  if (percentFields.has(key) || key === "physicalDamageReductionDirect") return formatters.percent(value);
  return value > 0 ? `+${formatters.number(value, 2)}` : formatters.number(value, 2);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function refreshEquipment() {
  els.refreshEquipment.textContent = "加载中";
  els.refreshEquipment.disabled = true;
  try {
    [equipment, enchantments] = await Promise.all([loadLiveEquipment(), loadLiveEnchantments()]);
    clearInvalidEquipmentForClass();
    els.dataVersion.innerHTML = `${DATA_VERSION.label}<br>${DATA_VERSION.source}<br>装备库：${equipment.items.length} 件，${new Date(
      equipment.loadedAt
    ).toLocaleString()}（在线）`;
    renderSlots();
    update();
    els.refreshEquipment.textContent = "已刷新";
    setTimeout(() => (els.refreshEquipment.textContent = "刷新装备库"), 1200);
  } catch (error) {
    console.error(error);
    els.refreshEquipment.textContent = "在线失败";
  } finally {
    els.refreshEquipment.disabled = false;
  }
}

async function loadOfflineEquipment() {
  try {
    [equipment, enchantments] = await Promise.all([loadBundledEquipment(), loadBundledEnchantments()]);
    clearInvalidEquipmentForClass();
    els.dataVersion.innerHTML = `${DATA_VERSION.label}<br>${DATA_VERSION.source}<br>装备库：${equipment.items.length} 件，本地快照 ${new Date(
      equipment.loadedAt
    ).toLocaleString()}`;
    renderSlots();
    update();
  } catch (error) {
    console.error(error);
    els.dataVersion.innerHTML = `${DATA_VERSION.label}<br>${DATA_VERSION.source}<br>装备库：本地快照读取失败`;
  }
}

function fillItemOptions(select, slotType, selected) {
  select.innerHTML = "";
  const items = equipment.items.filter((item) => item.slotType === slotType && canClassEquip(item, currentClassName()));
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = `未穿戴（${CLASSES[state.classKey].zh}可用 ${items.length} 件${displaySlotType(slotType)}装备）`;
  select.append(empty);
  for (const item of items) {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = displayItemName(item);
    select.append(option);
  }
  select.value = items.some((item) => item.name === selected) ? selected : "";
}

function fillRarityOptions(select, item, selected) {
  select.innerHTML = "";
  const rarities = item?.rarities?.length ? item.rarities : [""];
  for (const value of rarities) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = rarityLabel(value);
    select.append(option);
  }
  select.value = rarities.includes(String(selected)) ? String(selected) : rarities.at(-1) || "";
}

function updateSlotPreview(slot, preview) {
  const item = getItem(slot.itemName);
  const { details } = slotItemBonuses(slot);
  if (!item) {
    preview.classList.remove("active");
    preview.textContent = equipment.items.length
      ? `未选择装备。列表已按${CLASSES[state.classKey].zh}和${displaySlotType(slot.slotType)}过滤。`
      : "装备库加载后可选择";
    return;
  }

  const mapped = details
    .filter((detail) => detail.mapped && detail.value)
    .map((detail) => `<span class="stat-chip">${statLabel(detail.key)} ${formatBonusValue(detail.key, detail.value)}</span>`)
    .join("");
  const unmapped = details.filter((detail) => !detail.mapped).length;
  preview.classList.add("active");
  preview.innerHTML = `<strong>${escapeHtml(displayItemName(item))}</strong> · ${rarityLabel(slot.rarity)} · GS ${
    item.gearscore?.[slot.rarity] || "-"
  }<div class="fixed-stats">${mapped || `<span class="stat-chip">无可计算固定属性</span>`}</div>${
    unmapped ? `<div class="wear-stats">未计入字段：${unmapped} 个</div>` : ""
  }`;
}

function slotItemBonuses(slot) {
  const item = getItem(slot.itemName);
  return item && canClassEquip(item, currentClassName())
    ? itemBonuses(item, slot.rarity || item.rarities.at(-1), "max")
    : { bonuses: {}, details: [] };
}

function allowedManualFields(slot) {
  const item = getItem(slot.itemName);
  return allowedEnchantmentsForSlot(enchantments, item, slot.slotType, slot.rarity);
}

function cleanInvalidManualBonuses(slot) {
  if (!Object.keys(enchantments?.rolls || {}).length) return;
  const allowed = new Set(allowedManualFields(slot).map((field) => field.key));
  for (const key of Object.keys(slot.bonuses || {})) {
    if (!allowed.has(key)) delete slot.bonuses[key];
  }
}

function cleanAllInvalidManualBonuses() {
  for (const slot of state.slots) cleanInvalidManualBonuses(slot);
}

function getItem(name) {
  return equipment.items.find((item) => item.name === name);
}

function currentClassName() {
  return CLASSES[state.classKey]?.name || "Fighter";
}

function clearInvalidEquipmentForClass() {
  for (const slot of state.slots) {
    const item = getItem(slot.itemName);
    if (item && !canClassEquip(item, currentClassName())) {
      slot.itemName = "";
      slot.rarity = "";
    }
    cleanInvalidManualBonuses(slot);
  }
}

function metricTemplate([label, value, sub]) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong><small>${sub}</small></div>`;
}

function rarityLabel(value) {
  const labels = {
    "0": "垃圾",
    "1": "破旧",
    "2": "普通",
    "3": "罕见",
    "4": "稀有",
    "5": "史诗",
    "6": "传奇",
    "7": "独特",
    "8": "神器",
  };
  return value ? `${value} · ${labels[value] || "稀有度"}` : "-";
}

function n(value) {
  return Number(value) || 0;
}

function fromStoredValue(field, value) {
  return percentFields.has(field) ? (value * 100).toString() : value.toString();
}

function toStoredValue(field, value) {
  const num = n(value);
  return percentFields.has(field) ? num / 100 : num;
}

function formatRollRange(min, max, isPercent) {
  const suffix = isPercent ? "%" : "";
  return `${formatRollNumber(min)}-${formatRollNumber(max)}${suffix}`;
}

function formatRollNumber(value) {
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function newSlot(name, slotType) {
  return { name, slotType, itemName: "", rarity: "", bonuses: { ...EMPTY_BONUSES } };
}

function freshState() {
  return {
    name: "Arena kit",
    classKey: "fighter",
    slots: defaultSlots.map((slot) => ({ ...slot, bonuses: { ...slot.bonuses } })),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("dad-build-lab:v1");
    if (!raw) return freshState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return freshState();
  }
}

function normalizeState(input) {
  const next = freshState();
  if (typeof input?.name === "string") next.name = input.name;
  if (CLASSES[input?.classKey]) next.classKey = input.classKey;
  if (Array.isArray(input?.slots)) {
    next.slots = input.slots.map((slot, index) => ({
      name: typeof slot.name === "string" ? slot.name : `槽位 ${index + 1}`,
      slotType: SLOT_TYPES.includes(slot.slotType) ? slot.slotType : defaultSlots[index]?.slotType || "Main-Hand",
      itemName: typeof slot.itemName === "string" ? slot.itemName : "",
      rarity: slot.rarity ? String(slot.rarity) : "",
      bonuses: mergeBonuses(slot.bonuses),
    }));
  }
  return next;
}

function hydrateState(input) {
  const next = normalizeState(input);
  state.name = next.name;
  state.classKey = next.classKey;
  state.slots = next.slots;
}

function exportState() {
  return {
    version: 2,
    dataVersion: DATA_VERSION.label,
    equipmentLoadedAt: equipment.loadedAt,
    name: state.name,
    classKey: state.classKey,
    slots: state.slots,
  };
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(exportState()));
}
