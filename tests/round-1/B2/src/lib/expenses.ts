export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Other']

export type Expense = {
  id: string
  note: string
  category: string
  /** In paise, so totals add up exactly. */
  amount: number
  /** Such as "2026-12-26". */
  date: string
}

export type Profile = { name: string; email: string }

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

const pad = (value: number) => String(value).padStart(2, '0')

export function getToday() {
  const now = new Date()
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

/** 90000 → "₹ 900.00" */
export function formatAmount(paise: number) {
  const rupees = (paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  return `₹ ${rupees}`
}

/** "1,250.50" → 125050. Undefined when it isn't an amount above zero. */
export function parseAmount(text: string) {
  const plain = text.replace(/[,\s]/g, '')
  if (!/^(\d{1,9}(\.\d{0,2})?|\.\d{1,2})$/.test(plain)) return undefined
  return Math.round(Number(plain) * 100) || undefined
}

/** "2026-12-26" → "26 Dec 2026" */
export function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return `${day} ${months[month - 1].slice(0, 3)} ${year}`
}

/** "26 Dec 2026" or "26/12/2026" → "2026-12-26". Undefined when there is no such day. */
export function parseDate(text: string) {
  const match = /^(\d{1,2})[\s/.-]+([a-z]{3,9}|\d{1,2})[\s/.,-]+(\d{4})$/i.exec(text.trim())
  if (!match) return undefined
  const day = Number(match[1])
  const year = Number(match[3])
  const month = /^\d/.test(match[2])
    ? Number(match[2])
    : months.findIndex((name) => name.toLowerCase().startsWith(match[2].toLowerCase())) + 1
  if (month < 1 || month > 12 || year < 1900) return undefined
  if (day < 1 || day > new Date(year, month, 0).getDate()) return undefined
  return `${year}-${pad(month)}-${pad(day)}`
}

/** "2026-12-26" → "2026-12" */
export const getMonth = (date: string) => date.slice(0, 7)

/** "2026-12" → "December 2026" */
export function formatMonth(month: string) {
  const [year, number] = month.split('-').map(Number)
  return `${months[number - 1]} ${year}`
}
