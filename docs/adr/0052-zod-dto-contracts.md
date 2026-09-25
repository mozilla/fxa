# Shared Zod DTO contracts at service boundaries

- Status: proposed
- Deciders: Vijay Budhram, Dan Schomburg
- Date: 2026-09-24

Technical Story: [FXA-13829]. Amends ADR [0020](0020-application-architecture.md), which says "validation is always provided by joi".

## Context and Problem Statement

The server and its clients define the same API shapes in different places. The auth-server validates with Joi. `fxa-auth-client` and `fxa-settings` declare hand-written TypeScript types. Nothing connects them, so a server change that breaks the wire shape passes `tsc` in every package.

A seeded break test on 2026-09-24 applied 10 server-side contract breaks. No typecheck and no consumer test caught any of them. Two breaks escaped every test layer, including a rename of `verified` on `GET /totp/exists`, which settings reads to show 2FA state.

## Decision Drivers

- A contract break must fail `tsc` in the consumer package.
- Firefox desktop, Firefox iOS and old clients must see no change in behavior.
- The migration must happen one route at a time, with Joi and Zod side by side.

## Considered Options

1. Shared Zod schemas in a `libs/` package. The server validates with them, and clients take their types from them.
2. Keep Joi, and generate TypeScript types from the Joi schemas.
3. Keep Joi, and add consumer contract tests (for example Pact).

## Decision Outcome

Option 1. Zod 4 is already a root dependency, and `libs/payments/api-server` already uses Zod for request and response contracts.

### Rules

1. **Location.** Schemas live in `libs/accounts/dto` (`@fxa/accounts/dto`). The lib imports only `zod`, because `fxa-settings` bundles it. One file for each resource exports the request schema, the response schema and the inferred types. There are no hand-written interfaces for these shapes.
2. **Scope.** A route that `fxa-settings` calls moves fully to Zod, request and response, in one change. That change deletes the Joi schema for the route. Routes that settings does not call stay on Joi for now.
3. **Required fields.** A response field is required when any client needs it: settings, Firefox desktop or Firefox iOS. The old Joi schema is not the source of truth, because some Joi schemas are looser than the clients. For example, iOS requires `location` on `/account/devices`, but Joi marks it optional.
4. **Unknown keys.** Request objects use `z.object`, which strips unknown keys. This matches the current Joi `stripUnknown: true`. Do not use `z.strictObject` for a request on a route that Firefox calls, because desktop sends extra and empty fields. Response objects use `z.strictObject`. Hapi does not strip keys from a response, so a `z.object` response schema lets an undeclared field reach the client, where Joi returns a 500. A test in the DTO lib fails when an exported `*ResponseSchema` is not strict.
5. **Coercion.** Where Joi converted a numeric string, use `convertedNumber` from the DTO lib's `primitives.ts`, not `z.coerce`, which also turns `''` and `null` into 0. Firefox sends numbers and booleans as strings.
6. **Errors.** The Hapi adapter produces the same error as Joi for the same bad input: errno 108 for a missing parameter, errno 107 for an invalid one, and the same `validation` object. Clients match on `code`, `errno`, `error`, `message`, `info` and `retryAfter`.
7. **Response validation.** Zod response schemas validate every response, the same as Joi today. A mismatch is a 500.
8. **Clients.** `fxa-auth-client` return types use `import type` from the DTO lib, so the published package gets no runtime dependency.
9. **Contract check.** `tools/api-contract/merge.mjs` merges `/swagger.json` and `/openapi.json` into one OpenAPI 3.0 spec, and `oasdiff` compares it with the base branch. `tools/api-contract/severity.txt` makes removal of an optional response field an error, because Firefox clients read fields that Joi marks optional. The first diff after a route migrates reports rules that Joi had but `hapi-swagger` did not print (for example `nullable` and string lengths); review those once.

### Positive Consequences

- A server change that breaks the wire shape fails `tsc` in auth-client and settings.
- One definition replaces three or four for each shape.

### Negative Consequences

- For some time, two validation libraries run in the auth-server.
- `hapi-swagger` reads only Joi, and a Zod payload validator makes the whole `/swagger.json` return 500. Routes that validate with Zod are removed from `hapi-swagger` and documented at `/openapi.json` (OpenAPI 3.0, from the Zod schemas). A route must not mix Joi and Zod validators; the server refuses to start if one does.
- Zod error messages can include input values. The adapter must not log or return them.

## Links

- Investigation and baseline: FXA-13829
- Pattern this follows: `libs/payments/api-server/src/server-utils.ts`

[FXA-13829]: https://mozilla-hub.atlassian.net/browse/FXA-13829
