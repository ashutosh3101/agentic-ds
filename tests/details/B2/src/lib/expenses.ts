export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Other']

export type Expense = {
  id: string
  name: string
  category: string
  /** In paise, so totals add up exactly. */
  amount: number
  /** As `YYYY-MM-DD`. */
  date: string
}

export type Profile = { name: string; email: string }

/** The address of an expense's details page. */
export const expenseHref = (id: string) => `#/expenses/${encodeURIComponent(id)}`

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const twoDigits = (value: number) => String(value).padStart(2, '0')

/** Today in the local time zone, as `YYYY-MM-DD`. */
export function getToday() {
  const now = new Date()
  return `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`
}

/** `2026-12-26` becomes `2026-12`. */
export const monthOf = (date: string) => date.slice(0, 7)

/** `2026-12` becomes `December 2026`. */
export function formatMonth(month: string) {
  const [year, number] = month.split('-')
  return `${months[Number(number) - 1]} ${year}`
}

/** `2026-12-26` becomes `26 Dec 2026`. */
export function formatDate(date: string) {
  const [year, month, day] = date.split('-')
  return `${Number(day)} ${months[Number(month) - 1].slice(0, 3)} ${year}`
}

/** Reads `26 Dec 2026`, `26 December 2026`, `26/12/2026` or `2026-12-26`. Gives `undefined` for anything else. */
export function parseDate(text: string) {
  const value = text.trim()
  let year: number, month: number, day: number

  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value)
  const numeric = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(value)
  const named = /^(\d{1,2})\s+([a-z]{3,9}),?\s+(\d{4})$/i.exec(value)

  if (iso) {
    [year, month, day] = iso.slice(1).map(Number)
  } else if (numeric) {
    [day, month, year] = numeric.slice(1).map(Number)
  } else if (named) {
    day = Number(named[1])
    month = months.findIndex((name) => name.toLowerCase().startsWith(named[2].toLowerCase())) + 1
    year = Number(named[3])
  } else {
    return undefined
  }

  // Catches days that don't exist, such as 31 Feb.
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return undefined
  return `${year}-${twoDigits(month)}-${twoDigits(day)}`
}

/** `90000` paise becomes `₹ 900.00`. */
export function formatAmount(paise: number) {
  return `₹ ${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** Reads `900`, `900.50` or `1,250.00` into paise. Gives `undefined` for anything else, and for zero. */
export function parseAmount(text: string) {
  const value = text.trim()
  if (!/^(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(value)) return undefined
  return Math.round(Number(value.replaceAll(',', '')) * 100) || undefined
}
