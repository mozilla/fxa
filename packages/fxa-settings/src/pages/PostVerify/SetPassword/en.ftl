## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a
# password to complete their sign-in when they want to login to a service requiring it.

set-password-heading-v2 = Create password to sync
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = This encrypts your data. It needs to be different from your { -brand-google } or { -brand-apple } account password.
# "This" refers to the heading, "Create password to sync". Shown after signing in with a sign-in provider set up by the people running this site (OpenID Connect single sign-on)
# $providerName (String) - the provider's name, as they configured it, e.g. "Example SSO"
set-password-info-oidc = This encrypts your data. It needs to be different from your { $providerName } account password.
# "This" refers to the heading, "Create password to sync". Shown after signing in with a sign-in provider set up by the people running this site, when they gave it no name
set-password-info-oidc-default = This encrypts your data. It needs to be different from your single sign-on password.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync
set-password-passwordless-info = This password encrypts your synced data and keeps it secure.

# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Create a password to sync
