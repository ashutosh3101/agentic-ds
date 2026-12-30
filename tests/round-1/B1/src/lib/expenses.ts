export type Expense = {
  id: string
  /** What it was for. Can be empty, then the category names the expense. */
  note: string
  category: string
  /** In paise, so totals add up exactly. */
  amount: number
  /** `YYYY-MM-DD` */
  date: string
}

export type Profile = { name: string; email: string }

export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Other']

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const rupees = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' })

/** 90000 → "₹ 900.00" */
export function formatAmount(paise: number) {
  return `₹ ${rupees.format(paise / 100)}`
}

/** "1,250.50" → 125050. Undefined when it is not an amount above zero. */
export function parseAmount(text: string) {
  const plain = text.replace(/[,\s]/g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(plain)) return undefined
  const paise = Math.round(Number(plain) * 100)
  return paise > 0 && Number.isSafeInteger(paise) ? paise : undefined
}

export function toIsoDate(date: Date) {
  const pad = (n: number, length: number) => String(n).padStart(length, '0')
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`
}

/** "2026-12-26" → "26 Dec" */
export function formatDay(iso: string) {
  const [, month, day] = iso.split('-').map(Number)
  const name = months[month - 1]
  return `${day} ${name[0].toUpperCase()}${name.slice(1)}`
}

/** "2026-12-26" → "26 Dec 2026" */
export function formatDate(iso: string) {
  return `${formatDay(iso)} ${iso.slice(0, 4)}`
}

/** "2026-12" → "December 2026" */
export function formatMonth(month: string) {
  const [year, number] = month.split('-').map(Number)
  return monthName.format(new Date(year, number - 1, 1))
}

/** Reads "26 Dec 2026", "26 December 2026" and "26/12/2026". Undefined when it is not a real date. */
export function parseDate(text: string) {
  const match = /^(\d{1,2})[\s/-]+([a-z]+|\d{1,2})[\s/-]+(\d{4})$/i.exec(text.trim())
  if (!match) return undefined
  const [, day, monthText, year] = match
  const word = monthText.toLowerCase()
  const month = /^\d/.test(word)
    ? Number(word) - 1
    : word.length >= 3
      ? months.findIndex((name) => word.startsWith(name))
      : -1
  const date = new Date(Number(year), month, Number(day))
  const isReal =
    date.getFullYear() === Number(year) && date.getMonth() === month && date.getDate() === Number(day)
  return isReal ? toIsoDate(date) : undefined
}
