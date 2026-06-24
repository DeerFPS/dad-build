export const DATA_VERSION = {
  label: "Patch 6.11 / Hotfix 117-1",
  source: "Dark and Darker Wiki, checked 2026-06-24",
};

export const ATTRIBUTES = [
  "strength",
  "vigor",
  "agility",
  "dexterity",
  "will",
  "knowledge",
  "resourcefulness",
];

export const CLASSES = {
  fighter: {
    name: "Fighter",
    zh: "战士",
    stats: { strength: 15, vigor: 15, agility: 15, dexterity: 15, will: 15, knowledge: 15, resourcefulness: 15 },
  },
  barbarian: {
    name: "Barbarian",
    zh: "野蛮人",
    stats: { strength: 20, vigor: 25, agility: 13, dexterity: 12, will: 18, knowledge: 5, resourcefulness: 12 },
  },
  rogue: {
    name: "Rogue",
    zh: "游侠/盗贼",
    stats: { strength: 9, vigor: 6, agility: 25, dexterity: 20, will: 10, knowledge: 10, resourcefulness: 25 },
  },
  ranger: {
    name: "Ranger",
    zh: "游侠/弓手",
    stats: { strength: 12, vigor: 10, agility: 20, dexterity: 18, will: 10, knowledge: 12, resourcefulness: 23 },
  },
  wizard: {
    name: "Wizard",
    zh: "法师",
    stats: { strength: 6, vigor: 7, agility: 15, dexterity: 17, will: 20, knowledge: 25, resourcefulness: 15 },
  },
  cleric: {
    name: "Cleric",
    zh: "牧师",
    stats: { strength: 11, vigor: 13, agility: 12, dexterity: 14, will: 23, knowledge: 20, resourcefulness: 12 },
  },
  bard: {
    name: "Bard",
    zh: "吟游诗人",
    stats: { strength: 13, vigor: 13, agility: 13, dexterity: 20, will: 11, knowledge: 20, resourcefulness: 15 },
  },
  warlock: {
    name: "Warlock",
    zh: "术士",
    stats: { strength: 11, vigor: 14, agility: 14, dexterity: 15, will: 22, knowledge: 15, resourcefulness: 14 },
  },
  druid: {
    name: "Druid",
    zh: "德鲁伊",
    stats: { strength: 12, vigor: 13, agility: 12, dexterity: 12, will: 18, knowledge: 20, resourcefulness: 18 },
  },
  sorcerer: {
    name: "Sorcerer",
    zh: "术法师",
    stats: { strength: 10, vigor: 10, agility: 10, dexterity: 18, will: 25, knowledge: 20, resourcefulness: 12 },
  },
};

export const EMPTY_BONUSES = {
  strength: 0,
  vigor: 0,
  agility: 0,
  dexterity: 0,
  will: 0,
  knowledge: 0,
  resourcefulness: 0,
  allAttributes: 0,
  armorRating: 0,
  physicalDamageReductionDirect: 0,
  itemArmorRatingBonus: 0,
  magicResist: 0,
  maxHealthAdd: 0,
  maxHealthBonus: 0,
  moveSpeed: 0,
  moveSpeedBonus: 0,
  physicalPower: 0,
  physicalPowerBonus: 0,
  magicalPower: 0,
  magicalPowerBonus: 0,
  actionSpeedAdd: 0,
  armorPenetration: 0,
  magicPenetration: 0,
  weaponDamage: 0,
  weaponBaseDamage: 0,
  magicalDamage: 0,
  additionalPhysicalDamage: 0,
  additionalMagicalDamage: 0,
  truePhysicalDamage: 0,
  trueMagicalDamage: 0,
  projectileReduction: 0,
  headshotReduction: 0,
  buffDurationBonus: 0,
  debuffDurationBonus: 0,
};

