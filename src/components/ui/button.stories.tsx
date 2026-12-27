import type { ComponentProps } from 'react';
import { XIcon } from 'lucide-react';
import { expect, fn } from 'storybook/test';

import { Button } from '@/components/ui/button';
import preview from '../../../.storybook/preview';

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
  parameters: { layout: 'centered' },
});

// For people: one story per kind of button, with its sizes and states together.
// `!manifest` hides them from agents, `!autodocs` keeps them off the Docs page.

export const Primary = meta.story({
  tags: ['!manifest', '!autodocs'],
  parameters: {
    // The grid sets these for each button, so their controls would do nothing.
    controls: { exclude: ['variant', 'size', 'disabled', 'asChild'] },
    // Holds the buttons in each column in that column's state.
    pseudo: {
      hover: ['.state-hover', '.state-pressed'],
      active: '.state-pressed',
      focusVisible: '.state-focus',
    },
  },
  args: { children: 'Save', onClick: fn() },
  render: (args) => <StateGrid {...args} />,
  // Runs in all four: click, then keyboard, then the disabled buttons.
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

export const Secondary = Primary.extend({
  tags: ['!manifest', '!autodocs'],
  args: { variant: 'secondary', children: 'Cancel' },
});

export const Danger = Primary.extend({
  tags: ['!manifest', '!autodocs'],
  args: { variant: 'destructive', children: 'Delete' },
});

export const IconButton = Primary.extend({
  tags: ['!manifest', '!autodocs'],
  args: { variant: 'icon', 'aria-label': 'Close', children: <XIcon /> },
  argTypes: { children: { control: false } },
  render: (args) => <StateGrid {...args} sizes={oneSize} />,
});

// For agents: one idea per example, with when to use it. Agents see the first three in full.
// `!dev` keeps them out of the sidebar. They are listed on the Docs page.

/**
 * The one action you most want people to take, such as saving a form. Use one per screen or
 * dialog, so it stays clear what to do next. Name the action: "Save changes", not "OK".
 *
 * @summary The main action. One per screen or dialog
 */
export const MainAction = meta.story({
  tags: ['!dev'],
  args: { children: 'Save changes' },
});

/**
 * Any action beside the main one, such as Cancel, Back or Export. Use it when the action
 * matters less than the main one, or when several actions matter equally.
 *
 * @summary Any action beside the main one, such as Cancel
 */
export const SupportingAction = meta.story({
  tags: ['!dev'],
  args: { variant: 'secondary', children: 'Cancel' },
});

/**
 * Deletes or removes something. Say what goes: "Delete expense", not "Yes". Don't use it for
 * Cancel or Close, which lose nothing.
 *
 * @summary Deletes or removes something
 */
export const DestructiveAction = meta.story({
  tags: ['!dev'],
  args: { variant: 'destructive', children: 'Delete expense' },
});

/**
 * A familiar action where a label won't fit, such as closing a dialog. There is no visible
 * text, so `aria-label` must name the action for screen readers.
 *
 * @summary A familiar action with an icon and no text. Needs an aria-label
 */
export const IconOnly = meta.story({
  tags: ['!dev'],
  args: { variant: 'icon', 'aria-label': 'Close', children: <XIcon /> },
});

/**
 * The small size, for tight spaces such as a table row or a toolbar. Keep the default size in
 * forms and dialogs, and don't mix sizes in one group of buttons.
 *
 * @summary Small size, for table rows and toolbars
 */
export const TightSpace = meta.story({
  tags: ['!dev'],
  args: { variant: 'secondary', size: 'sm', children: 'Edit' },
});

/**
 * An action that can't be used yet, such as saving before anything has changed. Make it clear
 * nearby what is missing, because a disabled button can't explain itself.
 *
 * @summary An action that can't be used yet
 */
export const Unavailable = meta.story({
  tags: ['!dev'],
  args: { disabled: true, children: 'Save changes' },
});
