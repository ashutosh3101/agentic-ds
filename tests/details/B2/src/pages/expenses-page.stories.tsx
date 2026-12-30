import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';

import type { Expense } from '@/lib/expenses';
import { ExpensesPage } from '@/pages/expenses-page';
import preview from '../../.storybook/preview';

const expenses: Expense[] = [
  { id: '1', name: 'Burger', category: 'Food', amount: 90000, date: '2026-12-24' },
  { id: '2', name: 'Metro card', category: 'Travel', amount: 50000, date: '2026-12-18' },
  { id: '3', name: 'Electricity', category: 'Bills', amount: 234000, date: '2026-12-05' },
  { id: '4', name: 'Running shoes', category: 'Shopping', amount: 499900, date: '2026-11-21' },
  { id: '5', name: 'Coffee beans', category: 'Food', amount: 65000, date: '2026-11-09' },
];

const meta = preview.meta({
  title: 'Pages/Expenses',
  component: ExpensesPage,
  tags: ['autodocs'],
  args: { expenses, today: '2026-12-26', onAdd: fn(), onDelete: fn() },
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '640px' } },
  },
});

/** This month's expenses, newest first, and their total. Clicking one opens its details. */
export const WithExpenses = meta.story({
  name: 'With expenses',
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(canvas.getByText('₹ 3,740.00')).toBeVisible();
    await expect(canvas.getByRole('link', { name: 'Burger' })).toHaveAttribute('href', '#/expenses/1');
  },
});

/** Nothing has been added yet. */
export const Empty = meta.story({ args: { expenses: [] } });

/** Choosing another month changes both the list and the total. */
export const ChangeMonth = meta.story({
  name: 'Example: Change month',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Month' }));
    await userEvent.click(await screen.findByRole('option', { name: 'November 2026' }));
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(2));
    await expect(canvas.getByText('₹ 5,649.00')).toBeVisible();
  },
});

/** Adding an expense shows its month. Deleting one asks first. Both update the total. */
export const AddAndDelete = meta.story({
  name: 'Example: Add and delete',
  render: function AddAndDelete(args) {
    const [current, setCurrent] = useState(args.expenses);
    return (
      <ExpensesPage
        {...args}
        expenses={current}
        onAdd={(expense) => setCurrent([...current, { ...expense, id: 'new' }])}
        onDelete={(id) => setCurrent(current.filter((expense) => expense.id !== id))}
      />
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const form = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await userEvent.type(form.getByRole('textbox', { name: 'Amount' }), '300');
    await userEvent.type(form.getByRole('textbox', { name: 'Name' }), 'Bus ticket');
    await userEvent.click(form.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Travel' }));
    const date = await form.findByRole('textbox', { name: 'Date' });
    await userEvent.clear(date);
    await userEvent.type(date, '3 Oct 2026');
    await userEvent.click(form.getByRole('button', { name: 'Save' }));

    await expect(await canvas.findByRole('heading', { name: 'October 2026' })).toBeVisible();
    await expect(canvas.getAllByText('₹ 300.00')).toHaveLength(2); // The total and the row.

    await userEvent.click(canvas.getByRole('button', { name: 'Remove Bus ticket' }));
    const confirm = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(confirm.getByRole('button', { name: 'Delete expense' }));
    await expect(await canvas.findByText('No expenses in October 2026')).toBeVisible();
    await expect(canvas.getByText('₹ 0.00')).toBeVisible();
  },
});
