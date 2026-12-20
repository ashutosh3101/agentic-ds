# Agentic DS

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook. It is set up so AI coding agents can build UI with it by following the rules in `AGENTS.md`.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, Table) on the default shadcn theme. Custom design tokens come in Week 2.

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
- `src/index.css` – Tailwind and the theme tokens (colors, radius, fonts)
- `src/App.tsx` – the demo page
- `.storybook/` – Storybook config
