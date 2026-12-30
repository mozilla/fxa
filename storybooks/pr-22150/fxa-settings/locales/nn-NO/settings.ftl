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

resend-code-success-banner-heading = Ein ny kode er sendt til e-posten din.
resend-link-success-banner-heading = Ei ny lenke er sendt til e-posten din.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Legg til { $accountsEmail } i kontaktane dine for å sikre problemfri levering.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Tilbake
button-back-title = Tilbake

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Last ned og hald fram
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Klarte ikkje å laste ned kontogjenopprettingsnøkkelen din.

## ButtonPasskeySignin

button-passkey-signin = Logg inn med passnøkkel
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Loggar trygt inn…

## Dark mode toggle

dark-mode-toggle-light = Lyst
dark-mode-toggle-dark = Mørkt
dark-mode-toggle-system = System
dark-mode-toggle-label = Veksle tema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Nedlasta
datablock-copy =
    .message = Kopiert
datablock-print =
    .message = Skrive ut

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kode kopiert
       *[other] Kodar kopierte
    }
datablock-download-success =
    { $count ->
        [one] Kode lasta ned
       *[other] Kodar lasta ned
    }
datablock-print-success =
    { $count ->
        [one] Koden skriven ut
       *[other] Kodane skrivne ut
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
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (estimert)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (estimert)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (estimert)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (estimert)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Ukjend plassering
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

firefox-promo-banner-mobile-heading = Få { -brand-firefox } same kvar du er
firefox-promo-banner-mobile-description = Synkroniser fanene, bokmerka og passorda dine på tvers av einingane dine. I tillegg held alt fram med å vere trygt kryptert.
firefox-promo-banner-mobile-cta = Kople til ei eining
firefox-promo-banner-switch-heading = Rask å byte til. Lett å bruke.
firefox-promo-banner-switch-description = Når du byter til { -brand-firefox }, kan du ta med deg bokmerka, passorda, historikken, og meir, slik at du kan surfe utan å gå glipp av noko.
firefox-promo-banner-switch-cta = Byt til { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Botntekst
# Accessible name of the navigation landmark that holds the Help and Feedback links on sign-in and sign-up pages
footer-nav-label-auth = Hjelp og tilbakemelding
# Hidden name of the footer link to mozilla.org. A screen reader says it in place of the Mozilla logo.
footer-mozilla-link = { -brand-mozilla }
# Link to the Mozilla accounts help site
footer-help-link = Hjelp
# Link to Mozilla Connect, a site where people share ideas and feedback about Mozilla products
footer-feedback-link = Tilbakemelding
# Link to the Mozilla privacy notice for websites
footer-privacy-notice = Personvernfråsegn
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
form-password-with-inline-criteria-signup-submit-button = Lag konto
form-password-with-inline-criteria-reset-new-password =
    .label = Nytt passord
form-password-with-inline-criteria-confirm-password =
    .label = Stadfest passord
form-password-with-inline-criteria-reset-submit-button = Lag nytt passord
form-password-with-inline-criteria-old-password-label =
    .label = Gammalt passord
form-password-with-inline-criteria-change-password-submit-button = Endre passord
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Passord
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-set-password-submit-button = Start synkronisering
form-password-with-inline-criteria-match-error = Passorda samsvarar ikkje
form-password-with-inline-criteria-sr-too-short-message = Passord må innehalde minst 8 teikn.
form-password-with-inline-criteria-sr-not-email-message = Passord kan ikkje innehalde e-postadressa di.
form-password-with-inline-criteria-sr-not-common-message = Passord må ikkje vere eit vanleg brukt passord.
form-password-with-inline-criteria-sr-requirements-met = Innskrive passord respekterer alle passordkrav.
form-password-with-inline-criteria-sr-passwords-match = Innskrive passord samsvarar.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Dette feltet er påkravd

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Skriv inn { $codeLength }-sifra kode for å halde fram
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Skriv inn koden på { $codeLength } teikn for å halde fram
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Kontogjenopprettingsnøkkel for { -brand-firefox }
get-data-trio-title-backup-verification-codes = Reserve-autentiseringskodar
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
    .aria-label = Åtvaring
authenticator-app-aria-label =
    .aria-label = Autentiserings-app
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskodar aktiverte
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskodar slått av
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Gjennopprettings-SMS aktivert
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Gjennopprettings-SMS slått av
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Canadisk flagg
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Valt
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Vellykka
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Aktivert
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Pil mot høgre
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Lat att melding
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
    .aria-label = Det USA-amerikanske flagget
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Lastar
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Passnøkkel
hearts-broken-image-aria-label =
    .aria-label = Ei datamaskin og ein mobiltelefon og eit bilde av eit knust hjarte på kvar
hearts-verified-image-aria-label =
    .aria-label = Ei datamaskin og ein mobiltelefon og eit nettbrett med eit pulserande hjarte på kvar
signin-recovery-code-image-description =
    .aria-label = Dokument som inneheld skjult tekst.
signin-totp-code-image-label =
    .aria-label = Ei eining med ein skjult 6-sifra kode.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustrasjon som representerer ein kontogjenopprettingsnøkkel.
password-image-aria-label =
    .aria-label = Ein illustrasjon av ei inntasting av eit passord
lightbulb-aria-label =
    .aria-label = Illustrasjon som viser oppretting av eit lagringshint.
email-code-image-aria-label =
    .aria-label = Illustrasjon av ein e-post som inneheld ein kode.
recovery-phone-image-description =
    .aria-label = Mobileining som får ein tekstmeldingskode
recovery-phone-code-image-description =
    .aria-label = Kode motteken på ei mobil eining.
sync-clouds-image-aria-label-v2 =
    .aria-label = Synkroniseringsikon
# Used for an illustration of a laptop, tablet and phone, each showing a different operating system logo.
add-devices-platforms-image-aria-label =
    .aria-label = Einingar kopla til på tvers av plattformer
confetti-falling-image-aria-label =
    .aria-label = Animert fallande konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-vindauge med eit rundt merke som viser eit grønt hakemerke og «VPN», som viser at VPN-et er aktivt.
sync-devices-image-aria-label =
    .aria-label = Eit nettlesarvindauge på ei datamaskin og ein mobiltelefon, begge blir synkroniserte, med { -brand-firefox }-maskoten ved sida av.
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustrasjon som representerer ei vellykka passordendring.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Du er logga inn på { -brand-firefox }.
inline-recovery-key-setup-create-header = Sikre kontoen din
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Har du eit minutt til å verne dataa dine?
inline-recovery-key-setup-info = Opprett ein kontogjenopprettingsnøkkel slik at du kan rette opp igjen synkroniserte nettlesardata viss du gløymer passordet ditt.
inline-recovery-key-setup-start-button = Opprett kontogjenopprettingsnøkkel
inline-recovery-key-setup-later-button = Gjer det seinare

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Gøym passord
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Vis passord
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Passordet ditt er akkurat no synleg på skjermen.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Passordet ditt er skjult akkurat no.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Passordet ditt er no synleg på skjermen.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Passordet ditt er no skjult.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Vel land
input-phone-number-enter-number = Skriv inn telefonnummer
input-phone-number-country-united-states = USA
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Passordlenke for tilbakestilling er skada
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Stadfestingslenka er skada
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Øydelagd lenke
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Rapporter øydelagd lenke
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Lenka du trykte på manglar nokre teikn, og kan ha blitt skada av e-postklienten. Kopier adressa nøye, og prøv på nytt.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Få ei ny lenke

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Hugse passordet ditt?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Har du ein passnøkkel, eller hugsar du passordet ditt?
# link navigates to the sign in page
remember-password-signin-link = Logg inn

## Locale Toggle Component

locale-toggle-select-label = Vel språk
locale-toggle-browser-default = Nettlesar-standard
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Ugyldig førespurnad
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Ugyldig førespurnad

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Fullfør samankoplinga i appen
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Lat att denne sida
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Trykk på <b>appmenyen</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Logg inn</b>, og skann deretter koden
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Les meir

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

# Heading for the list of password requirements below. Shown in Settings; read by screen readers before the list on other screens.
password-strength-balloon-heading = Passordkrav
password-strength-long-instruction = Vel eit sterkt passord du ikkje har brukt på andre nettstadar. Sørg for at det oppfyller tryggingskrava:
password-strength-short-instruction = Vel eit sterkt passord:
password-strength-inline-min-length = Minst 8 teikn
password-strength-inline-not-email = Ikkje di e-postadresse
password-strength-inline-not-common = Ikkje eit vanleg brukt passord
password-strength-inline-confirmed-must-match = Stadfesting samsvarar med det nye passordet
password-strength-inline-passwords-match = Passorda samsvarar
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-met = { $requirement }, oppfylt
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-not-met = { $requirement }, ikkje oppfylt

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Din telefon. Dine reglar.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Hald fram der du sleppte, same kvar du er
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Fanene dine og meir, klare på telefonen
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Nettlesaren du stolar på, på telefonen din
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Same { -brand-firefox }. Ulik skjerm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Personvernet ditt bør ikkje stoppe her
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Surf meir privat
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Telefonen din kunne ha trunge litt mindre støy
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Surf på ein rolegare måte
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Skann for å laste ned mobilappen
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-kode for å laste ned { -brand-firefox }-mobilappen. Hald kameraet på telefonen over nedre høgre hjørne av skjermen for å skanne han.

## Notification Promo Banner component

account-recovery-notification-cta = Opprett
account-recovery-notification-header-value = Ikkje mist dataa dine om du gløymer passordet ditt
account-recovery-notification-header-description = Opprett ein kontogjenopprettingsnøkkel for å gjenopprette synkroniserte nettlesardata viss du nokon gong gløymer passordet ditt.
recovery-phone-promo-cta = Legg til gjenopprettingstelefon
recovery-phone-promo-heading = Legg til ekstra vern for kontoen din med ein gjenopprettingstelefon
recovery-phone-promo-description = No kan du logge på med eit eingongspassord via SMS viss du ikkje kan bruke tostegs-autentiseringsappen din.
recovery-phone-promo-info-link = Les meir om gjenoppretting og SIM-swapping-risiko
promo-banner-dismiss-button =
    .aria-label = Avvis banner

## Ready component

ready-complete-set-up-instruction = Fullfør oppsettet ved å skrive inn det nye passordet på dei andre { -brand-firefox }-einingane dine.
manage-your-account-button = Handsam kontoen din
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Du er no klar til å bruke { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Du er no klar til å bruke kontoinnstillingane
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Kontoen din er klar!
ready-continue = Hald fram
sign-in-complete-header = Innlogging stadfesta
sign-up-complete-header = Konto stadfesta
primary-email-verified-header = Primær e-postadresse stadfesta
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Innlogging stadfesta
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Konto stadfesta
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primær e-postadresse stadfesta

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Plassar å lagre nøkkelen din:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappe på sikker eining
flow-recovery-key-download-storage-ideas-cloud = Påliteleg skylagring
flow-recovery-key-download-storage-ideas-print-v2 = Utskriven fysisk kopi
flow-recovery-key-download-storage-ideas-pwd-manager = Passordhandsamar

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Legg til eit hint for å finne nøkkelen din
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Dette tipset skal hjelpe deg å hugse kvar du lagra nøkkelen for kontogjenoppretting. Vi kan vise det til deg under tilbakestillinga av passordet for å gjenopprette dataa dine.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Legg til eit hint (valfritt)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Fullfør
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Hintet må innehalde færre enn 255 teikn.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Hintet kan ikkje innehalde usikre unicode-teikn. Berre bokstavar, tal, skiljeteikn og symbol er tillatne.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Åtvaring
password-reset-chevron-expanded = Skjul åtvaring
password-reset-chevron-collapsed = Vis åtvaring
password-reset-warning-review-sign-in-options = Sjå gjennom påloggingsalternativ for å behalde nettlesardata
password-reset-warning-have-key = Har du ein kontogjenopprettingsnøkkel?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Bruk det for å tilbakestille passordet ditt og behalde nettlesardataa dine
password-reset-warning-signed-in-device = Framleis logga inn på ei anna eining?
password-reset-warning-signed-in-device-description = Nettlesardataa dine kan vere tilgjengelege. Tilbakestill passordet ditt, og logg deretter på den eininga for å gjenopprette og synkronisere dataa dine.
password-reset-warning-restore-data-link = Les om korleis du gjenopprettar nettlesardata frå ei pålogga eining
password-reset-warning-new-device = Brukar du ei ny eining, men får ikkje tilgang til dei gamle?
password-reset-warning-new-device-description = Etter at du har tilbakestilt passordet ditt, vil ikkje krypterte nettlesardata på { -brand-firefox }-serverar vere tilgjengelege på denne eininga.

## Alert Bar

alert-bar-close-message = Lat att melding

## User's avatar

avatar-your-avatar =
    .alt = Avataren din
avatar-default-avatar =
    .alt = Standardavatar

##

bento-menu-title-3 = { -brand-mozilla }-produkt
bento-menu-tagline = Fleire produkt frå { -brand-mozilla } som tek vare på personvernet ditt
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox }-nettlesaren for datamaskiner
bento-menu-firefox-mobile = { -brand-firefox }-nettlesaren for mobil
bento-menu-made-by-mozilla = Laga av { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Få { -brand-firefox } på mobil eller nettbrett
connect-another-find-fx-mobile-2 = Finn { -brand-firefox } på { -google-play } og { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Last ned { -brand-firefox } på { -google-play }
connect-another-app-store-image-3 =
    .alt = Last ned { -brand-firefox } på { -app-store }

## Connected services section

cs-heading = Tilkopla tenester
cs-description = Alt du brukar og er innlogga på.
cs-cannot-refresh =
    Beklagar, det oppstod eit problem med å oppdatere lista over tilkopla
    tenester.
cs-cannot-disconnect = Fann ikkje klienten, klarte ikkje å kople frå
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Logga ut frå { $service }
cs-refresh-button =
    .title = Oppdater tilkopla tenester
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Kople til ei eining
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Manglande- eller duplikatelement?
cs-disconnect-sync-heading = Kople frå Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Nettlesardataa dine blir verande på <span>{ $device }</span>,
    men det vil ikkje lenger synkroniserast med kontoen din.
cs-disconnect-sync-reason-3 = Kva er hovudgrunnen for å kople frå <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Eininga er:
cs-disconnect-sync-opt-suspicious = Mistenkjeleg
cs-disconnect-sync-opt-lost = Mista eller stolen
cs-disconnect-sync-opt-old = Gammal eller skifta ut
cs-disconnect-sync-opt-duplicate = Duplikat
cs-disconnect-sync-opt-not-say = Vil helst ikkje fortelje det

##

cs-disconnect-advice-confirm = Ok, eg forstår
cs-disconnect-lost-advice-heading = Mista eller stolen eining fråkopla
cs-disconnect-lost-advice-content-3 = Sidan eininga di vart mista eller stolen, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingane dine for å halde informasjonen din trygg. Du bør også sjå etter informasjon frå einingsprodusenten om fjernsletting av dataa dine.
cs-disconnect-suspicious-advice-heading = Mistenkjeleg eining fråkopla
cs-disconnect-suspicious-advice-content-2 = Om den fråkopla eininga verkelig er mistenkjeleg, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingane dine for å halde informasjonen din trygg. Du bør også endre eventuelle andre passord du har lagra i { -brand-firefox } ved å skrive about:logins i adresselinja.
cs-sign-out-button = Logg ut

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Innebygd VPN frå { -brand-firefox }

## DarkModeNotice component, shown in account settings the first time the device's dark theme applies

dark-mode-notice-description = Sidene for { -product-mozilla-account } følgjer no temainnstillinga på eininga di. Du kan endre temaet nedst på sida.

## Data collection section

dc-heading = Datainnsamling og bruk
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-nettlesar
dc-subheader-content-2 = Tillat { -product-mozilla-accounts } å sende tekniske data og interaksjonsdata til { -brand-mozilla }?
dc-subheader-ff-content = For å sjå gjennom eller oppdatere tekniske data og interaksjonsdata-innstillingar i { -brand-firefox }-nettlesaren, opne { -brand-firefox }-innstillingane og naviger til Personvern og sikkerheit.
dc-opt-out-success-2 = Vellykka utmelding. { -product-mozilla-accounts } sender ikkje tekniske data eller interaksjonsdata til { -brand-mozilla }.
dc-opt-in-success-2 = Takk! Deling av desse dataa hjelper oss med å forbetre { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Dessverre oppstod det eit problem med å endre innstillinga for datainnsamling
dc-learn-more = Les meir

## Synced data row

dc-subheader-synced-data = Synkroniserte data
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Slett synkroniserte data som er lagra på { -brand-mozilla } serverane sine. Dette vil ikkje automatisk slette data på einingane dine eller slå av synkronisering. For å behandle kva som blir synkronisert på denne eininga, <accountSettingsLink>gå til «Konto og synkroniser»</accountSettingsLink> i { -brand-firefox } Innstillingar.
dc-synced-data-delete-button = Slett synkroniserte data
drop-down-menu-title-2 = { -product-mozilla-account }-meny
# Title at the top of the account menu when it fills the screen on small devices
drop-down-menu-account-title = Konto
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Innlogga som
drop-down-menu-sign-out = Logg ut
drop-down-menu-sign-out-error-2 = Beklagar, det oppstod eit problem med å logge deg ut

## Flow Container

flow-container-back = Tilbake

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Steg 1 av 2
delete-sync-data-confirm-pwd-heading = Skriv inn passordet ditt på nytt for å vere på den sikre sida
delete-sync-data-confirm-pwd-input-label = Skriv inn passordet ditt
delete-sync-data-confirm-pwd-submit-button = Hald fram

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Steg 2 av 2
delete-sync-data-heading = Slette synkroniserte data?
delete-sync-data-content = Dette slettar dei synkroniserte dataa dine frå serverane til { -brand-mozilla }, ikkje frå einingane dine. Viss synkronisering er aktivert, blir dataa dine synkroniserte tilbake til serverane til { -brand-mozilla }. Synkronisering held fram same kvar du er logga på.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (denne eininga)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Ukjend eining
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

flow-recovery-key-confirm-pwd-heading-v2 = Skriv inn passordet ditt på nytt for å vere på den sikre sida
flow-recovery-key-confirm-pwd-input-label = Skriv inn passordet ditt
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Opprett kontogjenopprettingsnøkkel
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Opprett ny kontogjenopprettingsnøkkel

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kontogjenopprettingsnøkkel oppretta — Last ned og lagre han no
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Denne nøkkelen lèt deg tilbakestille dataa dine om du gløymer passordet ditt. Last ned og lagre han på ein trygg plass — du vil ikkje kunne gå tilbake til denne sida seinare.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Hald fram utan å laste ned

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kontogjenopprettingsnøkkel oppretta

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Opprett ein kontogjenopprettingsnøkkel i tilfelle du gløymer passordet ditt
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Endre kontogjenopprettingsnøkkelen din
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Vi krypterer nettlesingsdata – passord, bokmerke og meir. Det er flott for personvernet, men du kan miste dataa dine viss du gløymer passordet ditt.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Det er derfor det er så viktig å opprette ein kontogjenopprettingsnøkkel – du kan bruke han til å gjenopprette dataa dine.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Kom i gang
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Avbryt

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Kople til autentiseringsappen din
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Steg 1:</strong> Skann denne QR-koden med ein autentiseringsapp som Duo eller Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kode for å setje opp tostegs-autentisering. Skann han, eller vel «Får du ikkje skanna QR-koden?» for å få ein hemmeleg nøkkel for oppsett i staden.
flow-setup-2fa-cant-scan-qr-button = Får du ikkje skanna QR-koden?
flow-setup-2fa-manual-key-heading = Skriv inn kode manuelt
flow-setup-2fa-manual-key-instruction = <strong>Steg 1:</strong> Skriv inn denne koden i autentiseringsappen du føretrekkjer.
flow-setup-2fa-scan-qr-instead-button = Skanne QR-kode i staden?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Les meir om autentiseringsappar
flow-setup-2fa-button = Hald fram
flow-setup-2fa-step-2-instruction = <strong>Steg 2:</strong> Skriv inn koden frå autentiseringsappen din.
flow-setup-2fa-input-label = Skriv inn 6-sifra kode
flow-setup-2fa-code-error = Ugyldig eller utgått kode. Sjekk autentiseringsappen din og prøv på nytt.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Vel ein gjenopprettingsmetode
flow-setup-2fa-backup-choice-description = Dette gjer at du kan logge inn dersom du ikkje får tilgang til mobilen eller autentiseringsappen din.
flow-setup-2fa-backup-choice-phone-title = Gjenopprettingstelefon
flow-setup-2fa-backup-choice-phone-badge = Enklast
flow-setup-2fa-backup-choice-phone-info = Få ein gjenopprettingskode via tekstmelding. For tida tilgjengeleg i USA og Canada.
flow-setup-2fa-backup-choice-code-title = Reserve-autentiseringskodar
flow-setup-2fa-backup-choice-code-badge = Tryggast
flow-setup-2fa-backup-choice-code-info = Opprett og lagre eingongs-autentiseringskodar.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Les meir om gjenoppretting og SIM-swapping-risiko

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Skriv inn reserve-autentiseringskode
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Stadfest at du har lagra kodane dine ved å skrive inn ein av dei. Utan desse kodane kan det hende du ikkje kan logge på viss du ikkje har autentiseringsappen din.
flow-setup-2fa-backup-code-confirm-code-input = Skriv inn kode på 10 teikn
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Fullfør

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Lagre reserve-autentiseringskodar
flow-setup-2fa-backup-code-dl-save-these-codes = Oppbevar desse på ein stad du hugsar. Om du ikkje har tilgang til autentiseringsappen din, må du oppgi ein for å logge på.
flow-setup-2fa-backup-code-dl-button-continue = Hald fram

##

flow-setup-2fa-inline-complete-success-banner = Tostegs-autentisering aktivert
flow-setup-2fa-inline-complete-success-banner-description = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med den nye tostegs-utentiseringa di.
flow-setup-2fa-inline-complete-backup-code = Reserve-autentiseringskodar
flow-setup-2fa-inline-complete-backup-phone = Gjenopprettingstelefon
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kode står att
       *[other] { $count } kodar står att
    }
flow-setup-2fa-inline-complete-backup-code-description = Dette er den sikraste gjenopprettingsmetoden om du ikkje kan logge på med mobileininga eller autentiseringsappen din.
flow-setup-2fa-inline-complete-backup-phone-description = Dette er den enklaste gjenopprettingsmetoden om du ikkje kan logge på med autentiseringsappen din.
flow-setup-2fa-inline-complete-learn-more-link = Korleis dette vernar kontoen din
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Hald fram til { $serviceName }
flow-setup-2fa-prompt-heading = Set opp tostegs-autentisering
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } krev at du konfigurerer tostegs-autentisering for å halde kontoen din trygg.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Vellykka pålogging med passnøkkel
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } krev også tostegs-autentisering for { -product-mozilla-account }. Etter oppsettet treng du ikkje lenger den når du loggar på med ein passnøkkel.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Du kan bruke kven som helst av <authenticationAppsLink>desse autentiseringsappane</authenticationAppsLink> for å halde fram.
flow-setup-2fa-prompt-continue-button = Hald fram

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Skriv inn stadfestingskode
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Ein 6-sifra kode vart send til <span>{ $phoneNumber }</span> via tekstmelding. Denne koden går ut om 5 minutt.
flow-setup-phone-confirm-code-input-label = Skriv inn 6-sifra kode
flow-setup-phone-confirm-code-button = Stadfest
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Har koden gått ut?
flow-setup-phone-confirm-code-resend-code-button = Send koden på nytt
flow-setup-phone-confirm-code-resend-code-success = Kode sendt
flow-setup-phone-confirm-code-success-message-v2 = Gjenopprettingstelefon lagt til
flow-change-phone-confirm-code-success-message = Gjenopprettingstelefon endra
flow-setup-phone-submit-number-heading = Stadfest telefonnummeret ditt
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Du får ei tekstmelding frå { -brand-mozilla } med ein kode for å stadfeste nummeret ditt. Ikkje del denne koden med nokon.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Gjenopprettingstelefon er berre tilgjengeleg i USA og Canada. VoIP-nummer og telefonalias er ikkje tilrådd.
flow-setup-phone-submit-number-legal = Ved å oppgi nummeret ditt godtek du at vi lagrar det slik at vi berre kan sende deg ei tekstmelding for kontostadfesting. Meldings- og datatakstar kan gjelde.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Send kode

## HeaderLockup component, the header in account settings

header-menu-open = Lat att meny
header-menu-closed = Meny for nettstadnavigering
header-back-to-top-link =
    .title = Tilbake til toppen
header-back-to-settings-link =
    .title = Tilbake til { -product-mozilla-account }-innstillingar
header-title-2 = { -product-mozilla-account }
header-help = Hjelp

## Linked Accounts section

la-heading = Kopla kontoar
la-description = Du har autorisert tilgang til følgjande kontoar.
la-unlink-button = Fjern tilknyting
la-unlink-account-button = Fjern tilknyting
la-set-password-button = Vel passord
la-unlink-heading = Fjern tilknyting til tredjepartskonto
la-unlink-content-3 = Er du sikker på, at du vil fjerne tilknytinga til kontoen din? Viss du fjernar tilknytinga til kontoen din, blir du ikkje automatisk logga ut av dei tilknytte tenestene dine. For å gjere det, må du logge ut manuelt i seksjonen Tilkopla tenester.
la-unlink-content-4 = Før du fjernar tilknytinga til kontoen din, må du velje eit passord. Utan passord finst det ingen måte å logge inn på, etter at du har fjerna tilknytinga til kontoen din.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Lat att
modal-cancel-button = Avbryt
modal-default-confirm-button = Stadfest

## ModalMfaProtected

modal-mfa-protected-title = Skriv inn stadfestingskode
modal-mfa-protected-subtitle = Hjelp oss å forsikre oss om at det er du som endrar kontoinformasjonen din
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationTime } minutt.
       *[other] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationTime } minutt.
    }
