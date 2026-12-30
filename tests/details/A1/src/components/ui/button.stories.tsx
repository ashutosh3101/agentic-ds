import { XIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { expect } from 'storybook/test';

import { Button } from '@/components/ui/button';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex items-center gap-4">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

function playgroundCode({ variant, size, disabled, children }: ComponentProps<typeof Button>) {
  const isIcon = variant === 'icon';
  const props = [
    ` variant="${variant}"`,
    isIcon ? ' aria-label="Close"' : size === 'small' && ' size="small"',
    disabled && ' disabled',
  ];
  const tag = `<Button${props.filter(Boolean).join('')}>`;

  return isIcon ? `${tag}\n  <XIcon />\n</Button>` : `${tag}${children}</Button>`;
}

export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: { variant: 'primary', size: 'medium', children: 'Save changes', disabled: false },
  argTypes: {
    children: { control: 'text', if: { arg: 'variant', neq: 'icon' } },
    size: { if: { arg: 'variant', neq: 'icon' } },
    asChild: { control: false },
  },
  decorators: [
    (Story, { args }) =>
      args.variant === 'icon' ? <Story args={{ ...args, 'aria-label': 'Close', children: <XIcon /> }} /> : <Story />,
  ],
  parameters: {
    docs: {
      source: {
        type: 'auto',
        transform: (_code: string, { args }: { args: ComponentProps<typeof Button> }) => playgroundCode(args),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button');
    let clicks = 0;
    button.addEventListener('click', () => clicks++);

    await userEvent.click(button);
    button.blur();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter>}');
    await expect(button).toHaveAttribute('data-pressed');
    await userEvent.keyboard('{/Enter}');
    await expect(button).not.toHaveAttribute('data-pressed');
    await userEvent.keyboard(' ');
    await expect(clicks).toBe(3);

    button.blur();
  },
});


export const Variant = meta.story({
  render: () => (
    <>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="icon" aria-label="Close">
        <XIcon />
      </Button>
    </>
  ),
  parameters: { controls: { disable: true } },
});

export const Size = meta.story({
  render: () => (
    <>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
    </>
  ),
  parameters: { controls: { disable: true } },
});

export const State = meta.story({
  render: () => <Button disabled>Disabled</Button>,
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
});
