export type Expense = {
  id: string
  name: string
  category: string
  /** In paise, so totals add up exactly. */
  amount: number
  /** The day it was spent, as `YYYY-MM-DD`. */
  date: string
}

export type NewExpense = Omit<Expense, 'id'>

export type Profile = { name: string; email: string }

export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Other']

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const pad = (value: number) => String(value).padStart(2, '0')

/** A date in the person's own time zone, as `YYYY-MM-DD`. */
export function toIsoDate(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** The current day, as `YYYY-MM-DD`. */
export const currentDay = () => toIsoDate(new Date())

/** `2026-12-26` as `26 Dec 2026`. */
export function formatDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return `${day} ${monthNames[month - 1].slice(0, 3)} ${year}`
}

/** `26 Dec 2026` or `26 December 2026` as `2026-12-26`. Undefined when it is not a real date. */
export function parseDate(text: string) {
  const match = /^(\d{1,2})\s+([a-z]{3,})\s+(\d{4})$/i.exec(text.trim())
  if (!match) return undefined
  const day = Number(match[1])
  const month = monthNames.findIndex((name) => name.toLowerCase().startsWith(match[2].toLowerCase()))
  const year = Number(match[3])
  if (month < 0 || year < 1900) return undefined
  const date = new Date(year, month, day)
  // `new Date` turns 31 Feb into 3 Mar, so check that nothing moved.
  return date.getMonth() === month && date.getDate() === day ? toIsoDate(date) : undefined
}

/** `1,250.50` as 125050 paise. Undefined when it is not an amount above zero. */
export function parseAmount(text: string) {
  const plain = text.replace(/[,\s]/g, '')
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(plain)) return undefined
  return Math.round(Number(plain) * 100) || undefined
}

/** 125050 paise as `₹ 1,250.50`. */
export function formatAmount(paise: number) {
  return `₹ ${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** The month of a date, as `YYYY-MM`. */
export const monthOf = (iso: string) => iso.slice(0, 7)

/** `2026-12` as `December 2026`. */
export function formatMonth(month: string) {
  const [year, number] = month.split('-').map(Number)
  return `${monthNames[number - 1]} ${year}`
}
