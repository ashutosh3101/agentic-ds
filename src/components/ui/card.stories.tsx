import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  // Card has no border, so the preview behind it uses the subtle page color.
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="flex w-135 max-w-full flex-col gap-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

/** The card at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: { children: 'Anything can go in here' },
  argTypes: {
    children: { control: 'text' },
    className: { control: false },
  },
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ComponentProps<typeof Card> }) =>
          `<Card>${args.children}</Card>`,
      },
    },
  },
});

/**
 * How to arrange what's inside. The text here only names the layouts.
 *
 * - **Column:** the normal layout, for most content, such as a form. Items stack from top to bottom.
 * - **Row:** two things side by side, such as a total and its filter.
 */
export const Layout = meta.story({
  render: () => (
    <>
      <Card>
        <p>Column</p>
        <p>Second item</p>
      </Card>
      <Card className="flex-row justify-between">
        <p>Row</p>
        <p>Second item</p>
      </Card>
    </>
  ),
  parameters: { controls: { disable: true } },
});

/**
 * Real cards, in the same order as the layouts above.
 *
 * - **Profile:** a short form, in a column.
 * - **Total spent:** a number and its filter, in a row.
 */
export const Examples = meta.story({
  render: () => (
    <>
      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        <div className="flex w-full flex-col gap-1">
          <label htmlFor="card-name" className="font-medium">
            Name
          </label>
          <Input id="card-name" defaultValue="Asha Rao" />
          <p className="text-xs text-muted-foreground">Shown on your reports</p>
        </div>
        <Button>Save changes</Button>
      </Card>
      <Card className="flex-row justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-muted-foreground">Total spent</p>
          <p className="text-4xl font-light">₹ 78,000.00</p>
        </div>
        <Select defaultValue="all">
          <SelectTrigger size="sm" aria-label="Period">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All time</SelectItem>
            <SelectItem value="month">This month</SelectItem>
          </SelectContent>
        </Select>
      </Card>
    </>
  ),
  parameters: { controls: { disable: true } },
});
