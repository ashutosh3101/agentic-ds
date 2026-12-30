import { useEffect, useSyncExternalStore } from 'react'

import ComponentsDemo from '@/components-demo'
import { useAccount } from '@/lib/use-account'
import { AccountDeletedScreen } from '@/screens/account-deleted-screen'
import { ExpensesScreen } from '@/screens/expenses-screen'
import { SettingsScreen } from '@/screens/settings-screen'

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function ExpensesApp({ path }: { path: string }) {
  const { account, addExpense, deleteExpense, saveProfile, deleteAccount, createAccount } = useAccount()

  // Light or dark, the same as the device.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  function screen() {
    if (!account) {
      return <AccountDeletedScreen onCreateAccount={createAccount} />
    }
    if (path === '#/settings') {
      return (
        <SettingsScreen
          profile={account.profile}
          onSaveProfile={saveProfile}
          onDeleteAccount={() => {
            deleteAccount()
            // A new account starts on the expenses, not back in the settings.
            window.location.hash = '#/'
          }}
        />
      )
    }
    return <ExpensesScreen expenses={account.expenses} onAdd={addExpense} onDelete={deleteExpense} />
  }

  return (
    // The design's 64px around a 540px column. On a phone the sides get narrower, so the content fits.
    <main className="flex min-h-svh flex-col items-center bg-muted px-4 py-16 text-foreground sm:px-16">
      <div className="w-full max-w-135">{screen()}</div>
    </main>
  )
}

export default function App() {
  const path = useSyncExternalStore(subscribeToHash, () => window.location.hash)
  return path === '#/components' ? <ComponentsDemo /> : <ExpensesApp path={path} />
}
