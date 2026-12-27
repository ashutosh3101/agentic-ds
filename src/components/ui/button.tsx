import * as React from "react"
import { cva } from "class-variance-authority"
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

type ButtonProps = React.ComponentProps<"button"> & {
  /**
   * What kind of action it is. `default` is the primary button, for the main action.
   * `secondary` is for the actions beside it, `destructive` for deleting or removing.
   * `icon` holds a single icon and no text, and needs an `aria-label`.
   */
  variant?: "default" | "secondary" | "destructive" | "icon"
  /** `sm` is for tight spaces such as table rows and toolbars. Does nothing on `icon`, which has one size. */
  size?: "default" | "sm"
  /** Puts the button's look on its child instead, such as a link that goes to another page. */
  asChild?: boolean
}

// @elyx Design work/Agentic DS/controls/button.elyx
/**
 * Starts an action, such as saving, cancelling or deleting. Choose the variant by what the
 * action does, not by its color. The label is text only: icons go in the `icon` variant.
 */
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: ButtonProps) {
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
