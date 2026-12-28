# auth-machine

## What it is

The auth machine decides the next state and the navigation for the auth flows
in `fxa-settings`. A page sends an event, such as "the code is correct". The
machine picks the next state and its effects, and runs them.

It is a hand-rolled reducer. It does not use XState. It is off by default.
When a flow is off, the page runs its legacy navigation code, as before.

## Turn it on

Two settings in `featureFlags` (`lib/config.ts`) control it:

- `authStateMachineFlows`: a list of flow keys. The default is `[]`.
- `authStateMachineUrlOverride`: a boolean. The default is `false`.

The flow keys are in `AUTH_MACHINE_FLOWS` (`flag.ts`): `signin`, `signinSync`,
`signinOAuth`, `entry`, `reset`, `signup`, `inlineSetup`.

`isAuthMachineFlowEnabled` reads the URL parameter `authMachineFlows` only
when `authStateMachineUrlOverride` is `true`. Then its comma-separated value
replaces the `authStateMachineFlows` list. An empty value, or `none`, turns
every flow off. Pages read the flag with `useAuthMachineFlow(flow)`.

For local use, set `authStateMachineUrlOverride` to `true` and open
`/reset_password?authMachineFlows=reset`.

When a slice is active, the provider writes two attributes on `<html>` for the
browser tools and tests:

- `data-auth-machine`: the enabled flow keys that a registered slice uses.
- `data-auth-machine-state`: the name of the provider's current state, from the
  route or from the last `send`. It is absent when the state is `null`. It does
  not prove that a page sent an event.

## Concepts

The types are in `types.ts`, unless the line names another file.

- **State** (`AuthMachineState`): a `name` and an optional `context` of fields.
- **Event** (`AuthMachineEvent`): a `type` and plain fields. A page sends it.
- **Facts**: integration data that the provider passes to `reduce`. `App`
  passes the result of `buildAuthMachineFacts` (`facts.ts`): `queryParams` and
  the integration fields of `SignupFacts`. They hold no token, code or key.
- **Secrets** (`AuthSecrets`): tokens and keys that the page passes
  beside the event. Only the executor reads them.
- **Effect** (`AuthEffect`): work for the executor. The types are
  `NAVIGATE`, `HARD_NAVIGATE`, `FXA_LOGIN`, `RESOLVE_OAUTH`, `FXA_OAUTH_LOGIN`,
  `RESEND_VERIFY_CODE`, `LOG_LOGIN_ERROR` and `ALERT_SUCCESS`.
- **Transition** (`Transition`): the next `state`, its `effects` and an `error`.
- **Slice** (`AuthMachineSlice`): the part of the machine for one
  group of flows. It has `flows` (the slice is active when one is on),
  `stateFromRoute` (the state for a URL), `reduce` (the pure reducer) and an
  optional `execute`.
- **Executor** (`runEffects` and `EffectEnv`, `effects.ts`): runs the effects
  in order with the services in `EffectEnv`. It stops at the first error or
  follow-up event.
- **Follow-up event** (`EffectResult.followUp`): an event that an
  effect returns. `RESOLVE_OAUTH` returns `OAUTH_RESOLVED` or `OAUTH_FAILED`.
  The provider reduces it in a new round. After `MAX_ROUNDS` (5,
  `AuthMachineProvider.tsx`), it throws.

## How one send runs

1. The page calls the function from `useMachineSend(active)`, which calls
   `send(event, secrets)` of the provider.
2. The provider gives the current state, the event and the facts to `reduce`
   of each active slice. The first slice that returns a transition wins. If
   there is no state, or no slice returns a transition for the first event,
   `send` runs no effect and returns `{ handled: false }`.
3. The provider stores the new state and writes `data-auth-machine-state`.
4. The provider calls the slice's `execute`. A slice without `execute` gets
   `runEffects(transition.effects, secrets, env)`.
5. If the result has a follow-up event, the provider goes back to step 2 with
   that event. If not, `send` returns `{ error, handled: true }`. `handled` is
   about the first event only, so it stays `true` when no slice takes a
   follow-up event.

```mermaid
sequenceDiagram
  participant Page
  participant Provider as AuthMachineProvider
  participant Slice
  participant Executor as runEffects
  Page->>Provider: send(event, secrets)
  loop up to MAX_ROUNDS
    Provider->>Slice: reduce(state, event, facts)
    Slice-->>Provider: Transition
    Provider->>Slice: execute(transition, event, secrets, env)
    Slice->>Executor: runEffects(effects, secrets, env)
    Executor-->>Provider: EffectResult (error or followUp)
  end
  Provider-->>Page: { error, handled }
```

The route is the source of truth. The provider gets the state from
`stateFromRoute` of the active slices. A state that `send` stores holds only
for the same `location` object. A new location, or Back, goes back to the
state from the route.

## Rules

- The machine state (`AuthMachineState.context`) and the events never hold
  tokens or keys. The page passes them as secrets. The recovery key hint is
  user text, so it is a secret too. `execute` copies the reset and signup
  secret keys below into router history state (`location.state`) on purpose,
  so a reload works. The secret keys are:
  - reset: `code`, `token`, `accountResetToken` and `recoveryKeyHint`.
    `execute` copies them into the history state of the next reset route. It
    skips `/reset_password`, `/confirm_reset_password` and the two
    confirmation pages. `stateFromRoute` drops these keys and `kB` from the
    context. For `/inline_totp_setup`, `execute` copies `sessionToken`,
    `keyFetchToken` and `unwrapBKey` instead.
  - signup: `sessionToken`, `keyFetchToken`, `unwrapBKey` and `totp`.
    `execute` copies them into the history state for `/inline_totp_setup`,
    `/inline_recovery_setup`, `/signin_totp_code` and `/signin_token_code`.
    Only `/inline_recovery_setup` gets `totp`. `INLINE_TOTP_CHECKED` and
    `TOTP_ENROLLED` carry the page's current sign-in state without these keys
    in `signinFields`. `signinFields` replaces the context, so the next page
    gets the fields and the tokens of one account.
  - the effects: the keys in `EffectSecrets` (`effects.ts`). `RESOLVE_OAUTH`
    writes `oauth` for the next round.
