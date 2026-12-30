import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';

import type { Expense } from '@/lib/expenses';
import { ExpensesScreen } from '@/screens/expenses-screen';
import preview from '../../.storybook/preview';

const expenses: Expense[] = [
  { id: '1', note: 'Burger', category: 'Food', amount: 90000, date: '2026-12-24' },
  { id: '2', note: 'Metro card', category: 'Travel', amount: 50000, date: '2026-12-20' },
  { id: '3', note: 'Electricity', category: 'Bills', amount: 234000, date: '2026-12-05' },
  { id: '4', note: 'Running shoes', category: 'Shopping', amount: 499900, date: '2026-11-18' },
  { id: '5', note: 'Movie tickets', category: 'Entertainment', amount: 78000, date: '2026-11-07' },
];

const meta = preview.meta({
  component: ExpensesScreen,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false, height: '640px' } },
  },
  args: { expenses, onAdd: fn(), onDelete: fn(), today: '2026-12-26' },
  // Keeps the expenses, so adding and deleting work in the stories.
  render: function Render(args) {
    const [current, setCurrent] = useState(args.expenses);
    return (
      <ExpensesScreen
        {...args}
        expenses={current}
        onAdd={(expense) => {
          args.onAdd(expense);
          setCurrent([...current, { ...expense, id: String(current.length + 1) }]);
        }}
        onDelete={(id) => {
          args.onDelete(id);
          setCurrent(current.filter((expense) => expense.id !== id));
        }}
      />
    );
  },
});

/** Opens on this month, newest expense first. */
export const ThisMonth = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('₹ 3,740.00')).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
  },
});

/** Choosing another month changes the list and the total. */
export const AnotherMonth = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Month' }));
    await userEvent.click(await screen.findByRole('option', { name: 'November 2026' }));
    await expect(await canvas.findByText('₹ 5,779.00')).toBeVisible();
    await expect(canvas.getByText('Running shoes')).toBeVisible();
    await expect(canvas.queryByText('Burger')).not.toBeInTheDocument();
  },
});

/** Nothing was spent this month, but there are expenses in other months. */
export const EmptyMonth = meta.story({
  args: { expenses: expenses.slice(3) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No expenses in December 2026')).toBeVisible();
    await expect(canvas.getByText('₹ 0.00')).toBeVisible();
  },
});

/** Nothing has been added yet. */
export const NoExpenses = meta.story({
  args: { expenses: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No expenses yet')).toBeVisible();
  },
});

/** An expense from another month: the screen goes to that month, so the new expense is in view. */
export const AddToAnotherMonth = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '349');
    await userEvent.click(dialog.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Bills' }));
    const date = dialog.getByRole('textbox', { name: 'Date' });
    await userEvent.clear(date);
    await userEvent.type(date, '3 Oct 2026');
    await userEvent.type(dialog.getByRole('textbox', { name: 'Note' }), 'Phone recharge{Enter}');

    await waitFor(() => expect(canvas.getByRole('combobox', { name: 'Month' })).toHaveTextContent('October 2026'));
    await expect(canvas.getByText('Phone recharge')).toBeVisible();
  },
});

/** Deleting asks first. Cancel keeps the expense. */
export const DeleteExpense = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const remove = canvas.getByRole('button', { name: 'Remove Burger' });
    await userEvent.click(remove);
    let dialog = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onDelete).not.toHaveBeenCalled();

    await userEvent.click(remove);
    dialog = within(await screen.findByRole('dialog', { name: 'Delete expense?' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Delete expense' }));
    await waitFor(() => expect(canvas.queryByText('Burger')).not.toBeInTheDocument());
    await expect(args.onDelete).toHaveBeenCalledWith('1');
    await expect(canvas.getByText('₹ 2,840.00')).toBeVisible();
  },
});
