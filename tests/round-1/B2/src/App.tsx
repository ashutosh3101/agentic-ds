import { useEffect, useState, useSyncExternalStore } from 'react'

import { ComponentsDemo } from '@/components-demo'
import { deleteAccount, loadAccount, newAccount, saveAccount, type Account } from '@/lib/storage'
import { AccountDeletedScreen } from '@/screens/account-deleted-screen'
import { ExpensesScreen } from '@/screens/expenses-screen'
import { SettingsScreen } from '@/screens/settings-screen'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** The expense tracker: `#/` is the expenses, `#/settings` the settings, `#/components` the component demo. */
export default function App() {
  const route = useSyncExternalStore(subscribe, () => window.location.hash)
  const [account, setAccount] = useState(loadAccount)
  const [deleted, setDeleted] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  function update(change: Partial<Account>) {
    const next = { ...account, ...change }
    setAccount(next)
    saveAccount(next)
  }

  if (route === '#/components') return <ComponentsDemo />

  if (deleted) {
    return (
      <AccountDeletedScreen
        onStartAgain={() => {
          window.location.hash = '#/'
          setDeleted(false)
        }}
      />
    )
  }

  if (route === '#/settings') {
    return (
      <SettingsScreen
        profile={account.profile}
        onSave={(profile) => update({ profile })}
        onDeleteAccount={() => {
          deleteAccount()
          setAccount(newAccount)
          setDeleted(true)
        }}
      />
    )
  }

  return (
    <ExpensesScreen
      expenses={account.expenses}
      onAdd={(expense) => update({ expenses: [...account.expenses, { ...expense, id: crypto.randomUUID() }] })}
      onDelete={(id) => update({ expenses: account.expenses.filter((expense) => expense.id !== id) })}
    />
  )
}
