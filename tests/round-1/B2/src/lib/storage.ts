import type { Expense, Profile } from '@/lib/expenses'

// There is no server yet, so everything is kept in this browser.
const key = 'expense-tracker'

export type Account = { profile: Profile; expenses: Expense[] }

export const newAccount: Account = { profile: { name: '', email: '' }, expenses: [] }

export function loadAccount(): Account {
  try {
    return { ...newAccount, ...JSON.parse(localStorage.getItem(key) ?? '{}') }
  } catch {
    return newAccount
  }
}

export function saveAccount(account: Account) {
  localStorage.setItem(key, JSON.stringify(account))
}

export function deleteAccount() {
  localStorage.removeItem(key)
}
