import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { emptyAccount, loadAccount, saveAccount, storageKey } from '@/lib/expenses'
import { ComponentsPage } from '@/pages/components'
import { ExpensesPage } from '@/pages/expenses'
import { SettingsPage } from '@/pages/settings'

function usePage() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const update = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return hash.replace(/^#\/?/, '')
}

export default function App() {
  const page = usePage()
  const [account, setAccount] = useState(loadAccount)

  useEffect(() => saveAccount(account), [account])

  // Keep other open tabs in step, so one does not overwrite the other.
  useEffect(() => {
    const update = (event: StorageEvent) => {
      if (event.key === storageKey) setAccount(loadAccount())
    }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [])

  // Follow the system theme. The components page has its own switch, so reset when leaving it.
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => document.documentElement.classList.toggle('dark', system.matches)
    update()
    system.addEventListener('change', update)
    return () => system.removeEventListener('change', update)
  }, [page])

  if (page === 'components') return <ComponentsPage />

  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-8 sm:py-12">
        {!account ? (
          <Card>
            <h1 className="text-xl font-semibold">Your account was deleted</h1>
            <p>Your profile and expenses are gone from this browser.</p>
            <Button
              onClick={() => {
                setAccount(emptyAccount())
                window.location.hash = '#/'
              }}
            >
              Start a new account
            </Button>
          </Card>
        ) : page === 'settings' ? (
          <SettingsPage
            account={account}
            onSave={(profile) => setAccount({ ...account, profile })}
            onDelete={() => setAccount(null)}
          />
        ) : (
          <ExpensesPage
            account={account}
            onChange={(expenses) => setAccount({ ...account, expenses })}
          />
        )}
      </main>
    </div>
  )
}