modal-mfa-protected-input-label = Skriv inn 6-sifra kode
modal-mfa-protected-cancel-button = Avbryt
modal-mfa-protected-confirm-button = Stadfest
modal-mfa-protected-code-expired = Har koden gått ut?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Send ny kode på e-post.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Klokka på eininga di er feil. Korriger dato og klokkeslett på eininga, og prøv deretter på nytt.

## Modal Verify Session

mvs-verify-your-email-2 = Stadfest e-postadressa di
mvs-enter-verification-code-2 = Skriv inn stadfestingskoden din
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Skriv inn stadfestingskoden som vart send til <email>{ $email }</email> innan 5 minutt.
msv-cancel-button = Avbryt
msv-submit-button-2 = Stadfest

## Settings Nav

nav-settings = Innstillingar
nav-profile = Profil
nav-security = Sikkerheit
nav-connected-services = Tilkopla tenester
nav-data-collection = Datainnsamling og bruk
nav-paid-subs = Betalte abonnement
nav-email-prefs = E-postinnstillingar

## Page2faChange

page-2fa-change-title = Endre tostegs-autentisering
page-2fa-change-success = Tostegs-autentisering er oppdatert
page-2fa-change-success-additional-message = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med den nye tostegs-utentiseringa di.
page-2fa-change-totpinfo-error = Det oppstod ein feil ved byte av tostegs-autentiseringsappen. Prøv igjen seinare.
page-2fa-change-qr-instruction = <strong>Steg 1:</strong> Skann denne QR-koden med ein autentiseringsapp, til dømes Duo eller Google Authenticator. Dette opprettar ei ny tilkopling, og eventuelle gamle tilkoplingar vil ikkje lenger fungere.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Reserve-autentiseringskodar
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Det oppstod eit problem med å erstatte reserve-autentiseringskodane dine
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Det oppstod eit problem med å opprette reserve-autentiseringskodane dine
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Reserve-autentiseringskodar oppdaterte
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Reserve-autentiseringskodar oppretta
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Oppbevar desse på ein stad du hugsar. Dei gamle kodane dine vil bli erstatta etter at du har fullført neste steg.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Stadfest at du har lagra kodane dine ved å skrive inn ein. Dei gamle reserve-autentiseringskodane dine vil bli deaktiverte når dette steget er fullført.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Feil reserve-autentiseringskode

