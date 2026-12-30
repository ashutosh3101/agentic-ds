import preview from '../../../.storybook/preview';
import { Checkbox } from './checkbox';

const meta = preview.meta({
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  render: (args) => (
    <label className="flex items-center gap-2 text-sm">
      <Checkbox {...args} />
      Accept terms and conditions
    </label>
  ),
});

export const Unchecked = meta.story({});

export const Checked = meta.story({ args: { defaultChecked: true } });

export const Disabled = meta.story({ args: { disabled: true } });

export const DisabledChecked = meta.story({ args: { disabled: true, defaultChecked: true } });

export const Invalid = meta.story({ args: { 'aria-invalid': true } });