- `reduce` is pure. It does not call the network, the router or the browser.
- When a flow is off, the legacy statements run unchanged.

## How a page uses it

From `pages/ResetPassword/ConfirmResetPassword/container.tsx`:

```tsx
const machine = useAuthMachine();
const machineOn = useAuthMachineFlow('reset');
const sendToMachine = useMachineSend(machineOn && !!machine?.state);
// ...
const { handled } = await sendToMachine(
  {
    type: 'RESET_OTP_VERIFIED',
    totpExists,
    // ...
  },
  { code, token, recoveryKeyHint: recoveryKeyHint ?? undefined }
);
if (!handled) {
  handleNavigation({ code, token /* ... */ });
}
```

`useMachineSend(active)` (`useMachineSend.ts`) returns a stable function. It
returns `{ handled: false }` and sends nothing when, at call time, `active` is
`false`, the page is unmounted or there is no provider. The `machine?.state`
check matters, because the state is `null` when the route has no machine state.

- Run the legacy call only when `handled` is `false`. This covers a flow that is
  off, a user who left the page during a request, and a state that does not take
  the event. The result is then the same as with the flow off.
- A handled event can return an `error`. Show it, and do not run the legacy call.
- In an effect, use `.then` on the result, and put the returned function in the
  dependencies, not `machine`. `machine` changes after each send, so the effect
  would run again and navigate a second time.
- `SigninTokenCode` has one exception. After a redirect to the TOTP page, it does
  not send `CODE_VERIFIED` and does not run the legacy call, because an email
  code must not count as the second factor.

Use `useMachineSend` for each new send. Some pages are not converted, and still
call `machine.send` directly.

## States

`AUTH_MACHINE_SLICES` (`slices.ts`) registers `resetSlice`, `signupSlice`,
`signinSlice` and `entrySlice`, in that order. Not built yet: some entry
events, which the Entry section names (FXA-15349).

### Reset (`reset-slice.ts`)

Flow keys: `reset`. `stateFromRoute` returns a state only when the history
state has the fields that the route needs, for example `code` and `token`. The
two confirmation pages read the stored account, so their routes need no fields.

| State                              | Route                                        | Event                                                | Next state or exit                                                                      |
| ---------------------------------- | -------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `resetPassword.enterEmail`         | `/reset_password`                            | `RESET_OTP_SENT`                                     | `resetPassword.confirmOtp`                                                              |
| `resetPassword.confirmOtp`         | `/confirm_reset_password`                    | `RESET_OTP_VERIFIED`                                 | `routeAfterResetOtp`: `confirmTotp`, `confirmRecoveryKey` or `newPassword`              |
|                                    |                                              | `USE_DIFFERENT_ACCOUNT`                              | `resetPassword.done` to `/`                                                             |
| `resetPassword.confirmTotp`        | `/confirm_totp_reset_password`               | `RESET_2FA_OK`                                       | `resetPassword.newPassword`                                                             |
|                                    |                                              | `TROUBLE_WITH_CODE`                                  | `resetPassword.recoveryChoice`                                                          |
|                                    |                                              | `USE_DIFFERENT_ACCOUNT`                              | `resetPassword.done` to `/`                                                             |
| `resetPassword.recoveryChoice`     | `/reset_password_totp_recovery_choice`       | `RECOVERY_METHODS_LOADED`, `RECOVERY_METHODS_FAILED` | `decideRecoveryChoice`: `enterEmail` (`INVALID_TOKEN`), `confirmBackupCode`, or stay    |
|                                    |                                              | `PHONE_CODE_SENT`                                    | `resetPassword.recoveryPhone`                                                           |
|                                    |                                              | `CHOOSE_BACKUP_CODE`                                 | `resetPassword.confirmBackupCode`                                                       |
| `resetPassword.recoveryPhone`      | `/reset_password_recovery_phone`             | `RESET_2FA_OK`                                       | `resetPassword.newPassword`                                                             |
|                                    |                                              | `USE_BACKUP_CODE`                                    | `resetPassword.confirmBackupCode`                                                       |
| `resetPassword.confirmBackupCode`  | `/confirm_backup_code_reset_password`        | `RESET_2FA_OK`                                       | `resetPassword.newPassword`                                                             |
| `resetPassword.confirmRecoveryKey` | `/account_recovery_confirm_key`              | `RECOVERY_KEY_OK`                                    | `resetPassword.newPasswordWithKey`                                                      |
|                                    |                                              | `RECOVERY_KEY_LOST`                                  | `confirmTotp` if `totpExists`, else `newPassword`                                       |
| `resetPassword.newPassword`        | `/complete_reset_password`                   | `USE_RECOVERY_KEY`                                   | `resetPassword.confirmRecoveryKey`                                                      |
|                                    |                                              | `RESET_SESSION_VERIFIED`                             | stay after `FXA_LOGIN`, and resolve OAuth (Firefox OAuth)                               |
|                                    |                                              | `OAUTH_RESOLVED`                                     | stay after `FXA_OAUTH_LOGIN`                                                            |
|                                    |                                              | `OAUTH_FAILED`                                       | stay with the error                                                                     |
|                                    |                                              | `PASSWORD_RESET_OK`                                  | `resetPassword.done`                                                                    |
| `resetPassword.newPasswordWithKey` | `/account_recovery_reset_password`           | `RESET_SESSION_VERIFIED`                             | stay after `FXA_LOGIN`, and resolve OAuth (Firefox OAuth)                               |
|                                    |                                              | `OAUTH_RESOLVED`                                     | stay after `FXA_OAUTH_LOGIN`                                                            |
|                                    |                                              | `OAUTH_FAILED`                                       | stay with the error                                                                     |
|                                    |                                              | `PASSWORD_RESET_OK`                                  | `resetPassword.done`                                                                    |
| `resetPassword.confirmed`          | `/reset_password_verified`                   | `CONTINUE`                                           | stay and resolve OAuth, or `resetPassword.done` to `/settings` if not OAuth             |
|                                    |                                              | `OAUTH_RESOLVED`                                     | stay and go to the RP, or `resetPassword.done` to `/settings` if no redirect            |
|                                    |                                              | `OAUTH_FAILED`                                       | `resetPassword.done` to `/inline_totp_setup` (2FA is necessary), or stay with the error |
| `resetPassword.confirmedWithKey`   | `/reset_password_with_recovery_key_verified` | `NEW_KEY_MISSING`                                    | `resetPassword.done` to `/settings` (Sync), or `resetPassword.confirmed`                |
|                                    |                                              | `CONTINUE`                                           | stay and resolve OAuth (non-Sync), or `resetPassword.done` to `/settings` or `/signin`  |
|                                    |                                              | `OAUTH_RESOLVED`                                     | stay and go to the RP                                                                   |
|                                    |                                              | `OAUTH_FAILED`                                       | stay with the error                                                                     |

