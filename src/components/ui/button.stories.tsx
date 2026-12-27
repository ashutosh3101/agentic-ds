import type { ComponentProps } from 'react';
import { XIcon } from 'lucide-react';
import { expect, fn } from 'storybook/test';

import preview from '../../../.storybook/preview';
import { Button } from './button';

const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];

const mediumAndSmall = [
  { label: 'Medium', size: 'default' },
  { label: 'Small', size: 'sm' },
] as const;

const oneSize = [{ label: 'One size', size: 'default' }] as const;

/** One kind of button: a row for each size, a column for each state. */
function StateGrid({
  sizes = mediumAndSmall,
  ...button
}: ComponentProps<typeof Button> & {
  sizes?: typeof mediumAndSmall | typeof oneSize;
}) {
  return (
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
        {sizes.map(({ label, size }) => (
          <tr key={label}>
            <th scope="row" className="pr-8 font-normal whitespace-nowrap">
              {label}
            </th>
            {states.map((state) => (
              <td key={state} className="px-4 py-3">
                <Button
                  {...button}
                  size={size}
                  disabled={state === 'Disabled'}
                  className={`state-${state.toLowerCase()}`}
                />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    // The grid sets these for each button, so their controls would do nothing.
    controls: { exclude: ['variant', 'size', 'disabled', 'asChild'] },
    // Holds the buttons in each column in that column's state.
    pseudo: {
      hover: ['.state-hover', '.state-pressed'],
      active: '.state-pressed',
      focusVisible: '.state-focus',
    },
  },
  args: { onClick: fn() },
  render: (args) => <StateGrid {...args} />,
  // Runs in every story: click, then keyboard, then the disabled buttons.
  play: async ({ canvas, userEvent, args }) => {
    const buttons = canvas.getAllByRole('button');
    const button = buttons[0];

    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    button.blur();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(3);

    // The last column of each row.
    for (let i = states.length - 1; i < buttons.length; i += states.length) {
      await expect(buttons[i]).toBeDisabled();
    }

    // Leave the Default column without a focus ring.
    button.blur();
  },
});

export const Primary = meta.story({ args: { children: 'Save' } });

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Cancel' },
});

export const Danger = meta.story({
  args: { variant: 'destructive', children: 'Delete' },
});

export const IconButton = meta.story({
  args: { variant: 'icon', 'aria-label': 'Close', children: <XIcon /> },
  argTypes: { children: { control: false } },
  render: (args) => <StateGrid {...args} sizes={oneSize} />,
});
