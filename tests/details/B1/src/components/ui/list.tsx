import * as React from "react"
import { cn } from "cn"
import { PencilIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type ListRow = {
  /** Tells the rows apart. Never shown. */
  id: string
  /** What the row is about, such as "Burger". */
  name: string
  /** The smaller text below the name, such as "Food". */
  category: string
  /** The amount on the right, written the way it should show, such as "₹ 900.00". */
  amount: string
  /** Where pressing the row goes, such as the expense's own page. Leave it out when there is nothing to open. */
  href?: string
}

type ListProps = {
  /** Names the list, at the top. */
  title: string
  /** Small Selects at the top right, with `hideLabel` and `className="w-fit"`. Leave them out while there is nothing to filter. */
  filters?: React.ReactNode
  /** The rows, in order: `{ id, name, category, amount, href }`. With an empty list, `message` and `hint` show instead. */
  rows: ListRow[]
  /** Called with the row when its edit icon is pressed. Leave it out to have no edit icon. */
  onEdit?: (row: ListRow) => void
  /** Called with the row when its remove icon is pressed. Leave it out to have no remove icon. */
  onRemove?: (row: ListRow) => void
  /** Shown when there are no rows. Say what is missing, such as "No expenses yet". */
  message: string
  /** The smaller text below `message`. Say what will show here, or what to do. */
  hint?: string
}

/**
 * Use List to show items of the same type on a page, such as expenses.
 *
 * It sits on its own card, so don't put it inside a Card, and place it on the subtle page color, `bg-muted`.
 *
 * The title, lines between rows and empty look are built in. Pointing at a row, or tabbing to it,
 * swaps its amount for the edit and remove icons. On touch screens both always show.
 *
 * Give the rows an `href` when each item has a page with its details. The whole row then opens it,
 * apart from the edit and remove icons.
 */
function List({ title, filters, rows, onEdit, onRemove, message, hint }: ListProps) {
  const titleId = React.useId()
  const hasActions = Boolean(onEdit || onRemove)

  return (
    <Card data-slot="list" className="gap-1 p-3">
      {/* On a small screen the filters move below the title when they don't fit beside it. */}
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
            // The line is drawn inside the row, so it takes no space from the padding.
            <li
              key={row.id}
              data-slot="list-row"
              className={cn(
                "group relative flex w-full items-start justify-between gap-4 px-2 py-3 shadow-[inset_0_-1px_0_0_var(--border-default)] last:shadow-none",
                hasActions && "hover:items-center has-focus-visible:items-center [@media(hover:none)]:items-center",
                // The hover color sits behind the text and stops above the line.
                row.href &&
                  "isolate before:absolute before:inset-x-0 before:top-0 before:bottom-px before:-z-10 before:rounded-sm hover:before:bg-accent"
              )}
            >
              <div data-slot="list-details" className="flex min-w-0 grow flex-col items-start">
                <p className="max-w-full text-sm font-medium wrap-break-word text-(--text-primary)">
                  {row.href ? (
                    // `after` stretches the link over the whole row.
                    <a
                      href={row.href}
                      className="outline-none after:absolute after:inset-0 after:rounded-sm focus-visible:after:shadow-[inset_0_0_0_var(--stroke-focus-ring)_var(--border-focus)]"
                    >
                      {row.name}
                    </a>
                  ) : (
                    row.name
                  )}
                </p>
                <p className="max-w-full text-xs wrap-break-word text-(--text-secondary)">{row.category}</p>
              </div>
              {/* `sr-only` hides the amount and icons from view only, so screen readers and the Tab key still find them. */}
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
                // `z-10` keeps the icons above the row's link, so they can still be pressed.
                <div
                  data-slot="list-actions"
                  className="sr-only z-10 flex shrink-0 items-center gap-2 group-hover:not-sr-only group-has-focus-visible:not-sr-only [@media(hover:none)]:not-sr-only"
                >
                  {onEdit && (
                    <Button variant="icon" aria-label={`Edit ${row.name}`} onClick={() => onEdit(row)}>
                      <PencilIcon />
                    </Button>
                  )}
                  {onRemove && (
                    <Button variant="icon" aria-label={`Remove ${row.name}`} onClick={() => onRemove(row)}>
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
