# Safari evidence

Load the `claude-for-safari` skill for the primitives. These are the rules
that kept today's runs safe.

## Your own window

Open evidence pages in a **new window** and address it by URL every time.
The user keeps working in Safari, so window order changes under you; "front
window" or `window 1` will hit their tabs.

```bash
osascript -e 'tell application "Safari" to make new document with properties {URL:"file:///<scratchpad>/report.html"}'
```

AppleScript: `(first window whose URL of current tab starts with "file:///<scratchpad>")`.
JXA: `s.windows().find(w => w.currentTab().url().startsWith("https://test-management.browserstack.com"))`.

Before any System Events keypress, bring your window to front and re-check
the front window's URL in the same script; prefer page-level events (see
browserstack.md) so you never need the keyboard. If you do touch a user tab,
say so and restore it (`history.back()`).

Close the windows you opened when finished.

## Capture

```bash
/tmp/claude-for-safari/safari_wid --all          # CG id by window title
screencapture -l <cg-id> -o -x <scratchpad>/<KEY>-<env>-<what>.png
```

`could not create image from window` means the window is minimised or on
another Space: ask the user or skip that shot.

To look at a capture yourself, shrink it under the 50 KB Read limit:

```bash
sips -Z 1000 in.png --out v.jpg -s format jpeg -s formatOptions 35
```

Upload the full-size PNG, not the preview.

## Making the shot readable

- `document.body.style.zoom = 0.55` fits a long request detail.
- Hide noise (response headers, cookies) by setting the section's container
  to `display: none` before the capture.
- Bruno HTML report: the **Requests** tab is `div.n-tabs-tab` with text
  `Requests`; a request expands when you click its `div.n-alert-body__title`.
