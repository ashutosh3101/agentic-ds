import { useEffect, useState } from 'react'

import { currencyOptions, type Currency } from './format'

export type Expense = {
  id: string
  name: string
  category: string
  /** Minor units: paise, cents. */
  amount: number
  /** YYYY-MM-DD */
  date: string
}

export type Profile = { name: string; email: string; currency: Currency }

export type Account = { profile: Profile; expenses: Expense[] }

const storageKey = 'agentic-ds:expenses'

const emptyAccount: Account = {
  profile: { name: '', email: '', currency: 'INR (₹)' },
  expenses: [],
}

function isExpense(value: Partial<Expense> | null): value is Expense {
  return (
    typeof value?.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.category === 'string' &&
    Number.isSafeInteger(value.amount) &&
    typeof value.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date)
  )
}

function load(): Account {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const profile = { ...emptyAccount.profile, ...saved?.profile }
    if (!currencyOptions.includes(profile.currency)) profile.currency = emptyAccount.profile.currency
    return {
      profile,
      expenses: Array.isArray(saved?.expenses) ? saved.expenses.filter(isExpense) : [],
    }
  } catch {
    return emptyAccount
  }
}

/** The account, kept in this browser. Each change returns false if the browser could not save it. */
export function useAccount() {
  const [account, setAccount] = useState(load)

  // Keep other open tabs in step, so one does not overwrite the other's changes.
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setAccount(load())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function save(next: Account) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      return false
    }
    setAccount(next)
    return true
  }

  return {
    account,
    addExpense(expense: Omit<Expense, 'id'>) {
      const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
      return save({ ...account, expenses: [...account.expenses, { ...expense, id }] })
    },
    removeExpense(id: string) {
      return save({ ...account, expenses: account.expenses.filter((expense) => expense.id !== id) })
    },
    saveProfile(profile: Profile) {
      return save({ ...account, profile })
    },
    deleteAccount() {
      try {
        localStorage.removeItem(storageKey)
      } catch {
        return false
      }
      setAccount(emptyAccount)
      return true
    },
  }
}
