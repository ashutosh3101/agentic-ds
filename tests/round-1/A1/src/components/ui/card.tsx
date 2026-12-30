import * as React from "react"
import { cn } from "cn"

type CardProps = Omit<React.ComponentProps<"div">, "children" | "className"> & {
  children?: React.ReactNode
  className?: string
}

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
