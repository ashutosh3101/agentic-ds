import * as React from "react"
import { cn } from "cn"
import { PencilIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type ListRow = {
  id: string
  name: string
  category: string
  amount: string
}

type ListProps = {
  title: string
  filters?: React.ReactNode
  rows: ListRow[]
  onOpen?: (row: ListRow) => void
  onEdit?: (row: ListRow) => void
  onRemove?: (row: ListRow) => void
  message: string
  hint?: string
}

function List({ title, filters, rows, onOpen, onEdit, onRemove, message, hint }: ListProps) {
  const titleId = React.useId()
  const hasActions = Boolean(onEdit || onRemove)

  return (
    <Card data-slot="list" className="gap-1 p-3">
      <div
        data-slot="list-header"
        className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 p-2"
      >
        <h2 id={titleId} className="min-w-0 text-base font-semibold text-(--text-primary)">
          {title}
        </h2>
        {filters && (
          <div data-slot="list-filters" className="flex max-w-full items-center gap-2">
            {filters}
          </div>
        )}
      </div>

      {rows.length > 0 ? (
        <ul data-slot="list-rows" aria-labelledby={titleId} className="flex w-full flex-col items-start">
          {rows.map((row) => (
            <li
              key={row.id}
              data-slot="list-row"
              className={cn(
                "group relative flex w-full items-start justify-between gap-4 px-2 py-3 shadow-[inset_0_-1px_0_0_var(--border-default)] last:shadow-none",
                hasActions && "hover:items-center has-focus-visible:items-center [@media(hover:none)]:items-center"
              )}
            >
              <div data-slot="list-details" className="flex min-w-0 grow flex-col items-start">
                {onOpen ? (
                  // The button's ::after covers the row, so a click anywhere on it opens the row.
                  <button
                    type="button"
                    className="max-w-full cursor-pointer text-left text-sm font-medium wrap-break-word text-(--text-primary) outline-none group-hover:underline after:absolute after:inset-0 after:rounded-sm focus-visible:after:shadow-[inset_0_0_0_var(--stroke-focus-ring)_var(--border-focus)]"
                    onClick={() => onOpen(row)}
                  >
                    {row.name}
                  </button>
                ) : (
                  <p className="max-w-full text-sm font-medium wrap-break-word text-(--text-primary)">{row.name}</p>
                )}
                <p className="max-w-full text-xs wrap-break-word text-(--text-secondary)">{row.category}</p>
              </div>
              <p
                data-slot="list-amount"
                className={cn(
                  "shrink-0 text-right text-sm font-medium whitespace-nowrap text-(--text-primary)",
                  hasActions && "group-hover:sr-only group-has-focus-visible:sr-only"
                )}
              >
                {row.amount}
              </p>
              {hasActions && (
                <div
                  data-slot="list-actions"
                  className="sr-only flex shrink-0 items-center gap-2 group-hover:not-sr-only group-has-focus-visible:not-sr-only [@media(hover:none)]:not-sr-only"
                >
                  {onEdit && (
                    <Button variant="icon" className="relative z-10" aria-label={`Edit ${row.name}`} onClick={() => onEdit(row)}>
                      <PencilIcon />
                    </Button>
                  )}
                  {onRemove && (
                    <Button variant="icon" className="relative z-10" aria-label={`Remove ${row.name}`} onClick={() => onRemove(row)}>
                      <Trash2Icon />
                    </Button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div data-slot="list-empty" className="flex w-full flex-col items-center gap-1 px-2 py-12 text-center">
          <p className="text-sm font-medium text-(--text-primary)">{message}</p>
          {hint && <p className="text-xs text-(--text-secondary)">{hint}</p>}
        </div>
      )}
    </Card>
  )
}

export { List }