const curves = {
  physicalPowerBonus: [
    [0, 5, -0.8, 0.1],
    [5, 7, -0.3, 0.05],
    [7, 11, -0.2, 0.03],
    [11, 15, -0.08, 0.02],
    [15, 50, 0, 0.01],
    [50, 100, 0.35, 0.005],
  ],
  magicalPowerBonus: [
    [0, 5, -0.8, 0.1],
    [5, 7, -0.3, 0.05],
    [7, 11, -0.2, 0.03],
    [11, 15, -0.08, 0.02],
    [15, 50, 0, 0.01],
    [50, 60, 0.35, 0.005],
    [60, 100, 0.4, 0.0025],
  ],
  moveSpeedFromAgility: [
    [0, 10, -10, 0.5],
    [10, 15, -5, 1],
    [15, 75, 0, 0.6],
    [75, 100, 36, 0.3],
  ],
  baseHealth: [
    [0, 15, 70, 2],
    [15, 21, 100, 1.75],
    [21, 44, 110.5, 1.5],
    [44, 48, 145, 1.25],
    [48, 64, 150, 1],
    [64, 100, 166, 0.5],
  ],
  actionSpeed: [
    [0, 10, -0.38, 0.03],
    [10, 13, -0.08, 0.02],
    [13, 15, -0.02, 0.01],
    [15, 33, 0, 0.0125],
    [33, 45, 0.225, 0.01],
    [45, 49, 0.345, 0.0075],
    [49, 100, 0.375, 0.005],
  ],
  magicResistFromWill: [
    [0, 5, -20, 4],
    [5, 15, 0, 3],
    [15, 33, 30, 4],
    [33, 48, 102, 3],
    [48, 58, 147, 2],
    [58, 100, 167, 1],
  ],
  magicalDamageReduction: [
    [-300, -15, -5.95, 0.02],
    [-15, 8, -0.25, 0.01],
    [8, 18, -0.02, 0.005],
    [18, 33, 0.03, 0.004],
    [33, 53, 0.09, 0.003],
    [53, 85, 0.15, 0.0025],
    [85, 280, 0.23, 0.002],
    [280, 340, 0.62, 0.0015],
    [340, 430, 0.71, 0.001],
    [430, 500, 0.8, 0.0005],
  ],
  physicalDamageReduction: [
    [-300, -12, -6.148, 0.02],
    [-12, -4, -0.388, 0.015],
    [-4, 6, -0.268, 0.012],
    [6, 12, -0.148, 0.013],
    [12, 20, -0.07, 0.014],
    [20, 75, 0.042, 0.0015],
    [75, 95, 0.1245, 0.00155],
    [95, 115, 0.1555, 0.0015],
    [115, 135, 0.1855, 0.00145],
    [135, 155, 0.2145, 0.0014],
    [155, 175, 0.2425, 0.00135],
    [175, 195, 0.2695, 0.0013],
    [195, 215, 0.2955, 0.00125],
    [215, 235, 0.3205, 0.0012],
    [235, 255, 0.3445, 0.00115],
    [255, 275, 0.3675, 0.0011],
    [275, 295, 0.3895, 0.00105],
    [295, 315, 0.4105, 0.001],
    [315, 335, 0.4305, 0.00095],
    [335, 355, 0.4495, 0.0009],
    [355, 375, 0.4675, 0.00085],
    [375, 395, 0.4845, 0.0008],
    [395, 415, 0.5005, 0.00075],
    [415, 435, 0.5155, 0.0007],
    [435, 455, 0.5295, 0.00065],
    [455, 475, 0.5425, 0.0006],
    [475, 495, 0.5545, 0.00055],
    [495, 600, 0.5655, 0.0005],
  ],
  buffDuration: [
    [0, 5, -0.8, 0.1],
    [5, 7, -0.3, 0.05],
    [7, 11, -0.2, 0.03],
    [11, 15, -0.08, 0.02],
    [15, 50, 0, 0.01],
    [50, 100, 0.35, 0.005],
  ],
};

