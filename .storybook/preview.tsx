import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import addonPseudoStates from 'storybook-addon-pseudo-states';
import addonThemes, { withThemeByClassName } from '@storybook/addon-themes';

// Loads Tailwind and the shadcn theme tokens, same as the app.
import '../src/index.css';
import { DocsPage } from './docs-page';

export default definePreview({
  addons: [addonA11y(), addonDocs(), addonThemes(), addonPseudoStates()],
  decorators: [
    // Toolbar toggle: adds/removes the `dark` class on <html>.
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
    (Story) => (
      <div className="bg-background p-4 text-foreground">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      page: DocsPage,
      // Without this, "Show code" is empty for stories whose `render` takes no args.
      source: { type: 'dynamic' },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
