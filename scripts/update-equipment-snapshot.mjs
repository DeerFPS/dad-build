import { writeFile } from "node:fs/promises";
import { loadLiveEnchantments, loadLiveEquipment } from "../src/equipment.js";

const library = await loadLiveEquipment();
library.source = "Dark and Darker Wiki Data JSON";
const enchantments = await loadLiveEnchantments();

await writeFile("data/equipment-snapshot.json", `${JSON.stringify(library, null, 2)}\n`);
await writeFile("data/enchantments-snapshot.json", `${JSON.stringify(enchantments, null, 2)}\n`);
console.log(`Wrote data/equipment-snapshot.json with ${library.items.length} items`);
console.log(`Wrote data/enchantments-snapshot.json with ${Object.keys(enchantments.rolls).length} enchants`);