Exit: `resetPassword.done` (`RESET_DONE`). `USE_DIFFERENT_ACCOUNT` goes to `/`.
After `PASSWORD_RESET_OK`, `routeAfterResetComplete` picks `/signin`,
`/reset_password_with_recovery_key_verified`, `/reset_password_verified`, or
`/settings` with an `ALERT_SUCCESS`. It does not navigate on a Firefox mobile
client after a recovery key reset.

For a verified session, the page stores the account and sends
`RESET_SESSION_VERIFIED` first. With `isSync` or `isFirefoxNonSync`, this event
runs `FXA_LOGIN`. With `isOAuth` also, it then runs `RESOLVE_OAUTH`, and
`OAUTH_RESOLVED` runs `FXA_OAUTH_LOGIN`. After `OAUTH_FAILED`, `send` returns the
error for the page banner. The page then makes the new recovery key, if
necessary, and sends `PASSWORD_RESET_OK`.

The confirmation pages stay in their state after a hard navigation, because the
page can stay open. The redirects to `/signin` and `/` for missing account data
do not go through the machine.

```mermaid
stateDiagram-v2
  state "resetPassword.enterEmail" as enterEmail
  state "resetPassword.confirmOtp" as confirmOtp
  state "resetPassword.confirmTotp" as confirmTotp
  state "resetPassword.recoveryChoice" as recoveryChoice
  state "resetPassword.recoveryPhone" as recoveryPhone
  state "resetPassword.confirmBackupCode" as confirmBackupCode
  state "resetPassword.confirmRecoveryKey" as confirmRecoveryKey
  state "resetPassword.newPassword" as newPassword
  state "resetPassword.newPasswordWithKey" as newPasswordWithKey
  state "resetPassword.confirmed" as confirmed
  state "resetPassword.confirmedWithKey" as confirmedWithKey
  state "resetPassword.done" as done
  [*] --> enterEmail
  enterEmail --> confirmOtp: RESET_OTP_SENT
  confirmOtp --> confirmTotp: RESET_OTP_VERIFIED
  confirmOtp --> confirmRecoveryKey: RESET_OTP_VERIFIED
  confirmOtp --> newPassword: RESET_OTP_VERIFIED
  confirmOtp --> done: USE_DIFFERENT_ACCOUNT
  confirmTotp --> newPassword: RESET_2FA_OK
  confirmTotp --> recoveryChoice: TROUBLE_WITH_CODE
  confirmTotp --> done: USE_DIFFERENT_ACCOUNT
  recoveryChoice --> enterEmail: RECOVERY_METHODS_FAILED (INVALID_TOKEN)
  recoveryChoice --> confirmBackupCode: RECOVERY_METHODS_FAILED (other error)
  recoveryChoice --> confirmBackupCode: RECOVERY_METHODS_LOADED (no phone)
  recoveryChoice --> confirmBackupCode: CHOOSE_BACKUP_CODE
  recoveryChoice --> recoveryChoice: RECOVERY_METHODS_LOADED (phone)
  recoveryChoice --> recoveryPhone: PHONE_CODE_SENT
  recoveryPhone --> newPassword: RESET_2FA_OK
  recoveryPhone --> confirmBackupCode: USE_BACKUP_CODE
  confirmBackupCode --> newPassword: RESET_2FA_OK
  confirmRecoveryKey --> newPasswordWithKey: RECOVERY_KEY_OK
  confirmRecoveryKey --> confirmTotp: RECOVERY_KEY_LOST
  confirmRecoveryKey --> newPassword: RECOVERY_KEY_LOST
  newPassword --> confirmRecoveryKey: USE_RECOVERY_KEY
  newPassword --> newPassword: RESET_SESSION_VERIFIED, OAUTH_RESOLVED, OAUTH_FAILED
  newPassword --> done: PASSWORD_RESET_OK
  newPasswordWithKey --> newPasswordWithKey: RESET_SESSION_VERIFIED, OAUTH_RESOLVED, OAUTH_FAILED
  newPasswordWithKey --> done: PASSWORD_RESET_OK
  confirmed --> confirmed: CONTINUE (OAuth), OAUTH_RESOLVED (redirect), OAUTH_FAILED (other error)
  confirmed --> done: CONTINUE (not OAuth), OAUTH_RESOLVED (no redirect), OAUTH_FAILED (2FA)
  confirmedWithKey --> confirmedWithKey: CONTINUE (OAuth non-Sync), OAUTH_RESOLVED, OAUTH_FAILED
  confirmedWithKey --> confirmed: NEW_KEY_MISSING (non-Sync)
  confirmedWithKey --> done: NEW_KEY_MISSING (Sync), CONTINUE (other cases)
  done --> [*]
```

### Signup (`signup-slice.ts`)

Flow keys: `signup` and `inlineSetup`. Each route belongs to one of them, and
`stateFromRoute` returns its state only when that flow is on.

