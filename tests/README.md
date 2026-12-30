# Tests: do the written rules help?

Week 4 of the plan. The same request was given to fresh AI sessions, some with this design system's written rules and some without, to see what the rules change.

- **A** runs had the components but no written rules. **B** runs had the rules too.
- **1** and **2** are two tries of the same setup.

Start with [the results](results/week4-check-results.md). To see the differences, open [side-by-side/index.html](side-by-side/index.html) in a browser: screenshots of all four apps, with red boxes on what differs. The exact requests are in [setup/prompts.md](setup/prompts.md).

## Which folder is which run

| Folder | What it is | Runs | App address |
|---|---|---|---|
| `round-1/` | First try. All four runs could read the design files, so round 2 replaced it. Not scored | A1, A2, B1, B2 | A1 5181, A2 5183, B1 5182, B2 5184 |
| `round-2/` | The scored runs. No design files, and B used only the Storybook MCP server | A1, A2, B1, B2 | A1 5191, A2 5193, B1 5192, B2 5194 |
| `details/` | One more request on copies of the round 2 apps: open an expense's details | A1, A2, B1, B2 | A1 5201, A2 5203, B1 5202, B2 5204 |
| `ask-first/` | The details request again, with the stricter "ask first" rule. Both asked, so the apps are unchanged | B1, B2 | B1 5212, B2 5214 |
| `ask-first-wording/` | The same, with the rule reworded: `no-hover-` leaves out the word "hover", `no-examples-` leaves out all examples. Apps unchanged | `no-hover-B1`, `no-hover-B2`, `no-examples-B1`, `no-examples-B2` | 5221, 5222, 5223, 5224 |

Inside each group:

- `A1/`, `B1/` and so on hold the whole app, as the session left it. Later, only the browser tab titles and port numbers were set.
- `changes/` shows what each session changed.
- `transcripts/` has what each session said and did, with times in UTC. System details, private reasoning and home folder paths are left out.
- `screenshots/` has every screen in light and dark, for rounds 1 and 2.

`results/` has the results, the check logs and the token scan. `local-only/` is not in Git: it holds the full logs and each run's own Git history, on Ashutosh's computer.

## Open an app

```sh
cd tests/round-2/B1
npm install
npm run dev
```

Then open `http://localhost:` with the number from the table.

## Run another test

**Don't run a test session inside this repository.** Claude Code also reads the `AGENTS.md` in the folders above, so a run without rules would get the rules.

1. Copy the project to a folder outside it, remove what the run must not see, and run `git init` there.
2. Start the session with `setup/run-session.sh`. It locks the session to its own copy with `setup/sandbox.sb`, and refuses a copy that is inside this repository. The two are tidied versions of what the runs used. The lock is tested, but no full run has been done with them yet.
3. Move the copy here when it is done, and add it to the table above and to the results.
