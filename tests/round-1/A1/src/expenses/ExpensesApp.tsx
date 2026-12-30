import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ExpensesPage } from './ExpensesPage'
import { SettingsPage } from './SettingsPage'
import { useAccount } from './use-account'

export function ExpensesApp({ page }: { page: 'expenses' | 'settings' }) {
  const { account, addExpense, removeExpense, saveProfile, deleteAccount } = useAccount()
  const [deleted, setDeleted] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', query.matches)
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [])

  function removeAccount() {
    const removed = deleteAccount()
    setDeleted(removed)
    return removed
  }

  function startAgain() {
    window.location.hash = '#/'
    setDeleted(false)
  }

  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex max-w-143 flex-col gap-6 px-4 py-8 sm:py-16">
        {deleted ? (
          <Card>
            <div role="status">
              <h1 className="text-xl font-semibold">Your account is deleted</h1>
              <p className="text-muted-foreground">Your profile and expenses are gone from this browser.</p>
            </div>
            <Button onClick={startAgain}>Start again</Button>
          </Card>
        ) : page === 'settings' ? (
          <SettingsPage account={account} onSaveProfile={saveProfile} onDeleteAccount={removeAccount} />
        ) : (
          <ExpensesPage account={account} onAdd={addExpense} onRemove={removeExpense} />
        )}
      </main>
    </div>
  )
}
