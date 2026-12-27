import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// The raised look is a 1.5px edge under the button, in --edge.
// Pressing moves the button down 1px and shrinks the edge. Focus swaps the edge for a ring.
const raised =
  "border border-transparent shadow-[0_1.5px_0_0_var(--edge)] active:translate-y-px not-focus-visible:active:shadow-[0_0.5px_0_0_var(--edge)] disabled:shadow-none"

const filledDisabled =
  "disabled:bg-(--background-disabled) disabled:text-(--text-disabled)"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,box-shadow,translate] duration-100 outline-none select-none focus-visible:shadow-[0_0_0_var(--stroke-focus-gap)_var(--background-surface),0_0_0_var(--stroke-focus-ring)_var(--border-focus)] disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: [
          raised,
          filledDisabled,
          "bg-(--background-action-primary) text-(--text-on-action-primary) [--edge:var(--border-primary)] hover:bg-(--background-action-primary-hover) hover:[--edge:var(--border-primary-hover)]",
        ],
        secondary: [
          raised,
          "border-(--border-default) bg-(--background-action-secondary) text-(--text-on-action-secondary) [--edge:var(--border-default)] hover:bg-(--background-action-secondary-hover) disabled:text-(--text-disabled)",
        ],
        destructive: [
          raised,
          filledDisabled,
          "bg-(--background-action-danger) text-(--text-on-action-danger) [--edge:var(--border-danger)] hover:bg-(--background-action-danger-hover) hover:[--edge:var(--border-danger-hover)]",
        ],
        // A single icon, no label. Always 32px, so `size` does not apply. Needs an aria-label.
        icon: "text-(--text-secondary) hover:bg-(--background-action-secondary-hover) hover:text-(--text-primary) disabled:text-(--text-disabled)",
      },
      size: {
        default: "",
        sm: "",
      },
    },
    compoundVariants: [
      // Padding is the design's value minus the 1px border.
      {
        variant: ["default", "secondary", "destructive"],
        size: "default",
        class: "px-[calc(--spacing(3)-1px)] py-[calc(--spacing(2)-1px)] text-sm",
      },
      {
        variant: ["default", "secondary", "destructive"],
        size: "sm",
        class: "px-[calc(--spacing(2)-1px)] py-[calc(--spacing(1)-1px)] text-xs",
      },
      { variant: "icon", class: "rounded-sm p-2" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// @elyx Design work/Agentic DS/controls/button.elyx
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
