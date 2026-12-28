// How each Elyx component is written in code, for `npm run check:design`.
// A new component gets one entry here. Hover, pressed and focus are done by the check itself.
import { XIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { Button } from '../../src/components/ui/button'
import { Card } from '../../src/components/ui/card'
import { Dialog } from '../../src/components/ui/dialog'
import { Input } from '../../src/components/ui/input'
import { Select } from '../../src/components/ui/select'

type Has = (word: string) => boolean

type Entry = {
  /**
   * Each Elyx layer, and the element that draws it. `''` is the component itself. When a name is
   * used twice, add the layer it sits in, such as `option-food/label`.
   */
  layers: Record<string, string> | ((has: Has) => Record<string, string>)
  /** Layers that only make a space between two elements in the code: the one above and the one below. */
  spaces?: Record<string, [string, string]>
  /** What to click and then hover before comparing, such as opening a list. */
  steps?: (has: Has) => { click?: string; hover?: string }
  /** The element to hover, press and focus. */
  target: string
  /** The code for an Elyx frame, from the words in its name, such as `button-primary-small`. */
  render: (has: Has) => ReactNode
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
  dialog: {
    layers: (has): Record<string, string> => ({
      '': has('overlay') ? '[data-slot=dialog-overlay]' : '[data-slot=dialog]',
      header: '[data-slot=dialog-header]',
      title: 'h2',
      close: '[data-slot=dialog-header] button',
      glyph: '[data-slot=dialog-header] svg',
      content: '[data-slot=dialog-content]',
      footer: '[data-slot=dialog-footer]',
      cancel: '[data-slot=dialog-footer] button:first-child',
      'cancel/label': '[data-slot=dialog-footer] button:first-child',
      save: '[data-slot=dialog-footer] button:last-child',
      'save/label': '[data-slot=dialog-footer] button:last-child',
    }),
    target: '[data-slot=button]',
    steps: () => ({ click: '#code [data-slot=button]' }),
    render: (has) => <Dialog trigger={<Button>Open</Button>} title="Title" danger={has('danger')} />,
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
  select: {
    layers: (has): Record<string, string> => {
      const [food, travel, bills, shopping] = [1, 2, 3, 4].map((n) => `[role=option]:nth-of-type(${n})`)
      if (has('option')) {
        const option = has('hover') ? travel : has('selected') ? food : bills
        return { '': option, label: `${option} > span`, tick: `${option} > svg` }
      }
      return {
        '': has('list') ? '[data-slot=select-list]' : '[data-slot=select]',
        label: 'label',
        field: '[role=combobox]',
        value: '[role=combobox] > span',
        chevron: '[role=combobox] > svg',
        help: 'p',
        list: '[data-slot=select-list]',
        'option-food': food,
        'option-food/label': `${food} > span`,
        'option-food/tick': `${food} > svg`,
        'option-travel': travel,
        'option-travel/label': `${travel} > span`,
        'option-bills': bills,
        'option-bills/label': `${bills} > span`,
        'option-shopping': shopping,
        'option-shopping/label': `${shopping} > span`,
      }
    },
    spaces: { dropdown: ['[role=combobox]', '[data-slot=select-list]'] },
    target: '[role=combobox]',
    // The design draws the list with Food selected and the pointer on Travel.
    steps: (has) =>
      has('open') || has('list') || has('option')
        ? { click: '[role=combobox]', hover: '[role=option]:nth-of-type(2)' }
        : {},
    render: (has) => {
      const isOpened = has('open') || has('list') || has('option')
      return (
        <Select
          label="Label"
          help="Help"
          error={has('error') ? 'Error' : undefined}
          options={['Food', 'Travel', 'Bills', 'Shopping']}
          defaultValue={isOpened || has('filled') ? 'Food' : undefined}
          size={has('small') ? 'small' : 'medium'}
          disabled={has('disabled')}
        />
      )
    },
  },
}
