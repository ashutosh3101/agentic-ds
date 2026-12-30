import { toIsoDate, type Expense, type Profile } from '@/lib/expenses'

export type Account = { profile: Profile; expenses: Expense[] }

const storageKey = 'expenses-account'

export const emptyAccount: Account = { profile: { name: '', email: '' }, expenses: [] }

/** Example data for the first visit, over this month and the two before it. */
function sampleAccount(): Account {
  const today = new Date()
  const day = (monthsAgo: number, date: number) =>
    toIsoDate(
      new Date(
        today.getFullYear(),
        today.getMonth() - monthsAgo,
        monthsAgo === 0 ? Math.min(date, today.getDate()) : date,
      ),
    )

  return {
    profile: { name: 'Asha Rao', email: 'asha@example.com' },
    expenses: [
      { id: '1', name: 'Burger', category: 'Food', amount: 90000, date: day(0, 24) },
      { id: '2', name: 'Metro card', category: 'Travel', amount: 50000, date: day(0, 12) },
      { id: '3', name: 'Electricity', category: 'Bills', amount: 234000, date: day(0, 5) },
      { id: '4', name: 'Running shoes', category: 'Shopping', amount: 499900, date: day(1, 21) },
      { id: '5', name: 'Coffee beans', category: 'Food', amount: 65000, date: day(1, 8) },
      { id: '6', name: 'Train tickets', category: 'Travel', amount: 182000, date: day(2, 17) },
    ],
  }
}

/** The saved account, or `null` after it was deleted. */
export function loadAccount(): Account | null {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved !== null) return JSON.parse(saved) as Account | null
  } catch {
    // Storage is blocked or can't be read: start with the example data.
  }
  return sampleAccount()
}

export function saveAccount(account: Account | null) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(account))
  } catch {
    // Storage is blocked or full: changes last until the page is closed.
  }
}
