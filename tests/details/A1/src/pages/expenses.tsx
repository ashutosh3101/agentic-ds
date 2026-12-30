import { useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, SettingsIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { List } from '@/components/ui/list'
import { Select } from '@/components/ui/select'
import {
  addMonths,
  categories,
  currencies,
  formatAmount,
  formatDate,
  formatDay,
  formatMonth,
  monthOf,
  parseAmount,
  parseDate,
  today,
  type Account,
  type Currency,
  type Expense,
} from '@/lib/expenses'

function AddExpense({
  month,
  currency,
  onAdd,
}: {
  month: string
  currency: Currency
  onAdd: (expense: Expense) => void
}) {
  // In a past month there is no sensible default day, so ask for one.
  const emptyForm = () => ({
    amount: '',
    category: '',
    date: month === monthOf(today()) ? formatDate(today()) : '',
    note: '',
  })
  const [form, setForm] = useState(emptyForm)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(form.amount)
  const date = parseDate(form.date)
  const inFuture = date !== undefined && date > today()

  function save() {
    setShowErrors(true)
    if (amount === undefined || !form.category || date === undefined || inFuture) return false
    onAdd({ id: crypto.randomUUID(), amount, category: form.category, date, note: form.note.trim() })
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      saveDisabled={!form.amount && !form.category && !form.note}
      onSave={save}
      onOpenChange={() => {
        setForm(emptyForm())
        setShowErrors(false)
      }}
    >
      <Input
        variant="amount"
        label="Amount"
        prefix={currencies[currency].symbol}
        placeholder="0.00"
        value={form.amount}
        onChange={(event) => setForm({ ...form, amount: event.target.value })}
        error={showErrors && amount === undefined ? 'Enter an amount, like 1,250.00' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={form.category}
        onValueChange={(category) => setForm({ ...form, category })}
        error={showErrors && !form.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder={`1 ${formatMonth(month)}`}
        value={form.date}
        onChange={(event) => setForm({ ...form, date: event.target.value })}
        error={
          !showErrors
            ? undefined
            : date === undefined
              ? `Enter a date, like ${formatDate(today())}`
              : inFuture
                ? 'Enter today’s date or earlier'
                : undefined
        }
      />
      <Input
        label="Note"
        placeholder="What was it for?"
        value={form.note}
        onChange={(event) => setForm({ ...form, note: event.target.value })}
      />
    </Dialog>
  )
}

function Detail({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium wrap-anywhere">{children}</dd>
    </div>
  )
}

export function ExpensesPage({
  account: { profile, expenses },
  onChange,
}: {
  account: Account
  onChange: (expenses: Expense[]) => void
}) {
  const [month, setMonth] = useState(() => monthOf(today()))
  const [removing, setRemoving] = useState<Expense>()
  const [viewing, setViewing] = useState<Expense>()
  const openedFrom = useRef<Element>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // New expenses go first in the array, and sorting keeps that order within a day.
  const shown = expenses
    .filter((expense) => monthOf(expense.date) === month)
    .sort((a, b) => b.date.localeCompare(a.date))
  const total = shown.reduce((sum, expense) => sum + expense.amount, 0)

  // The row dialogs have no trigger to return focus to. Go back to the row, or the heading if it is gone.
  function returnFocus() {
    setTimeout(() => {
      const button = openedFrom.current
      if (button instanceof HTMLElement && button.isConnected) button.focus()
      else heading.current?.focus()
    })
  }

  return (
    <>
      <Card>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="-ml-2 flex items-center gap-1">
            <Button
              variant="icon"
              aria-label="Previous month"
              onClick={() => setMonth(addMonths(month, -1))}
            >
              <ChevronLeftIcon />
            </Button>
            <h1
              ref={heading}
              tabIndex={-1}
              aria-live="polite"
              className="min-w-40 text-center text-base font-semibold outline-none"
            >
              {formatMonth(month)}
            </h1>
            <Button
              variant="icon"
              aria-label="Next month"
              disabled={month >= monthOf(today())}
              onClick={() => setMonth(addMonths(month, 1))}
            >
              <ChevronRightIcon />
            </Button>
          </div>
          <Button variant="icon" asChild>
            <a href="#/settings" aria-label="Settings">
              <SettingsIcon />
            </a>
          </Button>
        </div>
        <div className="flex w-full flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-muted-foreground">Total spent</p>
            <p className="text-4xl font-semibold wrap-break-word tabular-nums">
              {formatAmount(total, profile.currency)}
            </p>
          </div>
          <AddExpense
            month={month}
            currency={profile.currency}
            onAdd={(expense) => {
              onChange([expense, ...expenses])
              setMonth(monthOf(expense.date))
            }}
          />
        </div>
      </Card>

      <List
        title="Expenses"
        rows={shown.map((expense) => ({
          id: expense.id,
          name: expense.note || expense.category,
          category: expense.note
            ? `${expense.category} · ${formatDay(expense.date)}`
            : formatDay(expense.date),
          amount: formatAmount(expense.amount, profile.currency),
        }))}
        onOpen={(row) => {
          openedFrom.current = document.activeElement
          setViewing(shown.find((expense) => expense.id === row.id))
        }}
        onRemove={(row) => {
          openedFrom.current = document.activeElement
          setRemoving(shown.find((expense) => expense.id === row.id))
        }}
        message={`No expenses in ${formatMonth(month)}`}
        hint="Expenses you add will show here"
      />

      <Dialog
        open={Boolean(viewing)}
        onOpenChange={() => {
          setViewing(undefined)
          returnFocus()
        }}
        title="Expense details"
        readOnly
      >
        {viewing && (
          <dl className="flex w-full flex-col gap-4">
            <Detail label="Amount">{formatAmount(viewing.amount, profile.currency)}</Detail>
            <Detail label="Category">{viewing.category}</Detail>
            <Detail label="Date">{formatDate(viewing.date)}</Detail>
            <Detail label="Note">{viewing.note || 'No note'}</Detail>
          </dl>
        )}
      </Dialog>

      <Dialog
        open={Boolean(removing)}
        onOpenChange={() => {
          setRemoving(undefined)
          returnFocus()
        }}
        title="Delete expense?"
        save="Delete"
        danger
        onSave={() => onChange(expenses.filter((expense) => expense.id !== removing?.id))}
      >
        {removing && (
          <p>
            This removes “{removing.note || removing.category}” (
            {formatAmount(removing.amount, profile.currency)}) from your expenses. You can’t undo it.
          </p>
        )}
      </Dialog>
    </>
  )
}
