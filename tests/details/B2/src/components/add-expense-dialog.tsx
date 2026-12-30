import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, formatDate, parseAmount, parseDate, type Expense } from '@/lib/expenses'

type AddExpenseDialogProps = {
  /** The date the form starts with, as `YYYY-MM-DD`. */
  today: string
  /** Called with the new expense when every field is right. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
}

/** The "Add expense" button and the short form it opens. Every field is mandatory. */
export function AddExpenseDialog({ today, onAdd }: AddExpenseDialogProps) {
  const empty = { amount: '', name: '', category: '', date: formatDate(today) }
  const [form, setForm] = useState(empty)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(form.amount)
  const name = form.name.trim()
  const date = parseDate(form.date)

  function save() {
    if (!amount || !name || !form.category || !date) {
      setShowErrors(true)
      return false
    }
    onAdd({ amount, name, category: form.category, date })
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      // The date is filled in for people, so it doesn't count as something they entered.
      saveDisabled={!form.amount.trim() && !name && !form.category}
      onSave={save}
      onOpenChange={() => {
        setForm(empty)
        setShowErrors(false)
      }}
    >
      <Input
        variant="amount"
        label="Amount"
        placeholder="0.00"
        value={form.amount}
        onChange={(event) => setForm({ ...form, amount: event.target.value })}
        error={showErrors && !amount ? 'Enter an amount above zero, such as 250.00' : undefined}
      />
      <Input
        label="Name"
        placeholder="What was it for?"
        value={form.name}
        onChange={(event) => setForm({ ...form, name: event.target.value })}
        error={showErrors && !name ? 'Enter what it was for' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={form.category}
        onValueChange={(category) => setForm((current) => ({ ...current, category }))}
        error={showErrors && !form.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder={formatDate(today)}
        value={form.date}
        onChange={(event) => setForm({ ...form, date: event.target.value })}
        error={showErrors && !date ? `Enter a date, such as ${formatDate(today)}` : undefined}
      />
    </Dialog>
  )
}
