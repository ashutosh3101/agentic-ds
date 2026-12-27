import * as React from "react"
import { cn } from "cn"

// A plain container. The screen decides what goes inside and how it's laid out:
// content stacks in a column, or pass `flex-row justify-between` for a row.
// It has no border, so place it on `bg-muted`, not on `bg-background`.
// @elyx Design work/Agentic DS/controls/card.elyx#card
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "flex flex-col items-start gap-4 rounded-2xl bg-card p-6 text-sm text-card-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Card }
