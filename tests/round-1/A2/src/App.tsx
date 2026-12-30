import { useEffect, useState, useSyncExternalStore } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ComponentsPage } from '@/pages/components'
import { ExpensesPage } from '@/pages/expenses'
import { SettingsPage } from '@/pages/settings'

function subscribeToHash(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function useSystemTheme() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])
}

function ExpensesApp({ hash }: { hash: string }) {
  const [deleted, setDeleted] = useState(false)
  useSystemTheme()

  function startAgain() {
    window.location.hash = '#/'
    setDeleted(false)
  }

  let page = <ExpensesPage />
  if (hash === '#/settings') page = <SettingsPage onDeleted={() => setDeleted(true)} />
  if (deleted) {
    page = (
      <Card>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">Account deleted</h1>
          <p className="text-muted-foreground">Your profile and expenses are gone from this browser.</p>
        </div>
        <Button onClick={startAgain}>Start again</Button>
      </Card>
    )
  }

  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex w-full max-w-143 flex-col gap-6 px-4 py-8 sm:py-16">{page}</main>
    </div>
  )
}

export default function App() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash)
  return hash === '#/components' ? <ComponentsPage /> : <ExpensesApp hash={hash} />
}
