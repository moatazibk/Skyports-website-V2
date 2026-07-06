// One-off favicon generation. Run with: node scripts/make-favicon.mjs
// Composites the logo onto a white square so it reads clearly at favicon
// sizes and holds up against both light and dark browser chrome.
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ASSETS_DIR = path.join(__dirname, '..', 'public', 'assets')
const PUBLIC_DIR = path.join(__dirname, '..', 'public')

const SIZE = 64
const PADDING = 8

const logo = await sharp(path.join(ASSETS_DIR, 'skyports-logo.png'))
  .resize({ width: SIZE - PADDING * 2, height: SIZE - PADDING * 2, fit: 'inside' })
  .toBuffer()
const { width, height } = await sharp(logo).metadata()

await sharp({
  create: { width: SIZE, height: SIZE, channels: 4, background: '#ffffff' },
})
  .composite([{ input: logo, left: Math.round((SIZE - width) / 2), top: Math.round((SIZE - height) / 2) }])
  .png()
  .toFile(path.join(PUBLIC_DIR, 'favicon.png'))

console.log('favicon.png generated')
