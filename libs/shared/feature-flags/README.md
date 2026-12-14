# shared-feature-flags

Admin-managed feature flags that can change without a deploy.

**Scope**: kill switches, gradual rollouts by percentage, and allowlists of
accounts. It does not replace convict config, and it does not run experiments
or measure outcomes; those belong to Nimbus.

## Design

```
admin panel ──PUT/DELETE──> admin-server ──> MySQL `featureFlags` (fxa db)
                                 │                  │
                                 └──> `featureFlagHistory` (one row per change)
                                                    │
                          auth-server  FeatureFlag.getCachedFlags()  (TTL)
                                                    │
                 ┌──────────────────────────────────┴───────────────┐
   GET /v1/feature-flags                      GET /v1/feature-flags/internal
   public flags, no auth                      all flags, bearer secret
          ▲                                                ▲
   content-server                              other Node services
   polls, injects the rules into               featureFlags.init({
   <meta name="fxa-config">                      source: httpSource(url, { secret }),
          │                                      ttlMs })
     fxa-settings
   featureFlags.init({ rules })
```

- **Store**: MySQL table `featureFlags`. Only auth-server and admin-server
  touch it.
- **Rules, not booleans**: the endpoints return one rule per flag,
  `{ enabled, rollout, allow }`. Each consumer evaluates the rule locally with
  `evaluate()`, so a read is synchronous and needs no request per user.
- **Caching**: auth-server caches the flags in-process for
  `FEATURE_FLAGS_CACHE_TTL_MS` (10s). Each consumer adds its own TTL on top, so
  a flip reaches a given consumer after roughly the sum of the TTLs. There is no
  push or pub/sub.
- **Failure mode**: reads are stale-while-revalidate and fail open. A refresh
  that fails or times out keeps the last good rules, so a flag outage never
  fails a consumer's request. From a cold start with no rules, every flag reads
  as its default from the code registry. `init` waits for the first fetch to
  settle, so a service that awaits it can wait up to the fetch timeout (2s) at
  boot; content-server does not await it.

## How a flag is evaluated

In this order:

1. An **override** for the flag wins (dev and test only).
2. No rule for the flag: the **default** from the code registry.
3. `enabled` is false: **off** for every user. This is the kill switch, and it
   wins over the allowlist.
4. The user is on the **allowlist**: on.
5. `rollout` is 100: on. `rollout` is 0, or the user is not known: off.
6. Otherwise the user's **bucket** decides. The bucket is
   `fnv1a(name + ":" + uid) % 100`, and the flag is on when the bucket is under
   `rollout`. A user keeps the same bucket for a flag, so a user who has the
   flag at 25% keeps it at 50%. Buckets differ between flags.

A rollout below 100% is off for a visitor who is not signed in, because there
is no uid to put in a bucket.

## Usage

Declare the flag in `src/lib/registry.ts`. `get()` only accepts declared names,
so a typo does not compile.

```ts
export const FLAGS = {
  'new-checkout': {
    description: 'New checkout flow',
    owner: 'payments',
    default: false,
  },
} as const satisfies FlagRegistry;
```

Then read it. The read is synchronous.

```ts
import { featureFlags } from '@fxa/shared/feature-flags';

if (featureFlags.get('new-checkout', { uid })) { ... }
```

Where the lib is initialised depends on the service:

- **fxa-settings (browser)**: `index.tsx` calls
  `featureFlags.init({ rules: config.featureFlagRules, context })`.
  Content-server injected the rules, so the browser makes no request. In
  components, use the `useFeatureFlag('name')` hook: it follows the current
  account. Rules are fixed for the page load; a flip needs a reload.
- **fxa-content-server**: `server/lib/settings.js` polls the public endpoint
  and injects `featureFlags.rules()` into the page config as
  `featureFlagRules`. Set `FEATURE_FLAGS_DYNAMIC_TTL_MS` (5s, `0` turns dynamic
  flags off) and `FEATURE_FLAGS_DYNAMIC_TIMEOUT_MS` (2s).
