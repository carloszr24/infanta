export const DRINK_BLOCKS = ['vinos', 'cavas', 'sangria', 'refrescos', 'cafes'] as const
export type DrinkBlock = (typeof DRINK_BLOCKS)[number]

export type Drink = { id: string; name: string; price: number | null }

/* Falta la carta de bebidas. null = no la tenemos todavía. */
export const drinks: Record<DrinkBlock, Drink[]> | null = null
