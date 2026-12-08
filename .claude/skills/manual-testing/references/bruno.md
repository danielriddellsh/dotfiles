# Bruno for manual tests

General Bruno authoring and `bru run` flags live in the `bruno` skill. This
file is the NEO-specific recipe.

## Scratch collection

Copy, never edit, `~/Github/orpheus-bruno/bruno`:

```bash
D=<scratchpad>/neo-test; mkdir -p $D/environments
cp ~/Github/orpheus-bruno/bruno/{bruno.json,collection.bru} $D/
cp ~/Github/orpheus-bruno/bruno/environments/{nonprod,staging}.bru $D/environments/
sed -i '' '/console.log(token);/d' $D/collection.bru   # collection.bru logs the token
```

`collection.bru` fetches a client-credentials token per request from
`auth_domain` with `client_id` / `client_secret` (audience
`https://neo.denplan.co.uk/v1`). Put tests in one folder per ticket
(`NEO-1234 <short name>/`), one `.bru` per behaviour, with `assert` blocks for
status and key fields and `tests` blocks for cross-request checks
(`bru.setVar` in call 1, compare in call 2).

The default IDs in `collection.bru` are often stale. Find live ones first
(list endpoints) and pass them with `--env-var product_id=…`.

## Run

```bash
cd $D && bru run "NEO-1234 <name>" --env nonprod \
  --env-var client_secret="$(tr -d '\n' < ~/.neo-bruno-secret)" \
  --env-var <id>=<value> \
  --reporter-html nonprod-1234.html --reporter-json nonprod-1234.json \
  2>&1 | grep -v eyJ | grep -vE '^\s+at '
```

Staging: `--env staging`, `--env-var client_id=<staging client_id from staging.bru>`,
secret from `~/.neo-bruno-secret-staging`.

A 401 on every request is the token call failing: test the secret alone with
curl against `https://<auth_domain>/oauth/token` and print only
`error`/`error_description` and whether `access_token` came back.

## Reading results

`jq` the JSON report for status and body per request:

```bash
jq -c '.[0].results[] | {name: .test.filename, status: .response.status, body: (.response.data|tostring|.[0:300])}' report.json
```

The HTML report embeds results as base64; `eyJ` inside it is base64 of `{"`,
not a token. Bruno masks `Authorization` as `Bearer ********`.

## Test client visibility

The Bruno M2M clients are customer-scoped (`read:subscriptions`, not
`read-any`): nonprod's sees one subscription. When a test needs data the
client can't see, use staging, or ask the user before creating test data.
