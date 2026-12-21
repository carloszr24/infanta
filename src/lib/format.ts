const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
export const euros = (amount: number) => money.format(amount)
/** 07:00 → 7:00 */
export const clock = (time: string) => time.replace(/^0(?=[1-9])/, '')
