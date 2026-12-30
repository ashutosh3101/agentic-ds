import * as React from "react"
import { cn } from "cn"

type CardProps = Omit<React.ComponentProps<"div">, "children" | "className"> & {
  /** What goes inside the card. Anything fits: text, inputs, buttons. */
  children?: React.ReactNode
  /** Leave out to stack the content in a column. `flex-row justify-between` puts it side by side. */
  className?: string
}

// @elyx Design work/Agentic DS/controls/card.elyx#card
/**
 * Groups content that belongs together, such as one section of a settings page. It has no border,
 * so place it on the subtle page color, `bg-muted`, or its edges disappear. Don't put a card
 * inside a card.
 */
function Card({ className, ...props }: CardProps) {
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
