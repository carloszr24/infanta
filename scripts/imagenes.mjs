// Genera las imágenes de la web a partir de los originales de material/ (que no se suben a git).
import sharp from 'sharp'

const card = 'material/WhatsApp Image 2026-12-17 at 17.19.06.jpeg'
const CREAM = '#fdf9ed'

// Logo: el aro dorado de la tarjeta de dirección, con fondo transparente fuera del círculo
const ring = { left: 256, top: 3, size: 706 }
const circle = Buffer.from(`<svg width="${ring.size}" height="${ring.size}"><circle cx="50%" cy="50%" r="${ring.size / 2 - 1}"/></svg>`)
const logo = await sharp(card)
  .extract({ left: ring.left, top: ring.top, width: ring.size, height: ring.size })
  .ensureAlpha()
  .composite([{ input: circle, blend: 'dest-in' }])
  .png()
  .toBuffer()
await sharp(logo).resize(560).webp({ quality: 86 }).toFile('src/assets/logo.webp')

// Favicon: el gorro de cocinero, que se sigue reconociendo en pequeño
await sharp(card)
  .extract({ left: 485, top: 35, width: 250, height: 200 })
  .resize(56, 56, { fit: 'contain', background: CREAM })
  .extend({ top: 4, bottom: 4, left: 4, right: 4, background: CREAM })
  .png()
  .toFile('public/favicon.png')

// Imagen para compartir en redes y para Google
await sharp({ create: { width: 1200, height: 630, channels: 3, background: CREAM } })
  .composite([{ input: await sharp(logo).resize(540).png().toBuffer(), gravity: 'center' }])
  .jpeg({ quality: 84 })
  .toFile('public/og.jpg')
