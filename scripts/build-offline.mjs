import { mkdir, readFile, writeFile } from "node:fs/promises";

const [html, css, formulas, equipment, app, snapshotText, enchantmentsText] = await Promise.all([
  readFile("src/app-template.html", "utf8"),
  readFile("styles.css", "utf8"),
  readFile("src/formulas.js", "utf8"),
  readFile("src/equipment.js", "utf8"),
  readFile("src/app.js", "utf8"),
  readFile("data/equipment-snapshot.json", "utf8"),
  readFile("data/enchantments-snapshot.json", "utf8"),
]);

function stripModules(source) {
  return source
    .replace(/import\s+[\s\S]*?from\s+["'][^"']+["'];\n/g, "")
    .replace(/export\s+(const|let|var|function|async function)\s+/g, "$1 ")
    .replace(/export\s+\{[^}]+\};?\n/g, "");
}

const script = [
  `globalThis.OFFLINE_EQUIPMENT = ${snapshotText.trim()};`,
  `globalThis.OFFLINE_ENCHANTMENTS = ${enchantmentsText.trim()};`,
  stripModules(formulas),
  stripModules(equipment),
  stripModules(app),
].join("\n\n");

const bundled = html
  .replace(/<link rel="stylesheet" href="\.\/styles\.css" \/>/, `<style>\n${css}\n</style>`)
  .replace(/<script type="module" src="\.\/src\/app\.js"><\/script>/, `<script>\n${script}\n</script>`);

await mkdir("outputs", { recursive: true });
await writeFile("outputs/dad-build-offline.html", bundled);
await writeFile("index.html", bundled);
console.log("Wrote outputs/dad-build-offline.html and index.html");
