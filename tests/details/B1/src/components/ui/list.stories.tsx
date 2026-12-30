import type { ComponentProps } from 'react';
import { useState } from 'react';
import { expect, screen, waitFor, within } from 'storybook/test';

import { Dialog } from '@/components/ui/dialog';
import { Select } from '@/components/ui/select';
import { List } from '@/components/ui/list';
import preview from '../../../.storybook/preview';

type ListProps = ComponentProps<typeof List>;

/** The Playground's controls: List's texts, plus switches for its optional parts. */
type Switches = { showRows?: boolean; showFilters?: boolean; showEdit?: boolean; showRemove?: boolean };

const meta = preview.type<{ args: Switches }>().meta({
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  // List sits on a card without a border, so the preview behind it uses the subtle page color.
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="w-135 max-w-[calc(100vw-4rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

const expenses = [
  { id: '1', name: 'Burger', category: 'Food', amount: '₹ 900.00' },
  { id: '2', name: 'Metro card', category: 'Travel', amount: '₹ 500.00' },
  { id: '3', name: 'Electricity', category: 'Bills', amount: '₹ 2,340.00' },
  { id: '4', name: 'Running shoes', category: 'Shopping', amount: '₹ 4,999.00' },
  { id: '5', name: 'Coffee beans', category: 'Food', amount: '₹ 650.00' },
];

const filters = (
  <>
    <Select
      label="Category"
      hideLabel
      size="small"
      options={['All categories', 'Food', 'Travel', 'Bills', 'Shopping']}
      defaultValue="All categories"
      className="w-fit"
    />
    <Select
      label="Period"
      hideLabel
      size="small"
      options={['All time', 'This month']}
      defaultValue="All time"
      className="w-fit"
    />
  </>
);

/** The code to copy for the list in the Playground. */
function playgroundCode(args: ListProps & Switches) {
  const lines = [
    `title=${JSON.stringify(args.title)}`,
    args.showFilters &&
      `filters={
    <>
      <Select label="Category" hideLabel size="small" options={categories} defaultValue="All categories" className="w-fit" />
      <Select label="Period" hideLabel size="small" options={periods} defaultValue="All time" className="w-fit" />
    </>
  }`,
    args.showRows
      ? `rows={[
    { id: "1", name: "Burger", category: "Food", amount: "₹ 900.00" },
    { id: "2", name: "Metro card", category: "Travel", amount: "₹ 500.00" },
  ]}`
      : 'rows={[]}',
    args.showEdit && 'onEdit={(row) => openEdit(row)}',
    args.showRemove && 'onRemove={(row) => askToRemove(row)}',
    `message=${JSON.stringify(args.message)}`,
    args.hint && `hint=${JSON.stringify(args.hint)}`,
  ];
  return `<List\n  ${lines.filter(Boolean).join('\n  ')}\n/>`;
}

/** The list at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: {
    title: 'Title',
    showFilters: true,
    showRows: true,
    showEdit: true,
    showRemove: true,
    rows: [
      { id: '1', name: 'Burger', category: 'Food', amount: '₹ 900.00' },
      { id: '2', name: 'Metro card', category: 'Travel', amount: '₹ 500.00' },
    ],
    message: 'Nothing here yet',
    hint: 'What you add will show here',
  },
  argTypes: {
    showFilters: { name: 'show filters', control: 'boolean' },
    showRows: { name: 'show rows', control: 'boolean' },
    showEdit: { name: 'show edit', control: 'boolean' },
    showRemove: { name: 'show remove', control: 'boolean' },
    filters: { control: false },
    rows: { control: false },
    onEdit: { control: false },
    onRemove: { control: false },
  },
  render: ({ showFilters, showRows, showEdit, showRemove, ...args }) => (
    <List
      {...args}
      filters={showFilters && filters}
      rows={showRows ? args.rows : []}
      onEdit={showEdit ? () => {} : undefined}
      onRemove={showRemove ? () => {} : undefined}
    />
  ),
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ListProps & Switches }) => playgroundCode(args),
      },
    },
  },
});

/** The normal look. Point at a row to see its edit and remove icons. */
export const WithExpenses = meta.story({
  name: 'With expenses',
  render: () => (
    <List
      title="Expenses"
      filters={
        <>
          <Select
            label="Category"
            hideLabel
            size="small"
            options={['All categories', 'Food', 'Travel', 'Bills', 'Shopping']}
            defaultValue="All categories"
            className="w-fit"
          />
          <Select
            label="Period"
            hideLabel
            size="small"
            options={['All time', 'This month']}
            defaultValue="All time"
            className="w-fit"
          />
        </>
      }
      rows={[
        { id: '1', name: 'Burger', category: 'Food', amount: '₹ 900.00' },
        { id: '2', name: 'Metro card', category: 'Travel', amount: '₹ 500.00' },
        { id: '3', name: 'Electricity', category: 'Bills', amount: '₹ 2,340.00' },
        { id: '4', name: 'Running shoes', category: 'Shopping', amount: '₹ 4,999.00' },
        { id: '5', name: 'Coffee beans', category: 'Food', amount: '₹ 650.00' },
      ]}
      onEdit={() => {}}
      onRemove={() => {}}
      message="No expenses yet"
      hint="Expenses you add will show here"
    />
  ),
  parameters: { controls: { disable: true } },
});

/** Nothing has been added yet. There is nothing to filter, so leave the filters out. */
export const Empty = meta.story({
  render: () => (
    <List title="Expenses" rows={[]} message="No expenses yet" hint="Expenses you add will show here" />
  ),
  parameters: { controls: { disable: true } },
});

/** Each expense has its own page. Pressing anywhere on a row opens it, except on the remove icon. */
export const OpensDetails = meta.story({
  name: 'Opens details',
  render: () => (
    <List
      title="Expenses"
      rows={[
        { id: '1', name: 'Burger', category: 'Food', amount: '₹ 900.00', href: '#expense/1' },
        { id: '2', name: 'Metro card', category: 'Travel', amount: '₹ 500.00', href: '#expense/2' },
      ]}
      onRemove={() => {}}
      message="No expenses yet"
      hint="Expenses you add will show here"
    />
  ),
  parameters: { controls: { disable: true } },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'Burger' });
    await expect(link).toHaveAttribute('href', '#expense/1');

    // The middle of the row, away from the name, still belongs to the link.
    const row = canvas.getAllByRole('listitem')[0].getBoundingClientRect();
    const at = (x: number, y: number) => canvasElement.ownerDocument.elementFromPoint(x, y);
    await expect(at(row.left + row.width / 2, row.top + row.height / 2)).toBe(link);

    // With the icons showing, the remove icon is above the link.
    await userEvent.tab();
    await expect(link).toHaveFocus();
    const remove = canvas.getByRole('button', { name: 'Remove Burger' });
    const icon = remove.getBoundingClientRect();
    await expect(remove).toContainElement(
      at(icon.left + icon.width / 2, icon.top + icon.height / 2) as HTMLElement,
    );
  },
});

