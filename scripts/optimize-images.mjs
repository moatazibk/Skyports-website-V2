// One-off image optimization pass. Run with: node scripts/optimize-images.mjs
// Converts the real photography used in the site from raw camera-export
// JPEGs (some 15MB+) into properly sized, compressed WebP files.
import sharp from 'sharp'
import { existsSync, unlinkSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ASSETS_DIR = path.join(__dirname, '..', 'public', 'assets')

// Full-bleed hero backgrounds — displayed up to viewport width.
const HERO_PHOTOS = [
  'home-hero',
  'brand-crane',
  'cargo-grab',
  'sunset-crane',
  'east-port-said-terminal',
  'port-team',
  'loader-truck',
]

// Supporting photos shown in ~half-width columns or card backgrounds.
const PANEL_PHOTOS = ['vessel-loading', 'truck-yard', 'crane-detail', 'vision-bg', 'mission-bg', 'ain-sokhna']

// Partner logos — resize and compress, keep as PNG for transparency.
const LOGOS_PNG = ['skyports-logo', 'skyports-logo-white', 'lafarge-logo', 'heidelberg-materials-logo', 'el-arish-cement-logo', 'misr-beni-suef-cement-logo']
const LOGOS_JPG = ['suez-steel-logo', 'sinai-cement-logo']

async function convertPhoto(name, maxWidth) {
  const input = path.join(ASSETS_DIR, `${name}.jpg`)
  if (!existsSync(input)) {
    console.warn(`skip (not found): ${name}.jpg`)
    return
  }
  const output = path.join(ASSETS_DIR, `${name}.webp`)
  const before = (await import('node:fs')).statSync(input).size
  await sharp(input)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(output)
  const after = (await import('node:fs')).statSync(output).size
  console.log(`${name}.jpg -> ${name}.webp  ${(before / 1024 / 1024).toFixed(1)}MB -> ${(after / 1024).toFixed(0)}KB`)
  unlinkSync(input)
}

async function optimizeLogo(name, ext) {
  const input = path.join(ASSETS_DIR, `${name}.${ext}`)
  if (!existsSync(input)) {
    console.warn(`skip (not found): ${name}.${ext}`)
    return
  }
  const fs = await import('node:fs')
  const before = fs.statSync(input).size
  const buffer = await sharp(input).resize({ width: 500, withoutEnlargement: true }).toBuffer()
  const pipeline = ext === 'png' ? sharp(buffer).png({ compressionLevel: 9 }) : sharp(buffer).jpeg({ quality: 82 })
  await pipeline.toFile(input + '.tmp')
  fs.renameSync(input + '.tmp', input)
  const after = fs.statSync(input).size
  console.log(`${name}.${ext} optimized  ${(before / 1024).toFixed(0)}KB -> ${(after / 1024).toFixed(0)}KB`)
}

for (const name of HERO_PHOTOS) await convertPhoto(name, 1920)
for (const name of PANEL_PHOTOS) await convertPhoto(name, 1400)
for (const name of LOGOS_PNG) await optimizeLogo(name, 'png')
for (const name of LOGOS_JPG) await optimizeLogo(name, 'jpg')

console.log('Done.')
