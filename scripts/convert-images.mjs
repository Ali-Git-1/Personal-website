import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const publicDir = path.resolve("public");

const extensions = [".jpg", ".jpeg", ".png"];

let converted = 0;
let originalSize = 0;
let newSize = 0;

async function convertDirectory(directory) {
  const entries = await fs.readdir(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await convertDirectory(fullPath);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();

    if (!extensions.includes(ext)) continue;

    const outputPath = fullPath.slice(0, -ext.length) + ".webp";

    const inputStats = await fs.stat(fullPath);

    const info = await sharp(fullPath)
      .webp({
        quality: 82,
        effort: 6,
      })
      .toFile(outputPath);

    originalSize += inputStats.size;
    newSize += info.size;
    converted++;

    console.log(`Converted: ${entry.name}`);
  }
}

await convertDirectory(publicDir);

console.log("\n========== RESULT ==========");
console.log(`Converted: ${converted} images`);
console.log(`Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`WebP size: ${(newSize / 1024 / 1024).toFixed(2)} MB`);
console.log(`Saved: ${((1 - newSize / originalSize) * 100).toFixed(1)}%`);
