import * as React from "react"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

type SelectProps = {
  /** Names the field, above it. Always needed, also when `hideLabel` hides it. */
  label: string
  /** Hides the label. Only when the field is never empty and its value makes clear what it is for. Screen readers still read it. */
  hideLabel?: boolean
  /** The choices in the list, in order. Each one is both the text shown and the value. */
  options: string[]
  /** Shown until something is chosen. */
  placeholder?: string
  /** A short hint below the field. */
  help?: string
  /** What is wrong and how to fix it. Turns the field red and replaces `help`. */
  error?: string
  /** Always `medium` in forms. `small` is for tight spaces, such as a time range on a card. The list matches. */
  size?: "medium" | "small"
  /** The option chosen at the start. To control the choice yourself, use `value` and `onValueChange`. */
  defaultValue?: string
  /** The chosen option, when you control it yourself. */
  value?: string
  /** Called with the new option when the choice changes. */
  onValueChange?: (value: string) => void
  /** The field can't be used yet. */
  disabled?: boolean
  /** The field's name when its form is sent. */
  name?: string
  /** For the width only. The field fills its container unless you set one, such as `w-fit`. */
  className?: string
}

// @elyx Design work/Agentic DS/controls/select.elyx
/**
 * Use Select in a form when the answer must be one option from a predefined list. To type text, use Input.
 *
 * The label, help text and list are built in, and so are the hover, focus, open and filled looks.
 */
function Select({
  label,
  hideLabel = false,
  options,
  placeholder = "Choose one",
  help,
  error,
  size = "medium",
  className,
  ...props
}: SelectProps) {
  const id = React.useId()
  const messageId = `${id}-message`
  const message = error || help
  const small = size === "small"

  return (
    <div
      data-slot="select"
      data-size={size}
      className={cn("flex w-full min-w-0 flex-col items-start gap-1", className)}
    >
      <label
        htmlFor={id}
        className={cn(
          "font-medium text-(--text-primary)",
          small ? "text-xs" : "text-sm",
          hideLabel && "sr-only"
        )}
      >
        {label}
      </label>
      <SelectPrimitive.Root {...props}>
        {/* The field. The border is an outline, drawn inside like in Elyx, so it takes no space from the padding. */}
        <SelectPrimitive.Trigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            "peer group flex w-full items-center justify-between gap-1 rounded-lg bg-(--background-surface) text-left outline-1 -outline-offset-1 outline-solid transition-[outline-color,box-shadow] duration-100",
            "focus-visible:shadow-[0_0_0_var(--stroke-focus-gap)_var(--background-surface),0_0_0_var(--stroke-focus-ring)_var(--border-focus)] data-[state=open]:shadow-[0_0_0_var(--stroke-focus-gap)_var(--background-surface),0_0_0_var(--stroke-focus-ring)_var(--border-focus)]",
            "disabled:cursor-not-allowed disabled:bg-(--background-disabled) disabled:outline-transparent",
            error
              ? "outline-(--border-danger)"
              : "outline-(--border-default) hover:outline-(--border-default-hover)",
            small ? "px-2 py-1 text-xs" : "px-3 py-2 text-sm"
          )}
        >
          <span className="truncate text-(--text-primary) group-enabled:group-data-placeholder:text-(--text-secondary) group-disabled:text-(--text-disabled)">
            <SelectPrimitive.Value placeholder={placeholder} />
          </span>
          <ChevronDownIcon className="size-4 shrink-0 text-(--text-secondary) group-disabled:text-(--text-disabled)" />
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          {/* The list, 4px below the field and at least as wide. The `!` is needed because Radix turns outlines off. */}
          <SelectPrimitive.Content
            data-slot="select-list"
            position="popper"
            align="start"
            sideOffset={4}
            className="z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) items-start rounded-lg bg-(--background-surface) p-1 outline-1! -outline-offset-1 outline-(--border-default)! outline-solid!"
          >
            <SelectPrimitive.Viewport className="w-full">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option}
                  value={option}
                  className={cn(
                    "flex w-full cursor-default items-center justify-between gap-2 rounded-sm bg-(--background-surface) whitespace-nowrap text-(--text-primary) outline-none select-none data-highlighted:bg-(--background-action-secondary-hover)",
                    small ? "p-1 text-xs" : "p-2 text-sm"
                  )}
                >
                  <SelectPrimitive.ItemText>{option}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator asChild>
                    <CheckIcon className="size-4 shrink-0" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      {message && (
        <p
          id={messageId}
          className={cn(
            "text-xs peer-data-[state=open]:invisible",
            error ? "text-(--text-danger)" : "text-(--text-secondary)"
          )}
        >
          {message}
        </p>
      )}
    </div>
  )
}

export { Select }
