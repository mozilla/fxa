# Firefox Accounts Content Server

[![Coverage Status](https://img.shields.io/coveralls/mozilla/fxa-content-server.svg)](https://coveralls.io/r/mozilla/fxa-content-server)

Static server that hosts [Firefox Account sign up](https://accounts.firefox.com), sign in, email verification, etc. flows.

- [Quick Start](#quick-start)
- [Development Notes](#development-notes)
  - [Changes to Stylesheets, Scripts, and Templates](#changes-to-stylesheets-scripts-and-templates)
- [Testing](#testing)
  - [Functional Tests](#functional-tests)
  - [Unit Tests](#unit-tests)
- [Servers](#servers)
- [License](#license)

---

## Quick Start

Clone the repository, make sure you have [required prerequisites](https://github.com/mozilla/fxa-local-dev#dependencies) installed.
Run `yarn install` and `yarn start-remote`.
This will start a local fxa-content-server on [http://localhost:3030](http://localhost:3030) that works with remote Firefox Accounts servers.

If you want to install all Firefox Accounts servers locally follow the instructions on:
[fxa-local-dev](https://github.com/mozilla/fxa-local-dev) to get a full development setup running.
Please note that fxa-local-dev is the preferred way of contributing to Firefox Accounts.

---

## Development Notes

### Changes to stylesheets, scripts and templates

Any changes made to the css resources, scripts or the template files will automatically be reflected on page refresh.

### Production mode

`yarn start-production` is a local convenience for running the server with the production config. Deployed environments run `node server/bin/fxa-content-server.js` directly. It serves Settings from `packages/fxa-settings/build`. A prod build loads its assets from the CDN, so to test local Settings changes, build a dev bundle and point the server at it:

```sh
PUBLIC_URL=/settings/dev nx build-react-dev fxa-settings
STATIC_SETTINGS_DIRECTORY=dev yarn start-production
```

It uses port 3030, so stop the dev server first (`yarn pm2 stop content`). `yarn stop` doesn't stop it; use Ctrl-C.

---

## Testing

### Functional Tests

📖 A much more thorough breakdown of Content Server functional tests can be found in our [Ecosystem Platform docs](https://mozilla.github.io/ecosystem-platform/docs/fxa-engineering/functional-testing).

**[JDK](https://www.oracle.com/java/technologies/javase-downloads.html) or [JRE](https://www.oracle.com/java/technologies/javase-jre8-downloads.html) is required to run functional tests.**

This package uses Selenium to perform functional tests. By default `npm test` will run all functional tests under `tests/`. You can run specific tests with the following commands:

```bash
# Grep for "change password, sign in with new password"
yarn test -- --grep="change password, sign in with new password"
```

#### Changing the Auth Server

To change the default Auth Server edit `server/config/*.json` on your deployed instance.

```json
{
  "fxaccount_url": "http://your.auth.server.here.org"
}
```

**Note that testing with Selenium via Docker does _not_ work at present, so all testing must be carried out via your normal operating system's npm & Java tooling.**

#### Using xvfb

On headless systems that can't spawn Firefox for use with Selenium, `xvfb-run` may be used for a virtual framebuffer for Firefox
to run with. After installing `xvfb-run` the functional tests can be run with:

```sh
xvfb-run -s "-screen 0 1920x1200x16" yarn test-functional
```

---

## Servers

- latest development - https://latest.dev.lcip.org/
- stable - https://stable.dev.lcip.org/
- stage - https://accounts.stage.mozaws.net/
- production - https://accounts.firefox.com/

---

## License

MPL 2.0
