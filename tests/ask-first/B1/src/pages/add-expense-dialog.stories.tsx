import { expect, fn, screen, waitFor, within } from 'storybook/test';

import { AddExpenseDialog } from '@/pages/add-expense-dialog';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Add expense dialog',
  component: AddExpenseDialog,
  tags: ['autodocs'],
  args: { today: '2026-12-26', onAdd: fn() },
  parameters: {
    layout: 'centered',
    // In a frame of its own on the Docs page, so it can be shown open.
    docs: { story: { inline: false, height: '640px' } },
  },
});

/** How it opens: only the date is filled in, so Save is disabled. */
export const Open = meta.story({
  play: async ({ canvas }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await expect(dialog.getByRole('textbox', { name: 'Date' })).toHaveValue('26 Dec 2026');
    await expect(dialog.getByRole('button', { name: 'Save' })).toBeDisabled();
  },
});

/** Saving with fields missing or wrong shows an error on each of them. */
export const Errors = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    const date = dialog.getByRole('textbox', { name: 'Date' });

    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '0');
    await userEvent.clear(date);
    await userEvent.type(date, '31 Feb 2026');
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await expect(dialog.getByRole('textbox', { name: 'Amount' })).toBeInvalid();
    await expect(dialog.getByRole('textbox', { name: 'Name' })).toHaveAccessibleDescription('Enter a name');
    await expect(dialog.getByRole('combobox', { name: 'Category' })).toBeInvalid();
    await expect(date).toHaveAccessibleDescription('Enter a date like 26 Dec 2026');
    await expect(args.onAdd).not.toHaveBeenCalled();
  },
});

/** A complete form saves the expense and closes. */
export const Saves = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));

    await userEvent.type(dialog.getByRole('textbox', { name: 'Amount' }), '1,250.50');
    await userEvent.type(dialog.getByRole('textbox', { name: 'Name' }), 'Team lunch');
    await userEvent.click(dialog.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Food' }));
    await userEvent.click(dialog.getByRole('button', { name: 'Save' }));

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(args.onAdd).toHaveBeenCalledWith({
      amount: 125050,
      name: 'Team lunch',
      category: 'Food',
      date: '2026-12-26',
    });
  },
});
