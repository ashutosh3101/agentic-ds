import type { ComponentProps } from 'react';
import { useState } from 'react';
import { expect, fn, screen, within } from 'storybook/test';

import preview from '../../.storybook/preview';
import { SettingsScreen } from './settings-screen';

/** Keeps the profile, the way the app does. */
function WithState({ profile: initial, onSaveProfile, ...props }: ComponentProps<typeof SettingsScreen>) {
  const [profile, setProfile] = useState(initial);
  return (
    <SettingsScreen
      {...props}
      profile={profile}
      onSaveProfile={(next) => {
        onSaveProfile(next);
        setProfile(next);
      }}
    />
  );
}

const meta = preview.meta({
  component: SettingsScreen,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="w-135 max-w-[calc(100vw-4rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  args: {
    profile: { name: 'Asha Rao', email: 'asha@example.com' },
    onSaveProfile: fn(),
    onDeleteAccount: fn(),
  },
  render: (args) => <WithState {...args} />,
});

/** Save is disabled until something changes. */
export const Filled = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** A new account, with no profile yet. */
export const Empty = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** Saving a change confirms it next to the button. */
export const SaveProfile = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    const name = canvas.getByRole('textbox', { name: 'Name' });
    await userEvent.clear(name);
    await userEvent.type(name, 'Asha Iyer');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(await canvas.findByText('Changes saved')).toBeVisible();
    await expect(args.onSaveProfile).toHaveBeenCalledWith({ name: 'Asha Iyer', email: 'asha@example.com' });
  },
});

/** Saving with something missing or wrong shows an error on each of those fields. */
export const WithErrors = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'asha');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(await canvas.findByText('Enter your name')).toBeVisible();
    await expect(canvas.getByText(/Enter an email/)).toBeVisible();
    await expect(args.onSaveProfile).not.toHaveBeenCalled();
  },
});

/** Deleting the account asks first. */
export const DeleteAccount = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Delete account' }));
    const dialog = await screen.findByRole('dialog', { name: 'Delete account?' });
    await expect(args.onDeleteAccount).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Delete account' }));
    await expect(args.onDeleteAccount).toHaveBeenCalledOnce();
  },
});
