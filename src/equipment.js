const API = "https://darkanddarker.wiki.spellsandguns.com/api.php";

const DATA_PAGES = [
  ["Data:Armor.json", "Armor", "armor"],
  ["Data:Weapon.json", "Weapon", "weapon"],
  ["Data:Accessory.json", "Accessory", "accessory"],
];

const ENCHANTMENTS_PAGE = "Data:Enchantments.json";

const statMap = {
  strength: "strength",
  vigor: "vigor",
  agility: "agility",
  dexterity: "dexterity",
  will: "will",
  knowledge: "knowledge",
  resourcefulness: "resourcefulness",
  "all attributes": "allAttributes",
  "armor rating": "armorRating",
  "physical damage reduction": "physicalDamageReductionDirect",
  "magical resistance": "magicResist",
  "max health add": "maxHealthAdd",
  "move speed": "moveSpeed",
  "move speed bonus": "moveSpeedBonus",
  "physical power": "physicalPower",
  "physical power bonus": "physicalPowerBonus",
  "physical damage bonus": "physicalPowerBonus",
  "magical power": "magicalPower",
  "magical power bonus": "magicalPowerBonus",
  "magic power": "magicalPower",
  "magic power bonus": "magicalPowerBonus",
  "action speed": "actionSpeedAdd",
  "action speed bonus": "actionSpeedAdd",
  "armor penetration": "armorPenetration",
  "magic penetration": "magicPenetration",
  "physical base weapon damage": "weaponBaseDamage",
  "weapon damage": "weaponDamage",
  "magical damage": "magicalDamage",
  "additional physical damage": "additionalPhysicalDamage",
  "additional magical damage": "additionalMagicalDamage",
  "true physical damage": "truePhysicalDamage",
  "true magical damage": "trueMagicalDamage",
  "projectile damage reduction": "projectileReduction",
  "projectile reduction": "projectileReduction",
  "headshot damage reduction": "headshotReduction",
  "buff duration bonus": "buffDurationBonus",
  "debuff duration bonus": "debuffDurationBonus",
};

const percentStats = new Set([
  "physicalDamageReductionDirect",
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
]);

export const ENCHANT_FIELD_MAP = {
  "Action Speed": "actionSpeedAdd",
  Agility: "agility",
  "Armor Penetration": "armorPenetration",
  "Armor Rating Add": "armorRating",
  "Buff Duration Bonus": "buffDurationBonus",
  "Cooldown Reduction Bonus": "cooldownReductionBonus",
  "Debuff Duration Bonus": "debuffDurationBonus",
  "Demon Race Damage Bonus": "demonRaceDamageBonus",
  "Demon Race Damage Reduction": "demonRaceDamageReduction",
  Dexterity: "dexterity",
  "Headshot Damage Modifier": "headshotDamageModifier",
  Knowledge: "knowledge",
  Luck: "luck",
  "Magical Damage Add": "additionalMagicalDamage",
  "Magical Damage Reduction": "magicalDamageReductionDirect",
  "Magical Interaction Speed": "magicalInteractionSpeed",
  "Magical Penetration": "magicPenetration",
  "Magical Power": "magicalPower",
  "Magical Power Bonus": "magicalPowerBonus",
  "Magical Resistance": "magicResist",
  "Memory Capacity Add": "memoryCapacityAdd",
  "Memory Capacity Bonus": "memoryCapacityBonus",
  "Outgoing Magical Healing Add": "outgoingMagicalHealingAdd",
  "Outgoing Physical Healing Add": "outgoingPhysicalHealingAdd",
  "Physical Damage Add": "additionalPhysicalDamage",
  "Physical Damage Reduction": "physicalDamageReductionDirect",
  "Physical Gear Weapon Damage": "weaponDamage",
  "Physical Power": "physicalPower",
  "Physical Power Bonus": "physicalPowerBonus",
  "Projectile Damage Reduction": "projectileReduction",
  "Regular Interaction Speed": "regularInteractionSpeed",
  Resourcefulness: "resourcefulness",
  "Spell Casting Speed": "spellCastingSpeed",
  Strength: "strength",
  "Undead Race Damage Bonus": "undeadRaceDamageBonus",
  "Undead Race Damage Reduction": "undeadRaceDamageReduction",
  Vigor: "vigor",
  Will: "will",
};

