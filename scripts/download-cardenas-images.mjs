/**
 * Downloads Unsplash images for CARDENAS PARTNERS LLC.
 * Uses direct images.unsplash.com URLs (no API key required).
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

const PRODUCT_PRIMARY = {
  "electric-kettle": "photo-1585515320310-259814833e95",
  "bath-towel-set": "photo-1584622650111-993a426fbf0a",
  "dog-bed": "photo-1583511655852-d21ac8a622af",
  "yoga-mat": "photo-1592432670736-3299669ea351",
  "soft-plush-blanket": "photo-1519689680058-324335c77eba",
  "slim-power-bank": "photo-1609091839311-b348d03c1e72",
  "digital-picture-frame": "photo-1516035069371-29a1b244cc32",
  "usb-c-multiport-hub": "photo-1625728744080-077785a06511",
  "stoneware-dinner-set": "photo-1603199506016-b9a694b0362d",
  "enameled-cast-iron-skillet": "photo-1556910103-1c02745aae4d",
  "bamboo-bath-mat": "photo-1620626011764-996317b8d101",
  "magnetic-building-tiles": "photo-1587654780291-39c9404d746b",
  "elevated-pet-bowl-stand": "photo-1589924691995-400dc9ecc119",
  "facial-gua-sha-set": "photo-1570172619644-df0cb7bf0a08",
  "botanical-body-polish": "photo-1556228720-195a672e8a03",
  "trail-daypack": "photo-1553062407-98eeb64c6a62",
  "cork-desk-organizer": "photo-1586281380349-632531db7ed4",
  "canvas-market-tote": "photo-1590874103328-c51744d46ba7",
  "wool-blend-scarf": "photo-1520903920243-00d872a2d1c9",
  "silicone-feeding-set": "photo-1515488042361-ee00e5178171",
  "wooden-railway-starter": "photo-1566576912321-d58ddd7a6088",
  "linen-weighted-eye-mask": "photo-1540555700478-4be289fbecef",
  "packing-cubes-set": "photo-1553531384-411a247ccd73",
  "modular-storage-bins": "photo-1595428774223-ef52624120d2",
  "ceramic-accent-lamp": "photo-1507473885765-e6ed057f782c",
  "collapsible-camping-lantern": "photo-1504851149312-7a075b496cc7",
};

const PRODUCT_SECONDARY = {
  "slim-power-bank": "photo-1583394838336-acd9777362a6",
  "digital-picture-frame": "photo-1493666438817-866a91353ca9",
  "usb-c-multiport-hub": "photo-1593642632823-8fa782be72a5",
  "stoneware-dinner-set": "photo-1610701596007-11502861dcfa",
  "enameled-cast-iron-skillet": "photo-1556911220-e15b29be8c8f",
  "bamboo-bath-mat": "photo-1631889992164-882aae16d807",
  "magnetic-building-tiles": "photo-1558068710-1c8e0857584f",
  "elevated-pet-bowl-stand": "photo-1548199973-03cce0cfb87f",
  "facial-gua-sha-set": "photo-1596462502278-27bfdc403348",
  "botanical-body-polish": "photo-1612817288484-6f916006177a",
  "trail-daypack": "photo-1504280390368-417afd78ae90",
  "cork-desk-organizer": "photo-1486312338219-ce68d2c6f44d",
  "canvas-market-tote": "photo-1544816155-12df9643f363",
  "wool-blend-scarf": "photo-1434389677669-e08b4cac3105",
  "silicone-feeding-set": "photo-1555252337-59f4fe5e5c77",
  "wooden-railway-starter": "photo-1515488042361-ee00e5178171",
  "linen-weighted-eye-mask": "photo-1506126613408-eca07ce68773",
  "packing-cubes-set": "photo-1565026057447-bc90a3dceb87",
  "modular-storage-bins": "photo-1595428774223-ef52624120d2",
  "ceramic-accent-lamp": "photo-1513506003901-1e6a229e2d15",
  "collapsible-camping-lantern": "photo-1478131143081-80f7f84ca84a",
};

const CATEGORY_IMAGES = {
  electronics: "photo-1516035069371-29a1b244cc32",
  "home-kitchen": "photo-1556911221-bff31c812bea",
  bathroom: "photo-1620626011764-996317b8d101",
  "educational-toys": "photo-1587654780291-39c9404d746b",
  "pet-supplies": "photo-1548199973-03cce0cfb87f",
  beauty: "photo-1612817288484-6f916006177a",
  "sports-outdoors": "photo-1518611012118-696072aa579a",
  "office-supplies": "photo-1497366216548-37526070297c",
  "fashion-accessories": "photo-1590874103328-c51744d46ba7",
  "baby-products": "photo-1515488042361-ee00e5178171",
  "toys-games": "photo-1566576912321-d58ddd7a6088",
  "health-wellness": "photo-1540555700478-4be289fbecef",
  outdoor: "photo-1504851149312-7a075b496cc7",
  travel: "photo-1553531384-411a247ccd73",
  storage: "photo-1595428774223-ef52624120d2",
  lighting: "photo-1507473885765-e6ed057f782c",
};

const SITE = [
  { file: "hero/hero-1.jpg", width: 2000, photoId: "photo-1616486338812-3dadae4b4ace" },
  { file: "banners/about.jpg", width: 1600, photoId: "photo-1600210492486-724fe5c67fb0" },
  { file: "banners/featured.jpg", width: 1600, photoId: "photo-1618221195710-dd6b41faaea6" },
  { file: "banners/promo-1.jpg", width: 1600, photoId: "photo-1504280390368-417afd78ae90" },
];

const REUSED = new Set([
  "electric-kettle",
  "bath-towel-set",
  "dog-bed",
  "yoga-mat",
  "soft-plush-blanket",
]);

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

function parseProducts() {
  const content = fs.readFileSync(path.join(ROOT, "data", "products.ts"), "utf8");
  const blocks = content.split(/\n  \{/);
  const products = [];
  for (const block of blocks.slice(1)) {
    const slug = block.match(/slug: "([^"]+)"/)?.[1];
    if (slug) products.push({ slug });
  }
  return products;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "CardenasPartnersLLC/1.0 (image-setup)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

async function main() {
  const usedPhotoIds = new Set();
  const usedHashes = new Set();
  let success = 0;
  let failed = 0;
  let skipped = 0;

  const targets = [...SITE];

  for (const [slug, photoId] of Object.entries(CATEGORY_IMAGES)) {
    targets.push({ file: `categories/${slug}.jpg`, width: 800, photoId });
  }

  for (const product of parseProducts()) {
    if (REUSED.has(product.slug)) {
      const dest1 = path.join(PUBLIC, "products", `${product.slug}-1.jpg`);
      if (fs.existsSync(dest1)) {
        skipped += 2;
        console.log(`skip reused ${product.slug}`);
        continue;
      }
    }
    const primary = PRODUCT_PRIMARY[product.slug];
    const secondary = PRODUCT_SECONDARY[product.slug] || primary;
    if (!primary) {
      console.warn(`missing photo map: ${product.slug}`);
      failed += 2;
      continue;
    }
    targets.push({ file: `products/${product.slug}-1.jpg`, width: 900, photoId: primary });
    targets.push({
      file: `products/${product.slug}-2.jpg`,
      width: 900,
      photoId: secondary === primary ? `${primary}` : secondary,
    });
  }

  console.log(`Downloading ${targets.length} images...\n`);

  for (const target of targets) {
    const dest = path.join(PUBLIC, target.file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });

    let photoId = target.photoId;
    if (usedPhotoIds.has(photoId)) {
      // allow secondary reuse across different products when needed; still try
    }

    try {
      const buf = await download(unsplashUrl(photoId, target.width));
      const hash = crypto.createHash("sha256").update(buf).digest("hex");
      if (usedHashes.has(hash)) {
        console.warn(`duplicate content ${target.file}, keeping anyway for catalog`);
      }
      fs.writeFileSync(dest, buf);
      usedPhotoIds.add(photoId);
      usedHashes.add(hash);
      success++;
      console.log(`✓ ${target.file}`);
    } catch (err) {
      failed++;
      console.error(`✗ ${target.file}: ${err.message}`);
    }
  }

  console.log(`\nDone: ${success} downloaded, ${failed} failed, ${skipped} reused skipped`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
