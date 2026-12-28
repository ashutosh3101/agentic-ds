// How each Elyx component is written in code, for `npm run check:design`.
// A new component gets one entry here. Hover, pressed and focus are done by the check itself.
import { XIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { Button } from '../../src/components/ui/button'
import { Card } from '../../src/components/ui/card'
import { Input } from '../../src/components/ui/input'

type Entry = {
  /** Each Elyx layer, and the element that draws it. `''` is the component itself. */
  layers: Record<string, string>
  /** The element to hover, press and focus. */
  target: string
  /** The code for an Elyx frame, from the words in its name, such as `button-primary-small`. */
  render: (has: (word: string) => boolean) => ReactNode
}

export const components: Record<string, Entry> = {
  button: {
    layers: { '': '[data-slot=button]', label: '[data-slot=button]', glyph: 'svg' },
    target: '[data-slot=button]',
    render: (has) => {
      const variant = (['primary', 'secondary', 'danger', 'icon'] as const).find(has)
      return (
        <Button variant={variant} size={has('small') ? 'small' : 'medium'} disabled={has('disabled')}>
          {variant === 'icon' ? <XIcon /> : 'Label'}
        </Button>
      )
    },
  },
  card: {
    layers: { '': '[data-slot=card]' },
    target: '[data-slot=card]',
    render: () => <Card>Content</Card>,
  },
  input: {
    layers: {
      '': '[data-slot=input]',
      label: 'label',
      field: '[data-slot=input] > div',
      prefix: 'span',
      value: 'input',
      help: 'p',
    },
    target: 'input',
    render: (has) => {
      const props: ComponentProps<typeof Input> = {
        label: 'Label',
        help: 'Help',
        placeholder: 'Placeholder',
        variant: has('amount') ? 'amount' : 'text',
        size: has('small') ? 'small' : 'medium',
        disabled: has('disabled'),
      }
      if (has('filled') || has('error')) props.defaultValue = 'Value'
      if (has('error')) props.error = 'Error'
      return <Input {...props} />
    },
  },
}
