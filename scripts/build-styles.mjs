import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const normalize = (text) => text.replace(/\r\n/g, "\n");

export async function composeStyles({ check = false } = {}) {
  const { files } = JSON.parse(await fs.readFile(path.join(ROOT, "styles/manifest.json"), "utf8"));
  const parts = await Promise.all(files.map((file) => fs.readFile(path.join(ROOT, "styles", file), "utf8")));
  const combined = `${parts.map((part) => normalize(part).trimEnd()).join("\n\n")}\n`;
  const target = path.join(ROOT, "styles.css");
  const current = normalize(await fs.readFile(target, "utf8"));
  if (combined !== current) {
    if (check) throw new Error("styles.css differs from its ordered modules. Run npm run build:assets.");
    await fs.writeFile(target, combined, "utf8");
  }
  return combined;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await composeStyles({ check: process.argv.includes("--check") });
  console.log("CSS modules and styles.css are consistent.");
}
