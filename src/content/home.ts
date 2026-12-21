/**
 * Fotos en src/assets, referenciadas así (no con import, que rompe la compilación):
 * new URL('../assets/foto.webp', import.meta.url).href
 */
export const heroPhotos: [string | null, string | null] = [null, null]

export type Specialty = { id: string; title: string | null; text: string | null; image: string | null }
export const specialties: Specialty[] = Array.from({ length: 7 }, (_, i) => ({
  id: `especialidad-${i + 1}`, title: null, text: null, image: null,
}))

export const story: { titleLine1: string; titleLine2: string; body: string } | null = null

/*
 * Aviso de salud: hay personas celíacas e intolerantes que se fían de esto.
 * Sin gluten: lo dice su propio logo («Gluten Free»). Sin lactosa: sin confirmar.
 */
export const dietary: { glutenFree: boolean | null; lactoseFree: boolean | null } = {
  glutenFree: true, lactoseFree: null,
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
