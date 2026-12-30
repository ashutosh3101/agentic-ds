import { useState } from 'react';
import { expect, fn, screen, within } from 'storybook/test';

import { SettingsPage } from '@/pages/settings-page';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Settings',
  component: SettingsPage,
  tags: ['autodocs'],
  args: { profile: { name: 'Asha Rao', email: 'asha@example.com' }, onSave: fn(), onDeleteAccount: fn() },
  // The page sits on the subtle page color.
  decorators: [
    (Story) => (
      <div data-surface="subtle">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
});

/** The saved profile. Save is disabled until something changes. */
export const Saved = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** A new account, with nothing filled in yet. */
export const Empty = meta.story({ args: { profile: { name: '', email: '' } } });

/** Saving checks both fields, then says that it worked. */
export const EditProfile = meta.story({
  name: 'Example: Edit profile',
  render: function EditProfile(args) {
    const [profile, setProfile] = useState(args.profile);
    return <SettingsPage {...args} profile={profile} onSave={setProfile} />;
  },
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;

    const email = canvas.getByRole('textbox', { name: 'Email' });
    const save = canvas.getByRole('button', { name: 'Save changes' });

    await userEvent.clear(email);
    await userEvent.click(save);
    await expect(email).toHaveAccessibleDescription('Enter an email like you@example.com');

    await userEvent.type(email, 'rao@example.com');
    await userEvent.click(save);
    await expect(canvas.getByRole('status')).toHaveTextContent('Changes saved');
    await expect(save).toBeDisabled();
  },
});

/** Deleting the account asks first, with a red button. */
export const DeleteAccount = meta.story({
  name: 'Example: Delete account',
  play: async ({ canvas, userEvent, args, viewMode }) => {
    if (viewMode === 'docs') return;

    await userEvent.click(canvas.getByRole('button', { name: 'Delete account' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Delete account?' }));
    await expect(args.onDeleteAccount).not.toHaveBeenCalled();
    await userEvent.click(dialog.getByRole('button', { name: 'Delete account' }));
    await expect(args.onDeleteAccount).toHaveBeenCalledOnce();
  },
});
