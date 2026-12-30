import { useEffect, useState, useSyncExternalStore } from 'react'

import { expenseHref, type Expense, type Profile } from '@/lib/expenses'
import { useStoredState } from '@/lib/use-stored-state'
import { ComponentsDemo } from '@/pages/components-demo'
import { ExpenseDetailsPage } from '@/pages/expense-details-page'
import { ExpensesPage } from '@/pages/expenses-page'
import { SettingsPage } from '@/pages/settings-page'

const noExpenses: Expense[] = []
const noProfile: Profile = { name: '', email: '' }

function onHashChange(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

/** Follows the light or dark setting of the device. */
function useDeviceTheme() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])
}

function ExpenseTracker({ route }: { route: string }) {
  const [expenses, setExpenses] = useStoredState('expenses', noExpenses)
  const [profile, setProfile] = useStoredState('profile', noProfile)
  const [month, setMonth] = useState<string>() // Kept here, so going back shows the same month.
  useDeviceTheme()

  if (route === '#/settings') {
    return (
      <SettingsPage
        profile={profile}
        onSave={setProfile}
        onDeleteAccount={() => {
          setExpenses(noExpenses)
          setProfile(noProfile)
          window.location.hash = '#/'
        }}
      />
    )
  }

  if (route.startsWith(expenseHref(''))) {
    return <ExpenseDetailsPage expense={expenses.find((expense) => expenseHref(expense.id) === route)} />
  }

  return (
    <ExpensesPage
      defaultMonth={month}
      onMonthChange={setMonth}
      expenses={expenses}
      onAdd={(expense) => setExpenses((current) => [{ ...expense, id: crypto.randomUUID() }, ...current])}
      onDelete={(id) => setExpenses((current) => current.filter((expense) => expense.id !== id))}
    />
  )
}

/** Expenses at `#/`, one expense at `#/expenses/<id>`, settings at `#/settings`, and the design system demo at `#/components`. */
export default function App() {
  const route = useSyncExternalStore(onHashChange, () => window.location.hash)
  return route === '#/components' ? <ComponentsDemo /> : <ExpenseTracker route={route} />
}
