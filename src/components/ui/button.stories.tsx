import { ArrowRightIcon, PlusIcon } from 'lucide-react';
import { fn } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { Button } from './button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'outline', 'ghost', 'destructive', 'link'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'icon-xs', 'icon-sm', 'icon', 'icon-lg'],
    },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Button', onClick: fn() },
});

export const Default = meta.story({});

export const Secondary = meta.story({ args: { variant: 'secondary' } });

export const Outline = meta.story({ args: { variant: 'outline' } });

export const Ghost = meta.story({ args: { variant: 'ghost' } });

export const Destructive = meta.story({ args: { variant: 'destructive', children: 'Delete' } });

export const Link = meta.story({ args: { variant: 'link' } });

export const Disabled = meta.story({ args: { disabled: true } });

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="xs">Extra small</Button>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="default">Default</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
});

export const WithIcon = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args}>
        <PlusIcon data-icon="inline-start" /> New item
      </Button>
      <Button {...args} variant="outline">
        Continue <ArrowRightIcon data-icon="inline-end" />
      </Button>
      <Button {...args} size="icon" aria-label="Add">
        <PlusIcon />
      </Button>
    </div>
  ),
});
