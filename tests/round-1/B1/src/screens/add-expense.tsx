import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, formatDate, parseAmount, parseDate, toIsoDate, type Expense } from '@/lib/expenses'

type AddExpenseProps = {
  /** The date the form starts with. */
  today?: Date
  /** Called with the new expense when the form is saved without errors. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
}

/** The "Add expense" button and its form. The date starts as today, and the note is optional. */
export function AddExpense({ today, onAdd }: AddExpenseProps) {
  const emptyForm = () => ({
    amount: '',
    category: '',
    date: formatDate(toIsoDate(today ?? new Date())),
    note: '',
  })
  const [form, setForm] = useState(emptyForm)
  const [showErrors, setShowErrors] = useState(false)

  const change = (field: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }))

  const amount = parseAmount(form.amount)
  const date = parseDate(form.date)

  function save() {
    if (!amount || !form.category || !date) {
      setShowErrors(true)
      return false
    }
    onAdd({ amount, category: form.category, date, note: form.note.trim() })
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      // The date fills itself in, so it doesn't count as something the person entered.
      saveDisabled={!form.amount.trim() && !form.category && !form.note.trim()}
      onSave={save}
      onOpenChange={() => {
        setForm(emptyForm())
        setShowErrors(false)
      }}
    >
      <Input
        variant="amount"
        label="Amount"
        placeholder="0.00"
        value={form.amount}
        onChange={(event) => change('amount')(event.target.value)}
        error={showErrors && !amount ? 'Enter an amount above zero, such as 250.00' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={form.category}
        onValueChange={change('category')}
        error={showErrors && !form.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder="26 Dec 2026"
        value={form.date}
        onChange={(event) => change('date')(event.target.value)}
        error={showErrors && !date ? 'Enter a date, such as 26 Dec 2026' : undefined}
      />
      <Input
        label="Note"
        placeholder="What was it for?"
        value={form.note}
        onChange={(event) => change('note')(event.target.value)}
      />
    </Dialog>
  )
}
