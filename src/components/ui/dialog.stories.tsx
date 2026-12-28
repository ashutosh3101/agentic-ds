import { useState, type ComponentProps } from 'react';
import { expect, screen, waitFor, within } from 'storybook/test';

import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

/** The dialog at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: {
    trigger: <Button>Open dialog</Button>,
    title: 'Title',
    children: 'Anything can go in here',
    cancel: 'Cancel',
    save: 'Save',
    saveDisabled: false,
    danger: false,
  },
  argTypes: {
    trigger: { control: false },
    children: { control: 'text' },
    onSave: { control: false },
    open: { control: false },
    onOpenChange: { control: false },
  },
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ComponentProps<typeof Dialog> }) => {
          const lines = [
            'trigger={<Button>Open dialog</Button>}',
            `title=${JSON.stringify(args.title)}`,
            args.cancel !== 'Cancel' && `cancel=${JSON.stringify(args.cancel)}`,
            args.save !== 'Save' && `save=${JSON.stringify(args.save)}`,
            args.saveDisabled && 'saveDisabled',
            args.danger && 'danger',
          ];
          return `<Dialog\n  ${lines.filter(Boolean).join('\n  ')}\n>\n  ${args.children}\n</Dialog>`;
        },
      },
    },
  },
  // Every way to close it, and that focus goes back to the button that opened it.
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open dialog' });
    const closed = () => waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    for (const name of ['Close', 'Cancel', 'Save']) {
      await userEvent.click(trigger);
      const dialog = await screen.findByRole('dialog', { name: 'Title' });
      await userEvent.click(within(dialog).getByRole('button', { name }));
      await closed();
    }

    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await closed();
    await waitFor(() => expect(trigger).toHaveFocus());
    trigger.blur();
  },
});

// Examples of the one Dialog, not kinds of their own. The component is the same in both.

/** A short form. It opens with the first field ready for typing, and Enter in a field saves. */
export const AddExpense = meta.story({
  name: 'Example: Add expense',
  render: () => (
    <Dialog trigger={<Button>Add expense</Button>} title="Add expense">
      <Input variant="amount" label="Amount" help="Include tax and tips" defaultValue="1,250.00" />
      <Select label="Category" options={['Food', 'Travel', 'Bills', 'Shopping']} defaultValue="Food" />
      <Input label="Date" defaultValue="26 Dec 2026" />
      <Input label="Note" placeholder="What was it for?" />
    </Dialog>
  ),
  parameters: {
    controls: { disable: true },
    // In a frame of its own on the Docs page, so it can be shown open.
    docs: { story: { inline: false, height: '640px' } },
  },
  play: async ({ canvas }) => {
    // Not `userEvent`: it focuses the button, which makes the Docs page jump down to this story.
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = await screen.findByRole('dialog', { name: 'Add expense' });
    await waitFor(() => expect(within(dialog).getByRole('textbox', { name: 'Amount' })).toHaveFocus());
  },
});

/**
 * Save stays disabled while every field is empty. Once something is filled in it works, and pressing
 * it shows an error on each field that still needs an answer.
 */
export const EmptyForm = meta.story({
  name: 'Example: Empty form',
  render: function EmptyForm() {
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [showErrors, setShowErrors] = useState(false);

    return (
      <Dialog
        trigger={<Button>Add expense</Button>}
        title="Add expense"
        saveDisabled={!amount && !note}
        onSave={() => {
          setShowErrors(true);
          return amount !== '';
        }}
        onOpenChange={() => {
          setAmount('');
          setNote('');
          setShowErrors(false);
        }}
      >
        <Input
          variant="amount"
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          error={showErrors && !amount ? 'Enter an amount' : undefined}
        />
        <Input
          label="Note"
          placeholder="What was it for?"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </Dialog>
    );
  },
  parameters: {
    controls: { disable: true },
    docs: { story: { inline: false, height: '440px' } },
  },
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const dialog = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    const save = dialog.getByRole('button', { name: 'Save' });
    const amount = dialog.getByRole('textbox', { name: 'Amount' });
    const note = dialog.getByRole('textbox', { name: 'Note' });

    // Empty: Save is disabled, and Enter in a field doesn't save either.
    await expect(save).toBeDisabled();
    await userEvent.type(amount, '{Enter}');
    await expect(amount).toBeValid();
    await expect(amount).toBeVisible();

    // Partly filled: Save works, and shows what is missing.
    await userEvent.type(note, 'Lunch');
    await expect(save).toBeEnabled();
    await userEvent.click(save);
    await expect(amount).toHaveAccessibleDescription('Enter an amount');

    // Empty again, the way people first see it.
    await userEvent.clear(note);
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    canvas.getByRole('button', { name: 'Add expense' }).click();
    const reopened = within(await screen.findByRole('dialog', { name: 'Add expense' }));
    await expect(reopened.getByRole('button', { name: 'Save' })).toBeDisabled();
  },
});

/** Asks before deleting. `danger` makes the main button red, and the title and button both say what happens. */
export const DeleteExpense = meta.story({
  name: 'Example: Delete expense',
  render: () => (
    <Dialog trigger={<Button variant="danger">Delete</Button>} title="Delete expense?" save="Delete" danger>
      <p>This removes “Burger” from your expenses. You can’t undo it.</p>
    </Dialog>
  ),
  parameters: {
    controls: { disable: true },
    docs: { story: { inline: false, height: '360px' } },
  },
  play: async ({ canvas }) => {
    canvas.getByRole('button', { name: 'Delete' }).click();
    const dialog = await screen.findByRole('dialog', { name: 'Delete expense?' });
    // Never starts on Delete, so Enter can't delete by accident.
    await waitFor(() => expect(within(dialog).getByRole('button', { name: 'Close' })).toHaveFocus());
  },
});
