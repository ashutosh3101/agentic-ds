import { CheckIcon } from 'lucide-react';

import preview from '../../../.storybook/preview';
import { Badge } from './badge';

const meta = preview.meta({
  title: 'Components/Badge',
  component: Badge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
  },
  args: { children: 'Badge' },
});

export const Default = meta.story({});

export const Secondary = meta.story({ args: { variant: 'secondary' } });

export const Destructive = meta.story({ args: { variant: 'destructive', children: 'Overdue' } });

export const Outline = meta.story({ args: { variant: 'outline' } });

export const Ghost = meta.story({ args: { variant: 'ghost' } });

export const WithIcon = meta.story({
  args: {
    children: (
      <>
        <CheckIcon data-icon="inline-start" /> Verified
      </>
    ),
  },
});

export const AllVariants = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
});
