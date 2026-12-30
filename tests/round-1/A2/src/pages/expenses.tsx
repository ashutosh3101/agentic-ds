import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, SettingsIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { deleteExpense, useAccount, type Expense } from '@/lib/account'
import { formatAmount, formatDay, formatMonth, monthOf, shiftMonth, today } from '@/lib/format'
import { AddExpense } from '@/pages/add-expense'

export function ExpensesPage() {
  const { profile, expenses } = useAccount()
  const [month, setMonth] = useState(() => monthOf(today()))
  const [removing, setRemoving] = useState<Expense>()

  const shown = expenses
    .filter((expense) => monthOf(expense.date) === month)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)
  // Stops at this month, or later if an expense has a later date.
  const lastMonth = expenses.reduce(
    (last, { date }) => (monthOf(date) > last ? monthOf(date) : last),
    monthOf(today()),
  )

  return (
    <>
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Expenses</h1>
        <div className="flex items-center gap-2">
          <Button variant="icon" asChild>
            <a href="#/settings" aria-label="Settings">
              <SettingsIcon />
            </a>
          </Button>
          <AddExpense currency={profile.currency} onAdded={(date) => setMonth(monthOf(date))} />
        </div>
      </header>

      <Card>
        <div className="flex w-full items-center justify-between gap-4">
          <h2 className="text-base font-semibold">{formatMonth(month)}</h2>
          <div className="flex items-center gap-2">
            <Button variant="icon" aria-label="Previous month" onClick={() => setMonth(shiftMonth(month, -1))}>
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
        <div aria-live="polite" className="w-full">
          <p className="text-xs text-muted-foreground">
            Total spent<span className="sr-only"> in {formatMonth(month)}</span>
          </p>
          <p className="text-4xl font-semibold wrap-break-word tabular-nums">
            {formatAmount(total, profile.currency)}
          </p>
        </div>
      </Card>

      <List
        title={`${formatMonth(month)} expenses`}
        rows={shown.map((expense) => ({
          id: expense.id,
          name: expense.note,
          category: `${expense.category} · ${formatDay(expense.date)}`,
          amount: formatAmount(expense.amount, profile.currency),
        }))}
        onRemove={(row) => setRemoving(shown.find((expense) => expense.id === row.id))}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <Dialog
        open={Boolean(removing)}
        onOpenChange={(open) => !open && setRemoving(undefined)}
        title="Delete expense?"
        save="Delete"
        danger
        onSave={() => removing && deleteExpense(removing.id)}
      >
        <p className="max-w-full wrap-break-word">
          This removes “{removing?.note}” from your expenses. You can’t undo it.
        </p>
      </Dialog>
    </>
  )
}
