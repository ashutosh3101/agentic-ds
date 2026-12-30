import { useEffect, useState } from 'react'

import { toIsoDate, type Expense, type Profile } from '@/lib/expenses'

type Account = { profile: Profile; expenses: Expense[] }

const storageKey = 'agentic-ds-account'

const emptyAccount: Account = { profile: { name: '', email: '' }, expenses: [] }

/** Shown the first time the app opens, so there is something to look at. Replace with real data. */
function sampleAccount(): Account {
  const samples: [daysAgo: number, note: string, category: string, rupees: number][] = [
    [0, 'Burger', 'Food', 900],
    [2, 'Metro card', 'Travel', 500],
    [5, 'Electricity', 'Bills', 2340],
    [9, 'Running shoes', 'Shopping', 4999],
    [14, 'Movie tickets', 'Entertainment', 780],
    [33, 'Groceries', 'Food', 1860],
    [38, 'Phone recharge', 'Bills', 349],
    [47, 'Coffee beans', 'Food', 650],
    [64, 'Train to Pune', 'Travel', 1120],
    [71, 'Electricity', 'Bills', 2105],
  ]
  return {
    ...emptyAccount,
    expenses: samples.map(([daysAgo, note, category, rupees], index) => {
      const date = new Date()
      date.setDate(date.getDate() - daysAgo)
      return { id: `sample-${index}`, note, category, amount: rupees * 100, date: toIsoDate(date) }
    }),
  }
}

/** Null after the account is deleted. */
function load(): Account | null {
  const saved = localStorage.getItem(storageKey)
  if (saved === null) return sampleAccount()
  try {
    return JSON.parse(saved)
  } catch {
    return emptyAccount
  }
}

/** The account, kept in this browser. Swap this hook to use a server instead. */
export function useAccount() {
  const [account, setAccount] = useState(load)

  // Keeps other open tabs up to date, so they don't save over each other.
  useEffect(() => {
    const reload = () => setAccount(load())
    window.addEventListener('storage', reload)
    return () => window.removeEventListener('storage', reload)
  }, [])

  function save(next: Account | null) {
    localStorage.setItem(storageKey, JSON.stringify(next))
    setAccount(next)
  }

  return {
    account,
    addExpense: (expense: Omit<Expense, 'id'>) => {
      if (!account) return
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
      save({ ...account, expenses: [...account.expenses, { ...expense, id }] })
    },
    deleteExpense: (id: string) => {
      if (account) save({ ...account, expenses: account.expenses.filter((expense) => expense.id !== id) })
    },
    saveProfile: (profile: Profile) => {
      if (account) save({ ...account, profile })
    },
    deleteAccount: () => save(null),
    createAccount: () => save(emptyAccount),
  }
}