## Page2faSetup

page-2fa-setup-title = Tostegs-autentisering
page-2fa-setup-totpinfo-error = Det oppstod ein feil under oppsett av tostegs-autentisering. Prøv på nytt seinare.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Den koden er ikkje rett. Prøv på nytt.
page-2fa-setup-success = Tostegs-autentisering er aktivert
page-2fa-setup-success-additional-message = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med tostegs-autentisering.

## Avatar change page

avatar-page-title =
    .title = Profilbilde
avatar-page-add-photo = Legg til eit foto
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
avatar-page-saving-button = Lagrar…
avatar-page-zoom-out-button =
    .title = Zoom ut
avatar-page-zoom-in-button =
    .title = Zoom inn
avatar-page-rotate-button =
    .title = Roter
avatar-page-camera-error = Klarte ikkje å starte kameraet
avatar-page-new-avatar =
    .alt = nytt profilbilde
avatar-page-file-upload-error-3 = Det oppstod eit problem med å laste opp profilbiletet ditt
avatar-page-delete-error-3 = Det oppstod eit problem med å slette profilbildet ditt
avatar-page-image-too-large-error-2 = Bildefila er for stor, og kan ikkje lastast opp

## Password change page

pw-change-header =
    .title = Endra passord
pw-8-chars = Minst 8 teikn
pw-not-email = Ikkje di e-postadresse
pw-change-must-match = Nytt passord samsvarar med stadfestinga
pw-commonly-used = Ikkje eit vanleg brukt passord
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Hald deg trygg — ikkje bruk same passord fleire gongar. Sjå fleire tips for å <linkExternal>lage sterke passord</linkExternal>.
pw-change-cancel-button = Avbryt
pw-change-save-button = Lagre
pw-change-forgot-password-link = Gløymt passordet?
pw-change-current-password =
    .label = Skriv inn gjeldande passord
pw-change-new-password =
    .label = Skriv inn nytt passord
pw-change-confirm-password =
    .label = Stadfest nytt passord
pw-change-success-alert-2 = Passord oppdatert

## Password create page

pw-create-header =
    .title = Lag passord
pw-create-success-alert-2 = Passord innstilt
pw-create-error-2 = Det oppstod ein feil under innstilling av passordet ditt.

## Delete account page

delete-account-header =
    .title = Slett kontoen
delete-account-step-1-2 = Steg 1 av 2
delete-account-step-2-2 = Steg 2 av 2
delete-account-confirm-title-4 = Du kan ha kopla { -product-mozilla-account } til eitt eller fleire av følgjande { -brand-mozilla }-produkt eller -tenester som held deg sikker og produktiv på nettet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synkroniserer { -brand-firefox }-data
delete-account-product-firefox-addons = { -brand-firefox }-tillegg
delete-account-acknowledge = Stadfest at når du slettar kontoen din:
delete-account-chk-box-1-v4 =
    .label = Alle betalte abonnement du har vil bli sagt opp
delete-account-chk-box-2 =
    .label = Du kan miste lagra informasjon og funksjonar i { -brand-mozilla }-produkt
delete-account-chk-box-3 =
    .label = Aktivering på nytt med denne e-postadressa vil kanskje ikkje gjenopprette den lagra informasjonen
delete-account-chk-box-4 =
    .label = Eventuelle utvidingar og tema som du har publisert på addons.mozilla.org vert sletta
delete-account-continue-button = Hald fram
delete-account-delete-button-passwordless = Slett kontoen
delete-account-password-input =
    .label = Skriv inn passord
delete-account-cancel-button = Avbryt
delete-account-delete-button-2 = Slett

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Slett synkroniserte data
delete-sync-data-back-button-title = Tilbake til innstillingar
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Dataa vil bli synkroniserte tilbake der du framleis er logga på.
delete-sync-data-error = Vi klarte ikkje å slette dei synkroniserte dataa dine frå serverane til { -brand-mozilla }. Prøv på nytt seinare.
delete-sync-data-sign-out-error = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Vi klarte ikkje å logge av enkelte einingar. Prøv på nytt seinare.

