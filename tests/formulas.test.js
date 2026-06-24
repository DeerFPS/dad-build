import assert from "node:assert/strict";
import { calculateBuild, calculateDamage, mergeBonuses } from "../src/formulas.js";

function close(actual, expected, tolerance = 0.001) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} should be close to ${expected}`);
}

const fighter = calculateBuild("fighter");
close(fighter.derived.maxHealth, 125);
close(fighter.derived.moveSpeed, 300);
close(fighter.derived.actionSpeed, 0);
close(fighter.derived.physicalPowerBonus, 0);
close(fighter.ratings.magicResist, 30);

const rogue = calculateBuild("rogue");
close(rogue.derived.maxHealth, 108.5);
close(rogue.derived.moveSpeed, 306);
close(rogue.derived.actionSpeed, 0.078125);

const ranger = calculateBuild("ranger");
close(ranger.derived.maxHealth, 116);
close(ranger.derived.moveSpeed, 303);
close(ranger.derived.actionSpeed, 0.04375);

const barbarian = calculateBuild("barbarian");
close(barbarian.derived.maxHealth, 139.625);
close(barbarian.derived.actionSpeed, -0.035);

const geared = calculateBuild(
  "fighter",
  mergeBonuses({
    allAttributes: 1,
    strength: 2,
    armorRating: 100,
    physicalPowerBonus: 0.02,
    weaponDamage: 3,
    additionalPhysicalDamage: 2,
    truePhysicalDamage: 1,
  })
);
close(geared.attributes.strength, 18);
close(geared.derived.physicalPowerBonus, 0.05);
close(geared.derived.physicalDamageReduction, 0.163);

const damage = calculateDamage(geared, {
  type: "physical",
  baseDamage: 30,
  gearDamage: geared.bonuses.weaponDamage,
  additionalDamage: geared.bonuses.additionalPhysicalDamage,
  trueDamage: geared.bonuses.truePhysicalDamage,
  targetDamageReduction: 0.2,
  penetration: 0.1,
});
close(damage.core, 36.65);
close(damage.defenseMultiplier, 0.82);
close(damage.total, 31.053);

console.log("formula tests passed");
