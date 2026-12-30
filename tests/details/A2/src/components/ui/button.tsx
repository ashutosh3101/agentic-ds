import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const raised =
  "shadow-[0_1.5px_0_0_var(--edge)] active:translate-y-px data-pressed:translate-y-px not-focus-visible:active:shadow-[0_0.5px_0_0_var(--edge)] disabled:shadow-none"

const filledDisabled =
  "disabled:bg-(--background-disabled) disabled:text-(--text-disabled)"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,box-shadow,translate] duration-100 outline-none select-none focus-visible:shadow-[0_0_0_var(--stroke-focus-gap)_var(--background-surface),0_0_0_var(--stroke-focus-ring)_var(--border-focus)] disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: [
          raised,
          filledDisabled,
          "bg-(--background-action-primary) text-(--text-on-action-primary) [--edge:var(--border-primary)] hover:bg-(--background-action-primary-hover) hover:[--edge:var(--border-primary-hover)]",
        ],
        secondary: [
          raised,
          "outline-1 -outline-offset-1 outline-(--border-default) outline-solid bg-(--background-action-secondary) text-(--text-on-action-secondary) [--edge:var(--border-default)] hover:bg-(--background-action-secondary-hover) disabled:text-(--text-disabled)",
        ],
        danger: [
          raised,
          filledDisabled,
          "bg-(--background-action-danger) text-(--text-on-action-danger) [--edge:var(--border-danger)] hover:bg-(--background-action-danger-hover) hover:[--edge:var(--border-danger-hover)]",
        ],
        icon: "text-(--text-secondary) hover:bg-(--background-action-secondary-hover) hover:text-(--text-primary) disabled:text-(--text-disabled)",
      },
      size: {
        medium: "",
        small: "",
      },
    },
    compoundVariants: [
      {
        variant: ["primary", "secondary", "danger"],
        size: "medium",
        class: "px-3 py-2 text-sm",
      },
      {
        variant: ["primary", "secondary", "danger"],
        size: "small",
        class: "px-2 py-1 text-xs",
      },
      { variant: "icon", class: "rounded-sm p-2" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "medium",
    },
  }
)

type ButtonProps = Omit<React.ComponentProps<"button">, "children" | "disabled"> & {
  variant?: "primary" | "secondary" | "danger" | "icon"
  size?: "medium" | "small"
  children?: React.ReactNode
  disabled?: boolean
  asChild?: boolean
}

function showPressedOnEnter(event: React.KeyboardEvent<HTMLButtonElement>) {
  if (event.key !== "Enter" || event.repeat) return
  const button = event.currentTarget
  button.setAttribute("data-pressed", "")
  window.addEventListener("keyup", () => button.removeAttribute("data-pressed"), { once: true })
}

function Button({
  className,
  variant = "primary",
  size = "medium",
  asChild = false,
  onKeyDown,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      onKeyDown={(event) => {
        showPressedOnEnter(event)
        onKeyDown?.(event)
      }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
