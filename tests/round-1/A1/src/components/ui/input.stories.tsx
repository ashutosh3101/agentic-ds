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

type PlaygroundArgs = InputProps & { showHelp?: boolean; showError?: boolean };

function toProps({ showHelp, showError, help, error, prefix, ...props }: PlaygroundArgs): InputProps {
  return {
    ...props,
    ...(showHelp && { help }),
    ...(showError && { error }),
    ...(props.variant === 'amount' && { prefix }),
  };
}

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
  render: (args) => <Input key={args.defaultValue} {...toProps(args)} />,
  parameters: {
    docs: {
      source: {
        type: 'auto',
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


export const Variant = meta.story({
  render: () => (
    <>
      <Input variant="text" label="Text" placeholder="What was it for?" />
      <Input variant="amount" label="Amount" placeholder="0.00" />
    </>
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas, userEvent }) => {
    const amount = canvas.getByRole('textbox', { name: 'Amount' });

    await userEvent.click(canvas.getByText('₹'));
    await expect(amount).toHaveFocus();
    amount.blur();
  },
});

export const Size = meta.story({
  render: () => (
    <>
      <Input size="small" label="Small" placeholder="What was it for?" />
      <Input size="medium" label="Medium" placeholder="What was it for?" />
    </>
  ),
  parameters: { controls: { disable: true } },
});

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
