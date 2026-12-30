import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import type { Profile } from '@/lib/expenses'

type SettingsPageProps = {
  /** The saved profile. */
  profile: Profile
  /** Called with the new profile when both fields are right. */
  onSave: (profile: Profile) => void
  /** Called after people confirm. */
  onDeleteAccount: () => void
}

/** Where people change their profile and delete their account. */
export function SettingsPage({ profile, onSave, onDeleteAccount }: SettingsPageProps) {
  const [form, setForm] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const name = form.name.trim()
  const email = form.email.trim()
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const isEmpty = !name && !email
  const isUnchanged = name === profile.name && email === profile.email

  function change(next: Partial<Profile>) {
    setForm({ ...form, ...next })
    setSaved(false)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const valid = Boolean(name) && validEmail
    setShowErrors(!valid)
    if (!valid) return
    setForm({ name, email })
    onSave({ name, email })
    setSaved(true)
  }

  return (
    <div className="min-h-svh bg-muted text-foreground">
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold">Settings</h1>
          <Button variant="secondary" asChild>
            <a href="#/">Back to expenses</a>
          </Button>
        </header>

        <Card>
          <h2 className="text-base font-semibold">Profile</h2>
          {/* `contents` keeps the form out of the card's layout. */}
          <form className="contents" noValidate onSubmit={submit}>
            <Input
              label="Name"
              autoComplete="name"
              value={form.name}
              onChange={(event) => change({ name: event.target.value })}
              error={showErrors && !name ? 'Enter your name' : undefined}
            />
            <Input
              label="Email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(event) => change({ email: event.target.value })}
              error={showErrors && !validEmail ? 'Enter an email, such as you@example.com' : undefined}
            />
            <div className="flex items-center gap-3">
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
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold">Delete account</h2>
            <p className="text-muted-foreground">Removes your profile and all your expenses.</p>
          </div>
          <Dialog
            trigger={<Button variant="danger">Delete account</Button>}
            title="Delete account?"
            save="Delete account"
            danger
            onSave={onDeleteAccount}
          >
            <p>This deletes your profile and all your expenses, in every month. You can’t undo it.</p>
          </Dialog>
        </Card>
      </main>
    </div>
  )
}
