import type { ComponentProps } from 'react';
import { useState } from 'react';
import { expect, fn, screen, waitFor, within } from 'storybook/test';

import preview from '../../.storybook/preview';
import { ExpensesScreen } from './expenses-screen';

/** Keeps the expenses, the way the app does. */
function WithState({ expenses: initial, onAdd, onDelete, ...props }: ComponentProps<typeof ExpensesScreen>) {
  const [expenses, setExpenses] = useState(initial);
  return (
    <ExpensesScreen
      {...props}
      expenses={expenses}
      onAdd={(expense) => {
        onAdd(expense);
        setExpenses([...expenses, { ...expense, id: `new-${expenses.length}` }]);
      }}
      onDelete={(id) => {
        onDelete(id);
        setExpenses(expenses.filter((expense) => expense.id !== id));
      }}
    />
  );
}

const meta = preview.meta({
  component: ExpensesScreen,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="w-135 max-w-[calc(100vw-4rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  args: {
    today: new Date(2026, 11, 26),
    expenses: [
      { id: '1', note: 'Burger', category: 'Food', amount: 90000, date: '2026-12-26' },
      { id: '2', note: 'Metro card', category: 'Travel', amount: 50000, date: '2026-12-20' },
      { id: '3', note: '', category: 'Bills', amount: 234000, date: '2026-12-05' },
      { id: '4', note: 'Groceries', category: 'Food', amount: 186000, date: '2026-11-18' },
    ],
    onAdd: fn(),
    onDelete: fn(),
  },
  render: (args) => <WithState {...args} />,
});

/** The current month, newest first. An expense without a note goes by its category. */
export const WithExpenses = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3);
    await expect(canvas.getByText('₹ 3,740.00')).toBeVisible();
  },
});

/** Nothing has been added yet. */
export const Empty = meta.story({
  args: { expenses: [] },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No expenses in December 2026')).toBeVisible();
    await expect(canvas.getByText('₹ 0.00')).toBeVisible();
  },
});

/** Choosing another month changes both the list and the total. */
export const ChangeMonth = meta.story({
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('combobox', { name: 'Month' }));
    await userEvent.click(await screen.findByRole('option', { name: 'November 2026' }));
    await expect(await canvas.findByRole('heading', { name: 'November 2026' })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
    await expect(canvas.getByText('Total spent').parentElement).toHaveTextContent('₹ 1,860.00');
  },
});

/** Deleting asks first, then the total goes down. */
export const DeleteExpense = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Remove Metro card' }));
    const dialog = await screen.findByRole('dialog', { name: 'Delete expense?' });
    await expect(args.onDelete).not.toHaveBeenCalled();
    await userEvent.click(within(dialog).getByRole('button', { name: 'Delete' }));

    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(2));
    await expect(args.onDelete).toHaveBeenCalledWith('2');
    await expect(canvas.getByText('₹ 3,240.00')).toBeVisible();
  },
});

/** Adding an expense from another month goes to that month, so it is always in view. */
export const AddToAnotherMonth = meta.story({
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '300');
    await userEvent.click(dialog.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Travel' }));
    const date = dialog.getByRole('textbox', { name: 'Date' });
    await userEvent.clear(date);
    await userEvent.type(date, '3 Oct 2026');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await expect(await canvas.findByRole('heading', { name: 'October 2026' })).toBeVisible();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1);
  },
});
