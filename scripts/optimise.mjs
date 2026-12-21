// Usage: node scripts/optimise.mjs "<source folder>"
// Reads scripts/assets.json, writes public/work/<slug>-card.webp (720w) and <slug>-full.webp (1800 long edge),
// and src/data/dimensions.json with the card aspect info.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const src = process.argv[2];
const list = JSON.parse(fs.readFileSync("scripts/assets.json", "utf8"));
const out = "public/work";
fs.mkdirSync(out, { recursive: true });
const dims = {};
for (const [slug, file] of list) {
  const input = path.join(src, file);
  if (!fs.existsSync(input)) { console.error("MISSING", input); continue; }
  const img = sharp(input).rotate();
  const meta = await img.metadata();
  const card = await img.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(out, `${slug}-card.webp`), card.data);
  await img.clone().resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(out, `${slug}-full.webp`));
  dims[slug] = { w: card.info.width, h: card.info.height };
}
fs.writeFileSync("src/data/dimensions.json", JSON.stringify(dims, null, 1));
console.log(Object.keys(dims).length, "images done");
