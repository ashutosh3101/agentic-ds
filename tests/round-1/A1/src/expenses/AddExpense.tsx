import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { categories, currencySymbol, parseAmount, parseDateField, toDateField, today, type Currency } from './format'
import type { Expense } from './use-account'

type AddExpenseProps = {
  currency: Currency
  onAdd: (expense: Omit<Expense, 'id'>) => boolean
}

const blank = () => ({ amount: '', name: '', category: '', date: toDateField(today()) })

export function AddExpense({ currency, onAdd }: AddExpenseProps) {
  const [fields, setFields] = useState(blank)
  const [showErrors, setShowErrors] = useState(false)
  const [failed, setFailed] = useState(false)

  const amount = parseAmount(fields.amount)
  const name = fields.name.trim()
  const date = parseDateField(fields.date)

  function set(field: keyof typeof fields, value: string) {
    setFields((current) => ({ ...current, [field]: value }))
  }

  function reset() {
    setFields(blank())
    setShowErrors(false)
    setFailed(false)
  }

  function save() {
    if (!amount || !name || !fields.category || !date) {
      setShowErrors(true)
      return false
    }
    const saved = onAdd({ amount, name, category: fields.category, date })
    setFailed(!saved)
    return saved
  }

  return (
    <Dialog
      trigger={<Button>Add expense</Button>}
      title="Add expense"
      onOpenChange={(open) => open && reset()}
      onSave={save}
    >
      <Input
        variant="amount"
        label="Amount"
        prefix={currencySymbol(currency)}
        placeholder="0.00"
        value={fields.amount}
        onChange={(event) => set('amount', event.target.value)}
        error={showErrors && !amount ? 'Enter an amount, like 250 or 99.50' : undefined}
      />
      <Input
        label="Name"
        placeholder="What was it for?"
        maxLength={80}
        value={fields.name}
        onChange={(event) => set('name', event.target.value)}
        error={showErrors && !name ? 'Enter a name' : undefined}
      />
      <Select
        label="Category"
        options={categories}
        value={fields.category}
        onValueChange={(value) => set('category', value)}
        error={showErrors && !fields.category ? 'Choose a category' : undefined}
      />
      <Input
        label="Date"
        placeholder="DD/MM/YYYY"
        help="DD/MM/YYYY"
        value={fields.date}
        onChange={(event) => set('date', event.target.value)}
        error={showErrors && !date ? 'Enter a real date as DD/MM/YYYY' : undefined}
      />
      {failed && (
        <p role="alert" className="text-(--text-danger)">
          Your browser couldn’t save this expense. Free up some storage and try again.
        </p>
      )}
    </Dialog>
  )
}
