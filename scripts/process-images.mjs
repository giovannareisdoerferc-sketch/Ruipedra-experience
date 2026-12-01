/**
 * Image pipeline for the prototype.
 *
 * Reads original files from /assets-source (downloaded from the public
 * ruipedra.pt website, see ASSETS.md) and writes optimised WebP / JPEG
 * derivatives into /public. Re-run after replacing any source image:
 *
 *   node scripts/process-images.mjs
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const SRC = path.join(ROOT, "assets-source");
const OUT = path.join(ROOT, "public");

/** [source (relative to assets-source), output (relative to public), max width] */
const jobs = [
  // Hero & section imagery (company portfolio / facility photographs)
  ["portfolio/IMG_3912.jpg", "images/hero/hero-facade.webp", 2400],
  ["site/HOME.png", "images/production/ruipedra-facility.webp", 2400],
  ["portfolio/Desert-Home-Back-Limestone-Pool.jpg", "images/architecture/architecture-01.webp", 2000],
  ["portfolio/escacilhado 001.jpg", "images/production/worked-surface-01.webp", 2000],
  ["portfolio/escacilhado 005.jpg", "images/production/worked-surface-02.webp", 2000],

  // Portfolio (project identity not verified — see ASSETS.md)
  ["portfolio/Desert-Home-Back-Limestone-Pool.jpg", "images/projects/portfolio-01.webp", 2000],
  ["portfolio/IMG_3912.jpg", "images/projects/portfolio-02.webp", 2000],
  ["portfolio/Kempinsky 1.jpg", "images/projects/portfolio-03.webp", 2000],
  ["portfolio/IMG_8835.jpg", "images/projects/portfolio-04.webp", 2000],
  ["portfolio/35A0143-Edit.jpg", "images/projects/portfolio-05.webp", 1400],
  ["portfolio/IMG_9004.jpg", "images/projects/portfolio-06.webp", 1400],
  ["portfolio/20201203_125840.jpg", "images/projects/portfolio-07.webp", 1600],
  ["portfolio/ESPANHA_BOADILLA_19.jpg", "images/projects/portfolio-08.webp", 1600],
  ["portfolio/IMG_8767.jpg", "images/projects/portfolio-09.webp", 1400],
  ["portfolio/Riyadh_Palace.jpg", "images/projects/portfolio-10.webp", 2000],
  ["portfolio/SAM_0352.jpg", "images/projects/portfolio-11.webp", 2000],
  ["portfolio/escacilhado 004.jpg", "images/projects/portfolio-12.webp", 2000],
  ["portfolio/hol 1 IMG_8759.jpg", "images/projects/portfolio-13.webp", 2000],
  ["portfolio/obra_vichy (3).jpg", "images/projects/portfolio-14.webp", 1600],
  ["portfolio/Kempinsky 5.jpg", "images/projects/portfolio-15.webp", 2000],
  ["portfolio/IMG_9040.jpg", "images/projects/portfolio-16.webp", 1400],

  // Materials (company photographs, captions as published)
  ["materials/1-MocaCremeGraoFino-Relvinha.jpg", "images/materials/moca-creme-grao-fino-relvinha-1.webp", 1800],
  ["materials/2-MocaCremeGraoMedio.jpg", "images/materials/moca-creme-grao-medio-1.webp", 1800],
  ["materials/3-MocaCremeGraoGrosso.jpg", "images/materials/moca-creme-grao-grosso-1.webp", 1800],
  ["materials/MocaCreme.jpg", "images/materials/moca-creme-1.webp", 1500],
  ["materials/4-MoleanosCreme.jpg", "images/materials/moleanos-creme-1.webp", 1800],
  ["materials/5-MoleanosCreme.jpg", "images/materials/moleanos-creme-2.webp", 1800],
  ["materials/MoleanosCreme.jpg", "images/materials/moleanos-creme-3.webp", 1300],
  ["materials/6-MoleanosAzul.jpg", "images/materials/moleanos-azul-1.webp", 1800],
  ["materials/AtlanticAzul.jpg", "images/materials/atlantico-azul-1.webp", 1687],
  ["materials/AtlanticCinza.jpg", "images/materials/atlantico-cinza-1.webp", 1119],
  ["materials/Semi-Rijo.jpg", "images/materials/semi-rijo-1.webp", 1478],
  ["materials/Rosal.jpg", "images/materials/rosal-1.webp", 1300],
  ["materials/Rosal2.jpg", "images/materials/rosal-2.webp", 1200],
];

/** Square textures used by the 3D showcase (power-of-two JPEG). */
const textures = [
  ["materials/1-MocaCremeGraoFino-Relvinha.jpg", "moca-creme-grao-fino-relvinha"],
  ["materials/2-MocaCremeGraoMedio.jpg", "moca-creme-grao-medio"],
  ["materials/3-MocaCremeGraoGrosso.jpg", "moca-creme-grao-grosso"],
  ["materials/MocaCreme.jpg", "moca-creme"],
  ["materials/4-MoleanosCreme.jpg", "moleanos-creme"],
  ["materials/6-MoleanosAzul.jpg", "moleanos-azul"],
  ["materials/AtlanticAzul.jpg", "atlantico-azul"],
  ["materials/AtlanticCinza.jpg", "atlantico-cinza"],
  ["materials/Semi-Rijo.jpg", "semi-rijo"],
  ["materials/Rosal.jpg", "rosal"],
];

async function run() {
  for (const [src, out, width] of jobs) {
    const target = path.join(OUT, out);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    await sharp(path.join(SRC, src))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(target);
    console.log("✓", out);
  }
  for (const [src, slug] of textures) {
    const img = sharp(path.join(SRC, src)).rotate();
    const meta = await img.metadata();
    const side = Math.min(meta.width ?? 1024, meta.height ?? 1024);
    const dir = path.join(OUT, "textures");
    fs.mkdirSync(dir, { recursive: true });
    // centre crop = macro "texture close-up"
    const crop = sharp(path.join(SRC, src))
      .rotate()
      .extract({
        left: Math.floor(((meta.width ?? side) - side) / 2),
        top: Math.floor(((meta.height ?? side) - side) / 2),
        width: side,
        height: side,
      });
    await crop.clone().resize(1024, 1024).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(dir, `${slug}.jpg`));
    // close-up detail for the material page (1/3 centre crop, enlarged feel)
    const third = Math.floor(side / 2.2);
    await sharp(path.join(SRC, src))
      .rotate()
      .extract({
        left: Math.floor(((meta.width ?? side) - third) / 2),
        top: Math.floor(((meta.height ?? side) - third) / 2),
        width: third,
        height: third,
      })
      .resize(1200, 1200, { withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(OUT, "images/materials", `${slug}-closeup.webp`));
    console.log("✓ texture", slug);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
