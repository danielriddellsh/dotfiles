# BrowserStack Test Management

There's no API token locally (the public `/api/v2` wants `API-TOKEN`; the key
is only a GitHub secret), and watching the UI's own network calls is blocked by
auto mode. Drive the **UI** in your own Safari window. The helpers in
`../scripts/` run as page JavaScript in the background window, so Safari never
needs focus and the user can keep working.

## Where things live

- Project **PR-414 DP - NGP-Automation-Suite**: id `3763452`,
  `https://test-management.browserstack.com/projects/3763452/...`. The release
  upload puts automated cases in `Automation`; manual cases go in `Manual`
  (folder `62951278`). PR-408 Orpheus is automation-only.
- Automated coverage per ticket: the `Link tests to Jira and close test runs`
  step of `browserstack-upload.yml` for the tag prints
  `Linking <KEY>: TC-…` lines.

## Runner

Every helper takes a JSON input on a `window.__…` key and leaves its result on
another. Run it in the BrowserStack window, found by URL:

```bash
IN='<json>' SRC="$(cat ~/.claude/skills/manual-testing/scripts/<helper>.js)" osascript -l JavaScript -e '
const s=Application("Safari"),env=$.NSProcessInfo.processInfo.environment;
const w=s.windows().find(w=>w.currentTab().url().startsWith("https://test-management.browserstack.com"));
const t=w.currentTab();
s.doJavaScript("window.<inKey>="+JSON.stringify(env.objectForKey("IN").js),{in:t});
s.doJavaScript(env.objectForKey("SRC").js,{in:t});
let o=null;for(let k=0;k<30&&!o;k++){delay(0.5);o=s.doJavaScript("window.<outKey>",{in:t})}o'
```

| Helper              | In key       | Out key        | Input                          |
| ------------------- | ------------ | -------------- | ------------------------------ |
| `bs-case-fill.js`   | `__tcSpec`   | (returns)      | `{title, pre, step, result}`   |
| `bs-requirement.js` | `__reqKey`   | `__reqOut`     | `"NEO-1234"` (a JSON string)   |
| `bs-result.js`      | `__res`      | `__resOut`     | `{tc, note}`                   |

## Test case

1. On the `Manual` folder page, click the visible `Create Test Case` button.
   Do one case at a time: open, fill, add requirement, **check**, Create.
2. `bs-case-fill.js`, then `bs-requirement.js` with the ticket key.
3. Check before creating: title set, editor lengths non-zero, the ticket chip
   present.
4. Click the dialog's `Create` button; the toast reads `TC-<n> : Test case created`.

Title: `<KEY> <behaviour>`. One step per case unless the behaviour truly has
several. Defaults (Owner = user, Active, Medium, Other, Not Automated) are fine.

## Test run

1. Test Runs page → `Create Manual Run`.
2. Name `<KEY> <env> smoke - <module> vX.Y.Z`; description (Lexical paste)
   naming environment, date, version and where the evidence is.
3. `bs-requirement.js` with the ticket key.
4. Test Cases `Add` → click folder `Manual` → tick `input[aria-label="Select TC-<n>"]`
   → wait for `Selected: N` → `Save`.
5. The dialog has two `Create` buttons; the **last** one creates the run (the
   first creates a test plan). Toast: `TR-<n> : Test run created`.
6. Per case `bs-result.js` with `{tc, note}`: it opens the row's menu →
   `Add Result`, checks status is `Passed`, pastes the note, submits. Note:
   environment, version, what was called, what came back, the Jira evidence
   comment link.

**Attachments**: file pickers need the user. Link the Jira evidence comment in
the notes instead, or ask the user to drag the screenshots in.

## Check

Reload the run: header shows `Passed`, `100% Completed`, N of N. Open one case
(click its title) and confirm Preconditions, Step, Result and Requirements.
