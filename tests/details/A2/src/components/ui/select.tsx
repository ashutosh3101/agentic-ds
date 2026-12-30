import * as React from "react"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

type SelectProps = {
  label: string
  hideLabel?: boolean
  options: string[]
  placeholder?: string
  help?: string
  error?: string
  size?: "medium" | "small"
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  name?: string
  className?: string
}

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
