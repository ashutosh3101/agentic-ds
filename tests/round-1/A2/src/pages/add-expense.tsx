import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { addExpense, categories } from '@/lib/account'
import { currencies, formatDate, parseAmount, parseDate, today, type Currency } from '@/lib/format'

const blank = () => ({ amount: '', category: '', date: formatDate(today()), note: '' })

type AddExpenseProps = {
  currency: Currency
  /** Called with the expense's date, such as `2026-12-26`. */
  onAdded: (date: string) => void
}

export function AddExpense({ currency, onAdded }: AddExpenseProps) {
  const [form, setForm] = useState(blank)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(form.amount)
  const date = parseDate(form.date)
  const note = form.note.trim()
  const change = (values: Partial<typeof form>) => setForm({ ...form, ...values })

  function save() {
    if (!amount || !form.category || !date || !note) {
      setShowErrors(true)
      return false
    }
    addExpense({ amount, category: form.category, date, note })
    onAdded(date)
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      onSave={save}
      onOpenChange={() => {
        setForm(blank())
        setShowErrors(false)
      }}
    >
      <Input
        variant="amount"
        label="Amount"
        prefix={currencies[currency].symbol}
        placeholder="0.00"
        autoComplete="off"
        value={form.amount}
        onChange={(event) => change({ amount: event.target.value })}
        error={showErrors && !amount ? 'Enter an amount, such as 1,250.00' : undefined}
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
        error={showErrors && !date ? 'Enter a date, such as 26 Dec 2026' : undefined}
      />
      <Input
        label="Note"
        placeholder="What was it for?"
        autoComplete="off"
        value={form.note}
        onChange={(event) => change({ note: event.target.value })}
        error={showErrors && !note ? 'Enter what it was for' : undefined}
      />
    </Dialog>
  )
}
