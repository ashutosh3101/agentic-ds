import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import { formatAmount, formatDay, formatMonth, toIsoDate, type Expense } from '@/lib/expenses'
import { AddExpense } from '@/screens/add-expense'

type ExpensesScreenProps = {
  /** Every expense, from all months, in any order. */
  expenses: Expense[]
  /** Decides which month shows first. */
  today?: Date
  /** Called with the new expense. The screen then shows its month. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
  /** Called with the expense's id, after the person confirms. */
  onDelete: (id: string) => void
}

const nameOf = (expense: Expense) => expense.note || expense.category

// @elyx Design work/Agentic DS/screens/expense-list.elyx
/** One month of expenses with its total. Starts on the current month. */
export function ExpensesScreen({ expenses, today, onAdd, onDelete }: ExpensesScreenProps) {
  const [currentMonth] = useState(() => toIsoDate(today ?? new Date()).slice(0, 7))
  const [month, setMonth] = useState(currentMonth)
  const [deleting, setDeleting] = useState<Expense>()

  // Newest first. The chosen month stays, also after its last expense is deleted.
  const months = [...new Set([currentMonth, month, ...expenses.map((expense) => expense.date.slice(0, 7))])]
    .sort()
    .reverse()
  const shown = expenses
    .filter((expense) => expense.date.startsWith(month))
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Expenses</h1>
        <div className="flex items-center gap-2">
          <Button variant="secondary" asChild>
            <a href="#/settings">Settings</a>
          </Button>
          <AddExpense
            today={today}
            onAdd={(expense) => {
              onAdd(expense)
              setMonth(expense.date.slice(0, 7))
            }}
          />
        </div>
      </header>

      <Card className="flex-row flex-wrap justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-muted-foreground">Total spent</p>
          <p className="text-4xl font-light">{formatAmount(total)}</p>
        </div>
        <Select
          label="Month"
          hideLabel
          size="small"
          options={months.map(formatMonth)}
          value={formatMonth(month)}
          onValueChange={(name) => setMonth(months.find((option) => formatMonth(option) === name) ?? month)}
          className="w-fit"
        />
      </Card>

      <List
        title={formatMonth(month)}
        rows={shown.map((expense) => ({
          id: expense.id,
          name: nameOf(expense),
          category: expense.note ? `${expense.category} · ${formatDay(expense.date)}` : formatDay(expense.date),
          amount: formatAmount(expense.amount),
        }))}
        onRemove={(row) => setDeleting(expenses.find((expense) => expense.id === row.id))}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <Dialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(undefined)}
        title="Delete expense?"
        save="Delete"
        danger
        onSave={() => {
          if (deleting) onDelete(deleting.id)
        }}
      >
        {deleting && (
          <p>
            This removes “{nameOf(deleting)}” ({formatAmount(deleting.amount)}) from your expenses. You can’t undo it.
          </p>
        )}
      </Dialog>
    </div>
  )
}
