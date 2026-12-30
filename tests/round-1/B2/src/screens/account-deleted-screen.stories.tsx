import { expect, fn } from 'storybook/test';

import { AccountDeletedScreen } from '@/screens/account-deleted-screen';
import preview from '../../.storybook/preview';

const meta = preview.meta({
  component: AccountDeletedScreen,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { onStartAgain: fn() },
});

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start again' }));
    await expect(args.onStartAgain).toHaveBeenCalledOnce();
  },
});
