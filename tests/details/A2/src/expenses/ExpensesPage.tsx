import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, SettingsIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import type { Account, Expense } from './account'
import { AddExpense } from './AddExpense'
import { ExpenseDetails } from './ExpenseDetails'
import { addMonths, formatAmount, formatDay, formatMonth, monthOf, today } from './format'

type ExpensesPageProps = { account: Account; onChange: (account: Account) => void }

/** Every month from the first expense to now, newest first. Always includes the one being viewed. */
function listMonths(expenses: Expense[], viewed: string) {
  const all = [...expenses.map((expense) => monthOf(expense.date)), viewed, monthOf(today())].sort()
  const months: string[] = []
  for (let month = all[all.length - 1]; month >= all[0]; month = addMonths(month, -1)) months.push(month)
  return months
}

export function ExpensesPage({ account, onChange }: ExpensesPageProps) {
  const [month, setMonth] = useState(() => monthOf(today()))
  const [openId, setOpenId] = useState<string>()
  const [removing, setRemoving] = useState<Expense>()

  const { profile, expenses } = account
  const months = listMonths(expenses, month)
  const inMonth = expenses
    .filter((expense) => monthOf(expense.date) === month)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = inMonth.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-8 sm:py-12">
      <h1 className="sr-only">Expenses for {formatMonth(month)}</h1>

      <div className="-mx-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1">
          <Button
            variant="icon"
            aria-label="Previous month"
            disabled={month === months[months.length - 1]}
            onClick={() => setMonth(addMonths(month, -1))}
          >
            <ChevronLeftIcon />
          </Button>
          <Select
            label="Month"
            hideLabel
            options={months.map(formatMonth)}
            value={formatMonth(month)}
            onValueChange={(label) => setMonth(months.find((option) => formatMonth(option) === label) ?? month)}
            className="w-40"
          />
          <Button
            variant="icon"
            aria-label="Next month"
            disabled={month === months[0]}
            onClick={() => setMonth(addMonths(month, 1))}
          >
            <ChevronRightIcon />
          </Button>
        </div>
        <Button asChild variant="icon">
          <a href="#/settings" aria-label="Settings">
            <SettingsIcon />
          </a>
        </Button>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div role="status" className="min-w-0">
          <p className="text-sm text-(--text-secondary)">Total spent</p>
          <p className="text-4xl font-semibold wrap-break-word tabular-nums">
            {formatAmount(total, profile.currency)}
          </p>
        </div>
        <AddExpense
          currency={profile.currency}
          onAdd={(expense) => {
            onChange({ ...account, expenses: [expense, ...expenses] })
            setMonth(monthOf(expense.date))
          }}
        />
      </div>

      <List
        title="Expenses"
        rows={inMonth.map((expense) => ({
          id: expense.id,
          name: expense.note || expense.category,
          category: expense.note
            ? `${expense.category} · ${formatDay(expense.date)}`
            : formatDay(expense.date),
          amount: formatAmount(expense.amount, profile.currency),
        }))}
        onOpen={(row) => setOpenId(row.id)}
        onRemove={(row) => setRemoving(expenses.find((expense) => expense.id === row.id))}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <ExpenseDetails
        expense={expenses.find((expense) => expense.id === openId)}
        currency={profile.currency}
        onClose={() => setOpenId(undefined)}
      />

      <Dialog
        open={Boolean(removing)}
        onOpenChange={(open) => !open && setRemoving(undefined)}
        title="Delete expense?"
        save="Delete"
        danger
        onSave={() =>
          onChange({ ...account, expenses: expenses.filter((expense) => expense.id !== removing?.id) })
        }
      >
        {removing && (
          <p>
            This removes “{removing.note || removing.category}” ({formatAmount(removing.amount, profile.currency)})
            from your expenses. You can’t undo it.
          </p>
        )}
      </Dialog>
    </main>
  )
}
