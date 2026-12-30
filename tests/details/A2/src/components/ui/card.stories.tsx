import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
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
        type: 'auto',
        transform: (_code: string, { args }: { args: ComponentProps<typeof Card> }) =>
          `<Card>${args.children}</Card>`,
      },
    },
  },
});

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

export const Examples = meta.story({
  render: () => (
    <>
      <Card>
        <h2 className="text-base font-semibold">Profile</h2>
        <Input label="Name" help="Shown on your reports" defaultValue="Asha Rao" />
        <Button>Save changes</Button>
      </Card>
      <Card className="flex-row justify-between">
        <div className="flex flex-col gap-1">
          <p className="font-medium text-muted-foreground">Total spent</p>
          <p className="text-4xl font-light">₹ 78,000.00</p>
        </div>
        <Select
          label="Period"
          hideLabel
          size="small"
          options={['All time', 'This month']}
          defaultValue="All time"
          className="w-fit"
        />
      </Card>
    </>
  ),
  parameters: { controls: { disable: true } },
});
