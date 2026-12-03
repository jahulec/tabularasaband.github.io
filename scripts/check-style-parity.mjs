import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lockPath = path.join(ROOT, "styles/rendered-css-lock.json");
const lock = JSON.parse(await fs.readFile(lockPath, "utf8"));
const write = process.argv.includes("--write");
const mismatches = [];

for (const [file, expected] of Object.entries(lock.assets)) {
  // Git can check text files out with CRLF on Windows. The CSS tokens must stay identical.
  const css = (await fs.readFile(path.join(ROOT, file), "utf8")).replace(/\r\n/g, "\n");
  const actual = crypto.createHash("sha256").update(css).digest("hex");
  if (write) lock.assets[file] = actual;
  else if (actual !== expected) mismatches.push(file);
}

if (write) {
  lock.reference = "Intentional visual baseline update";
  await fs.writeFile(lockPath, `${JSON.stringify(lock, null, 2)}\n`, "utf8");
  console.log("Rendered CSS baseline updated. Review the visual change before committing.");
} else if (mismatches.length) {
  throw new Error(`Rendered CSS changed: ${mismatches.join(", ")}. This maintenance must preserve the visual baseline.`);
} else {
  console.log(`Rendered CSS matches the baseline for all ${Object.keys(lock.assets).length} bundles.`);
}
