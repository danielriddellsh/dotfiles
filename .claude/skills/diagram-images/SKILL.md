---
name: diagram-images
description: Diagram as a PNG image for anywhere that can't render Mermaid (Confluence, Jira, PRs, docs, slides). Draw SVG, render with macOS built-ins, check, then place it.
---

# Diagram images

When the destination can't draw Mermaid or code, the diagram goes in as a PNG. Render it locally with macOS built-ins. `npx @mermaid-js/mermaid-cli` is blocked by the auto-mode classifier, so draw the SVG yourself.

## Steps

1. **Draw the SVG** in the scratchpad. Hand-write it: a few boxes and labelled arrows.
   - Root: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="H" viewBox="0 0 900 H" font-family="Helvetica, Arial, sans-serif" font-size="15">`. Numeric `width` and `height` are required. Keep it wide and short (H about 250 to 320) so it fits narrow page columns.
   - First child: `<rect width="900" height="H" fill="#fff"/>`, so it reads in dark mode.
   - Boxes: `rx="8"`, 1.5px stroke, bold 15px name, optional 13px subtitle.
   - Arrows: one `<marker>` arrowhead and 1.6px `#42526E` paths, with a 13px label on every edge. Dashed for polling or async.
   - Text 13px or larger, because the image is usually scaled down.
   - Colours: one fill and stroke per role. Blue `#DEEBFF`/`#0747A6` for sources, green `#E3FCEF`/`#006644` for the main actor, purple `#EAE6FF`/`#403294` for control, grey `#F4F5F7`/`#42526E` for external, yellow `#FFFAE6`/`#FF991F` for state.
2. **Render:** `~/.claude/skills/diagram-images/render.sh <in.svg> [out.png]`. It writes a 2x PNG and a small `.preview.jpg`.
3. **Check:** Read the `.preview.jpg`. Done when no label is clipped or overlaps a box or line, and every arrow points the right way. Fix the SVG and render again until it passes.
4. **Place it** where it is going (see below), then view the result the way the reader will see it (`claude-for-safari` for web pages).

## Destinations

- **Confluence:** `executeWrite` `createConfluenceAttachment` with `contentId` and `localFilePath`. Run the returned `uploadCommand` in Bash, piping the response through a filter that drops any `token` keys, so the bearer token is never printed. Keep `fileId`, then embed:
  ```html
  <figure data-type="media-single" data-layout="center" data-width="100" data-width-type="percentage"><div data-type="media" data-media-type="file" data-id="FILE_ID" data-collection="contentId-PAGE_ID" data-alt="Short name" data-width="1800" data-height="2H"></div></figure>
  ```
  A figure can't sit inside a list item: close the `<ol>` and continue with `<ol start="N">`. To replace an image, upload a new file and swap the `data-id`.
- **Jira:** `uploadAttachmentToJiraIssue` (two phases: run its `uploadCommand`, then attach or embed the `fileId`).
- **Repo docs and PRs:** commit the PNG beside the doc and link it with a relative path. Keep the `.svg` beside it as the source.
- **Artifacts and HTML pages:** use the SVG inline. No PNG is needed.
- **Word or slides:** insert the PNG with that tool's image insert.

## Problems `render.sh` already handles

- QuickLook (`qlmanage -t`) clips a non-square SVG, so the script centres the drawing on a square canvas, then crops the middle band.
- `sips --cropOffset` is ignored; `sips -c` always crops from the centre.
- Attributes on the root `<svg>`, such as `font-family`, are carried into a wrapping `<g>`. Without that the render falls back to a serif font.
