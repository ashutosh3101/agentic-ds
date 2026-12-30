import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

type AccountDeletedPageProps = {
  /** Called when the person wants a new, empty account. */
  onStartAgain: () => void
}

/** What shows after the account is deleted, with a way to start again from nothing. */
export function AccountDeletedPage({ onStartAgain }: AccountDeletedPageProps) {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <Card>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">Your account is deleted</h1>
          <p className="text-muted-foreground">Your profile and expenses are gone.</p>
        </div>
        <Button onClick={onStartAgain}>Start again</Button>
      </Card>
    </main>
  )
}
