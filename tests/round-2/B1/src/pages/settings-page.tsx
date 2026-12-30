import { useState, type FormEvent } from 'react'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import type { Profile } from '@/lib/expenses'

type SettingsPageProps = {
  /** The saved profile, which the form starts with. */
  profile: Profile
  /** Called with the new profile when both fields are right. */
  onSave: (profile: Profile) => void
  /** Called after the person confirms. */
  onDeleteAccount: () => void
}

/** The person's profile, and deleting their account. */
export function SettingsPage({ profile, onSave, onDeleteAccount }: SettingsPageProps) {
  const [form, setForm] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const name = form.name.trim()
  const email = form.email.trim()
  const emailWorks = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const unchanged = name === profile.name && email === profile.email

  function change(changes: Partial<Profile>) {
    setForm((current) => ({ ...current, ...changes }))
    setSaved(false)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name || !emailWorks) {
      setShowErrors(true)
      return
    }
    onSave({ name, email })
    setForm({ name, email })
    setShowErrors(false)
    setSaved(true)
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <header className="flex items-center gap-2">
        <Button variant="icon" aria-label="Back to expenses" asChild>
          <a href="#">
            <ArrowLeftIcon />
          </a>
        </Button>
        <h1 className="text-3xl font-semibold">Settings</h1>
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
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(event) => change({ email: event.target.value })}
            error={showErrors && !emailWorks ? 'Enter an email like you@example.com' : undefined}
          />
          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" disabled={(!name && !email) || unchanged}>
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
          <p className="text-muted-foreground">Removes your profile and all your expenses for good.</p>
        </div>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onSave={onDeleteAccount}
        >
          <p>This deletes your profile and every expense you have added. You can’t undo it.</p>
        </Dialog>
      </Card>
    </main>
  )
}
