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

// Imagen para compartir en redes y para Google: el comedor con el logo
await sharp('material/web-actual/comedor-restaurante-sin-gluten-ecija.jpg')
  .resize(1200, 630, { fit: 'cover' })
  .composite([
    { input: { create: { width: 1200, height: 630, channels: 4, background: { r: 12, g: 30, b: 55, alpha: 0.45 } } } },
    { input: await sharp(logo).resize(440).png().toBuffer(), gravity: 'center' },
  ])
  .jpeg({ quality: 82 })
  .toFile('public/og.jpg')

// Fotos del local y de los platos: las de la web anterior del restaurante (material/web-actual)
const PHOTOS = {
  comedor: ['comedor-restaurante-sin-gluten-ecija', 1600, 1000],
  salon: ['salon-restaurante-infanta-ecija', 1400, 1050],
  barra: ['barra-cafeteria-restaurante-infanta-ecija', 640, 800],
  'salon-jardin': ['salon-ventanales-jardin-hotel-infanta-leonor', 640, 800],
  'salon-olivos': ['salon-ventanales-olivos-restaurante-infanta', 640, 800],
  'mesas-altas': ['zona-mesas-altas-restaurante-infanta', 640, 800],
  celosias: ['salon-celosias-restaurante-infanta', 640, 800],
  'mesas-salon': ['mesas-salon-restaurante-infanta-ecija', 640, 800],
  'galeria-comedor': ['comedor-restaurante-sin-gluten-ecija', 640, 800],
  'galeria-celebraciones': ['celebraciones-grupos-restaurante-ecija', 640, 800],
  croquetas: ['croquetas-caseras-sin-gluten', 640, 640],
  'carne-tomate': ['carne-con-tomate-sin-gluten', 640, 640],
  'rulo-salmon': ['rulo-de-salmon-tapa-sin-gluten', 640, 640],
  langostinos: ['pincho-de-langostinos-sin-gluten', 640, 640],
  ensaladilla: ['ensaladilla-sin-gluten', 640, 640],
  bravas: ['patatas-bravas-sin-gluten', 640, 640],
  coulant: ['coulant-de-chocolate-sin-gluten', 640, 640],
  tarta: ['tarta-casera-sin-gluten', 640, 640],
  'arroz-leche': ['arroz-con-leche-casero-sin-gluten', 640, 640],
  // Platos a mayor tamaño para la cabecera
  'hero-croquetas': ['croquetas-caseras-sin-gluten', 900, 900],
  'hero-carne': ['carne-con-tomate-sin-gluten', 900, 900],
  'hero-langostinos': ['pincho-de-langostinos-sin-gluten', 720, 720],
  'hero-rulo': ['rulo-de-salmon-tapa-sin-gluten', 720, 720],
}
for (const [name, [source, width, height]] of Object.entries(PHOTOS)) {
  await sharp(`material/web-actual/${source}.jpg`)
    .rotate()
    .resize(width, height, { fit: 'cover' })
    .modulate({ saturation: 1.08 })
    .webp({ quality: 70 })
    .toFile(`src/assets/fotos/${name}.webp`)
}
