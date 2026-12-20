import preview from '../../../.storybook/preview';
import { Badge } from './badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table';

const invoices = [
  { id: 'INV-001', status: 'Paid', method: 'Card', amount: 250 },
  { id: 'INV-002', status: 'Pending', method: 'PayPal', amount: 150 },
  { id: 'INV-003', status: 'Overdue', method: 'Bank transfer', amount: 350 },
  { id: 'INV-004', status: 'Paid', method: 'Card', amount: 450 },
];

const statusVariant = {
  Paid: 'secondary',
  Pending: 'outline',
  Overdue: 'destructive',
} as const;

const meta = preview.meta({
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right">${inv.amount.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
});

export const Default = meta.story({});

export const WithCaptionAndFooter = meta.story({
  render: (args) => (
    <Table {...args}>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>
              <Badge variant={statusVariant[inv.status as keyof typeof statusVariant]}>
                {inv.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">${inv.amount.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">
            ${invoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2)}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
});

export const SelectedRow = meta.story({
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv, i) => (
          <TableRow key={inv.id} data-state={i === 1 ? 'selected' : undefined}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell className="text-right">${inv.amount.toFixed(2)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
});

export const Empty = meta.story({
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
            No invoices yet.
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
});
