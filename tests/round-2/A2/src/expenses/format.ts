/** Dates are "2026-12-26" and months are "2026-12", so both sort as plain text. */

const currencies = {
  INR: { label: 'Indian rupee (₹)', symbol: '₹', locale: 'en-IN' },
  USD: { label: 'US dollar ($)', symbol: '$', locale: 'en-US' },
  EUR: { label: 'Euro (€)', symbol: '€', locale: 'en-IE' },
  GBP: { label: 'British pound (£)', symbol: '£', locale: 'en-GB' },
}

export type Currency = keyof typeof currencies

const currencyCodes = Object.keys(currencies) as Currency[]

export const currencyLabels = currencyCodes.map((code) => currencies[code].label)

export const currencyLabel = (currency: Currency) => currencies[currency].label

export const currencySymbol = (currency: Currency) => currencies[currency].symbol

export const currencyFromLabel = (label: string) =>
  currencyCodes.find((code) => currencies[code].label === label) ?? 'INR'

/** Amounts are whole hundredths (paise, cents), so totals add up exactly. */
export function formatAmount(hundredths: number, currency: Currency) {
  const { symbol, locale } = currencies[currency]
  const number = (hundredths / 100).toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `${symbol} ${number}`
}

/** Reads "1250", "1,250.50" or "1,25,000". Rejects "12,50", which could mean two amounts. */
export function parseAmount(text: string) {
  const trimmed = text.trim()
  if (!/^(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(trimmed)) return undefined
  const hundredths = Math.round(Number(trimmed.replaceAll(',', '')) * 100)
  return hundredths > 0 && hundredths < 1e12 ? hundredths : undefined
}

const pad = (number: number) => String(number).padStart(2, '0')

function toDate(date: string) {
  const [year, month, day = 1] = date.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function fromDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export const today = () => fromDate(new Date())

export const monthOf = (date: string) => date.slice(0, 7)

export function addMonths(month: string, count: number) {
  const date = toDate(month)
  date.setMonth(date.getMonth() + count)
  return monthOf(fromDate(date))
}

export const formatMonth = (month: string) =>
  toDate(month).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

export const formatDay = (date: string) =>
  toDate(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })

export const formatDate = (date: string) =>
  toDate(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

const monthNames = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
]

/** Reads "26 Dec 2026", "26 December 2026" or "2026-12-26". */
export function parseDate(text: string) {
  const trimmed = text.trim().toLowerCase()
  const named = /^(\d{1,2}) +([a-z]{3,}) +(\d{4})$/.exec(trimmed)
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed)

  let date: string
  if (named) {
    const name = named[2] === 'sept' ? 'sep' : named[2]
    const month = monthNames.findIndex((monthName) => monthName.startsWith(name))
    date = `${named[3]}-${pad(month + 1)}-${pad(Number(named[1]))}`
  } else if (iso) {
    date = `${iso[1]}-${pad(Number(iso[2]))}-${pad(Number(iso[3]))}`
  } else {
    return undefined
  }
  // Dates that don't exist, like 31 Feb, roll over to another day.
  return fromDate(toDate(date)) === date && date >= '2000-01-01' ? date : undefined
}
