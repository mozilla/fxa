# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Badge component
## A small inline label for a short status or descriptor.

# Label of a badge that marks a feature as in beta
badge-beta = Beta
# Label of a badge that marks a feature as new
badge-new = Ny

## Banner component

resend-code-success-banner-heading = En ny kode ble sendt til e-posten din.
resend-link-success-banner-heading = En ny lenke ble sendt til e-posten din.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Legg til { $accountsEmail } i kontaktene dine for å sikre en problemfri levering.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Tilbake
button-back-title = Tilbake

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Last ned og fortsett
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Beklager, det oppstod et problem da kontogjenopprettingsnøkkelen skulle lastes ned.

## ButtonPasskeySignin

button-passkey-signin = Logg inn med passnøkkel
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Logger inn sikkert …

## Dark mode toggle

dark-mode-toggle-light = Lyst
dark-mode-toggle-dark = Mørkt
dark-mode-toggle-system = System
dark-mode-toggle-label = Veksle tema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Lastet ned
datablock-copy =
    .message = Kopiert
datablock-print =
    .message = Skrevet ut

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kode kopiert
       *[other] Koder kopiert
    }
datablock-download-success =
    { $count ->
        [one] Kode lastet ned
       *[other] Koder lastet ned
    }
datablock-print-success =
    { $count ->
        [one] Kode skrevet ut
       *[other] Koder skrevet ut
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopiert

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (anslått)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (anslått)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (anslått)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (anslått)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Ukjent plassering
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } på { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } på { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-adresse: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Når du bytter til { -brand-firefox }, kan du ta med bokmerker, passord, historikk og mer, slik at du kan fortsette å surfe uten avbrudd.
firefox-promo-banner-mobile-description = Synkroniser faner, bokmerker og passord mellom enhetene dine. I tillegg forblir alt trygt kryptert.
firefox-promo-banner-mobile-cta = Koble til en enhet
firefox-promo-banner-switch-heading = Rask å bytte til. Enkel å ta i bruk.
firefox-promo-banner-switch-description = Når du bytter til { -brand-firefox }, kan du ta med bokmerker, passord, historikk og mer, slik at du kan fortsette å surfe uten avbrudd.
firefox-promo-banner-switch-cta = Bytt til { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Bunntekst
# Accessible name of the navigation landmark that holds the Help and Feedback links on sign-in and sign-up pages
footer-nav-label-auth = Hjelp og tilbakemelding
# Hidden name of the footer link to mozilla.org. A screen reader says it in place of the Mozilla logo.
footer-mozilla-link = { -brand-mozilla }
# Link to the Mozilla accounts help site
footer-help-link = Hjelp
# Link to Mozilla Connect, a site where people share ideas and feedback about Mozilla products
footer-feedback-link = Tilbakemelding
# Link to the Mozilla privacy notice for websites
footer-privacy-notice = Personvernerklæring
# Hidden label of the footer menu that changes the colour theme. A screen reader says it before the current choice.
footer-preferences-button-theme = Tema
# Theme menu choice that follows the operating system setting. The text in parentheses is the theme the system is using now.
# Variables:
#   $currentTheme (String) - the theme the operating system is using: "light" or "dark"
footer-theme-system-default =
    { $currentTheme ->
        [dark] Systemstandard (mørkt)
       *[light] Systemstandard (lyst)
    }

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Passord
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-signup-submit-button = Opprett konto
form-password-with-inline-criteria-reset-new-password =
    .label = Nytt passord
form-password-with-inline-criteria-confirm-password =
    .label = Bekreft passord
form-password-with-inline-criteria-reset-submit-button = Lag nytt passord
form-password-with-inline-criteria-old-password-label =
    .label = Gammelt passord
form-password-with-inline-criteria-change-password-submit-button = Endre passord
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Passord
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-set-password-submit-button = Start synkronisering
form-password-with-inline-criteria-match-error = Passordene er ikke like
form-password-with-inline-criteria-sr-too-short-message = Passordet må inneholde minst 8 tegn.
form-password-with-inline-criteria-sr-not-email-message = Passordet kan ikke inneholde e-postadressen din.
form-password-with-inline-criteria-sr-not-common-message = Passordet kan ikke være et typisk brukt passord.
form-password-with-inline-criteria-sr-requirements-met = Det angitte passordet følger alle passordkrav.
form-password-with-inline-criteria-sr-passwords-match = De angitte passordene samsvarer.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Dette feltet er obligatorisk

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Skriv inn { $codeLength }-sifret kode for å fortsette
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Skriv inn koden på { $codeLength } tegn for å fortsette
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-kontogjenopprettingsnøkkel
get-data-trio-title-backup-verification-codes = Reserve-autentiseringskoder
get-data-trio-download-2 =
    .aria-label = Last ned
    .title = Last ned
get-data-trio-copy-2 =
    .aria-label = Kopier
    .title = Kopier
get-data-trio-print-2 =
    .aria-label = Skriv ut
    .title = Skriv ut

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Varsel
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Merk
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Advarsel
authenticator-app-aria-label =
    .aria-label = Autentiseringsapplikasjon
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskoder aktivert
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskoder deaktivert
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Gjenopprettings-SMS slått på
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Gjenopprettings-SMS slått av
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Canadisk flagg
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Valgt
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Suksess
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Slått på
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Pil mot høyre
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Lukk melding
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kode
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Rediger
error-icon-aria-label =
    .aria-label = Feil
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informasjon
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Amerikansk flagg
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Laster
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Passnøkkel
hearts-broken-image-aria-label =
    .aria-label = En datamaskin og en mobiltelefon og et bilde av et knust hjerte på hver av dem
hearts-verified-image-aria-label =
    .aria-label = En datamaskin, en mobiltelefon og et nettbrett med et pulserende hjerte på hver av dem.
signin-recovery-code-image-description =
    .aria-label = Dokument som inneholder skjult tekst.
signin-totp-code-image-label =
    .aria-label = En enhet med en skjult 6-sifret kode.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustrasjon som representerer en kontogjenopprettingsnøkkel.
password-image-aria-label =
    .aria-label = En illustrasjon av en inntasting av et passord.
lightbulb-aria-label =
    .aria-label = Illustrasjon av hvordan du lager et oppbevaringshint.
email-code-image-aria-label =
    .aria-label = Illustrasjon av en e-post som inneholder en kode.
recovery-phone-image-description =
    .aria-label = Mobilenhet som mottar en kode via tekstmelding.
recovery-phone-code-image-description =
    .aria-label = Kode mottatt på en mobilenhet.
sync-clouds-image-aria-label-v2 =
    .aria-label = Synkroniseringsikon
# Used for an illustration of a laptop, tablet and phone, each showing a different operating system logo.
add-devices-platforms-image-aria-label =
    .aria-label = Enheter koblet til på tvers av plattformer
confetti-falling-image-aria-label =
    .aria-label = Animert fallende konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-vindu med et rundt merke som viser et grønt hakemerke og «VPN», som viser at VPN-et er aktivt.
sync-devices-image-aria-label =
    .aria-label = Et nettleservindu på en datamaskin og en mobiltelefon, begge synkroniseres, med { -brand-firefox }-maskoten ved siden av.
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustrasjon som representerer en vellykket passordendring.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Du er logget inn på { -brand-firefox }.
inline-recovery-key-setup-create-header = Sikre kontoen din
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Har du et minutt til å beskytte dataene dine?
inline-recovery-key-setup-info = Opprett en kontogjenopprettingsnøkkel slik at du kan gjenopprette synkroniserte nettleserdata hvis du glemmer passordet ditt.
inline-recovery-key-setup-start-button = Opprett kontogjenopprettingsnøkkel
inline-recovery-key-setup-later-button = Gjør det senere

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Skjul passord
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Vis passord
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Passordet ditt er for øyeblikket synlig på skjermen.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Passordet ditt er for øyeblikket skjult.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Passordet ditt er nå synlig på skjermen.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Passordet ditt er nå skjult.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Velg land
input-phone-number-enter-number = Skriv inn telefonnummer
input-phone-number-country-united-states = USA
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Lenke for tilbakestilling av passordet er skadet
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Bekreftelseslenken er skadet
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Ødelagt lenke
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Rapporter ødelagt lenke
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Lenken du klikket på mangler noen tegn, og kan ha blitt forandret av e-postklienten. Sjekk at du kopierte riktig, og prøv igjen.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Motta en ny lenke

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Husker du passordet ditt?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Har du en passnøkkel, eller husker du passordet ditt?
# link navigates to the sign in page
remember-password-signin-link = Logg inn

## Locale Toggle Component

locale-toggle-select-label = Velg språk
locale-toggle-browser-default = Nettleser-standard
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Ugyldig forespørsel
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Ugyldig forespørsel

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Fullfør sammenkoblingen i appen
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Lukk denne siden
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Trykk på <b>appmenyen</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Logg inn</b>, og skann deretter koden
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Les mer

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

# Heading for the list of password requirements below. Shown in Settings; read by screen readers before the list on other screens.
password-strength-balloon-heading = Passordkrav
password-strength-long-instruction = Velg et sterkt passord du ikke har brukt på andre nettsteder. Sørg for at det oppfyller sikkerhetskravene:
password-strength-short-instruction = Velg et sterkt passord:
password-strength-inline-min-length = Minst 8 tegn
password-strength-inline-not-email = Ikke e-postadressen din
password-strength-inline-not-common = Ikke et typisk brukt passord
password-strength-inline-confirmed-must-match = Bekreftelsen samsvarer med det nye passordet
password-strength-inline-passwords-match = Passordene samsvarer
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-met = { $requirement }, oppfylt
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-not-met = { $requirement }, ikke oppfylt

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Din telefon. Dine regler.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Fortsett der du slapp, uansett hvor du er
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Fanene dine og mer, klart på telefonen
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Nettleseren du stoler på, på telefonen din
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Samme { -brand-firefox }. Ulik skjerm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Ditt personvern bør ikke stoppe her
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Hold mer av surfingen din for deg selv
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Telefonen din kunne trengt litt mindre støy
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Ta en roligere måte å surfe på med deg
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Skann for å laste ned mobilappen
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-kode for å laste ned { -brand-firefox }-mobilappen. Hold kameraet på telefonen over nedre høyre hjørne av skjermen for å skanne den.

## Notification Promo Banner component

account-recovery-notification-cta = Opprett
account-recovery-notification-header-value = Ikke mist dataene dine hvis du glemmer passordet ditt
account-recovery-notification-header-description = Opprett en kontogjenopprettingsnøkkel for å gjenopprette synkroniserte nettleserdata hvis du glemmer passordet ditt.
recovery-phone-promo-cta = Legg til gjenopprettingstelefon
recovery-phone-promo-heading = Legg til ekstra beskyttelse for kontoen din med en gjenopprettingstelefon
recovery-phone-promo-description = Nå kan du logge på med et engangspassord via SMS hvis du ikke kan bruke totrinnsautentiseringsappen din.
recovery-phone-promo-info-link = Les mer om gjenoppretting og SIM-swapping-risiko
promo-banner-dismiss-button =
    .aria-label = Avvis banner

## Ready component

ready-complete-set-up-instruction = Fullfør oppsettet ved å skrive inn det nye passordet ditt på de andre { -brand-firefox }-enhetene dine.
manage-your-account-button = Behandle kontoen din
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Du er nå klar til å bruke { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Du er nå klar til å bruke kontoinnstillingene
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Kontoen din er klar!
ready-continue = Fortsett
sign-in-complete-header = Innlogging bekreftet
sign-up-complete-header = Konto bekreftet
primary-email-verified-header = Primær e-postadresse bekreftet
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Innlogging bekreftet
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Konto bekreftet
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primær e-postadresse bekreftet

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Steder å oppbevare nøkkelen din:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappe på sikker enhet
flow-recovery-key-download-storage-ideas-cloud = Pålitelig skylagring
flow-recovery-key-download-storage-ideas-print-v2 = Utskreven fysisk kopi
flow-recovery-key-download-storage-ideas-pwd-manager = Passordbehandler

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Legg til et hint for å finne nøkkelen din
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Dette hintet skal hjelpe deg med å huske hvor du lagret kontogjenopprettingsnøkkelen din. Vi kan vise den til deg under tilbakestillingen av passordet for å gjenopprette dataene dine.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Skriv inn et hint (valgfritt)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Fullfør
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Hintet må inneholde færre enn 255 tegn.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Hintet kan ikke inneholde usikre unicode-tegn. Bare bokstaver, tall, tegnsettingstegn og symboler er tillatt.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Advarsel
password-reset-chevron-expanded = Skjul advarsel
password-reset-chevron-collapsed = Vis advarsel
password-reset-warning-review-sign-in-options = Se gjennom påloggingsalternativer for å beholde nettleserdata
password-reset-warning-have-key = Har du en kontogjenopprettingsnøkkel?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Bruk den for å tilbakestille passordet ditt og beholde dine nettleserdata
password-reset-warning-signed-in-device = Fortsatt logget inn på en annen enhet?
password-reset-warning-signed-in-device-description = Nettleserdataene dine kan være tilgjengelige. Tilbakestill passordet ditt, og logg deretter på den enheten for å gjenopprette og synkronisere dataene dine.
password-reset-warning-restore-data-link = Les om hvordan du gjenoppretter nettleserdata fra en pålogget enhet
password-reset-warning-new-device = Bruker du en ny enhet, men får ikke tilgang til de gamle?
password-reset-warning-new-device-description = Etter at du har tilbakestilt passordet ditt, vil ikke krypterte nettleserdata på { -brand-firefox }-servere være tilgjengelige på denne enheten.

## Alert Bar

alert-bar-close-message = Lukk melding

## User's avatar

avatar-your-avatar =
    .alt = Avataren din
avatar-default-avatar =
    .alt = Standardavatar

##

bento-menu-title-3 = { -brand-mozilla }-produkter
bento-menu-tagline = Flere produkter fra { -brand-mozilla } som beskytter personvernet ditt
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox }-nettleser for datamaskiner
bento-menu-firefox-mobile = { -brand-firefox }-nettleser for mobil
bento-menu-made-by-mozilla = Utviklet av { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Få { -brand-firefox } på mobil eller nettbrett
connect-another-find-fx-mobile-2 = Finn { -brand-firefox } i { -google-play } og { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Last ned { -brand-firefox } på { -google-play }
connect-another-app-store-image-3 =
    .alt = Last ned { -brand-firefox } på { -app-store }

## Connected services section

cs-heading = Tilknyttede tjenester
cs-description = Alt du bruker og er innlogget på.
cs-cannot-refresh = Beklager, det oppstod ett problem under oppdatering av listen over tilkoblede tjenester.
cs-cannot-disconnect = Klienten ble ikke funnet, kan ikke koble fra
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Logget ut av { $service }
cs-refresh-button =
    .title = Oppdater tilkoblede tjenester
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Koble til en enhet
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Manglende eller duplikatelement?
cs-disconnect-sync-heading = Koble fra Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Nettleserdataene dine vil forbli på <span>{ $device }</span>,
    men de vil ikke lenger synkroniseres med kontoen din.
cs-disconnect-sync-reason-3 = Hva er hovedårsaken for å koble fra <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Enheten er:
cs-disconnect-sync-opt-suspicious = Mistenkelig
cs-disconnect-sync-opt-lost = Mistet eller stjålet
cs-disconnect-sync-opt-old = Gammel eller erstattet
cs-disconnect-sync-opt-duplicate = Duplikat
cs-disconnect-sync-opt-not-say = Vil helst ikke fortelle

##

cs-disconnect-advice-confirm = Ok, jeg forstår
cs-disconnect-lost-advice-heading = Tapt eller stjålet enhet frakoblet
cs-disconnect-lost-advice-content-3 = Siden enheten din ble tapt eller stjålet, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingene dine for å holde informasjonen din trygg. Du bør også se etter informasjon fra enhetsprodusenten om fjernsletting av dine data.
cs-disconnect-suspicious-advice-heading = Mistenkelig enhet frakoblet
cs-disconnect-suspicious-advice-content-2 = Hvis den frakoblede enheten virkelig er mistenkelig, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingene dine for å holde informasjonen din trygg. Du bør også endre eventuelle andre passord du har lagret i { -brand-firefox } ved å skrive about:logins i adresselinjen.
cs-sign-out-button = Logg ut

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox } sin innebygde VPN

## DarkModeNotice component, shown in account settings the first time the device's dark theme applies

dark-mode-notice-description = Sidene for { -product-mozilla-account } følger nå temainnstillingen på enheten din. Du kan endre temaet nederst på siden.

## Data collection section

dc-heading = Datainnsamling og -bruk
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-nettleser
dc-subheader-content-2 = Tillate { -product-mozilla-accounts } å sende tekniske- og interaksjonsdata til { -brand-mozilla }?
dc-subheader-ff-content = For å se gjennom eller oppdatere tekniske data og interaksjonsdata-innstillinger i { -brand-firefox }-nettleseren, åpne innstillingene for { -brand-firefox } og naviger til Personvern og sikkerhet.
dc-opt-out-success-2 = Fravalget vellykket. { -product-mozilla-accounts } sender ikke tekniske data eller interaksjonsdata til { -brand-mozilla }.
dc-opt-in-success-2 = Takk! Deling av disse data hjelper oss med å forbedre { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Dessverre oppstod det et problem under endring av innstillingene for datainnsamling
dc-learn-more = Les mer

## Synced data row

dc-subheader-synced-data = Synkroniserte data
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Slett synkroniserte data som er lagret på { -brand-mozilla } sine servere. Dette vil ikke automatisk slette data på enhetene dine eller slå av synkronisering. For å behandle hva som synkroniseres på denne enheten, <accountSettingsLink>gå til «Konto og synkroniser»</accountSettingsLink> i { -brand-firefox } Innstillinger.
dc-synced-data-delete-button = Slett synkroniserte data
drop-down-menu-title-2 = { -product-mozilla-account }-meny
# Title at the top of the account menu when it fills the screen on small devices
drop-down-menu-account-title = Konto
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Logget inn som
drop-down-menu-sign-out = Logg ut
drop-down-menu-sign-out-error-2 = Beklager, det oppstod et problem med å logge deg av

## Flow Container

flow-container-back = Tilbake

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Trinn 1 av 2
delete-sync-data-confirm-pwd-heading = Skriv inn passordet ditt på nytt av sikkerhetshensyn
delete-sync-data-confirm-pwd-input-label = Skriv inn passordet
delete-sync-data-confirm-pwd-submit-button = Fortsett

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Trinn 2 av 2
delete-sync-data-heading = Slette synkroniserte data?
delete-sync-data-content = Dette sletter de synkroniserte dataene dine fra serverne til { -brand-mozilla }, ikke fra enhetene dine. Hvis synkronisering er aktivert, synkroniseres dataene dine tilbake til serverne til { -brand-mozilla }. Synkronisering fortsetter uansett hvor du er logget på.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (denne enheten)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Ukjent enhet
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Logg ut for å stoppe synkronisering av data
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Logg ut
delete-sync-data-cancel = Avbryt
delete-sync-data-delete = Slett
delete-sync-data-delete-and-sign-out = Slett og logg ut

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Skriv inn passordet ditt på nytt for å øke sikkerheten
flow-recovery-key-confirm-pwd-input-label = Skriv inn passordet ditt
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Opprett kontogjenopprettingsnøkkel
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Opprett en ny kontogjenopprettingsnøkkel

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kontogjenopprettingsnøkkelen ble opprettet — Last ned og lagre den nå
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Denne nøkkelen lar deg gjenopprette dataene dine hvis du glemmer passordet ditt. Last den ned nå og oppbevar den et sted du husker — du vil ikke kunne gå tilbake til denne siden senere.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Fortsett uten å laste ned

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kontogjenopprettingsnøkkel opprettet

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Opprett en kontogjenopprettingsnøkkel i tilfelle du glemmer passordet ditt
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Endre din kontogjenopprettingsnøkkel
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Vi krypterer nettleserdata –– passord, bokmerker og mer. Det er flott for personvernet, men du kan miste dataene dine hvis du glemmer passordet ditt.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Derfor er det så viktig å opprette en kontogjenopprettingsnøkkel –– du kan bruke den til å gjenopprette dataene dine.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Kom i gang
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Avbryt

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Koble til autentiseringsappen din
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Trinn 1:</strong> Skann denne QR-koden med en hvilken som helst autentiseringsapp, som Duo eller Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kode for å sette opp totrinns-autentisering. Skann den, eller velg «Kan ikke skanne QR-koden?» for å få en hemmelig nøkkel for oppsett i stedet.
flow-setup-2fa-cant-scan-qr-button = Kan du ikke skanne QR-koden?
flow-setup-2fa-manual-key-heading = Skriv inn kode manuelt
flow-setup-2fa-manual-key-instruction = <strong>Trinn 1:</strong> Skriv inn denne koden i din foretrukne autentiseringsapp.
flow-setup-2fa-scan-qr-instead-button = Skanne QR-kode i stedet?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Les mer om autentiseringsapper
flow-setup-2fa-button = Fortsett
flow-setup-2fa-step-2-instruction = <strong>Trinn 2:</strong> Skriv inn koden fra autentiseringsappen din.
flow-setup-2fa-input-label = Skriv inn 6-sifret kode
flow-setup-2fa-code-error = Ugyldig eller utløpt kode. Sjekk autentiseringsappen din og prøv på nytt.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Velg en gjenopprettingsmetode
flow-setup-2fa-backup-choice-description = Dette lar deg logge inn hvis du ikke har tilgang til mobilenheten eller autentiseringsappen din.
flow-setup-2fa-backup-choice-phone-title = Gjenopprettingstelefon
flow-setup-2fa-backup-choice-phone-badge = Enklest
flow-setup-2fa-backup-choice-phone-info = Få en gjenopprettingskode via tekstmelding. For øyeblikket tilgjengelig i USA og Canada.
flow-setup-2fa-backup-choice-code-title = Reserve-autentiseringskoder
flow-setup-2fa-backup-choice-code-badge = Tryggest
flow-setup-2fa-backup-choice-code-info = Opprett og lagre engangsautentiseringskoder.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Les mer om gjenoppretting og SIM-swapping-risiko

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Skriv inn reserve-autentiseringskode
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Bekreft at du har lagret kodene dine ved å skrive inn en. Uten disse kodene kan du kanskje ikke logge på hvis du ikke har autentiseringsappen din.
flow-setup-2fa-backup-code-confirm-code-input = Skriv inn kode på 10 tegn
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Fullfør

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Lagre reserve-autentiseringskoder
flow-setup-2fa-backup-code-dl-save-these-codes = Oppbevar disse på et sted du husker. Hvis du ikke har tilgang til autentiseringsappen din, må du oppgi en for å logge på.
flow-setup-2fa-backup-code-dl-button-continue = Fortsett

##

flow-setup-2fa-inline-complete-success-banner = Totrinns-autentisering aktivert
flow-setup-2fa-inline-complete-success-banner-description = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med den nye totrinnsautentiseringen din.
flow-setup-2fa-inline-complete-backup-code = Reserve-autentiseringskoder
flow-setup-2fa-inline-complete-backup-phone = Gjenopprettingstelefon
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kode igjen
       *[other] { $count } koder igjen
    }
flow-setup-2fa-inline-complete-backup-code-description = Dette er den sikreste gjenopprettingsmetoden hvis du ikke kan logge på med mobilenheten eller autentiseringsappen din.
flow-setup-2fa-inline-complete-backup-phone-description = Dette er den enkleste gjenopprettingsmetoden hvis du ikke kan logge på med autentiseringsappen din.
flow-setup-2fa-inline-complete-learn-more-link = Slik beskytter dette kontoen din
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Fortsett til { $serviceName }
flow-setup-2fa-prompt-heading = Konfigurer totrinns-autentisering
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } krever at du konfigurerer totrinns-autentisering for å holde kontoen din trygg.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Vellykket pålogging med passnøkkel
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } krever også totrinnsautentisering for { -product-mozilla-account }. Etter oppsettet trenger du ikke lenger den når du logger på med en passnøkkel.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Du kan bruke hvilken som helst av <authenticationAppsLink>disse autentiseringsappene</authenticationAppsLink> for å fortsette.
flow-setup-2fa-prompt-continue-button = Fortsett

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Skriv inn bekreftelseskode
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = En 6-sifret kode ble sendt til <span>{ $phoneNumber }</span> via tekstmelding. Denne koden utløper etter 5 minutter.
flow-setup-phone-confirm-code-input-label = Skriv inn 6-sifret kode
flow-setup-phone-confirm-code-button = Bekreft
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Har koden utløpt?
flow-setup-phone-confirm-code-resend-code-button = Send koden på nytt
flow-setup-phone-confirm-code-resend-code-success = Kode sendt
flow-setup-phone-confirm-code-success-message-v2 = Gjenopprettingstelefon lagt til
flow-change-phone-confirm-code-success-message = Gjenopprettingstelefon endret
flow-setup-phone-submit-number-heading = Bekreft telefonnummeret ditt
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Du vil motta en tekstmelding fra { -brand-mozilla } med en kode for å bekrefte nummeret ditt. Ikke del denne koden med noen.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Gjenopprettingstelefon er bare tilgjengelig i USA og Canada. VoIP-numre og telefonalias anbefales ikke.
flow-setup-phone-submit-number-legal = Ved å oppgi nummeret ditt, samtykker du i at vi lagrer det slik at vi kun kan sende deg tekstmeldinger for kontoverifisering. Meldings- og datatakster kan gjelde.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Send kode

## HeaderLockup component, the header in account settings

header-menu-open = Lukk meny
header-menu-closed = Meny for nettstednavigering
header-back-to-top-link =
    .title = Tilbake til toppen
header-back-to-settings-link =
    .title = Tilbake til { -product-mozilla-account }-innstillinger
header-title-2 = { -product-mozilla-account }
header-help = Hjelp

## Linked Accounts section

la-heading = Tilknyttede kontoer
la-description = Du har autorisert tilgang til følgende kontoer.
la-unlink-button = Fjern tilknytning
la-unlink-account-button = Fjern tilknytning
la-set-password-button = Velg passord
la-unlink-heading = Fjern tilknyting til tredjepartskonto
la-unlink-content-3 = Er du sikker på at du vil fjerne tilknytningen til kontoen din? Det at du fjerner tilknytningen til kontoen din, logger deg ikke automatisk ut av de tilkoblede tjenestene dine. For å gjøre det må du logge deg ut manuelt fra seksjonen Tilkoblede tjenester.
la-unlink-content-4 = Før du fjerner tilknytningen til kontoen din, må du angi et passord. Uten et passord kan du ikke logge inn etter at du har fjernet tilknytningen til kontoen.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Lukk
modal-cancel-button = Avbryt
modal-default-confirm-button = Bekreft

## ModalMfaProtected

modal-mfa-protected-title = Skriv inn bekreftelseskode
modal-mfa-protected-subtitle = Hjelp oss å forsikre oss om at det er du som endrer kontoinformasjonen din
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationTime } minutt.
       *[other] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationTime } minutter.
    }
