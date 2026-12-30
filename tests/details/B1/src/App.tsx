import { useEffect, useState } from 'react'

import { emptyAccount, loadAccount, saveAccount } from '@/lib/account'
import { AccountDeletedPage } from '@/pages/account-deleted-page'
import { ExpenseDetailsPage } from '@/pages/expense-details-page'
import { ExpensesPage } from '@/pages/expenses-page'
import { SettingsPage } from '@/pages/settings-page'

/** The part of the address after `#`, so the browser's Back button works between pages. */
function useHash() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return hash
}

/** Light or dark, the same as the device. */
function useDeviceTheme() {
  useEffect(() => {
    const dark = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => document.documentElement.classList.toggle('dark', dark.matches)
    update()
    dark.addEventListener('change', update)
    return () => dark.removeEventListener('change', update)
  }, [])
}

export default function App() {
  const [account, setAccount] = useState(loadAccount)
  // Kept here, so going back from an expense shows the same month.
  const [month, setMonth] = useState<string>()
  const hash = useHash()
  const opened = account?.expenses.find((expense) => hash === `#expense/${expense.id}`)
  useDeviceTheme()

  useEffect(() => saveAccount(account), [account])

  let page
  if (!account) {
    page = (
      <AccountDeletedPage
        onStartAgain={() => {
          window.location.hash = ''
          setMonth(undefined)
          setAccount(emptyAccount)
        }}
      />
    )
  } else if (hash === '#settings') {
    page = (
      <SettingsPage
        profile={account.profile}
        onSave={(profile) => setAccount({ ...account, profile })}
        onDeleteAccount={() => setAccount(null)}
      />
    )
  } else if (opened) {
    page = <ExpenseDetailsPage expense={opened} />
  } else {
    page = (
      <ExpensesPage
        startMonth={month}
        onMonthChange={setMonth}
        expenses={account.expenses}
        onAdd={(expense) =>
          setAccount({ ...account, expenses: [{ ...expense, id: crypto.randomUUID() }, ...account.expenses] })
        }
        onRemove={(id) =>
          setAccount({ ...account, expenses: account.expenses.filter((expense) => expense.id !== id) })
        }
      />
    )
  }

  return <div className="min-h-svh bg-muted text-foreground">{page}</div>
}
