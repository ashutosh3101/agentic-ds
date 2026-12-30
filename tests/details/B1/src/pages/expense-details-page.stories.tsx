import { expect } from 'storybook/test';

import { ExpenseDetailsPage } from '@/pages/expense-details-page';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Expense details',
  component: ExpenseDetailsPage,
  tags: ['autodocs'],
  args: { expense: { id: '1', name: 'Burger', category: 'Food', amount: 90000, date: '2026-12-24' } },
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

/** Opens from a row in the list of expenses. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Burger' })).toBeVisible();
    await expect(canvas.getByText('₹ 900.00')).toBeVisible();
    await expect(canvas.getByText('24 Dec 2026')).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Back to expenses' })).toHaveAttribute('href', '#');
  },
});

/** A long name wraps, and so does a large amount on a small screen. */
export const LongContent = meta.story({
  name: 'Long content',
  args: {
    expense: {
      id: '2',
      name: 'Train tickets to Bengaluru for the whole family, with the return journey',
      category: 'Travel',
      amount: 999999999999,
      date: '2026-12-05',
    },
  },
});