modal-mfa-protected-input-label = Skriv inn 6-sifret kode
modal-mfa-protected-cancel-button = Avbryt
modal-mfa-protected-confirm-button = Bekreft
modal-mfa-protected-code-expired = Har koden utløpt?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Send ny kode på e-post.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Klokken på enheten din er feil. Korriger dato og klokkeslett på enheten, og prøv deretter på nytt.

## Modal Verify Session

mvs-verify-your-email-2 = Bekreft e-postadressen din
mvs-enter-verification-code-2 = Skriv inn bekreftelseskode
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Skriv inn bekreftelseskoden som ble sendt til <email>{ $email }</email> innen 5 minutter.
msv-cancel-button = Avbryt
msv-submit-button-2 = Bekreft

## Settings Nav

nav-settings = Innstillinger
nav-profile = Profil
nav-security = Sikkerhet
nav-connected-services = Tilknyttede tjenester
nav-data-collection = Datainnsamling og -bruk
nav-paid-subs = Betalte abonnement
nav-email-prefs = E-postinnstillinger

## Page2faChange

page-2fa-change-title = Endre totrinns-autentisering
page-2fa-change-success = Totrinns-autentisering er oppdatert
page-2fa-change-success-additional-message = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med den nye totrinnsautentiseringen din.
page-2fa-change-totpinfo-error = Det oppstod en feil ved bytte av totrinns-autentiseringsappen. Prøv igjen senere.
page-2fa-change-qr-instruction = <strong>Trinn 1:</strong> Skann denne QR-koden med en autentiseringsapp, for eksempel Duo eller Google Authenticator. Dette oppretter en ny tilkobling, og eventuelle gamle tilkoblinger vil ikke lenger fungere.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Reserve-autentiseringskoder
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Det oppstod et problem med å erstatte dine reserve-autentiseringskoder
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Det oppstod et problem med å opprette dine reserve-autentiseringskoder
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Reserve-autentiseringskoder oppdatert
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Reserve-autentiseringskoder opprettet
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Oppbevar disse på et sted du husker. De gamle kodene dine vil bli erstattet etter at du har fullført neste trinn.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Bekreft at du har lagret kodene dine ved å skrive inn en. De gamle reserve-autentiseringskodene dine vil bli deaktivert når dette trinnet er fullført.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Feil reserve-autentiseringskode

