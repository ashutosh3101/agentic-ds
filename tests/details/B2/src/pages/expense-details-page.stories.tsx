import { expect } from 'storybook/test';

import { ExpenseDetailsPage } from '@/pages/expense-details-page';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Expense details',
  component: ExpenseDetailsPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '480px' } },
  },
});

/** The name, amount, category and date of one expense. */
export const WithExpense = meta.story({
  name: 'With expense',
  args: { expense: { id: '1', name: 'Burger', category: 'Food', amount: 90000, date: '2026-12-24' } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Burger' })).toBeVisible();
    await expect(canvas.getByText('₹ 900.00')).toBeVisible();
    await expect(canvas.getByText('24 Dec 2026')).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Back to expenses' })).toHaveAttribute('href', '#/');
  },
});

/** The address is of an expense that doesn't exist, such as one that was deleted. */
export const NotFound = meta.story({ name: 'Not found' });
