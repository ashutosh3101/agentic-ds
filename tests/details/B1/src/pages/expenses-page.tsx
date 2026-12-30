import { useState } from 'react'
import { SettingsIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import {
  currentDay,
  formatAmount,
  formatDate,
  formatMonth,
  monthOf,
  type Expense,
  type NewExpense,
} from '@/lib/expenses'
import { AddExpenseDialog } from '@/pages/add-expense-dialog'

type ExpensesPageProps = {
  /** Every expense, from all months, in any order. */
  expenses: Expense[]
  /** Called with the new expense when it is saved. */
  onAdd: (expense: NewExpense) => void
  /** Called with the expense's id after the person confirms. */
  onRemove: (id: string) => void
  /** The current day, as `YYYY-MM-DD`. Its month shows first. */
  today?: string
  /** The month to show first instead of today's, as `YYYY-MM`. */
  startMonth?: string
  /** Called with the month, as `YYYY-MM`, when another one shows. */
  onMonthChange?: (month: string) => void
}

/** One month of expenses and what they add up to, with ways to change month, open, add and delete. */
export function ExpensesPage({
  expenses,
  onAdd,
  onRemove,
  today = currentDay(),
  startMonth = monthOf(today),
  onMonthChange,
}: ExpensesPageProps) {
  const [month, setMonth] = useState(startMonth)
  const [removing, setRemoving] = useState<Expense>()

  // The current and chosen months are always there, also without expenses. Newest first.
  const months = [...new Set([monthOf(today), month, ...expenses.map((expense) => monthOf(expense.date))])]
    .sort()
    .reverse()
  const shown = expenses
    .filter((expense) => monthOf(expense.date) === month)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)

  function showMonth(next: string) {
    setMonth(next)
    onMonthChange?.(next)
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Monthly spending</h1>
        <div className="flex items-center gap-2">
          <Button variant="icon" aria-label="Settings" asChild>
            <a href="#settings">
              <SettingsIcon />
            </a>
          </Button>
          <AddExpenseDialog
            today={today}
            onAdd={(expense) => {
              onAdd(expense)
              // Go to its month, so the new expense is in view.
              showMonth(monthOf(expense.date))
            }}
          />
        </div>
      </header>

      <Card className="flex-row flex-wrap justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <p className="font-medium text-muted-foreground">Total spent</p>
          <p className="text-4xl font-light wrap-anywhere">{formatAmount(total)}</p>
        </div>
        <Select
          label="Month"
          hideLabel
          size="small"
          options={months.map(formatMonth)}
          value={formatMonth(month)}
          onValueChange={(label) => showMonth(months.find((option) => formatMonth(option) === label) ?? month)}
          className="w-fit"
        />
      </Card>

      <List
        title="Expenses"
        rows={shown.map((expense) => ({
          id: expense.id,
          name: expense.name,
          category: `${expense.category} · ${formatDate(expense.date)}`,
          amount: formatAmount(expense.amount),
          href: `#expense/${expense.id}`,
        }))}
        onRemove={(row) => setRemoving(shown.find((expense) => expense.id === row.id))}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <Dialog
        open={Boolean(removing)}
        onOpenChange={(open) => !open && setRemoving(undefined)}
        title="Delete expense?"
        save="Delete expense"
        danger
        onSave={() => {
          if (removing) onRemove(removing.id)
        }}
      >
        <p>
          This removes “{removing?.name}” ({removing && formatAmount(removing.amount)}) from your expenses. You
          can’t undo it.
        </p>
      </Dialog>
    </main>
  )
}
