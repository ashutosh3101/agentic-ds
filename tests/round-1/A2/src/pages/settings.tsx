import { useState, type FormEvent } from 'react'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { deleteAccount, saveProfile, useAccount, type Profile } from '@/lib/account'
import { currencies, type Currency } from '@/lib/format'

const currencyLabel = (currency: Currency) => `${currency} (${currencies[currency].symbol})`
const currencyCodes = Object.keys(currencies) as Currency[]

function ProfileForm({ profile }: { profile: Profile }) {
  const [form, setForm] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const email = form.email.trim()
  const emailError = email && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter an email, such as you@example.com' : undefined

  function change(values: Partial<Profile>) {
    setForm({ ...form, ...values })
    setSaved(false)
  }

  function save(event: FormEvent) {
    event.preventDefault()
    setShowErrors(true)
    if (emailError) return
    const next = { ...form, name: form.name.trim(), email }
    saveProfile(next)
    setForm(next)
    setSaved(true)
  }

  return (
    <Card>
      <h2 className="text-base font-semibold">Profile</h2>
      <form noValidate onSubmit={save} className="flex w-full flex-col items-start gap-4">
        <Input
          label="Name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => change({ name: event.target.value })}
        />
        <Input
          label="Email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(event) => change({ email: event.target.value })}
          error={showErrors ? emailError : undefined}
        />
        <Select
          label="Currency"
          options={currencyCodes.map(currencyLabel)}
          value={currencyLabel(form.currency)}
          onValueChange={(label) => change({ currency: currencyCodes.find((code) => currencyLabel(code) === label) })}
          help="Changes the symbol only. Amounts are not converted."
        />
        <div className="flex items-center gap-3">
          <Button type="submit">Save changes</Button>
          <p role="status" className="text-muted-foreground">
            {saved && 'Saved'}
          </p>
        </div>
      </form>
    </Card>
  )
}

export function SettingsPage({ onDeleted }: { onDeleted: () => void }) {
  const { profile } = useAccount()

  return (
    <>
      <header className="flex items-center gap-2">
        <Button variant="icon" asChild>
          <a href="#/" aria-label="Back to expenses">
            <ArrowLeftIcon />
          </a>
        </Button>
        <h1 className="text-3xl font-semibold">Settings</h1>
      </header>

      <ProfileForm profile={profile} />

      <Card>
        <div className="space-y-1">
          <h2 className="text-base font-semibold">Delete account</h2>
          <p className="text-muted-foreground">Removes your profile and every expense. You can’t undo it.</p>
        </div>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onSave={() => {
            deleteAccount()
            onDeleted()
          }}
        >
          <p>This removes your profile and every expense, in all months. You can’t undo it.</p>
        </Dialog>
      </Card>
    </>
  )
}
