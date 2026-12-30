// Génère app/favicon.ico (16, 32, 48 px), app/icon.png (192 px) et app/apple-icon.png (180 px)
// depuis app/icon.svg. Usage : node scripts/generate-icons.mjs
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = await readFile("app/icon.svg");
const PAPER = "#fbf6ee";

const render = (size) =>
  sharp(svg, { density: (72 * size) / 32 }).resize(size, size, { fit: "contain", background: "#0000" }).png().toBuffer();

/** Conteneur ICO : un en-tête, une entrée de 16 octets par taille, puis les PNG. */
function toIco(images) {
  const header = Buffer.alloc(6 + images.length * 16);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + index * 16;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const icoImages = await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await render(size) })));
await writeFile("app/favicon.ico", toIco(icoImages));
await writeFile("app/icon.png", await render(192));
// iOS affiche la transparence en noir : fond uni et marge autour de la marque.
const mark = await render(132);
await sharp({ create: { width: 180, height: 180, channels: 4, background: PAPER } })
  .composite([{ input: mark, gravity: "center" }]).flatten({ background: PAPER }).png().toFile("app/apple-icon.png");
console.log("app/favicon.ico, app/icon.png et app/apple-icon.png générés.");
