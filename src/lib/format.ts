const money = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
export const euros = (amount: number) => money.format(amount)
