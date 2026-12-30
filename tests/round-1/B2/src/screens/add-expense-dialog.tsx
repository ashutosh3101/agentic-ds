import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, formatDate, getToday, parseAmount, parseDate, type Expense } from '@/lib/expenses'

type AddExpenseDialogProps = {
  /** Called with the new expense when it is saved. */
  onAdd: (expense: Omit<Expense, 'id'>) => void
  /** The date the form starts with, such as "2026-12-26". Leave it out to use the real one. */
  today?: string
}

/** The "Add expense" button, and the short form it opens. The date starts as today. */
export function AddExpenseDialog({ onAdd, today = getToday() }: AddExpenseDialogProps) {
  const empty = { amount: '', category: '', date: formatDate(today), note: '' }
  const [fields, setFields] = useState(empty)
  const [showErrors, setShowErrors] = useState(false)

  const amount = parseAmount(fields.amount)
  const date = parseDate(fields.date)
  const note = fields.note.trim()
  // The date is filled in for people, so on its own it doesn't count as filled.
  const untouched = !fields.amount && !fields.category && !fields.note && (!fields.date || fields.date === empty.date)

  const set = (change: Partial<typeof fields>) => setFields((current) => ({ ...current, ...change }))

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      saveDisabled={untouched}
      onSave={() => {
        if (!amount || !fields.category || !date || !note) {
          setShowErrors(true)
          return false
        }
        onAdd({ amount, category: fields.category, date, note })
      }}
      onOpenChange={() => {
        setFields(empty)
        setShowErrors(false)
      }}
    >
      <Input
        variant="amount"
        label="Amount"
        placeholder="0.00"
        value={fields.amount}
        onChange={(event) => set({ amount: event.target.value })}
        error={showErrors && !amount ? 'Enter an amount above zero, such as 250.00' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={fields.category}
        onValueChange={(category) => set({ category })}
        error={showErrors && !fields.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder={empty.date}
        value={fields.date}
        onChange={(event) => set({ date: event.target.value })}
        error={showErrors && !date ? `Enter a date, such as ${empty.date}` : undefined}
      />
      <Input
        label="Note"
        placeholder="What was it for?"
        value={fields.note}
        onChange={(event) => set({ note: event.target.value })}
        error={showErrors && !note ? 'Enter what it was for' : undefined}
      />
    </Dialog>
  )
}