| State                            | Route (flow)                              | Event                                | Next state or exit                                                                                                     |
| -------------------------------- | ----------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `provisioning.signupPassword`    | `/signup`, `/oauth/signup` (`signup`)     | `SIGNUP_ENTRY_INVALID`               | `signup.done` to `/`                                                                                                   |
|                                  |                                           | `SIGNUP_ACCOUNT_EXISTS`              | `signup.done` to `/signin` or `/oauth/signin`                                                                          |
|                                  |                                           | `SIGNUP_PASSWORDLESS_ELIGIBLE`       | `signup.done` to `/signin_passwordless_code`                                                                           |
|                                  |                                           | `SIGNUP_OK`                          | `verifying.signupCode`                                                                                                 |
|                                  |                                           | `CHANGE_EMAIL`                       | `signup.done` to `/`                                                                                                   |
| `verifying.signupCode`           | `/confirm_signup_code` (`signup`)         | `ACCOUNT_MISSING`                    | `signup.done` to `/`                                                                                                   |
|                                  |                                           | `EMAIL_BOUNCED`                      | `signup.done` to `/` or `/signin_bounced`                                                                              |
|                                  |                                           | `KEYS_LOST`, `OAUTH_RECOVERY_FAILED` | `signup.done` to `/signin`                                                                                             |
|                                  |                                           | `SIGNUP_CODE_OK`                     | `routeSignupCategory`: `signupConfirmedSync`, `inlineTotp`, `resolvingOAuth`, `rpRedirect`, `handoff`, or stay         |
|                                  |                                           | `REDIRECT_INVALID`                   | stay                                                                                                                   |
| `provisioning.inlineTotp`        | `/inline_totp_setup` (`inlineSetup`)      | `INLINE_TOTP_CHECKED`                | `routeInlineTotpSetupGuard`: stay, or `signup.done` to `/`, `/signin_totp_code` or `/signin_token_code`                |
|                                  |                                           | `TOTP_ENROLLED`                      | `provisioning.inlineRecovery`                                                                                          |
|                                  |                                           | `TOTP_CREATE_FAILED`                 | `signup.done` to `/`                                                                                                   |
|                                  |                                           | `MFA_SESSION_INVALID`                | `signup.done` to `/signin`                                                                                             |
| `provisioning.inlineRecovery`    | `/inline_recovery_setup` (`inlineSetup`)  | `BACK_TO_TOTP`                       | `provisioning.inlineTotp`                                                                                              |
|                                  |                                           | `RECOVERY_STATE_MISSING`             | `provisioning.signupPassword`                                                                                          |
|                                  |                                           | `TOTP_ALREADY_VERIFIED`              | `signup.done` to `/signin_totp_code`                                                                                   |
|                                  |                                           | `RECOVERY_SETUP_DONE`                | `finalizing.resolvingOAuth`                                                                                            |
| `finalizing.resolvingOAuth`      | none                                      | `OAUTH_RESOLVED`                     | `routeSignupOAuthResolved`: `signupConfirmedSync`, `pair`, `serviceWelcome`, `handoff`, `rpRedirect`, or `signup.done` |
|                                  |                                           | `OAUTH_FAILED`                       | `verifying.signupCode` with an error, or `rpRedirect` after inline recovery                                            |
| `finalizing.signupConfirmedSync` | `/signup_confirmed_sync` (`signup`)       | none                                 | end of the flow                                                                                                        |
| `finalizing.serviceWelcome`      | `/post_verify/service_welcome` (`signup`) | none                                 | end of the flow                                                                                                        |
| `finalizing.pair`                | `/pair` (`signup`)                        | none                                 | end of the flow                                                                                                        |
| `finalizing.handoff`             | `/settings` (`signup`)                    | none                                 | end of the flow                                                                                                        |
| `finalizing.rpRedirect`          | none                                      | none                                 | end of the flow, `HARD_NAVIGATE` to the relying party                                                                  |

`finalizing.resolvingOAuth` runs `RESOLVE_OAUTH`, which returns the follow-up
event `OAUTH_RESOLVED` or `OAUTH_FAILED`. After inline recovery setup,
both events go to `finalizing.rpRedirect` with only `HARD_NAVIGATE`. After
`OAUTH_FAILED` the redirect is undefined, as in the legacy page.
The other native client paths add `FXA_OAUTH_LOGIN`.

`ConfirmSignupCode` sends `REDIRECT_INVALID` for a web redirect that is not
allowed, and shows the banner. For every other ending it sends `SIGNUP_CODE_OK`
with `email` and `uid`, which become the route state of `/inline_totp_setup`.
Its secrets are the tokens and `syncEngines`, which `FXA_OAUTH_LOGIN` reads for
Sync.

Exit: `signup.done` (`SIGNUP_DONE`). The table shows where each exit goes.

```mermaid
stateDiagram-v2
  state "provisioning.signupPassword" as signupPassword
  state "verifying.signupCode" as signupCode
  state "provisioning.inlineTotp" as inlineTotp
  state "provisioning.inlineRecovery" as inlineRecovery
  state "finalizing.resolvingOAuth" as resolvingOAuth
  state "finalizing.signupConfirmedSync" as signupConfirmedSync
  state "finalizing.serviceWelcome" as serviceWelcome
  state "finalizing.pair" as pair
  state "finalizing.handoff" as handoff
  state "finalizing.rpRedirect" as rpRedirect
  state "signup.done" as done
  [*] --> signupPassword
  signupPassword --> done: SIGNUP_ENTRY_INVALID, SIGNUP_ACCOUNT_EXISTS, SIGNUP_PASSWORDLESS_ELIGIBLE, CHANGE_EMAIL
  signupPassword --> signupCode: SIGNUP_OK
  signupCode --> done: ACCOUNT_MISSING, EMAIL_BOUNCED, KEYS_LOST, OAUTH_RECOVERY_FAILED
  signupCode --> signupCode: REDIRECT_INVALID
  signupCode --> signupConfirmedSync: SIGNUP_CODE_OK
  signupCode --> inlineTotp: SIGNUP_CODE_OK
  signupCode --> resolvingOAuth: SIGNUP_CODE_OK
  signupCode --> rpRedirect: SIGNUP_CODE_OK
  signupCode --> handoff: SIGNUP_CODE_OK
  inlineTotp --> inlineTotp: INLINE_TOTP_CHECKED
  inlineTotp --> done: INLINE_TOTP_CHECKED, TOTP_CREATE_FAILED, MFA_SESSION_INVALID
  inlineTotp --> inlineRecovery: TOTP_ENROLLED
  inlineRecovery --> inlineTotp: BACK_TO_TOTP
  inlineRecovery --> signupPassword: RECOVERY_STATE_MISSING
  inlineRecovery --> done: TOTP_ALREADY_VERIFIED
  inlineRecovery --> resolvingOAuth: RECOVERY_SETUP_DONE
  resolvingOAuth --> signupConfirmedSync: OAUTH_RESOLVED
  resolvingOAuth --> pair: OAUTH_RESOLVED
  resolvingOAuth --> serviceWelcome: OAUTH_RESOLVED
  resolvingOAuth --> handoff: OAUTH_RESOLVED
  resolvingOAuth --> rpRedirect: OAUTH_RESOLVED
  resolvingOAuth --> done: OAUTH_RESOLVED
  resolvingOAuth --> signupCode: OAUTH_FAILED
  resolvingOAuth --> rpRedirect: OAUTH_FAILED
  done --> [*]
```

