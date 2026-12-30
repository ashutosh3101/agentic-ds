import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatAmount, formatDate, type Expense } from '@/lib/expenses'

type ExpenseDetailsPageProps = {
  /** The expense to show. Leave it out when it doesn't exist, such as after it was deleted. */
  expense?: Expense
}

/** Everything about one expense. Opens from its row on the expenses page. */
export function ExpenseDetailsPage({ expense }: ExpenseDetailsPageProps) {
  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="min-w-0 text-3xl font-semibold wrap-break-word">{expense?.name ?? 'Expense not found'}</h1>
          <Button variant="secondary" asChild>
            <a href="#/">Back to expenses</a>
          </Button>
        </header>

        <Card>
          {expense ? (
            <dl className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <dt className="font-medium text-muted-foreground">Amount</dt>
                <dd className="text-4xl font-light">{formatAmount(expense.amount)}</dd>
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
          ) : (
            <p className="text-muted-foreground">It may have been deleted.</p>
          )}
        </Card>
      </main>
    </div>
  )
}
