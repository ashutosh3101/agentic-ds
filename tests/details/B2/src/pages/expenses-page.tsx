import { useState } from 'react'

import { AddExpenseDialog } from '@/components/add-expense-dialog'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import { expenseHref, formatAmount, formatDate, formatMonth, getToday, monthOf, type Expense } from '@/lib/expenses'

type ExpensesPageProps = {
  /** Every expense, of all months, in any order. */
  expenses: Expense[]
  /** Called with the new expense. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
  /** Called with the expense's id, after people confirm. */
  onDelete: (id: string) => void
  /** As `YYYY-MM-DD`. The page opens on its month, unless `defaultMonth` is set. */
  today?: string
  /** The month the page opens on, as `YYYY-MM`. */
  defaultMonth?: string
  /** Called with the month, as `YYYY-MM`, when another one shows. */
  onMonthChange?: (month: string) => void
}

/** One month of expenses and what they add up to, with ways to open, add and delete them. */
export function ExpensesPage({
  expenses,
  onAdd,
  onDelete,
  today = getToday(),
  defaultMonth = monthOf(today),
  onMonthChange,
}: ExpensesPageProps) {
  const [month, setMonth] = useState(defaultMonth)
  const [removing, setRemoving] = useState<Expense>()

  // Newest first. The chosen month stays, also after its last expense is deleted.
  const months = [...new Set([monthOf(today), month, ...expenses.map((expense) => monthOf(expense.date))])]
    .sort()
    .reverse()
  const inMonth = expenses
    .filter((expense) => monthOf(expense.date) === month)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = inMonth.reduce((sum, expense) => sum + expense.amount, 0)

  function showMonth(next: string) {
    setMonth(next)
    onMonthChange?.(next)
  }

  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold">Expenses</h1>
          <div className="flex items-center gap-2">
            <Button variant="secondary" asChild>
              <a href="#/settings">Settings</a>
            </Button>
            <AddExpenseDialog
              today={today}
              onAdd={(expense) => {
                onAdd(expense)
                showMonth(monthOf(expense.date)) // So the new expense is in view.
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
            onValueChange={(label) => showMonth(months.find((option) => formatMonth(option) === label) ?? month)}
            className="w-fit"
          />
        </Card>

        <List
          title={formatMonth(month)}
          rows={inMonth.map((expense) => ({
            id: expense.id,
            name: expense.name,
            category: `${expense.category} · ${formatDate(expense.date)}`,
            amount: formatAmount(expense.amount),
            href: expenseHref(expense.id),
          }))}
          onRemove={(row) => setRemoving(expenses.find((expense) => expense.id === row.id))}
          message={`No expenses in ${formatMonth(month)}`}
          hint="Expenses you add will show here"
        />

        <Dialog
          open={Boolean(removing)}
          onOpenChange={(open) => !open && setRemoving(undefined)}
          title="Delete expense?"
          save="Delete expense"
          danger
          onSave={() => removing && onDelete(removing.id)}
        >
          <p>This removes “{removing?.name}” from your expenses. You can’t undo it.</p>
        </Dialog>
      </main>
    </div>
  )
}
