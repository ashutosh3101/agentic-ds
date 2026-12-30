import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';

import { SettingsScreen } from '@/screens/settings-screen';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  component: SettingsScreen,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '640px' } },
  },
  args: {
    profile: { name: 'Asha Rao', email: 'asha@example.com' },
    onSave: fn(),
    onDeleteAccount: fn(),
  },
  // Keeps the profile, so saving works in the stories.
  render: function Render(args) {
    const [profile, setProfile] = useState(args.profile);
    return (
      <SettingsScreen
        {...args}
        profile={profile}
        onSave={(next) => {
          args.onSave(next);
          setProfile(next);
        }}
      />
    );
  },
});

/** A saved profile. Save is disabled until something changes. */
export const Filled = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** Nothing is filled in yet, so there is nothing to save. */
export const Empty = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeDisabled();
  },
});

/** Saving with a field missing or wrong shows what to fix. */
export const WithErrors = meta.story({
  args: { profile: { name: '', email: '' } },
  play: async ({ args, canvas, userEvent }) => {
    const email = canvas.getByRole('textbox', { name: 'Email' });
    await userEvent.type(email, 'asha');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(canvas.getByRole('textbox', { name: 'Name' })).toHaveAccessibleDescription('Enter your name');
    await expect(email).toHaveAccessibleDescription('Enter an email, such as you@example.com');
    await expect(args.onSave).not.toHaveBeenCalled();
  },
});

/** After saving, a short text next to the button says so. */
export const Saved = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Name' });
    await userEvent.clear(name);
    await userEvent.type(name, 'Asha R');
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }));
    await expect(await canvas.findByText('Changes saved')).toBeVisible();
    await expect(args.onSave).toHaveBeenCalledWith({ name: 'Asha R', email: 'asha@example.com' });
  },
});

/** Asks before deleting the account. */
export const DeleteAccount = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', { name: 'Delete account' });
    await userEvent.click(open);
    let dialog = within(await screen.findByRole('dialog', { name: 'Delete account?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onDeleteAccount).not.toHaveBeenCalled();

    await userEvent.click(open);
    dialog = within(await screen.findByRole('dialog', { name: 'Delete account?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Delete account' }));
    await expect(args.onDeleteAccount).toHaveBeenCalledOnce();
  },
});
