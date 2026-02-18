/**
 * compress-images.mjs
 * Resizes and compresses all listing images to max 800px wide, 80% JPEG quality.
 * Writes to a temp file first, then renames over the original.
 * Run: node compress-images.mjs
 */
import sharp from "sharp";
import { readdir, stat, rename, unlink, writeFile } from "fs/promises";
import { join, extname } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const IMAGES_DIR = join(__dirname, "public", "images", "listings");
const MAX_WIDTH = 800;
const JPEG_QUALITY = 80;
const WEBP_QUALITY = 75;

const files = await readdir(IMAGES_DIR);
let saved = 0;
let totalBefore = 0;
let totalAfter = 0;

for (const file of files) {
  const ext = extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;
  if (/default/.test(file)) continue; // skip default placeholder

  const filePath = join(IMAGES_DIR, file);
  const tmpPath = filePath + ".tmp";

  const statBefore = await stat(filePath);
  const sizeBefore = statBefore.size;
  totalBefore += sizeBefore;

  try {
    const img = sharp(filePath);
    const meta = await img.metadata();

    // Only resize if wider than MAX_WIDTH
    const pipeline = meta.width > MAX_WIDTH
      ? img.resize({ width: MAX_WIDTH, withoutEnlargement: true })
      : img;

    let buf;
    if (ext === ".png") {
      buf = await pipeline.png({ compressionLevel: 8, quality: 80 }).toBuffer();
    } else if (ext === ".webp") {
      buf = await pipeline.webp({ quality: WEBP_QUALITY }).toBuffer();
    } else {
      // jpg / jpeg
      buf = await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();
    }

    // Only overwrite if we actually made it smaller
    if (buf.length < sizeBefore) {
      // Write to temp file first, then rename over original
      await writeFile(tmpPath, buf);
      await unlink(filePath);
      await rename(tmpPath, filePath);
      totalAfter += buf.length;
      const pct = Math.round((1 - buf.length / sizeBefore) * 100);
      console.log(`✅ ${file}: ${(sizeBefore/1024).toFixed(0)}KB → ${(buf.length/1024).toFixed(0)}KB (-${pct}%)`);
      saved++;
    } else {
      totalAfter += sizeBefore;
      console.log(`⏭  ${file}: already optimised (${(sizeBefore/1024).toFixed(0)}KB)`);
    }
  } catch (err) {
    totalAfter += sizeBefore;
    // Clean up temp file if it exists
    try { await unlink(tmpPath); } catch {}
    console.error(`❌ ${file}: ${err.message}`);
  }
}

console.log(`\n📦 Done. ${saved} files compressed.`);
console.log(`   Before: ${(totalBefore/1024/1024).toFixed(2)} MB`);
console.log(`   After:  ${(totalAfter/1024/1024).toFixed(2)} MB`);
console.log(`   Saved:  ${((totalBefore-totalAfter)/1024/1024).toFixed(2)} MB`);
