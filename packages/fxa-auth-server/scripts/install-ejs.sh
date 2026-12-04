#!/bin/bash -e

# Unfortunately, importing the ejs package won't work from a browser context,
# so per their docs, we must use the 'official' build. This script makes a best
# effort at ensuring the currently installed verison of mjml is in sync with
# the package used by the browser.

# Get current version
# ejs_version=$(npm info ejs version)
# Temoporary fix for now... Latest version doesn't have minified file
ejs_version=3.1.10

# Ensure vendor dir
[ ! -d "./vendor" ] && mkdir vendor

# Download it from github
# Use --noproxy to avoid yarn/npm proxy env vars causing 504 gateway timeouts
curl -fL --retry 3 --retry-delay 2 --retry-all-errors --noproxy '*' https://github.com/mde/ejs/releases/download/v$ejs_version/ejs.min.js -o ./vendor/ejs.js
