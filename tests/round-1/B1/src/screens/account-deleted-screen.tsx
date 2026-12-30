import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type AccountDeletedScreenProps = {
  /** Called to start again with an empty account. */
  onCreateAccount: () => void
}

/** What is left after the account is deleted. */
export function AccountDeletedScreen({ onCreateAccount }: AccountDeletedScreenProps) {
  return (
    <Card>
      <h1 className="text-xl font-semibold">Account deleted</h1>
      <p>Your profile and all your expenses are gone.</p>
      <Button onClick={onCreateAccount}>Create new account</Button>
    </Card>
  )
}
