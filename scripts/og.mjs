// Generates public/og.jpg (1200x630) for link previews.
import sharp from "sharp";
const tiles = ["s1-onecon", "nuh-1", "cl-loot", "sing-d365", "s1-govware", "angpao"];
const cells = [[600, 36, 180, 270], [800, 36, 180, 270], [1000, 36, 160, 270], [600, 326, 180, 268], [800, 326, 180, 268], [1000, 326, 160, 268]];
const bg = await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#efece4" } }).png().toBuffer();
const layers = [];
for (const [i, s] of tiles.entries()) {
  const [left, top, w, h] = cells[i];
  layers.push({ input: await sharp(`public/work/${s}-card.webp`).resize(w, h, { fit: "cover" }).png().toBuffer(), left, top });
}
const text = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<text x="48" y="280" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="92" letter-spacing="-5" fill="#111">Small team.</text>
<text x="48" y="372" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="92" letter-spacing="-5" fill="#ff3b1f">Loud work.</text>
<text x="52" y="560" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#111">Factree Creatives, Singapore</text></svg>`);
await sharp(bg).composite([...layers, { input: text, left: 0, top: 0 }]).jpeg({ quality: 86 }).toFile("public/og.jpg");
console.log("og.jpg done");
