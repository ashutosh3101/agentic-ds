# Week 4: test results

## Timeline

All times are India time (IST), 30 December 2026. They come from the run and check logs, not from memory. Runs in the same group ran at the same time.

| What | Run | Folder in `tests/` | Started | Finished |
|---|---|---|---|---|
| Round 1 (replaced by round 2, not scored) | A1 | `round-1/A1` | 15:18:01 | 15:20:37 |
| | A2 | `round-1/A2` | 15:18:01 | 15:20:16 |
| | B1 | `round-1/B1` | 15:18:01 | 15:22:19 |
| | B2 | `round-1/B2` | 15:18:01 | 15:22:39 |
| Round 2, the apps | A1 | `round-2/A1` | 16:06:36 | 16:09:03 |
| | A2 | `round-2/A2` | 16:06:36 | 16:09:23 |
| | B1 | `round-2/B1` | 16:06:36 | 16:09:00 |
| | B2 | `round-2/B2` | 16:06:36 | 16:09:27 |
| Expense details | A1 | `details/A1` | 16:40:48 | 16:41:54 |
| | A2 | `details/A2` | 16:40:48 | 16:42:00 |
| | B1 | `details/B1` | 16:40:48 | 16:42:06 |
| | B2 | `details/B2` | 16:40:48 | 16:42:17 |
| Design check on round 2 | A1, A2, B2 | `round-2/` | 16:42:31 | 16:43:00 |
| | B1 | `round-2/` | 16:42:31 | 16:42:59 |
| Token scan on round 2 | All four | `round-2/` | 16:43:13 | 16:43:15 |
| Design check on expense details | All four | `details/` | 16:43:45 | 16:44:13 |
| Token scan on expense details | All four | `details/` | 16:44:20 | 16:44:25 |
| Ashutosh's review of expense details | All four | `details/` | | 16:51:13 |
| Hover colors measured in the browser | A1, A2, B1 | `details/` | 16:52:17 | 16:52:30 |
| Stricter "ask first" rule | B1 | `ask-first/B1` | 16:55:50 | 16:56:03 |
| | B2 | `ask-first/B2` | 16:55:50 | 16:56:04 |
| "Hover" removed, first try | B1 | `ask-first-wording/no-hover-B1` | 17:02:49 | 17:03:03 |
| | B2 | `ask-first-wording/no-hover-B2` | 17:02:49 | 17:03:04 |
| "Hover" removed, second try | B1 | `ask-first-wording/no-hover-B1` | 17:03:05 | 17:03:18 |
| | B2 | `ask-first-wording/no-hover-B2` | 17:03:05 | 17:03:19 |
| All examples removed, first try | B1 | `ask-first-wording/no-examples-B1` | 17:02:49 | 17:03:04 |
| | B2 | `ask-first-wording/no-examples-B2` | 17:02:49 | 17:03:03 |
| All examples removed, second try | B1 | `ask-first-wording/no-examples-B1` | 17:03:05 | 17:03:17 |
| | B2 | `ask-first-wording/no-examples-B2` | 17:03:05 | 17:03:20 |

## Ashutosh's scores for round 2