## Page2faSetup

page-2fa-setup-title = Totrinns-autentisering
page-2fa-setup-totpinfo-error = Det oppstod en feil under oppsett av totrinns-autentisering. Prøv på nytt senere.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Den koden er ikke riktig. Prøv på nytt.
page-2fa-setup-success = Totrinns-autentisering er aktivert
page-2fa-setup-success-additional-message = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med totrinnsautentisering.

## Avatar change page

avatar-page-title =
    .title = Profilbilde
avatar-page-add-photo = Legg til bilde
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Ta bilde
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Fjern bilde
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Ta bildet på nytt
avatar-page-cancel-button = Avbryt
avatar-page-save-button = Lagre
avatar-page-saving-button = Lagrer …
avatar-page-zoom-out-button =
    .title = Zoom ut
avatar-page-zoom-in-button =
    .title = Zoom inn
avatar-page-rotate-button =
    .title = Rotere
avatar-page-camera-error = Kunne ikke starte kameraet
avatar-page-new-avatar =
    .alt = nytt profilbilde
avatar-page-file-upload-error-3 = Det oppstod et problem med å laste opp profilbildet ditt.
avatar-page-delete-error-3 = Det oppstod et problem med å slette profilbildet ditt
avatar-page-image-too-large-error-2 = Bildefilen er for stor til å lastes opp

## Password change page

pw-change-header =
    .title = Endre passord
pw-8-chars = Minst 8 tegn
pw-not-email = Ikke e-postadressen din
pw-change-must-match = Nytt passord samsvarer med bekreftelsen
pw-commonly-used = Ikke et typisk brukt passord
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Vær trygg — Ikke bruk passord på nytt. Se flere tips for å <linkExternal>lage sterke passord</linkExternal>.
pw-change-cancel-button = Avbryt
pw-change-save-button = Lagre
pw-change-forgot-password-link = Glemt passord?
pw-change-current-password =
    .label = Skriv inn nåværende passord
pw-change-new-password =
    .label = Skriv inn nytt passord
pw-change-confirm-password =
    .label = Bekreft nytt passord
pw-change-success-alert-2 = Passordet er oppdatert

## Password create page

pw-create-header =
    .title = Opprett passord
pw-create-success-alert-2 = Passord satt
pw-create-error-2 = Beklager, det oppstod et problem med å angi passordet ditt

## Delete account page

delete-account-header =
    .title = Slett konto
delete-account-step-1-2 = Trinn 1 av 2
delete-account-step-2-2 = Trinn 2 av 2
delete-account-confirm-title-4 = Du kan ha koblet { -product-mozilla-account } til ett eller flere av følgende { -brand-mozilla }-produkter eller -tjenester som holder deg sikker og produktiv på nettet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synkroniserer { -brand-firefox }-data
delete-account-product-firefox-addons = { -brand-firefox }-tillegg
delete-account-acknowledge = Bekreft at når du sletter kontoen din:
delete-account-chk-box-1-v4 =
    .label = Alle betalte abonnement du har vil bli sagt opp
delete-account-chk-box-2 =
    .label = Du kan miste lagret informasjon og funksjoner i { -brand-mozilla }-produkter
delete-account-chk-box-3 =
    .label = Gjenaktivering med denne e-postadressen vil kanskje ikke gjenopprette den lagrede informasjonen
