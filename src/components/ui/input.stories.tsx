import preview from '../../../.storybook/preview';
import { Input } from './input';

const meta = preview.meta({
  title: 'Components/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number', 'search', 'file'] },
    disabled: { control: 'boolean' },
  },
  args: { placeholder: 'you@example.com', type: 'email', 'aria-label': 'Email' },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
});

export const Default = meta.story({});

export const WithValue = meta.story({ args: { defaultValue: 'ashutosh@example.com' } });

export const WithLabel = meta.story({
  render: (args) => (
    <div className="grid gap-2">
      <label htmlFor="email" className="text-sm font-medium">Email</label>
      <Input {...args} id="email" aria-label={undefined} />
    </div>
  ),
});

export const Invalid = meta.story({
  args: { 'aria-invalid': true, defaultValue: 'not-an-email' },
});

export const Disabled = meta.story({ args: { disabled: true } });

export const Password = meta.story({
  args: { type: 'password', placeholder: 'Password', 'aria-label': 'Password' },
});

export const File = meta.story({ args: { type: 'file', placeholder: undefined, 'aria-label': 'Upload file' } });