## Display name page

display-name-page-title =
    .title = Visingsnamn
display-name-input =
    .label = Skriv inn visingsnamn
submit-display-name = Lagre
cancel-display-name = Avbryt
display-name-update-error-2 = Det oppstod eit problem med å oppdatere visingsnamnet ditt
display-name-success-alert-2 = Visingsnamn oppdatert

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Opprettar passnøkkel…
page-passkey-add-follow-prompts = Følg instruksjonane på eininga di.
page-passkey-add-cancel = Avbryt

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Passnøkkel oppretta
page-passkey-add-error-system-v3 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt seinare.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Nyleg kontoaktivitet
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Vis meir
recent-activity-account-create-v2 = Konto opretta
recent-activity-account-disable-v2 = Konto deaktivert
recent-activity-account-enable-v2 = Konto aktivert
recent-activity-account-login-v2 = Kontoinnlogging starta
recent-activity-account-reset-v2 = Tilbakestilling av passord starta
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-postavvisingar fjerna
recent-activity-account-login-failure = Forsøk på kontopålogging mislykkast
recent-activity-account-two-factor-added = Tostegs-autentisering aktivert
recent-activity-account-two-factor-requested = Tostegs-autentisering påkravd
recent-activity-account-two-factor-failure = Tostegs-autentisering, mislykka
recent-activity-account-two-factor-success = Tostegs-autentisering, vellykka
recent-activity-account-two-factor-removed = Tostegs-autentisering fjerna
recent-activity-account-password-reset-requested = Kontoen ba om tilbakestilling av passord
recent-activity-account-password-reset-success = Kontopassordet er tilbakestilt
recent-activity-account-recovery-key-added = Kontogjenopprettingsnøkkel aktivert
recent-activity-account-recovery-key-verification-failure = Mislykka stadfesting av kontogjenopprettingsnøkkelen
recent-activity-account-recovery-key-verification-success = Kontogjenopprettingsnøkkelen er stadfesta
recent-activity-account-recovery-key-removed = Gjenopprettingsnøkkel for konto fjerna
recent-activity-account-password-added = Nytt passord lagt til
recent-activity-account-password-changed = Passordet er endra
recent-activity-account-secondary-email-added = Sekundær e-postadesse lagt til
recent-activity-account-secondary-email-removed = Sekundær e-postadesse fjerna
recent-activity-account-emails-swapped = Primær og sekundær e-post er bytt om
recent-activity-session-destroy = Logga ut av økta
recent-activity-account-recovery-phone-send-code = Telefonkode for gjenoppretting sendt
recent-activity-account-recovery-phone-setup-complete = Konfigurasjon av gjenopprettingstelefon er fullført
recent-activity-account-recovery-phone-signin-complete = Innlogging med gjennopprettingstelefonen fullført
recent-activity-account-recovery-phone-signin-failed = Mislykka innlogging med gjennopprettingstelefonen
recent-activity-account-recovery-phone-removed = Gjenopprettingstelefon fjerna
recent-activity-account-recovery-codes-replaced = Gjenopprettingskodar erstatta
recent-activity-account-recovery-codes-created = Gjenopprettingskodar oppretta
recent-activity-account-recovery-codes-signin-complete = Innlogging med gjennopprettingskodar er fullført
recent-activity-password-reset-otp-sent = Stadfestingskode for tilbakestilling av passord sendt
recent-activity-password-reset-otp-verified = Stadfestingskode for tilbakestilling av passord  stadfesta
recent-activity-must-reset-password = Tilbakestilling av passord påkravd
recent-activity-account-recovery-phone-replace-complete = Gjenopprettingstelefonen er erstatta
recent-activity-account-recovery-phone-replace-failure = Erstatning av gjenopprettingstelefon mislykkast
recent-activity-account-two-factor-replace-success = Tostegs-autentisering erstatta
recent-activity-account-two-factor-replace-failure = Erstatning av tostegs-autentisering mislykkast
recent-activity-account-recovery-phone-setup-failed = MIslykka oppsett av gjenopprettingstelefon
recent-activity-account-recovery-phone-reset-password-complete = Tilbakestilling av passord med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-reset-password-failed = Mislykka tilbakestilling av passord med gjenopprettingstelefon
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Det er bedt om godkjenning for kontoendring
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Kontoendring autorisert
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Godkjenning av kontoendring mislykkast
recent-activity-account-passkey-registration-success = Passnøkkel lagt til
recent-activity-account-passkey-registration-failure = Mislykka registrering av passnøkkel
recent-activity-account-passkey-removed = Passnøkkel fjerna
recent-activity-account-passkey-authentication-success = Innlogging med passnøkkel fullført
recent-activity-account-passkey-authentication-failure = Mislykka innlogging med passnøkkel
recent-activity-account-passwordless-login-otp-sent = Kode for passordlaus innlogging send
recent-activity-account-passwordless-login-otp-failed = Kode for passordlaus innlogging mislykkast
recent-activity-account-passwordless-login-otp-verified = Kode for passordlaus innlogging stadfesta
recent-activity-account-passwordless-registration-complete = Registrering av passordlaus konto fullført
recent-activity-account-recovery-codes-set = Gjenopprettingskodar innstilte
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Passnøkkel aktivert for synkronisering
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Synkroniseringsoppsett med passnøkkel mislykkast
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Tilgang til synkronisering av passnøklar er fjerna
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Fjerning av tilgang til synkronisering av passnøklar mislykkast
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Tilgang til synkronisering av passnøklar er fjerna etter tilbakestilling av passord
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Annan kontoaktivitet

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kontogjenopprettingsnøkkel
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Tilbake til innstillingar

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Fjern telefonnummeret for gjenoppretting
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Dette vil fjerne <strong>{ $formattedFullPhoneNumber }</strong> som din gjenopprettingstelefon.
settings-recovery-phone-remove-recommend = Vi tilrår at du beheld denne metoden fordi det er enklare enn å lagre reserve-autentiseringskodar.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Viss du slettar han, sørg for at du framleis har dei lagra reserve-autentiseringskodane. <linkExternal>Samanlikn gjenopprettingsmetodar</linkExternal>
settings-recovery-phone-remove-button = Fjern telefonnummeret
settings-recovery-phone-remove-cancel = Avbryt
settings-recovery-phone-remove-success = Gjenopprettingstelefon fjerna

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Legg til gjenopprettingstelefon
page-change-recovery-phone = Endre gjenopprettingstelefon
page-setup-recovery-phone-back-button-title = Tilbake til innstillingar
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Endre telefonnummer

## Add secondary email page

add-secondary-email-step-1 = Steg 1 av 2
add-secondary-email-error-2 = Det oppstod eit problem med å opprette denne e-posten
add-secondary-email-page-title =
    .title = Sekundær e-postadresse
add-secondary-email-enter-address =
    .label = Skriv inn e-postadresse
add-secondary-email-cancel-button = Avbryt
add-secondary-email-save-button = Lagre
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-postalias kan ikkje brukast som sekundær e-postadresse

## Verify secondary email page

add-secondary-email-step-2 = Steg 2 av 2
verify-secondary-email-page-title =
    .title = Sekundær e-postadresse
verify-secondary-email-verification-code-2 =
    .label = Skriv inn stadfestingskoden din
verify-secondary-email-cancel-button = Avbryt
verify-secondary-email-verify-button-2 = Stadfest
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Skriv inn stadfestingskoden som vart sendt til <strong>{ $email }</strong> innan 5 minutt.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } lagt til
verify-secondary-email-resend-code-button = Send stadfestingskode på nytt.

##

# Link to delete account on main Settings page
delete-account-link = Slett kontoen
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Innlogga. { -product-mozilla-account }-en din og data held fram med å vere aktive.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Finn ut kvar den private informasjonen din er eksponert og ta kontroll
# Links out to the Monitor site
product-promo-monitor-cta = Få ei gratis skanning
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Oppdag eit nytt lag med anonym surfing og vern.
# Links out to the VPN site
product-promo-vpn-cta = Få { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Bilde
profile-display-name =
    .header = Visingsnamn
profile-primary-email =
    .header = Primær e-postadresse

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Steg { $currentStep } av { $numberOfSteps }.

## Security section of Setting

security-heading = Sikkerheit
security-password =
    .header = Passord
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Oppretta: { $date }
security-not-set = Ikkje innstilt
security-action-create = Opprett
security-set-password = Vel eit passord for å synkronisere og bruke visse kontotryggingsfunksjonar.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Vis nyleg kontoaktivitet
signout-sync-header = Økta har gått ut
signout-sync-session-expired = Noko gjekk diverre gale. Logg ut frå nettlesaren og prøv på nytt.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Økta har gått ut

## SubRow component

tfa-row-backup-codes-title = Reserve-autentiseringskodar
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Ingen kodar tilgjengeleg
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } attståande kode
       *[other] { $numCodesAvailable } attståande kodar
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Lag nye kodar
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Legg til
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dette er den tryggaste gjenopprettingsmetoden dersom du ikkje kan bruke mobiltelefonen din eller autentiseringsapp.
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
tfa-row-backup-phone-delete-title-v2 = Fjern gjenopprettingstelefon
tfa-row-backup-phone-delete-restriction-v2 = Dersom du vil fjerne gjenopprettingstelefonen, legg til reserve-autentiseringskodar eller deaktivere tostegs-autentisering først for å unngå å bli utestengd frå kontoen din.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dette er den enklaste gjenopprettingsmetoden dersom du ikkje kan bruke autentiseringsappen din.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Finn ut meir om SIM-byterisiko
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Oppretta: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Sist brukt: { $lastUsedDate }
passkey-sub-row-delete-title = Slett passnøkkel
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Slett { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Fjern
passkey-delete-modal-heading = Slette passnøkkelen?
passkey-delete-modal-content-v3 = Denne passnøkkelen vil bli fjerna frå kontoen din. Du må logge på med eit passord, ein annan passnøkkel eller ein tilknytt konto.
passkey-delete-modal-cancel-button = Avbryt
passkey-delete-modal-confirm-button = Slett passnøkkel
passkey-delete-success = Passnøkkel sletta
passkey-delete-error = Det oppstod eit problem med å slette passnøkkelen din. Prøv igjen om nokre minutt.
passkey-sub-row-rename-title = Byt namn på passnøkkel
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Gje nytt namn til { $nickname }
passkey-rename-modal-heading = Byt namn på passnøkkel
passkey-rename-modal-description = Skriv inn eit nytt namn for denne passnøkkelen
passkey-rename-input-label = Passnøkkelnamn
passkey-rename-save-button = Lagre
passkey-rename-cancel-button = Avbryt
passkey-rename-error-empty = Skriv inn eit namn for denne passnøkkelen
passkey-rename-error-too-long = Namnet må innehalde færre enn 256 teikn.
passkey-rename-error-invalid = Berre bokstavar, tal, teiknsetting og symbol er lov.
passkey-rename-error-duplicate = Ein passnøkkel med dette namnet finst allereie
passkey-rename-success = Passnøkkel har fått nytt namn
passkey-rename-error = Det oppstod eit problem med å endre namn på passnøkkelen din. Prøv igjen om nokre minutt.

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

passkey-row-header = Passnøklar
passkey-row-enabled = Aktivert
passkey-row-not-set = Ikkje innstilt
passkey-row-action-create = Opprett
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Opprett passnøkkel
passkey-row-description = Gjer innlogging enklare og sikrare ved å bruke telefonen din eller ei anna støtta eining for å få tilgang til kontoen din.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Les meir
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] Du har brukt alle dei { $count } passnøklane. Slett ein passnøkkel for å opprette ein ny.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Du har nådd det maksimale talet på passnøklar.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kontogjenopprettingsnøkkel
rk-enabled = Aktivert
rk-not-set = Ikkje innstilt
rk-action-create = Opprett
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Endre
rk-action-remove = Fjern
rk-key-removed-2 = Gjenopprettingsnøkkel for konto fjerna
rk-cannot-remove-key = Klarte ikkje å fjerne kontogjenopprettingsnøkkelen din.
rk-refresh-key-1 = Oppdater kontogjenopprettingsnøkkel
rk-content-explain = Gjenopprett informasjonen din når du gløymer passordet ditt.
rk-cannot-verify-session-4 = Beklagar, det oppstod eit problem med å stadfeste økta
rk-remove-modal-heading-1 = Fjerne kontogjenopprettingsnøkkel?
rk-remove-modal-content-1 =
    Dersom du tilbakestiller passordet ditt, vil du ikkje kunne bruke
    kontogjenopprettingsnøkkelen for kontoen, for å få tilgang til dataa dine. Du kan ikkje angre denne handlinga.
