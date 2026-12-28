import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// The raised look is a 1.5px edge under the button, in --edge.
// Pressing moves the button down 1px and shrinks the edge. Focus swaps the edge for a ring.
const raised =
  "border border-transparent shadow-[0_1.5px_0_0_var(--edge)] active:translate-y-px data-pressed:translate-y-px not-focus-visible:active:shadow-[0_0.5px_0_0_var(--edge)] disabled:shadow-none"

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
          "border-(--border-default) bg-(--background-action-secondary) text-(--text-on-action-secondary) [--edge:var(--border-default)] hover:bg-(--background-action-secondary-hover) disabled:text-(--text-disabled)",
        ],
        danger: [
          raised,
          filledDisabled,
          "bg-(--background-action-danger) text-(--text-on-action-danger) [--edge:var(--border-danger)] hover:bg-(--background-action-danger-hover) hover:[--edge:var(--border-danger-hover)]",
        ],
        // A single icon, no label. Always 32px, so `size` does not apply. Needs an aria-label.
        icon: "text-(--text-secondary) hover:bg-(--background-action-secondary-hover) hover:text-(--text-primary) disabled:text-(--text-disabled)",
      },
      size: {
        medium: "",
        small: "",
      },
    },
    compoundVariants: [
      // Padding is the design's value minus the 1px border.
      {
        variant: ["primary", "secondary", "danger"],
        size: "medium",
        class: "px-[calc(--spacing(3)-1px)] py-[calc(--spacing(2)-1px)] text-sm",
      },
      {
        variant: ["primary", "secondary", "danger"],
        size: "small",
        class: "px-[calc(--spacing(2)-1px)] py-[calc(--spacing(1)-1px)] text-xs",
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
  /**
   * What kind of button it is. `primary` is for the main action, `secondary` for the actions
   * beside it, `danger` for deleting or removing. `icon` holds one icon and no text.
   */
  variant?: "primary" | "secondary" | "danger" | "icon"
  /**
   * `small` is for tight spaces such as table rows and toolbars. Don't mix sizes in one group.
   * Does nothing on `icon`, which has one size.
   */
  size?: "medium" | "small"
  /** What goes inside the button: the label, or one icon when the variant is `icon`. */
  children?: React.ReactNode
  /** The action can't be used yet. Make it clear nearby what is missing. */
  disabled?: boolean
  /** Puts the button's look on its child instead, such as a link that goes to another page. */
  asChild?: boolean
}

// Browsers only show the pressed look for Space, so this adds it for Enter, until the key is let go.
// It listens on the window because pressing can move focus away, such as into a dialog.
function showPressedOnEnter(event: React.KeyboardEvent<HTMLButtonElement>) {
  if (event.key !== "Enter" || event.repeat) return
  const button = event.currentTarget
  button.setAttribute("data-pressed", "")
  window.addEventListener("keyup", () => button.removeAttribute("data-pressed"), { once: true })
}

// @elyx Design work/Agentic DS/controls/button.elyx
/**
 * Starts an action, such as saving, cancelling or deleting. Choose the variant by what the
 * action does, not by its color. The label is text only: icons go in the `icon` variant.
 * Hover, pressed and focus looks are built in, so never style them yourself.
 */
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
