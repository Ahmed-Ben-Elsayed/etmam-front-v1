const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const outputDir = path.join(process.cwd(), "public", "images", "optimized");

const assets = [
  { input: "home.webp", output: "home-bg.webp", width: 1920, quality: 68 },
  { input: "homeman.png", output: "homeman.webp", width: 900, quality: 78 },
  { input: "image 4.png", output: "logo.webp", width: 180, quality: 82 },
  { input: "servicesbg.png", output: "services-bg.webp", width: 1920, quality: 68 },
  { input: "adsbg.png", output: "ads-bg.webp", width: 1920, quality: 70 },
  { input: "footer.png", output: "footer-bg.webp", width: 1920, quality: 70 },
  { input: "blogbg.png", output: "blog-bg.webp", width: 1920, quality: 70 },
  { input: "contactbg.png", output: "contact-bg.webp", width: 1920, quality: 70 },
  { input: "offersbg.png", output: "offers-bg.webp", width: 1920, quality: 70 },
  { input: "packgesbg.png", output: "packages-bg.webp", width: 1920, quality: 70 },
  { input: "lgbg.png", output: "legal-services-bg.webp", width: 1920, quality: 70 },
  { input: "squers.png", output: "squers.webp", width: 1280, quality: 70 },
  { input: "squerdown.png", output: "squerdown.webp", width: 1280, quality: 70 },
  {
    input: "Rectangle 3465114 (3).png",
    output: "about-primary.webp",
    width: 760,
    quality: 74,
  },
  {
    input: "Rectangle 3465115 (1).png",
    output: "about-secondary.webp",
    width: 760,
    quality: 74,
  },
  { input: "man.png", output: "request-man.webp", width: 900, quality: 78 },
];

const formatSize = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

async function optimize() {
  fs.mkdirSync(outputDir, { recursive: true });

  for (const asset of assets) {
    const input = path.join(process.cwd(), "public", "images", asset.input);
    const output = path.join(outputDir, asset.output);
    const metadata = await sharp(input).metadata();
    const resizeWidth = Math.min(asset.width, metadata.width || asset.width);

    await sharp(input)
      .resize({
        width: resizeWidth,
        withoutEnlargement: true,
      })
      .webp({
        quality: asset.quality,
        effort: 6,
      })
      .toFile(output);

    const sourceSize = fs.statSync(input).size;
    const outputSize = fs.statSync(output).size;

    console.log(
      `${asset.input} -> optimized/${asset.output}: ${metadata.width}x${metadata.height}, ${formatSize(
        sourceSize,
      )} -> ${formatSize(outputSize)}`,
    );
  }

  await sharp(path.join(process.cwd(), "public", "images", "image 4.png"))
    .resize({ width: 192, height: 192, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, quality: 90 })
    .toFile(path.join(process.cwd(), "public", "icon.png"));

  await sharp(path.join(process.cwd(), "public", "images", "image 4.png"))
    .resize({ width: 180, height: 180, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, quality: 90 })
    .toFile(path.join(process.cwd(), "public", "apple-icon.png"));

  console.log(`icon.png: ${formatSize(fs.statSync(path.join(process.cwd(), "public", "icon.png")).size)}`);
  console.log(
    `apple-icon.png: ${formatSize(fs.statSync(path.join(process.cwd(), "public", "apple-icon.png")).size)}`,
  );
}

optimize().catch((error) => {
  console.error(error);
  process.exit(1);
});
