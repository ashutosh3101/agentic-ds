# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook. It is set up so AI coding agents can build UI with it by following the rules in `AGENTS.md`.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Expenses app (http://localhost:5182), and a demo page with every component and a light/dark toggle (http://localhost:5182/#/components):

```bash
npm run dev
```

Storybook with stories for each component (http://localhost:6112). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `scripts/check-design/` – compares the components with their Elyx designs. Run `npm run check:design`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – the expenses app: picks the screen from the address
- `src/screens/` – the app's screens and their stories
- `src/lib/use-account.ts` – the expenses and profile, saved in the browser
- `src/components-demo.tsx` – the demo page
- `.storybook/` – Storybook config
