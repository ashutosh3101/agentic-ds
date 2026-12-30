import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Screen } from '@/screens/screen'

type AccountDeletedScreenProps = {
  /** Called when people want to begin again with an empty account. */
  onStartAgain: () => void
}

/** Shows once, right after an account is deleted. */
export function AccountDeletedScreen({ onStartAgain }: AccountDeletedScreenProps) {
  return (
    <Screen title="Account deleted">
      <Card>
        <p>Your profile and all your expenses are gone.</p>
        <Button onClick={onStartAgain}>Start again</Button>
      </Card>
    </Screen>
  )
}
