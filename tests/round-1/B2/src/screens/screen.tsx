import type { ReactNode } from 'react'

type ScreenProps = {
  /** Names the screen, at the top. */
  title: string
  /** The buttons at the top right. Only one of them can be primary. */
  actions?: ReactNode
  /** The cards of the screen, from top to bottom. */
  children: ReactNode
}

// @elyx Design work/Agentic DS/screens/expense-list.elyx
/** The page around every screen: the subtle page color, one centered column, and a title with its actions. */
export function Screen({ title, actions, children }: ScreenProps) {
  return (
    <div className="flex min-h-svh flex-col items-center bg-muted p-4 text-foreground sm:p-16">
      <main className="flex w-full max-w-135 flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold">{title}</h1>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
        {children}
      </main>
    </div>
  )
}
