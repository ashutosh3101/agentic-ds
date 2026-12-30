import type { ComponentProps } from 'react';
import { expect, screen } from 'storybook/test';

import { Select } from '@/components/ui/select';
import preview from '../../../.storybook/preview';

const meta = preview.type<{ args: { showHelp?: boolean; showError?: boolean } }>().meta({
  title: 'Components/Select',
  component: Select,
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

type SelectProps = ComponentProps<typeof Select>;

type PlaygroundArgs = SelectProps & { showHelp?: boolean; showError?: boolean };

function toProps({ showHelp, showError, help, error, ...props }: PlaygroundArgs): SelectProps {
  return { ...props, ...(showHelp && { help }), ...(showError && { error }) };
}

function playgroundCode(args: PlaygroundArgs) {
  const props = toProps(args);
  const text = (name: 'label' | 'placeholder' | 'help' | 'error' | 'size' | 'defaultValue', unless?: string) => {
    const value = props[name];
    if (!value || value === unless) return '';
    return value.includes('"') ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`;
  };
  const lines = [
    text('label'),
    props.hideLabel && 'hideLabel',
    `options={[${props.options.map((option) => JSON.stringify(option)).join(', ')}]}`,
    text('placeholder', 'Choose one'),
    text('help'),
    text('error'),
    text('size', 'medium'),
    text('defaultValue'),
    props.disabled && 'disabled',
  ];

  return `<Select\n  ${lines.filter(Boolean).join('\n  ')}\n/>`;
}

const categories = ['Food', 'Travel', 'Bills', 'Shopping'];

export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: {
    label: 'Label',
    hideLabel: false,
    options: categories,
    placeholder: 'Choose one',
    showHelp: true,
    help: 'Help text',
    showError: false,
    error: 'Error message',
    size: 'medium',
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
    value: { control: false },
    onValueChange: { control: false },
    name: { control: false },
    className: { control: false },
  },
  render: (args) => <Select key={args.defaultValue} {...toProps(args)} />,
  parameters: {
    docs: {
      source: {
        type: 'auto',
        transform: (_code: string, { args }: { args: PlaygroundArgs }) => playgroundCode(args),
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Label' });

    await expect(field).toHaveAccessibleDescription('Help text');
    await userEvent.tab();
    await expect(field).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('listbox');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(field).toHaveTextContent('Travel');

    await userEvent.click(field);
    await userEvent.click(await screen.findByRole('option', { name: 'Bills' }));
    await expect(field).toHaveTextContent('Bills');
    field.blur();
  },
});


export const Size = meta.story({
  render: () => (
    <>
      <Select size="small" label="Small" options={['Food', 'Travel', 'Bills', 'Shopping']} />
      <Select size="medium" label="Medium" options={['Food', 'Travel', 'Bills', 'Shopping']} />
    </>
  ),
  parameters: { controls: { disable: true } },
});

export const State = meta.story({
  render: () => (
    <>
      <Select label="Error" options={['Food', 'Travel', 'Bills', 'Shopping']} error="Choose a category to save" />
      <Select label="Disabled" options={['Food', 'Travel', 'Bills', 'Shopping']} disabled />
    </>
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    const error = canvas.getByRole('combobox', { name: 'Error' });

    await expect(error).toBeInvalid();
    await expect(error).toHaveAccessibleDescription('Choose a category to save');
    await expect(canvas.getByRole('combobox', { name: 'Disabled' })).toBeDisabled();
  },
});

export const HelpText = meta.story({
  name: 'Help text',
  render: () => (
    <Select label="Category" options={['Food', 'Travel', 'Bills', 'Shopping']} help="Groups your spending" />
  ),
  parameters: { controls: { disable: true } },
});

export const HiddenLabel = meta.story({
  name: 'Hidden label',
  render: () => (
    <Select
      label="Period"
      hideLabel
      size="small"
      options={['All time', 'This month']}
      defaultValue="All time"
      className="w-fit"
    />
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Period' })).toHaveTextContent('All time');
  },
});
