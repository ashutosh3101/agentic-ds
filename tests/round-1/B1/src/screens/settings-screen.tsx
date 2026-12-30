import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import type { Profile } from '@/lib/expenses'

type SettingsScreenProps = {
  /** The saved profile. */
  profile: Profile
  /** Called with the new profile when it is saved without errors. */
  onSaveProfile: (profile: Profile) => void
  /** Called after the person confirms. */
  onDeleteAccount: () => void
}

/** The person's profile, and a way to delete the account. */
export function SettingsScreen({ profile, onSaveProfile, onDeleteAccount }: SettingsScreenProps) {
  const [form, setForm] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const name = form.name.trim()
  const email = form.email.trim()
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const isEmpty = !name && !email
  const isUnchanged = name === profile.name && email === profile.email

  function change(field: keyof Profile, value: string) {
    setForm((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  function save(event: React.FormEvent) {
    event.preventDefault()
    if (isEmpty || isUnchanged) return
    const isValid = Boolean(name) && isEmailValid
    setShowErrors(!isValid)
    if (!isValid) return
    onSaveProfile({ name, email })
    setForm({ name, email })
    setSaved(true)
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Settings</h1>
        <Button variant="secondary" asChild>
          <a href="#/">Back to expenses</a>
        </Button>
      </header>

      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        {/* `contents` keeps the form out of the layout, so the card spaces the fields. */}
        <form className="contents" noValidate onSubmit={save}>
          <Input
            label="Name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => change('name', event.target.value)}
            error={showErrors && !name ? 'Enter your name' : undefined}
          />
          <Input
            label="Email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => change('email', event.target.value)}
            error={showErrors && !isEmailValid ? 'Enter an email, such as you@example.com' : undefined}
          />
          <div className="flex items-center gap-4">
            <Button type="submit" disabled={isEmpty || isUnchanged}>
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
        <p>This deletes your profile and all your expenses, from every month.</p>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onSave={onDeleteAccount}
        >
          <p>This deletes your profile and all your expenses. You can’t undo it.</p>
        </Dialog>
      </Card>
    </div>
  )
}
