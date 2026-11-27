---
name: manual-testing
description: Manually test orpheus (NEO) tickets end to end: deploy to nonprod then staging, test with Bruno or by running jobs, check Azure logs, post screenshot evidence to Jira, add BrowserStack manual cases for gaps, then move tickets to Ready to Release. Use when asked to test, smoke test or "show it's been tested" for NEO tickets, or to deploy a change to nonprod/staging and verify it.
---

# Manual testing (NEO)

Take one or more NEO tickets from merged to **Ready to Release** with
**evidence**: every behaviour the ticket changes is exercised in nonprod and
staging, the result is on the ticket as screenshots, and anything automated
tests don't cover is a BrowserStack manual case with a passed result.

Environments: **nonprod** and **staging** only. Work stays read-only apart from
the deploys, the test data a test needs, Jira and BrowserStack.

## Ground rules

- **Secrets stay out of the transcript.** Bruno client secrets come from files
  the user drops: `~/.neo-bruno-secret` (nonprod) and
  `~/.neo-bruno-secret-staging`. Ask with
  `pbpaste > ~/.neo-bruno-secret-<env> && chmod 600 ~/.neo-bruno-secret-<env>`,
  check only the length (Auth0 secrets are 64 chars), pass with `--env-var`.
  Access tokens go to scratchpad files, never echoed.
- **Use only the identity the user gave you.** Borrowing a service or job's
  Auth0 credentials from Key Vault is blocked by auto mode; ask the user.
- **The user's Safari is theirs.** Open your own window for evidence and
  BrowserStack, address it by URL, never by "front window". See
  [references/safari.md](references/safari.md).
- **Confirm before shared writes** the user hasn't asked for: deploy-gate
  approvals, new BrowserStack folders, new test data.

## Steps

### 1. Scope

For each ticket: read it (Atlassian MCP `getJiraIssue`, fields `fixVersions`,
`status`), find its PR and merge commit (`git log --oneline --grep <KEY> -i`),
and the modules it touches (`git show --stat <sha>`). Then
`git tag --contains <sha>`.

- A tag contains every commit: use the oldest such release tag `vX.Y.Z`.
- No tag: run `release.yml` (`gh workflow run release.yml --ref trunk`), wait,
  confirm the new tag contains the commits and `promote.yml` succeeded for it.

**Done when** each ticket maps to commits, modules and one release tag.

### 2. Plan the tests

Read the ticket and the diff. Write the list of **behaviours** to prove, one
line each, with the request or job run that proves it and the expected result.
Add a regression behaviour when the change could alter existing output
(pricing, totals, mappings): "same output before and after the deploy".

Check automated coverage: find the BrowserStack upload run for the tag
(`gh run list --workflow browserstack-upload.yml`) and read its
`Link tests to Jira` step for lines naming the ticket. Behaviours covered by
linked integration tests are **covered**; the rest are **gaps** (step 8).

**Done when** every behaviour has a request/job, an expected result, and a
covered/gap mark.

### 3. Baseline

For each regression behaviour, capture the current output in the target
environment **before** deploying (save the JSON to the scratchpad). Staging
usually has richer data than nonprod; check the data is valid first (step 5).

**Done when** each regression behaviour has a saved baseline, or none exist.

### 4. Deploy to nonprod

Per module: `gh workflow run deploy-<service>.yml --ref vX.Y.Z -f environment=nonprod -f type=<module>`
(leave `version` empty; images are tagged `X.Y.Z` with no `v`, so passing
`v11.11.0` fails with `manifest unknown`). Approve the nonprod gate with the
user's OK (see [references/azure.md](references/azure.md#deploy-gates)), wait
with `gh run watch <id> --exit-status` in the background, then confirm the
running image with `az containerapp show`.

Move each ticket to **In Nonprod** (see [references/jira.md](references/jira.md)).

**Done when** every module's run succeeded and `az` shows `:X.Y.Z` running.

### 5. Test in nonprod

1. **Data sanity first.** Confirm the records you'll test against exist and
   are valid (e.g. a subscription's plans exist). Bad seed data is common in
   nonprod: when it blocks a test, prove it's data (logs, a 404 upstream),
   record it, and try staging data instead.
2. **APIs**: Bruno scratch collection, see [references/bruno.md](references/bruno.md).
3. **Jobs**: `az containerapp job start`, see [references/azure.md](references/azure.md#jobs).
4. On any failure, read the logs before concluding, see
   [references/azure.md](references/azure.md#logs). Separate "the change is
   broken" from "pre-existing" by checking `git tag --contains` for the code
   that fails.

**Done when** each behaviour is **green** or has a named, evidenced reason it
can't run here.

### 6. Deploy to staging and test

Deploy as step 4 with `environment=staging`. The staging gate needs a
**second reviewer**: the user's account can't approve it. Tell the user which
runs are waiting and watch them. Move tickets to **In Staging**, then repeat
step 5 and compare regression behaviours to the step 3 baseline
(`scripts/compare.py`).

**Done when** every behaviour is green in staging and every baseline compare
matches.

### 7. Evidence on Jira

Screenshot in your own Safari window (see [references/safari.md](references/safari.md)):

- **Bruno report**: summary tab, plus one expanded request per behaviour with
  response headers hidden. Bruno masks the bearer token; still check.
- **Before/after compare** page from `scripts/compare.py`.
- **Log or trace excerpts** when they prove something (cache hit, job
  processed N rows): paste the lines as code in the comment.

Post one comment per ticket per environment with the images inline
([references/jira.md](references/jira.md#evidence-comment)): environment,
version, each behaviour and its result, counts (requests, assertions).

**Done when** every ticket has a comment for each environment it was tested
in, every image renders, and no secret or token is visible.

### 8. BrowserStack gaps

For each gap from step 2, create a manual case in project **PR-414
DP - NGP-Automation-Suite**, folder **Manual**, requirement = the ticket, then
one test run per ticket with a **Passed** result and a note per case linking
the Jira evidence comment. Recipes and helpers:
[references/browserstack.md](references/browserstack.md).

**Done when** every gap has a case with the ticket as requirement, and the run
shows 100% with every result Passed.

### 9. Close out

1. Rename the ticket's `vTBC | …` fix versions to the tag (use the
   `jira-fix-versions` skill), and check no other `vTBC` version remains on
   the same change control.
2. Move tickets to **Ready to Release**.
3. Delete scratchpad tokens; ask the user to run
   `rm ~/.neo-bruno-secret ~/.neo-bruno-secret-staging`.
4. Report: per ticket, environments tested, behaviours green, evidence links,
   BrowserStack run, and anything left (data issues, pre-existing bugs worth a
   ticket).

**Done when** tickets show Ready to Release with `vX.Y.Z` fix versions and no
secret files remain.
