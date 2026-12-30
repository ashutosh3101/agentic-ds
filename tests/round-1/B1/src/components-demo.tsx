import { useEffect, useState } from 'react'
import { MoonIcon, SunIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { List } from '@/components/ui/list'

const expenses = [
  { id: '1', name: 'Burger', category: 'Food', amount: '₹ 900.00' },
  { id: '2', name: 'Metro card', category: 'Travel', amount: '₹ 500.00' },
  { id: '3', name: 'Electricity', category: 'Bills', amount: '₹ 2,340.00' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  )
}

export default function ComponentsDemo() {
  const [dark, setDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <main className="mx-auto max-w-3xl space-y-10 px-6 py-12">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold">Agentic DS</h1>
            <p className="text-sm text-muted-foreground">
              One example of each component, using the Agentic DS tokens.
            </p>
          </div>
          <Button
            variant="icon"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDark((d) => !d)}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </Button>
        </header>

        <Section title="Button">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Delete</Button>
        </Section>

        <Section title="Input">
          <Input label="Email" className="max-w-xs" placeholder="you@example.com" />
        </Section>

        <Section title="Select">
          <Select label="Category" options={['Food', 'Travel', 'Bills', 'Shopping']} className="max-w-xs" />
        </Section>

        <Section title="Checkbox">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox defaultChecked />
            Accept terms and conditions
          </label>
        </Section>

        <Section title="Badge">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </Section>

        <Section title="Card">
          <div className="w-full bg-muted p-6">
            <Card>
              <h3 className="text-base font-semibold">Profile</h3>
              <p>Your name and currency, shown on your reports.</p>
              <Button size="small">Save changes</Button>
            </Card>
          </div>
        </Section>

        <Section title="Dialog">
          <Dialog trigger={<Button variant="secondary">Open dialog</Button>} title="Add expense">
            <Input variant="amount" label="Amount" placeholder="0.00" />
            <Input label="Note" placeholder="What was it for?" />
          </Dialog>
        </Section>

        <Section title="List">
          <div className="w-full bg-muted p-6">
            <List title="Expenses" rows={expenses} message="No expenses yet" />
          </div>
        </Section>
      </main>
    </div>
  )
}
