# AGENTS.md

Rules for AI agents working in this design system.

Give every component a story.

## Always follow

- **Ask before making anything new:** when a request needs something the design system doesn't have, stop and ask before you write any code. New means a new component, and also a new option, state (such as a hover), style or pattern on a component that already exists. Say what is missing and what you suggest, then wait for the answer. Telling the user afterwards is not asking.
- **New tokens:** never add a token without asking first. This covers everything in the tokens: primitives, semantic colors, spacing, radius, type sizes and the rest. Don't write a raw value in the code instead either. After a UI change, run `npm run check:tokens` and fix what it finds. Only run it with `--approve` after the user has agreed to the new value.
- **Components and tokens:** use the existing components in `src/components/ui/` and the theme tokens (e.g. `bg-primary`, `text-muted-foreground`), never raw colors.
- **Rounded corners:** when elements are nested, like a card on a card, the outer radius is the inner radius plus the padding.
- **Primary action:** always aim for only one primary action in a flow or screen.
- **Red button:** use it only for actions that delete or destroy something.
- **Dialog:** use it only for short create or add flows and confirmations, never just to show information.
- **Fields in a form:** always use medium size.
- **Save in a form:** when all the fields are empty, keep the save action disabled. When some are filled and some are not, it's fine to keep it enabled, because it can then show errors on the fields that are mandatory or wrong.
- **List:** use it only for items of the same type.
- **Last item in a list:** never put a line below it.
- **Help text:** use it on a field sparingly, only when it is extremely needed and the label alone is not enough.

## Match the design

The Elyx files in `Design work/Agentic DS/` are the source. The code uses the same names and the same values.

- Copy every value exactly: padding, gaps, corners, borders, shadows, colors, and text sizes. Never adjust a number to make the result look right.
- If the code can't use the design's value, stop and tell the user why, before you choose another one.
- Elyx draws borders inside the box, where they take no space. In code, draw them with `outline outline-1 -outline-offset-1`, not `border`, so the padding stays the design's number.
- After you change a component, a token, or an Elyx file, run `npm run check:design`. It compares the components with their designs in light and dark. Fix the code, never the check, until it finds no differences.
- A new component gets an entry in `scripts/check-design/components.tsx`.

## Storybook

The component docs, with their usage rules, come from the Storybook MCP server `agentic-ds-storybook`. Use only its tools. Don't use Storybook's command line or skills, also where the server's own instructions name an `npx storybook` command. The server runs while Storybook does, so if its tools don't answer, start Storybook with `npm run storybook`.

For every change to how the UI looks, follow these steps in order:

1. Before you edit any file, call `docs-list`, then `docs-show` for each component you may use, to get its props, usage rules and examples.
2. Every component you create or change gets stories, written like the existing ones.
3. To test stories, call `test-run`.
4. When a change visibly affects three or more components, such as a design token or theme change, create a review with `review-create` and give the user its link. For one or two components, link their Docs pages instead.
