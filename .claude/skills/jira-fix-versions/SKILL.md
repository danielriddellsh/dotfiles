---
name: jira-fix-versions
description: Create, rename, link or tidy Jira fix versions for an orpheus (NEO) release. Use whenever making a release's fix versions, renaming vTBC versions to the real tag, pointing fix versions at a change control (ITC ticket), or fixing badly named versions.
---

# Jira fix versions (NEO)

One fix version per deployed module per release. Tickets carry the versions of
the modules they change. A change control (CC, an `ITC-<n>` ticket) finds its
releases through the version description.

## Format

| Field        | Value                                   | Example                              |
| ------------ | --------------------------------------- | ------------------------------------ |
| Name         | `v<x.y.z> \| <kind>: <module> (<dd/mm>)` | `v11.0.0 \| job: allocation (10/11)` |
| Description  | `CC: ITC-<n>`                           | `CC: ITC-3500`                       |
| Release date | deploy date, `YYYY-MM-DD`               | `2026-11-10`                         |
| Project      | NEO, id `15771`                         |                                      |

- `<kind>` comes from the top-level directory: `jobs/bacs-download` is
  `job: bacs-download`, `services/bacs` is `service: bacs`.
- `<module>` is the directory name. Four v1 services carry a `_v1` suffix:

  | Directory               | Module            |
  | ----------------------- | ----------------- |
  | `services/customer`     | `customer_v1`     |
  | `services/ledger`       | `ledger_v1`       |
  | `services/product`      | `product_v1`      |
  | `services/subscription` | `subscription_v1` |

- `<dd/mm>` is the deploy date, the same day as the release date.
- `vTBC` stands in for `v<x.y.z>` until the release tag is cut.

Each part appears once. Build the name from the parts; when editing an
existing name, replace only the part that changes. Every name matches:

```
^v(\d+\.\d+\.\d+|TBC) \| (service|job): [a-z0-9_-]+ \(\d{2}/\d{2}\)$
```

## Steps

1. **Tag.** Use the release tag `vX.Y.Z`, or `vTBC` if it is not cut yet.
2. **Modules.** List what the release deploys:
   `git diff --name-only <previous tag>..<release ref> -- services jobs | cut -d/ -f1,2 | sort -u`.
   Drop modules the user excludes. Done when every module to deploy is listed
   and mapped to its `<kind>: <module>`.
3. **Check existing.** `GET /rest/api/3/project/NEO/versions` and keep the
   unreleased ones. Reuse a version whose name already matches. Jira rejects a
   second version with the same name in a project; a near-match for the same
   module and date is a broken name to fix, not a reason to add another.
4. **Confirm.** Show the user the names, description and date to create or
   rename. Versions are shared with the whole team.
5. **Create** each missing version: `POST /rest/api/3/version` with
   `{"projectId": 15771, "name": "...", "description": "CC: ITC-<n>", "releaseDate": "YYYY-MM-DD"}`.
6. **Link tickets.** Set each ticket's `fixVersions` to the versions of the
   modules it changes. Setting the field replaces the list, so send the full
   list (existing ids plus new ones).
7. **Rename vTBC** once the tag exists: `PUT /rest/api/3/version/{id}` with the
   name's leading `vTBC` swapped for the tag and the rest left as it is.
8. **Verify.** Re-read the versions. Done when every name matches the pattern,
   each module has exactly one version for this release, and every description
   names the right CC.

## Tools

- The Atlassian MCP connector edits a ticket's `fixVersions` field. It cannot
  create, rename or re-describe a version.
- For version writes, call the Jira REST API from the user's logged-in Jira
  tab (`claude-for-safari` skill): same-origin `fetch` with headers
  `Content-Type: application/json` and `X-Atlassian-Token: no-check`. Run the
  calls in one async script that stores results on `window`, poll for them,
  then delete the `window` key.
