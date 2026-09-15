# shared-feature-flags

Admin-managed, global on/off flags that can change without a deploy.

**Scope**: kill switches and global booleans. It does not replace convict
config, and it does not do targeting, percentage rollouts or experiments;
those belong to Nimbus.

## Design

```
admin panel ──PUT/DELETE──> admin-server ──> MySQL `featureFlags` (fxa db)
                                                    │
                          auth-server  FeatureFlag.getFlagMap()  (cached, TTL)
                                                    │
                                  GET /v1/feature-flags  (unauthenticated)
                                     ▲                         ▲
                  other Node services/libs            content-server
              featureFlags.init({source, ttlMs})   polls, merges into
                                                   <meta name="fxa-config">
                                                            │
                                                       fxa-settings
                                              featureFlags.init({flags})
```

- **Store**: one MySQL table, `featureFlags` (name, enabled, description,
  updatedAt, updatedBy). Only auth-server and admin-server touch it.
- **One read path**: everything else polls `GET /v1/feature-flags` on
  auth-server, which returns `{ name: boolean }`.
- **Caching**: auth-server caches the map in-process for
  `FEATURE_FLAGS_CACHE_TTL_MS` (10s). Each consumer adds its own TTL on top, so
  a flip reaches a given consumer after roughly the sum of the TTLs. There is no
  push or pub/sub.
- **Failure mode**: reads are stale-while-revalidate and fail open. A refresh
  that fails or times out keeps the last good value, so a flag outage never
  fails a consumer's request. auth-server shares one DB query among concurrent
  readers and serves its last good map if the query fails; it returns 500 only
  from a cold start with no map yet. `init` waits for the first fetch to settle, so a service that
  awaits it can wait up to the fetch timeout (2s) at boot; content-server does
  not await it.
- **Public**: the endpoint has no auth, so flag names and states are public. A
  server-only flag would need an authenticated route, not a direct DB read.

## Usage

Reading is synchronous and returns `false` for unknown flags.

```ts
import { featureFlags, httpSource } from '@fxa/shared/feature-flags';

if (featureFlags.get('new-checkout')) { ... }
```

Where the lib is initialised depends on the service:

- **fxa-settings (browser)**: `index.tsx` calls
  `featureFlags.init({ flags: config.featureFlags })`. Content-server resolved
  the flags server-side and injected them, so the browser makes no request.
  Values are fixed for the page load; a flip needs a reload.
- **fxa-content-server**: `server/lib/settings.js` polls auth-server and merges
  the result into the convict `featureFlags` config. On a name collision the
  admin value wins, but admin names are lowercase and convict keys are
  camelCase, so collisions don't occur today. Set `FEATURE_FLAGS_DYNAMIC_TTL_MS` (5s,
  `0` turns dynamic flags off) and `FEATURE_FLAGS_DYNAMIC_TIMEOUT_MS` (2s).
- **Other Node services and `libs/*`**: the host calls
  `await featureFlags.init({ source: httpSource(authServerUrl), ttlMs })` once at
  boot with a TTL from its own config. Libs call `get()` and do not initialise
  the lib themselves.
- **auth-server**: reads the model directly with
  `await FeatureFlag.getFlagMap()`. It does not use the lib, which would make it
  poll itself. This read is async.

`all()` returns a copy of every flag and is meant for injecting into a page, not
for gating behaviour.

## Maintenance

**Flag names** are stored as lowercase letters and digits, joined by `.` or `-`,
up to 64 characters. The admin API trims and lowercases input before
validating. Descriptions are up to 255 characters.

**Add, flip or remove a flag** in the admin panel's Feature Flags page, which
needs the `ManageFeatureFlags` permission (Admin level). The API behind it is
`GET`, `PUT` and `DELETE` on `/api/feature-flags` in admin-server. `PUT` creates
the flag or overwrites all of its fields.

**Add a flag to code**: create it in the admin panel, then gate on
`featureFlags.get('name')`. A flag that doesn't exist reads as off, so ship the
code first and flip the flag when ready.

**Retire a flag**: remove the code that reads it, deploy, then delete the flag.
Deleting first turns the gated code off.

**Tuning**: lower the TTLs for faster flips at the cost of more requests to
auth-server. Each is an env var with a default in its service's config; the
model itself has no default and throws if the host never sets a TTL.

**Schema**: the table comes from `patch-205-206.sql` in `db-migrations` and
rolls back with `patch-206-205.sql`.

**Tests**: none yet.

## Not covered

- Per-user targeting, percentage rollouts or experiments (use Nimbus).
- Instant propagation. Raise the priority of a push mechanism, such as Firestore
  real-time listeners, if seconds of delay become too slow.
- Server-only flags that must stay hidden from the public endpoint.
- An audit history beyond the latest `updatedAt` and `updatedBy`.