export function round(value, places = 3) {
  const factor = 10 ** places;
  return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function curveValue(value, curve) {
  const x = Number(value) || 0;
  const first = curve[0];
  const last = curve[curve.length - 1];
  if (x < first[0]) return first[2] + (x - first[0]) * first[3];
  for (const [start, end, base, rate] of curve) {
    if (x >= start && x < end) return base + (x - start) * rate;
  }
  return last[2] + (x - last[0]) * last[3];
}

export function mergeBonuses(...parts) {
  const merged = { ...EMPTY_BONUSES };
  for (const part of parts) {
    for (const [key, value] of Object.entries(part || {})) {
      merged[key] = (merged[key] || 0) + (Number(value) || 0);
    }
  }
  return merged;
}

export function calculateBuild(classKey, bonuses = EMPTY_BONUSES) {
  const cls = CLASSES[classKey] || CLASSES.fighter;
  const b = mergeBonuses(bonuses);
  const attributes = {};
  for (const attr of ATTRIBUTES) {
    attributes[attr] = round((cls.stats[attr] || 0) + b.allAttributes + b[attr], 3);
  }

  const healthRating = attributes.strength * 0.25 + attributes.vigor * 0.75;
  const baseHealth = curveValue(healthRating, curves.baseHealth) + 25;
  const maxHealth = (baseHealth + b.maxHealthAdd) * (1 + b.maxHealthBonus);

  const physicalPower = attributes.strength + b.physicalPower;
  const magicalPower = attributes.will + b.magicalPower;
  const physicalPowerBonus = curveValue(physicalPower, curves.physicalPowerBonus) + b.physicalPowerBonus;
  const magicalPowerBonus = curveValue(magicalPower, curves.magicalPowerBonus) + b.magicalPowerBonus;

  const actionRating = attributes.agility * 0.25 + attributes.dexterity * 0.75;
  const actionSpeed = curveValue(actionRating, curves.actionSpeed) + b.actionSpeedAdd;

  const moveSpeedRaw = 300 + curveValue(attributes.agility, curves.moveSpeedFromAgility) + b.moveSpeed + b.moveSpeedBonus * 300;
  const moveSpeed = clamp(moveSpeedRaw, 0, 330);

  const itemArmorRating = b.armorRating * (1 + b.itemArmorRatingBonus);
  const physicalDamageReductionRaw = curveValue(itemArmorRating, curves.physicalDamageReduction);
  const physicalDamageReduction = clamp(physicalDamageReductionRaw + b.physicalDamageReductionDirect, -10, 0.85);

  const magicResistFromWill = curveValue(attributes.will, curves.magicResistFromWill);
  const magicResist = magicResistFromWill + b.magicResist;
  const magicalDamageReductionRaw = curveValue(magicResist, curves.magicalDamageReduction);
  const magicalDamageReduction = clamp(magicalDamageReductionRaw, -10, 0.65);

  const buffDuration = curveValue(attributes.will, curves.buffDuration) + b.buffDurationBonus;

  return {
    classKey,
    className: cls.name,
    classZh: cls.zh,
    attributes,
    ratings: {
      healthRating: round(healthRating, 3),
      actionRating: round(actionRating, 3),
      physicalPower: round(physicalPower, 3),
      magicalPower: round(magicalPower, 3),
      armorRating: round(itemArmorRating, 3),
      magicResist: round(magicResist, 3),
    },
    derived: {
      maxHealth: round(maxHealth, 3),
      baseHealth: round(baseHealth, 3),
      moveSpeed: round(moveSpeed, 3),
      moveSpeedPercent: round(moveSpeed / 3, 3),
      actionSpeed,
      physicalPowerBonus,
      magicalPowerBonus,
      physicalDamageReduction,
      magicalDamageReduction,
      buffDuration,
      armorPenetration: b.armorPenetration,
      magicPenetration: b.magicPenetration,
      projectileReduction: b.projectileReduction,
      headshotReduction: b.headshotReduction,
    },
    bonuses: b,
  };
}

export function damageMultiplier({ damageReduction = 0, penetration = 0, damageReductionMod = 0, projectileReduction = 0, elementalReduction = 0 }) {
  const drAfterMod = damageReduction * (1 + damageReductionMod);
  const pen = clamp(penetration, 0, 1);
  const reduced = Math.max(1 - drAfterMod * (1 - pen), 1 - drAfterMod);
  return reduced + elementalReduction - projectileReduction;
}

export function calculateDamage(stats, options = {}) {
  const {
    type = "physical",
    baseDamage = 0,
    buffDamage = 0,
    gearDamage = 0,
    divineStrikeDamage = 0,
    additionalDamage = 0,
    trueDamage = 0,
    comboMultiplier = 1,
    impactZoneMultiplier = 1,
    hitLocationBonus = 0,
    raceDamageBonus = 0,
    raceDamageReduction = 0,
    targetDamageReduction = 0,
    damageReductionMod = 0,
    penetration = 0,
    projectileReduction = 0,
    projectileFalloff = 1,
    elementalReduction = 0,
    scaling = 1,
  } = options;

  const powerBonus = type === "magical" ? stats.derived.magicalPowerBonus : stats.derived.physicalPowerBonus;
  const scaledPower = powerBonus * scaling;
  const core =
    ((baseDamage + buffDamage) * comboMultiplier * impactZoneMultiplier +
      gearDamage * scaling +
      divineStrikeDamage) *
      (1 + scaledPower) +
    additionalDamage * scaling;
  const defense = damageMultiplier({
    damageReduction: targetDamageReduction,
    penetration,
    damageReductionMod,
    projectileReduction,
    elementalReduction,
  });
  const total =
    core *
      (1 + hitLocationBonus) *
      (1 + raceDamageBonus) *
      (1 - raceDamageReduction) *
      defense *
      projectileFalloff +
    trueDamage * scaling;

  return {
    core: round(core, 3),
    defenseMultiplier: round(defense, 5),
    total: round(total, 3),
  };
}

export const formatters = {
  number(value, places = 2) {
    return round(value, places).toLocaleString(undefined, { maximumFractionDigits: places });
  },
  percent(value, places = 2) {
    return `${round(value * 100, places).toLocaleString(undefined, { maximumFractionDigits: places })}%`;
  },
};
