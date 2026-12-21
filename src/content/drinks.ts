export const DRINK_BLOCKS = ['vinos', 'cavas', 'sangria', 'refrescos', 'cafes'] as const
export type DrinkBlock = (typeof DRINK_BLOCKS)[number]

export type Drink = { id: string; name: string; price: number | null }

/* En espera: false la oculta. Al tener la carta de bebidas, rellenar aquí. */
export const drinks: Record<DrinkBlock, Drink[]> | false = false
