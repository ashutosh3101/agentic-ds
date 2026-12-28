import type { ComponentProps } from 'react';

import { Card } from '@/components/ui/card';
import preview from '../../../.storybook/preview';

const meta = preview.meta({
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  // Card has no border, so the preview behind it uses the subtle page color.
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="flex w-135 max-w-full flex-col gap-6">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'centered',
    playground: true,
  },
});

/** The card at the top of the Docs page, for trying the controls. Not in the sidebar, and hidden from agents. */
export const Playground = meta.story({
  tags: ['!dev', '!manifest'],
  args: { children: 'Anything can go in here' },
  argTypes: {
    children: { control: 'text' },
    className: { control: false },
  },
  parameters: {
    docs: {
      source: {
        type: 'auto', // `transform` is ignored with the project's `dynamic`
        transform: (_code: string, { args }: { args: ComponentProps<typeof Card> }) =>
          `<Card>${args.children}</Card>`,
      },
    },
  },
});

/**
 * How to arrange what's inside. The text here only names the layouts.
 *
 * - **Column:** the normal layout, for most content, such as a form. Items stack from top to bottom.
 * - **Row:** two things side by side, such as a total and its filter.
 */
export const Layout = meta.story({
  render: () => (
    <>
      <Card>
        <p>Column</p>
        <p>Second item</p>
      </Card>
      <Card className="flex-row justify-between">
        <p>Row</p>
        <p>Second item</p>
      </Card>
    </>
  ),
  parameters: { controls: { disable: true } },
});