### Sign-in (`signin-slice.ts`)

Flow keys: `signin`, `signinSync` and `signinOAuth`. The pages read them with
`isSigninMachineEnabled`. These pages send events: `/signin` (`SIGNIN_OK`,
`CACHED_SIGNIN_OK`, `SIGNIN_BLOCKED`), `/signin_unblock` (`UNBLOCK_OK`,
`UNBLOCK_REJECTED`), `/signin_token_code` (`CODE_VERIFIED`, `TOTP_DETECTED`,
`STATE_LOST`), `/signin_totp_code` (`CODE_VERIFIED`, `TROUBLE`,
`USE_DIFFERENT_ACCOUNT`, `SIGNED_OUT`), `/signin_recovery_choice`
(`CHOOSE_RECOVERY_CODE`, `CHOOSE_RECOVERY_PHONE`, `BACK`),
`/signin_recovery_code` (`CODE_VERIFIED`, `USE_RECOVERY_PHONE`) and
`/signin_recovery_phone` (`CODE_VERIFIED`, `USE_RECOVERY_CODE`, `STATE_LOST`).
The state context holds the routing `decision`. `stateFromRoute` copies only an
`aalUpgrade` flag, for the second-factor states, because the history state
holds tokens.

`execute` runs a `SIGNIN_OK`, `CACHED_SIGNIN_OK`, `UNBLOCK_OK` or
`CODE_VERIFIED` decision with `executeSigninDecision`, with the page's
navigation options as secrets. A transition with effects has one `NAVIGATE`
effect. `execute` runs it, and gives a `verify.*` route the `locationState`
secret as its history state, or the `signinState` secret when there is no
`locationState`. The recovery code and phone pages need `locationState`,
because they read `signinState` as a nested field. `SIGNIN_BLOCKED` and
`UNBLOCK_REJECTED` carry the history state in the event's `state`, because it
holds no tokens. `USE_RECOVERY_CODE` navigates without the query, as the legacy
link does.

The pages that finish a sign-in that started on another page also map to
`authenticating` and send `SIGNIN_OK`: `/signin_passkey_fallback`,
`/post_verify/set_password`, `/post_verify/third_party_auth/set_password`,
`/post_verify/password/force_password_change`,
`/post_verify/third_party_auth/callback`, `/authorization` and
`/signin_permissions`. The callback and `/authorization` map to
`authenticating` only when the `entry` flow is off.
`/post_verify/set_password` sends `SIGNIN_OK` from two places: the check that
finds an unverified session, and the new password form.
After an error, `/authorization` uses its `prompt=none` error page,
`/signin_permissions` shows a banner, the `/post_verify/set_password` session
check goes to `/signin`, and the third-party callback goes to `/`.

The entry slice owns `/signin`, `/oauth/signin`, `/force_auth`,
`/oauth/force_auth`, `/authorization` and
`/post_verify/third_party_auth/callback` when the `entry` flow is on.
`signinSlice.stateFromRoute` then returns `null` for them, so the state is an
entry state. `reduceSignin` handles these entry states as `authenticating`:
`authenticating.cached`, `authenticating.password`,
`authenticating.alternativeAuth`,
`authenticating.promptNone`, `authenticating.thirdPartyCallback`, and
`identifying.checkingAccount` with a `pathname` in its context. Without a
`pathname`, `identifying.checkingAccount` is the email-first page. The pages on
these routes make the same check with `isSigninAuthenticating(state)`.
`resolving` keeps the state name and the `pathname`, if there is one, so an
OAuth error goes back to the same entry state.

| State                   | Route                                                          | Event                                   | Next state or exit                                                                                 |
| ----------------------- | -------------------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `authenticating`        | `/signin`, `/oauth/signin`, `/force_auth`, `/oauth/force_auth` | `SIGNIN_OK`, `CACHED_SIGNIN_OK`         | `routeSignin`: stay with an error, `resolving`, `verify.tokenCode`, `verify.totp` or `signin.done` |
|                         |                                                                | `SIGNIN_BLOCKED`                        | `unblock`                                                                                          |
| `unblock`               | `/signin_unblock`                                              | `UNBLOCK_OK`                            | as `SIGNIN_OK`                                                                                     |
|                         |                                                                | `UNBLOCK_REJECTED`                      | `authenticating`                                                                                   |
| `verify.tokenCode`      | `/signin_token_code`                                           | `CODE_VERIFIED`                         | as `SIGNIN_OK`, with the session verified                                                          |
|                         |                                                                | `TOTP_DETECTED`                         | `verify.totp`                                                                                      |
| `verify.totp`           | `/signin_totp_code`                                            | `CODE_VERIFIED`                         | `signin.done` to set a password, else as `verify.tokenCode CODE_VERIFIED`                          |
|                         |                                                                | `TROUBLE`                               | `verify.recoveryChoice`                                                                            |
|                         |                                                                | `USE_DIFFERENT_ACCOUNT`, `SIGNED_OUT`   | `signin.done` to `/`                                                                               |
| `verify.recoveryChoice` | `/signin_recovery_choice`                                      | `CHOOSE_RECOVERY_CODE`                  | `verify.recoveryCode`                                                                              |
|                         |                                                                | `CHOOSE_RECOVERY_PHONE`                 | `verify.recoveryPhone`                                                                             |
|                         |                                                                | `BACK`                                  | `authenticating`                                                                                   |
| `verify.recoveryCode`   | `/signin_recovery_code`                                        | `CODE_VERIFIED`                         | as `verify.totp CODE_VERIFIED`                                                                     |
|                         |                                                                | `USE_RECOVERY_PHONE`                    | `verify.recoveryPhone`                                                                             |
| `verify.recoveryPhone`  | `/signin_recovery_phone`                                       | `CODE_VERIFIED`                         | as `verify.totp CODE_VERIFIED`                                                                     |
|                         |                                                                | `USE_RECOVERY_CODE`                     | `verify.recoveryCode`                                                                              |
| `resolving`             | none                                                           | `OAUTH_RESOLVED`                        | `routeOAuthResult`: `verify.tokenCode`, `verify.totp`, `signin.done`, or back with an error        |
|                         |                                                                | `OAUTH_FAILED`                          | the state it came from, with an error                                                              |
| any `verify.*` state    |                                                                | `STATE_LOST` with `to` `/` or `/signin` | `signin.done` to `to`, with the event's `state` and `replace`                                      |

