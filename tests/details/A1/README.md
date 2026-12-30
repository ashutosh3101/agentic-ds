# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expenses app, built with the components (http://localhost:5201):

```bash
npm run dev
```

- `/` – expenses month by month, with a total, details, add and delete
- `/#/settings` – edit your profile or delete your account
- `/#/components` – demo page with every component and a light/dark toggle

There is no server or login. The account is saved in the browser's local storage, and starts with sample data.

Storybook with stories for each component (http://localhost:6131). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – the expenses app: which page to show, and the saved account
- `src/pages/` – the expenses, settings and components demo pages
- `src/lib/expenses.ts` – expense types, amounts, dates and storage
- `.storybook/` – Storybook config
