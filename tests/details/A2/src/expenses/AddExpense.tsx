import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, type Expense } from './account'
import { currencySymbol, formatDate, parseAmount, parseDate, today, type Currency } from './format'

type AddExpenseProps = { currency: Currency; onAdd: (expense: Expense) => void }

const emptyForm = () => ({ amount: '', category: '', date: formatDate(today()), note: '' })

export function AddExpense({ currency, onAdd }: AddExpenseProps) {
  const [form, setForm] = useState(emptyForm)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(form.amount)
  const date = parseDate(form.date)
  const inFuture = date !== undefined && date > today()

  const change = (changes: Partial<typeof form>) => setForm({ ...form, ...changes })

  function save() {
    if (amount === undefined || !form.category || date === undefined || inFuture) {
      setShowErrors(true)
      return false
    }
    onAdd({ id: crypto.randomUUID(), note: form.note.trim(), category: form.category, amount, date })
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      save="Add"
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
        prefix={currencySymbol(currency)}
        placeholder="0.00"
        autoComplete="off"
        value={form.amount}
        onChange={(event) => change({ amount: event.target.value })}
        error={showErrors && amount === undefined ? 'Enter an amount like 1,250.00' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={form.category}
        onValueChange={(category) => change({ category })}
        error={showErrors && !form.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        autoComplete="off"
        value={form.date}
        onChange={(event) => change({ date: event.target.value })}
        error={
          !showErrors
            ? undefined
            : date === undefined
              ? 'Enter a date like 26 Dec 2026'
              : inFuture
                ? 'Enter today or an earlier date'
                : undefined
        }
      />
      <Input
        label="Note (optional)"
        placeholder="What was it for?"
        autoComplete="off"
        value={form.note}
        onChange={(event) => change({ note: event.target.value })}
      />
    </Dialog>
  )
}
