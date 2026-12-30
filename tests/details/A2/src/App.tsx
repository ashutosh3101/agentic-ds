import { useEffect, useState, useSyncExternalStore } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import DemoPage from './DemoPage'
import { emptyAccount, useAccount } from './expenses/account'
import { ExpensesPage } from './expenses/ExpensesPage'
import { SettingsPage } from './expenses/SettingsPage'

function onHashChange(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

const titles: Record<string, string> = { '#/settings': 'Settings', '#/components': 'Agentic DS' }

export default function App() {
  const page = useSyncExternalStore(onHashChange, () => window.location.hash)
  const [account, saveAccount] = useAccount()
  const [dark, setDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  useEffect(() => {
    document.title = 'A2 details ' + (titles[page] ?? 'Expenses')
  }, [page])

  if (page === '#/components') return <DemoPage dark={dark} onDarkChange={setDark} />

  return (
    <div className="min-h-svh bg-muted text-foreground">
      {!account ? (
        <main className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
          <Card>
            <h1 className="text-xl font-semibold">Your account is deleted</h1>
            <p>Your profile and expenses are gone from this browser.</p>
            <Button
              onClick={() => {
                saveAccount(emptyAccount)
                window.location.hash = '#/'
              }}
            >
              Start a new account
            </Button>
          </Card>
        </main>
      ) : page === '#/settings' ? (
        <SettingsPage
          profile={account.profile}
          onSave={(profile) => saveAccount({ ...account, profile })}
          onDeleteAccount={() => saveAccount(null)}
        />
      ) : (
        <ExpensesPage account={account} onChange={saveAccount} />
      )}
    </div>
  )
}
