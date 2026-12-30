import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';

import type { Expense } from '@/lib/expenses';
import { ExpensesPage } from '@/pages/expenses-page';
import preview from '../../.storybook/preview';

const expenses: Expense[] = [
  { id: '1', name: 'Burger', category: 'Food', amount: 90000, date: '2026-12-24' },
  { id: '2', name: 'Metro card', category: 'Travel', amount: 50000, date: '2026-12-12' },
  { id: '3', name: 'Electricity', category: 'Bills', amount: 234000, date: '2026-12-05' },
  { id: '4', name: 'Running shoes', category: 'Shopping', amount: 499900, date: '2026-11-21' },
];

const meta = preview.meta({
  title: 'Pages/Expenses',
  component: ExpensesPage,
  tags: ['autodocs'],
  args: { expenses, today: '2026-12-26', onAdd: fn(), onRemove: fn() },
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

/** The current month, with its total. */
export const WithExpenses = meta.story({
  name: 'With expenses',
  play: async ({ canvas }) => {
    await expect(canvas.getByText('₹ 3,740.00')).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(canvas.getByRole('link', { name: 'Burger' })).toHaveAttribute('href', '#expense/1');
  },
});

/** Nothing was spent this month. */
export const Empty = meta.story({ args: { expenses: [] } });

/** Coming back from an expense of an earlier month shows that month again. */
export const StartMonth = meta.story({
  name: 'Start month',
  args: { startMonth: '2026-11' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox', { name: 'Month' })).toHaveTextContent('November 2026');
    await expect(canvas.getByRole('link', { name: 'Running shoes' })).toBeVisible();
  },
});

/** Changing month changes the list and the total. */
export const ChangeMonth = meta.story({
  name: 'Example: Change month',
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;

    await userEvent.click(canvas.getByRole('combobox', { name: 'Month' }));
    await userEvent.click(await screen.findByRole('option', { name: 'November 2026' }));
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(1));
    await expect(canvas.getByText('Running shoes')).toBeVisible();
    await expect(canvas.getAllByText('₹ 4,999.00')).toHaveLength(2);
  },
});

/** An expense added to another month opens that month. Deleting asks first. Both update the total. */
export const AddAndDelete = meta.story({
  name: 'Example: Add and delete',
  render: function AddAndDelete(args) {
    const [rows, setRows] = useState(args.expenses);
    return (
      <ExpensesPage
        {...args}
        expenses={rows}
        onAdd={(expense) => setRows([{ ...expense, id: 'new' }, ...rows])}
        onRemove={(id) => setRows(rows.filter((row) => row.id !== id))}
      />
    );
  },
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;

    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const form = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await userEvent.type(form.getByRole('textbox', { name: 'Amount' }), '1');
    await userEvent.type(form.getByRole('textbox', { name: 'Name' }), 'Tea');
    await userEvent.click(form.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Food' }));
    await userEvent.clear(form.getByRole('textbox', { name: 'Date' }));
    await userEvent.type(form.getByRole('textbox', { name: 'Date' }), '2 Nov 2026');
    await userEvent.click(form.getByRole('button', { name: 'Save' }));

    await expect(await canvas.findByText('₹ 5,000.00')).toBeVisible();
    await expect(canvas.getByRole('combobox', { name: 'Month' })).toHaveTextContent('November 2026');

    await userEvent.click(canvas.getByRole('button', { name: 'Remove Running shoes' }));
    const confirm = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(confirm.getByRole('button', { name: 'Delete expense' }));
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(1));
    await expect(canvas.getAllByText('₹ 1.00')).toHaveLength(2);
  },
});
