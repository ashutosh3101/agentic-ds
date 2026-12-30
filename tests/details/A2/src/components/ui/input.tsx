import * as React from "react"
import { cn } from "cn"

type InputProps = Omit<
  React.ComponentProps<"input">,
  "size" | "prefix" | "type" | "placeholder" | "defaultValue" | "disabled" | "className"
> & {
  variant?: "text" | "amount"
  label: string
  help?: string
  error?: string
  prefix?: string
  size?: "medium" | "small"
  placeholder?: string
  defaultValue?: string
  disabled?: boolean
  className?: string
}

function Input({
  variant = "text",
  label,
  help,
  error,
  prefix = "₹",
  size = "medium",
  id,
  className,
  ...props
}: InputProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const message = error || help
  const small = size === "small"
  const amount = variant === "amount"

  return (
    <div
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn("flex w-full min-w-0 flex-col items-start gap-1", className)}
    >
      <label
        htmlFor={inputId}
        className={cn("font-medium text-(--text-primary)", small ? "text-xs" : "text-sm")}
      >
        {label}
      </label>
      <div
        onClick={(event) => event.currentTarget.querySelector("input")?.focus()}
        className={cn(
          "flex w-full cursor-text items-center gap-1 rounded-lg outline-1 -outline-offset-1 outline-solid bg-(--background-surface) text-(--text-secondary) transition-[outline-color,box-shadow] duration-100",
          "focus-within:shadow-[0_0_0_var(--stroke-focus-gap)_var(--background-surface),0_0_0_var(--stroke-focus-ring)_var(--border-focus)]",
          "has-disabled:cursor-not-allowed has-disabled:outline-transparent has-disabled:bg-(--background-disabled) has-disabled:text-(--text-disabled)",
          error ? "outline-(--border-danger)" : "outline-(--border-default) hover:outline-(--border-default-hover)",
          small
            ? "px-2 py-1 text-xs"
            : "px-3 py-2 text-sm"
        )}
      >
        {amount && prefix && <span className="shrink-0 select-none">{prefix}</span>}
        <input
          inputMode={amount ? "decimal" : undefined}
          {...props}
          id={inputId}
          type="text"
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={cn(message && messageId, props["aria-describedby"]) || undefined}
          className="w-full min-w-0 bg-transparent text-(--text-primary) outline-none placeholder:text-(--text-secondary) placeholder:opacity-100 disabled:cursor-not-allowed disabled:text-(--text-disabled) disabled:placeholder:text-(--text-disabled)"
        />
      </div>
      {message && (
        <p
          id={messageId}
          className={cn("text-xs", error ? "text-(--text-danger)" : "text-(--text-secondary)")}
        >
          {message}
        </p>
      )}
    </div>
  )
}

export { Input }
