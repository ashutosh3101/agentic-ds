import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/screens/screen';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  component: Screen,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { title: 'Title', children: <Card>Content</Card> },
});

/** A title and its cards. */
export const TitleOnly = meta.story();

/** Buttons sit across from the title, and move below it when they don't fit. */
export const WithActions = meta.story({
  args: {
    actions: (
      <>
        <Button variant="secondary">Secondary</Button>
        <Button>Primary</Button>
      </>
    ),
  },
});
