import { expect, fn, screen, waitFor, within } from 'storybook/test';

import { AddExpenseDialog } from '@/components/add-expense-dialog';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Expenses/Add expense dialog',
  component: AddExpenseDialog,
  tags: ['autodocs'],
  args: { today: '2026-12-26', onAdd: fn() },
  parameters: {
    layout: 'centered',
    // In a frame of its own on the Docs page, so it can be shown open.
    docs: { story: { inline: false, height: '640px' } },
  },
});

/** How it opens: today's date is filled in, and Save is disabled until something else is too. */
export const Empty = meta.story({
  play: async ({ canvas }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await expect(dialog.getByRole('textbox', { name: 'Date' })).toHaveValue('26 Dec 2026');
    await expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled();
  },
});

/** Saving with some fields filled in shows an error on each one that is missing or wrong. */
export const Errors = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    const date = dialog.getByRole('textbox', { name: 'Date' });

    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '0');
    await userEvent.clear(date);
    await userEvent.type(date, '31 Feb 2026');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await expect(dialog.getByRole('textbox', { name: 'Amount' })).toBeInvalid();
    await expect(dialog.getByRole('textbox', { name: 'Name' })).toBeInvalid();
    await expect(dialog.getByRole('combobox', { name: 'Category' })).toBeInvalid();
    await expect(date).toBeInvalid();
    await expect(args.onAdd).not.toHaveBeenCalled();
  },
});

/** With every field right, saving adds the expense and closes the dialog. */
export const Saved = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));

    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '1,250.50');
    await userEvent.type(dialog.getByRole('textbox', { name: 'Name' }), 'Dinner');
    await userEvent.click(dialog.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Food' }));
    await userEvent.click(await dialog.findByRole('button', { name: 'Save' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onAdd).toHaveBeenCalledWith({
      amount: 125050,
      name: 'Dinner',
      category: 'Food',
      date: '2026-12-26',
    });
  },
});