Exit: `signin.done` (`SIGNIN_DONE`). Its context holds the `nav` plan from
`routeSignin` or `routeOAuthResult`, or a `to` path and its history `state`.
The set-password exit goes to `/post_verify/set_password` with `replace` and
the `passwordCreationReason`. `UNBLOCK_OK` and
`verify.tokenCode CODE_VERIFIED` route as `SIGNIN_OK`. A second-factor
`CODE_VERIFIED` first applies the set-password rule
(`needsPasswordAfterSecondFactor`). If the user must set a password, it goes to
`signin.done`. Else it routes as `SIGNIN_OK`, without
`isSignInWithThirdPartyAuth`, as the legacy second-factor pages do. A
Settings AAL upgrade ends at `/settings` with no web channel or OAuth call. In the diagram, the diamond with
the `must set a password` and `else` edges is the set-password rule. The other
diamond is `routeSignin`. A `routeSignin` error keeps the state that sent the
event.

```mermaid
stateDiagram-v2
  state "verify.tokenCode" as tokenCode
  state "verify.totp" as totp
  state "verify.recoveryChoice" as recoveryChoice
  state "verify.recoveryCode" as recoveryCode
  state "verify.recoveryPhone" as recoveryPhone
  state "signin.done" as done
  state routeSignin <<choice>>
  state setPassword <<choice>>
  [*] --> authenticating
  authenticating --> routeSignin: SIGNIN_OK, CACHED_SIGNIN_OK
  authenticating --> unblock: SIGNIN_BLOCKED
  unblock --> routeSignin: UNBLOCK_OK
  unblock --> authenticating: UNBLOCK_REJECTED
  tokenCode --> routeSignin: CODE_VERIFIED
  tokenCode --> totp: TOTP_DETECTED
  tokenCode --> done: STATE_LOST
  totp --> setPassword: CODE_VERIFIED
  totp --> recoveryChoice: TROUBLE
  totp --> done: USE_DIFFERENT_ACCOUNT, SIGNED_OUT, STATE_LOST
  recoveryChoice --> recoveryCode: CHOOSE_RECOVERY_CODE
  recoveryChoice --> recoveryPhone: CHOOSE_RECOVERY_PHONE
  recoveryChoice --> authenticating: BACK
  recoveryChoice --> done: STATE_LOST
  recoveryCode --> setPassword: CODE_VERIFIED
  recoveryCode --> recoveryPhone: USE_RECOVERY_PHONE
  recoveryCode --> done: STATE_LOST
  recoveryPhone --> setPassword: CODE_VERIFIED
  recoveryPhone --> recoveryCode: USE_RECOVERY_CODE
  recoveryPhone --> done: STATE_LOST
  setPassword --> done: must set a password
  setPassword --> routeSignin: else
  routeSignin --> resolving: OAuth to resolve
  routeSignin --> tokenCode: verify-token-code
  routeSignin --> totp: verify-totp
  routeSignin --> done: other navigation
  resolving --> tokenCode: OAUTH_RESOLVED
  resolving --> totp: OAUTH_RESOLVED
  resolving --> done: OAUTH_RESOLVED
  note right of resolving
    OAUTH_FAILED, or an OAUTH_RESOLVED error,
    goes back to context.returnTo:
    the state that went to resolving
  end note
  done --> [*]
```

### Entry (`entry-slice.ts`)

Flow key: `entry`. `pages/Index/container.tsx` sends `EMAIL_SUBMITTED`,
`ACCOUNT_STATUS` and `ACCOUNT_STATUS_FAILED`. `pages/Signin/container.tsx`
sends `ACCOUNT_STATUS` and `ACCOUNT_STATUS_FAILED`. `SigninDecider` sends
`ACCOUNT_STATUS` and `FXA_STATUS_CHANGED`, and `SigninCached` sends
`CACHED_SESSION_EXPIRED`. `usePasskeySignIn` sends `PASSKEY_ASSERTED`, and
`pages/Signin/SigninPasswordlessCode/container.tsx` sends
`PASSWORDLESS_CODE_SENT`. `pages/Authorization/container.tsx` sends
`PROMPT_NONE_FAILED`, but not after it sent `SIGNIN_OK`, because the machine can
still be in `resolving`. `pages/PostVerify/ThirdPartyAuthCallback/index.tsx`
sends `THIRD_PARTY_VERIFIED` on its first load, and `SIGNIN_OK` on its second
load. No page sends `MERGE_CANCELLED` yet. No page of this slice sends
`USE_DIFFERENT_ACCOUNT`, and email-first does not send `FXA_STATUS_CHANGED`. The slice
covers the email-first page and the choice of the sign-in view. The routing
after sign-in belongs to the sign-in slice. It has no `execute`. Each event
that sends the user to a new route emits one `NAVIGATE` (with `withQuery`), and
its next state is the state that `stateFromRoute` gives for that route. A route
outside this slice gives the exit `entry.done` (`ENTRY_DONE`).

The entry slice owns the sign-in routes until the user signs in, also when a
sign-in flow is on. On a sign-in route, `stateFromRoute` reads only
`signinViewFacts` from the history state. When it is present, the state is the
one that `decideSigninView` picks. Else the state is
`identifying.checkingAccount`. The state is also `identifying.checkingAccount`
when the view is `redirect-passwordless`, because route init runs no effects.
`ACCOUNT_STATUS` then sends the `NAVIGATE`. The context holds the route
`pathname`.

