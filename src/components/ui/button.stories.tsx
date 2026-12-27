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

const kinds = [
  { label: 'Primary', variant: 'primary', children: 'Save' },
  { label: 'Secondary', variant: 'secondary', children: 'Cancel' },
  { label: 'Danger', variant: 'danger', children: 'Delete' },
  { label: 'Icon button', variant: 'icon', children: <XIcon />, 'aria-label': 'Close' },
] as const;

/** One size or state, shown on each kind of button that has it. */
function KindRow({ size, disabled }: Pick<ComponentProps<typeof Button>, 'size' | 'disabled'>) {
  return (
    <div className="flex gap-8 text-xs text-muted-foreground">
      {kinds
        .filter(({ variant }) => size !== 'small' || variant !== 'icon')
        .map(({ label, ...button }) => (
          <div key={label} className="flex flex-col items-start gap-3">
            {label}
            <Button {...button} size={size} disabled={disabled} />
          </div>
        ))}
    </div>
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

// One story per choice an agent makes, named as in the Elyx file, with when to use it:
// which kind (Primary, Secondary, Danger, Icon Button), which size (Small), which state (Disabled).
// Hover, pressed and focus happen by themselves, so they only appear in the grids.
// People see the grid or row. Agents see the single button in `args`, because those are decorators.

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
  // Runs in all four kinds: click, then keyboard, then the disabled buttons.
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

/**
 * For tight spaces, such as a table row or a toolbar. Everywhere else, including forms and
 * dialogs, leave `size` out to get medium. Don't mix sizes in one group of buttons. The icon
 * button has one size, so this doesn't apply to it.
 *
 * @summary Size for table rows and toolbars. Everywhere else, use medium
 */
export const Small = meta.story({
  args: { variant: 'secondary', size: 'small', children: 'Edit' },
  decorators: [(_Story, { args }) => <KindRow size={args.size} />],
  parameters: { controls: { disable: true } },
});

/**
 * An action that can't be used yet, such as saving before anything has changed. Make it clear
 * nearby what is missing, because a disabled button can't explain itself. If the action will
 * never be available to this person, leave the button out instead.
 *
 * @summary State for an action that can't be used yet. Show nearby what is missing
 */
export const Disabled = meta.story({
  args: { variant: 'primary', disabled: true, children: 'Save changes' },
  decorators: [(_Story, { args }) => <KindRow disabled={args.disabled} />],
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    for (const button of canvas.getAllByRole('button')) {
      await expect(button).toBeDisabled();
    }
  },
});