- **Other Node services and `libs/*`**: the host calls
  `await featureFlags.init({ source: httpSource(authServerUrl, { secret }), ttlMs })`
  once at boot. Libs call `get()` and do not initialise the lib themselves.
- **auth-server**: `lib/routes/feature-flags.ts` initialises the lib with the
  model as its source, so auth-server code calls `featureFlags.get()` like any
  other service and does not poll itself.

`all(context)` returns every flag evaluated for a context. It is for debugging,
not for gating.

## Server-only flags

A flag is public by default. A public flag's name, state and rollout percentage
are readable by anyone at `GET /v1/feature-flags`.

Mark a flag **server-only** in the admin panel to keep it off that endpoint.
Server-only flags are served at `GET /v1/feature-flags/internal`, which needs
`Authorization: Bearer <FEATURE_FLAGS_INTERNAL_SECRET>`. The route is not
registered when the secret is empty. Pass the secret to `httpSource` to read
it. A server-only flag never reaches a browser, so fxa-settings cannot read
one.

## Allowlist privacy

The admin panel stores account uids. The endpoints never return a uid. They
return `allowToken(name, uid)`, which keeps 64 bits of a 128-bit uid and
differs per flag. A uid cannot be recovered from a token, and tokens cannot be
matched across flags. A person who already knows a uid can test if that uid is
on the allowlist of a public flag. Use a server-only flag if that matters.

The allowlist takes uids, not emails, because a hash of an email can be
reversed with a list of known emails. Look up the uid in the admin panel's
account search.

## Overrides for local dev and tests

Set `FEATURE_FLAGS_OVERRIDES` on auth-server to a JSON object of flag name to
boolean:

```
FEATURE_FLAGS_OVERRIDES='{"new-checkout":true}'
```

Every consumer then reads that value, with no database row and no admin panel
step. auth-server applies overrides only when its env is `dev` or `test`, and
logs `featureFlags.overridesIgnored` in other envs. Invalid JSON stops the
server at boot.

In a unit test, pass `overrides` to `init`, or build an isolated instance with
`createFeatureFlags(registry)`.

## Maintenance

**Flag names** are stored as lowercase letters and digits, joined by `.` or `-`,
up to 64 characters. The admin API trims and lowercases input before
validating. All input rules are in `src/lib/validation.ts`.

**Add a flag**: add it to the registry, ship the code, then create the flag in
the admin panel's Feature Flags page. The page lists registry flags that have
no database row under "In code, not created". The page needs the
`ManageFeatureFlags` permission (Admin level).

**Roll out**: set a rollout percentage or an allowlist in the flag's Edit form,
then turn the flag ON. Raise the percentage in steps. Turn the flag OFF to stop
at once.

**Audit**: every create, update and delete writes a row to
`featureFlagHistory` with the state before and after, the admin and the time.
The page shows it under History. History rows stay after a flag is deleted.

**Retire a flag**: the page marks a flag that is past its remove-by date, that
is not in the registry, or that is fully on or off with no change for 90 days.
Remove the code that reads the flag and its registry entry, deploy, then delete
the flag. Deleting first makes the code read the registry default.

**Tuning**: lower the TTLs for faster flips at the cost of more requests to
auth-server. Each is an env var with a default in its service's config; the
model itself has no default and throws if the host never sets a TTL.

**Schema**: the tables come from `patch-205-206.sql` in `db-migrations` and
roll back with `patch-206-205.sql`.

## Not covered

- Experiments, variants other than on and off, and outcome metrics (use
  Nimbus).
- Targeting on attributes other than the account uid, such as locale, country
  or client.
- Instant propagation. Raise the priority of a push mechanism, such as Firestore
  real-time listeners, if seconds of delay become too slow.
- Scheduled changes and approval steps before a change.
