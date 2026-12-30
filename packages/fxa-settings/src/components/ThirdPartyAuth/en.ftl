## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = or

continue-with-google-button = Continue with { -brand-google }
continue-with-apple-button = Continue with { -brand-apple }
# Button of a sign-in provider set up by the people running this site (OpenID Connect single sign-on)
# $providerName (String) - the provider's name, as they configured it, e.g. "Example SSO"
continue-with-oidc-button = Continue with { $providerName }
# Button of a sign-in provider set up by the people running this site, when they gave it no name
continue-with-oidc-default-button = Continue with single sign-on
# Shown under a sign-in provider's button that can't be used, because this site was opened without HTTPS
third-party-auth-needs-secure-context = This sign-in option needs a secure (HTTPS) connection to this site.
