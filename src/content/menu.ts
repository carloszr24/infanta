/** Los 14 alérgenos de declaración obligatoria (Reglamento UE 1169/2011, anexo II). */
export const ALLERGENS = [
  'gluten', 'crustaceos', 'huevos', 'pescado', 'cacahuetes', 'soja', 'lacteos',
  'frutosSecos', 'apio', 'mostaza', 'sesamo', 'sulfitos', 'altramuces', 'moluscos',
] as const
export type Allergen = (typeof ALLERGENS)[number]

export const SIZES = ['tapa', 'media', 'racion'] as const
export type Size = (typeof SIZES)[number]

export type Dish = {
  id: string
  name: string
  description?: string
  /** Precio en euros de cada tamaño que se ofrece. */
  prices: Partial<Record<Size, number>>
  vegetarian: boolean | null
  /** [] = sin alérgenos (confirmado). null = sin confirmar. */
  allergens: Allergen[] | null
}

/* La carta no indica alérgenos por plato: quedan en null hasta que los dé el restaurante. */
const dish = (id: string, name: string, prices: Dish['prices'], description?: string): Dish => ({
  id, name, description, prices, vegetarian: null, allergens: null,
})

/* Copiada de la carta impresa (WhatsApp del 17-12-2026). Los precios se cambian solo aquí. */
export const menu = {
  entrantes: {
    sizes: ['media', 'racion'],
    dishes: [
      dish('ensalada-mixta', 'Ensalada mixta', { media: 6, racion: 8 }),
      dish('jamon', 'Jamón ibérico', { media: 8, racion: 14 }),
      dish('salpicon-marisco', 'Salpicón de marisco', { media: 6, racion: 9 }),
      dish('salchichon', 'Salchichón ibérico', { media: 7, racion: 14 }),
      dish('chorizo', 'Chorizo ibérico', { media: 7, racion: 14 }),
      dish('queso', 'Queso viejo de oveja', { media: 8, racion: 14 }),
      dish('surtido', 'Surtido ibérico', { racion: 20 }),
      dish('ensaladilla', 'Ensaladilla', { media: 6, racion: 8 }),
      dish('gambas', 'Gambas cocidas', { racion: 12 }),
      dish('revuelto', 'Revuelto de jamón y gambas', { racion: 10 }),
    ],
  },
  carnes: {
    sizes: ['media', 'racion'],
    dishes: [
      dish('secreto', 'Secreto ibérico', { racion: 15 }),
      dish('presa', 'Presa ibérica', { racion: 19 }),
      dish('lagartito', 'Lagartito ibérico', { racion: 15 }),
      dish('codillo', 'Codillo de cerdo confitado', { racion: 15 }),
      dish('solomillo-plancha', 'Solomillo a la plancha', { racion: 14 }, 'También lo servimos al Jerez o a la pimienta'),
      dish('solomillo-px', 'Solomillo', { racion: 16 }, 'al Pedro Ximénez'),
      dish('brocheta', 'Brocheta de pollo', { racion: 10 }, 'con pimiento y cebolla'),
      dish('filete', 'Filete de lomo o pollo', { media: 8, racion: 12 }, 'a la plancha'),
      dish('costillas', 'Costillas Texas', { media: 8, racion: 15 }),
    ],
  },
  pescado: {
    sizes: ['media', 'racion'],
    dishes: [
      dish('cazon', 'Cazón en adobo', { media: 7, racion: 12 }),
      dish('pez-espada', 'Pez espada a la plancha', { racion: 15 }),
      dish('calamar-frito', 'Calamar frito', { media: 7, racion: 12 }),
      dish('chipiron', 'Chipirón a la plancha', { racion: 15 }),
      dish('choco-frito', 'Choco frito', { media: 7, racion: 14 }),
      dish('fritura', 'Fritura variada', { racion: 17 }),
    ],
  },
  tapas: {
    sizes: ['tapa', 'media', 'racion'],
    dishes: [
      dish('tapa-guiso', 'Guiso del día', { tapa: 4, racion: 8 }),
      dish('tapa-callos', 'Callos', { tapa: 4, media: 7, racion: 12 }),
      dish('tapa-carne-tomate', 'Carne con tomate', { tapa: 4, media: 7, racion: 12 }),
      dish('tapa-croquetas', 'Croquetas', { tapa: 4, media: 7, racion: 12 }),
      dish('tapa-carrillada', 'Carrillada ibérica', { media: 8, racion: 15 }),
      dish('tapa-salmon', 'Rulo de salmón', { tapa: 6 }),
      dish('tapa-bravas', 'Bravas', { tapa: 4, media: 6, racion: 9 }),
      // La ración de ensaladilla solo se ofrece en Entrantes (8 €)
      dish('tapa-ensaladilla', 'Ensaladilla', { tapa: 3.8, media: 6 }),
      dish('tapa-salpicon', 'Salpicón', { tapa: 3.8, media: 6, racion: 9 }),
      dish('tapa-jamon', 'Jamón ibérico', { tapa: 4 }),
      dish('tapa-salchichon', 'Salchichón ibérico', { tapa: 4 }),
      dish('tapa-chorizo', 'Chorizo ibérico', { tapa: 4 }),
      dish('tapa-queso', 'Queso viejo de oveja', { tapa: 5 }),
      dish('tapa-langostino', 'Pincho de langostino', { tapa: 5 }),
      dish('tapa-calamar', 'Calamar', { tapa: 5 }),
      dish('tapa-choco', 'Choco', { tapa: 5 }),
    ],
  },
  postres: {
    sizes: ['racion'],
    dishes: [
      dish('flan', 'Flan', { racion: 5 }),
      dish('natillas', 'Natillas', { racion: 5 }),
      dish('arroz-leche', 'Arroz con leche', { racion: 5 }),
      dish('tartin', 'Tartín de turrón a la naranja', { racion: 6 }),
      dish('coulant', 'Coulant de chocolate y nata', { racion: 5 }),
      dish('tarta', 'Porción de tarta', { racion: 4.8 }),
      dish('fruta', 'Fruta de temporada', { racion: 3.8 }),
    ],
  },
} satisfies Record<string, { sizes: Size[]; dishes: Dish[] }>

export type Category = keyof typeof menu
export const CATEGORIES = Object.keys(menu) as Category[]
