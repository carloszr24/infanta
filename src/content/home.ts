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
  titleLine1: 'Restaurante sin gluten',
  titleLine2: 'en Écija',
  body: 'En Restaurante Infanta toda la cocina es sin gluten. Tapas, medias y raciones, carnes ibéricas, pescado y postres caseros, en el Hotel Infanta Leonor de Écija. También tenemos opciones sin lactosa: consúltanos sin compromiso.',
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
  { src: photo('galeria-comedor'), alt: 'Comedor con las mesas montadas' },
  { src: photo('galeria-celebraciones'), alt: 'Mesas largas preparadas en el salón' },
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

export type Rating = { score: number; url: string | null } | null | false
export type Review = { id: string; author: string; text: string; source: 'Google' | 'TripAdvisor' | 'TheFork' }

/**
 * Solo puntuaciones y reseñas reales. `checkedOn`: cuándo se miraron (no se muestra).
 * Los apellidos van abreviados; en las largas hay extractos y las erratas están corregidas.
 */
export const reviews: {
  ratings: { google: Rating; tripadvisor: Rating; thefork: Rating }
  checkedOn: string | null | false
  items: Review[]
  allReviewsUrl: string | null
} = {
  ratings: { google: { score: 5, url: null }, tripadvisor: false, thefork: false },
  checkedOn: '2026-12-21',
  items: [
    { id: 'elena', author: 'Elena C.', source: 'Google', text: '¡100% recomendables y muy buen trato! Es un lujo poder ir a este restaurante y que todo sea 100% sin gluten y que la comida esté tan buena. Y a pesar de que sea sin gluten, los precios son normales y los platos bien servidos.' },
    { id: 'daniel', author: 'Daniel C.', source: 'Google', text: 'Todo lo que pedimos estaba muy bueno, y no lo digo solo como celíaco: el resto de la mesa que no lo era también les gustó todo. Eso dice mucho de la cocina.' },
    { id: 'carmen', author: 'Carmen M. V.', source: 'Google', text: 'Las tapas muy ricas y bien de precio (de 4 a 6 €), no se nota que la comida no lleva gluten. La media de croquetas muy ricas y la tapa de rulo de salmón espectacular.' },
    { id: 'jose', author: 'José G.', source: 'Google', text: 'Gran sitio en Écija. Comida muy buena, todo 100% sin gluten y se nota el cariño en cada plato. El trato es de diez, como en casa. El comedor es precioso y se come tranquilo.' },
    { id: 'mari-carmen', author: 'Mari Carmen U.', source: 'Google', text: 'Nueva apertura. La camarera fue excelente y la comida muy buena. Recomiendo la carrillada al Pedro Ximénez.' },
    { id: 'jjtejero', author: 'jjtejero', source: 'Google', text: 'Mi pareja y yo estamos súper satisfechos con este restaurante: la comida estaba excepcional, el ambiente es muy bonito y el servicio es increíble, ¡muy amables!' },
    { id: 'andrea', author: 'Andrea B.', source: 'Google', text: 'Lo hemos visitado hoy por primera vez y volveremos sin duda, todo muy rico y su cocina está totalmente libre de gluten… sobre todo destacar la amabilidad del personal. ¡Un 10!' },
    { id: 'raquel', author: 'Raquel S.', source: 'Google', text: 'Por fin un establecimiento sin gluten en Écija, comida muy buena y buen trato por parte de Alfonso.' },
  ],
  allReviewsUrl: null, // enlace al perfil de Google: al ponerlo aparece «Ver todas»
}
