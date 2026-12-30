import { useState } from 'react'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import type { Profile } from './account'
import { currencyFromLabel, currencyLabel, currencyLabels } from './format'

type SettingsPageProps = {
  profile: Profile
  onSave: (profile: Profile) => void
  onDeleteAccount: () => void
}

const confirmWord = 'DELETE'

export function SettingsPage({ profile, onSave, onDeleteAccount }: SettingsPageProps) {
  const [name, setName] = useState(profile.name)
  const [currency, setCurrency] = useState(profile.currency)
  const [saved, setSaved] = useState(false)
  const [confirmation, setConfirmation] = useState('')

  const changed = name.trim() !== profile.name || currency !== profile.currency

  function save(event: React.FormEvent) {
    event.preventDefault()
    if (!changed) return
    onSave({ name: name.trim(), currency })
    setName(name.trim())
    setSaved(true)
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-4 py-8 sm:py-12">
      <div className="-ml-2 flex items-center gap-2">
        <Button asChild variant="icon">
          <a href="#/" aria-label="Back to expenses">
            <ArrowLeftIcon />
          </a>
        </Button>
        <h1 className="text-3xl font-semibold">Settings</h1>
      </div>

      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        <form className="flex w-full flex-col items-start gap-4" onSubmit={save}>
          <Input
            label="Name"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setSaved(false)
            }}
          />
          <Select
            label="Currency"
            options={currencyLabels}
            value={currencyLabel(currency)}
            onValueChange={(label) => {
              setCurrency(currencyFromLabel(label))
              setSaved(false)
            }}
            help="Changes the symbol only. Your amounts stay the same."
          />
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={!changed}>
              Save changes
            </Button>
            <p role="status" className="text-sm text-(--text-secondary)">
              {saved && !changed && 'Saved'}
            </p>
          </div>
        </form>
      </Card>

      <Card>
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold">Delete account</h2>
          <p className="text-(--text-secondary)">Removes your profile and every expense, for good.</p>
        </div>
        <Dialog
          trigger={<Button variant="danger">Delete account</Button>}
          title="Delete account?"
          save="Delete account"
          danger
          saveDisabled={confirmation.trim() !== confirmWord}
          onSave={onDeleteAccount}
          onOpenChange={() => setConfirmation('')}
        >
          <p>This deletes your profile and all your expenses. You can’t undo it.</p>
          <Input
            label={`Type ${confirmWord} to confirm`}
            autoComplete="off"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
          />
        </Dialog>
      </Card>
    </main>
  )
}