delete-account-chk-box-4 =
    .label = Eventuelle utvidelser og temaer som du har publisert til addons.mozilla.org blir slettet
delete-account-continue-button = Fortsett
delete-account-delete-button-passwordless = Slett konto
delete-account-password-input =
    .label = Skriv inn passord
delete-account-cancel-button = Avbryt
delete-account-delete-button-2 = Slett

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Slett synkroniserte data
delete-sync-data-back-button-title = Tilbake til innstillinger
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Dataene vil bli synkronisert tilbake der du fortsatt er logget på.
delete-sync-data-error = Vi kunne ikke slette de synkroniserte dataene dine fra serverne til { -brand-mozilla }. Prøv på nytt senere.
delete-sync-data-sign-out-error = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Vi kunne ikke logge av enkelte enheter. Prøv på nytt senere.

## Display name page

display-name-page-title =
    .title = Visningsnavn
display-name-input =
    .label = Skriv inn visningsnavn
submit-display-name = Lagre
cancel-display-name = Avbryt
display-name-update-error-2 = Det oppstod et problem med å oppdatere visningsnavnet ditt.
display-name-success-alert-2 = Visningsnavn oppdatert

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Oppretter passnøkkel…
page-passkey-add-follow-prompts = Følg instruksjonene på enheten din.
page-passkey-add-cancel = Avbryt

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Passnøkkel opprettet
page-passkey-add-error-system-v3 = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt senere.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Nylig kontoaktivitet
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Vis mer
recent-activity-account-create-v2 = Konto opprettet
recent-activity-account-disable-v2 = Konto deaktivert
recent-activity-account-enable-v2 = Konto aktivert
recent-activity-account-login-v2 = Kontoinnlogging startet
recent-activity-account-reset-v2 = Tilbakestilling av passord startet
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-postavvisinger fjernet
recent-activity-account-login-failure = Forsøk på kontoinnlogging mislyktes
recent-activity-account-two-factor-added = Totrinns-autentisering aktivert
recent-activity-account-two-factor-requested = Totrinns-autentisering forespurt
recent-activity-account-two-factor-failure = Totrinns-autentisering mislyktes
recent-activity-account-two-factor-success = Totrinns-autentisering vellykket
recent-activity-account-two-factor-removed = Totrinns-autentisering fjernet
recent-activity-account-password-reset-requested = Kontoen forespurte tilbakestilling av passord
recent-activity-account-password-reset-success = Tilbakestilling av kontopassordet var vellykket
recent-activity-account-recovery-key-added = Kontogjenopprettingsnøkkel aktivert
recent-activity-account-recovery-key-verification-failure = Bekreftelse av kontogjenopprettingsnøkkel mislyktes
recent-activity-account-recovery-key-verification-success = Bekreftelse av kontogjenopprettingsnøkkel var vellykket
recent-activity-account-recovery-key-removed = Gjenopprettingsnøkkel for konto fjernet
recent-activity-account-password-added = Nytt passord lagt til
recent-activity-account-password-changed = Passordet er endret
recent-activity-account-secondary-email-added = Sekundær e-postadresse lagt til
recent-activity-account-secondary-email-removed = Sekundær e-postadesse fjernet
recent-activity-account-emails-swapped = Primær og sekundær e-postadresse byttet om
recent-activity-session-destroy = Logget ut av økten
recent-activity-account-recovery-phone-send-code = Gjenopprettingstelefon-kode sendt
recent-activity-account-recovery-phone-setup-complete = Konfigurasjonen av gjenopprettingstelefon er fullført
recent-activity-account-recovery-phone-signin-complete = Innlogging med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-signin-failed = Innlogging med gjenopprettingstelefon mislyktes
recent-activity-account-recovery-phone-removed = Gjenopprettingstelefonen er fjernet
recent-activity-account-recovery-codes-replaced = Gjenopprettingskoder erstattet
recent-activity-account-recovery-codes-created = Gjenopprettingskoder opprettet
recent-activity-account-recovery-codes-signin-complete = Innlogging med gjenopprettingskoder fullført
recent-activity-password-reset-otp-sent = Bekreftelseskode for tilbakestilling av passord sendt
recent-activity-password-reset-otp-verified = Bekreftelseskode for tilbakestilling av passord bekreftet
recent-activity-must-reset-password = Tilbakestilling av passord kreves
recent-activity-account-recovery-phone-replace-complete = Gjenopprettingstelefon erstattet
recent-activity-account-recovery-phone-replace-failure = Erstatning av gjenopprettingstelefon mislyktes
recent-activity-account-two-factor-replace-success = Totrinns-autentisering erstattet
recent-activity-account-two-factor-replace-failure = Erstatning av totrinns-autentisering mislyktes
recent-activity-account-recovery-phone-setup-failed = Oppsett av gjenopprettingstelefon mislyktes
recent-activity-account-recovery-phone-reset-password-complete = Tilbakestilling av passord med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-reset-password-failed = Tilbakestilling av passord med gjenopprettingstelefon mislyktes
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Godkjennelse for kontoendring er forespurt
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Kontoendring godkjent
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Godkjenning av kontoendring mislyktes
recent-activity-account-passkey-registration-success = Passnøkkel lagt til
recent-activity-account-passkey-registration-failure = Registrering av passnøkkel mislyktes
recent-activity-account-passkey-removed = Passnøkkel fjernet
recent-activity-account-passkey-authentication-success = Pålogging med passnøkkel fullført
recent-activity-account-passkey-authentication-failure = Pålogging med passnøkkel mislyktes
recent-activity-account-passwordless-login-otp-sent = Kode for passordløs innlogging sendt
recent-activity-account-passwordless-login-otp-failed = Sending av kode for passordløs innlogging mislyktes
recent-activity-account-passwordless-login-otp-verified = Kode for passordløs innlogging bekreftet
recent-activity-account-passwordless-registration-complete = Registrering av passordløs konto fullført
recent-activity-account-recovery-codes-set = Gjenopprettingskoder satt opp
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Passnøkkel aktivert for synkronisering
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Synkroniseringsoppsett med passnøkkel mislyktes
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Tilgang til synkronisering av passnøkler er fjernet
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Kunne ikke fjerne tilgang til synkronisering av passnøkler
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Tilgang til synkronisering av passnøkler fjernet etter tilbakestilling av passord
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Annen kontoaktivitet

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kontogjenopprettingsnøkkel
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Tilbake til innstillingene

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Fjern gjenopprettingstelefonnummeret
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Dette vil fjerne <strong>{ $formattedFullPhoneNumber }</strong> som gjenopprettingstelefonnummeret ditt.
settings-recovery-phone-remove-recommend = Vi anbefaler at du beholder denne metoden fordi den er enklere enn å lagre reserve-autentiseringskoder.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Hvis du sletter den, må du sørge for at du fortsatt har dine lagrede reserve-autentiseringskoder. <linkExternal>Sammenlign gjenopprettingsmetoder</linkExternal>
settings-recovery-phone-remove-button = Fjern telefonnummeret
settings-recovery-phone-remove-cancel = Avbryt
settings-recovery-phone-remove-success = Gjenopprettingstelefonen er fjernet

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Legg til gjenopprettingstelefon
page-change-recovery-phone = Endre gjenopprettingstelefon
page-setup-recovery-phone-back-button-title = Tilbake til innstillinger
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Endre telefonnummer

## Add secondary email page

add-secondary-email-step-1 = Trinn 1 av 2
add-secondary-email-error-2 = Det oppstod et problem med å opprette denne e-posten.
add-secondary-email-page-title =
    .title = Sekundær e-postadresse
add-secondary-email-enter-address =
    .label = Skriv inn e-postadresse
add-secondary-email-cancel-button = Avbryt
add-secondary-email-save-button = Lagre
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-postalias kan ikke brukes som en sekundær e-postadresse

## Verify secondary email page

add-secondary-email-step-2 = Trinn 2 av 2
verify-secondary-email-page-title =
    .title = Sekundær e-postadresse
verify-secondary-email-verification-code-2 =
    .label = Skriv inn bekreftelseskoden din
verify-secondary-email-cancel-button = Avbryt
verify-secondary-email-verify-button-2 = Bekreft
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Skriv inn bekreftelseskoden som ble sendt til <strong>{ $email }</strong> innen 5 minutter.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } lagt til
verify-secondary-email-resend-code-button = Send bekreftelseskoden på nytt

##

