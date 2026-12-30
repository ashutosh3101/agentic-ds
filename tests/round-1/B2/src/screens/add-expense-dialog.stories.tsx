import { expect, fn, screen, waitFor, within } from 'storybook/test';

import { AddExpenseDialog } from '@/screens/add-expense-dialog';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  component: AddExpenseDialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: { story: { inline: false, height: '640px' } },
  },
  args: { onAdd: fn(), today: '2026-12-26' },
});

async function openDialog(canvas: { getByRole: typeof screen.getByRole }) {
  canvas.getByRole('button', { name: 'Add expense' }).click();
  return within(await screen.findByRole('dialog', { name: 'Add expense' }));
}

/** Only the date is filled in, so Save is disabled. */
export const Empty = meta.story({
  play: async ({ canvas }) => {
    const dialog = await openDialog(canvas);
    await expect(dialog.getByRole('textbox', { name: 'Date' })).toHaveValue('26 Dec 2026');
    await expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled();
  },
});

/** Saving with fields missing or wrong shows what to fix, and adds nothing. */
export const WithErrors = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const dialog = await openDialog(canvas);
    const amount = dialog.getByRole('textbox', { name: 'Amount' });
    const date = dialog.getByRole('textbox', { name: 'Date' });
    await userEvent.type(amount, 'abc');
    await userEvent.clear(date);
    await userEvent.type(date, '31 Feb 2026');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await expect(amount).toHaveAccessibleDescription('Enter an amount above zero, such as 250.00');
    await expect(dialog.getByRole('combobox', { name: 'Category' })).toHaveAccessibleDescription('Choose a category');
    await expect(date).toHaveAccessibleDescription('Enter a date, such as 26 Dec 2026');
    await expect(dialog.getByRole('textbox', { name: 'Note' })).toHaveAccessibleDescription('Enter what it was for');
    await expect(args.onAdd).not.toHaveBeenCalled();
  },
});

/** Everything is filled in. Saving adds the expense and closes the dialog. */
export const Saved = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const dialog = await openDialog(canvas);
    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '1,250.50');
    await userEvent.click(dialog.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Food' }));
    await userEvent.type(dialog.getByRole('textbox', { name: 'Note' }), 'Dinner');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onAdd).toHaveBeenCalledWith({
      amount: 125050,
      category: 'Food',
      date: '2026-12-26',
      note: 'Dinner',
    });
  },
});