export const ENCHANT_LABELS = {
  "Action Speed": "动作速度",
  Agility: "敏捷",
  "Armor Penetration": "护甲穿透",
  "Armor Rating Add": "护甲值",
  "Buff Duration Bonus": "增益持续加成",
  "Cooldown Reduction Bonus": "冷却缩减",
  "Debuff Duration Bonus": "减益持续加成",
  "Demon Race Damage Bonus": "恶魔伤害加成",
  "Demon Race Damage Reduction": "恶魔伤害减免",
  Dexterity: "灵巧",
  "Headshot Damage Modifier": "爆头伤害修正",
  Knowledge: "知识",
  Luck: "幸运",
  "Magical Damage Add": "额外魔法",
  "Magical Damage Reduction": "魔法减伤",
  "Magical Interaction Speed": "魔法互动速度",
  "Magical Penetration": "魔法穿透",
  "Magical Power": "魔法强度",
  "Magical Power Bonus": "魔法伤害加成",
  "Magical Resistance": "魔抗",
  "Memory Capacity Add": "记忆容量",
  "Memory Capacity Bonus": "记忆容量加成",
  "Outgoing Magical Healing Add": "魔法治疗",
  "Outgoing Physical Healing Add": "物理治疗",
  "Physical Damage Add": "额外物理",
  "Physical Damage Reduction": "物理减伤",
  "Physical Gear Weapon Damage": "武器伤害",
  "Physical Power": "物理强度",
  "Physical Power Bonus": "物理伤害加成",
  "Projectile Damage Reduction": "投射物减伤",
  "Regular Interaction Speed": "普通互动速度",
  Resourcefulness: "资源",
  "Spell Casting Speed": "施法速度",
  Strength: "力量",
  "Undead Race Damage Bonus": "亡灵伤害加成",
  "Undead Race Damage Reduction": "亡灵伤害减免",
  Vigor: "活力",
  Will: "意志",
};

export const ENCHANT_PERCENT_FIELDS = new Set([
  "actionSpeedAdd",
  "armorPenetration",
  "buffDurationBonus",
  "cooldownReductionBonus",
  "debuffDurationBonus",
  "demonRaceDamageBonus",
  "demonRaceDamageReduction",
  "headshotDamageModifier",
  "magicalDamageReductionDirect",
  "magicalInteractionSpeed",
  "magicPenetration",
  "magicalPowerBonus",
  "memoryCapacityBonus",
  "physicalDamageReductionDirect",
  "physicalPowerBonus",
  "projectileReduction",
  "regularInteractionSpeed",
  "spellCastingSpeed",
  "undeadRaceDamageBonus",
  "undeadRaceDamageReduction",
]);

const itemNameOverrides = {
  "Heavy Gauntlets": "重型板甲手套",
  "Light Gauntlets": "轻型板甲手套",
  "Riveted Gloves": "铆钉手套",
  "Cobalt Heavy Gauntlet": "钴蓝重型板甲手套",
  "Leather Gloves": "皮手套",
  "Rawhide Gloves": "生皮手套",
  "Reinforced Gloves": "强化手套",
  "Runestone Gloves": "符文石手套",
  "Mystic Gloves": "秘法手套",
  "Arcane Gloves": "奥术手套",
  "Armet": "封闭头盔",
  "Adventurer Boots": "冒险者靴",
  "Adventurer Cloak": "冒险者斗篷",
  "Adventurer Tunic": "冒险者束腰衣",
  "Arming Sword": "武装剑",
};