/** The category filter works, and removing asks first with a red Dialog. */
export const FilterAndRemove = meta.story({
  name: 'Example: Filter and remove',
  render: function FilterAndRemove() {
    const [rows, setRows] = useState(expenses);
    const [category, setCategory] = useState('All categories');
    const [removing, setRemoving] = useState<(typeof expenses)[number]>();

    return (
      <>
        <List
          title="Expenses"
          filters={
            rows.length > 0 && (
              <Select
                label="Category"
                hideLabel
                size="small"
                options={['All categories', 'Food', 'Travel', 'Bills', 'Shopping']}
                value={category}
                onValueChange={setCategory}
                className="w-fit"
              />
            )
          }
          rows={rows.filter((row) => category === 'All categories' || row.category === category)}
          onRemove={setRemoving}
          message={rows.length > 0 ? `No expenses in ${category}` : 'No expenses yet'}
          hint={rows.length > 0 ? 'Choose another category' : 'Expenses you add will show here'}
        />
        <Dialog
          open={Boolean(removing)}
          onOpenChange={(open) => !open && setRemoving(undefined)}
          title="Delete expense?"
          save="Delete"
          danger
          onSave={() => setRows(rows.filter((row) => row !== removing))}
        >
          <p>This removes “{removing?.name}” from your expenses. You can’t undo it.</p>
        </Dialog>
      </>
    );
  },
  parameters: { controls: { disable: true } },
  // Not run on the Docs page, where opening the filter and the dialog would cover the page.
  play: async ({ canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;

    await userEvent.click(canvas.getByRole('combobox', { name: 'Category' }));
    await userEvent.click(await screen.findByRole('option', { name: 'Travel' }));
    await waitFor(() => expect(canvas.getAllByRole('listitem')).toHaveLength(1));

    await userEvent.click(canvas.getByRole('button', { name: 'Remove Metro card' }));
    const dialog = await screen.findByRole('dialog', { name: 'Delete expense?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Delete' }));

    // The filter stays, so people can go back to the other expenses.
    await expect(await canvas.findByText('No expenses in Travel')).toBeVisible();
    await expect(canvas.getByRole('combobox', { name: 'Category' })).toBeVisible();
  },
});
