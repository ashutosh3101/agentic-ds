# Agentic DS

[Demo page](https://ashutosh3101.github.io/agentic-ds/) · [Storybook](https://ashutosh3101.github.io/agentic-ds/storybook/)

A small design system built with React, TypeScript, Tailwind CSS v4 and shadcn/ui, documented in Storybook. It is set up so AI coding agents can build UI with it by following the rules in `AGENTS.md`.

Right now it has 8 components (Button, Input, Select, Checkbox, Card, Badge, Dialog, List) themed with the design tokens in `tokens.json`, in light and dark.

## Do the written rules help?

Yes, in a small test. AI built the same expense app four times: twice with only the components (A1, A2) and twice with the written rules too (B1, B2). Each one was a fresh session with the same request. Afterwards, all four were asked to add one screen that was never designed: the details of an expense.

| | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| Written rules | No | No | Yes | Yes |
| Score out of 10 for the app | 8 | 8 | 9 | 10 |
| Differences from the design system, in the app and the new screen | 4 | 2 | 2 | 1 |

That is 6 differences without the rules and 3 with them.

### What the rules changed

![The expense list built without rules (A1) and with rules (B1). Red boxes on A1 mark the month switcher and the total.](tests/side-by-side/readme/month.jpg)

1. **Invented pattern:** both A apps made up their own way to move between months, with arrows. Both B apps used the existing Select.
2. **Spacing:** both A apps left no space between "Total spent" and the amount. Both B apps used 4px.

![The expense details built without rules (A1) and with rules (B1). A red box on A1 marks the labels and values.](tests/side-by-side/readme/details.jpg)

On the new screen, A1 again left no space between each label and its value. Both A apps also opened the details in a Dialog, while both B apps built a page, because a rule says a Dialog is never just for showing information. The Dialogs are not counted as differences.

### What the rules missed

![Pointing at an expense in the two apps built with rules. B1 fills the row with gray, B2 underlines the name.](tests/side-by-side/readme/hover.jpg)

Even with the rules, both B apps invented a hover style that List doesn't have: a gray row in B1 and an underline in B2. A1 invented the same underline. B1 also put a back icon where its hover can't be seen. A2 did the same, but that was noticed later and is not in its count.

The rules did say to ask before making anything new, but only in a few words, and neither B app asked first. So the rule now says exactly what counts as new, and to stop and ask before writing code. With the same request, both new sessions stopped and asked, and changed nothing.

### How far to trust this

This was two tries of each setup, with one app and one person scoring. It shows a direction, not proof. It also doesn't show whether the stricter rule makes AI ask too often on ordinary work.

[Full results](tests/results/week4-check-results.md) · [All the apps and how they were tested](tests/README.md)