Pages send the facts in `event.facts`, because `App` passes only
`queryParams`. The pure routers make every choice; the slice has no copy of
their conditions.

The email-first page sends `EMAIL_SUBMITTED` before the account status request.
Then it sends one of these events:

- `ACCOUNT_STATUS`, with the facts for `decideEmailFirstDestination`. When the
  destination is the passwordless code route, the page sends the code first and
  puts the result in `codeSent` on the event, not in `facts`. The slice copies
  `codeSent` into the navigation state, so the code page does not send a second
  code.
- `ACCOUNT_STATUS_FAILED`, with the `error`, when the submit stops before
  `ACCOUNT_STATUS`. The page then shows the error.

On a sign-in route, the state starts as `identifying.checkingAccount`:

- If the account does not exist, the container sends `ACCOUNT_STATUS`. If the
  request fails, it sends `ACCOUNT_STATUS_FAILED`. The executor navigates.
- If the account exists, or the page before gave the status, `SigninDecider`
  sends `ACCOUNT_STATUS`. Only `SigninDecider` has the facts for
  `decideSigninView`, after the container validates the stored session. It
  waits while `accountStatusPending` is true.
- When a fact changes the view, for example after a late `fxa_status` answer,
  `SigninDecider` sends `FXA_STATUS_CHANGED`.

`SigninDecider` shows the view from `decideSigninView`, so a changed fact never
shows a stale view. The state names the same view after the event. The
executor does the passwordless redirect, not the effect in `SigninDecider`.

The passkey hook sends `PASSKEY_ASSERTED` only when the user must enter or
create a password. A sign-in that needs no password step sends no entry event.
The event carries the assertion facts and `fallbackCause`, the reason that a
passkey wrap gave no key. `send` drops an event that the state does not handle
and returns no error. So the hook sends the event only in the states of
`PASSKEY_ASSERTED_STATES`, and else runs its legacy navigation.

The passwordless code page sends `PASSWORDLESS_CODE_SENT` after it sends the
code. The event has no effects. The page itself puts `codeSent` in the history
state, with the flow on or off.

| State                                                  | Route                                                          | Event                                               | Next state or exit                                                                                                                       |
| ------------------------------------------------------ | -------------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `identifying.emailFirst`                               | `/`, `/oauth`                                                  | `EMAIL_SUBMITTED`                                   | `identifying.checkingAccount`                                                                                                            |
|                                                        |                                                                | `ACCOUNT_STATUS`                                    | as `identifying.checkingAccount`                                                                                                         |
|                                                        |                                                                | `FXA_STATUS_CHANGED` with `isUnsupportedContext`    | `identifying.unsupportedContext`, with a `HARD_NAVIGATE` to `/update_firefox` that keeps the query                                       |
| `identifying.checkingAccount`                          | `/signin`, `/oauth/signin`, `/force_auth`, `/oauth/force_auth` | `ACCOUNT_STATUS`, from email-first                  | `decideEmailFirstDestination`: a `NAVIGATE` to the sign-in, passwordless code or signup route                                            |
|                                                        |                                                                | `ACCOUNT_STATUS`, on a sign-in route                | `routeAccountStatus`: a `NAVIGATE` to `/` or signup; else `decideSigninView`: an `authenticating.*` view state                           |
|                                                        |                                                                | `ACCOUNT_STATUS_FAILED`                             | `identifying.emailFirst`: with the event's error from email-first, with a `NAVIGATE` to `/` from a sign-in route                         |
| `identifying.unsupportedContext`                       | none                                                           | `FXA_STATUS_CHANGED` without `isUnsupportedContext` | `identifying.emailFirst`                                                                                                                 |
| `authenticating.cached`                                | a sign-in route                                                | `CACHED_SESSION_EXPIRED`                            | `decideSigninView` with `hasCachedSession: false`: `password`, `alternativeAuth` or `passwordlessCode`                                   |
|                                                        |                                                                | `MERGE_CANCELLED`                                   | `identifying.emailFirst`, with a `NAVIGATE` to `/` that replaces                                                                         |
| `authenticating.cached`, `password`, `alternativeAuth` | a sign-in route                                                | `FXA_STATUS_CHANGED`                                | `decideSigninView` again                                                                                                                 |
| each state in `PASSKEY_ASSERTED_STATES`                | `/`, `/oauth`, a sign-in or passwordless code route            | `PASSKEY_ASSERTED`                                  | `passkeyPasswordRoute`: a `NAVIGATE` to `authenticating.passkeyFallback`, or to set a password (`entry.done`)                            |
| `authenticating.passwordlessCode`                      | `/signin_passwordless_code`, `/oauth/signin_passwordless_code` | `PASSWORDLESS_CODE_SENT`                            | `authenticating.passwordlessCode` with `codeSent`                                                                                        |
| `authenticating.passkeyFallback`                       | `/signin_passkey_fallback`                                     |                                                     |                                                                                                                                          |
| `authenticating.thirdPartyCallback`                    | `/post_verify/third_party_auth/callback`                       | `THIRD_PARTY_VERIFIED`                              | `entry.done`                                                                                                                             |
| `authenticating.promptNone`                            | `/authorization`                                               | `PROMPT_NONE_FAILED`                                | `routePromptNoneError`: `entry.done` with a `HARD_NAVIGATE` to the event's `redirectTo`, `identifying.emailFirst`, or stay with an error |
| any `authenticating.*` state                           |                                                                | `USE_DIFFERENT_ACCOUNT`                             | `identifying.emailFirst`, with a `NAVIGATE` to `/` without the `email` query parameter                                                   |

