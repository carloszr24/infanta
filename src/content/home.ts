/**
 * Fotos en src/assets/fotos (las genera scripts/imagenes.mjs). Se referencian así,
 * no con import, que rompe la compilación.
 */
const photo = (name: string) => new URL(`../assets/fotos/${name}.webp`, import.meta.url).href

/** Salón y platos, alternados. */
export const heroPhotos: string[] = [
  'comedor', 'hero-croquetas', 'hero-carne', 'salon', 'hero-langostinos', 'hero-rulo',
].map((name) => photo(name))

/** Cada especialidad es un plato de la carta (menu.ts): de ahí salen nombre y precio. */
export const specialties: { dishId: string; image: string }[] = [
  { dishId: 'tapa-croquetas', image: photo('croquetas') },
  { dishId: 'tapa-carne-tomate', image: photo('carne-tomate') },
  { dishId: 'tapa-salmon', image: photo('rulo-salmon') },
  { dishId: 'tapa-langostino', image: photo('langostinos') },
  { dishId: 'tapa-ensaladilla', image: photo('ensaladilla') },
  { dishId: 'tapa-bravas', image: photo('bravas') },
  { dishId: 'coulant', image: photo('coulant') },
  { dishId: 'tarta', image: photo('tarta') },
  { dishId: 'arroz-leche', image: photo('arroz-leche') },
]

export const story: { titleLine1: string; titleLine2: string; body: string; images: { src: string; alt: string }[] } | null = {
  titleLine1: 'Cocina sin gluten',
  titleLine2: 'para toda la mesa',
  body: 'En Infanta toda la cocina es sin gluten: celíacos y no celíacos comparten mesa, platos y postres. Tapas, medias y raciones, carnes ibéricas, pescado y postres caseros, en el Hotel Infanta Leonor de Écija. También tenemos opciones sin lactosa: avísanos al reservar.',
  images: [
    { src: photo('barra'), alt: 'Barra del Restaurante Infanta' },
    { src: photo('salon-jardin'), alt: 'Mesas junto a los ventanales que dan al jardín' },
  ],
}

export const gallery: { src: string; alt: string }[] = [
  { src: photo('salon-olivos'), alt: 'Salón con vistas a los olivos' },
  { src: photo('mesas-altas'), alt: 'Zona de mesas altas' },
  { src: photo('celosias'), alt: 'Comedor con celosías blancas' },
  { src: photo('mesas-salon'), alt: 'Mesas del salón principal' },
]

/*
 * Aviso de salud: hay personas celíacas e intolerantes que se fían de esto.
 * Sin gluten: lo dice su propio logo («Gluten Free»). Sin lactosa: hay opciones, no toda la carta.
 */
export const dietary: { glutenFree: boolean | null; lactoseFree: boolean | null } = {
  glutenFree: true, lactoseFree: true,
}

export const events: {
  groupMenuPrice: number | null | false
  companyMeals: boolean | null
  celebrations: boolean | null
  image: string | null | false
} = { groupMenuPrice: false, companyMeals: false, celebrations: false, image: false } // en espera

export type Rating = { score: number; url: string } | null | false
export type Review = { id: string; author: string; text: string; source: 'Google' | 'TripAdvisor' | 'TheFork' }

/** Solo puntuaciones y reseñas reales, con la fecha en que se miraron (AAAA-MM-DD). */
export const reviews: {
  ratings: { google: Rating; tripadvisor: Rating; thefork: Rating }
  checkedOn: string | null | false
  items: Review[]
  allReviewsUrl: string | null
} = {
  ratings: { google: false, tripadvisor: false, thefork: false }, // en espera
  checkedOn: false,
  items: [],
  allReviewsUrl: null,
}
