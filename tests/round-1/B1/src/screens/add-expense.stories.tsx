import { expect, fn, screen, waitFor, within } from 'storybook/test';

import preview from '../../.storybook/preview';
import { AddExpense } from './add-expense';

const meta = preview.meta({
  component: AddExpense,
  tags: ['autodocs'],
  args: { today: new Date(2026, 11, 26), onAdd: fn() },
  parameters: { layout: 'centered' },
});

/** Save is disabled until something is filled in. */
export const EmptyForm = meta.story({
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await expect(dialog.getByRole('textbox', { name: 'Date' })).toHaveValue('26 Dec 2026');
    await expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled();
  },
});

/** Saving with something missing or wrong shows an error on each of those fields. */
export const WithErrors = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '0');
    const date = dialog.getByRole('textbox', { name: 'Date' });
    await userEvent.clear(date);
    await userEvent.type(date, '31 Feb 2026');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await expect(dialog.getByText(/Enter an amount above zero/)).toBeVisible();
    await expect(dialog.getByText('Choose a category')).toBeVisible();
    await expect(dialog.getByText(/Enter a date/)).toBeVisible();
    await expect(args.onAdd).not.toHaveBeenCalled();
  },
});

/** A complete form saves and closes. */
export const Saves = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Add expense' }));
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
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
