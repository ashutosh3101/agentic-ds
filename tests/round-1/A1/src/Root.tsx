import { useSyncExternalStore } from 'react'

import App from './App.tsx'
import { ExpensesApp } from './expenses/ExpensesApp.tsx'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** #/ is the expenses app, #/settings its settings, and #/components the component demo. */
export function Root() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)

  if (hash === '#/components') return <App />
  return <ExpensesApp page={hash === '#/settings' ? 'settings' : 'expenses'} />
}
