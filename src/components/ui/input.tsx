import * as React from "react"
import { cn } from "cn"

type InputProps = Omit<
  React.ComponentProps<"input">,
  "size" | "prefix" | "type" | "placeholder" | "defaultValue" | "disabled" | "className"
> & {
  /** What the field is for. `text` is for names, notes and other text. `amount` is for money. */
  variant?: "text" | "amount"
  /** Names the field, above it. Always needed. Keep it to a word or two, such as "Amount". */
  label: string
  /** A short hint below the field. Leave it out when the label is enough. */
  help?: string
  /**
   * What is wrong and how to fix it, such as "Enter an amount above zero". Turns the field red and
   * replaces `help`. Leave it out when nothing is wrong.
   */
  error?: string
  /** The currency symbol before the value. Only on the `amount` variant. */
  prefix?: string
  /** `small` is for tight spaces such as filters and toolbars. Don't mix sizes in one form. */
  size?: "medium" | "small"
  /** An example or a question, shown while the field is empty. Never use it instead of `label`. */
  placeholder?: string
  /** The text the field starts with. To control the text yourself, use `value` and `onChange`. */
  defaultValue?: string
  /** The field can't be filled in yet. Make it clear nearby why. */
  disabled?: boolean
  /** For the width only. The field fills its container unless you set one, such as `max-w-xs`. */
  className?: string
}

// @elyx Design work/Agentic DS/controls/input.elyx
/**
 * A field for typing one line of text, with its label and help text built in, so never add those
 * yourself. To pick from a list, use Select. Hover, focus and filled looks are built in too.
 */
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
      {/* The field. The border is an outline, drawn inside like in Elyx, so it takes no space from the padding. */}
      <div
        // Clicking the prefix or the padding also starts typing.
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
          // The number keypad on phones.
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
