import { useState, type FormEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import type { Profile } from '@/lib/expenses'
import { Screen } from '@/screens/screen'

type SettingsScreenProps = {
  /** The saved profile. Empty texts when nothing is filled in yet. */
  profile: Profile
  /** Called with the new profile when it is saved. */
  onSave: (profile: Profile) => void
  /** Called after people confirm that they want to delete their account. */
  onDeleteAccount: () => void
}

/** The profile form, and deleting the account. Deleting asks first. */
export function SettingsScreen({ profile, onSave, onDeleteAccount }: SettingsScreenProps) {
  const [fields, setFields] = useState(profile)
  const [showErrors, setShowErrors] = useState(false)
  const [saved, setSaved] = useState(false)

  const name = fields.name.trim()
  const email = fields.email.trim()
  const emailWorks = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const allEmpty = !fields.name && !fields.email
  const unchanged = fields.name === profile.name && fields.email === profile.email

  function change(next: Partial<Profile>) {
    setFields((current) => ({ ...current, ...next }))
    setSaved(false)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!name || !emailWorks) {
      setShowErrors(true)
      return
    }
    setFields({ name, email })
    setShowErrors(false)
    setSaved(true)
    onSave({ name, email })
  }

  return (
    <Screen
      title="Settings"
      actions={
        <Button variant="secondary" asChild>
          <a href="#/">Back to expenses</a>
        </Button>
      }
    >
      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        <form className="contents" noValidate onSubmit={submit}>
          <Input
            label="Name"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => change({ name: event.target.value })}
            error={showErrors && !name ? 'Enter your name' : undefined}
          />
          <Input
            label="Email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={(event) => change({ email: event.target.value })}
            error={showErrors && !emailWorks ? 'Enter an email, such as you@example.com' : undefined}
          />
          <div className="flex items-center gap-4">
            <Button type="submit" disabled={allEmpty || unchanged}>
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
        <p>This deletes your profile and all your expenses. You can’t undo it.</p>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onSave={onDeleteAccount}
        >
          <p>Your profile and every expense, in all months, will be deleted. You can’t undo it.</p>
        </Dialog>
      </Card>
    </Screen>
  )
}