const itemWordMap = {
  Abyssal: "深渊",
  Adventurer: "冒险者",
  Arcane: "奥术",
  Armet: "封闭头盔",
  Armor: "护甲",
  Axe: "斧",
  Aegis: "神盾",
  Badger: "獾",
  Bardic: "吟游",
  Bardiche: "长柄战斧",
  Barbuta: "巴布塔",
  Bare: "空手",
  Battle: "战斗",
  Bear: "熊",
  Beret: "贝雷帽",
  Blade: "剑刃",
  Bloodsap: "吸血",
  Bloodthirst: "嗜血",
  Bloodwoven: "血织",
  Bolas: "流星索",
  Bone: "骨制",
  Boneshaper: "塑骨者",
  Bow: "弓",
  Brave: "勇敢",
  Buckler: "圆盾",
  Boots: "靴",
  Buckled: "带扣",
  Buttoned: "纽扣",
  Bycocket: "猎帽",
  Cap: "帽",
  Cassock: "长袍",
  Castillon: "卡斯蒂隆",
  Catice: "卡提斯",
  Cinder: "余烬",
  Club: "棍棒",
  Champion: "冠军",
  Chaperon: "披肩帽",
  Chapel: "教堂",
  Chest: "胸甲",
  Choker: "项圈",
  Crossbow: "弩",
  Crystal: "水晶",
  Crown: "王冠",
  Cloak: "斗篷",
  Cloth: "布",
  Cobalt: "钴蓝",
  Coif: "锁甲头巾",
  Copperlight: "铜光",
  Cuirass: "胸甲",
  Cuffed: "翻边",
  Cutlass: "弯刀",
  Dark: "黑暗",
  Darkness: "黑暗",
  Darkgrove: "暗林",
  Darkleaf: "暗叶",
  Dashing: "迅捷",
  Dagger: "匕首",
  De: "之",
  Death: "死亡",
  Demon: "恶魔",
  Dexterity: "灵巧",
  Divine: "神圣",
  Doublet: "紧身上衣",
  Dryad: "树精",
  Elkwood: "鹿木",
  Falchion: "单刃弯刀",
  Fangs: "尖牙",
  Feathered: "羽饰",
  Felling: "伐木",
  Fer: "铁帽",
  Finesse: "技巧",
  Foot: "足",
  Forest: "森林",
  Frock: "长外衣",
  Frost: "冰霜",
  Frostlight: "霜光",
  Full: "全身",
  Gauntlet: "板甲手套",
  Gauntlets: "板甲手套",
  Gambeson: "软甲",
  Garb: "服装",
  Gjermundbu: "杰蒙布",
  Gloves: "手套",
  Golden: "黄金",
  Great: "巨型",
  Grimsmile: "狞笑",
  Halberd: "戟",
  Hammer: "锤",
  Hand: "手",
  Handed: "手持",
  Head: "头部",
  Headdress: "头饰",
  Heavy: "重型",
  Helm: "头盔",
  Hide: "兽皮",
  Hose: "紧身裤",
  Hounskull: "犬面盔",
  Hood: "兜帽",
  Hunter: "猎人",
  Jester: "小丑",
  Kettle: "锅盔",
  Kris: "波刃匕首",
  Kuma: "库玛",
  Lantern: "提灯",
  Light: "轻型",
  Lightfoot: "轻足",
  Leather: "皮革",
  Leggings: "护腿",
  Magic: "魔法",
  Mask: "面具",
  Maul: "大锤",
  Mercurial: "水银",
  Mitre: "主教冠",
  Mystic: "秘法",
  Nasal: "护鼻",
  Necklace: "项链",
  Norman: "诺曼",
  Northern: "北境",
  Obsidian: "黑曜石",
  Occultist: "秘术师",
  One: "单",
  Oracle: "神谕",
  Outfit: "套装",
  Padded: "填充",
  Pants: "裤",
  Pendant: "吊坠",
  Pelt: "毛皮",
  Plate: "板甲",
  Prowler: "潜伏者",
  Quickness: "迅捷",
  Radiant: "辉光",
  Regal: "皇家",
  Ring: "戒指",
  Riveted: "铆钉",
  Righteousness: "正义",
  Robe: "长袍",
  Rod: "法杖",
  Rubysilver: "红宝银",
  Rugged: "粗犷",
  Sallet: "轻盔",
  Sanctum: "圣所",
  Scaled: "鳞甲",
  Shadow: "暗影",
  Shield: "盾",
  Short: "短",
  Shoes: "鞋",
  Sleek: "光滑",
  Spear: "矛",
  Spangenhelm: "箍盔",
  Spectral: "幽魂",
  Splendid: "华丽",
  Staff: "法杖",
  Stefan: "斯特凡",
  Sterling: "纯银",
  Stiletto: "细匕首",
  Straw: "草编",
  Strength: "力量",
  Studded: "铆钉皮",
  Sturdy: "结实",
  Survival: "生存",
  Sword: "剑",
  Tattered: "破旧",
  Templar: "圣殿",
  Tidal: "潮汐",
  Timeworn: "旧时",
  Trapper: "捕手",
  Tri: "三重",
  Trident: "三叉戟",
  Trousers: "长裤",
  Trunk: "灯笼裤",
  Turnshoe: "软底鞋",
  Two: "双",
  Tunic: "束腰衣",
  Vestments: "法衣",
  Vigor: "活力",
  Vigilant: "警戒",
  Viking: "维京",
  Visored: "带面罩",
  Wanderer: "流浪者",
  War: "战争",
  Warden: "守卫",
  Wisdom: "智慧",
  Wizard: "巫师",
};