```mermaid
stateDiagram-v2
  state "identifying.emailFirst" as emailFirst
  state "identifying.checkingAccount" as checkingAccount
  state "identifying.unsupportedContext" as unsupported
  state "authenticating.cached" as cached
  state "authenticating.password" as password
  state "authenticating.alternativeAuth" as alternativeAuth
  state "authenticating.passwordlessCode" as passwordlessCode
  state "authenticating.passkeyFallback" as passkeyFallback
  state "authenticating.thirdPartyCallback" as thirdPartyCallback
  state "authenticating.promptNone" as promptNone
  state "entry.done" as done
  state signinView <<choice>>
  [*] --> emailFirst
  [*] --> checkingAccount
  emailFirst --> checkingAccount: EMAIL_SUBMITTED
  emailFirst --> unsupported: FXA_STATUS_CHANGED
  unsupported --> emailFirst: FXA_STATUS_CHANGED
  checkingAccount --> checkingAccount: ACCOUNT_STATUS to a sign-in route
  checkingAccount --> passwordlessCode: ACCOUNT_STATUS
  checkingAccount --> done: ACCOUNT_STATUS to signup
  checkingAccount --> signinView: ACCOUNT_STATUS on a sign-in route
  checkingAccount --> emailFirst: ACCOUNT_STATUS_FAILED
  signinView --> cached
  signinView --> password
  signinView --> alternativeAuth
  signinView --> passwordlessCode
  cached --> signinView: CACHED_SESSION_EXPIRED, FXA_STATUS_CHANGED
  password --> signinView: FXA_STATUS_CHANGED
  alternativeAuth --> signinView: FXA_STATUS_CHANGED
  cached --> emailFirst: MERGE_CANCELLED
  emailFirst --> passkeyFallback: PASSKEY_ASSERTED
  password --> passkeyFallback: PASSKEY_ASSERTED
  alternativeAuth --> passkeyFallback: PASSKEY_ASSERTED
  passwordlessCode --> passkeyFallback: PASSKEY_ASSERTED
  emailFirst --> done: PASSKEY_ASSERTED
  password --> done: PASSKEY_ASSERTED
  alternativeAuth --> done: PASSKEY_ASSERTED
  passwordlessCode --> done: PASSKEY_ASSERTED
  thirdPartyCallback --> done: THIRD_PARTY_VERIFIED
  promptNone --> done: PROMPT_NONE_FAILED
  promptNone --> emailFirst: PROMPT_NONE_FAILED
  note right of emailFirst
    USE_DIFFERENT_ACCOUNT from any
    authenticating state comes back here
  end note
  done --> [*]
```

## Pure routers

These functions make routing decisions. They have no side effects.

| File                                                 | Functions                                                               | Decision                                                                           | Called by                                                                                   |
| ---------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `lib/auth-machine/reset.ts`                          | `routeAfterResetOtp`, `routeAfterResetComplete`, `decideRecoveryChoice` | the page after the reset OTP, the page after the reset, the recovery choice action | reset slice, `ConfirmResetPassword`, `CompleteResetPassword`, `ResetPasswordRecoveryChoice` |
| `lib/auth-machine/signup.ts`                         | `routeSignupCategory`, `routeSignupOAuthResolved`                       | the step after the signup code, and after the OAuth result                         | signup slice, `ConfirmSignupCode`; passwordless routing uses `routeSignupCategory`          |
| `lib/auth-machine/inline.ts`                         | `routeInlineTotpSetupGuard`, `routeInlineRecoverySetupGuard`            | whether inline TOTP or recovery setup can show                                     | signup slice (TOTP only), `InlineTotpSetup`, `InlineRecoverySetupFlow`                      |
| `lib/auth-machine/session.ts`                        | `routeSettingsAccess`, `buildAalUpgradeNavigation`                      | access to Settings, and the AAL upgrade navigation                                 | `components/Settings`, `AppContext` (AAL upgrade only)                                      |
| `pages/Signin/routeSignin.ts`                        | `routeSignin`, `routeOAuthResult`                                       | the step after sign-in, and after the OAuth result                                 | signin slice, `pages/Signin/utils.ts`                                                       |
| `pages/Signin/entry-routing.ts`                      | `needsAccountStatusFetch`, `routeAccountStatus`, `signinGuard`          | the sign-in entry checks                                                           | entry slice (`routeAccountStatus`), `pages/Signin/container.tsx`                            |
| `pages/Signin/needsPasswordAfterSecondFactor.ts`     | `needsPasswordAfterSecondFactor`                                        | whether to set a password after 2FA                                                | signin slice, the TOTP, recovery code and recovery phone pages                              |
| `pages/Signin/SigninPasswordlessCode/routing.ts`     | `routePasswordlessConfirmed`                                            | the step after a passwordless code                                                 | `SigninPasswordlessCode`                                                                    |
| `pages/Index/routing.ts`                             | `decideEmailFirstDestination`                                           | the page after the email-first form                                                | entry slice, `pages/Index/container.tsx`                                                    |
| `pages/Index/routing.ts`                             | `emailFirstCanLinkPrompt`, `newAccountEmailError`                       | the can-link prompt on email-first, and the email error for a new account          | `pages/Index/container.tsx`                                                                 |
| `pages/Authorization/routing.ts`                     | `decideAuthorizationEntry`, `routePromptNoneError`                      | the `/authorization` entry, and the `prompt=none` error page                       | entry slice (`routePromptNoneError`), `pages/Authorization/container.tsx`                   |
| `pages/PostVerify/ThirdPartyAuthCallback/routing.ts` | `thirdPartyCallbackPhase`                                               | the phase of the third-party auth callback                                         | `ThirdPartyAuthCallback`                                                                    |

## How to change it

- Add an event to a state: add a `case '<state> <EVENT>'` to the slice's
  reduce function, and put the routing decision in a pure router. Send the
  event from the page with `useMachineSend`, with tokens as secrets, and run
  the legacy call when `handled` is `false`.
- Add a state to a slice: add the name to the `*StateName` union, map its
  route in the slice's `ROUTES` if it has one, and add the cases that enter and
  leave it.
- Add a slice: write `<name>-slice.ts` that exports an `AuthMachineSlice`. Add
  a new flow key to `AUTH_MACHINE_FLOWS` in `flag.ts`, and add the slice to
  `AUTH_MACHINE_SLICES` in `slices.ts`.

Tests go in `<name>-slice.test.ts` for the reducer, and in
`*.authmachine.test.tsx` beside the page for the behavior with the flow on.

Update this file in the same PR that adds or changes a state, an event or a slice.
