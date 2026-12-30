import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import { formatAmount, formatDate, formatMonth, getMonth, getToday, type Expense } from '@/lib/expenses'
import { AddExpenseDialog } from '@/screens/add-expense-dialog'
import { Screen } from '@/screens/screen'

type ExpensesScreenProps = {
  /** Every expense, of all months, in any order. */
  expenses: Expense[]
  /** Called with the new expense when one is added. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
  /** Called with the expense's id, after people confirm. */
  onDelete: (id: string) => void
  /** Such as "2026-12-26". Its month shows first. Leave it out to use the real date. */
  today?: string
}

/** The expenses of one month and their total. The month menu has this month and every month with expenses. */
export function ExpensesScreen({ expenses, onAdd, onDelete, today = getToday() }: ExpensesScreenProps) {
  const [month, setMonth] = useState(getMonth(today))
  const [deleting, setDeleting] = useState<Expense>()

  // The chosen month stays in the menu after its last expense is deleted.
  const months = [...new Set([getMonth(today), month, ...expenses.map((expense) => getMonth(expense.date))])]
    .sort()
    .reverse()
  // Newest first. On the same day, the one added last comes first.
  const shown = expenses
    .filter((expense) => getMonth(expense.date) === month)
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <Screen
      title="Expenses"
      actions={
        <>
          <Button variant="secondary" asChild>
            <a href="#/settings">Settings</a>
          </Button>
          <AddExpenseDialog
            today={today}
            onAdd={(expense) => {
              onAdd(expense)
              setMonth(getMonth(expense.date)) // So the new expense is in view.
            }}
          />
        </>
      }
    >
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
          onValueChange={(label) => setMonth(months.find((option) => formatMonth(option) === label) ?? month)}
          className="w-fit"
        />
      </Card>

      <List
        title="All expenses"
        rows={shown.map((expense) => ({
          id: expense.id,
          name: expense.note,
          category: `${expense.category} · ${formatDate(expense.date)}`,
          amount: formatAmount(expense.amount),
        }))}
        onRemove={(row) => setDeleting(expenses.find((expense) => expense.id === row.id))}
        message={expenses.length > 0 ? `No expenses in ${formatMonth(month)}` : 'No expenses yet'}
        hint={expenses.length > 0 ? 'Choose another month, or add an expense' : 'Expenses you add will show here'}
      />

      <Dialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(undefined)}
        title="Delete expense?"
        save="Delete expense"
        danger
        onSave={() => {
          if (deleting) onDelete(deleting.id)
        }}
      >
        <p>
          This removes “{deleting?.note}” ({deleting && formatAmount(deleting.amount)}) from your expenses. You can’t
          undo it.
        </p>
      </Dialog>
    </Screen>
  )
}