const extraItemWordMap = {
  after: "之后",
  Abyss: "深渊",
  Aketon: "棉甲",
  Amulet: "护符",
  Attire: "服饰",
  Ball: "法球",
  Bonnet: "软帽",
  Bringer: "使者",
  Brigandine: "札甲",
  Cannon: "火炮",
  Centaur: "半人马",
  Ceremonial: "仪式",
  Charm: "护符",
  Chausses: "腿甲",
  Courtly: "宫廷",
  Courage: "勇气",
  Cowl: "风帽",
  Crusader: "十字军",
  Cyclops: "独眼巨人",
  Delirium: "谵妄",
  Deathbloom: "死亡绽放",
  Deathstep: "死亡步伐",
  Dress: "礼裙",
  Demonclad: "魔铠",
  Double: "双刃",
  Dread: "恐惧",
  Echo: "回响",
  Elven: "精灵",
  Famine: "饥荒",
  Fang: "牙",
  Fine: "精制",
  Flanged: "凸缘",
  Fortune: "幸运",
  Fairy: "妖精",
  Foul: "污秽",
  Fox: "狐狸",
  Francisca: "飞斧",
  Fulgor: "雷光",
  Gallant: "英勇",
  Glee: "狂喜",
  Grand: "宏伟",
  Gravewolf: "墓狼",
  Grimslayer: "斩凶者",
  Grip: "之握",
  Ghostblade: "幽魂刃",
  Gluttony: "暴食",
  Hat: "帽",
  Half: "半身",
  Hatchet: "手斧",
  Haze: "雾霭",
  Heater: "鸢盾",
  Holy: "神圣",
  Honor: "荣誉",
  Horseman: "骑手",
  Icefang: "冰牙",
  Illusory: "幻影",
  Jazerant: "鳞札甲",
  Knife: "飞刀",
  Claw: "利爪",
  Locket: "坠饰",
  Lamellar: "札甲",
  Laced: "系带",
  Lavish: "奢华",
  Leaf: "叶",
  Leviathan: "利维坦",
  Life: "生命",
  Longbow: "长弓",
  Longsword: "长剑",
  Loose: "宽松",
  Low: "低帮",
  Lute: "鲁特琴",
  Mace: "钉头锤",
  Madness: "狂乱",
  Mana: "法力",
  Marauder: "掠夺者",
  Matter: "物质",
  Monkey: "猴",
  Morning: "晨星",
  Morningstar: "晨星锤",
  Rot: "腐朽",
  Runestone: "符文石",
  Rustic: "乡野",
  Nipalan: "尼帕兰",
  Old: "旧",
  Onyx: "玛瑙",
  Open: "开放式",
  Ornate: "华丽",
  Owl: "猫头鹰",
  Ox: "牛",
  Pastoral: "田园",
  Pavise: "大盾",
  Peace: "和平",
  Pestilence: "瘟疫",
  Phoenix: "凤凰",
  Pigache: "尖头鞋",
  Plunderhosen: "蓬蓬裤",
  Poulaines: "尖头鞋",
  Pourpoint: "紧身外衣",
  Prayer: "祈祷",
  Pulverizing: "粉碎",
  Quarterstaff: "长棍",
  Ranger: "游侠",
  Rapier: "刺剑",
  Rat: "鼠",
  Rawhide: "生皮",
  Recurve: "反曲",
  Requiem: "安魂曲",
  Resolve: "决心",
  Ritual: "仪式",
  Rogue: "盗贼",
  Rondel: "圆柄",
  Round: "圆形",
  Scarf: "围巾",
  Sash: "腰带",
  Screams: "尖啸",
  Sheol: "阴府",
  Sovereign: "君主",
  Soulscraper: "刮魂者",
  Spellbook: "法术书",
  Spellplunder: "掠法",
  Spellweaver: "织法者",
  Spiked: "尖刺",
  Star: "星锤",
  Stillmend: "静愈",
  Stinky: "恶臭",
  Stick: "木棒",
  Stitched: "缝制",
  Scripture: "圣典",
  Shirt: "衬衫",
  Solaris: "索拉里斯",
  Sphere: "宝珠",
  the: "之",
  Truth: "真理",
  Tanglethread: "缠线",
  Thorn: "荆棘",
  Throwing: "投掷",
  Tome: "典籍",
  Topfhelm: "桶盔",
  Torch: "火把",
  Torq: "颈环",
  Soul: "灵魂",
  Troll: "巨魔",
  Bane: "克星",
  Troubadour: "游吟诗人",
  Utility: "效用",
  Vision: "视界",
  Vitality: "活力",
  Valiant: "英勇",
  Viola: "维奥拉",
  Void: "虚空",
  Watchman: "守望者",
  Wind: "风",
  Windlass: "绞盘",
  Wolf: "狼",
  Woolen: "羊毛",
  Wrath: "怒火",
  Wyvern: "飞龙",
  Zirkzi: "齐克兹",
  Eye: "之眼",
  Zweihander: "双手巨剑",
};

