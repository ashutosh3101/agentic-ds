import { XIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { expect } from 'storybook/test';

import { Button } from '@/components/ui/button';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  // Space between the buttons when a story shows more than one.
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
    // Holding Enter shows the pressed look, the same as Space.
    await userEvent.keyboard('{Enter>}');
    await expect(button).toHaveAttribute('data-pressed');
    await userEvent.keyboard('{/Enter}');
    await expect(button).not.toHaveAttribute('data-pressed');
    await userEvent.keyboard(' ');
    await expect(clicks).toBe(3);

    button.blur();
  },
});

// One story per choice, with a rule for each option. The labels name the option, not an action.

/**
 * Which kind of button to use. Choose by what the action does. The labels here only name the
 * kinds: in a real screen, the label names the action, such as "Save changes".
 *
 * - **Primary:** the one action you most want people to take, such as saving a form. Use one per
 *   screen or dialog.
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

/**
 * Which size to use. Both sizes work the same way on primary, secondary and danger. The icon
 * button has one size. Don't mix sizes in one group of buttons.
 *
 * - **Small:** tight spaces, such as a table row or a toolbar.
 * - **Medium:** the normal size, for forms, dialogs and everything else. Leave `size` out to get it.
 */
export const Size = meta.story({
  render: () => (
    <>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
    </>
  ),
  parameters: { controls: { disable: true } },
});

/**
 * Every kind of button can be disabled. Use it when the action can't be used yet, such as saving
 * before anything has changed, and make it clear nearby what is missing. If this person can never
 * use it, leave the button out. Hover, pressed and focus happen by themselves, so never set them.
 */
export const State = meta.story({
  render: () => <Button disabled>Disabled</Button>,
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled();
  },
});
