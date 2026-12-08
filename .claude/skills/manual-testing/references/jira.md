# Jira for manual tests

Atlassian MCP (`mcp__…__getJiraIssue`, `transitionJiraIssue`,
`addOrEditJiraIssueComment`, `executeWrite`), cloudId
`simplyhealth.atlassian.net`. Write comment text with the `jira-ticket` skill's
voice.

## Statuses

NEO transition ids (from `listJiraIssueTransitions`; re-check if one fails):

| Stage                   | Transition       | id  |
| ----------------------- | ---------------- | --- |
| Deployed to nonprod     | In Nonprod       | 211 |
| Deployed to staging     | In Staging       | 221 |
| Tested, version renamed | Ready to Release | 191 |

## Evidence comment

1. Phase 1 per image: `executeWrite` `uploadAttachmentToJiraIssue` with
   `issueIdOrKey` and absolute `filePath`. Don't pass `responseFields` (it
   empties the result).
2. Run each returned `uploadCommand` (curl to Atlassian Media) and keep
   `data.id`.
3. One `addOrEditJiraIssueComment` with `contentFormat: "html"`, the body, and
   `inlineFileId` / `inlineFileCollection` / `inlineFileName` for all images.
   Skip phase 2: inline embedding attaches the files.

Body shape:

```html
<p><strong>Tested in staging</strong> (<module> vX.Y.Z)</p>
<ul><li><code>GET …</code> → 200, <what proves the behaviour></li></ul>
<p>Bruno run: N/N requests, N/N assertions.</p>
```

Link a comment as `https://simplyhealth.atlassian.net/browse/<KEY>?focusedCommentId=<id>`.

## Fix versions

Use the `jira-fix-versions` skill. Version renames go through the user's Jira
tab in Safari (same-origin REST); find it by URL containing
`simplyhealth.atlassian.net`.