export const SLOT_TYPES = [
  "Head",
  "Chest",
  "Hands",
  "Legs",
  "Foot",
  "Back",
  "Main-Hand",
  "Off-Hand",
  "Necklace",
  "Ring",
];

export function displayItemName(itemOrName, withEnglish = true) {
  const name = typeof itemOrName === "string" ? itemOrName : itemOrName?.name || "";
  const zh = translateItemName(name);
  return withEnglish && zh !== name ? `${zh}（${name}）` : zh;
}

export function translateItemName(name) {
  if (!name) return "";
  if (itemNameOverrides[name]) return itemNameOverrides[name];
  return name
    .split(/([\s'-]+)/)
    .map((part) => {
      if (/^\s+$/.test(part) || part === "'" || part === "-") return "";
      if (part.toLowerCase() === "of") return "之";
      if (part.toLowerCase() === "s") return "";
      return itemWordMap[part] || extraItemWordMap[part] || part;
    })
    .join("")
    .replace(/\s+/g, "");
}

export function displaySlotType(slotType) {
  const labels = {
    Head: "头部",
    Chest: "胸甲",
    Hands: "手部",
    Legs: "腿部",
    Foot: "脚部",
    Back: "披风",
    "Main-Hand": "主手",
    "Off-Hand": "副手",
    Necklace: "项链",
    Ring: "戒指",
  };
  return labels[slotType] || slotType;
}

export function canClassEquip(item, className) {
  if (!item) return false;
  if (!item.classes || item.classes.length === 0) return true;
  return item.classes.includes(className);
}

export function enchantSlotsForItem(item, fallbackSlotType) {
  const slotType = item?.slotType || fallbackSlotType;
  if (slotType === "Head") return ["Head"];
  if (slotType === "Chest") return ["Chest"];
  if (slotType === "Hands") return ["Hands"];
  if (slotType === "Legs") return ["Legs"];
  if (slotType === "Foot") return ["Foot"];
  if (slotType === "Back") return ["Cloak"];
  if (slotType === "Necklace") return ["Necklace"];
  if (slotType === "Ring") return ["Ring"];

  const types = item?.types || [];
  const isShield = types.includes("Shield");
  const isTwoHanded = item?.handtype === "Two Handed";
  if (isShield) return [isTwoHanded ? "2H Shield" : "1H Shield"];

  if (slotType === "Main-Hand" || slotType === "Off-Hand") {
    if (!item) return ["1H", "2H Physical", "2H Hybrid", "2H Magical", "1H Shield", "2H Shield"];
    const hasPhysical = Boolean(item.stats?.["physical base weapon damage"]);
    const hasMagical = Boolean(item.stats?.["magical damage"]);
    if (!isTwoHanded) return ["1H"];
    if (hasPhysical && hasMagical) return ["2H Hybrid"];
    if (hasMagical) return ["2H Magical"];
    return ["2H Physical"];
  }

  return [slotType].filter(Boolean);
}

export function allowedEnchantmentsForSlot(enchantments, item, fallbackSlotType, rarity) {
  const slots = enchantSlotsForItem(item, fallbackSlotType);
  const rarityKey = String(rarity) === "7" ? "_Unique" : "";
  const rows = [];
  for (const [name, config] of Object.entries(enchantments?.rolls || {})) {
    const matchingSlot = slots.find((slot) => config.slots?.[slot] || (rarityKey && config.slots?.[`${slot}${rarityKey}`]));
    if (!matchingSlot) continue;
    const slotConfig = config.slots?.[`${matchingSlot}${rarityKey}`] || config.slots?.[matchingSlot];
    const roll = slotConfig?.unique_base || slotConfig?.base || slotConfig?.gem;
    const key = ENCHANT_FIELD_MAP[name];
    if (!key || !roll) continue;
    rows.push({
      name,
      key,
      label: ENCHANT_LABELS[name] || name,
      min: roll.min,
      max: roll.max,
      slot: matchingSlot,
      isPercent: ENCHANT_PERCENT_FIELDS.has(key),
    });
  }
  return rows.sort((a, b) => a.label.localeCompare(b.label));
}

export async function loadLiveEquipment() {
  const pages = await Promise.all(DATA_PAGES.map(loadDataPage));
  const items = pages.flatMap(({ json, group, kind }) =>
    Object.values(json[group] || {}).map((item) => normalizeItem(item, kind))
  );
  return {
    loadedAt: new Date().toISOString(),
    items: items.sort((a, b) => a.name.localeCompare(b.name)),
  };
}

export async function loadBundledEquipment() {
  if (globalThis.OFFLINE_EQUIPMENT) return cloneLibrary(globalThis.OFFLINE_EQUIPMENT);
  const res = await fetch("./data/equipment-snapshot.json");
  if (!res.ok) throw new Error("Failed to load bundled equipment snapshot");
  return cloneLibrary(await res.json());
}

export async function loadLiveEnchantments() {
  const params = new URLSearchParams({
    action: "query",
    titles: ENCHANTMENTS_PAGE,
    prop: "revisions",
    rvprop: "content",
    format: "json",
    origin: "*",
  });
  const res = await fetch(`${API}?${params.toString()}`);
  if (!res.ok) throw new Error(`Failed to load ${ENCHANTMENTS_PAGE}`);
  const data = await res.json();
  const page = Object.values(data.query.pages)[0];
  const content = page.revisions?.[0]?.["*"] || page.revisions?.[0]?.slots?.main?.["*"];
  return normalizeEnchantments(JSON.parse(content));
}

export async function loadBundledEnchantments() {
  if (globalThis.OFFLINE_ENCHANTMENTS) return cloneEnchantments(globalThis.OFFLINE_ENCHANTMENTS);
  const res = await fetch("./data/enchantments-snapshot.json");
  if (!res.ok) throw new Error("Failed to load bundled enchantments snapshot");
  return cloneEnchantments(await res.json());
}

function cloneLibrary(library) {
  return {
    loadedAt: library.loadedAt || "",
    source: library.source || "Bundled snapshot",
    items: (library.items || []).map((item) => ({
      ...item,
      types: [...(item.types || [])],
      classes: [...(item.classes || [])],
      rarities: [...(item.rarities || [])],
      gearscore: { ...(item.gearscore || {}) },
      stats: { ...(item.stats || {}) },
      handtype: item.handtype || "",
    })),
  };
}

function normalizeEnchantments(data) {
  return {
    loadedAt: new Date().toISOString(),
    source: "Dark and Darker Wiki Data JSON",
    enchantGroupOrder: data.enchant_group_order || [],
    enchantOrder: data.enchant_order || {},
    slotTypeOrder: data.slottype_order || [],
    rolls: data.enchant_rolls || {},
  };
}

function cloneEnchantments(library) {
  return {
    loadedAt: library.loadedAt || "",
    source: library.source || "Bundled snapshot",
    enchantGroupOrder: [...(library.enchantGroupOrder || [])],
    enchantOrder: { ...(library.enchantOrder || {}) },
    slotTypeOrder: [...(library.slotTypeOrder || [])],
    rolls: { ...(library.rolls || {}) },
  };
}

async function loadDataPage([title, group, kind]) {
  const params = new URLSearchParams({
    action: "query",
    titles: title,
    prop: "revisions",
    rvprop: "content",
    format: "json",
    origin: "*",
  });
  const res = await fetch(`${API}?${params.toString()}`);
  if (!res.ok) throw new Error(`Failed to load ${title}`);
  const data = await res.json();
  const page = Object.values(data.query.pages)[0];
  const content = page.revisions?.[0]?.["*"] || page.revisions?.[0]?.slots?.main?.["*"];
  return { json: JSON.parse(content), group, kind };
}

function normalizeItem(item, kind) {
  const types = Object.keys(item.types || {});
  return {
    id: `${kind}:${item.name}`,
    kind,
    name: item.name,
    slotType: item.slottype || inferSlotType(kind, types),
    types,
    classes: (item.classes || []).map(cleanWikiLink),
    rarities: (item.rarities || []).map(String),
    gearscore: item.gearscore || {},
    stats: item.stats || {},
    handtype: item.handtype || "",
    flavortext: item.flavortext || "",
  };
}

function inferSlotType(kind, types) {
  if (kind === "accessory" && types.includes("Ring")) return "Ring";
  if (kind === "accessory" && types.includes("Necklace")) return "Necklace";
  return "";
}

function cleanWikiLink(value) {
  return String(value).replace(/\[\[|\]\]/g, "");
}

export function itemBonuses(item, rarity, mode = "max") {
  const bonuses = {};
  const details = [];
  const rarities = item?.rarities || [];
  const rarityIndex = Math.max(0, rarities.indexOf(String(rarity)));
  for (const [rawKey, rawValue] of Object.entries(item?.stats || {})) {
    if (rawKey === "order") continue;
    const key = statMap[rawKey.toLowerCase()];
    const selected = Array.isArray(rawValue) ? rawValue[Math.max(0, rarityIndex)] : rawValue;
    const parsed = parseStatValue(selected, mode);
    if (!key || parsed == null) {
      details.push({ rawKey, rawValue: selected, mapped: false });
      continue;
    }
    const value = percentStats.has(key) ? parsed / 100 : parsed;
    bonuses[key] = (bonuses[key] || 0) + value;
    details.push({ rawKey, key, rawValue: selected, value, mapped: true });
  }
  return { bonuses, details };
}

function parseStatValue(value, mode) {
  if (value == null || value === "") return null;
  const text = String(value).replace(/,/g, "").trim();
  const range = text.match(/(-?\d+(?:\.\d+)?)\s*~\s*(-?\d+(?:\.\d+)?)/);
  if (range) {
    const min = Number(range[1]);
    const max = Number(range[2]);
    if (mode === "min") return min;
    if (mode === "avg") return (min + max) / 2;
    return max;
  }
  const single = text.match(/-?\d+(?:\.\d+)?/);
  return single ? Number(single[0]) : null;
}
