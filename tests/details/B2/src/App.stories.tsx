import { expect, screen, within } from 'storybook/test';

import App from '@/App';
import preview from '../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/App',
  component: App,
  parameters: {
    layout: 'fullscreen',
  },
  // Starts from saved data, and leaves nothing behind for other stories.
  beforeEach: () => {
    const wasDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('profile', JSON.stringify({ name: 'Asha Rao', email: 'asha@example.com' }));
    localStorage.setItem(
      'expenses',
      JSON.stringify([{ id: '1', name: 'Burger', category: 'Food', amount: 90000, date: '2026-01-15' }]),
    );
    return () => {
      localStorage.removeItem('profile');
      localStorage.removeItem('expenses');
      document.documentElement.classList.toggle('dark', wasDark);
    };
  },
});

/**
 * The whole app, with an expense saved earlier. Deleting it also removes it from the saved data.
 * The links to settings and to an expense change the address, so try those in the app itself.
 */
export const WithSavedData = meta.story({
  name: 'With saved data',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Month' }));
    await userEvent.click(await screen.findByRole('option', { name: 'January 2026' }));
    await userEvent.click(await canvas.findByRole('button', { name: 'Remove Burger' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Delete expense' }));

    await expect(await canvas.findByText('No expenses in January 2026')).toBeVisible();
    await expect(localStorage.getItem('expenses')).toBe('[]');
  },
});
