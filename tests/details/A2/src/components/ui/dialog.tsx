import * as React from "react"
import { XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type DialogProps = {
  trigger?: React.ReactElement
  title: string
  children?: React.ReactNode
  cancel?: string
  save?: string
  saveDisabled?: boolean
  danger?: boolean
  hideFooter?: boolean
  onSave?: () => boolean | void
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function focusFirstField(event: Event) {
  const field = (event.currentTarget as HTMLElement).querySelector<HTMLElement>(
    ":is(input, textarea, [role=combobox]):not(:disabled)"
  )
  if (!field) return
  event.preventDefault()
  field.focus({ preventScroll: true })
}

function Dialog({
  trigger,
  title,
  children,
  cancel = "Cancel",
  save = "Save",
  saveDisabled = false,
  danger = false,
  hideFooter = false,
  onSave,
  open,
  onOpenChange,
}: DialogProps) {
  const [openInside, setOpenInside] = React.useState(false)
  const openerRef = React.useRef<Element | null>(null)

  function changeOpen(next: boolean) {
    setOpenInside(next)
    onOpenChange?.(next)
  }

  function handleOpenFocus(event: Event) {
    openerRef.current = document.activeElement
    focusFirstField(event)
  }

  /** Radix returns focus to the trigger. Without one, return it to whatever opened the dialog. */
  function handleCloseFocus(event: Event) {
    if (trigger) return
    event.preventDefault()
    if (openerRef.current instanceof HTMLElement) openerRef.current.focus({ preventScroll: true })
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    event.stopPropagation()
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
          <DialogPrimitive.Content
            asChild
            aria-describedby={undefined}
            onOpenAutoFocus={handleOpenFocus}
            onCloseAutoFocus={handleCloseFocus}
          >
            <Card
              data-slot="dialog"
              className="max-h-[calc(100%-2rem)] w-120 max-w-[calc(100%-2rem)] gap-6 overflow-y-auto outline-1! -outline-offset-1 outline-(--border-default)! outline-solid!"
            >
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
                {!hideFooter && (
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
                )}
              </form>
            </Card>
          </DialogPrimitive.Content>
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { Dialog }
