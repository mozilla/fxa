# Contract breaks

This harness measures which test layer catches a change to the wire contract of an auth-server route.

Each case in `cases.mjs` makes one provider-side edit. The edit keeps the Joi schema and the route handler consistent, but it changes what a consumer sends or receives. Examples are a renamed response field, a changed field type, or a new required request field.

## Run it

Start MySQL and Redis, and create the tables:

```sh
yarn start infrastructure
node packages/db-migrations/bin/patcher.mjs
```

From the repository root, run:

```sh
node tools/contract-breaks/run.mjs
```

Options:

- `--cases id,id` runs only the cases with these ids.
- `--dry-run` applies and restores each case without tests. Use it to check that each `find` string still matches the route code.
- `--out dir` writes the output to `dir`.

The runner first does a control run with no edits. If the control run fails, the runner stops, because a failure on main makes the results useless.

For each case, the runner applies the edits, runs the four layers, and restores the files. It also restores the files when a check throws or the process gets `SIGINT` or `SIGTERM`. The restore writes back the contents that each file had before the run, so your own unstaged changes stay. A hard kill can lose them, so save your work, or run the harness in a separate worktree, before you start it.

A hard kill, such as `SIGKILL` or an out-of-memory kill, skips the restore. Then the case edits stay in the files. The checks that it started can continue to run, so stop any `tsc`, `jest` or `mocha` process that remains before you restore.

Do not use `git checkout` on a file that has unstaged changes that you want to keep. It discards them. To remove the case edits, restore only the files that the case edits (the path constants at the top of `cases.mjs`):

```sh
git checkout -- <file> <file>
```

## Layers

| Layer           | Checks                                                                                           |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `typecheck`     | `tsc --noEmit` in fxa-auth-server, fxa-auth-client and fxa-settings                              |
| `provider-unit` | auth-server Jest unit specs related to the edited files                                          |
| `consumer-unit` | the fxa-auth-client Mocha tests, and the fxa-settings tests that match the case's `consumerGrep` |
| `integration`   | the case's auth-server `test/remote/*.in.spec.ts` specs                                          |

## Output

The output goes to `artifacts/contract-breaks/<timestamp>/`:

- `<case>/<check>.log` holds the command and output of each check.
- `results.json` holds the result of each layer and check.
- `summary.md` holds the summary tables.

## The summary table

The first table counts the cases:

- "Caught by typecheck" and "Caught first by ..." count the cases by the first layer that failed, in the order of the layer table.
- "Escaped all layers" counts the cases that no layer caught.
- "Caught by any consumer check" counts the cases that the fxa-auth-client or fxa-settings typecheck or unit tests caught. The auth-server checks do not count as consumer checks.

The second table has one row for each case. A `**fail**` cell means that the layer caught the break. "First catch" names the first layer that failed, and the total seconds of the layers up to and including it. `**escaped**` means that no layer caught the break.

## Add a case

Add an object to `cases.mjs` with these properties:

- `id`, `route` and `kind`.
- `edits`: a list of `{ file, find, replace, count }`. `count` is the number of times that `find` must occur, and the default is 1. The runner refuses a case when the count does not match.
- `integration`: the auth-server integration specs to run.
- `consumerGrep`: a regular expression that selects the fxa-settings tests to run.

Run `--dry-run` after you add the case.
