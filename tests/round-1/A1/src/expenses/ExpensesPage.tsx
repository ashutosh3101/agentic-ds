import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, SettingsIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { AddExpense } from './AddExpense'
import { formatAmount, formatDay, formatMonth, shiftMonth, today } from './format'
import type { Account, Expense } from './use-account'

type ExpensesPageProps = {
  account: Account
  onAdd: (expense: Omit<Expense, 'id'>) => boolean
  onRemove: (id: string) => boolean
}

export function ExpensesPage({ account, onAdd, onRemove }: ExpensesPageProps) {
  const { expenses, profile } = account
  const thisMonth = today().slice(0, 7)
  const [month, setMonth] = useState(thisMonth)
  const [removing, setRemoving] = useState<Expense>()
  const [failed, setFailed] = useState(false)

  // You can step between the first and last months that have expenses, and always to this month.
  const months = [thisMonth, ...expenses.map((expense) => expense.date.slice(0, 7))].sort()
  const firstMonth = months[0]
  const lastMonth = months[months.length - 1]

  const shown = expenses
    .filter((expense) => expense.date.startsWith(month))
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)

  function add(expense: Omit<Expense, 'id'>) {
    const saved = onAdd(expense)
    // Show the month it landed in, so the new expense is always in view.
    if (saved) setMonth(expense.date.slice(0, 7))
    return saved
  }

  function remove() {
    if (!removing) return
    const removed = onRemove(removing.id)
    setFailed(!removed)
    return removed
  }

  return (
    <>
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Expenses</h1>
        <div className="flex items-center gap-2">
          <Button asChild variant="icon">
            <a href="#/settings" aria-label="Settings">
              <SettingsIcon />
            </a>
          </Button>
          <AddExpense currency={profile.currency} onAdd={add} />
        </div>
      </header>

      <Card className="p-5">
        <div className="flex w-full items-center justify-between gap-4">
          <h2 className="text-base font-semibold" aria-live="polite">
            {formatMonth(month)}
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="icon"
              aria-label="Previous month"
              disabled={month <= firstMonth}
              onClick={() => setMonth(shiftMonth(month, -1))}
            >
              <ChevronLeftIcon />
            </Button>
            <Button
              variant="icon"
              aria-label="Next month"
              disabled={month >= lastMonth}
              onClick={() => setMonth(shiftMonth(month, 1))}
            >
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
        <div className="w-full">
          <p className="text-xs text-muted-foreground">Total spent</p>
          <p data-testid="month-total" className="text-4xl font-semibold wrap-break-word">
            {formatAmount(total, profile.currency)}
          </p>
        </div>
      </Card>

      <List
        title="All expenses"
        rows={shown.map((expense) => ({
          id: expense.id,
          name: expense.name,
          category: `${expense.category} · ${formatDay(expense.date)}`,
          amount: formatAmount(expense.amount, profile.currency),
        }))}
        onRemove={(row) => setRemoving(expenses.find((expense) => expense.id === row.id))}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <Dialog
        open={Boolean(removing)}
        onOpenChange={(open) => {
          if (open) return
          setRemoving(undefined)
          setFailed(false)
        }}
        title="Delete expense?"
        save="Delete"
        danger
        onSave={remove}
      >
        <p>
          This removes “{removing?.name}” ({removing && formatAmount(removing.amount, profile.currency)}) from your
          expenses. You can’t undo it.
        </p>
        {failed && (
          <p role="alert" className="text-(--text-danger)">
            Your browser couldn’t delete this expense. Try again.
          </p>
        )}
      </Dialog>
    </>
  )
}
