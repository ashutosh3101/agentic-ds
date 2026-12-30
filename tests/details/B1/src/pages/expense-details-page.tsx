import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatAmount, formatDate, type Expense } from '@/lib/expenses'

type ExpenseDetailsPageProps = {
  /** The expense to show. */
  expense: Expense
}

/** Everything about one expense, with a way back to the list. */
export function ExpenseDetailsPage({ expense }: ExpenseDetailsPageProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex items-center gap-2">
        <Button variant="icon" aria-label="Back to expenses" asChild>
          <a href="#">
            <ArrowLeftIcon />
          </a>
        </Button>
        <h1 className="min-w-0 text-3xl font-semibold wrap-anywhere">{expense.name}</h1>
      </header>

      <Card>
        <dl className="flex w-full flex-col gap-4">
          <div className="flex flex-col gap-1">
            <dt className="font-medium text-muted-foreground">Amount</dt>
            <dd className="text-4xl font-light wrap-anywhere">{formatAmount(expense.amount)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-medium text-muted-foreground">Category</dt>
            <dd>{expense.category}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="font-medium text-muted-foreground">Date</dt>
            <dd>{formatDate(expense.date)}</dd>
          </div>
        </dl>
      </Card>
    </main>
  )
}
