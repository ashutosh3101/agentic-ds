# AGENTS.md

Rules for AI agents working in this design system.

**Placeholder:** the real rules (tokens, component usage, do's and don'ts) will be written in Week 2.

Until then: use the components in `src/components/ui/`, use theme tokens (e.g. `bg-primary`, `text-muted-foreground`) instead of raw colors, and give every component a story.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. When a change visibly affects three or more components, such as a design token or theme change, tell the user: "Use the /ui-review skill to see the changed components in Storybook". For one or two components, link their Docs pages instead.

<!-- END:storybook-skills -->
