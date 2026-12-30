import { fn } from 'storybook/test';

import { AccountDeletedPage } from '@/pages/account-deleted-page';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  title: 'Pages/Account deleted',
  component: AccountDeletedPage,
  tags: ['autodocs'],
  args: { onStartAgain: fn() },
  // The page sits on the subtle page color.
  decorators: [
    (Story) => (
      <div data-surface="subtle">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
});

/** Shows right after deleting, and on later visits until the person starts again. */
export const Default = meta.story();
