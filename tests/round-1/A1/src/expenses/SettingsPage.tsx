import { useState, type FormEvent } from 'react'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { currencyOptions, type Currency } from './format'
import type { Account, Profile } from './use-account'

type SettingsPageProps = {
  account: Account
  onSaveProfile: (profile: Profile) => boolean
  onDeleteAccount: () => boolean
}

export function SettingsPage({ account, onSaveProfile, onDeleteAccount }: SettingsPageProps) {
  const [profile, setProfile] = useState(account.profile)
  const [showErrors, setShowErrors] = useState(false)
  const [status, setStatus] = useState<'saved' | 'failed'>()
  const [deleteFailed, setDeleteFailed] = useState(false)

  const name = profile.name.trim()
  const email = profile.email.trim()
  const emailValid = email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  function change(changes: Partial<Profile>) {
    setProfile((current) => ({ ...current, ...changes }))
    setStatus(undefined)
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const valid = name !== '' && emailValid
    setShowErrors(!valid)
    if (valid) setStatus(onSaveProfile({ ...profile, name, email }) ? 'saved' : 'failed')
  }

  function deleteAccount() {
    const deleted = onDeleteAccount()
    setDeleteFailed(!deleted)
    return deleted
  }

  return (
    <>
      <header className="flex items-center gap-2">
        <Button asChild variant="icon">
          <a href="#/" aria-label="Back to expenses">
            <ArrowLeftIcon />
          </a>
        </Button>
        <h1 className="text-3xl font-semibold">Settings</h1>
      </header>

      <Card>
        <form className="contents" noValidate onSubmit={submit}>
          <h2 className="text-base font-semibold">Profile</h2>
          <Input
            label="Name"
            autoComplete="name"
            maxLength={80}
            value={profile.name}
            onChange={(event) => change({ name: event.target.value })}
            error={showErrors && !name ? 'Enter your name' : undefined}
          />
          <Input
            label="Email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={profile.email}
            onChange={(event) => change({ email: event.target.value })}
            help="Optional"
            error={showErrors && !emailValid ? 'Enter an email like you@example.com' : undefined}
          />
          <Select
            label="Currency"
            options={currencyOptions}
            value={profile.currency}
            onValueChange={(value) => change({ currency: value as Currency })}
            help="Changes the symbol only. Amounts aren’t converted."
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Save changes</Button>
            <p role="status" className={status === 'failed' ? 'text-(--text-danger)' : 'text-muted-foreground'}>
              {status === 'saved' && 'Saved'}
              {status === 'failed' && 'Your browser couldn’t save your profile. Try again.'}
            </p>
          </div>
        </form>
      </Card>

      <Card>
        <div>
          <h2 className="text-base font-semibold">Delete account</h2>
          <p className="text-muted-foreground">Permanently deletes your profile and every expense.</p>
        </div>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          onOpenChange={() => setDeleteFailed(false)}
          onSave={deleteAccount}
        >
          <p>This deletes your profile and all your expenses, in every month. You can’t undo it.</p>
          {deleteFailed && (
            <p role="alert" className="text-(--text-danger)">
              Your browser couldn’t delete your account. Try again.
            </p>
          )}
        </Dialog>
      </Card>
    </>
  )
}
