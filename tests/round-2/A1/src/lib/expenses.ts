export const categories = ['Food', 'Travel', 'Bills', 'Shopping']

export const currencies = {
  INR: { symbol: '₹', locale: 'en-IN' },
  USD: { symbol: '$', locale: 'en-US' },
  EUR: { symbol: '€', locale: 'en-US' },
  GBP: { symbol: '£', locale: 'en-US' },
}

export type Currency = keyof typeof currencies

export type Profile = { name: string; email: string; currency: Currency }

export type Expense = {
  id: string
  note: string
  category: string
  /** In hundredths (paise, cents), so totals add up exactly. */
  amount: number
  /** YYYY-MM-DD */
  date: string
}

export type Account = { profile: Profile; expenses: Expense[] }

// Money

export function formatAmount(amount: number, currency: Currency) {
  const { symbol, locale } = currencies[currency]
  const digits = { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  return `${symbol} ${(amount / 100).toLocaleString(locale, digits)}`
}

/** Reads "1250", "1,250.00" or "1,00,000". Returns undefined for anything unclear, like "12,50". */
export function parseAmount(text: string) {
  const trimmed = text.trim()
  if (!/^(\d+|\d{1,3}(,\d{2,3})*,\d{3})(\.\d{1,2})?$/.test(trimmed)) return undefined
  const amount = Math.round(Number(trimmed.replaceAll(',', '')) * 100)
  return amount > 0 && amount < 1e11 ? amount : undefined
}

// Dates are YYYY-MM-DD strings and months are YYYY-MM, so they sort and compare as text.

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function toDate(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function today() {
  const now = new Date()
  return toDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

export function monthOf(date: string) {
  return date.slice(0, 7)
}

export function addMonths(month: string, count: number) {
  const [year, number] = month.split('-').map(Number)
  const moved = new Date(year, number - 1 + count, 1)
  return monthOf(toDate(moved.getFullYear(), moved.getMonth() + 1, 1))
}

/** "December 2026" */
export function formatMonth(month: string) {
  const [year, number] = month.split('-').map(Number)
  return `${monthNames[number - 1]} ${year}`
}

/** "26 Dec" */
export function formatDay(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${day} ${monthNames[month - 1].slice(0, 3)}`
}

/** "26 Dec 2026" */
export function formatDate(date: string) {
  return `${formatDay(date)} ${date.slice(0, 4)}`
}

/** Reads "26 Dec 2026", "26 December 2026", "26/12/2026" or "2026-12-26". */
export function parseDate(text: string) {
  const trimmed = text.trim()
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(trimmed)
  const dayFirst = /^(\d{1,2})[\s/.-]+(\d{1,2}|[a-z]{3,9})[\s/.,-]+(\d{4})$/i.exec(trimmed)
  const parts = iso ? [iso[1], iso[2], iso[3]] : dayFirst && [dayFirst[3], dayFirst[2], dayFirst[1]]
  if (!parts) return undefined

  const [year, monthText, day] = parts
  const month = /^\d/.test(monthText)
    ? Number(monthText)
    : monthNames.findIndex((name) => name.toLowerCase().startsWith(monthText.toLowerCase())) + 1

  // Date rolls 31 Feb over into March, so check that nothing moved.
  const date = new Date(Number(year), month - 1, Number(day))
  if (date.getMonth() !== month - 1 || date.getDate() !== Number(day)) return undefined
  return toDate(Number(year), month, Number(day))
}

// Storage. There is no server: the account lives in this browser.

export const storageKey = 'agentic-ds:account'

function sampleAccount(): Account {
  const samples: [monthsAgo: number, day: number, note: string, category: string, amount: number][] = [
    [0, 26, 'Burger', 'Food', 90000],
    [0, 21, 'Running shoes', 'Shopping', 499900],
    [0, 14, 'Metro card', 'Travel', 50000],
    [0, 5, 'Electricity', 'Bills', 234000],
    [0, 1, 'Coffee beans', 'Food', 65000],
    [1, 23, 'Groceries', 'Food', 312050],
    [1, 12, 'Train to Pune', 'Travel', 84000],
    [1, 5, 'Electricity', 'Bills', 219000],
    [2, 18, 'Headphones', 'Shopping', 279900],
    [2, 5, 'Electricity', 'Bills', 256000],
  ]
  const now = today()
  return {
    profile: { name: 'Sample User', email: 'you@example.com', currency: 'INR' },
    expenses: samples
      .map(([monthsAgo, day, note, category, amount], index) => ({
        id: `sample-${index}`,
        note,
        category,
        amount,
        date: `${addMonths(monthOf(now), -monthsAgo)}-${String(day).padStart(2, '0')}`,
      }))
      .filter((expense) => expense.date <= now),
  }
}

export function emptyAccount(): Account {
  return { profile: { name: '', email: '', currency: 'INR' }, expenses: [] }
}

/** Returns null once the account is deleted. The first visit starts with sample data. */
export function loadAccount(): Account | null {
  try {
    const saved = localStorage.getItem(storageKey)
    return saved === null ? sampleAccount() : JSON.parse(saved)
  } catch {
    return sampleAccount()
  }
}

export function saveAccount(account: Account | null) {
  localStorage.setItem(storageKey, JSON.stringify(account))
}
