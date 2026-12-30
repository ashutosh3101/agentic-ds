import { useSyncExternalStore } from 'react'

import { currencies, type Currency } from '@/lib/format'

export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Other']

export type Expense = {
  id: string
  note: string
  category: string
  /** In paise or cents, so totals add up exactly. */
  amount: number
  /** `2026-12-26` */
  date: string
}

export type Profile = { name: string; email: string; currency: Currency }

type Account = { profile: Profile; expenses: Expense[] }

// The account lives in this browser only. To move it to a server, replace what's in this file.
const key = 'agentic-ds.account'
const empty: Account = { profile: { name: '', email: '', currency: 'INR' }, expenses: [] }

let savedText: string | null = null
let account = empty

/** Returns the same object until the saved text changes, as useSyncExternalStore needs. */
function read(): Account {
  const text = localStorage.getItem(key)
  if (text === savedText) return account
  savedText = text
  account = empty
  if (text) {
    try {
      const saved = JSON.parse(text) as Partial<Account> | null
      const profile = { ...empty.profile, ...saved?.profile }
      if (!Object.hasOwn(currencies, profile.currency)) profile.currency = 'INR'
      account = { profile, expenses: Array.isArray(saved?.expenses) ? saved.expenses : [] }
    } catch {
      // Unreadable data counts as an empty account.
    }
  }
  return account
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

function subscribe(listener: () => void) {
  listeners.add(listener)
  // Fires when another tab changes the account.
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function write(next: Account) {
  localStorage.setItem(key, JSON.stringify(next))
  notify()
}

export const useAccount = () => useSyncExternalStore(subscribe, read)

export function addExpense(expense: Omit<Expense, 'id'>) {
  const current = read()
  // getRandomValues, not randomUUID: that one is missing on plain http, such as a phone on the local network.
  const id = `${Date.now()}-${crypto.getRandomValues(new Uint32Array(1))[0]}`
  write({ ...current, expenses: [{ ...expense, id }, ...current.expenses] })
}

export function deleteExpense(id: string) {
  const current = read()
  write({ ...current, expenses: current.expenses.filter((expense) => expense.id !== id) })
}

export function saveProfile(profile: Profile) {
  write({ ...read(), profile })
}

export function deleteAccount() {
  localStorage.removeItem(key)
  notify()
}
