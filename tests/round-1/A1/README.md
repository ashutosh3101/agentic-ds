# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expenses app, and the demo page with every component:

```bash
npm run dev
```

- http://localhost:5181 – expenses by month, with a total. Add and delete expenses here
- http://localhost:5181/#/settings – profile and delete account
- http://localhost:5181/#/components – every component, with a light/dark toggle

The app has no server or sign-in. Everything is saved in the browser's local storage.

Storybook with stories for each component (http://localhost:6111). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `scripts/check-design/` – compares the components with their Elyx designs. Run `npm run check:design`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/expenses/` – the expenses app, built from the components
- `src/Root.tsx` – picks the page from the URL
- `src/App.tsx` – the demo page
- `.storybook/` – Storybook config
