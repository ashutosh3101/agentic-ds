import { useState } from 'react'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { currencies, type Account, type Currency, type Profile } from '@/lib/expenses'

const currencyCodes = Object.keys(currencies) as Currency[]
const currencyLabel = (code: Currency) => `${code} (${currencies[code].symbol})`

export function SettingsPage({
  account: { profile, expenses },
  onSave,
  onDelete,
}: {
  account: Account
  onSave: (profile: Profile) => void
  onDelete: () => void
}) {
  const [form, setForm] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const next = { ...form, name: form.name.trim(), email: form.email.trim() }
  const validEmail = /^\S+@\S+\.\S+$/.test(next.email)
  const changed =
    form.name !== profile.name || form.email !== profile.email || form.currency !== profile.currency

  function change(part: Partial<Profile>) {
    setForm({ ...form, ...part })
    setSaved(false)
  }

  function submit(event: React.FormEvent) {
    event.preventDefault()
    setShowErrors(true)
    if (!next.name || !validEmail) return
    onSave(next)
    setForm(next)
    setShowErrors(false)
    setSaved(true)
  }

  return (
    <>
      <Button variant="secondary" size="small" className="gap-1 self-start" asChild>
        <a href="#/">
          <ArrowLeftIcon />
          Expenses
        </a>
      </Button>
      <h1 className="text-3xl font-semibold">Settings</h1>

      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        <form noValidate onSubmit={submit} className="flex w-full flex-col items-start gap-4">
          <Input
            label="Name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => change({ name: event.target.value })}
            error={showErrors && !next.name ? 'Enter your name' : undefined}
          />
          <Input
            label="Email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => change({ email: event.target.value })}
            error={showErrors && !validEmail ? 'Enter an email, like you@example.com' : undefined}
          />
          <Select
            label="Currency"
            options={currencyCodes.map(currencyLabel)}
            value={currencyLabel(form.currency)}
            onValueChange={(label) =>
              change({ currency: currencyCodes.find((code) => currencyLabel(code) === label) })
            }
            help="Changes the symbol only. Amounts aren’t converted."
          />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={!changed}>
              Save changes
            </Button>
            <p role="status" className="text-muted-foreground">
              {saved && 'Changes saved'}
            </p>
          </div>
        </form>
      </Card>

      <Card>
        <h2 className="text-base font-semibold">Delete account</h2>
        <p>This deletes your profile and every expense, in all months. You can’t undo it.</p>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onSave={onDelete}
        >
          <p>
            This deletes your profile
            {expenses.length > 0 &&
              ` and ${expenses.length} ${expenses.length === 1 ? 'expense' : 'expenses'}`}
            . You can’t undo it.
          </p>
        </Dialog>
      </Card>
    </>
  )
}
