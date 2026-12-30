import { useState } from 'react';
import { expect, fn, screen, within } from 'storybook/test';

import { SettingsPage } from '@/pages/settings-page';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Settings',
  component: SettingsPage,
  tags: ['autodocs'],
  args: {
    profile: { name: 'Asha Rao', email: 'asha@example.com' },
    onSave: fn(),
    onDeleteAccount: fn(),
  },
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '640px' } },
  },
});

/** A saved profile. Save is disabled until something changes. */
export const WithProfile = meta.story({
  name: 'With profile',
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** No profile yet. Save is disabled while both fields are empty. */
export const Empty = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** Saving with a field missing or wrong shows what to fix. */
export const Errors = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Email' }), 'asha@');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveAccessibleDescription('Enter your name');
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toBeInvalid();
    await expect(args.onSave).not.toHaveBeenCalled();
  },
});

/** After saving, a short message confirms it. */
export const SaveProfile = meta.story({
  name: 'Example: Save profile',
  render: function SaveProfile(args) {
    const [profile, setProfile] = useState(args.profile);
    return <SettingsPage {...args} profile={profile} onSave={setProfile} />;
  },
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Name' });
    await userEvent.clear(name);
    await userEvent.type(name, 'Asha R');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(await canvas.findByText('Changes saved')).toBeVisible();
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** Deleting the account asks first. */
export const DeleteAccount = meta.story({
  name: 'Example: Delete account',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Delete account' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Delete account?' }));
    await expect(args.onDeleteAccount).not.toHaveBeenCalled();
    await userEvent.click(dialog.getByRole('button', { name: 'Delete account' }));
    await expect(args.onDeleteAccount).toHaveBeenCalledOnce();
  },
});
