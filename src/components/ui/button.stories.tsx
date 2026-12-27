import type { ComponentProps } from 'react';
import { XIcon } from 'lucide-react';
import { expect, fn } from 'storybook/test';

import { Button } from '@/components/ui/button';
import preview from '../../../.storybook/preview';

const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];
const sizes = ['medium', 'small'] as const;
const onClick = fn().mockName('onClick');

/** One kind of button: a row for each size, a column for each state. */
function StateGrid(button: ComponentProps<typeof Button>) {
  const isIcon = button.variant === 'icon';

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
        {(isIcon ? sizes.slice(0, 1) : sizes).map((size) => (
          <tr key={size}>
            <th scope="row" className="pr-8 font-normal whitespace-nowrap">
              {isIcon ? 'One size' : size === 'medium' ? 'Medium' : 'Small'}
            </th>
            {states.map((state) => (
              <td key={state} className="px-4 py-3">
                <Button
                  {...button}
                  size={size}
                  disabled={state === 'Disabled'}
                  onClick={onClick}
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
    playground: true,
  },
});

/** The button at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: { variant: 'primary', size: 'medium', children: 'Save changes', disabled: false },
  argTypes: {
    // The icon kind has no label and one size.
    children: { control: 'text', if: { arg: 'variant', neq: 'icon' } },
    size: { if: { arg: 'variant', neq: 'icon' } },
    asChild: { control: false },
  },
  render: ({ children, ...args }) =>
    args.variant === 'icon' ? (
      <Button {...args} aria-label="Close">
        <XIcon />
      </Button>
    ) : (
      <Button {...args}>{children}</Button>
    ),
});

// One story per kind, named as in the Elyx file. People see the grid of sizes and states.
// Agents see the single button in `args` and the description, because the grid is a decorator.

/**
 * The one action you most want people to take, such as saving a form. Use one per screen or
 * dialog, so it stays clear what to do next. Name the action: "Save changes", not "OK".
 *
 * @summary The main action. One per screen or dialog
 */
export const Primary = meta.story({
  args: { variant: 'primary', children: 'Save' },
  decorators: [(_Story, { args }) => <StateGrid {...args} />],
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
  // Runs in all four: click, then keyboard, then the disabled buttons.
  play: async ({ canvas, userEvent }) => {
    const buttons = canvas.getAllByRole('button');
    const button = buttons[0];

    await userEvent.click(button);
    await expect(onClick).toHaveBeenCalledTimes(1);

    button.blur();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(onClick).toHaveBeenCalledTimes(3);

    // The last column of each row.
    for (let i = states.length - 1; i < buttons.length; i += states.length) {
      await expect(buttons[i]).toBeDisabled();
    }

    // Leave the Default column without a focus ring.
    button.blur();
  },
});

/**
 * Any action beside the main one, such as Cancel, Back or Export. Use it when the action
 * matters less than the main one, or when several actions matter equally.
 *
 * @summary Any action beside the main one, such as Cancel
 */
export const Secondary = Primary.extend({
  args: { variant: 'secondary', children: 'Cancel' },
});

/**
 * Deletes or removes something. Say what goes: "Delete expense", not "Yes". Don't use it for
 * Cancel or Close, which lose nothing.
 *
 * @summary Deletes or removes something
 */
export const Danger = Primary.extend({
  args: { variant: 'danger', children: 'Delete' },
});

/**
 * A familiar action where a label won't fit, such as closing a dialog. There is no visible
 * text, so `aria-label` must name the action for screen readers.
 *
 * @summary A familiar action with an icon and no text. Needs an aria-label
 */
export const IconButton = Primary.extend({
  args: { variant: 'icon', 'aria-label': 'Close', children: <XIcon /> },
  argTypes: { children: { control: false } },
});
