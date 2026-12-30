# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook. It is set up so AI coding agents can build UI with it by following the rules in `AGENTS.md`.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expense tracker built with the design system (http://localhost:5204). Its data is kept in the browser. The demo page with every component and a light/dark toggle is at http://localhost:5204/#/components:

```bash
npm run dev
```

Storybook with stories for each component (http://localhost:6134). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – the expense tracker: its routes and saved data
- `src/pages/` – the expenses, expense details and settings pages, and the component demo page
- `.storybook/` – Storybook config
