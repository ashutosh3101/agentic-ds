import { XIcon } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { expect } from 'storybook/test';

import { Button } from '@/components/ui/button';
import preview from '../../../.storybook/preview';

const variants = [
  { label: 'Primary', variant: 'primary', children: 'Save' },
  { label: 'Secondary', variant: 'secondary', children: 'Cancel' },
  { label: 'Danger', variant: 'danger', children: 'Delete' },
  { label: 'Icon button', variant: 'icon', children: <XIcon />, 'aria-label': 'Close' },
] as const;

const sizes = [
  { label: 'Medium', size: 'medium' },
  { label: 'Small', size: 'small' },
] as const;

const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'];

/** A labelled table of buttons, for people to compare. */
function Grid({ columns, rows }: { columns: string[]; rows: { label: string; cells: ReactNode[] }[] }) {
  return (
    <table className="text-left text-xs text-muted-foreground">
      <thead>
        <tr>
          <td />
          {columns.map((column) => (
            <th key={column} scope="col" className="px-4 pb-3 font-normal">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, cells }) => (
          <tr key={label}>
            <th scope="row" className="pr-8 font-normal whitespace-nowrap">
              {label}
            </th>
            {cells.map((cell, i) => (
              <td key={columns[i]} className="px-4 py-3">
                {cell}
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

/** The code to copy for the button in the Playground, leaving out what is already the default. */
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
  // Choosing icon swaps the label for an icon, in the preview and in the code below it.
  decorators: [
    (Story, { args }) =>
      args.variant === 'icon' ? <Story args={{ ...args, 'aria-label': 'Close', children: <XIcon /> }} /> : <Story />,
  ],
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ComponentProps<typeof Button> }) => playgroundCode(args),
      },
    },
  },
  // Click, then Enter and Space on the keyboard. Counts clicks without `fn()`, because Storybook
  // would add that test import to the examples agents copy.
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button');
    let clicks = 0;
    button.addEventListener('click', () => clicks++);

    await userEvent.click(button);
    button.blur();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(clicks).toBe(3);

    button.blur();
  },
});

// One story per choice an agent makes, with a rule for each option, named as in the Elyx file.
// Agents read the description and the code in `render`. People see the labelled grid instead,
// because the grid is a decorator.

/**
 * Which kind of button to use. Choose by what the action does.
 *
 * - **Primary:** the one action you most want people to take, such as saving a form. Use one per
 *   screen or dialog. Name the action: "Save changes", not "OK".
 * - **Secondary:** any action beside the main one, such as Cancel, Back or Export. Also use it
 *   when several actions matter equally.
 * - **Danger:** deletes or removes something. Say what goes: "Delete expense", not "Yes". Don't
 *   use it for Cancel or Close, which lose nothing.
 * - **Icon button:** a familiar action where a label won't fit, such as closing a dialog. It has
 *   no visible text, so `aria-label` must name the action for screen readers.
 */
export const Variant = meta.story({
  render: () => (
    <>
      <Button variant="primary">Save changes</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger">Delete expense</Button>
      <Button variant="icon" aria-label="Close">
        <XIcon />
      </Button>
    </>
  ),
  decorators: [
    () => (
      <Grid
        columns={variants.map(({ label }) => label)}
        rows={[
          {
            label: 'Default',
            cells: variants.map(({ label, ...button }) => <Button key={label} {...button} />),
          },
        ]}
      />
    ),
  ],
  parameters: { controls: { disable: true } },
  // Each kind can be reached with Tab and is announced by its name.
  play: async ({ canvas, userEvent }) => {
    for (const name of ['Save', 'Cancel', 'Delete', 'Close']) {
      await userEvent.tab();
      await expect(canvas.getByRole('button', { name })).toHaveFocus();
    }
    canvas.getByRole('button', { name: 'Close' }).blur();
  },
});

/**
 * Which size to use. Don't mix sizes in one group of buttons.
 *
 * - **Medium:** the normal size, for forms, dialogs and everything else. Leave `size` out to get it.
 * - **Small:** tight spaces, such as a table row or a toolbar.
 *
 * The icon button has one size, so `size` does nothing on it.
 */
export const Size = meta.story({
  render: () => (
    <>
      <Button>Save changes</Button>
      <Button size="small">Edit</Button>
    </>
  ),
  decorators: [
    () => (
      <Grid
        columns={['Primary', 'Secondary', 'Danger']}
        rows={sizes.map(({ label, size }) => ({
          label,
          cells: variants
            .filter(({ variant }) => variant !== 'icon')
            .map(({ label: name, ...button }) => <Button key={name} {...button} size={size} />),
        }))}
      />
    ),
  ],
  parameters: { controls: { disable: true } },
});

/**
 * Which state to set. Disabled is the only one you choose.
 *
 * - **Default:** the action can be used. Set nothing.
 * - **Disabled:** the action can't be used yet, such as saving before anything has changed. Make
 *   it clear nearby what is missing. If this person can never use it, leave the button out.
 * - **Hover, pressed and focus:** built in. They happen by themselves, so never set or style them.
 */
export const State = meta.story({
  render: () => (
    <>
      <Button>Save changes</Button>
      <Button disabled>Save changes</Button>
    </>
  ),
  decorators: [
    () => (
      <Grid
        columns={states}
        rows={variants.flatMap(({ label, ...button }) =>
          (button.variant === 'icon' ? sizes.slice(0, 1) : sizes).map(({ label: sizeLabel, size }) => ({
            label: button.variant === 'icon' ? label : `${label}, ${sizeLabel.toLowerCase()}`,
            cells: states.map((state) => (
              <Button
                key={state}
                {...button}
                size={size}
                disabled={state === 'Disabled'}
                className={`state-${state.toLowerCase()}`}
              />
            )),
          })),
        )}
      />
    ),
  ],
  parameters: {
    controls: { disable: true },
    // Holds the buttons in each column in that column's state.
    pseudo: {
      hover: ['.state-hover', '.state-pressed'],
      active: '.state-pressed',
      focusVisible: '.state-focus',
    },
  },
  // Only the last column is disabled.
  play: async ({ canvas }) => {
    for (const [i, button] of canvas.getAllByRole('button').entries()) {
      if (i % states.length === states.length - 1) await expect(button).toBeDisabled();
      else await expect(button).toBeEnabled();
    }
  },
});
