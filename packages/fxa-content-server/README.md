# Firefox Accounts Content Server

The content server sits in front of fxa-settings. Locally it forwards Settings requests to the Settings dev server; otherwise it serves the Settings build.

- [Quick Start](#quick-start)
- [Development Notes](#development-notes)
  - [Production mode](#production-mode)
- [Testing](#testing)
  - [Unit tests](#unit-tests)
  - [Functional tests](#functional-tests)
- [Servers](#servers)
- [License](#license)

---

## Quick Start

Follow [Getting Started](../../README.md#getting-started) in the root README.

---

## Development Notes

### Production mode

`yarn start-production` is a local convenience for running the server with the production config. Deployed environments run `node server/bin/fxa-content-server.js` directly. It serves Settings from `packages/fxa-settings/build`. A prod build loads its assets from the CDN, so to test local Settings changes, build a dev bundle and point the server at it:

```sh
PUBLIC_URL=/settings/dev nx build-react-dev fxa-settings
STATIC_SETTINGS_DIRECTORY=dev yarn start-production
```

It uses port 3030, so stop the dev server first (`yarn pm2 stop content`). `yarn stop` doesn't stop it; use Ctrl-C.

---

## Testing

### Unit tests

```sh
nx test-unit fxa-content-server
```

### Functional tests

The Playwright functional tests live in [packages/functional-tests](../functional-tests/README.md). See also the [Ecosystem Platform functional testing docs](https://mozilla.github.io/ecosystem-platform/reference/functional-testing).

---

## Servers

- stage - https://accounts.stage.mozaws.net/
- production - https://accounts.firefox.com/

---

## License

MPL 2.0
