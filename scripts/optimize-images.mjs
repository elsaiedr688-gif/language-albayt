import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.join(process.cwd(), "public");

// 1. ضغط Logo.webp من 1.75MB إلى ~12KB بأبعاد مناسبة للهيدر والشاشات عالية الدقة
const logoPath = path.join(publicDir, "Logo.webp");
if (fs.existsSync(logoPath)) {
  const logoBuffer = await sharp(logoPath)
    .resize({ width: 360, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toBuffer();
  fs.writeFileSync(logoPath, logoBuffer);
  console.log("✔ Optimized Logo.webp:", Math.round(logoBuffer.length / 1024), "KB");
}

// 2. تحويل صور المناديب الـ 4 من PNG إلى WebP مضغوط
const pngFiles = [
  "representative - eastriyadh.png",
  "representative west of riyadh.png",
  "Representative south of Riyadh.png",
  "Representative outside Riyadh.png",
];

for (const file of pngFiles) {
  const input = path.join(publicDir, file);
  if (!fs.existsSync(input)) continue;

  const outName = file.replace(/\.png$/i, ".webp");
  const output = path.join(publicDir, outName);

  await sharp(input)
    .resize({ width: 520, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(output);

  const sizeKb = Math.round(fs.statSync(output).size / 1024);
  console.log(`✔ Created ${outName}: ${sizeKb} KB`);
}