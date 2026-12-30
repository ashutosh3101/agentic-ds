export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Other']

const currencies = {
  'INR (₹)': { symbol: '₹', locale: 'en-IN' },
  'USD ($)': { symbol: '$', locale: 'en-US' },
  'EUR (€)': { symbol: '€', locale: 'en-IE' },
  'GBP (£)': { symbol: '£', locale: 'en-GB' },
}

export type Currency = keyof typeof currencies

export const currencyOptions = Object.keys(currencies) as Currency[]

export function currencySymbol(currency: Currency) {
  return currencies[currency].symbol
}

/** Amounts are kept in minor units (paise, cents) so totals never pick up rounding errors. */
export function formatAmount(minor: number, currency: Currency) {
  const { symbol, locale } = currencies[currency]
  const number = (minor / 100).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${symbol} ${number}`
}

/** Reads "1250", "1,250.50" or "1,00,000". Returns undefined for anything else, and for zero. */
export function parseAmount(text: string) {
  const trimmed = text.trim()
  if (!/^(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(trimmed)) return undefined
  const minor = Math.round(Number(trimmed.replaceAll(',', '')) * 100)
  return minor > 0 && minor <= 99_999_999_999 ? minor : undefined
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Today in the user's own time zone, as YYYY-MM-DD. */
export function today() {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** YYYY-MM-DD to DD/MM/YYYY, the way dates are typed in the form. */
export function toDateField(date: string) {
  return date.split('-').reverse().join('/')
}

/** DD/MM/YYYY to YYYY-MM-DD. Returns undefined if the day does not exist. */
export function parseDateField(text: string) {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text.trim())
  if (!match) return undefined
  const [day, month, year] = match.slice(1).map(Number)
  const date = new Date(year, month - 1, day)
  const exists = year >= 1900 && date.getMonth() === month - 1 && date.getDate() === day
  return exists ? `${year}-${pad(month)}-${pad(day)}` : undefined
}

/** Months are YYYY-MM, so they compare and sort as plain text. */
export function shiftMonth(month: string, by: number) {
  const [year, index] = month.split('-').map(Number)
  const date = new Date(year, index - 1 + by, 1)
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`
}

export function formatMonth(month: string) {
  return new Date(`${month}-01T00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
}

export function formatDay(date: string) {
  return new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
