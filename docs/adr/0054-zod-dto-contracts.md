# Shared Zod DTO contracts at service boundaries

- Status: proposed
- Deciders: Vijay Budhram, Dan Schomburg
- Date: 2026-12-03

Technical Story: [FXA-13829]. Amends ADR [0020](0020-application-architecture.md), which says "validation is always provided by the `joi` library".

## Context and Problem Statement

The server and its clients define the same API shapes in different places. The auth-server validates with Joi. `fxa-auth-client` and `fxa-settings` declare hand-written TypeScript types. Nothing connects them, so a server change that breaks the wire shape passes `tsc` in every package.

A seeded break test on 2026-09-24 applied 10 server-side contract breaks. No typecheck and no consumer test caught any of them. Two breaks escaped every test layer, including a rename of `verified` on `GET /totp/exists`, which settings reads to show 2FA state.

## Decision Drivers

- A change to a shared DTO schema must fail `tsc` where consumer code depends on the changed type. A type change that the consumer code still accepts is not caught.
- Firefox desktop, Firefox iOS, Firefox Android and old clients must see no change in behavior.
- The migration must happen one route at a time, with Joi and Zod side by side.

## Considered Options

1. Shared Zod schemas in a `libs/` package. The server validates with them, and clients take their types from them.
2. Keep Joi, and generate TypeScript types from the Joi schemas.
3. Keep Joi, and add consumer contract tests (for example Pact).

## Decision Outcome

Chosen option: "Shared Zod schemas in a `libs/` package", because one schema gives both the runtime validation and the consumer types. Zod 4 is already a root dependency, and `libs/payments/api-server` already uses Zod for request and response contracts.

### Rules

1. **Location.** Shared Zod DTOs live in `libs/accounts/dto` (`@fxa/accounts/dto`). The lib imports only `zod`, because `fxa-settings` bundles it. One file for each resource exports the request schema, the response schema and the inferred types. There are no hand-written interfaces for these shapes.
2. **Scope.** A route that `fxa-settings` calls moves fully to Zod, request and response, in one PR. That PR deletes the Joi schema for the route.
3. **Routes that stay on Joi.** Routes that `fxa-settings` does not call stay on Joi for now, to reduce risk.
4. **Out of scope.** DTOs between the API and the databases are out of scope. A Zod schema for `request.auth.credentials` is out of scope.
5. **Required fields.** A response field is required when any client needs it: settings, Firefox desktop, Firefox iOS or Firefox Android. The old Joi schema is not the source of truth, because some Joi schemas are looser than the clients. For example, iOS requires `location` on `/account/devices`, but Joi marks it optional.
6. **Unknown keys.** Request objects use `z.object`, which strips unknown keys. This matches the current Joi `stripUnknown: true`. Requests on routes that Firefox calls use strip (`z.object`), never `z.strictObject`, because desktop sends extra and empty fields. Response objects use `z.strictObject`. Hapi does not strip keys from a response, so a `z.object` response schema lets an undeclared field reach the client, where Joi returns a 500. A test in the DTO lib fails when an exported `*ResponseSchema` is not strict.
7. **Coercion.** Where Joi converted a numeric string, use a helper in the DTO lib that converts only numeric strings, not `z.coerce`, which also turns `''` and `null` into 0. Firefox sends numbers and booleans as strings.
8. **Errors.** Error bodies keep `code`, `errno`, `error`, `message`, `info`, `email` (errno 120) and `retryAfter` (429) exactly as today. The Hapi adapter produces the same error as Joi for the same bad input: errno 108 for a missing parameter, errno 107 for an invalid one, and the same `validation` object.
9. **Response validation.** Zod response schemas validate every response, the same as Joi today. A mismatch is a 500.
10. **Clients.** `fxa-auth-client` return types use `import type` from the DTO lib, so the published package gets no runtime dependency.
11. **API docs.** One generator in auth-server (`lib/api-docs.ts`) replaces `hapi-swagger`. It lists every route from `server.table()`, converts Joi schemas with `joi-to-json` and Zod schemas with `z.toJSONSchema`, and serves the same `/swagger.json` (Swagger 2.0). The URL and format do not change, so Backstage and the ecosystem-platform API page keep every route. There is no public `/openapi.json` and no docs page.
12. **Firefox contract tests.** There is no oasdiff or spec-diff check. Firefox desktop, iOS and Android do not import our types, so the routes that Firefox calls get hand-written contract tests (FXA-15196, FXA-15220, FXA-15221).

### Positive Consequences

- A change to a shared DTO schema fails `tsc` in auth-client and settings where their code depends on the changed type. A type change that their code still accepts is not caught. An example is a truthiness check on a boolean that becomes a string. A handler response that the schema rejects fails at runtime with a 500 (rule 9).
- One definition replaces three or four for each shape.

### Negative Consequences

- For some time, two validation libraries run in the auth-server.
- `hapi-swagger` is removed, and `joi-to-json` is a new dependency. The docs for some Joi routes change: they add detail such as `minimum`, `default` and `format`, and they fix errors in the old output, such as `.allow()` values shown as an `enum`. Swagger 2.0 cannot express every Joi or Zod type, so some fields show a simpler schema. A route must not mix Joi and Zod validators. The server refuses to start if one does.
- Without a spec diff, a change to a route that Firefox calls is caught only by its hand-written contract tests.
- Zod error messages can include input values. The adapter must not log or return them.

## Links

- Amends [ADR-0020](0020-application-architecture.md)
- Epic: [FXA-13829]
- Pattern this follows: `libs/payments/api-server/src/server-utils.ts`

[FXA-13829]: https://mozilla-hub.atlassian.net/browse/FXA-13829