rk-remove-error-2 = Klarte ikkje å fjerne kontogjenopprettingsnøkkelen din
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Slett kontogjenopprettingsnøkkel

## Secondary email sub-section on main Settings page

se-heading = Sekundær e-postadresse
    .header = Sekundær e-postadresse
se-cannot-refresh-email = Beklagar, det oppstod eit problem med oppdatering av denne e-posten.
se-cannot-resend-code-3 = Beklagar, det oppstod eit problem med å sende stadfestingskoden på nytt
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } er no den primære e-postadressa di
se-set-primary-error-2 = Beklagar, det oppstod eit problem med å endre den primære e-postadressa di
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } er sletta
se-delete-email-error-2 = Beklagar, det oppstod eit problem med å slette denne e-posten
se-verify-session-3 = Du må stadfeste den geldande økta for å utføre denne handlinga
se-verify-session-error-3 = Beklagar, det oppstod eit problem med å stadfeste økta
# Button to remove the secondary email
se-remove-email =
    .title = Fjern e-postadresse
# Button to refresh secondary email status
se-refresh-email =
    .title = Oppdater e-postadresse
se-unverified-2 = ikkje stadfesta
# Badge shown next to a secondary email that is not confirmed yet
se-unverified-3 = Ikkje stadfesta
se-resend-code-2 =
    Stadfesting nødvendig. <button>Send stadfestingskoden på nytt</button>
    viss han ikkje er i innboksen eller søppelpostmappa.
# Button to make secondary email the primary
se-make-primary = Bruk som primær e-postadresse
se-default-content = Få tilgang til kontoen din viss du ikkje kan logge inn med den primære e-postadressa di.
se-content-note-1 =
    Merk: ei sekundær e-postadresse vil ikkje rette opp igjen informasjonen din – du treng 
    ein <a>kontogjenopprettingsnøkkel</a> for det.
# Default value for the secondary email
se-secondary-email-none = Ingen

## Two Step Auth sub-section on Settings main page

tfa-row-header = Tostegs-autentisering
tfa-row-enabled = Aktivert
tfa-row-disabled-status = Avslått
tfa-row-action-add = Legg til
tfa-row-action-disable = Slå av
tfa-row-action-change = Endre
tfa-row-button-refresh =
    .title = Oppdater tostegs-autentisering
tfa-row-cannot-refresh =
    Diverre oppstod det eit problem med å oppdatere
    tostegs-autentisering.
tfa-row-enabled-description = Kontoen din er beskytta av tostegs-autentisering. Du må skrive inn eit eingongspassord frå autentiseringsappen når du loggar inn på { -product-mozilla-account }en din.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Korleis dette vernar kontoen din
tfa-row-disabled-description-v2 = Sikre kontoen din ved å bruke ein tredjeparts autentiseringsapp som eit andre steg for å logge på.
tfa-row-cannot-verify-session-4 = Beklagar, det oppstod eit problem med å stadfeste økta
tfa-row-disable-modal-heading = Deaktivere tostegs-autentisering?
tfa-row-disable-modal-confirm = Slå av
tfa-row-disable-modal-explain-1 =
    Du kan ikkje angre denne handlinga. Du har også
    høve til å <linkExternal>erstatte reserve-autentiseringskodane dine</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Tostegs-autentisering deaktivert
