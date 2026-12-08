# Azure and GitHub for manual tests

Resource groups: `nonprod-orpheusapplication-rg`, `staging-orpheusapplication-rg`.
Container apps are `<service>-service` (v1), `<service>-v2-service` and
`<service>-v2-gateway` (v2); jobs are `<name>-job`.

## Deploy gates

```bash
gh api repos/dentistplan/orpheus/actions/runs/<id>/pending_deployments \
  --jq '.[] | {env: .environment.name, current_user_can_approve}'
```

Approve (nonprod; the user's account can) with a JSON body, since zsh does not
word-split `-F` arrays:

```bash
ids=$(gh api repos/dentistplan/orpheus/actions/runs/<id>/pending_deployments --jq '[.[].environment.id]|unique')
echo "{\"environment_ids\":$ids,\"state\":\"approved\",\"comment\":\"<KEY> test\"}" |
  gh api -X POST repos/dentistplan/orpheus/actions/runs/<id>/pending_deployments --input -
```

Staging shows `current_user_can_approve: false`: a second person in
platform-engineering or next-gen-platform-maintainers approves.

## Running version

```bash
az containerapp show -n <app> -g <rg> --query 'properties.template.containers[0].image' -o tsv
```

## Logs

```bash
az containerapp logs show -n <app> -g <rg> --tail 300 --format text 2>/dev/null |
  grep -E 'ERROR|WARN|<id>' | grep -v waitgroup | cut -c1-400
```

- The stream is flaky: an empty result means retry (2-3 times, a few seconds
  apart), not "no logs".
- gRPC errors log at `go-logger/middlewares.go` with the method and status;
  the service's own `ERROR` line just before carries the cause.
- Some causes are only on the trace (`span.RecordError`), e.g. subscription_v2
  plan-ownership checks. The Grafana MCP points at local Grafana; nonprod and
  staging traces need the user's Grafana in Safari.
- Check the upstream service's logs too (a 500 here is often a 404 there).

## Jobs

Manual-trigger jobs (`renewal-job`, `dd-collection-job`, `allocation-job`, …):

```bash
az containerapp job start -n <name>-job -g <rg>
az containerapp job execution list -n <name>-job -g <rg> -o table
az containerapp logs show -n <name>-job -g <rg> --type console --tail 300 --format text
```

`az containerapp job list -g <rg> --query "[].{n:name,t:properties.configuration.triggerType}" -o tsv`
lists jobs and whether they're Manual or Schedule. Starting a scheduled job runs
it off-schedule: confirm with the user first. Jobs write real data in that
environment; check what the run will touch (its e2e suite and `job-conventions`
describe it) before starting.

## Secrets

Key Vault (`nonprodorpheuskv7y5m`) and App Configuration hold service and job
Auth0 secrets. Reading them to act as a service is blocked by auto mode and is
the wrong identity for manual tests; use the Bruno client via the user's
secret file.
