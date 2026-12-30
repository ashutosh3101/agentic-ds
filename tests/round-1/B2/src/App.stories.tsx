import { expect, screen, waitFor, within } from 'storybook/test';

import App from '@/App';
import { getToday } from '@/lib/expenses';
import { deleteAccount, loadAccount, saveAccount } from '@/lib/storage';
import preview from '../.storybook/preview';

const meta = preview.meta({
  component: App,
  parameters: { layout: 'fullscreen' },
  beforeEach: () => {
    saveAccount({
      profile: { name: 'Asha Rao', email: 'asha@example.com' },
      expenses: [
        { id: '1', note: 'Burger', category: 'Food', amount: 90000, date: getToday() },
        { id: '2', note: 'Metro card', category: 'Travel', amount: 50000, date: getToday() },
      ],
    });
    return deleteAccount;
  },
});

/** Opens on the saved expenses. Of the same day, the one added last comes first. */
export const Expenses = meta.story({
  play: async ({ canvas }) => {
    const [first, second] = canvas.getAllByRole('listitem');
    await expect(first).toHaveTextContent('Metro card');
    await expect(second).toHaveTextContent('Burger');
  },
});

// No story follows the Settings link: changing the address reloads the frame that the tests run in.

/** A deleted expense is gone from the browser's storage too. */
export const DeleteExpense = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Burger' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Delete expense' }));
    await waitFor(() => expect(canvas.queryByText('Burger')).not.toBeInTheDocument());
    await expect(loadAccount().expenses.map((expense) => expense.id)).toEqual(['2']);
  },
});