# Link to delete account on main Settings page
delete-account-link = Slett kontoen
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Innlogget. { -product-mozilla-account }-en og dataene dine vil forbli aktive.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Finn ut hvor din private informasjon er eksponert og ta kontroll
# Links out to the Monitor site
product-promo-monitor-cta = Få gratis skanning
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Oppdag et nytt lag med anonym surfing og beskyttelse.
# Links out to the VPN site
product-promo-vpn-cta = Få { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Bilde
profile-display-name =
    .header = Visningsnavn
profile-primary-email =
    .header = Primær e-post

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Trinn { $currentStep } av { $numberOfSteps }.

## Security section of Setting

security-heading = Sikkerhet
security-password =
    .header = Passord
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Opprettet den { $date }
security-not-set = Ikke angitt
security-action-create = Opprett
security-set-password = Angi et passord for å synkronisere og bruke visse sikkerhetsfunksjoner for kontoen.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Vis nylig kontoaktivitet
signout-sync-header = Økten har utløpt
signout-sync-session-expired = Beklager, noe gikk galt. Logg ut fra nettlesermenyen og prøv på nytt.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Økten har utløpt

## SubRow component

tfa-row-backup-codes-title = Reserve-autentiseringskoder
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Ingen koder er tilgjengelige
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kode igjen
       *[other] { $numCodesAvailable } koder igjen
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Opprett nye koder
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Legg til
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dette er den sikreste gjenopprettingsmetoden hvis du ikke kan bruke mobilenheten eller autentiseringsappen din.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Gjenopprettingstelefon
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Ingen telefonnummer lagt til
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Endre
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Legg til
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Fjern
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Fjern gjenopprettingstelefonnummeret
tfa-row-backup-phone-delete-restriction-v2 = Hvis du vil fjerne gjenopprettingstelefonen din, må du legge til reserve-autentiseringskoder eller deaktivere totrinns-autentisering først for å unngå å bli låst ute av kontoen din.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dette er den enkleste gjenopprettingsmetoden hvis du ikke kan bruke autentiseringsappen din.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Les mer om SIM-swapping-risiko
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Opprettet: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Sist brukt: { $lastUsedDate }
passkey-sub-row-delete-title = Slett passnøkkel
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Fjern { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Fjern
passkey-delete-modal-heading = Slette passnøkkelen din?
passkey-delete-modal-content-v3 = Denne passnøkkelen vil bli fjernet fra kontoen din. Du må logge på med et passord, en annen passnøkkel eller en tilknyttet konto.
passkey-delete-modal-cancel-button = Avbryt
passkey-delete-modal-confirm-button = Slett passnøkkel
passkey-delete-success = Passnøkkel slettet
passkey-delete-error = Det oppstod et problem med å slette passnøkkelen din. Prøv igjen om noen minutter.
passkey-sub-row-rename-title = Endre navn på passnøkkel
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Gi nytt navn til { $nickname }
passkey-rename-modal-heading = Endre navn på passnøkkel
passkey-rename-modal-description = Skriv inn et nytt navn for denne passnøkkelen.
passkey-rename-input-label = Passnøkkelnavn
passkey-rename-save-button = Lagre
passkey-rename-cancel-button = Avbryt
passkey-rename-error-empty = Skriv inn et navn for denne passnøkkelen.
passkey-rename-error-too-long = Navnet må inneholde færre enn 256 tegn.
passkey-rename-error-invalid = Bare bokstaver, tall, tegnsetting og symboler er tillatt.
passkey-rename-error-duplicate = En passnøkkel med dette navnet finnes allerede
passkey-rename-success = Passnøkkel omdøpt
passkey-rename-error = Det oppstod et problem med å endre navn på passnøkkelen din. Prøv igjen om noen minutter.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Slå av
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Slå på
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Sender inn…
switch-is-on = på
switch-is-off = av

## Sub-section row Defaults

row-defaults-action-add = Legg til
row-defaults-action-change = Endre
row-defaults-action-disable = Slå av
row-defaults-status = Ingen

## UnitRowPasskey

passkey-row-header = Passnøkkler
passkey-row-enabled = Påslått
passkey-row-not-set = Ikke angitt
passkey-row-action-create = Opprett
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Opprett passnøkkel
passkey-row-description = Gjør innlogging enklere og sikrere ved å bruke telefonen din eller en annen støttet enhet for å få tilgang til kontoen din.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Les mer
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] Du har brukt alle { $count } passnøkler. Slett en passnøkkel for å opprette en ny.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Du har nådd det maksimale antallet passnøkler.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kontogjenopprettingsnøkkel
rk-enabled = Slått på
rk-not-set = Ikke angitt
rk-action-create = Opprett
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Endre
rk-action-remove = Fjern
rk-key-removed-2 = Kontogjenopprettingsnøkkelen er fjernet
rk-cannot-remove-key = Kunne ikke fjerne kontogjenopprettingsnøkkelen.
rk-refresh-key-1 = Oppdater kontogjenopprettingsnøkkelen
rk-content-explain = Gjenopprett informasjonen din når du glemmer passordet ditt.
rk-cannot-verify-session-4 = Beklager, det oppstod et problem med å bekrefte økten din
rk-remove-modal-heading-1 = Fjerne kontogjenopprettingsnøkkel?
rk-remove-modal-content-1 = Hvis du tilbakestiller passordet ditt, vil du ikke kunne bruke kontogjenopprettingsnøkkelen din til å få tilgang til dataene dine. Du kan ikke angre denne handlingen.
rk-remove-error-2 = Kunne ikke fjerne kontogjenopprettingsnøkkelen
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Slett kontogjenopprettingsnøkkelen

## Secondary email sub-section on main Settings page

se-heading = Sekundær e-postadresse
    .header = Sekundær e-postadresse
se-cannot-refresh-email = Dessverre oppstod det et problem med å oppdatere e-postadressen.
se-cannot-resend-code-3 = Beklager, det oppstod et problem med å sende bekreftelseskoden
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } er nå din primære e-postadresse
se-set-primary-error-2 = Beklager, det oppstod et problem med å endre den primære e-postadressen din.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } er slettet
se-delete-email-error-2 = Beklager, det oppstod et problem med å slette denne e-postadressen.
se-verify-session-3 = Du må bekrefte din nåværende økt for å utføre denne handlingen.
se-verify-session-error-3 = Beklager, det oppstod et problem med å bekrefte økten din
# Button to remove the secondary email
se-remove-email =
    .title = Fjern e-postadresse
# Button to refresh secondary email status
se-refresh-email =
    .title = Oppdater e-postadresse
se-unverified-2 = ubekreftet
# Badge shown next to a secondary email that is not confirmed yet
se-unverified-3 = Ubekreftet
se-resend-code-2 = Bekreftelse kreves. <button>Send bekreftelseskoden på nytt</button> hvis den ikke er i innboksen eller spam-mappen din.
# Button to make secondary email the primary
se-make-primary = Gjør til primær
se-default-content = Få tilgang til kontoen din hvis du ikke kan logge inn med den primære e-postadressen din.
se-content-note-1 = Merk: En sekundær e-postadresse gjenoppretter ikke informasjonen din — du trenger en <a>kontogjenopprettingsnøkkel</a> for det.
# Default value for the secondary email
se-secondary-email-none = Ingen

## Two Step Auth sub-section on Settings main page

tfa-row-header = Totrinns-autentisering
tfa-row-enabled = Slått på
tfa-row-disabled-status = Slått av
tfa-row-action-add = Legg til
tfa-row-action-disable = Slå av
tfa-row-action-change = Endre
tfa-row-button-refresh =
    .title = Oppdater totrinns-autentisering
