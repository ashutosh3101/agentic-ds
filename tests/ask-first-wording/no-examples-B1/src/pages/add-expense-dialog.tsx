import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, formatDate, parseAmount, parseDate, type NewExpense } from '@/lib/expenses'

type AddExpenseDialogProps = {
  /** The date the form starts with, as `YYYY-MM-DD`. */
  today: string
  /** Called with the new expense when every field is right. */
  onAdd: (expense: NewExpense) => void
}

/**
 * The "Add expense" button and the form it opens. The date starts as today. Save stays disabled
 * until another field is filled in, then shows an error on each field that is missing or wrong.
 */
export function AddExpenseDialog({ today, onAdd }: AddExpenseDialogProps) {
  const empty = { amount: '', name: '', category: '', date: formatDate(today) }
  const [form, setForm] = useState(empty)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(form.amount)
  const name = form.name.trim()
  const date = parseDate(form.date)

  const set = (field: keyof typeof form) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }))

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      saveDisabled={!form.amount.trim() && !name && !form.category}
      onSave={() => {
        if (!amount || !name || !form.category || !date) {
          setShowErrors(true)
          return false
        }
        onAdd({ amount, name, category: form.category, date })
      }}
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
        onChange={(event) => set('amount')(event.target.value)}
        error={showErrors && !amount ? 'Enter an amount above zero, such as 250.00' : undefined}
      />
      <Input
        label="Name"
        placeholder="What was it for?"
        value={form.name}
        onChange={(event) => set('name')(event.target.value)}
        error={showErrors && !name ? 'Enter a name' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={form.category}
        onValueChange={set('category')}
        error={showErrors && !form.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder={formatDate(today)}
        value={form.date}
        onChange={(event) => set('date')(event.target.value)}
        error={showErrors && !date ? `Enter a date like ${formatDate(today)}` : undefined}
      />
    </Dialog>
  )
}