tfa-row-cannot-disable-2 = Klarte ikkje å deaktivere tostegs-autentisering
tfa-row-verify-session-info = Du må stadfeste den noverande økta di for å konfigurere tostegs-verifisering

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Ved å halde fram godtek du følgjande:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Bruksvilkår</termsLink> og <privacyLink>personvernfråsegn</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>tenestevilkår</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernfråsegn</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Ved å halde fram, godtek du <mozillaAccountsTos>tenestevilkåra</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernfråsegna</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Eller
continue-with-google-button = Hald fram med { -brand-google }
continue-with-apple-button = Hald fram med { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Ukjend konto
auth-error-103 = Feil passord
auth-error-105-2 = Ugyldig stadfestingskode
auth-error-110 = Ugyldig token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Du har prøvd for mange gongar. Prøv igjen seinare.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Du har prøvd for mange gongar. Prøv igjen { $retryAfter }.
auth-error-125 = Førespurnaden vart blokkert pga. tryggingsårsaker
auth-error-129-2 = Du skreiv inn eit ugyldig telefonnummer. Kontroller det, og prøv på nytt.
auth-error-138-2 = Ikkje stadfesta økt
auth-error-139 = Sekundær e-postadresse må vere ulik e-postadressa til kontoen din
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Denne e-postadressa er reservert av ein annan konto. Prøv igjen seinare, eller bruk ei annen e-postadresse.
auth-error-155 = TOTP-token ikkje funne
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Fann ikkje reserve-autentiseringskoden
auth-error-159 = Ugyldig kontogjenopprettingsnøkkel
auth-error-183-2 = Ugyldig eller utgått stadfestingskode
auth-error-202 = Funksjonen er ikkje aktivert
auth-error-203 = Systemet utilgjengeleg, prøv igjen seinare
auth-error-206 = Kan ikkje lage passord, passordet er allereie angitt
auth-error-214 = Gjenopprettings-telefonnummeret finst allereie
auth-error-215 = Gjenopprettings-telefonnummeret finst ikkje
auth-error-216 = Grensa for tekstmeldingar er nådd
auth-error-218 = Klarte ikkje å fjerne gjenopprettingstelefonen, manglar reserve-autentiseringskodar.
auth-error-219 = Dette telefonnummeret er registrert med for mange kontoar. Prøv eit anna nummer.
auth-error-224 = Fann ikkje passnøkkel
auth-error-225 = Passnøkkelen er allereie registrert
# "one" means one of the user's existing passkeys, which they can delete in account settings.
auth-error-226-2 = Grensa for antal passnøklar er nådd. Slett ein for å opprette ein ny.
auth-error-227 = Mislykka passnøkkelautentisering
auth-error-228 = Mislykka registrering av passnøkkel
auth-error-233 = For å opprette ein passnøkkel må du konfigurere skjermlås, PIN-kode, fingeravtrykk eller ansiktsgjenkjenning på eininga eller sikkerheitsnøkkelen. Prøv deretter på nytt.
auth-error-238 = Mislykka passnøkkelutfordring
auth-error-239 = Beklagar, vi kunne ikkje slette kontoen din. Prøv på nytt, eller kontakt brukarstøtte viss problemet held fram.
auth-error-240 = Denne kontoen er deaktivert
auth-error-999 = Uventa feil
auth-error-1001 = Innloggingsforsøket avbrote
auth-error-1002 = Økta er slutt. Logg inn for å halde fram.
auth-error-1003 = Lokal lagring eller infokapslar er framleis slått av
auth-error-1008 = Det må vere eit nytt passord
auth-error-1010 = Gyldig passord påkravd
auth-error-1011 = Gyldig e-postadresse påkravd
auth-error-1018 = Stadfestings e-posten din kom i retur. Feil i e-postadressa?
auth-error-1020 = Feil e-postadresse? firefox.com er ikkje ei gyldig e-postteneste
auth-error-1031 = Du må skrive inn alder for å registrere deg
auth-error-1032 = Du må skrive inn ein gyldig alder for å registrere deg
auth-error-1054 = Feil tostegs-autentiseringskode
auth-error-1056 = Ugyldig reserve-autentiseringskode
auth-error-1062 = Ugyldig omdirigering
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Feil e-postadresse? { $domain } er ikkje ei gyldig e-postteneste
auth-error-1066 = E-postmasker kan ikkje brukast til å opprette ein konto.
auth-error-1067 = Feilksriven e-postadresse?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Nummer som sluttar på { $lastFourPhoneNumber }
oauth-error-1000 = Noko gjekk gale. Lat att fana og prøv på nytt.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# Shown as a warning when the user cancels passkey setup, from the page or the browser prompt.
passkey-registration-canceled-v3 = Oppsettet av passnøkkel vart avbrote. Prøv på nytt.
# Shown as a warning when the browser prompt was dismissed, verification failed, or no authenticator was available.
# Also shown as an error when the authenticator stopped responding partway through setup.
passkey-registration-error-try-again = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt.
# Shown as a warning when the account already has passkeys and the browser prompt fails. Some browsers
# report a duplicate passkey and a cancelled prompt the same way, so either may be the cause.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-not-allowed-existing-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Denne passnøkkelen er kanskje allereie registrert.
# Shown as a warning when the browser prompt was left open until it expired.
passkey-registration-error-timeout-v2 = Det oppstod et tidsavbrudd under oppsettet av passnøkkelen. Prøv på nytt.
# Shown before setup starts, when the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-registration-error-not-supported-v3 = Nettlesaren eller eininga di støttar kanskje ikkje passnøklar.
# Link label appended after passkey-registration-error-not-supported-v3, opens a SUMO support article.
passkey-registration-error-not-supported-link = Les meir
# Shown when passkey setup fails and retrying is unlikely to help.
passkey-registration-error-could-not-complete-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen.
# Link label appended after a passkey setup error message, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Les meir
# Shown when this device already holds a passkey for this account.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-invalid-state-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Denne passnøkkelen er allereie registrert.
# Shown when the chosen authenticator (for example, a security key or password manager) can’t meet the passkey requirements.
# "Authenticator" means whatever stores the passkey (a device, security key, or password manager),
# not an authenticator app that generates two-step authentication codes.
passkey-registration-error-constraint-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt med ei anna autentiseringsløysing.
# Heading of the banner shown when passkey sign-in fails or is cancelled.
passkey-authentication-trouble-heading = Klarte ikkje å logge inn med ein passnøkkel
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Prøv på nytt eller bruk ein annan påloggingsmetode.
# Label for the support link in passkey sign-in warning and error messages; opens a SUMO article
# about using passkeys.
passkey-authentication-trouble-link = Slik brukar du passnøklar
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Tidsavbrot ved pålogging med passnøkkel. Prøv på nytt.
# Shown when the user tries to sign in with a passkey and the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-authentication-error-not-supported-v3 = Nettlesaren eller eininga di støttar kanskje ikkje passnøklar.
# Shown when the passkey the user picked no longer exists on their account
# (for example, they deleted it in account settings but it is still on their device).
# "method" means another sign-in option on the page, such as a password.
passkey-authentication-error-not-found-v2 = Passnøkkelen vart ikkje gjenkjend. Prøv å logge inn med ein annan metode.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Du er logga inn på { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-postadresse stadfesta
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Innlogging stadfesta
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Logg inn på denne { -brand-firefox } for å gjere ferdig konfigurasjonen
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Logg inn
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Legg du framleis til einingar? Logg inn på { -brand-firefox } på ei anna eining for å fullføre oppsettet
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Logg inn på { -brand-firefox } på ei anna eining for å fullføre oppsettet
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Vil du ha fanene, bokmerka og passorda dine på ei anna eining?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Kople til ei anna eining
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Ikkje no
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Logg inn på { -brand-firefox } for Android for å fullføre konfigurasjonen
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Logg inn på { -brand-firefox } for iOS for å fullføre konfigurasjonen
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Kople til ei anna eining

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Lokal lagring og infokapslar er påkravd
cookies-disabled-enable-prompt-2 = Slå på infokapslar og lokal lagring i nettlesaren din for å få tilgang til { -product-mozilla-account }en din. Dette vil aktivere funksjonalitet som for til dømes å hugse deg mellom økter.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Prøv igjen
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Les meir
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Infokapslar og lokal lagring er påkravd

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Logg inn eller opprett ein konto
index-header = Skriv inn e-postadressa di
index-sync-header = Hald fram til { -product-mozilla-account }en din
index-sync-subheader = Synkroniser passorda, fanene og bokmerka dine overalt der du brukar { -brand-firefox }.
index-relay-header = Lag eit e-postalias
index-relay-subheader = Skriv inn e-postadressa dit du vill vidaresende e-postmeldingar frå den maskerte e-postadressa di.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Hald fram til { $serviceName }
index-subheader-default = Hald fram til kontoinnstillingar
index-cta = Registrer deg eller logg inn
index-account-info = Ein { -product-mozilla-account } låser også opp tilgang til meir personvern-beskyttande produkt frå { -brand-mozilla }.
index-email-input =
    .label = Skriv inn e-postadressa di
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Kontoen er no sletta
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Dataa vil bli synkroniserte tilbake der du framleis er logga på.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Stadfestings e-posten din kom i retur. Feil i e-postadressa?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Hoppe over passordet neste gong?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Du er innlogga, og synkronisering er på
inline-passwordless-sync-setup-heading = Hoppe over passordet neste gong?
inline-passwordless-sync-setup-description = Bruk denne passnøkkelen for å logge på raskare.
inline-passwordless-sync-setup-enable-button = Slå på passnøkkel
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Slår på…
inline-passwordless-sync-setup-not-now-button = Ikkje no
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Denne passnøkkelen er aktivert for pålogging og synkronisering.
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Stadfestinga med passnøkkelen vart ikkje fullført
inline-passwordless-sync-setup-error-cancelled-description = Stadfest med passnøkkelen din for å sleppe å skrive inn passordet neste gong.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Vi klarte ikkje å aktivere denne passnøkkelen for pålogging og synkronisering. Du må bruke passordet ditt neste gong.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Ops! Vi klarte ikkje å opprette kontogjenopprettingsnøkkelen din. Prøv igjen seinare.
inline-recovery-key-setup-recovery-created = Kontogjenopprettingsnøkkel oppretta
inline-recovery-key-setup-download-header = Sikre kontoen din
inline-recovery-key-setup-download-subheader = Last ned og lagre han no
inline-recovery-key-setup-download-info = Oppbevar denne nøkkelen ein stad du vil hugse - du vil ikkje kunne kome tilbake til denne sida seinare.
inline-recovery-key-setup-hint-header = Tryggingstilråding
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Opprett ein kontogjenopprettingsnøkkel
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Last ned kontogjenopprettingsnøkkelen
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Legg til eit hint for gjenopprettingsnøkkelen
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Vel ein gjenopprettingsmetode
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Lagre reservekodane dine
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Stadfest ein reservekode
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Legg til ein gjenopprettingstelefon
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Stadfest gjenopprettingstelefonen din
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Tostegs-autentisering på

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Avbryt konfigurasjon
inline-totp-setup-continue-button = Hald fram
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Legg til eit lag med sikkerheit til kontoen din ved å krevje autentiseringskodar frå ein av <authenticationAppsLink>desse autentiseringsappane</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Aktiver tostegs-autentisering <span>for å halde fram til kontoinnstillingane</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Aktiver tostegs-autentisering <span>for å halde fram til { $serviceName }</span>
inline-totp-setup-ready-button = Klar
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Skann gautentiseringskoden <span>for å halde fram til { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Skriv inn koden manuelt <span>for å halde fram til { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Skann autentiseringskoden <span>for å halde fram til innstillingar</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Skriv inn koden manuelt <span>for å halde fram til kontoinnstillingar</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Skriv inn den hemmelege nøkkelen i autentiseringsappen din. <toggleToQRButton>Skanne QR-kode i staden?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Skann QR-koden i autentiseringsappen din, og skriv deretter inn autentiseringskoden han gir. <toggleToManualModeButton>Kan du ikkje skanne koden?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Ved fullføring, byrjar han å generere autentiseringskodar som du kan skrive inn.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Autentiseringskode
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Autentiseringskode påkravd
tfa-qr-code-alt = Bruk koden { $code } or å stille inn tostegs-autentisering i støtta appar.
inline-totp-setup-page-title = Tostegs-autentisering
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Set opp tostegs-autentisering
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Kople til autentiseringsappen din

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Fann ikkje sida
page-not-found-description = Fann ikkje sida du ba om. Vi er varsla, og vil fikse lenkene som ikkje fungerer.
page-not-found-home-button = Heim
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Fann ikkje sida

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Logga du nettopp på { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ja, godkjenn eininga
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Viss dette ikkje var deg, <a>endre passordet ditt</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Godkjenn { -brand-firefox }-innlogging

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Eining tilkopla
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Du synkroniserer no med: { $deviceFamily } på { $deviceOS }
pair-auth-complete-sync-benefits-text = No får du tilgang til opne faner, passord og bokmerke på alle einingane dine.
pair-auth-complete-see-tabs-button = Vis faner frå andre einingar
pair-auth-complete-manage-devices-link = Handsam einingar

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Du er klar for å sende nokre faner
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } for { $deviceOS } er tilkopla.
pair-auth-complete-send-tab-benefits = Du kan straks sende opne faner, passord og bokmerke mellom einingar.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Eining tilkopla
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Klar for å sende faner

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Skriv inn autentiseringskoden <span>for å halde fram til kontoinnstillingar</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Skriv inn autentiseringskode <span>for å halde fram til { $serviceName }</span>
auth-totp-instruction = Opne autentiseringsappen din og skriv inn autentiseringskoden du får opp.
auth-totp-input-label = Skriv inn 6-sifra kode
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Stadfest
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Autentiseringskode påkravd
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Kople til med tostegs-autentisering

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Godkjenning er no påkravd <span>frå den andre eininga di</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Godkjenn på den andre eininga di

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Mislykka einingssamankopling
pair-failure-message-v2 = Konfigurasjonen kunne ikkje fullførast. Logg på med e-posten din.
pair-failure-try-again-link = Prøv igjen
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Mislykka einingssamankopling

## Pair index page

pair-sync-header = Synkroniser { -brand-firefox } på telefonen eller nettbrettet ditt
pair-cad-header-v2 = Kople til ei anna eining
pair-already-have-firefox-paragraph = Har du allereie { -brand-firefox } på ein telefon eller eit nettbrett?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synkroniser eininga di
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Eller last ned
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Skann for å laste ned { -brand-firefox } for mobil, eller send deg sjølv ei <linkExternal>nedlastingslenke</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Ikkje no
pair-take-your-data-message = Ta med fanene, bokmerka og passorda dine overalt der du brukar { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Kom i gang
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-kode

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synkroniser { -brand-firefox } eopplevinga di
# Description shown on the choice screen
pair-choice-description = Sjå lagra passord, faner, nettlesarlogg og meir – på alle einingane dine.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Last ned eller opne { -brand-firefox } på eininga du vil sende faner til
# Legend for the radio button fieldset
pair-choice-legend = Vel eit alternativ for å halde fram:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Eg har allereie { -brand-firefox } for mobil
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Start synkroniseringa di no om du allereie har { -brand-firefox } på mobileininga di.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Eg har ikkje { -brand-firefox } for mobil
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Last ned { -brand-firefox } på mobileininga di, og start deretter synkroniseringa.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Hald fram
# Success banner shown after signing in
pair-signed-in-successfully = Innlogga!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Konto opretta. Du synkroniserer no.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Passord laga. Du synkroniserer no.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Last ned { -brand-firefox } for mobil
# Description for the download screen
pair-download-description = For å synkronisere { -brand-firefox } på telefonen eller nettbrettet ditt, må du først laste ned { -brand-firefox } for mobil. Slik gjer du det:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Steg { $stepNumber }</b>: Last ned { -brand-firefox } ved å skanne denne QR-koden med kameraet på mobileininga di:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Steg { $stepNumber }</b>: Vel «Hald fram til synkroniseringe» for å synkronisere { -brand-firefox }-opplevinga på mobileininga di.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Hald fram til synkronisering
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Kople til ei anna eining
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Send faner til ei anna eining
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Last ned { -brand-firefox } for mobil

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Eining tilkopla
pair-success-message-2 = Paring vellykka.
pair-success-tab-close-message = Denne fana vil bli attlaten automatisk av { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Eining tilkopla

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Stadfest paring <span>for { $email }</span>
pair-supp-allow-confirm-button = Stadfest paring
pair-supp-allow-cancel-link = Avbryt
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Stadfest paring

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Godkjenning er no påkravd <span>frå den andre eininga di</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Godkjenn på den andre eininga di

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Paring via ein app
pair-unsupported-message = Brukte du systemkameraet? Du må pare med ein { -brand-firefox }-app.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ops! Det ser ut som om du ikkje brukar { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Byt til { -brand-firefox } og opne denne sida for å kople til ei anna eining.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ops! Det ser ut som om du ikkje brukar { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Kople mobileininga di til { -product-mozilla-account }en din
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Opne { -brand-firefox } på datamaskina di, gå til <b>firefox.com/pair</b>, og følg instruksjonane på skjermen for å kople til mobileininga di.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Les meir
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ops! Noko gjekk gale.
pair-unsupported-desktop-firefox-fallback-message-v2 = Lat att denne fana og prøv på nytt.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } påkravd
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Paring via ein app
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Kople til mobileininga di
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Noko gjekk gale

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Godkjenne innlogging?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ja, godkjenn innlogging
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Ikkje deg? <changePassword>Endre passordet ditt</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Godkjenn innlogging

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Hald fram på mobileininga di
pair2-authority-continue-on-mobile-description = Følg stega på telefonen eller nettbrettet ditt.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Avbryt
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Hald fram på mobileininga di

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Opne { -brand-firefox } for å synkronisere
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = For å konfigurere synkronisering på tvers av einingar, opne { -brand-firefox } på denne eininga og gå til <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Last ned { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Opne { -brand-firefox } for å synkronisere

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Skann for å kople til mobileininga di
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Skann QR-koden med telefonen eller nettbrettet for å synkronisere bokmerka, fanene og meir i { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-kode for å kople til mobileininga di
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Andre måtar å logge inn på
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Hopp over no
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Skann for å kople til mobileininga di

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Eininga di er tilkopla
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Synkronisering er i gang. Det kan ta litt tid før dei synkroniserte dataa dine visest. Du kan gjerne halde fram med å surfe.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Handsam synkroniseringsinnstillingar
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Eining tilkopla

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Vil du framleis kople til ei eining?
pair2-authority-timeout-and-cancel-timeout-description = Det ser ut til at det oppstod eit tidsavbrot. Prøv på nytt om du framleis vil kople til mobileininga di og synkronisere { -brand-firefox }-dataa dine.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Annulert
pair2-authority-timeout-and-cancel-canceled-description = Viss du ombestemmer deg eller vil kople til ei anna eining, kan du prøve på nytt.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Prøv igjen
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Synkroniseringsinnstillingar
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Tilkoplinga fekk tidsavbrot
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Paring avbroten

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Eit siste steg for å synkronisere
pair2-supplicant-approve-sign-in-instruction = Godkjenn innlogginga på datamaskina di.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Avbryt
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Eit siste steg for å synkronisere

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Kople denne eininga til kontoen din?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Kople til
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Avbryt
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Kople til denne eininga

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Opne { -brand-firefox } på denne eininga
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Last ned { -brand-firefox } for å synkronisere bokmerke, historikk og meir på tvers av einingar.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Hald fram i { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Opnar { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Last ned { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Eg har allereie { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Les meir
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Opne { -brand-firefox } på denne eininga

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Fullfør samankoplinga i appen

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = For å kople til ei eining
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Opne { -brand-firefox } på datamaskina, gå til <b>firefox.com/pair</b> og følg instruksjonane på skjermen for å kople til denne mobileininga.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Les meir
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Klar for å skanne

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Eininga di er tilkopla
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Synkronisering er i gang. Det kan ta litt tid før dei synkroniserte dataa dine visest. Du kan gjerne halde fram med å surfe.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Eining tilkopla

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Det ser ut til at det oppstod eit tidsavbrot
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = For å kople til mobileininga di og synkronisere { -brand-firefox }-dataa dine, gå til <b>firefox.com/pair</b> på datamaskina di.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Annulert
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = For å kople til ei eining når som helst, gå til <b>firefox.com/pair</b> på datamaskina di.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Denne eininga er allereie logga inn
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = For å kople til kontoen din på datamaskina må du logge ut av { -brand-firefox } på denne eininga og deretter gå til <b>firefox.com/pair</b> på datamaskina for å fullføre innlogginga.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Tilkoplinga fekk tidsavbrot
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Paring avbroten
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Eininga er allereie innlogga

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } ønskjer tilgang til:
permissions-label-email = E-postadresse
permissions-label-display-name = Visingsnamn
permissions-label-avatar = Kontobilde
permissions-continue-button = Hald fram
permissions-cancel-button = Avbryt
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Gå gjennom løyve

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Endre passordet ditt
force-password-change-info = Vi oppdaga mistenkjeleg åtferd på { -product-mozilla-account } din. Lag eit nytt passord for å verne kontoen din. Du brukar dette passordet for å logge deg på alle { -product-mozilla-account }tenestene dine.
force-password-change-data-info = Synkronisert historikk, bokmerke, innloggingar og andre personlege data vil ikkje gå tapt.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Endre passordet ditt

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } stadfesta
service-welcome-signin-success-banner = Innlogga!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Neste: Slå på VPN
service-welcome-vpn-description = Eitt steg til for å forbetre personvernet til nettlesaren. Gå til det opne panelet og slå det på.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Slå på VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Lag passord for å synkronisere
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Dette krypterer dataa dine. Det kan ikkje vere det same som passordet på { -brand-google }- eller { -brand-apple }-kontoen din.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Dette passordet krypterer dei synkroniserte dataa dine og held dei sikre.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Lag eit passord for å synkronisere

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Vent litt, du vert omdirigert til den autoriserte applikasjonen.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Skriv inn kontogjenopprettingsnøkkelen din
account-recovery-confirm-key-instruction = Denne nøkkelen gjenopprettar dei krypterte nettlesardataa dine, til dømes passord og bokmerke, frå { -brand-firefox }-serverar.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Skriv inn den 32-sifra kontogjenopprettingsnøkkelen din
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Lagringstipset ditt er:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Hald fram
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Finn du ikkje kontogjenopprettingsnøkkelen din?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Nullstill passord med gjenopprettingsnøkkel

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Lag eit nytt passord
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Passord innstilt
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Det oppstod ein feil under innstilling av passordet ditt.
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Bruk kontogjenopprettingsnøkkelen
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Passordet er tilbakestilt.
reset-password-complete-banner-message = Ikkje gløym å generere ein ny kontogjenopprettingsnøkkel frå { -product-mozilla-account }-innstillingane for å hindre framtidige påloggingsproblem.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Lag eit nytt passord
confirm-backup-code-reset-password-input-label = Skriv inn 10-sifra kode
confirm-backup-code-reset-password-confirm-button = Stadfest
confirm-backup-code-reset-password-subheader = Skriv inn reserve-autentiseringskode
confirm-backup-code-reset-password-instruction = Skriv inn ein av eingongskodane du lagra då du konfigurerte tostegs-autentisering
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Er du sperra ute?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Nullstill passordet med ein reservekode

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Sjekk e-posten din
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Vi har sendt ein stadfestingskode til <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Skriv inn 8-sifra kode innan 10 minutt
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Hald fram
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Send koden på nytt
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Bruk ein annan konto
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Sjekk e-posten din for å tilbakestille passordet ditt

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Tilbakestill passord
confirm-totp-reset-password-subheader-v2 = Skriv inn tostegs-autentiseringskode
confirm-totp-reset-password-instruction-v2 = Sjekk <strong>autentiseringsappen</strong> for å tilbakestille passordet ditt.
confirm-totp-reset-password-trouble-code = Har du poblem med å taste inn koden?
confirm-totp-reset-password-confirm-button = Stadfest
confirm-totp-reset-password-input-label-v2 = Skriv inn 6-sifra kode
confirm-totp-reset-password-use-different-account = Bruk ein annan konto
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Tilbakestill passord med tostegs-autentisering

## ResetPassword start page

password-reset-flow-heading = Tilbakestill passordet ditt
password-reset-forgot-heading = Gløymt passordet ditt?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Prøv å logge inn med { -brand-google }, { -brand-apple } eller ein passnøkkel i staden.</signInLink> Eller skriv inn e-postadressa di, så sender vi deg ein kode for å tilbakestille passordet.
password-reset-email-input =
    .label = Skriv inn e-postadressa di
password-reset-submit-button-2 = Hald fram
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Tilbakestilling av passordet ditt kan påverke om du kan gjenopprette synkroniserte nettlesardata. <learnMoreLink>Les meir</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Tilbakestill passord

## ResetPasswordConfirmed

reset-password-complete-header = Passordet ditt er tilbakestilt
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Hald fram til { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Tilbakestilling av passord fullført

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Tilbakestill passord
password-reset-recovery-method-subheader = Vel ein gjenopprettingsmetode
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = La oss forsikre oss om at det er du som brukar gjenopprettingsmetodane dine.
password-reset-recovery-method-phone = Gjenopprettingstelefon
password-reset-recovery-method-code = Reserve-autentiseringskodar
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode er att
       *[other] { $numBackupCodes } kodar er att
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
password-reset-recovery-method-send-code-error-description = Prøv igjen seinare eller bruk reserve-autentiseringskodane dine.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Tilbakestill passord med ein gjenopprettingsmetode

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Tilbakestill passord
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Skriv inn gjenopprettingskode
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Ein 6-sifra kode vart send til telefonnummeret som sluttar på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden går ut etter 5 minutt. Ikkje del denne koden med nokon.
reset-password-recovery-phone-input-label = Skriv inn 6-sifra kode
reset-password-recovery-phone-code-submit-button = Stadfest
reset-password-recovery-phone-resend-code-button = Send koden på nytt
reset-password-recovery-phone-resend-success = Kode sendt
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Er du sperra ute?
reset-password-recovery-phone-send-code-error-heading = Det oppstod eit problem med å sende ein kode
reset-password-recovery-phone-code-verification-error-heading = Det oppstod eit problem med å stadfeste koden din
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Prøv igjen seinare.
reset-password-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utgått.
reset-password-recovery-phone-invalid-code-error-link = Vil du bruke reserve-autentiseringskodar i staden?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Tilbakestill passord med gjenopprettingstelefon
reset-password-with-recovery-key-verified-page-title = Passordet er tilbakestilt
reset-password-complete-new-password-saved = Nytt passord lagra!
reset-password-complete-recovery-key-created = Ny kontogjenopprettingsnøkkel oppretta. Last ned og lagre han no.
reset-password-complete-recovery-key-download-info =
    Denne nøkkelen er viktig for
    datagjenoppretting viss du gløymer passordet ditt. <b>Last ned og lagre han sikkert
    no, sidan du ikkje vil få tilgang til denne sida igjen seinare.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Legg til eit hint for gjenopprettingsnøkkelen

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Feil 500
server-error-description = Oi då, noko gjekk gale. Vi har fått beskjed om problemet og skal jobbe med å løyse det.
server-error-home-button = Heim
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Serverfeil

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Feil:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Validerer innlogging…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Stadfestingsfeil
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Stadfestingslenka har gått ut
signin-link-expired-message-2 = Lenka du klikka på har gått ut, eller er allereie brukt.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Feil ved stadfesting av innlogging
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Stadfestar innlogging

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Skriv inn passordet ditt
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Logg inn
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Vel ein innloggingsmetode
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Skriv inn passordet ditt <span>for { -product-mozilla-account }en din</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Start synkronisering
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Hald fram til { $serviceName }
signin-subheader-without-logo-default = Hald fram til kontoinnstillingar
signin-button = Logg inn
signin-header = Logg inn
signin-use-a-different-account-link = Bruk ein annan konto
signin-forgot-password-link = Gløymt passordet?
signin-password-button-label = Passord
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
signin-code-expired-error = Koden har gått ut. Logg inn på nytt.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Noko gjekk gale. Logg inn på nytt.
signin-account-locked-banner-heading = Tilbakestill passord
signin-account-locked-banner-description = Vi låste kontoen din for å verne han mot mistenkjeleg aktivitet.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Tilbakestill passord for å logge inn

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Lenka du trykte på manglar nokre teikn, og kan ha blitt skada av e-postklienten. Kopier adressa nøye, og prøv på nytt.
report-signin-header = Rapportere uautorisert inloggning?
report-signin-body = Du har fått e-post om forsøk på å få tillgang til kontoen din. Vil du rapportere denne aktiviteten som mistenkjeleg?
report-signin-submit-button = Rapporter aktivitet
report-signin-support-link = Kvifor skjer dette?
report-signin-error = Beklagar, det oppstod eit problem med å sende inn rapporten.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Rapporter uautorisert innlogging
signin-bounced-header = Beklagar. Vi har låst kontoen din.
# $email (string) - The user's email.
signin-bounced-message = E-poststadfestinga vi sende til { $email } kom i retur, og vi låste kontoen din for å verne { -brand-firefox }-dataa dine.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Dersom dette er en gyldig e-postadresse, <linkExternal>gi oss beskjed</linkExternal>, så kan vi hjelpe deg med å låse opp kontoen din.
signin-bounced-create-new-account = Har du ikkje lenger denne e-postadressa? Lag ein ny konto
back = Tilbake
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Konto låst

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Fullfør innlogginga
signin-passkey-fallback-heading = Skriv inn passordet ditt for å synkronisere
signin-passkey-fallback-body = For å halde dataa dine trygge, må du oppgi passordet ditt når du brukar denne passnøkkelen.
signin-passkey-fallback-password-label = Passord
signin-passkey-fallback-continue = Hald fram
signin-passkey-fallback-forgot-password-link = Gløymt passordet?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Passord trengst på denne eininga
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Denne nettlesaren eller eininga kan ikkje bruke passnøkkelen din til å logge på for å synkronisere på eiga hand.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Passnøkkelen din kunne ikkje låse opp synkroniseringa
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Noko gjekk gale, så du treng passordet ditt denne gongen.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Les meir
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Skriv inn passordet ditt for å synkronisere

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Skriv inn stadfestingskode
signin-passwordless-code-subheading = Innlogginga går raskt om du brukar denne koden.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationMinutes } minutt.
       *[other] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationMinutes } minutt.
    }
signin-passwordless-code-input-label-v2 = Skriv inn 6-sifra kode
signin-passwordless-code-confirm-button = Stadfest
signin-passwordless-code-required-error = Stadfestingskode påkravd
signin-passwordless-code-expired = Har koden gått ut?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
signin-passwordless-code-resend-link = Send ny kode på e-post.
signin-passwordless-code-resend-error = Noko gjekk gale. Klarte ikkje å sende ein ny kode.
signin-passwordless-code-other-account-link = Bruk ein annan konto

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registreringa går raskt om du brukar denne koden.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Tostegs-autentisering er aktivert på kontoen din. Logg inn med passordet ditt.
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
signin-recovery-method-subheader = Vel ein gjenopprettingsmetode
signin-recovery-method-details = La oss forsikre oss om at det er du som brukar gjenopprettingsmetodane dine.
signin-recovery-method-phone = Gjenopprettingstelefon
signin-recovery-method-code-v2 = Reserve-autentiseringskodar
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes }-kode er att
       *[other] { $numBackupCodes }-kodar er att
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
signin-recovery-method-send-code-error-description = Prøv igjen seinare eller bruk reserve-autentiseringskodane dine.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Logg på med ein gjenopprettingsmetode

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Logg inn
signin-recovery-code-sub-heading = Skriv inn reserve-autentiseringskode
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Skriv inn ein av eingongskodane du lagra då du sette opp tostegs-autentisering.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Skriv inn 10-sifra kode
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Stadfest
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Bruk gjenopprettingstelefon
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Er du sperra ute?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Reserve-autentiseringskode påkravd
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
signin-recovery-code-use-phone-failure-description = Prøv igjen seinare.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Logg inn med ein reservekode

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Logg inn
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Skriv inn gjenopprettingskode
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Ein 6-sifra kode vart send til telefonnummeret som sluttar på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden går ut etter 5 minutt. Ikkje del denne koden med nokon.
signin-recovery-phone-input-label = Skriv inn 6-sifra kode
signin-recovery-phone-code-submit-button = Stadfest
signin-recovery-phone-resend-code-button = Send koden på nytt
signin-recovery-phone-resend-success = Kode sendt
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Er du sperra ute?
signin-recovery-phone-send-code-error-heading = Det oppstod eit problem med å sende ein kode
signin-recovery-phone-code-verification-error-heading = Det oppstod eit problem med å stadfeste koden din
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Prøv igjen seinare.
signin-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utgått.
signin-recovery-phone-invalid-code-error-link = Vil du bruke reserve-godkjenningskodar i staden?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Inlogga. Avgrensingar kan gjelde om du brukar gjenopprettingstelefonen din igjen.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Logg på med gjenopprettingstelefon

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Takk før vaktsemda di
signin-reported-message = Teamet vårt er varsla. Rapportar som denne hjelper oss med å avverja inntrengarar.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Innlogging rapportert

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Skriv inn stadfestingskode<span> for { -product-mozilla-account }en din</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Skriv inn koden som vart sendt til <email>{ $email }</email>, innan 5 minutt.
signin-token-code-input-label-v2 = Skriv inn 6-sifra kode
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Stadfest
signin-token-code-code-expired = Har koden gått ut?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Send ny kode på e-post.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Stadfestingskode påkravd
signin-token-code-resend-error = Noko gjekk gale. Klarte ikkje å sende ein ny kode.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Stadfest innlogging med e-postkode

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Logg inn
signin-totp-code-subheader-v2 = Skriv inn tostegs-autentiseringskode
signin-totp-code-instruction-v4 = Sjekk <strong>autentiseringsappen</strong> for å stadfeste innlogginga.
signin-totp-code-input-label-v4 = Skriv inn 6-sifra kode
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Kvifor vert du beden om å autentisere deg?
signin-totp-code-aal-banner-content = Du har konfigurert tostegs-autentisering på kontoen din, men har ikkje logga på med ein kode på denne eininga enno.
signin-totp-code-aal-sign-out = Logg ut på denne eininga
signin-totp-code-aal-sign-out-error = Beklagar, det oppstod eit problem med å logge deg ut
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Stadfest
signin-totp-code-other-account-link = Bruk ein annan konto
signin-totp-code-recovery-code-link = Har du poblem med å taste inn koden?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Autentiseringskode påkravd
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Logg inn med tostegs-autentisering

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Godkjenn denne innlogginga
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Sjekk e-posten din for godkjenningskoden sendt til { $email }.
signin-unblock-code-input = Skriv inn godkjenningskode
signin-unblock-submit-button = Hald fram
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Godkjenningskode påkravd
signin-unblock-code-incorrect-length = Godkjenningskoden må innehalde 8 teikn
signin-unblock-code-incorrect-format-2 = Godkjenningskoden kan berre innehalde bokstavar og/eller tal
signin-unblock-resend-code-button = Ikkje i innboksen eller søppelpost-mappa? Send på nytt
signin-unblock-support-link = Kvifor skjer dette?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Godkjenn denne innlogginga

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Stadfest e-postadressa di
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Skriv inn stadfestingskode <span>for { -product-mozilla-account }-en din</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Skriv inn koden som vart sendt til <email>{ $email }</email>, innan 5 minutt.
confirm-signup-code-input-label = Skriv inn 6-sifra kode
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Stadfest
confirm-signup-code-sync-button = Start synkronisering
confirm-signup-code-code-expired = Har koden gått ut?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Send ny kode på e-post.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
confirm-signup-code-success-alert = Kontoen er stadfesta
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Stadfestingskode er påkravd
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Lag passord
signup-relay-info = Eit passord er nødvendig for å sikkert administrere dei maskerte e-postane dine og få tilgang til tryggingsverktøya til { -brand-mozilla }.
signup-sync-info = Synkroniser passorda, bokmerka, og meir, overalt der du brukar { -brand-firefox }.
signup-sync-info-with-payment = Synkroniser passorda, betalingsmetodar, bokmerka, og meir, overalt der du brukar { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Endre e-post
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Opprett kontoen din

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synkronisering er slått på
signup-confirmed-sync-success-banner = { -product-mozilla-account } stadfesta
signup-confirmed-sync-button = Start nettlesinga
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Passorda dine, betalingsmetodane, adressene, bokmerka, historikken din, og meir, kan synkroniserast overalt der du brukar { -brand-firefox }.
signup-confirmed-sync-description-v2 = Passorda, adressene, bokmerka, historikken, og meir, kan synkroniserast overalt der du brukar { -brand-firefox }.
signup-confirmed-sync-add-device-link = Legg til ei anna eining
signup-confirmed-sync-manage-sync-button = Handsam synkronisering
signup-confirmed-sync-set-password-success-banner = Synkroniseringspassord laga
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synkronisering er slått på

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox }-oppdatering påkravd
update-firefox-description = { -product-mozilla-account }en din brukar funksjonar som ikkje blir støtta versjonen din av { -brand-firefox }. Last ned og installer den nyaste versjonen av { -brand-firefox } for å halde fram.
update-firefox-download-button = Last ned den nyaste versjonen
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox }-oppdatering påkravd
