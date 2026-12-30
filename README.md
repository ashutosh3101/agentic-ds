# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook. It is set up so AI coding agents can build UI with it by following the rules in `AGENTS.md`.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Run it

Install once:

```bash
npm install
```

Demo page with every component and a light/dark toggle (http://localhost:5173):

```bash
npm run dev
```

Storybook with stories for each component (http://localhost:6006). Use the brush icon in the toolbar to switch light/dark:

```bash
npm run storybook
```

## Where things live

- `src/components/ui/` – the components and their `*.stories.tsx` files
- `tokens.json` – the design tokens. After changing it, run `npm run tokens`
- `scripts/check-design/` – compares the components with their Elyx designs. Run `npm run check:design`
- `scripts/check-tokens/` – finds new tokens, and values in the code that aren't tokens. `approved.json` lists what is accepted. Run `npm run check:tokens`
- `src/tokens.css` – the same tokens as CSS, generated from `tokens.json`
- `src/index.css` – Tailwind, and which token each class name uses
- `src/App.tsx` – the demo page
- `.storybook/` – Storybook config
- `tests/` – the test runs with and without the written rules, and their results
