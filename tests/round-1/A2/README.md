# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expense tracker built with the components (http://localhost:5183). It has a monthly list with a total, and settings at `#/settings`. Data is saved in the browser only:

```bash
npm run dev
```

The same server has a demo page with every component and a light/dark toggle, at http://localhost:5183/#/components.

Storybook with stories for each component (http://localhost:6113). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `scripts/check-design/` – compares the components with their Elyx designs. Run `npm run check:design`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – picks which page to show
- `src/pages/` – the expenses, settings and demo pages
- `src/lib/account.ts` – saves the profile and expenses
- `.storybook/` – Storybook config
