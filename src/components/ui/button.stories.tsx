import { XIcon } from 'lucide-react';
import { expect, fn } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { Button } from './button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'secondary', 'destructive', 'icon'] },
    size: { control: 'select', options: ['default', 'sm'] },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Save changes', onClick: fn() },
});

export const Primary = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Cancel' } });

export const Danger = meta.story({ args: { variant: 'destructive', children: 'Delete' } });

export const Icon = meta.story({
  args: { variant: 'icon', 'aria-label': 'Close', children: <XIcon /> },
});

export const Small = meta.story({ args: { size: 'sm' } });

export const SmallSecondary = meta.story({
  args: { variant: 'secondary', size: 'sm', children: 'Cancel' },
});

export const SmallDanger = meta.story({
  args: { variant: 'destructive', size: 'sm', children: 'Delete' },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
});

/** Reach the button with Tab, then press it with Enter and Space. */
export const Keyboard = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

const rows = [
  { label: 'Primary, medium', variant: 'default', size: 'default', text: 'Primary' },
  { label: 'Primary, small', variant: 'default', size: 'sm', text: 'Primary' },
  { label: 'Secondary, medium', variant: 'secondary', size: 'default', text: 'Secondary' },
  { label: 'Secondary, small', variant: 'secondary', size: 'sm', text: 'Secondary' },
  { label: 'Danger, medium', variant: 'destructive', size: 'default', text: 'Delete' },
  { label: 'Danger, small', variant: 'destructive', size: 'sm', text: 'Delete' },
  { label: 'Icon', variant: 'icon', size: 'default', text: <XIcon /> },
] as const;

const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];

/** Every variant, size and state, laid out like the Button sheet in Elyx. */
export const AllStates = meta.story({
  parameters: {
    pseudo: {
      hover: ['.state-hover', '.state-pressed'],
      active: '.state-pressed',
      focusVisible: '.state-focus',
    },
  },
  render: () => (
    <table className="text-left text-xs text-muted-foreground">
      <thead>
        <tr>
          <td />
          {states.map((state) => (
            <th key={state} scope="col" className="px-4 pb-3 font-normal">
              {state}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, variant, size, text }) => (
          <tr key={label}>
            <th scope="row" className="pr-8 font-normal whitespace-nowrap">
              {label}
            </th>
            {states.map((state) => (
              <td key={state} className="px-4 py-3">
                <Button
                  variant={variant}
                  size={size}
                  aria-label={variant === 'icon' ? 'Close' : undefined}
                  disabled={state === 'Disabled'}
                  className={`state-${state.toLowerCase()}`}
                >
                  {text}
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
});