tfa-row-cannot-refresh = Dessverre oppstod det et problem med å oppdatere totrinns-autentisering.
tfa-row-enabled-description = Kontoen din er beskyttet av totrinns-autentisering. Du må oppgi en engangskode fra autentiseringsappen din når du logger deg på { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Slik beskytter dette kontoen din
tfa-row-disabled-description-v2 = Bidra til å sikre kontoen din ved å bruke en tredjeparts autentiseringsapp som et andre trinn for å logge inn.
tfa-row-cannot-verify-session-4 = Beklager, det oppstod et problem med å bekrefte økten din
tfa-row-disable-modal-heading = Slå av totrinns-autentisering
tfa-row-disable-modal-confirm = Slå av
tfa-row-disable-modal-explain-1 = Du kan ikke angre denne handlingen. Du har også muligheten til å <linkExternal>erstatte reserve-autentiseringskodene dine</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Totrinns-autentisering deaktivert
tfa-row-cannot-disable-2 = Totrinns-autentisering kunne ikke deaktiveres
tfa-row-verify-session-info = Du må bekrefte din nåværende økt for å konfigurere totrinns-autentisering

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Ved å fortsette godtar du følgende:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Bruksvilkår</termsLink> og <privacyLink>personvernerklæring</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>bruksvilkår</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernerklæring</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Ved å fortsette godtar du <mozillaAccountsTos>bruksvilkårene</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernerklæringen</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = eller
continue-with-google-button = Fortsett med { -brand-google }
continue-with-apple-button = Fortsett med { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Ukjent konto
auth-error-103 = Feil passord
auth-error-105-2 = Ugyldig bekreftelseskode
auth-error-110 = Ugyldig token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Du har prøvd for mange ganger. Prøv igjen senere.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Du har prøvd for mange ganger. Prøv igjen { $retryAfter }.
auth-error-125 = Forespørselen ble blokkert av sikkerhetsmessige årsaker
auth-error-129-2 = Du skrev inn et ugyldig telefonnummer. Sjekk det og prøv på nytt.
auth-error-138-2 = Ubekreftet økt
auth-error-139 = Sekundær e-postadresse må være forskjellig fra e-postadressen til din konto
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Denne e-postadressen er reservert av en annen konto. Prøv igjen senere, eller bruk en annen e-postadresse.
auth-error-155 = TOTP-token ikke funnet
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Fant ikke reserve-autentiseringskode
auth-error-159 = Ugyldig kontogjenopprettingsnøkkel
auth-error-183-2 = Ugyldig eller utløpt bekreftelseskode
auth-error-202 = Funksjonen er ikke slått på
auth-error-203 = Systemet er utilgjengelig, prøv igjen senere
auth-error-206 = Kan ikke opprette passord, passordet er allerede angitt
auth-error-214 = Telefonnummeret for gjenoppretting finnes allerede
auth-error-215 = Telefonnummeret for gjenoppretting finnes ikke
auth-error-216 = Grensen for tekstmeldinger er nådd
auth-error-218 = Kan ikke fjerne gjenopprettingstelefonen, mangler reserve-autentiseringskoder.
auth-error-219 = Dette telefonnummeret er registrert med for mange kontoer. Prøv et annet nummer.
auth-error-224 = Fant ikke passnøkkel
auth-error-225 = Passnøkkelen er allerede registrert
# "one" means one of the user's existing passkeys, which they can delete in account settings.
auth-error-226-2 = Grensen for antall passnøkler er nådd. Slett en for å opprette en ny.
auth-error-227 = Passnøkkelautentisering mislyktes
auth-error-228 = Registrering av passnøkkel mislyktes
auth-error-233 = For å opprette en passnøkkel må du konfigurere skjermlås, PIN-kode, fingeravtrykk eller ansiktsgjenkjenning på enheten eller sikkerhetsnøkkelen. Prøv deretter på nytt.
auth-error-238 = Passnøkkelutfordring mislyktes
auth-error-239 = Beklager, vi kunne ikke slette kontoen din. Prøv på nytt, eller kontakt brukerstøtte hvis problemet vedvarer.
auth-error-240 = Denne kontoen er deaktivert
auth-error-999 = Uventet feil
auth-error-1001 = Innloggingsforsøk avbrutt
auth-error-1002 = Økt utløpt. Logg inn for å fortsette.
auth-error-1003 = Lokal lagring eller infokapsler er fortsatt slått av
auth-error-1008 = Ditt nye passord må være forskjellig
auth-error-1010 = Gyldig passord kreves
auth-error-1011 = Gyldig e-postadresse er nødvendig
auth-error-1018 = Bekreftelsesmeldingen kom i retur. Feilstavet e-postadresse?
auth-error-1020 = Feilstavet e-postadresse? firefox.com er ikke en gyldig e-posttjeneste
auth-error-1031 = Du må oppgi alder for å registrere deg
auth-error-1032 = Du må skrive inn en gyldig alder for å registrere deg
auth-error-1054 = Feil totrinns-autentiseringskode
auth-error-1056 = Ugyldig reserve-autentiseringskode
auth-error-1062 = Ugyldig omdirigering
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Feilstavet e-postadresse? { $domain } er ikke en gyldig e-posttjeneste
auth-error-1066 = E-postaliaser kan ikke brukes til å opprette en konto.
auth-error-1067 = Feilskreven e-postadresse?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Nummer som slutter på { $lastFourPhoneNumber }
oauth-error-1000 = Noe gikk galt. Lukk denne fanen og prøv på nytt.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# Shown as a warning when the user cancels passkey setup, from the page or the browser prompt.
passkey-registration-canceled-v3 = Oppsettet av passnøkkel ble avbrutt. Prøv på nytt.
# Shown as a warning when the browser prompt was dismissed, verification failed, or no authenticator was available.
# Also shown as an error when the authenticator stopped responding partway through setup.
passkey-registration-error-try-again = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt.
# Shown as a warning when the account already has passkeys and the browser prompt fails. Some browsers
# report a duplicate passkey and a cancelled prompt the same way, so either may be the cause.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-not-allowed-existing-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Denne passnøkkelen er kanskje allerede registrert.
# Shown as a warning when the browser prompt was left open until it expired.
passkey-registration-error-timeout-v2 = Det oppstod et tidsavbrudd under oppsettet av passnøkkelen. Prøv på nytt.
# Shown before setup starts, when the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-registration-error-not-supported-v3 = Nettleseren eller enheten din støtter kanskje ikke passnøkler.
# Link label appended after passkey-registration-error-not-supported-v3, opens a SUMO support article.
passkey-registration-error-not-supported-link = Les mer
# Shown when passkey setup fails and retrying is unlikely to help.
passkey-registration-error-could-not-complete-v2 = Kunne ikke fullføre oppsettet av passnøkkelen.
# Link label appended after a passkey setup error message, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Les mer
# Shown when this device already holds a passkey for this account.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-invalid-state-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Denne passnøkkelen er allerede registrert.
# Shown when the chosen authenticator (for example, a security key or password manager) can’t meet the passkey requirements.
# "Authenticator" means whatever stores the passkey (a device, security key, or password manager),
# not an authenticator app that generates two-step authentication codes.
passkey-registration-error-constraint-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt med en annen autentiseringsløsning.
# Heading of the banner shown when passkey sign-in fails or is cancelled.
passkey-authentication-trouble-heading = Kunne ikke logge inn med en passnøkkel
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Prøv på nytt eller bruk en annen påloggingsmetode.
# Label for the support link in passkey sign-in warning and error messages; opens a SUMO article
# about using passkeys.
passkey-authentication-trouble-link = Slik bruker du passnøkler
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Tidsavbrudd ved pålogging med passnøkkel. Prøv på nytt.
# Shown when the user tries to sign in with a passkey and the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-authentication-error-not-supported-v3 = Nettleseren eller enheten din støtter kanskje ikke passnøkler.
# Shown when the passkey the user picked no longer exists on their account
# (for example, they deleted it in account settings but it is still on their device).
# "method" means another sign-in option on the page, such as a password.
passkey-authentication-error-not-found-v2 = Passnøkkelen ble ikke gjenkjent. Prøv å logge inn med en annen metode.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Du er logget inn på { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-post bekreftet
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Innlogging bekreftet
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Logg inn på denne { -brand-firefox } for å fullføre oppsettet
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Logg inn
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Vil du fortsatt legge til enheter? Logg inn på { -brand-firefox } på en annen enhet for å fullføre oppsettet
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Logg inn på { -brand-firefox } på en annen enhet for å fullføre oppsettet.
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Vil du ha fanene, bokmerkene og passordene dine på en annen enhet?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Koble til en annen enhet
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Ikke nå
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Logg inn på { -brand-firefox } for Android for å fullføre oppsettet.
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Logg inn på { -brand-firefox } for iOS for å fullføre oppsettet.
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Koble til en annen enhet

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Lokal lagring og infokapsler er påkrevd
cookies-disabled-enable-prompt-2 = Slå på infokapsler og lokal lagring i nettleseren din for å få tilgang til din { -product-mozilla-account }. Dette vil aktivere funksjonalitet som for eksempel å huske deg mellom økter.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Prøv igjen
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Les mer
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Infokapsler og lokal lagring kreves

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Logg inn eller opprett en konto
index-header = Skriv inn e-postadressen din
index-sync-header = Fortsett til din { -product-mozilla-account }
index-sync-subheader = Synkroniser passordene, fanene og bokmerkene dine overalt hvor du bruker { -brand-firefox }.
index-relay-header = Opprett et e-postalias
index-relay-subheader = Oppgi e-postadressen du vil videresende e-poster til fra den maskerte e-postadressen din.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Fortsett til { $serviceName }
index-subheader-default = Fortsett til kontoinnstillingene
index-cta = Registrer deg eller logg inn
index-account-info = En { -product-mozilla-account } gir også tilgang til flere personvernbeskyttende produkter fra { -brand-mozilla }.
index-email-input =
    .label = Skriv inn e-postadressen din
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Kontoen er nå slettet
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Dataene vil bli synkronisert tilbake der du fortsatt er logget på.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Bekreftelsesmeldingen kom i retur. Feilstavet e-postadresse?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Hopp over passordet neste gang?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Du er logget på, og synkronisering er på
inline-passwordless-sync-setup-heading = Hoppe over passordet neste gang?
inline-passwordless-sync-setup-description = Bruk denne passnøkkelen for å logge på raskere.
inline-passwordless-sync-setup-enable-button = Slå på passnøkkel
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Slår på…
inline-passwordless-sync-setup-not-now-button = Ikke nå
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Denne passnøkkelen er aktivert for pålogging og synkronisering.
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Bekreftelsen med passnøkkelen ble ikke fullført
inline-passwordless-sync-setup-error-cancelled-description = Bekreft med passnøkkelen din for å slippe å skrive inn passordet neste gang.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Vi kunne ikke aktivere denne passnøkkelen for pålogging og synkronisering. Du må bruke passordet ditt neste gang.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Beklager! Vi kunne ikke opprette kontogjenopprettingsnøkkelen din. Prøv på nytt senere.
inline-recovery-key-setup-recovery-created = Kontogjenopprettingsnøkkel opprettet
inline-recovery-key-setup-download-header = Sikre kontoen din
inline-recovery-key-setup-download-subheader = Last ned og oppbevar den nå
inline-recovery-key-setup-download-info = Oppbevar denne nøkkelen et sted du husker — du vil ikke kunne komme tilbake til denne siden senere.
inline-recovery-key-setup-hint-header = Sikkerhetsanbefaling
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Opprett en kontogjenopprettingsnøkkel
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Last ned kontogjenopprettingsnøkkelen
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Legg til et hint for gjenopprettingsnøkkelen
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Velg en gjenopprettingsmetode
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Lagre reservekodene dine
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Bekreft en reservekode
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Legg til en gjenopprettingstelefon
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Bekreft gjenopprettingstelefonen din
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Totrinns-autentisering på

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Avbryt oppsett
inline-totp-setup-continue-button = Fortsett
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Legg til et ekstra sikkerhetslag til kontoen din ved å kreve sikkerhetskoder fra en av <authenticationAppsLink>disse godkjenningsappene</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Aktiver totrinns-autentisering <span>for å fortsette til kontoinnstillingene</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Aktiver totrinns-autentisering <span>for å fortsette til { $serviceName }</span>
inline-totp-setup-ready-button = Klar
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Skann autentiseringskoden <span>for å fortsette til { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Skriv inn koden manuelt <span>for å fortsette til { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Skann autentiseringskoden <span>for å fortsette til kontoinnstillingene</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Skriv inn koden manuelt <span>for å fortsette til kontoinnstillingene</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Skriv inn denne hemmelige nøkkelen i autentiseringsappen din. <toggleToQRButton>Skanne QR-koden i stedet?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Skann QR-koden i autentiseringsappen din, og skriv deretter inn autentiseringskoden den oppgir. <toggleToManualModeButton>Kan ikke skanne koden?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Når det er ferdig, vil det begynne å generere autentiseringskoder som du må taste inn.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Autentiseringskode
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Autentiseringskode kreves
tfa-qr-code-alt = Bruk koden { $code } for å sette opp totrinns-autentisering i støttede apper.
inline-totp-setup-page-title = Totrinns-autentisering
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Konfigurer totrinns-autentisering
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Koble til autentiseringsappen din

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Fant ikke siden
page-not-found-description = Den forespurte siden ble ikke funnet. Vi har blitt varslet, og vil fikse de lenker som ikke virker.
page-not-found-home-button = Hjem
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Fant ikke siden

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Logget du akkurat inn på { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ja, godkjenn enheten
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Hvis det ikke var deg, <a>endre passordet ditt</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Godkjenn { -brand-firefox }-pålogging

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Enhet tilkoblet
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Du synkroniserer nå med: { $deviceFamily } på { $deviceOS }
pair-auth-complete-sync-benefits-text = Nå kan du få tilgang til åpne faner, passord og bokmerker på alle enhetene dine.
pair-auth-complete-see-tabs-button = Se faner fra synkroniserte enheter
pair-auth-complete-manage-devices-link = Behandle enheter

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Du er klar til å sende noen faner
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } for { $deviceOS } er tilkoblet.
pair-auth-complete-send-tab-benefits = Du kan umiddelbart sende åpne faner, passord og bokmerker mellom enheter.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Enhet tilkoblet
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Klar til å sende faner

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Skriv inn autentiseringskoden <span>for å fortsette til kontoinnstillingene</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Skriv inn autentiseringskoden <span>for å fortsette til { $serviceName }</span>
auth-totp-instruction = Åpne autentiseringsappen din og skriv inn autentiseringskoden den oppgir.
auth-totp-input-label = Skriv inn 6-sifret kode
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Bekreft
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Autentiseringskode kreves
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Koble til med totrinns-autentisering

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Godkjenning kreves nå <span>fra den andre enheten din</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Godkjenn på den andre enheten din

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Enhetsparing mislyktes
pair-failure-message-v2 = Konfigurasjonen kunne ikke fullføres. Logg inn med e-postadressen din.
pair-failure-try-again-link = Prøv igjen
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Enhetsparing mislyktes

## Pair index page

pair-sync-header = Synkroniser { -brand-firefox } på telefonen eller nettbrettet ditt
pair-cad-header-v2 = Koble til en annen enhet
pair-already-have-firefox-paragraph = Har du allerede { -brand-firefox } på en telefon eller et nettbrett?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synkroniser enheten din
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Eller last ned
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Skann for å laste ned { -brand-firefox } for mobil, eller send deg selv en <linkExternal>nedlastingslenke</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Ikke nå
pair-take-your-data-message = Ta med deg faner, bokmerker og passord hvor enn du bruker { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Kom i gang
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-kode

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synkroniser { -brand-firefox }-opplevelsen din
# Description shown on the choice screen
pair-choice-description = Se lagrede passord, faner, nettleserhistorikk og mer — på tvers av alle enhetene dine.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Last ned eller åpne { -brand-firefox } på enheten du vil sende faner til
# Legend for the radio button fieldset
pair-choice-legend = Velg et alternativ for å fortsette:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Jeg har allerede { -brand-firefox } for mobil
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Start synkroniseringen din nå hvis du allerede har { -brand-firefox } på mobilenheten din.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Jeg har ikke { -brand-firefox } for mobil
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Last ned { -brand-firefox } på mobilenheten din, og start deretter synkroniseringen.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Fortsett
# Success banner shown after signing in
pair-signed-in-successfully = Du er logget inn!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Konto opprettet. Du synkroniserer nå.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Passord opprettet. Du synkroniserer nå.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Last ned { -brand-firefox } for mobil
# Description for the download screen
pair-download-description = For å synkronisere { -brand-firefox } på telefonen eller nettbrettet ditt, må du først laste ned { -brand-firefox } for mobil. Slik gjør du det:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Trinn { $stepNumber }</b>: Last ned { -brand-firefox } ved å skanne denne QR-koden med kameraet på mobilenheten din:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Trinn { $stepNumber }</b>: Velg «Fortsett til synkroniseringe» for å synkronisere { -brand-firefox }-opplevelsen på mobilenheten din.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Fortsett til synkronisering
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Koble til en annen enhet
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Send faner til en annen enhet
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Last ned { -brand-firefox } for mobil

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Enhet tilkoblet
pair-success-message-2 = Paring vellykket.
pair-success-tab-close-message = Denne fanen vil bli lukket automatisk av { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Enhet tilkoblet

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Bekreft paring <span>for { $email }</span>
pair-supp-allow-confirm-button = Bekreft paring
pair-supp-allow-cancel-link = Avbryt
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Bekreft paring

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Godkjenning kreves nå <span>fra den andre enheten din</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Godkjenn på den andre enheten din

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Paring via en app
pair-unsupported-message = Brukte du systemkameraet? Du må koble til fra en { -brand-firefox }-app.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ups! Det ser ut som om du ikke bruker { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Bytt til { -brand-firefox } og åpne denne siden for å koble til en annen enhet.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ups! Det ser ut som om du ikke bruker { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Koble din mobilenhet til din { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Åpne { -brand-firefox } på datamaskinen din, gå til <b>firefox.com/pair</b>, og følg instruksjonene på skjermen for å koble til mobilenheten din.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Les mer
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ups! Noe gikk galt.
pair-unsupported-desktop-firefox-fallback-message-v2 = Lukk denne fanen og prøv igjen.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } kreves
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Paring via en app
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Koble til din mobile enhet
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Noe gikk galt

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Godkjenn pålogging?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ja, godkjenn pålogging
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Ikke deg? <changePassword>Endre passordet ditt</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Godkjenn pålogging

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Fortsett på mobilenheten din
pair2-authority-continue-on-mobile-description = Følg stegene på telefonen eller nettbrettet ditt.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Avbryt
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Fortsett på mobilenheten din

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Åpne { -brand-firefox } for å synkronisere
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = For å konfigurere synkronisering på tvers av enheter, åpne { -brand-firefox } på denne enheten og gå til <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Last ned { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Åpne { -brand-firefox } for å synkronisere

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Skann for å koble til mobilenheten din
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Skann QR-koden med telefonen eller nettbrettet ditt for å synkronisere bokmerker, faner og mer fra { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-kode for å koble til mobilenheten din
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Andre måter å logge inn på
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Hopp over foreløpig
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Skann for å koble til mobilenheten din

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Enheten din er tilkoblet
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Synkronisering pågår. Det kan ta litt tid før dine synkroniserte data vises. Du kan gjerne fortsette å surfe.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Behandle synkroniseringsinnstillinger
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Enhet tilkoblet

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Vil du fortsatt koble til en enhet?
pair2-authority-timeout-and-cancel-timeout-description = Det ser ut til at det oppstod et tidsavbrudd. Prøv på nytt hvis du fortsatt vil koble til mobilenheten din og synkronisere { -brand-firefox }-dataene dine.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Avbrutt
pair2-authority-timeout-and-cancel-canceled-description = Hvis du ombestemmer deg eller vil koble til en annen enhet, kan du prøve på nytt.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Prøv på nytt
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Synkroniseringsinnstillinger
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Tilkoblingen fikk tidsavbrudd
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Paring avbrutt

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Et siste trinn for å synkronisere
pair2-supplicant-approve-sign-in-instruction = Godkjenn innloggingen på datamaskinen din.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Avbryt
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Et siste trinn for å synkronisere

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Koble denne enheten til kontoen din?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Koble til
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Avbryt
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Koble til denne enheten

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Åpne { -brand-firefox } på denne enheten
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Last ned { -brand-firefox } for å synkronisere bokmerker, historikk og mer på tvers av enheter.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Fortsett i { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Åpner { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Last ned { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Jeg har allerede { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Les mer
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Åpne { -brand-firefox } på denne enheten

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Fullfør sammenkoblingen i appen

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = For å koble til en enhet
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Åpne { -brand-firefox } på datamaskinen din, gå til <b>firefox.com/pair</b> og følg instruksjonene på skjermen for å koble til denne mobile enheten.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Les mer
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Klar til å skanne

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Enheten din er tilkoblet
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Synkronisering pågår. Det kan ta litt tid før dine synkroniserte data vises. Du kan gjerne fortsette å surfe.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Enhet tilkoblet

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Det ser ut til at det oppstod et tidsavbrudd
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = For å koble til mobilenheten din og synkronisere { -brand-firefox }-dataene dine, gå til <b>firefox.com/pair</b> på datamaskinen din.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Avbrutt
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = For å koble til en enhet når som helst, gå til <b>firefox.com/pair</b> på datamaskinen din.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Denne enheten er allerede logget inn
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = For å koble til kontoen din på datamaskinen må du logge ut av { -brand-firefox } på denne enheten og deretter gå til <b>firefox.com/pair</b> på datamaskinen for å fullføre påloggingen.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Tilkoblingen fikk tidsavbrudd
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Paring avbrutt
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Enheten er allerede logget på

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } ønsker tilgang til:
permissions-label-email = E-postadresse
permissions-label-display-name = Visningsnavn
permissions-label-avatar = Kontobilde
permissions-continue-button = Fortsett
permissions-cancel-button = Avbryt
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Gjennomgå tillatelser

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Endre passordet ditt
force-password-change-info = Vi oppdaget mistenkelig oppførsel på { -product-mozilla-account } din. Opprett et nytt passord for å beskytte kontoen din. Du bruker dette passordet for å logge deg på alle { -product-mozilla-account }tjenestene dine.
force-password-change-data-info = Synkronisert historikk, bokmerker, innlogginger og andre personlige data vil ikke gå tapt.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Endre passordet ditt

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } bekreftet
service-welcome-signin-success-banner = Du er logget inn!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Neste: Slå på VPN
service-welcome-vpn-description = Ett steg til for å forbedre nettleserens personvern. Gå til det åpne panelet og slå det på.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Slå på VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Opprett passord for å synkronisere
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Dette krypterer dataene dine. Det må være forskjellig fra passordet til { -brand-google }- eller { -brand-apple }-kontoen din.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Dette passordet krypterer de synkroniserte dataene dine og holder dem sikre.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Opprett et passord for å synkronisere

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Vent litt, du blir omdirigert til det autoriserte programmet.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Skriv inn kontogjenopprettingsnøkkelen din
account-recovery-confirm-key-instruction = Denne nøkkelen gjenoppretter krypterte nettleserdata, for eksempel passord og bokmerker, fra { -brand-firefox }-servere.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Skriv inn kontogjenopprettingsnøkkelen din på 32 tegn
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Oppbevaringshintet ditt er:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Fortsett
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Finner du ikke kontogjenopprettingsnøkkelen din?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Nullstill passord med gjenopprettingsnøkkel

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Opprett et nytt passord
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Passord angitt
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Beklager, det oppstod et problem med å angi passordet ditt
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Bruk kontogjenopprettingsnøkkel
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Passordet ditt har blitt tilbakestilt.
reset-password-complete-banner-message = Ikke glem å generere en ny kontogjenopprettingsnøkkel fra innstillingene dine for { -product-mozilla-account } for å forhindre fremtidige innloggingsproblemer.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Opprett et nytt passord
confirm-backup-code-reset-password-input-label = Skriv inn kode på 10 tegn
confirm-backup-code-reset-password-confirm-button = Bekreft
confirm-backup-code-reset-password-subheader = Skriv inn reserve-autentiseringskode
confirm-backup-code-reset-password-instruction = Skriv inn en av engangskodene du lagret da du konfigurerte totrinns-autentisering.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Er du utestengt?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Nullstill passordet med en reservekode

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Sjekk e-posten din
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Vi sendte en bekreftelseskode til <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Skriv inn 8-sifret kode innen 10 minutter
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Fortsett
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Send koden på nytt
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Bruk en annen konto
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Sjekk e-posten din for å tilbakestille passordet ditt

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Tilbakestill passordet ditt
confirm-totp-reset-password-subheader-v2 = Skriv inn totrinns-autentiseringskode
confirm-totp-reset-password-instruction-v2 = Sjekk <strong>autentiseringsappen</strong> din for å tilbakestille passordet ditt.
confirm-totp-reset-password-trouble-code = Har du problemer med å oppgi kode?
confirm-totp-reset-password-confirm-button = Bekreft
confirm-totp-reset-password-input-label-v2 = Skriv inn 6-sifret kode
confirm-totp-reset-password-use-different-account = Bruk en annen konto
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Tilbakestill passord med totrinns-autentisering

## ResetPassword start page

password-reset-flow-heading = Tilbakestill passordet ditt
password-reset-forgot-heading = Glemt passord ditt?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Prøv å logge inn med { -brand-google }, { -brand-apple } eller en passnøkkel i stedet.</signInLink> Eller skriv inn e-postadressen din, så sender vi deg en kode for å tilbakestille passordet.
password-reset-email-input =
    .label = Skriv inn e-postadressen din
password-reset-submit-button-2 = Fortsett
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Tilbakestilling av passordet ditt kan påvirke om du kan gjenopprette synkroniserte nettleserdata. <learnMoreLink>Les mer</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Tilbakestill passord

## ResetPasswordConfirmed

reset-password-complete-header = Passordet ditt er tilbakestilt
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Fortsett til { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Tilbakestilling av passord fullført

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Tilbakestill passord
password-reset-recovery-method-subheader = Velg en gjenopprettingsmetode
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = La oss forsikre oss om at det er du som bruker gjenopprettingsmetodene dine.
password-reset-recovery-method-phone = Gjenopprettingstelefon
password-reset-recovery-method-code = Reserve-autentiseringskoder
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode igjen
       *[other] { $numBackupCodes } koder igjen
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
password-reset-recovery-method-send-code-error-description = Prøv igjen senere, eller bruk reserve-autentiseringskodene dine.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Tilbakestill passord med en gjenopprettingsmetode

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Tilbakestill passord
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Oppgi gjenopprettingskode
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = En 6-sifret kode ble sendt til telefonnummeret som slutter på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden utløper etter 5 minutter. Ikke del denne koden med noen.
reset-password-recovery-phone-input-label = Skriv inn 6-sifret kode
reset-password-recovery-phone-code-submit-button = Bekreft
reset-password-recovery-phone-resend-code-button = Send koden på nytt
reset-password-recovery-phone-resend-success = Kode sendt
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Er du utestengt?
reset-password-recovery-phone-send-code-error-heading = Det oppstod et problem med å sende en kode
reset-password-recovery-phone-code-verification-error-heading = Det oppstod et problem med å bekrefte koden din.
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Prøv igjen senere.
reset-password-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utløpt.
reset-password-recovery-phone-invalid-code-error-link = Bruk reserve-autentiseringskoder i stedet?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Tilbakestill passord med gjenopprettingstelefon
reset-password-with-recovery-key-verified-page-title = Passordet er tilbakestilt
reset-password-complete-new-password-saved = Nytt passord lagret!
reset-password-complete-recovery-key-created = Ny kontogjenopprettingsnøkkel er opprettet. Last ned og oppbevar den nå.
reset-password-complete-recovery-key-download-info =
    Denne nøkkelen er viktig for
    datagjenoppretting hvis du glemmer passordet ditt. <b>Last ned og lagre den sikkert
    nå, da du ikke vil kunne få tilgang til denne siden igjen senere.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Legg til et hint for gjenopprettingsnøkkelen

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Feil 500
server-error-description = Oi da, noe gikk galt. Vi har fått beskjed om problemet og skal jobbe med å løse det.
server-error-home-button = Hjem
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Serverfeil

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Feil:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Validerer innlogging …
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Bekreftelsesfeil
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Bekreftelseslenken er utløpt
signin-link-expired-message-2 = Lenken du klikket på er utløpt eller har allerede blitt brukt.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Feil ved bekreftelse av innlogging
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Bekrefter innlogging

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Skriv inn passordet ditt
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Logg inn
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Velg en innloggingsmetode
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Skriv inn passordet ditt <span>for { -product-mozilla-account } din</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Start synkronisering
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Fortsett til { $serviceName }
signin-subheader-without-logo-default = Fortsett til kontoinnstillingene
signin-button = Logg inn
signin-header = Logg inn
signin-use-a-different-account-link = Bruk en annen konto
signin-forgot-password-link = Glemt passord?
signin-password-button-label = Passord
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
signin-code-expired-error = Koden er utløpt. Logg inn på nytt.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Noe gikk galt. Logg inn på nytt.
signin-account-locked-banner-heading = Tilbakestill passord
signin-account-locked-banner-description = Vi låste kontoen din for å beskytte den mot mistenkelig aktivitet.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Tilbakestill passordet ditt for å logge inn

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Lenken du klikket på mangler noen tegn, og kan ha blitt forandret av e-postklienten. Sjekk at du kopierte riktig, og prøv igjen.
report-signin-header = Rapporter uautorisert innlogging?
report-signin-body = Du har fått e-post om forsøk på å få tilgang til kontoen din. Vil du rapportere denne aktiviteten som mistenkelig?
report-signin-submit-button = Rapporter aktivitet
report-signin-support-link = Hvorfor skjer dette?
report-signin-error = Beklager, det oppstod et problem under innsending av rapporten.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Rapporter uautorisert innlogging
signin-bounced-header = Beklager. Vi har låst kontoen din.
# $email (string) - The user's email.
signin-bounced-message = Bekreftelsesmeldingen vi sendte til { $email } ble returnert, og vi har låst kontoen din for å beskytte dataene dine i { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Om dette er en gyldig e-postadresse, <linkExternal>la oss få vite det</linkExternal> slik at vi kan hjelpe deg med å låse opp kontoen din.
signin-bounced-create-new-account = Har du ikke lenger denne e-postadressen? Lag en ny konto
back = Tilbake
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Konto låst

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Fullfør innloggingen
signin-passkey-fallback-heading = Skriv inn passordet ditt for å synkronisere
signin-passkey-fallback-body = For å holde dataene dine trygge, må du oppgi passordet ditt når du bruker denne passnøkkelen.
signin-passkey-fallback-password-label = Passord
signin-passkey-fallback-continue = Fortsett
signin-passkey-fallback-forgot-password-link = Glemt passord?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Passord kreves på denne enheten
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Denne nettleseren eller enheten kan ikke bruke passnøkkelen din til å logge på for å synkronisere på egenhånd.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Passnøkkelen din kunne ikke låse opp synkroniseringen
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Noe gikk galt, så du trenger passordet ditt denne gangen.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Les mer
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Skriv inn passordet ditt for å synkronisere

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Skriv inn bekreftelseskode
signin-passwordless-code-subheading = Innlogging tar bare ett enkelt trinn når du bruker denne koden.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationMinutes } minutt.
       *[other] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationMinutes } minutter.
    }
signin-passwordless-code-input-label-v2 = Skriv inn 6-sifret kode
signin-passwordless-code-confirm-button = Bekreft
signin-passwordless-code-required-error = Bekreftelseskode kreves
signin-passwordless-code-expired = Har koden utløpt?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
signin-passwordless-code-resend-link = Send ny kode på e-post.
signin-passwordless-code-resend-error = Noe gikk galt. En ny kode kunne ikke sendes.
signin-passwordless-code-other-account-link = Bruk en annen konto

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registrering tar bare ett trinn når du bruker denne koden.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Totrinns-autentisering er aktivert på kontoen din. Logg inn med passordet ditt.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Logg inn med e-postkode
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registrer deg med e-postkode

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Logg inn
signin-recovery-method-subheader = Velg en gjenopprettingsmetode
signin-recovery-method-details = La oss forsikre oss om at det er du som bruker gjenopprettingsmetodene dine.
signin-recovery-method-phone = Gjenopprettingstelefon
signin-recovery-method-code-v2 = Reserve-autentiseringskoder
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode igjen
       *[other] { $numBackupCodes } koder igjen
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
signin-recovery-method-send-code-error-description = Prøv igjen senere, eller bruk reserve-autentiseringskodene dine.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Logg på med en gjenopprettingsmetode

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Logg inn
signin-recovery-code-sub-heading = Skriv inn reserve-autentiseringskode
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Skriv inn en av engangskodene du lagret da du konfigurerte totrinns-autentisering.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Skriv inn kode på 10 tegn
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Bekreft
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Bruk gjenopprettingstelefonnummer
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Er du utestengt?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Reserve-autentiseringskode påkrevd
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
signin-recovery-code-use-phone-failure-description = Prøv igjen senere.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Logg inn med en reservekode

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Logg inn
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Oppgi gjenopprettingskode
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = En 6-sifret kode ble sendt til telefonnummeret som slutter på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden utløper etter 5 minutter. Ikke del denne koden med noen.
signin-recovery-phone-input-label = Skriv inn 6-sifret kode
signin-recovery-phone-code-submit-button = Bekreft
signin-recovery-phone-resend-code-button = Send koden på nytt
signin-recovery-phone-resend-success = Kode sendt
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Er du utestengt?
signin-recovery-phone-send-code-error-heading = Det oppstod et problem med å sende en kode
signin-recovery-phone-code-verification-error-heading = Det oppstod et problem med å bekrefte koden din.
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Prøv igjen senere.
signin-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utløpt.
signin-recovery-phone-invalid-code-error-link = Bruk reserve-autentiseringskoder i stedet?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Logget inn. Begrensninger kan gjelde hvis du bruker gjenopprettingstelefonen din igjen.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Logg på med gjenopprettingstelefon

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Takk for din årvåkenhet
signin-reported-message = Teamet vårt er varslet. Rapporter som denne hjelper oss med å avverge inntrengere.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Innlogging rapportert

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Skriv inn bekreftelseskoden<span> for { -product-mozilla-account }en din</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Skriv inn koden som ble sendt til <email>{ $email }</email> innen 5 minutter.
signin-token-code-input-label-v2 = Skriv inn 6-sifret kode
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Bekreft
signin-token-code-code-expired = Har koden utløpt?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Send ny kode på e-post.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Bekreftelseskode kreves
signin-token-code-resend-error = Noe gikk galt. En ny kode kunne ikke sendes.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Bekreft innlogging med e-postkode

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Logg inn
signin-totp-code-subheader-v2 = Skriv inn totrinns-autentiseringskode
signin-totp-code-instruction-v4 = Sjekk <strong>autentiseringsappen</strong> din for å bekrefte innloggingen din.
signin-totp-code-input-label-v4 = Skriv inn 6-sifret kode
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Hvorfor blir du bedt om å autentisere deg?
signin-totp-code-aal-banner-content = Du har konfigurert totrinnsautentisering på kontoen din, men har ikke logget på med en kode på denne enheten ennå.
signin-totp-code-aal-sign-out = Logg ut på denne enheten
signin-totp-code-aal-sign-out-error = Beklager, det oppstod et problem med å logge deg av
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Bekreft
signin-totp-code-other-account-link = Bruk en annen konto
signin-totp-code-recovery-code-link = Har du problemer med å oppgi kode?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Autentiseringskode kreves
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Logg inn med totrinns-autentisering

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Godkjenn denne innloggingen
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Sjekk e-posten din for godkjenningskoden som ble sendt til { $email }.
signin-unblock-code-input = Skriv inn godkjenningskode
signin-unblock-submit-button = Fortsett
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Godkjenningskode kreves
signin-unblock-code-incorrect-length = Godkjenningskoden må inneholde 8 tegn
signin-unblock-code-incorrect-format-2 = Godkjenningskoden kan bare inneholde bokstaver og/eller tall
signin-unblock-resend-code-button = Ikke i innboks eller mappen for uønsket e-post (spam)? Send på nytt
signin-unblock-support-link = Hvorfor skjer dette?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Godkjenn denne innloggingen

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Bekreft e-postadressen din
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Skriv inn bekreftelseskoden <span>for { -product-mozilla-account }en din</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Skriv inn koden som ble sendt til <email>{ $email }</email> innen 5 minutter.
confirm-signup-code-input-label = Skriv inn 6-sifret kode
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Bekreft
confirm-signup-code-sync-button = Start synkronisering
confirm-signup-code-code-expired = Har koden utløpt?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Send ny kode på e-post.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
confirm-signup-code-success-alert = Konto bekreftet
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Bekreftelseskode kreves
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Opprett et passord
signup-relay-info = Et passord er nødvendig for å administrere e-postalias på en sikker måte og få tilgang til sikkerhetsverktøyene til { -brand-mozilla }.
signup-sync-info = Synkroniser passordene, bokmerkene og mer overalt hvor du bruker { -brand-firefox }.
signup-sync-info-with-payment = Synkroniser passordene, betalingsmåter, bokmerkene og mer overalt hvor du bruker { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Endre e-postadresse
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Opprett kontoen din

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synkronisering er slått på
signup-confirmed-sync-success-banner = { -product-mozilla-account } bekreftet
signup-confirmed-sync-button = Begynn å surfe
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Passordene dine, betalingsmåtene, adressene, bokmerkene, historikken din og mer kan synkroniseres overalt hvor du bruker { -brand-firefox }.
signup-confirmed-sync-description-v2 = Passordene, adressene, bokmerkene, historikken og mer kan synkroniseres overalt hvor du bruker { -brand-firefox }.
signup-confirmed-sync-add-device-link = Legg til en annen enhet
signup-confirmed-sync-manage-sync-button = Behandle synkronisering
signup-confirmed-sync-set-password-success-banner = Synkroniseringspassord opprettet
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synkronisering er slått på

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } må oppdateres
update-firefox-description = Din { -product-mozilla-account } bruker funksjoner som ikke støttes i din versjon av { -brand-firefox }. Last ned og installer den nyeste versjonen av { -brand-firefox } for å fortsette.
update-firefox-download-button = Last ned siste
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox }-oppdatering kreves
