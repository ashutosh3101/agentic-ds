const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const pad = (value: number) => String(value).padStart(2, '0')

/** Today in the user's own time zone, as `2026-12-26`. */
export function today() {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** The month of a `2026-12-26` date, as `2026-12`. */
export const monthOf = (date: string) => date.slice(0, 7)

export function shiftMonth(month: string, by: number) {
  const [year, number] = month.split('-').map(Number)
  const index = year * 12 + number - 1 + by
  return `${Math.floor(index / 12)}-${pad((index % 12) + 1)}`
}

/** `2026-12` as `December 2026`. */
export function formatMonth(month: string) {
  const [year, number] = month.split('-').map(Number)
  return `${months[number - 1]} ${year}`
}

/** `2026-12-26` as `26 Dec`. */
export function formatDay(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${day} ${months[month - 1].slice(0, 3)}`
}

/** `2026-12-26` as `26 Dec 2026`, which `parseDate` reads back. */
export const formatDate = (date: string) => `${formatDay(date)} ${date.slice(0, 4)}`

/** Reads `26 Dec 2026` or `26 December 2026`. Undefined if it isn't a real date. */
export function parseDate(text: string) {
  const match = /^(\d{1,2})\s+([a-z]{3,})\s+(\d{4})$/i.exec(text.trim())
  if (!match) return undefined
  const day = Number(match[1])
  const year = Number(match[3])
  const month = months.findIndex((name) => name.toLowerCase().startsWith(match[2].toLowerCase()))
  if (month < 0 || year < 1900) return undefined
  const lastDay = new Date(year, month + 1, 0).getDate()
  if (day < 1 || day > lastDay) return undefined
  return `${year}-${pad(month + 1)}-${pad(day)}`
}

/** Reads `1250`, `1,250.5` or `1,00,000.00` as whole paise or cents. Undefined if it isn't an amount above zero. */
export function parseAmount(text: string) {
  const value = text.trim()
  if (!/^(\d{1,10}|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(value)) return undefined
  const amount = Math.round(Number(value.replaceAll(',', '')) * 100)
  return amount > 0 && amount < 1e12 ? amount : undefined
}

export const currencies = {
  INR: { symbol: '₹', locale: 'en-IN' },
  USD: { symbol: '$', locale: 'en-US' },
  EUR: { symbol: '€', locale: 'en-US' },
  GBP: { symbol: '£', locale: 'en-GB' },
}

export type Currency = keyof typeof currencies

/** Whole paise or cents as `₹ 1,250.00`. */
export function formatAmount(amount: number, currency: Currency) {
  const { symbol, locale } = currencies[currency]
  const digits = (amount / 100).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${symbol} ${digits}`
}
