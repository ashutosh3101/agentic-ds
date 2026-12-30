import { Dialog } from '@/components/ui/dialog'
import type { Expense } from './account'
import { formatAmount, formatDate, type Currency } from './format'

type ExpenseDetailsProps = {
  /** The expense to show. The dialog is closed without one. */
  expense?: Expense
  currency: Currency
  onClose: () => void
}

export function ExpenseDetails({ expense, currency, onClose }: ExpenseDetailsProps) {
  const details = expense && [
    ['Category', expense.category],
    ['Date', formatDate(expense.date)],
    ['Note', expense.note || 'No note'],
  ]

  return (
    <Dialog
      open={Boolean(expense)}
      onOpenChange={(open) => !open && onClose()}
      title="Expense details"
      hideFooter
    >
      {expense && (
        <>
          <p className="max-w-full text-3xl font-semibold wrap-break-word tabular-nums">
            {formatAmount(expense.amount, currency)}
          </p>
          <dl className="flex w-full flex-col gap-3">
            {details?.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-4">
                <dt className="shrink-0 text-(--text-secondary)">{label}</dt>
                <dd className="min-w-0 text-right font-medium wrap-break-word">{value}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Dialog>
  )
}
