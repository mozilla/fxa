# @fxa/accounts/dto

Zod schemas for the request and response shapes that FxA services and
`fxa-settings` share. See `docs/adr/0052-zod-dto-contracts.md`.

This lib may import only `zod`, because `fxa-settings` bundles it.
