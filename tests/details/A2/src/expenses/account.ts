import { useEffect, useState } from 'react'

import { addMonths, monthOf, today, type Currency } from './format'

export const categories = ['Food', 'Travel', 'Bills', 'Shopping', 'Other']

export type Expense = {
  id: string
  note: string
  category: string
  /** Whole hundredths: 90000 is ₹ 900.00 */
  amount: number
  date: string
}

export type Profile = { name: string; currency: Currency }

export type Account = { profile: Profile; expenses: Expense[] }

const storageKey = 'expenses-account'

export const emptyAccount: Account = { profile: { name: '', currency: 'INR' }, expenses: [] }

function exampleAccount(): Account {
  const now = today()
  const examples: [monthsAgo: number, day: string, note: string, category: string, amount: number][] = [
    [0, '24', 'Running shoes', 'Shopping', 499900],
    [0, '18', 'Coffee beans', 'Food', 65000],
    [0, '09', 'Burger', 'Food', 90000],
    [0, '05', 'Electricity', 'Bills', 234000],
    [0, '02', 'Metro card', 'Travel', 50000],
    [1, '27', 'Train to Pune', 'Travel', 124500],
    [1, '14', 'Groceries', 'Food', 318050],
    [1, '05', 'Electricity', 'Bills', 219000],
    [2, '21', 'Headphones', 'Shopping', 299900],
    [2, '05', 'Electricity', 'Bills', 241000],
  ]
  return {
    profile: { name: 'Alex Rao', currency: 'INR' },
    expenses: examples.map(([monthsAgo, day, note, category, amount], index) => {
      const date = `${addMonths(monthOf(now), -monthsAgo)}-${day}`
      return { id: `example-${index}`, note, category, amount, date: date > now ? now : date }
    }),
  }
}

/** null means the account was deleted. Nothing stored means this is the first visit. */
function readAccount(): Account | null {
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored) return JSON.parse(stored)
  } catch {
    // Storage is blocked or unreadable: start from the example.
  }
  return exampleAccount()
}

export function useAccount() {
  const [account, setAccount] = useState(readAccount)

  // Keep other open tabs in step, so one can't overwrite the other's changes.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey) setAccount(readAccount())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function saveAccount(next: Account | null) {
    localStorage.setItem(storageKey, JSON.stringify(next))
    setAccount(next)
  }

  return [account, saveAccount] as const
}
