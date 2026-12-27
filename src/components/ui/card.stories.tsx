import preview from '../../../.storybook/preview';
import { Button } from './button';
import { Card } from './card';
import { Input } from './input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

const meta = preview.meta({
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    // Card has no border, so it needs the subtle page color behind it.
    (Story) => (
      <div data-surface="subtle" className="w-155 max-w-full p-10">
        <Story />
      </div>
    ),
  ],
});

export const ContentInAColumn = meta.story({
  render: (args) => (
    <Card {...args}>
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
  ),
});

export const ContentInARow = meta.story({
  render: (args) => (
    <Card {...args} className="flex-row justify-between">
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
  ),
});
