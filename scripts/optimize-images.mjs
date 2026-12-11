import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const src = path.join(root, 'assets', 'source')
const out = path.join(root, 'public', 'media')

const images = [
  { name: 'red-silhouette', file: 'red-silhouette.jpg' },
  { name: 'studio-blue', file: 'studio-blue.jpg' },
  { name: 'teal-orange', file: 'teal-orange.jpg' },
  { name: 'red-room', file: 'red-room.jpg' },
  { name: 'crowd-teal', file: 'crowd-teal.jpg' },
]

await mkdir(out, { recursive: true })

for (const image of images) {
  const input = path.join(src, image.file)
  const meta = await sharp(input).metadata()
  const widths = [480, 800, 1200].filter((w) => w < (meta.width ?? 0) || w === 480)

  for (const width of widths) {
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(path.join(out, `${image.name}-${width}.webp`))
  }

  const fullWidth = Math.min(meta.width ?? 1600, 1600)
  await sharp(input)
    .rotate()
    .resize({ width: fullWidth, withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(path.join(out, `${image.name}-full.webp`))
}

// Open Graph card: red-room portrait + typographic overlay.
const ogWidth = 1200
const ogHeight = 630
const portrait = await sharp(path.join(src, 'red-room.jpg'))
  .resize(ogWidth, ogHeight, { fit: 'cover', position: 'attention' })
  .modulate({ brightness: 0.55, saturation: 0.7 })
  .toBuffer()

const overlay = Buffer.from(`
<svg width="${ogWidth}" height="${ogHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#090909" stop-opacity="0.96"/>
      <stop offset="0.62" stop-color="#090909" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#090909" stop-opacity="0.1"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g fill="#D8575E" font-family="monospace" font-size="15" letter-spacing="5">
    <text x="64" y="78">UNDERGROUND FREQUENCY SURVEY</text>
    <text x="64" y="586">PSI.AIFF / BELOW THE SURFACE</text>
  </g>
  <g fill="#E7E5DE" font-family="Arial Black, Helvetica, sans-serif" font-weight="900">
    <text x="60" y="290" font-size="126" letter-spacing="-6">PSI.AIFF</text>
    <text x="60" y="390" font-size="54" letter-spacing="-1">BEYOND THE</text>
    <text x="60" y="448" font-size="54" letter-spacing="-1">FREQUENCY.</text>
  </g>
  <rect x="64" y="500" width="120" height="3" fill="#D8575E"/>
</svg>`)

await sharp(portrait)
  .composite([{ input: overlay }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(root, 'public', 'og.jpg'))

console.log('images optimized')
