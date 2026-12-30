import { useEffect, useState } from 'react'

function read<T>(key: string, initial: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : initial
  } catch {
    return initial
  }
}

/** `useState` that is also kept in this browser, so it is still there after a reload. */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState(() => read(key, initial))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}
