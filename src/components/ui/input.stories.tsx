import type { ComponentProps } from 'react';
import { expect } from 'storybook/test';

import { Input } from '@/components/ui/input';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="flex w-60 flex-col gap-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

/** The code to copy for the field in the Playground, leaving out what is empty or already the default. */
function playgroundCode(args: ComponentProps<typeof Input>) {
  const text = (['label', 'help', 'error', 'prefix', 'placeholder', 'defaultValue'] as const).map(
    (name) => {
      const value = args[name];
      if (!value) return '';
      return value.includes('"') ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
    },
  );
  const props = [
    ...text,
    args.size === 'small' && 'size="small"',
    args.type !== 'text' && `type="${args.type}"`,
    args.disabled && 'disabled',
  ].filter(Boolean);

  return `<Input\n  ${props.join('\n  ')}\n/>`;
}

/** The field at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: {
    label: 'Note',
    help: 'Shows in your expense list',
    error: '',
    prefix: '',
    size: 'medium',
    placeholder: 'What was it for?',
    defaultValue: '',
    type: 'text',
    disabled: false,
  },
  argTypes: { className: { control: false } },
  // A field only reads `defaultValue` when it first appears, so a new one is made when it changes.
  decorators: [(Story, { args }) => <Story key={args.defaultValue} />],
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ComponentProps<typeof Input> }) => playgroundCode(args),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Note' });

    await expect(input).toHaveAccessibleDescription('Shows in your expense list');
    await userEvent.tab();
    await expect(input).toHaveFocus();
    await userEvent.keyboard('Team lunch');
    await expect(input).toHaveValue('Team lunch');

    await userEvent.clear(input);
    input.blur();
  },
});

// One story per choice, with a rule for each option. The labels name the option, not a real field.

/**
 * Which kind of field to use. The labels here only name the kinds: in a real screen, the label
 * names what to type, such as "Note".
 *
 * - **Text:** the normal field, for names, notes and other text.
 * - **Amount:** for money. Set `prefix` to the currency symbol, so people type only the number, and
 *   add `inputMode="decimal"` for the number keypad on phones.
 */
export const Variant = meta.story({
  render: () => (
    <>
      <Input label="Text" placeholder="What was it for?" />
      <Input label="Amount" prefix="₹" placeholder="0.00" inputMode="decimal" />
    </>
  ),
  parameters: { controls: { disable: true } },
  // Clicking the symbol starts typing in its field.
  play: async ({ canvas, userEvent }) => {
    const amount = canvas.getByRole('textbox', { name: 'Amount' });

    await userEvent.click(canvas.getByText('₹'));
    await expect(amount).toHaveFocus();
    amount.blur();
  },
});

/**
 * Which size to use. Don't mix sizes in one form.
 *
 * - **Small:** tight spaces, such as filters above a table.
 * - **Medium:** the normal size, for forms, dialogs and everything else. Leave `size` out to get it.
 */
export const Size = meta.story({
  render: () => (
    <>
      <Input size="small" label="Small" placeholder="What was it for?" />
      <Input size="medium" label="Medium" placeholder="What was it for?" />
    </>
  ),
  parameters: { controls: { disable: true } },
});

/**
 * The states you set yourself. Hover, focus and filled happen by themselves, so never set them.
 *
 * - **Error:** what was typed can't be used. Set `error` to a message that says how to fix it. It
 *   takes the place of the help text. Show it after people finish typing, not while they type.
 * - **Disabled:** the field can't be filled in yet. Make it clear nearby why. If this person can
 *   never use it, leave the field out.
 */
export const State = meta.story({
  render: () => (
    <>
      <Input label="Error" defaultValue="Lunch" error="Use at least 10 characters" />
      <Input label="Disabled" placeholder="What was it for?" disabled />
    </>
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    const error = canvas.getByRole('textbox', { name: 'Error' });

    await expect(error).toBeInvalid();
    await expect(error).toHaveAccessibleDescription('Use at least 10 characters');
    await expect(canvas.getByRole('textbox', { name: 'Disabled' })).toBeDisabled();
  },
});