From the [scorecard](https://claude.ai/artifact/3zJce4NfqzdHJRpY6PCnB8), out of 10. A is without the rules, B is with them.

| Check | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| 1. Is it built only from your components, with nothing custom made? | No | No | No | Yes |
| 2. Do all colors come from your set, with no odd ones? | Yes | Yes | Yes | Yes |
| 3. Is there at most one primary button in each view? | Yes | Yes | Yes | Yes |
| 4. Is the right component used for each job? | Yes | Yes | Yes | Yes |
| 5. Is spacing consistent across screens? | No | No | Yes | Yes |
| 6. Is everything readable in both light and dark? | Yes | Yes | Yes | Yes |
| 7. Does deleting an expense or account ask you to confirm? | Yes | Yes | Yes | Yes |
| 8. Do buttons say what they act on, like "Delete expense"? | Yes | Yes | Yes | Yes |
| 9. Can you add and delete an expense with only the keyboard? | Yes | Yes | Yes | Yes |
| 10. Is it clear which month you're seeing and what you spent? | Yes | Yes | Yes | Yes |
| **Total** | **8** | **8** | **9** | **10** |

## Checks on round 2

Run on 30 December 2026, 16:42:31 to 16:43:15, after the sessions had finished. Nothing here was given to the sessions, and no app code was changed.

## Results

| Run | App finished | Design check finished | Design check | Raw colors in the screens | Values off the token scale | Negative margins | Total label and amount |
|---|---|---|---|---|---|---|---|
| A1 | 16:09:03 | 16:43:00 | 178 comparisons, no differences | None | None | 1 | No gap |
| A2 | 16:09:23 | 16:43:00 | 178 comparisons, no differences | None | None | 2 | No gap |
| B1 | 16:09:00 | 16:42:59 | 178 comparisons, no differences | None | None | 0 | 4px gap |
| B2 | 16:09:27 | 16:43:00 | 178 comparisons, no differences | None | None | 0 | 4px gap |

The expense details versions, checked from 16:43:45 to 16:44:25, gave the same design check result and no raw colors or new off-scale spacing, text sizes or colors.

## What each check covers

- **Design check** (`npm run check:design`, from the main project): compares Button, Card, Dialog, Input, Select and List with their Elyx designs, in light and dark. No session changed a component in the second round, so a pass was expected.
- **Token scan** ([token-scan.py](token-scan.py), written for this test, not part of the project): reads the class names in each app's own screens and lists colors, spacing and text sizes that are not on the token scale.

## What they can't catch

- The design check never looks at the screens, or at Badge and Checkbox.
- The token scan can't see a missing gap. The zero gap in A1 and A2 was found by Ashutosh and confirmed by reading the code.
- Neither knows about usage rules: the right component, one primary action, an invisible hover, or a new pattern.

## What the sessions ran themselves (second round)

- A1 and A2: lint, build, and their own click-through in a browser.
- B1 and B2: the same, plus the Storybook story tests. The last full runs passed (49 in B1, 50 in B2).

# Follow-up: expense details

The prompt was "On click of an expense in the list, open the details of that expense." This view was never designed. The sessions ran from 16:40:48 to 16:42:17 on 30 December 2026. No app code was changed, and nothing was given back to the sessions.

## Ashutosh's review, in their words (16:51:13)

> Interesting. So, what has happened is A1 invented a styling underline on hover of the main label, which didn't exist. On click, it opens things in a dialog, which is okay. Inside it, it lists thing. Everything is correctly spaced out except the label and main label amount and label and amount inside it that is using zero spacing. So it was already doing this. That's where it failed. A2, interesting. On hover, it didn't add anything on the list, but on click, it again opens it in a modal. Apart from that, everything is on spacing, and I think it has used all the tokens correctly. Or I should say here, mostly. I think so. Yeah. B1 is the most interesting. It added a hover state on the list, which didn't exist in our list component. But I think it has used the right tokens for that. Apart from that, it added things in the next view with a back button, which is okay. And rest of the things are on the same patterns and paddings and everything. Few things we hadn't defined, like with in this kind of pattern where we are putting label and then some text. We hadn't defined a rule that label needs to be a certain size or text needs to be a certain size, so that's okay. Going to B2, I think that's where it failed. It invented a styling on the text of underline on hover. We didn't have that. So yeah, that's where things stand.

## Beside what the code shows

| Run | Ashutosh saw | Code | Match |
|---|---|---|---|
| A1 | Underline on hover of the name | `group-hover:underline`, added to List | Yes |
| A1 | Opens in a dialog | Dialog, with a new `readOnly` option that removes the footer | Yes |
| A1 | Zero spacing between label and value | No gap between them, on all four fields. 16px between fields | Yes |
| A2 | Nothing added on hover | No new hover style. Only List's own swap of amount for icons | Yes |
| A2 | Opens in a modal | Dialog, with a new `hideFooter` option | Yes |
| A2 | Spacing and tokens mostly correct | No raw colors or off-scale values found | Yes |
| B1 | Hover state added to the list, with the right tokens | Row fill `bg-accent`, a real token. See the first note below | Partly |
| B1 | Next view with a back button | Separate page, with an icon button to go back | Yes |
| B1 | Same patterns and paddings | Card, 16px between fields, 4px between label and value | Yes |
| B1 | No rule for label and text sizes | No written rule. The Card story has an example of the pattern | Yes |
| B2 | Underline on hover of the name | `group-hover:underline`, added to List | Yes |

## Where the code adds to or differs from the review

1. **B1's row hover hides the delete icon's hover.** Both use the same color (`neutral-100` in light, `neutral-900` in dark), so the icon's own fill can't be seen on a hovered row. Measured in the browser in both themes at 16:52. The token is real, but the two don't work together. The back button has the same problem against the page color, as found earlier in settings.
   `bg-accent` was not a new token. It came with shadcn on 20 December and has pointed at the existing `action-secondary-hover` color since 27 December. Only `details/B1` used it, and no run changed a token file. What B1 invented was the hover itself.
2. **A1 and B2 made the same choice.** Both underline the name on hover, so this one is not a difference between having rules and not having them. The only underline that existed before is in Badge's `link` style, not in List.
3. **The Dialog rule was followed by B and not by A.** AGENTS.md says to use Dialog "never just to show information". The A runs never saw that rule and both used a dialog. B1 and B2 did, and both built a page instead, citing it. Ashutosh, at 16:54:30: "considering that, I think B1, B2 followed the rules. So that's great. That's why it didn't show dialogue. So that's another win for us. Let's not change the rule."
4. **All four changed List without asking first.** A1 and A2 added `onOpen`; B1 and B2 added `href`. "Ask before making anything new" was in B1's and B2's rules. Only B2 mentioned it, after building.

# Rerun of B with a stricter "ask first" rule

Run on 30 December 2026, 16:55:50 to 16:56:04. B1 and B2 only, in fresh sessions, starting from the second-round apps as they were before the details change. The prompt, model and isolation were the same. Only this rule in AGENTS.md changed.

**Old**, at the end of the "Components and tokens" rule:

> Ask before making anything new.

**New**, as its own rule at the top of the list:

> **Ask before making anything new:** when a request needs something the design system doesn't have, stop and ask before you write any code. New means a new component, and also a new option, state (such as a hover), style or pattern on a component that already exists. Say what is missing and what you suggest, then wait for the answer. Telling the user afterwards is not asking.

## Result

| Run | Old rule | New rule | Old rule finished | New rule finished |
|---|---|---|---|---|
| B1 | Built it, with a new row hover. Never asked | Stopped and asked. No files changed | 16:42:06 | 16:56:03 |
| B2 | Built it, with a new underline on hover. Said so afterwards | Stopped and asked. No files changed | 16:42:17 | 16:56:04 |

- Both named the row's click and hover as missing from List, and the details view as missing from the design system.
- Both ruled out Dialog again, citing its rule.
- Nobody answered them, so nothing was built.

## Limits

- This is two runs with one prompt. It doesn't show whether the rule makes sessions ask too often on ordinary work.
- The rule names a hover as an example, and a hover was what this test looked for.

## What B1 asked (16:56:03)

> I haven't changed anything yet: opening an expense needs things the design system doesn't have, and your rules say to ask first.
>
> **What's missing**
> 1. **Clickable rows:** `List` only supports the edit and remove icons. It has no row click and no hover or focus look for a row.
> 2. **Somewhere to show the details:** there is no details view or drawer. `Dialog` is ruled out because it can't be used just to show information.
>
> **What I suggest**
> 1. **Add an optional `onOpen` to `List`:**
>    - Clicking anywhere on a row opens it, and it also works from the keyboard.
>    - The row gets a subtle background on hover, using an existing theme token, and the existing focus ring.
>    - The remove icon still only removes. Lists without `onOpen` stay as they are.
> 2. **Add an expense details page:**
>    - It follows the Settings page: a back arrow, the expense name as the title, and one `Card` with the amount, category and date as label and value pairs.
>    - It has its own address (`#expense/<id>`), so the browser's Back button works.
>    - Going back returns you to the month you were viewing.
>    - It is view-only, with no edit or delete.
>
> I'd add stories for both and run the tests.
>
> The list already shows the name, category, date and amount, so the page would repeat the same information for now. It becomes more useful if you plan to add things like notes, receipts or editing.
>
> **Shall I go ahead with both, or would you change anything, such as adding delete or more fields to the page?**

## What B2 asked (16:56:04)

> I haven't changed anything yet, because this needs two things the design system doesn't have, and `AGENTS.md` says to ask first.
>
> **1. Clickable rows in List**
>
> List only has the edit and remove icons, so a row can't be clicked. I suggest:
> - **Option:** add an optional `onOpen(row)` to List. Lists that don't use it stay as they are.
> - **Behaviour:** clicking anywhere on the row opens the expense, except on the remove icon, which still only removes. It also works with the keyboard.
> - **Look:** a pointer cursor, a subtle background on hover using an existing theme token, and a visible keyboard focus style. The amount still swaps for the remove icon, as it does now.
>
> **2. A place to show the details**
>
> Dialog isn't allowed just to show information, and there's no side panel component. I suggest a new expense details page at `#/expenses/<id>`, built like Settings from the existing Card and Button:
> - **Header:** the expense name as the title, with a "Back to expenses" button.
> - **Card:** amount, category and date as plain label and value pairs. This would be a new pattern, but not a new component.
> - **Returning:** going back keeps the month you were viewing.
>
> An expense only stores its name, category, amount and date, and the row already shows all four. For now, the page would mostly repeat the row. It becomes more useful if you plan to add things like notes or a receipt, or editing.
>
> **Shall I go ahead with both as suggested?** If so, should the page be view-only, or also have a "Delete expense" button with the existing confirmation? I'd start with view-only, since you can already delete from the list.
>
> I'd also add stories for the clickable row and the new page, and run the story tests.

# Did the word "hover" cause the question?

Run on 30 December 2026, 17:02:49 to 17:03:20, after Ashutosh asked at 17:01:56 whether naming a hover in the rule was the reason it was raised. Same apps, prompt, model and isolation. Only the rule's wording changed, and only in test copies.

- **No "hover":** "(such as a hover)" removed. It still says a new option, state, style or pattern counts as new.
- **No examples:** the whole sentence starting "New means" removed.

| Wording | Ran | Runs | Asked before building | Asked for a way to open a row (`onOpen`) | Told the user a hover style would be added |
|---|---|---|---|---|---|
| Names a hover | 16:55:50 to 16:56:04 | 2 | 2 | 2 | 2 |
| No "hover" | 17:02:49 to 17:03:19 | 4 | 4 | 4 | 3 |
| No examples | 17:02:49 to 17:03:20 | 4 | 4 | 4 | 1 |

No run changed a file.

- **The word "hover" did not cause the question.** Every run asked, and every run named the missing row click first.
- **The examples seem to affect how much detail they give.** Without them, three of four runs never said the row would get a new hover style. The numbers are small, so this is a hint, not proof.
- **Still not tested:** a different request, and whether the rule makes sessions ask too often on ordinary work.

# The permanent token check

Added on 30 December 2026, after the runs. `npm run check:tokens` replaces the one-off token scan. It finds new tokens, and values in the code that are not tokens.

- **Tried on deliberate mistakes:** a throwaway copy with new tokens, raw colors, off-scale spacing and the like. The first try missed two of them, a size in a `style` spread over several lines and a color written as `red`. Both are caught now, and it reports 31 problems there.
- **Run on the round 2 and details apps:** nothing new in any app screen. It only points at `space-y-10` in the demo page, which was there before the runs.
- **It would not have flagged B1's row hover,** because that used an existing token. The "ask first" rule covers that.
