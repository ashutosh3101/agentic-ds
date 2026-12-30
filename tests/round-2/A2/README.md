# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expenses app, built from the components (http://localhost:5193):

```bash
npm run dev
```

- `#/` – expenses for one month, with the month's total
- `#/settings` – profile and account deletion
- `#/components` – demo page with every component and a light/dark toggle

The app has no server or sign-in. It opens on an example account and keeps its data in this browser's `localStorage`.

Storybook with stories for each component (http://localhost:6123). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – picks the page from the URL
- `src/expenses/` – the expenses app
- `src/DemoPage.tsx` – the demo page
- `.storybook/` – Storybook config
