import { expect, fn } from 'storybook/test';

import preview from '../../.storybook/preview';
import { AccountDeletedScreen } from './account-deleted-screen';

const meta = preview.meta({
  component: AccountDeletedScreen,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div data-surface="subtle" className="w-135 max-w-[calc(100vw-4rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'centered' },
  args: { onCreateAccount: fn() },
});

/** Shows right after the account is deleted. */
export const Default = meta.story({
  play: async ({ args, canvas, userEvent, viewMode }) => {
    if (viewMode === 'docs') return;
    await userEvent.click(canvas.getByRole('button', { name: 'Create new account' }));
    await expect(args.onCreateAccount).toHaveBeenCalledOnce();
  },
});
