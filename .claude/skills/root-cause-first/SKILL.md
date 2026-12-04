---
name: root-cause-first
description: How to debug anything that's broken, failing or behaving wrongly (code, tests, CI, a tool, a service, config). Use before working around a failure, retrying, adding a fallback, or rebuilding part of what failed.
---

# Root cause first

The goal of debugging is the thing working as designed, fixed at the cause. A workaround is a last resort, used only once the steps below run out and the user has agreed to it.

## Steps

1. **Read the failure.** Get the real error: full logs, verbose or debug flags, exit codes, the failing input. "It said success but did nothing" is a symptom to explain, not something to route around.
2. **Find what changed.** Compare against the last time it worked: versions (installed against latest, with the release notes between), recent commits, config, environment, data.
3. **Check what's already known.** Search the project's issues, changelog and docs for the symptom (for example `gh search issues --repo <owner>/<repo> "<symptom>"`). Most breakage after an upgrade is already reported, often with a fix.
4. **Prove the cause.** Reproduce it, and show that changing one thing makes it go away. Until then it's a guess, and a fix built on a guess is a workaround.
5. **Fix at the cause, with the standard fix.** Upgrade, pin, correct the config, fix the code, or use the documented flag. Change the thing that's wrong, not what's around it.
6. **Ask before going around it.** If the cause is out of reach, tell the user what's broken, the evidence and any issue link, and the options (wait, pin, a workaround with its cost). Let them choose.

Done when the original path works for a proven reason, or the user has chosen a workaround knowing why it's needed.

## Signs you're about to work around it

- Finishing a job by hand from a tool's intermediate output (frames, temp files, generated code).
- Writing a script that does what an existing command, subcommand or function is for.
- Calling a dependency directly with flags you guessed at.
- Adding a retry, a fallback, a `|| true` or a skipped test to make a failure go away when you don't know why it fails.
- Saying "this looks flaky" or "probably transient" with no evidence.

Each of these means go back to step 1.
