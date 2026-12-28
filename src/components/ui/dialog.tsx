import * as React from "react"
import { XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type DialogProps = {
  /** The button that opens the dialog. Leave it out when you open it yourself with `open`. */
  trigger?: React.ReactElement
  /** Names the dialog, at the top. */
  title: string
  /** What goes between the title and the buttons, such as fields. Items stack from top to bottom. */
  children?: React.ReactNode
  /** The text on the button that closes the dialog without saving. */
  cancel?: string
  /** The text on the main button. */
  save?: string
  /** The main button can't be used yet. In a form, set it while all the fields are empty. */
  saveDisabled?: boolean
  /** Makes the main button red, for actions that can't be undone, such as deleting. Say what it does in `save`. */
  danger?: boolean
  /** Called when the main button is pressed. The dialog then closes, unless this returns `false`, such as when a field has an error. */
  onSave?: () => boolean | void
  /** Whether the dialog is open, when you control it yourself. */
  open?: boolean
  /** Called when the dialog opens or closes. */
  onOpenChange?: (open: boolean) => void
}

// Starts in the first field, so people can type right away. Without fields, Radix picks the close button.
function focusFirstField(event: Event) {
  const field = (event.currentTarget as HTMLElement).querySelector<HTMLElement>(
    ":is(input, textarea, [role=combobox]):not(:disabled)"
  )
  if (!field) return
  event.preventDefault()
  field.focus({ preventScroll: true })
}

// @elyx Design work/Agentic DS/controls/dialog.elyx
/**
 * Use Dialog for:
 *
 * - **A short flow** that creates or adds something, such as an expense. Not for a long flow.
 * - **A confirmation**, such as before deleting.
 *
 * Don't use it only to show information.
 *
 * The title, close icon, Cancel and main button are built in. The close icon, Cancel, Escape and a
 * click outside all close it without saving.
 */
function Dialog({
  trigger,
  title,
  children,
  cancel = "Cancel",
  save = "Save",
  saveDisabled = false,
  danger = false,
  onSave,
  open,
  onOpenChange,
}: DialogProps) {
  const [openInside, setOpenInside] = React.useState(false)

  function changeOpen(next: boolean) {
    setOpenInside(next)
    onOpenChange?.(next)
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    event.stopPropagation() // The page behind may have its own form.
    if (onSave?.() !== false) changeOpen(false)
  }

  return (
    <DialogPrimitive.Root open={open ?? openInside} onOpenChange={changeOpen}>
      {trigger && <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-slot="dialog-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center bg-(--background-overlay)"
        >
          <DialogPrimitive.Content asChild aria-describedby={undefined} onOpenAutoFocus={focusFirstField}>
            {/* On a small screen it gets narrower, and scrolls when it is too tall. The `!` is needed because Radix turns outlines off. */}
            <Card
              data-slot="dialog"
              className="max-h-[calc(100%-2rem)] w-120 max-w-[calc(100%-2rem)] gap-6 overflow-y-auto outline-1! -outline-offset-1 outline-(--border-default)! outline-solid!"
            >
              {/* A form, so Enter in a field saves. `contents` keeps it out of the layout. */}
              <form className="contents" noValidate onSubmit={submit}>
                <div data-slot="dialog-header" className="flex w-full items-center justify-between gap-4">
                  <DialogPrimitive.Title className="min-w-0 text-xl font-semibold text-(--text-primary)">
                    {title}
                  </DialogPrimitive.Title>
                  <DialogPrimitive.Close asChild>
                    <Button type="button" variant="icon" aria-label="Close">
                      <XIcon />
                    </Button>
                  </DialogPrimitive.Close>
                </div>
                <div data-slot="dialog-content" className="flex w-full flex-col items-start gap-4">
                  {children}
                </div>
                <div data-slot="dialog-footer" className="flex w-full items-center justify-end gap-2">
                  <DialogPrimitive.Close asChild>
                    <Button type="button" variant="secondary">
                      {cancel}
                    </Button>
                  </DialogPrimitive.Close>
                  <Button type="submit" variant={danger ? "danger" : "primary"} disabled={saveDisabled}>
                    {save}
                  </Button>
                </div>
              </form>
            </Card>
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { Dialog }
