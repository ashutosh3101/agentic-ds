import type { ComponentProps } from 'react';
import { expect } from 'storybook/test';

import { Input } from '@/components/ui/input';
import preview from '../../../.storybook/preview';

const meta = preview.type<{ args: { showHelp?: boolean; showError?: boolean } }>().meta({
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

type InputProps = ComponentProps<typeof Input>;

/** The Playground's controls: Input's props, plus switches for the optional texts. */
type PlaygroundArgs = InputProps & { showHelp?: boolean; showError?: boolean };

/** Turns the controls into Input's real props, leaving out the texts that are switched off. */
function toProps({ showHelp, showError, help, error, prefix, ...props }: PlaygroundArgs): InputProps {
  return {
    ...props,
    ...(showHelp && { help }),
    ...(showError && { error }),
    ...(props.variant === 'amount' && { prefix }),
  };
}

/** The code to copy for the field in the Playground, leaving out what is already the default. */
function playgroundCode(args: PlaygroundArgs) {
  const defaults: InputProps = { label: '', variant: 'text', prefix: '₹', size: 'medium', defaultValue: '', placeholder: '' };
  const props = toProps(args);
  const names = ['variant', 'label', 'help', 'error', 'prefix', 'size', 'placeholder', 'defaultValue'] as const;
  const lines = names
    .filter((name) => props[name] !== undefined && props[name] !== defaults[name])
    .map((name) => {
      const value = String(props[name]);
      return value.includes('"') ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
    });
  if (props.disabled) lines.push('disabled');

  return `<Input\n  ${lines.join('\n  ')}\n/>`;
}

/** The field at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: {
    variant: 'text',
    label: 'Label',
    showHelp: true,
    help: 'Help text',
    showError: false,
    error: 'Error message',
    prefix: '₹',
    size: 'medium',
    placeholder: 'Placeholder',
    defaultValue: '',
    disabled: false,
  },
  argTypes: {
    // Groups keep each switch right above its text.
    showHelp: {
      name: 'help on/off',
      description: 'Shows or hides the help text.',
      control: 'boolean',
      table: { category: 'Help' },
    },
    help: { if: { arg: 'showHelp' }, table: { category: 'Help' } },
    showError: {
      name: 'error on/off',
      description: 'Shows or hides the error. It turns the field red and replaces the help text.',
      control: 'boolean',
      table: { category: 'Error' },
    },
    error: { if: { arg: 'showError' }, table: { category: 'Error' } },
    prefix: { if: { arg: 'variant', eq: 'amount' } },
    className: { control: false },
  },
  // A field only reads `defaultValue` when it first appears, so `key` makes a new one when it changes.
  render: (args) => <Input key={args.defaultValue} {...toProps(args)} />,
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: PlaygroundArgs }) => playgroundCode(args),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Label' });

    await expect(input).toHaveAccessibleDescription('Help text');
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
 * - **Amount:** for money. It shows "₹" before the value, so people type only the number. For
 *   another currency, set `prefix`.
 */
export const Variant = meta.story({
  render: () => (
    <>
      <Input variant="text" label="Text" placeholder="What was it for?" />
      <Input variant="amount" label="Amount" placeholder="0.00" />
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

/**
 * A short hint below the field, set with `help`. Works on text and amount, in both sizes.
 *
 * - **Use it** when the label leaves a question open, such as where the text will show or what to
 *   include in an amount.
 * - **Leave it out** when the label is enough. Don't repeat the label or the placeholder.
 * - An error takes its place until the problem is fixed.
 */
export const HelpText = meta.story({
  name: 'Help text',
  render: () => (
    <>
      <Input label="Note" help="Shows in your expense list" placeholder="What was it for?" />
      <Input variant="amount" label="Amount" help="Include tax and tips" placeholder="0.00" />
    </>
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Note' })).toHaveAccessibleDescription(
      'Shows in your expense list',
    );
  },
});
