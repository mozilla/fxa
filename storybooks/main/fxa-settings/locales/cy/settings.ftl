# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Anfonwyd cod newydd i'ch e-bost.
resend-link-success-banner-heading = Anfonwyd dolen newydd i'ch e-bost.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Ychwanegu { $accountsEmail } i'ch cysylltiadau i sicrhau anfon llwyddiannus.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Nôl
button-back-title = Nôl

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Llwytho i lawr a pharhau
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Mae'n ddrwg gennym, roedd problem wrth lwytho allwedd adfer eich cyfrif.

## ButtonPasskeySignin

button-passkey-signin = Mewngofnodwch gyda chyfrinallwedd
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Wrthi'n mewngofnodi'n ddiogel…

## Dark mode toggle

dark-mode-toggle-light = Golau
dark-mode-toggle-dark = Tywyll
dark-mode-toggle-system = System
dark-mode-toggle-label = Toglo thema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Wedi eu llwytho i lawr
datablock-copy =
    .message = Copïwyd
datablock-print =
    .message = Argraffwyd

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [zero] Codau wedi eu copïo
        [one] Cod wedi'i gopïo
        [two] God wedi'u copïo
        [few] Chod wedi'u copïo
        [many] Chod wedi'u copïo
       *[other] Cod wedi'u copïo
    }
datablock-download-success =
    { $count ->
        [zero] Codau wedi'u llwytho i lawr
        [one] Cod wedi'i lwytho i lawr
        [two] God wedi'u llwytho i lawr
        [few] Chod wedi'u llwytho i lawr
        [many] Chod wedi'u llwytho i lawr
       *[other] Cod wedi'u llwytho i lawr
    }
datablock-print-success =
    { $count ->
        [zero] Codau wedi'u hargraffu
        [one] Cod wedi'i argraffu
        [two] God wedi'u hargraffu
        [few] Chod wedi'u hargraffu
        [many] Chod wedi'u hargraffu
       *[other] Cod wedi'u hargraffu
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Copïwyd

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (amcan)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (amcan)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (amcan)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (amcan)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Lleoliad anhysbys
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } ar { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } ar { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Cyfeiriad IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Cael { -brand-firefox } lle bynnag rydych chi
firefox-promo-banner-mobile-description = Cydweddu eich tabiau, nodau tudalen, a chyfrineiriau ar draws eich dyfeisiau. Hefyd, mae popeth yn aros wedi'i amgryptio'n ddiogel.
firefox-promo-banner-mobile-cta = Cysylltu dyfais
firefox-promo-banner-switch-heading = Cyflym i newid. Hawdd i ymgartrefu.
firefox-promo-banner-switch-description = Pan fyddwch yn newid i { -brand-firefox }, gallwch ddod â'ch nodau tudalen, cyfrineiriau, hanes a mwy er mwyn i chi allu pori heb golli dim.
firefox-promo-banner-switch-cta = Newid i { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Troedyn
# Link to the Mozilla accounts help site
footer-help-link = Cymorth
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Iaith a thema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Iaith
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Thema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Thema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Cyfrinair
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Ailadrodd y cyfrinair
form-password-with-inline-criteria-signup-submit-button = Creu cyfrif
form-password-with-inline-criteria-reset-new-password =
    .label = Cyfrinair newydd
form-password-with-inline-criteria-confirm-password =
    .label = Cadarnhau'r cyfrinair
form-password-with-inline-criteria-reset-submit-button = Creu cyfrinair newydd
form-password-with-inline-criteria-old-password-label =
    .label = Hen gyfrinair
form-password-with-inline-criteria-change-password-submit-button = Newid cyfrinair
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Cyfrinair
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Ailadrodd y cyfrinair
form-password-with-inline-criteria-set-password-submit-button = Cychwyn cydweddu
form-password-with-inline-criteria-match-error = Nid yw'r cyfrineiriau'n cydweddu
form-password-with-inline-criteria-sr-too-short-message = Rhaid i'r cyfrinair gynnwys o leiaf 8 nod.
form-password-with-inline-criteria-sr-not-email-message = Peidiwch â chynnwys eich cyfeiriad e-bost yn eich cyfrinair.
form-password-with-inline-criteria-sr-not-common-message = Peidiwch â defnyddio cyfrinair cyffredin
form-password-with-inline-criteria-sr-requirements-met = Mae'r cyfrinair a gofnodwyd yn parchu'r holl ofynion cyfrinair.
form-password-with-inline-criteria-sr-passwords-match = Mae'r cyfrineiriau a roddwyd yn cydweddu.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Mae angen llanw'r maes hwn

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Rhowch cod { $codeLength }-digid i barhau
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Rhowch cod { $codeLength }-nod i barhau
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Allwedd adfer cyfrif { -brand-firefox }
get-data-trio-title-backup-verification-codes = Codau dilysu wrth gefn
get-data-trio-download-2 =
    .aria-label = Llwytho i Lawr
    .title = Llwytho i Lawr
get-data-trio-copy-2 =
    .aria-label = Copïo
    .title = Copïo
get-data-trio-print-2 =
    .aria-label = Argraffu
    .title = Argraffu

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Rhybudd
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Sylw
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Rhybudd
authenticator-app-aria-label =
    .aria-label = Cais Dilysydd
backup-codes-icon-aria-label-v2 =
    .aria-label = Codau dilysu wrth gefn wedi'u galluogi
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Analluogwyd y codau dilysu wrth gefn
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS adfer wedi'i alluogi
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS adfer wedi'i analluogi
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Baner Canada
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Gwiro
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Llwyddiant
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Galluogwyd
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Cwplws i'r dde
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Cau neges
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Cod
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Golygu
error-icon-aria-label =
    .aria-label = Gwall
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Manylion
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Baner yr Unol Daleithiau
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Yn llwytho
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Cyfrinallwedd
hearts-broken-image-aria-label =
    .aria-label = Cyfrifiadur a ffôn symudol a delwedd o galon wedi torri ar bob un
hearts-verified-image-aria-label =
    .aria-label = Cyfrifiadur a ffôn symudol a thabled gyda chalon yn curo ar bob un
signin-recovery-code-image-description =
    .aria-label = Dogfen sy'n cynnwys testun cudd.
signin-totp-code-image-label =
    .aria-label = Dyfais gyda chod 6 digid cudd.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Darlun i gynrychioli allwedd adfer cyfrif.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Darlun i gynrychioli allwedd adfer cyfrif.
password-image-aria-label =
    .aria-label = Darlun i gynrychioli teipio cyfrinair.
lightbulb-aria-label =
    .aria-label = Darlun i gynrychioli creu awgrym storio.
email-code-image-aria-label =
    .aria-label = Darlun i gynrychioli e-bost sy'n cynnwys cod.
recovery-phone-image-description =
    .aria-label = Dyfais symudol sy'n derbyn cod trwy neges destun.
recovery-phone-code-image-description =
    .aria-label = Cod wedi'i dderbyn ar ddyfais symudol.
backup-recovery-phone-image-aria-label =
    .aria-label = Dyfais symudol gyda galluoedd neges destun SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Sgrin dyfais gyda chodau
sync-clouds-image-aria-label =
    .aria-label = Cymylau gydag eicon cydweddu
confetti-falling-image-aria-label =
    .aria-label = Animeiddiad conffeti'n disgyn
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Ffenestr { -brand-firefox } gyda bathodyn crwn yn dangos marc gwirio gwyrdd a “VPN,” yn dangos bod y VPN yn weithredol.
sync-devices-image-aria-label =
    .aria-label = Ffenestr porwr bwrdd gwaith a ffôn symudol, y ddau yn cydweddu, gyda'r masgot { -brand-firefox } wrth eu hochr
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Darlun i gynrychioli newid cyfrinair llwyddiannus.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Rydych wedi mewngofnodi i { -brand-firefox }
inline-recovery-key-setup-create-header = Diogelwch eich cyfrif
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Oes gennych chi funud i ddiogelu eich data?
inline-recovery-key-setup-info = Crëwch allwedd adfer cyfrif fel y gallwch adfer eich data cydweddu pori os byddwch byth yn anghofio eich cyfrinair.
inline-recovery-key-setup-start-button = Crëwch allwedd adfer cyfrif
inline-recovery-key-setup-later-button = Ei wneud yn nes ymlaen

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Cuddio cyfrinair
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Dangos cyfrinair
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Mae'ch cyfrinair i'w weld ar y sgrin ar hyn o bryd.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Mae'ch cyfrinair wedi'i guddio ar hyn o bryd.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Mae'ch cyfrinair nawr yn weladwy ar y sgrin.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Mae eich cyfrinair nawr wedi'i guddio.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Dewis gwlad
input-phone-number-enter-number = Rhowch rif ffôn
input-phone-number-country-united-states = Yr Unol Daleithiau
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Mae dolen ailosod y cyfrinair wedi ei difrodi
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Mae'r ddolen cadarnhad wedi'i difrodi
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Mae'r ddolen wedi ei difrodi
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Dolen adrodd wedi'i difrodi
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Mae nodau ar goll yn y ddolen rydych newydd ei chlicio ac efallai wedi ei dorri gan eich rhaglen e-bost. Copïwch y cyfeiriad yn ofalus a cheisiwch eto.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Derbyn dolen newydd

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Yn cofio eich cyfrinair?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Oes gennych chi gyfrinallwedd neu'n cofio'ch cyfrinair?
# link navigates to the sign in page
remember-password-signin-link = Mewngofnodi

## Locale Toggle Component

locale-toggle-select-label = Dewiswch iaith
locale-toggle-browser-default = Rhagosodiad y porwr
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Cais Gwael
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Cais gwael

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Gorffen paru yn yr ap
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Cau'r dudalen hon
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tapiwch y <b>dewislen ap</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Mewngofnodwch</b>, yna sganiwch y cod
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Dysgu rhagor

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Dewiswch gyfrinair cryf nad ydych wedi'i ddefnyddio ar wefannau eraill. Gwnewch yn siŵr ei fod yn bodloni'r gofynion diogelwch:
password-strength-short-instruction = Dewiswch gyfrinair cryf:
password-strength-inline-min-length = O leiaf 8 nod
password-strength-inline-not-email = Nid eich cyfeiriad e-bost
password-strength-inline-not-common = Nid cyfrinair sy'n cael ei ddefnyddio'n gyffredin
password-strength-inline-confirmed-must-match = Cadarnhad ei fod yn cydweddu â'r cyfrinair newydd
password-strength-inline-passwords-match = Mae'r cyfrineiriau'n cyfateb

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Eich ffôn. Eich rheolau.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Ailgychwyn o le roeddech chi, lle bynnag rydych chi'n mynd
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Eich tabiau a mwy, yn barod ar eich ffôn
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Y porwr rydych chi'n ymddiried ynddo, ar eich ffôn
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Yr un { -brand-firefox }. Sgrin wahanol.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Dylai eich preifatrwydd ddim stopio yma
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Cadwch fwy o'ch pori i chi'ch hun
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Gallai eich ffôn ddefnyddio ychydig llai o'i darfu
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Cymerwch ffordd dawelach i bori gyda chi
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Sganiwch i lwytho ap symudol i lawr
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Cod QR i llwytho ap symudol { -brand-firefox } i lawr. Gosodwch gamera eich ffôn ar gornel dde isaf eich sgrin i'w sganio.

## Notification Promo Banner component

account-recovery-notification-cta = Crëwch
account-recovery-notification-header-value = Peidiwch â cholli'ch data os byddwch yn anghofio eich cyfrinair
account-recovery-notification-header-description = Crëwch allwedd adfer cyfrif fel y gallwch adfer eich data cydweddu pori os byddwch byth yn anghofio eich cyfrinair.
recovery-phone-promo-cta = Ychwanegu ffôn adfer
recovery-phone-promo-heading = Ychwanegwch amddiffyniad ychwanegol i'ch cyfrif gyda ffôn adfer
recovery-phone-promo-description = Nawr gallwch chi fewngofnodi gyda chyfrinair un-tro trwy SMS os na allwch ddefnyddio'ch ap dilysu dau gam.
recovery-phone-promo-info-link = Dysgwch fwy am adfer a risg o gyfnewid SIM
promo-banner-dismiss-button =
    .aria-label = Cau'r faner

## Ready component

ready-complete-set-up-instruction = Cwblhewch y gosod drwy roi eich cyfrinair ar eich dyfeisiau { -brand-firefox } eraill.
manage-your-account-button = Rheoli eich cyfrif
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Rydych nawr yn barod i ddefnyddio { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Rydych chi nawr yn barod i ddefnyddio gosodiadau cyfrif
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Mae eich cyfrif yn barod!
ready-continue = Parhau
sign-in-complete-header = Mewngofnodi wedi ei gadarnhau
sign-up-complete-header = Cyfrif wedi'i gadarnhau
primary-email-verified-header = Prif e-bost wedi'i gadarnhau
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Mewngofnodi wedi ei gadarnhau
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Cyfrif wedi'i gadarnhau
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Prif e-bost wedi'i gadarnhau

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Lleoedd i gadw'ch allwedd:
flow-recovery-key-download-storage-ideas-folder-v2 = Ffolder ar ddyfais ddiogel
flow-recovery-key-download-storage-ideas-cloud = Storfa cwmwl dibynadwy
flow-recovery-key-download-storage-ideas-print-v2 = Copi ffisegol wedi'i argraffu
flow-recovery-key-download-storage-ideas-pwd-manager = Rheolwr cyfrineiriau

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Ychwanegwch awgrym i'ch helpu i ddod o hyd i'ch allwedd
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Dylai'r awgrym hwn eich helpu i gofio ble rydych wedi storio allwedd adfer eich cyfrif. Gallwn ei ddangos i chi yn ystod ailosod y cyfrinair i adennill eich data.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Rhowch awgrym (dewisol)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Gorffen
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Rhaid i'r awgrym gynnwys llai na 255 nod.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Ni all yr awgrym gynnwys nodau unicode anniogel. Dim ond llythrennau, rhifau, atalnodau a symbolau a ganiateir.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Rhybudd
password-reset-chevron-expanded = Cau'r rhybudd
password-reset-chevron-collapsed = Ehangu'r rhybudd
password-reset-warning-review-sign-in-options = Adolygwch ddewisiadau mewngofnodi i gadw data porwr
password-reset-warning-have-key = Oes gennych chi allwedd adfer cyfrif?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Defnyddiwch ef i ailosod eich cyfrinair a chadw data eich porwr
password-reset-warning-signed-in-device = Dal wedi mewngofnodi ar ddyfais arall?
password-reset-warning-signed-in-device-description = Mae'n bosibl bod data eich porwr ar gael. Ailosodwch eich cyfrinair, yna mewngofnodi ar y ddyfais honno i adfer a chydweddu eich data.
password-reset-warning-restore-data-link = Dysgwch sut i adfer data porwr o ddyfais sydd wedi'i mewngofnodi
password-reset-warning-new-device = Yn defnyddio dyfais newydd ond methu cael mynediad i'ch hen rai?
password-reset-warning-new-device-description = Ar ôl i chi ailosod eich cyfrinair, bydd data porwr wedi'i amgryptio ar weinyddion { -brand-firefox } ddim ar gael ar y ddyfais hon.

## Alert Bar

alert-bar-close-message = Cau neges

## User's avatar

avatar-your-avatar =
    .alt = Eich afatar
avatar-default-avatar =
    .alt = Afatar rhagosodedig

##

bento-menu-title-3 = Cynnyrch { -brand-mozilla }
bento-menu-tagline = Rhagor o gynnyrch { -brand-mozilla } sy'n diogelu'ch preifatrwydd
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Porwr { -brand-firefox } ar gyfer y Bwrdd Gwaith
bento-menu-firefox-mobile = Porwr { -brand-firefox } ar gyfer Symudol
bento-menu-made-by-mozilla = Gwnaed gan { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Cael { -brand-firefox } ar ffôn symudol neu dabled
connect-another-find-fx-mobile-2 = Dewch o hyd i { -brand-firefox } yn { -google-play } a'r { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Llwytho { -brand-firefox } i lawr ar { -google-play }
connect-another-app-store-image-3 =
    .alt = Llwytho { -brand-firefox } i lawr ar yr { -app-store }

## Connected services section

cs-heading = Gwasanaethau Cysylltiedig
cs-description = Popeth rydych chi'n ei ddefnyddio ac wedi mewngofnodi iddo.
cs-cannot-refresh = Ymddiheuriadau, bu anhawster wrth adnewyddu'r rhestr o wasanaethau cysylltiedig.
cs-cannot-disconnect = Cleient heb ei ddarganfod, yn methu â datgysylltu
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Wedi allgofnodi o { $service }.
cs-refresh-button =
    .title = Adnewyddu gwasanaethau cysylltiedig
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Cysylltu dyfais
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Eitemau coll neu ddyblyg?
cs-disconnect-sync-heading = Datgysylltu o Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Bydd eich data pori yn aros ar <span>{ $device }</span>,
    ond ni fydd yn cydweddu â'ch cyfrif bellach.
cs-disconnect-sync-reason-3 = Beth yw'r prif reswm dros ddatgysylltu <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Y ddyfais yw:
cs-disconnect-sync-opt-suspicious = Amheus
cs-disconnect-sync-opt-lost = Wedi'i Cholli neu'i Dwyn
cs-disconnect-sync-opt-old = Yn Hen neu wedi'i Disodli
cs-disconnect-sync-opt-duplicate = Dyblyg
cs-disconnect-sync-opt-not-say = Gwell peidio dweud

##

cs-disconnect-advice-confirm = Iawn
cs-disconnect-lost-advice-heading = Dyfais coll neu wedi'i dwyn wedi'i datgysylltu
cs-disconnect-lost-advice-content-3 = Ers i'ch dyfais gael ei cholli neu ei dwyn, er mwyn cadw'ch manylion yn ddiogel, dylech newid eich cyfrinair { -product-mozilla-account } yng ngosodiadau eich cyfrif. Dylech hefyd edrych am wybodaeth gan wneuthurwr eich dyfais ynglŷn â dileu eich data o bell.
cs-disconnect-suspicious-advice-heading = Dyfais amheus wedi'i datgysylltu
cs-disconnect-suspicious-advice-content-2 = Os yw'r ddyfais sydd wedi'i datgysylltu yn wir amheus, i gadw'ch manylion yn ddiogel, dylech newid cyfrinair eich cyfrif { -product-mozilla-account } yng ngosodiadau eich cyfrif. Dylech hefyd newid unrhyw gyfrineiriau eraill a gadwyd gennych yn { -brand-firefox } trwy deipio about:logins yn y bar cyfeiriad.
cs-sign-out-button = Allgofnodi

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = VPN mewnol { -brand-firefox }

## Data collection section

dc-heading = Casglu a'r Defnydd o Ddata
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Porwr { -brand-firefox }
dc-subheader-content-2 = Caniatáu i { -product-mozilla-accounts } anfon data technegol a rhyngweithio i { -brand-mozilla }.
dc-subheader-ff-content = I adolygu neu ddiweddaru gosodiadau data technegol a rhyngweithio eich porwr { -brand-firefox }, agorwch osodiadau { -brand-firefox } a llywio i Preifatrwydd a Diogelwch.
dc-opt-out-success-2 = Rydych wedi dewis peidio cael eich cynnwys yn llwyddiannus. Ni fydd { -product-mozilla-accounts } yn anfon data technegol na data rhyngweithio i { -brand-mozilla }.
dc-opt-in-success-2 = Diolch! Mae rhannu'r data hwn yn ein helpu i wella { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Ymddiheuriadau, bu anhawster wrth newid eich dewisiadau casglu data.
dc-learn-more = Dysgu rhagor

## Synced data row

dc-subheader-synced-data = Data wedi'i gydweddu
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Dileu data cydweddu sydd wedi'i gadw ar weinyddion { -brand-mozilla }. Fydd hyn ddim yn dileu data ar eich dyfeisiau yn awtomatig nac yn diffodd cydweddu. I reoli'r hyn sy'n cydweddu ar y ddyfais hon, <accountSettingsLink> ewch i'ch Cyfrif a chydweddu</accountSettingsLink> yng Ngosodiadau { -brand-firefox }.
dc-synced-data-delete-button = Dileu data wedi'i gydweddu
drop-down-menu-title-2 = Dewislen cyfrif { -product-mozilla-account }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Mewngofnodwyd fel
drop-down-menu-sign-out = Allgofnodi
drop-down-menu-sign-out-error-2 = Ymddiheuriadau, bu anhawster wrth i chi allgofnodi.

## Flow Container

flow-container-back = Nôl

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Cam 1 o 2
delete-sync-data-confirm-pwd-heading = Rhowch eich cyfrinair eto er eich diogelwch
delete-sync-data-confirm-pwd-input-label = Rhowch eich cyfrinair
delete-sync-data-confirm-pwd-submit-button = Parhau

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Cam 2 o 2
delete-sync-data-heading = Dileu data cydweddu?
delete-sync-data-content = Mae hyn yn dileu eich data cydweddu o weinyddion { -brand-mozilla }, ond nid eich dyfeisiau. Os yw cydweddu ymlaen, bydd eich data yn cydweddu yn ôl i weinyddion { -brand-mozilla }. Bydd cydweddu'n parhau lle bynnag rydych wedi mewngofnodi.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (y ddyfais hon)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Dyfais anhysbys
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Allgofnodwch i roi'r gorau i gydweddu data
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Allgofnodi
delete-sync-data-cancel = Diddymu
delete-sync-data-delete = Dileu
delete-sync-data-delete-and-sign-out = Dileu ac allgofnodi

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Rhowch eich cyfrinair eto er eich diogelwch
flow-recovery-key-confirm-pwd-input-label = Rhowch eich cyfrinair
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Crëwch allwedd adfer cyfrif
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Crëuwch allwedd adfer newydd

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Crewyd allwedd adfer cyfrif - llwythwch ef i lawr a'i gadw ef nawr
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Mae'r allwedd hon yn eich galluogi i adennill eich data os byddwch yn anghofio eich cyfrinair. Llwythwch ef i lawr nawr a'i gadw'n rhywle y byddwch chi'n ei gofio - fyddwch chi ddim yn gallu dychwelyd i'r dudalen hon yn nes ymlaen.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Parhewch heb ei lwytho i lawr

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Crëwyd yr allwedd adfer cyfrif.

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Crëwch allwedd adfer cyfrif rhag ofn i chi anghofio eich cyfrinair
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Newidiwch allwedd adfer eich cyfrif
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Rydym yn amgryptio data pori –– cyfrineiriau, nodau tudalen, a mwy. Mae'n wych ar gyfer preifatrwydd, ond efallai y byddwch yn colli eich data os byddwch yn anghofio eich cyfrinair.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Dyna pam mae creu allwedd adfer cyfrif mor bwysig -- gallwch ei ddefnyddio i adfer eich data.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Cychwyn arni
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Diddymu

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Cysylltwch i'ch ap dilysu
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Cam 1:</strong> Sganiwch y cod QR hwn gan ddefnyddio unrhyw ap dilysu, fel Duo neu Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Cod QR ar gyfer gosod dilysu dau gam. Sganiwch ef, neu ddewis “Ddim yn gallu sganio cod QR?” i gael allwedd gyfrinachol gosod yn lle hynny.
flow-setup-2fa-cant-scan-qr-button = Ddim yn gallu sganio cod QR?
flow-setup-2fa-manual-key-heading = Rhowch y cod â llaw
flow-setup-2fa-manual-key-instruction = <strong>Cam 1:</strong> Rhowch y cod hwn yn eich ap dilysu chi.
flow-setup-2fa-scan-qr-instead-button = Sganio cod QR yn lle hynny?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Dysgwch fwy am apiau dilysu
flow-setup-2fa-button = Parhau
flow-setup-2fa-step-2-instruction = <strong>Cam 2:</strong>Rhowch y cod o'ch ap dilysu.
flow-setup-2fa-input-label = Rhowch y cod 6 digid
flow-setup-2fa-code-error = Cod annilys neu wedi dod i ben. Gwiriwch eich ap dilysu a rhowch gynnig arall arni.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Dewiswch ddull adfer
flow-setup-2fa-backup-choice-description = Mae hyn yn caniatáu ichi fewngofnodi os nad ydych yn gallu cael mynediad i'ch dyfais symudol neu ap dilysu.
flow-setup-2fa-backup-choice-phone-title = Ffôn adfer
flow-setup-2fa-backup-choice-phone-badge = Hawsaf
flow-setup-2fa-backup-choice-phone-info = Cael cod adfer trwy neges destun. Ar gael ar hyn o bryd yn yr UDA a Chanada.
flow-setup-2fa-backup-choice-code-title = Codau dilysu wrth gefn
flow-setup-2fa-backup-choice-code-badge = Mwyaf diogel
flow-setup-2fa-backup-choice-code-info = Creu a chadw codau dilysu un-tro.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Dysgwch am adfer a'r risg o gyfnewid SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Rhowch y cod dilysu wrth gefn
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Cadarnhewch eich bod wedi cadw'ch codau trwy roi un. Heb y codau hyn, efallai fyddwch chi ddim yn gallu mewngofnodi os nad oes gennych eich ap dilysu.
flow-setup-2fa-backup-code-confirm-code-input = Rhowch god 10 nod
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Gorffen

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Cadwch eich codau dilysu wrth gefn
flow-setup-2fa-backup-code-dl-save-these-codes = Cadwch rhain mewn lle byddwch yn ei gofio. Os nad oes gennych chi fynediad i'ch ap dilysu bydd angen i chi roi un i fewngofnodi.
flow-setup-2fa-backup-code-dl-button-continue = Parhau

##

flow-setup-2fa-inline-complete-success-banner = Mae dilysu dau gam wedi ei alluogi
flow-setup-2fa-inline-complete-success-banner-description = Er mwyn diogelu eich holl ddyfeisiau cysylltiedig, dylech allgofnodi ym mhob man rydych chi'n defnyddio'r cyfrif hwn, ac yna mewngofnodi eto gan ddefnyddio'ch dilysiad dau gam newydd.
flow-setup-2fa-inline-complete-backup-code = Codau dilysu wrth gefn
flow-setup-2fa-inline-complete-backup-phone = Ffôn adfer
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } codau'n weddill
        [zero] { $count } cod yn weddill
        [two] { $count } god yn weddill
        [few] { $count } cod yn weddill
        [many] { $count } chod yn weddill
       *[other] { $count } cod yn weddill
    }
flow-setup-2fa-inline-complete-backup-code-description = Dyma'r dull adfer mwyaf diogel os nad ydych yn gallu mewngofnodi gyda'ch dyfais symudol neu ap dilysu.
flow-setup-2fa-inline-complete-backup-phone-description = Dyma'r dull adfer mwyaf diogel os nad ydych yn gallu mewngofnodi gyda'ch ap dilysu.
flow-setup-2fa-inline-complete-learn-more-link = Sut mae hyn yn diogelu eich cyfrif
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Parhau i { $serviceName }
flow-setup-2fa-prompt-heading = Gosod dilysu dau gam
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = Mae { $serviceName } yn gofyn i chi osod dilysiad dau gam i gadw'ch cyfrif yn ddiogel.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Wedi mewngofnodi'n llwyddiannus gyda chyfrinallwedd
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = Mae { $serviceName } hefyd angen dilysiad dau gam ar gyfer eich { -product-mozilla-account }. Ar ôl gosod, fydd ddim ei angen arnoch eto wrth fewngofnodi gyda chyfrinair.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Gallwch ddefnyddio unrhyw un o'r <authenticationAppsLink>apiau dilysu hyn</authenticationAppsLink> i barhau.
flow-setup-2fa-prompt-continue-button = Parhau

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Rhowch y cod dilysu
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Anfonwyd cod chwe digid at <span>{ $phoneNumber }</span> trwy neges destun. Daw'r cod hwn i ben ar ôl 5 munud.
flow-setup-phone-confirm-code-input-label = Rhowch y cod 6 digid
flow-setup-phone-confirm-code-button = Cadarnhau
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Cod wedi dod i ben?
flow-setup-phone-confirm-code-resend-code-button = Ail-anfon y cod
flow-setup-phone-confirm-code-resend-code-success = Anfonwyd y cod
flow-setup-phone-confirm-code-success-message-v2 = Ffôn adfer wedi'i ychwanegu
flow-change-phone-confirm-code-success-message = Ffôn adfer wedi'i newid
flow-setup-phone-submit-number-heading = Gwiriwch eich rhif ffôn
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Byddwch yn cael neges destun gan { -brand-mozilla } gyda chod i ddilysu'ch rhif. Peidiwch â rhannu'r cod hwn gydag unrhyw un.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Dim ond yn yr Unol Daleithiau a Chanada y mae ffôn adfer ar gael. Nid yw rhifau VoIP a rhifau ffôn cudd yn cael eu hargymell.
flow-setup-phone-submit-number-legal = Trwy ddarparu eich rhif, rydych yn cytuno i ni ei gadw fel y gallwn anfon neges destun atoch dim ond er mwyn dilysu'r cyfrif. Gall cyfraddau neges a data fod yn berthnasol.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Anfon y cod

## HeaderLockup component, the header in account settings

header-menu-open = Cau'r ddewislen
header-menu-closed = Dewislen llywio'r wefan
header-back-to-top-link =
    .title = Nôl i'r brig
header-back-to-settings-link =
    .title = Nôl i osodiadau { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Cymorth

## Linked Accounts section

la-heading = Cyfrifon Cysylltiedig
la-description = Rydych wedi awdurdodi mynediad i'r cyfrifon canlynol.
la-unlink-button = Datgysylltu
la-unlink-account-button = Datgysylltu
la-set-password-button = Gosod Cyfrinair
la-unlink-heading = Datgysylltu o gyfrif trydydd parti
la-unlink-content-3 = Ydych chi'n siŵr eich bod am ddatgysylltu eich cyfrif? Nid yw datgysylltu'ch cyfrif yn eich allgofnodi'n awtomatig o'r gwasanaethau hynny. I wneud hynny bydd angen i chi allgofnodi â llaw o'r adran Gwasanaethau Cysylltiedig.
la-unlink-content-4 = Cyn datgysylltu'ch cyfrif, rhaid i chi osod cyfrinair. Heb gyfrinair, nid oes unrhyw ffordd i chi fewngofnodi ar ôl datgysylltu'ch cyfrif.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Cau
modal-cancel-button = Diddymu
modal-default-confirm-button = Cadarnhau

## ModalMfaProtected

modal-mfa-protected-title = Rhowch y cod dilysu
modal-mfa-protected-subtitle = Helpwch ni i sicrhau mai chi sy'n newid manylion eich cyfrif
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Rhowch y cod anfonwyd i <email>{ $email }</email> o fewn { $expirationTime } munud.
        [zero] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationTime } munud.
        [two] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationTime } munud.
        [few] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationTime } munud.
        [many] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationTime } munud.
       *[other] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationTime } munud.
    }
modal-mfa-protected-input-label = Rhowch y cod 6 nod
modal-mfa-protected-cancel-button = Diddymu
modal-mfa-protected-confirm-button = Cadarnhau
modal-mfa-protected-code-expired = Cod wedi dod i ben?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = E-bostiwch cod newydd.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Mae cloc eich dyfais yn anghywir. Cywirwch ddyddiad ac amser eich dyfais, yna ceisiwch eto.

## Modal Verify Session

mvs-verify-your-email-2 = Cadarnhewch eich e-bost
mvs-enter-verification-code-2 = Rhowch eich cod cadarnhau
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Rhowch y cod cadarnhau a anfonwyd at <email>{ $email }</email> o fewn 5 munud.
msv-cancel-button = Diddymu
msv-submit-button-2 = Cadarnhau

## Settings Nav

nav-settings = Gosodiadau
nav-profile = Proffil
nav-security = Diogelwch
nav-connected-services = Gwasanaethau Cysylltiedig
nav-data-collection = Casglu a'r Defnydd o Ddata
nav-paid-subs = Tanysgrifiadau Taledig
nav-email-prefs = Dewisiadau E-bost

## Page2faChange

page-2fa-change-title = Newid dilysu dau gam
page-2fa-change-success = Mae dilysu dau gam wedi'i ddiweddaru
page-2fa-change-success-additional-message = Er mwyn diogelu eich holl ddyfeisiau cysylltiedig, dylech allgofnodi ym mhob man rydych chi'n defnyddio'r cyfrif hwn, ac yna mewngofnodi eto gan ddefnyddio'ch dilysiad dau gam newydd.
page-2fa-change-totpinfo-error = Bu gwall wrth amnewid eich ap dilysu dau gam. Ceisiwch eto yn nes ymlaen.
page-2fa-change-qr-instruction = <strong>Cam 1:</strong> Sganiwch y cod QR hwn gan ddefnyddio unrhyw ap dilysu, fel Duo neu Google Authenticator. Mae hyn yn creu cysylltiad newydd, bydd unrhyw hen gysylltiadau ddim yn gweithio mwyach.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Codau dilysu wrth gefn
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Bu anhawster wrth amnewid eich codau dilysu wrth gefn
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Bu anhawster wrth greu eich codau dilysu wrth gefn
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Codau dilysu wrth gefn wedi'u diweddaru
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Codau dilysu wrth gefn wedi'u creu
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Cadwch rhain lle fyddwch yn ei gofio. Bydd eich hen godau yn cael eu disodli ar ôl i chi orffen y cam nesaf.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Cadarnhewch eich bod wedi cadw'ch codau trwy nodi un. Bydd eich hen godau dilysu wrth gefn yn cael eu hanalluogi unwaith y bydd y cam hwn wedi'i gwblhau.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Cod dilysu wrth gefn anghywir

## Page2faSetup

page-2fa-setup-title = Dilysu dau gam
page-2fa-setup-totpinfo-error = Bu gwall wrth osod dilysiad dau gam. Ceisiwch eto yn nes ymlaen.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Nid yw'r cod hwnnw'n gywir. Ceisiwch eto.
page-2fa-setup-success = Mae dilysu dau gam wedi'i alluogi
page-2fa-setup-success-additional-message = Er mwyn diogelu eich holl ddyfeisiau cysylltiedig, dylech allgofnodi ym mhobman rydych chi'n defnyddio'r cyfrif hwn, ac yna mewngofnodi eto gan ddefnyddio dilysiad dau gam.

## Avatar change page

avatar-page-title =
    .title = Llun Proffil
avatar-page-add-photo = Ychwanegu Llun
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Tynnwch Lun
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Dileu'r Llun
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Tynnwch Lun Eto
avatar-page-cancel-button = Diddymu
avatar-page-save-button = Cadw
avatar-page-saving-button = Yn cadw…
avatar-page-zoom-out-button =
    .title = Chwyddo Allan
avatar-page-zoom-in-button =
    .title = Chwyddo Mewn
avatar-page-rotate-button =
    .title = Troi
avatar-page-camera-error = Methu cychwyn y camera
avatar-page-new-avatar =
    .alt = llun proffil newydd
avatar-page-file-upload-error-3 = Bu anhawster wrth lwytho'ch llun proffil i fyny
avatar-page-delete-error-3 = Bu anhawster wrth ddileu'ch llun proffil.
avatar-page-image-too-large-error-2 = Mae'r ffeil delwedd yn rhy fawr i'w llwytho.

## Password change page

pw-change-header =
    .title = Newid Cyfrinair
pw-8-chars = O leiaf 8 nod
pw-not-email = Nid eich cyfeiriad e-bost
pw-change-must-match = Mae cyfrinair newydd yn cyd-fynd â'r cadarnhad
pw-commonly-used = Nid cyfrinair sy'n cael ei ddefnyddio'n arferol
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Cadwch yn ddiogel - peidiwch ag ailddefnyddio cyfrineiriau. Dyma ragor o awgrymiadau i <linkExternal>greu cyfrineiriau cryf</linkExternal>.
pw-change-cancel-button = Diddymu
pw-change-save-button = Cadw
pw-change-forgot-password-link = Wedi anghofio'r cyfrinair?
pw-change-current-password =
    .label = Rhowch eich cyfrinair cyfredol
pw-change-new-password =
    .label = Rhowch gyfrinair newydd
pw-change-confirm-password =
    .label = Cadarnhau'r cyfrinair newydd
pw-change-success-alert-2 = Diweddarwyd y cyfrinair

## Password create page

pw-create-header =
    .title = Crëwch gyfrinair
pw-create-success-alert-2 = Gosodwyd y cyfrinair
pw-create-error-2 = Ymddiheuriadau, bu anhawster wrth osod eich cyfrinair.

## Delete account page

delete-account-header =
    .title = Dileu Cyfrif
delete-account-step-1-2 = Cam 1 o 2
delete-account-step-2-2 = Cam 2 o 2
delete-account-confirm-title-4 = Mae'n bosibl eich bod wedi cysylltu eich cyfrif { -product-mozilla-account } ag un neu fwy o'r cynnyrch neu'r gwasanaethau { -brand-mozilla } canlynol sy'n eich cadw'n ddiogel a chynhyrchiol ar y we:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Wrthi'n cydweddu data { -brand-firefox }
delete-account-product-firefox-addons = Ychwanegion { -brand-firefox }
delete-account-acknowledge = Cydnabyddwch hynny trwy ddileu eich cyfrif:
delete-account-chk-box-1-v4 =
    .label = Bydd unrhyw danysgrifiadau taledig sydd gennych yn cael eu diddymu
delete-account-chk-box-2 =
    .label = Efallai y byddwch yn colli manylion a nodweddion sydd wedi'u cadw o fewn cynnyrch { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Efallai na fydd ail gychwyn gyda'r e-bost hwn yn adfer eich manylion a gadwyd
delete-account-chk-box-4 =
    .label = Bydd unrhyw estyniadau a themâu rydych wedi'u cyhoeddi yn addons.mozilla.org yn cael eu dileu
delete-account-continue-button = Parhau
delete-account-delete-button-passwordless = Dileu'r cyfrif
delete-account-password-input =
    .label = Rhowch gyfrinair
delete-account-cancel-button = Diddymu
delete-account-delete-button-2 = Dileu

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Dileu data wedi'i gydweddu
delete-sync-data-back-button-title = Nôl i'r gosodiadau
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Mae eich data cydweddu wedi'i ddileu o weinyddion { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Mae eich data cydweddu wedi'i ddileu o weinyddion { -brand-mozilla }. Bydd data yn cydweddu yn ôl lle bynnag  rydych dal wedi mewngofnodi.
delete-sync-data-error = Doedd dim modd dileu eich data cydweddu o weinyddion { -brand-mozilla }. Ceisiwch eto yn nes ymlaen.
delete-sync-data-sign-out-error = Mae eich data cydweddu wedi'i ddileu o weinyddion { -brand-mozilla }. Doedd dim modd allgofnodi o rai dyfeisiau. Ceisiwch eto yn nes ymlaen.

## Display name page

display-name-page-title =
    .title = Enw dangos
display-name-input =
    .label = Rhowch enw dangos
submit-display-name = Cadw
cancel-display-name = Diddymu
display-name-update-error-2 = Bu anhawster wrth ddiweddaru eich enw dangos
display-name-success-alert-2 = Diweddarwyd yr enw dangos

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Wrthi'n creu cyfrinallwedd…
page-passkey-add-follow-prompts = Dilynwch yr awgrymiadau ar eich dyfais.
page-passkey-add-cancel = Diddymu

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Cyfrinallwedd wedi'i greu
page-passkey-add-error-system-v2 = Bu problem wrth greu eich cyfrinair. Ceisiwch eto yn nes ymlaen.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Gweithgaredd Cyfrif Diweddar
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Dangos rhagor
recent-activity-account-create-v2 = Cyfrif wedi'i greu
recent-activity-account-disable-v2 = Analluogwyd y cyfrif
recent-activity-account-enable-v2 = Galluogwyd y cyfrif
recent-activity-account-login-v2 = Mewngofnodi cyfrif wedi'i gychwyn
recent-activity-account-reset-v2 = Dechreuwyd ailosod cyfrinair
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Clirio bownsio e-byst
recent-activity-account-login-failure = Methodd ymgais i fewngofnodi i'r cyfrif
recent-activity-account-two-factor-added = Mae dilysu dau gam wedi ei alluogi
recent-activity-account-two-factor-requested = Gofynnwyd am ddilysiad dau gam
recent-activity-account-two-factor-failure = Methodd dilysu dau gam
recent-activity-account-two-factor-success = Dilysu dau gam yn llwyddiannus
recent-activity-account-two-factor-removed = Mae dilysu dau gam wedi ei dynnu
recent-activity-account-password-reset-requested = Ailosodwyd cyfrinair y cyfrif y gofynnwyd amdano
recent-activity-account-password-reset-success = Ailosodwyd cyfrinair cyfrif yn llwyddiannus
recent-activity-account-recovery-key-added = Allwedd adfer cyfrif wedi'i galluogi
recent-activity-account-recovery-key-verification-failure = Methodd dilysu allwedd adfer y cyfrif
recent-activity-account-recovery-key-verification-success = Gwiriwyd allwedd adfer cyfrif yn llwyddiannus
recent-activity-account-recovery-key-removed = Tynnwyd  allwedd adfer cyfrif
recent-activity-account-password-added = Ychwanegwyd cyfrinair newydd
recent-activity-account-password-changed = Newidiwyd y cyfrinair
recent-activity-account-secondary-email-added = Ail gyfeiriad e-bost wedi'i ychwanegu
recent-activity-account-secondary-email-removed = Ail gyfeiriad e-bost wedi'i dynnu
recent-activity-account-emails-swapped = E-byst cyntaf ac ail wedi'u cyfnewid
recent-activity-session-destroy = Wedi allgofnodi o'r sesiwn
recent-activity-account-recovery-phone-send-code = Anfonwyd cod ffôn adfer
recent-activity-account-recovery-phone-setup-complete = Gosod ffôn adfer wedi'i gwblhau
recent-activity-account-recovery-phone-signin-complete = Mewngofnodi gyda ffôn adfer wedi'i gwblhau
recent-activity-account-recovery-phone-signin-failed = Methodd mewngofnodi gyda ffôn adfer
recent-activity-account-recovery-phone-removed = Ffôn adfer wedi'i dynnu
recent-activity-account-recovery-codes-replaced = Codau adfer wedi'u hamnewid
recent-activity-account-recovery-codes-created = Codau adfer wedi'u creu
recent-activity-account-recovery-codes-signin-complete = Cwblhawyd y mewngofnodi gyda chodau adfer
recent-activity-password-reset-otp-sent = Ailosod y cod cadarnhau cyfrinair a anfonwyd
recent-activity-password-reset-otp-verified = Ailosod y cod cadarnhau cyfrinair wedi'i wirio
recent-activity-must-reset-password = Mae angen ailosod cyfrinair
recent-activity-account-recovery-phone-replace-complete = Ffôn adfer wedi'i amnewid
recent-activity-account-recovery-phone-replace-failure = Wedi methu ailosod ffôn adfer
recent-activity-account-two-factor-replace-success = Dilysiad dau gam wedi'i amnewid
recent-activity-account-two-factor-replace-failure = Methodd amnewid dilysu dau gam
recent-activity-account-recovery-phone-setup-failed = Methodd gosod y ffôn adfer
recent-activity-account-recovery-phone-reset-password-complete = Wedi cwblhau ailosod cyfrinair gyda ffôn adfer
recent-activity-account-recovery-phone-reset-password-failed = Wedi methu ailosod cyfrinair gyda ffôn adfer
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Wedi gofyn am awdurdodiad newid cyfrif
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Newid cyfrif wedi'i awdurdodi
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Wedi methu awdurdodi newid cyfrif
recent-activity-account-passkey-registration-success = Wedi ychwanegu cyfrinallwedd
recent-activity-account-passkey-registration-failure = Wedi methu cofrestri'r cyfrinallwedd
recent-activity-account-passkey-removed = Tynnu'r cyfrinallwedd
recent-activity-account-passkey-authentication-success = Mewngofnodi gyda'r cyfrinallwedd wedi'i gwblhau
recent-activity-account-passkey-authentication-failure = Methodd mewngofnodi gyda'r cyfrinallwedd
recent-activity-account-passwordless-login-otp-sent = Anfonwyd cod mewngofnodi heb gyfrinair
recent-activity-account-passwordless-login-otp-failed = Methodd y cod mewngofnodi heb gyfrinair
recent-activity-account-passwordless-login-otp-verified = Cod mewngofnodi heb gyfrinair wedi'i ddilysu
recent-activity-account-passwordless-registration-complete = Cwblhau cofrestriad cyfrif heb gyfrinair
recent-activity-account-recovery-codes-set = Gosod codau adfer
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Cyfrinallwedd wedi'i alluogi ar gyfer cydweddu
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Methodd gosodiad cydweddu gyda'r cyfrinallwedd
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Mynediad cydweddu cyfrinallweddi wedi'i dynnu
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Methodd dileu mynediad cydweddu cyfrinallweddi
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Mynediad cydweddu drwy cyfrinallwedd wedi'i dynnu ar ôl ailosod cyfrinair
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Gweithgarwch cyfrif arall

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Allwedd Adfer Cyfrif
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Nôl i'r gosodiadau

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Dileu'r rhif ffôn adfer
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Bydd hyn yn dileu <strong>{ $formattedFullPhoneNumber }</strong> fel eich ffôn adfer.
settings-recovery-phone-remove-recommend = Rydym yn argymell eich bod yn cadw'r dull hwn oherwydd ei fod yn haws na chadw codau dilysu wrth gefn.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Os byddwch chi'n ei ddileu, gwnewch yn siŵr bod gennych chi y codau dilysu wrth gefn sydd wedi'u cadw, o hyd. <linkExternal>Cymharu dulliau adfer</linkExternal>
settings-recovery-phone-remove-button = Dileu rhif ffôn
settings-recovery-phone-remove-cancel = Diddymu
settings-recovery-phone-remove-success = Ffôn adfer wedi'i dynnu

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Ychwanegu ffôn adfer
page-change-recovery-phone = Newid y ffôn adfer
page-setup-recovery-phone-back-button-title = Nôl i'r gosodiadau
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Newid rhif ffôn

## Add secondary email page

add-secondary-email-step-1 = Cam 1 o 2
add-secondary-email-error-2 = Bu anhawster wrth greu'r e-bost hwn.
add-secondary-email-page-title =
    .title = Ail e-bost
add-secondary-email-enter-address =
    .label = Rhowch gyfeiriad e-bost
add-secondary-email-cancel-button = Diddymu
add-secondary-email-save-button = Cadw
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Nid oes modd defnyddio arallenwau e-bost fel ail e-bost

## Verify secondary email page

add-secondary-email-step-2 = Cam 2 o 2
verify-secondary-email-page-title =
    .title = Ail e-bost
verify-secondary-email-verification-code-2 =
    .label = Rhowch eich cod cadarnhau
verify-secondary-email-cancel-button = Diddymu
verify-secondary-email-verify-button-2 = Cadarnhau
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Rhowch y cod cadarnhau a anfonwyd at <strong>{ $email }</strong> o fewn 5 munud.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = Ychwanegwyd { $email } yn llwyddiannus.
verify-secondary-email-resend-code-button = Ail-anfon y cod cadarnhau

##

# Link to delete account on main Settings page
delete-account-link = Dileu Cyfrif
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Wedi mewngofnodi'n llwyddiannus. Bydd eich cyfrif { -product-mozilla-account } a data yn aros yn weithredol.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Dewch o hyd i ble mae'ch manylion preifat wedi'i ddatgelu a chymryd rheolaeth o'r sefyllfa
# Links out to the Monitor site
product-promo-monitor-cta = Cael sgan am ddim
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Darganfod haen ychwanegol o bori ac diogelwch dienw.
# Links out to the VPN site
product-promo-vpn-cta = Cael { -product-mozilla-vpn-short }

## Profile section

profile-heading = Proffil
profile-picture =
    .header = Llun
profile-display-name =
    .header = Enw dangos
profile-primary-email =
    .header = Prif e-bost

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Cam { $currentStep } o { $numberOfSteps }.

## Security section of Setting

security-heading = Diogelwch
security-password =
    .header = Cyfrinair
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Crëwyd: { $date }
security-not-set = Heb ei Osod
security-action-create = Creu
security-set-password = Gosodwch gyfrinair i gydweddu a defnyddio rhai nodweddion diogelwch cyfrif.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Gweld gweithgaredd diweddar cyfrif
signout-sync-header = Sesiwn wedi Dod i Ben
signout-sync-session-expired = Ymddiheuriadau, aeth rhywbeth o'i le. Allgofnodwch o ddewislen y porwr a cheisiwch eto.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sesiwn wedi dod i ben

## SubRow component

tfa-row-backup-codes-title = Codau dilysu wrth gefn
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Dim codau ar gael
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [zero] { $numCodesAvailable } codau'n weddill
        [one] { $numCodesAvailable } cod yn weddill
        [two] { $numCodesAvailable } god yn weddill
        [few] { $numCodesAvailable } cod yn weddill
        [many] { $numCodesAvailable } cod yn weddill
       *[other] { $numCodesAvailable } cod yn weddill
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Creu codau newydd
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Ychwanegu
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dyma’r dull adfer mwyaf diogel os na allwch ddefnyddio’ch dyfais symudol neu ap dilysu.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Ffôn adfer
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Dim rhif ffôn wedi'i ychwanegu
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Newid
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Ychwanegu
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Tynnu
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Dileu'r ffôn adfer
tfa-row-backup-phone-delete-restriction-v2 = Os ydych chi am ddileu eich ffôn adfer, ychwanegwch godau dilysu wrth gefn neu analluogu dilysiad dau gam yn gyntaf er mwyn osgoi cael eich cloi allan o'ch cyfrif.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dyma'r dull adfer hawsaf os na allwch ddefnyddio'ch ap dilysu.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Gwybodaeth am risg cyfnewid SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Wedi'i greu: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Defnyddiwyd ddiwethaf: { $lastUsedDate }
passkey-sub-row-delete-title = Dileu cyfrinallwedd
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Dileu { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Tynnu
passkey-delete-modal-heading = Dileu eich cyfrinallwedd?
passkey-delete-modal-content-v3 = Bydd y cyfrinallwedd hwn yn cael ei dynnu o'ch cyfrif. Bydd angen i chi fewngofnodi gan ddefnyddio cyfrinair, cyfrinallwedd arall, neu gyfrif cysylltiedig.
passkey-delete-modal-cancel-button = Diddymu
passkey-delete-modal-confirm-button = Dileu cyfrinallwedd
passkey-delete-success = Cyfrinallwedd wedi'i ddileu
passkey-delete-error = Bu problem wrth ddileu'ch cyfrinallwedd. Ceisiwch eto mewn ychydig funudau.
passkey-sub-row-rename-title = Ailenwi'r cyfrinallwedd
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Ailenwi { $nickname }
passkey-rename-modal-heading = Ailenwi'r cyfrinallwedd
passkey-rename-modal-description = Rhowch enw newydd ar gyfer y cyfrinallwedd hwn.
passkey-rename-input-label = Enw cyfrinallwedd
passkey-rename-save-button = Cadw
passkey-rename-cancel-button = Diddymu
passkey-rename-error-empty = Rhowch enw ar gyfer y cyfrinallwedd hwn
passkey-rename-error-too-long = Rhaid i'r enw gynnwys llai na 256 nod.
passkey-rename-error-invalid = Dim ond llythrennau, rhifau, atalnodau a symbolau sy'n cael eu caniatáu.
passkey-rename-error-duplicate = Mae cyfrinallwedd gyda'r enw hwn eisoes yn bodoli
passkey-rename-success = Cyfrinallwedd wedi'i ailenwi
passkey-rename-error = Bu problem wrth ailenwi'ch cyfrinallwedd. Ceisiwch eto mewn ychydig funudau.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Diffodd
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Cychwyn
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Yn cyflwyno…
switch-is-on = ymlaen
switch-is-off = i ffwrdd

## Sub-section row Defaults

row-defaults-action-add = Ychwanegu
row-defaults-action-change = Newid
row-defaults-action-disable = Analluogi
row-defaults-status = Dim

## UnitRowPasskey

passkey-row-header = Cyfrinallweddi
passkey-row-enabled = Galluogwyd
passkey-row-not-set = Heb ei Osod
passkey-row-action-create = Creu
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Creu cyfrinallwedd
passkey-row-description = Gwnewch fewngofnodi'n haws ac yn fwy diogel trwy ddefnyddio'ch ffôn neu ddyfais arall sy'n cael ei gefnogi i fynd i'ch cyfrif.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Dysgu rhagor
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [zero] Rydych chi wedi defnyddio pob un o'r { $count } cyfrinallweddi. Crëwch un newydd.
        [one] Rydych chi wedi defnyddio pob un o'r { $count } cyfrinallwedd. Dilëwch gyfrinallwedd i greu un newydd.
        [two] Rydych chi wedi defnyddio pob un o'r { $count } gyfrinallwedd. Dilëwch gyfrinallwedd i greu un newydd.
        [few] Rydych chi wedi defnyddio pob un o'r { $count } cyfrinallwedd. Dilëwch gyfrinallwedd i greu un newydd.
        [many] Rydych chi wedi defnyddio pob un o'r { $count } cyfrinallwedd. Dilëwch gyfrinallwedd i greu un newydd.
       *[other] Rydych chi wedi defnyddio pob un o'r { $count } cyfrinallwedd. Dilëwch gyfrinallwedd i greu un newydd.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Rydych chi wedi cyrraedd y nifer uchaf o gyfrinallweddi

## Account recovery key sub-section on main Settings page

rk-header-1 = Allwedd adfer cyfrif
rk-enabled = Galluogwyd
rk-not-set = Heb ei Osod
rk-action-create = Creu
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Newid
rk-action-remove = Tynnu
rk-key-removed-2 = Tynnwyd yr allwedd adfer cyfrif
rk-cannot-remove-key = Nid oedd modd dileu allwedd adfer eich cyfrif.
rk-refresh-key-1 = Adnewyddu'r allwedd adfer cyfrif
rk-content-explain = Adfer eich manylion pan fyddwch yn anghofio'ch cyfrinair.
rk-cannot-verify-session-4 = Ymddiheuriadau, bu anhawster wrth gadarnhau eich sesiwn
rk-remove-modal-heading-1 = Tynnu allwedd adfer cyfrif?
rk-remove-modal-content-1 =
    Os byddwch yn ailosod eich cyfrinair, ni fydd modd i chi
    defnyddio'ch allwedd adfer cyfrif i gael mynediad i'ch data. Nid oes modd i chi ddadwneud y weithred hon.
rk-remove-error-2 = Nid oedd modd dileu allwedd adfer eich cyfrif.
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Dileu allwedd adfer cyfrif

## Secondary email sub-section on main Settings page

se-heading = Ail e-bost
    .header = Ail E-bost
se-cannot-refresh-email = Ymddiheuriadau, bu anhawster wrth adnewyddu'r e-bost hwnnw.
se-cannot-resend-code-3 = Ymddiheuriadau, bu anhawster wrth ail anfon y cod cadarnhau.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } yw eich prif e-bost nawr.
se-set-primary-error-2 = Ymddiheuriadau, bu anhawster wrth newid eich prif e-bost.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = Dilëwyd { $email } yn llwyddiannus.
se-delete-email-error-2 = Ymddiheuriadau, bu anhawster wrth ddileu'r e-bost hwn
se-verify-session-3 = Bydd angen i chi gadarnhau eich sesiwn gyfredol i gyflawni'r weithred hon.
se-verify-session-error-3 = Ymddiheuriadau, bu anhawster wrth gadarnhau eich sesiwn
# Button to remove the secondary email
se-remove-email =
    .title = Tynnu e-bost
# Button to refresh secondary email status
se-refresh-email =
    .title = Adnewyddu e-bost
se-unverified-2 = heb ei gadarnhau
se-resend-code-2 =
    Mae angen cadarnhau. <button>Ail anfonwch y cod cadarnhau</button>
    os nad yw yn eich blwch derbyn neu'ch ffolder sbam.
# Button to make secondary email the primary
se-make-primary = Gwneud yn brif gyfrif
se-default-content = Cael mynediad i'ch cyfrif os na allwch fewngofnodi i'ch prif e-bost.
se-content-note-1 = Sylwch: Fydd eich ail e-bost ddim yn adfer eich manylion — byddwch angen <a>allwedd adfer cyfrif</a> ar gyfer hynny.
# Default value for the secondary email
se-secondary-email-none = Dim

## Two Step Auth sub-section on Settings main page

tfa-row-header = Dilysu dau gam
tfa-row-enabled = Galluogwyd
tfa-row-disabled-status = Analluogwyd
tfa-row-action-add = Ychwanegu
tfa-row-action-disable = Analluogi
tfa-row-action-change = Newid
tfa-row-button-refresh =
    .title = Adnewyddu dilysu dau gam
tfa-row-cannot-refresh = Ymddiheuriadau, bu anhawster wrth adnewyddu'r dilysu dau gam.
tfa-row-enabled-description = Mae eich cyfrif wedi'i ddiogelu gan ddilysiad dau gam. Bydd angen i chi roi cod pas un-amser o'ch ap dilysu wrth fewngofnodi i'ch { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Sut mae hyn yn diogelu eich cyfrif
tfa-row-disabled-description-v2 = Helpwch i ddiogelu'ch cyfrif trwy ddefnyddio ap dilysu trydydd parti fel ail gam i fewngofnodi.
tfa-row-cannot-verify-session-4 = Ymddiheuriadau, bu anhawster wrth gadarnhau eich sesiwn
tfa-row-disable-modal-heading = Analluogi dilysu dau ffactor?
tfa-row-disable-modal-confirm = Analluogi
tfa-row-disable-modal-explain-1 =
    Fyddwch chi ddim yn gallu dadwneud y weithred hon.
    Mae gennych hefyd y dewis o <linkExternal>greu codau adfer wrth gefn newydd</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Mae dilysu dau gam wedi ei analluogi
tfa-row-cannot-disable-2 = Nid oedd modd analluogi dilysu dau gam.
tfa-row-verify-session-info = Mae angen i chi gadarnhau eich sesiwn gyfredol i osod dilysiad dau gam

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Drwy barhau, rydych yn cytuno i:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Telerau Gwasanaeth</termsLink> a <privacyLink>Hysbysiad Preifatrwydd</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Telerau Gwasanaeth</mozillaAccountsTos> a <mozillaAccountsPrivacy>Hysbysiad Preifatrwydd</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Drwy barhau, rydych yn cytuno i <mozillaAccountsTos>Amodau Gwasanaeth</mozillaAccountsTos> a <mozillaAccountsPrivacy>Hysbysiad Preifatrwydd</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Neu
continue-with-google-button = Parhau gyda { -brand-google }
continue-with-apple-button = Parhau gyda { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Cyfrif anhysbys
auth-error-103 = Cyfrinair anghywir
auth-error-105-2 = Cod cadarnhau annilys
auth-error-110 = Tocyn annilys
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Rydych chi wedi ceisio gormod o weithiau. Ceisiwch eto yn nes ymlaen.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Rydych wedi ceisio gormod o weithiau. Ceisiwch eto'n hwyrach { $retryAfter }.
auth-error-125 = Cafodd y cais ei rwystro am resymau diogelwch
auth-error-129-2 = Rydych wedi rhoi rhif ffôn annilys. Gwiriwch ef a rhowch gynnig arall arni.
auth-error-138-2 = Sesiwn heb ei gadarnhau
auth-error-139 = Rhaid i'r ail e-bost fod yn wahanol i'ch cyfeiriad e-bost
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Mae'r e-bost hwn ar gadw i gyfrif arall. Ceisiwch eto yn nes ymlaen neu defnyddiwch gyfeiriad e-bost gwahanol.
auth-error-155 = Heb ganfod tocyn TOTP
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Heb ganfod cod dilysu wrth gefn
auth-error-159 = Allwedd adfer cyfrif annilys
auth-error-183-2 = Cod cadarnhau annilys neu wedi dod i ben
auth-error-202 = Nid yw'r nodwedd wedi ei alluogi
auth-error-203 = Nid yw'r system ar gael, ceisiwch eto cyn bo hir.
auth-error-206 = Methu creu cyfrinair, cyfrinair wedi'i osod yn barod
auth-error-214 = Mae rhif ffôn adfer eisoes yn bodoli
auth-error-215 = Nid yw'r rhif ffôn adfer yn bodoli
auth-error-216 = Wedi cyrraedd terfyn neges destun
auth-error-218 = Methu tynnu ffôn adfer, codau dilysu wrth gefn ar goll.
auth-error-219 = Mae'r rhif ffôn hwn wedi'i gofrestru gyda gormod o gyfrifon. Rhowch gynnig ar rif gwahanol.
auth-error-224 = Heb ddod o hyd i'r cyfrinallwedd
auth-error-225 = Cyfrinallwedd eisoes wedi'i gofrestru
auth-error-226 = Wedi cyrraedd terfyn y cyfrinallwedd
auth-error-227 = Wedi methu dilysu'r cyfrinallwedd
auth-error-228 = Wedi methu cofrestri'r cyfrinallwedd
auth-error-233 = I greu cyfrinallwedd, gosodwch glo sgrin, PIN, ôl bys, neu adnabod wyneb ar eich dyfais neu allwedd ddiogelwch. Yna ceisiwch eto.
auth-error-238 = Methodd her y cyfrinallwedd
auth-error-239 = Ymddiheuriadau, doedd dim modd i ni allu dileu eich cyfrif. Ceisiwch eto, neu cysylltwch â'r tîm cymorth os yw'r broblem yn parhau.
auth-error-240 = Mae'r cyfrif hwn wedi'i analluogi
auth-error-999 = Gwall anhysbys
auth-error-1001 = Diddymwyd yr ymgais i fewngofnodi
auth-error-1002 = Daeth y sesiwn i ben. Mewngofnodwch i barhau.
auth-error-1003 = Mae storfa leol neu gwcis wedi'u hanalluogi o hyd
auth-error-1008 = Rhaid i'ch cyfrinair newydd fod yn wahanol
auth-error-1010 = Rhaid darparu cyfrinair dilys
auth-error-1011 = Mae angen e-bost dilys
auth-error-1018 = Dychwelwyd eich e-bost cadarnhau. E-bost wedi'i gamdeipio?
auth-error-1020 = E-bost wedi'i gamdeipio? Nid yw firefox.com yn wasanaeth e-bost dilys
auth-error-1031 = Mae'n rhaid i chi roi eich oed er mwyn cofrestru
auth-error-1032 = Rhaid rhoi oed dilys er mwyn cofrestru
auth-error-1054 = Cod dilysu dau gam annilys
auth-error-1056 = Cod dilysu wrth gefn annilys
auth-error-1062 = Ailgyfeirio annilys
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = E-bost wedi'i gamdeipio? Nid yw { $domain } yn wasanaeth e-bost dilys
auth-error-1066 = Nid oes modd defnyddio arallenwau e-bost i greu cyfrifon.
auth-error-1067 = Camdeipio'r e-bost?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Rhif sy'n gorffen gyda { $lastFourPhoneNumber }
oauth-error-1000 = Aeth rhywbeth o'i le. Caewch y tab hwn a cheisio eto.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Methodd gosod y cyfrinallwedd neu nid yw ar gael. Ceisiwch eto neu dewiswch ddull arall.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Dyw gosod cyfrinallwedd ddim yn bosib gyda'r ddyfais hon. Naill ai mae'r ddyfais eisoes wedi'i chofrestru neu cafodd y broses osod ei diddymu.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Wedi diddymu gosod y cyfrinallwedd. Ceisiwch eto.
passkey-registration-canceled-v2 = Daeth yr amser gosod cyfrinallwedd i ben neu cafodd ei diddymu.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Dysgu rhagor
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Dyw eich porwr neu ddyfais ddim yn cefnogi cyfrinallweddi.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Dysgu rhagor
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Doedd dim modd cwblhau gosod y cyfrinallwedd. Rhowch gynnig ar ddull neu ddyfais wahanol.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Dysgu rhagor
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Does dim modd gosod cyfrinallweddi  ar y dudalen hon. Defnyddiwch y wefan ddiogel a cheisiwch eto.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Mae'r cyfrinallwedd hwn eisoes wedi'i gofrestru. Defnyddiwch ef i fewngofnodi neu ychwanegu cyfrinallwedd gwahanol.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Doedd dim modd cael mynediad i'r dilysydd. Ceisiwch eto neu dewiswch ddull arall.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Dyw gosod cyfrinallweddi ddim ar gael gyda'r ddyfais hon. Rhowch gynnig ar ddull neu ddyfais arall.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Wedi methu gosod y cyfrinallwedd. Ceisiwch eto neu dewiswch ddull arall.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Methu mewngofnodi gyda chyfrinallwedd
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Ceisiwch eto neu ddefnyddio dewis mewngofnodi arall.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Sut i ddefnyddio cyfrinallweddi
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Wedi methu mewngofnodi gyda'r cyfrinallwedd neu nid yw ar gael. Ceisiwch eto neu dewiswch ddull arall.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Dyw gosod cyfrinallwedd ddim yn bosib gyda'r ddyfais hon. Ceisiwch eto neu dewiswch ddull arall.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Daeth y terfyn amser ar y cais am gyfrinallwedd. Ceisiwch eto.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Daeth terfyn amser ar gyfer mewngofnodi gyda'r cyfrinallwedd. Ceisiwch eto.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Dyw eich porwr neu ddyfais ddim yn cefnogi cyfrinallweddi.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Does dim modd defnyddio cyfrinallweddi ar y dudalen hon. Gwiriwch eich bod ar y wefan ddiogel gywir a rhowch gynnig arall arni. diogel cywir a rhowch gynnig arall arni.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Aeth rhywbeth o'i le gyda'ch cyfrinallwedd. Ceisiwch eto neu defnyddiwch ddull mewngofnodi arall.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Doedd dim modd cael mynediad i'r dilysydd. Ceisiwch eto neu defnyddiwch ddull mewngofnodi arall.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Aeth rhywbeth o'i le. Ceisiwch eto neu dewiswch ddull mewngofnodi arall.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Cyfrinallwedd heb ei adnabod. Defnyddiwch ddull mewngofnodi arall.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Rydych wedi mewngofnodi i { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-bost wedi'i gadarnhau
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Mewngofnodi wedi ei gadarnhau
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Mewngofnodwch i'r { -brand-firefox } hwn i gwblhau'r gosod
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Mewngofnodi
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Yn dal i ychwanegu dyfeisiau? Mewngofnodwch i { -brand-firefox } ar ddyfais arall i orffen y gosod
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Mewngofnodwch i { -brand-firefox } ar ddyfais arall i orffen y gosod
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Eisiau cael eich tabiau, nodau tudalen, a chyfrineiriau ar ddyfais arall?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Cysylltu dyfais arall
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Nid nawr
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Mewngofnodwch i { -brand-firefox } Android i orffen y gosod
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Mewngofnodwch i { -brand-firefox } iOS i orffen y gosod
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Cysylltu dyfais arall

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Mae angen storfa leol a chwcis
cookies-disabled-enable-prompt-2 = Galluogwch cwcis a storfa leol yn eich porwr i gael mynediad i'ch cyfrif { -product-mozilla-account }. Bydd gwneud hynny yn galluogi swyddogaethau fel eich cofio rhwng sesiynau.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Ceisiwch eto
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Dysgu rhagor
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Mae angen cwcis a storfa leol

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Mewngofnodi neu greu cyfrif
index-header = Rhowch eich e-bost
index-sync-header = Ymlaen i'ch { -product-mozilla-account }
index-sync-subheader = Cydweddwch eich cyfrineiriau, tabiau a nodau tudalen ym mhob man rydych yn defnyddio { -brand-firefox }.
index-relay-header = Crëwch arallenw e-bost
index-relay-subheader = Rhowch y cyfeiriad e-bost lle yr hoffech anfon e-byst ymlaen o'ch e-bost ag arallenw.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Ymlaen i { $serviceName }
index-subheader-default = Ymlaen i osodiadau'r cyfrif
index-cta = Cofrestrwch neu fewngofnodwch
index-account-info = Mae { -product-mozilla-account } hefyd yn datgloi mynediad i fwy o gynnyrch sy'n diogelu preifatrwydd gan { -brand-mozilla }.
index-email-input =
    .label = Rhowch eich e-bost
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Cyfrif wedi ei ddileu'n llwyddiannus
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Mae eich data cydweddu wedi'i ddileu o weinyddion { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Mae eich data cydweddu wedi'i ddileu o weinyddion { -brand-mozilla }. Bydd data yn cydweddu yn ôl lle bynnag yr ydych dal wedi mewngofnodi.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Dychwelwyd eich e-bost cadarnhau. E-bost wedi'i gamdeipio?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Hepgor y cyfrinair tro nesaf?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Rydych chi wedi mewngofnodi, ac mae cydweddu ymlaen
inline-passwordless-sync-setup-heading = Hepgor y cyfrinair tro nesaf?
inline-passwordless-sync-setup-description = Defnyddiwch y cyfrinallwedd hwn i fewngofnodi'n gyflymach.
inline-passwordless-sync-setup-enable-button = Galluogi cyfrinallwedd
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Wrthi'n galluogi…
inline-passwordless-sync-setup-not-now-button = Nid nawr
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Mae'r cyfrinallwedd hwn wedi'i alluogi ar gyfer mewngofnodi cydweddu
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Wnaeth cadarnhau'r cyfrinallwedd ddim gorffen
inline-passwordless-sync-setup-error-cancelled-description = Cadarnhewch gyda'ch cyfrinallwedd i hepgor y cyfrinair tro nesaf.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Doedd dim modd i ni alluogi'r cyfrinallwedd hwn ar gyfer mewngofnodi cydweddu. Bydd angen eich cyfrinair y tro nesaf.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Wps! Nid oedd modd i ni greu allwedd adfer eich cyfrif. Ceisiwch eto yn nes ymlaen.
inline-recovery-key-setup-recovery-created = Crëwyd yr allwedd adfer cyfrif.
inline-recovery-key-setup-download-header = Diogelwch eich cyfrif
inline-recovery-key-setup-download-subheader = Llwythwch ef i lawr a'i gadw
inline-recovery-key-setup-download-info = Cadwch yr allwedd hon yn rhywle y byddwch chi'n ei gofio - fyddwch chi ddim yn gallu dychwelyd i'r dudalen hon yn nes ymlaen.
inline-recovery-key-setup-hint-header = Argymhelliad diogelwch
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Creu allwedd adfer cyfrif
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Llwythwch eich allwedd adfer i lawr
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Ychwanegu awgrym allwedd adfer
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Dewiswch ddull adfer
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Cadw eich codau wrth gefn
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Cadarnhau'r cod wrth gefn
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Ychwanegu ffôn adfer
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Cadarnhau'r ffôn adfer
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Dilysiad dau gam ymlaen

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Diddymu'r gosodiad
inline-totp-setup-continue-button = Parhau
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Ychwanegwch haen o ddiogelwch i'ch cyfrif drwy ofyn am godau dilysu o un o'r <authenticationAppsLink>apiau dilysu hyn</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Galluogwch ddilysu dau gam <span>i fynd i osodiadau'r cyfrif</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Galluogwch ddilysu dau-gam <span>i fynd i { $serviceName }</span>
inline-totp-setup-ready-button = Yn barod
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Sganiwch y cod dilysu <span>i fynd i { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Rhowch y cod â llaw <span>i fynd i { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Sganiwch y cod dilysu <span>i fynd i osodiadau'r cyfrif</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Rhowch y cod â llaw <span>i fynd i osodiadau'r cyfrif</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Teipiwch yr allwedd gyfrinachol hon yn eich ap dilysu. <toggleToQRButton>Sganio cod QR yn lle hynny?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Sganiwch y cod QR yn eich ap dilysu ac yna rhowch y cod dilysu y mae'n ei ddarparu. <toggleToManualModeButton>Methu sganio'r cod?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Unwaith y bydd wedi'i gwblhau, bydd yn dechrau cynhyrchu codau dilysu i chi eu rhoi.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Cod dilysu
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Mae angen cod dilysu
tfa-qr-code-alt = Defnyddiwch y cod { $code } i osod dilysiad dau gam mewn rhaglenni sy'n ei gefnogi.
inline-totp-setup-page-title = Dilysu dau gam
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Gosod dilysu dau gam
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Cysylltu eich ap dilysu

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Heb ganfod y dudalen
page-not-found-description = Dyw'r dudalen rydych wedi gofyn amdani heb ei chanfod. Rydym wedi cael ein hysbysu a byddwn yn trwsio unrhyw ddolenni sydd efallai wedi'u torri.
page-not-found-home-button = Cartref
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Heb ganfod y dudalen

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Ydych chi newydd fewngofnodi i { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Iawn, yn cymeradwyo'r ddyfais
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Os nad chi oedd hwn, <a>newidiwch eich cyfrinair</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Cymeradwyo mewngofnodi i { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Dyfais wedi'i gysylltu
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Rydych nawr yn cydweddu â: { $deviceFamily } ar { $deviceOS }
pair-auth-complete-sync-benefits-text = Nawr gallwch chi gael mynediad i'ch tabiau agored, cyfrineiriau a nodau tudalen ar eich holl ddyfeisiau.
pair-auth-complete-see-tabs-button = Gweld tabiau o ddyfeisiau wedi'u cydweddu
pair-auth-complete-manage-devices-link = Rheoli dyfeisiau

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Rydych chi'n barod i anfon rhai tabiau
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = Mae { $deviceFamily } at gyfer { $deviceOS } wedi'i gysylltu.
pair-auth-complete-send-tab-benefits = Mae croeso i chi anfon tabiau agored, cyfrineiriau a nodau tudalen rhwng dyfeisiau ar unwaith.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Dyfais wedi'i gysylltu
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Yn barod i anfon tabiau

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Rhowch y cod dilysu <span>i barhau i osodiadau cyfrif</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Rhowch god dilysu <span>i barhau i { $serviceName }</span>
auth-totp-instruction = Agorwch eich ap dilysu a rhowch y cod dilysu y mae'n ei gynnig.
auth-totp-input-label = Rhowch y cod 6 digid
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Cadarnhau
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Mae angen cod dilysu
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Paru gyda dilysu dau gam

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Mae angen cymeradwyaeth nawr <span>o'ch dyfais arall</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Cymeradwyo ar eich dyfais arall

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Methodd paru dyfeisiau
pair-failure-message-v2 = Doedd dim modd cwblhau'r gosod. Mewngofnodwch gyda'ch e-bost.
pair-failure-try-again-link = Ceisiwch eto
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Methodd y paru dyfais

## Pair index page

pair-sync-header = Cydweddwch { -brand-firefox } ar eich ffôn neu dabled
pair-cad-header-v2 = Cysylltwch ddyfais arall
pair-already-have-firefox-paragraph = Oes gennych chi { -brand-firefox } ar ffôn neu dabled yn barod?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Cydweddwch eich dyfais
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Neu lwytho i lawr
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Sganiwch i lwytho i lawr { -brand-firefox } ar gyfer ffôn symudol, neu anfonwch <linkExternal>dolen llwytho i lawr</linkExternal> i chi'ch hun.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Nid nawr
pair-take-your-data-message = Ewch â'ch tabiau, nodau tudalen, a chyfrineiriau i le bynnag rydych chi'n defnyddio { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Cychwyn arni
# This is the aria label on the QR code image
pair-qr-code-aria-label = Cod QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Cydweddu eich profiad gyda { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Gweld eich cyfrineiriau wedi'u cadw, tabiau, hanes pori a mwy - ar draws eich holl ddyfeisiau.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Llwythwch i lawr neu agor { -brand-firefox } ar y ddyfais lle rydych chi am anfon tabiau
# Legend for the radio button fieldset
pair-choice-legend = Dewiswch ddewis i barhau:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Mae gen i { -brand-firefox } ar gyfer ffôn symudol yn barod
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Dechreuwch eich cydweddu nawr os oes gennych chi eisoes { -brand-firefox } ar eich dyfais symudol.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Does gen i ddim { -brand-firefox } ar gyfer ffôn symudol
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Llwythwch { -brand-firefox } i lawr ar eich dyfais symudol, yna dechrau eich cydweddu.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Parhau
# Success banner shown after signing in
pair-signed-in-successfully = Wedi mewngofnodi'n llwyddiannus!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Cyfrif wedi'i greu. Rydych chi nawr yn cydweddu.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Cyfrinair wedi'i greu. Rydych chi nawr yn cydweddu.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Llwythwch { -brand-firefox } i lawr ar gyfer ffôn symudol
# Description for the download screen
pair-download-description = I gydweddu { -brand-firefox } ar eich ffôn neu dabled, yn gyntaf mae angen i chi lwytho { -brand-firefox } i lawr ar gyfer dyfeisiau symudol. Dyma sut:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Cam { $stepNumber }</b>: Llwythwch { -brand-firefox } i lawr drwy sganio'r cod QR hwn gyda'r camera ar eich dyfais symudol:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Cam { $stepNumber }</b>: Dewiswch "Parhau i gydweddu" i gydweddu eich profiad o { -brand-firefox } ar eich dyfais symudol.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Parhau i gydweddu
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Cysylltu dyfais arall
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Anfon tabiau i ddyfais arall
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Llwythwch { -brand-firefox } i lawr ar gyfer symudol

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Dyfais wedi'i gysylltu
pair-success-message-2 = Roedd y paru'n llwyddiant.
pair-success-tab-close-message = Bydd y tab hwn yn cael ei gau'n awtomatig gan { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Dyfais wedi'i gysylltu

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Cadarnhau paru <span>{ $email }</span>
pair-supp-allow-confirm-button = Cadarnhau paru
pair-supp-allow-cancel-link = Diddymu
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Cadarnhau paru

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Mae angen cymeradwyaeth nawr <span>o'ch dyfais arall</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Cymeradwyo ar eich dyfais arall

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Paru gan ddefnyddio ap
pair-unsupported-message = Oeddech chi'n defnyddio camera'r system? Rhaid i chi baru o fewn ap { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Wps! Mae'n edrych yn debyg nad ydych chi'n defnyddio { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Newidiwch i { -brand-firefox } ac agorwch y dudalen hon i gysylltu dyfais arall.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Wps! Mae'n edrych yn debyg nad ydych chi'n defnyddio { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Yn cysylltu eich dyfais symudol â'ch { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Agorwch { -brand-firefox } ar eich cyfrifiadur, ewch i <b>firefox.com/pair</b>, a dilynwch y cyfarwyddiadau ar y sgrin i gysylltu eich dyfais symudol.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Dysgu rhagor
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Wps! Aeth rhywbeth o'i le.
pair-unsupported-desktop-firefox-fallback-message-v2 = Caewch y tab hwn a cheisiwch eto.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Mae angen { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Paru gan ddefnyddio ap
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Cysylltu eich dyfais symudol
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Aeth rhywbeth o'i le

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Cymeradwyo mewngofnodi?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Iawn, cymeradwyo'r mewngofnodi
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Nid chi? <changePassword>Newidiwch eich cyfrinair</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Cymeradwyo mewngofnodi

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Parhewch ar eich dyfais symudol
pair2-authority-continue-on-mobile-description = Dilynwch y camau ar eich ffôn neu dabled.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Diddymu
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Parhau ar eich dyfais symudol

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Agor { -brand-firefox } i gydweddu
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = I osod cydweddu ar draws dyfeisiau, agorwch { -brand-firefox } ar y ddyfais hon ac ewch i <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Llwytho { -brand-firefox } i lawr
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Agor { -brand-firefox } i gydweddu

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Sganiwch i gysylltu eich dyfais symudol
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Sganiwch y cod QR gyda'ch ffôn neu dabled i gydweddu nodau tudalen, tabiau a nodweddion eraill eich { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Cod QR i gysylltu eich dyfais symudol
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Ffyrdd eraill o fewngofnodi
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Hepgor am nawr
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Sganio i gysylltu eich dyfais symudol

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Mae eich dyfais wedi'i gysylltu
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Wrthi'n cydweddu. Gall gymryd peth amser i'ch data wedi'i gydweddu ymddangos. Mae croeso i chi barhau i bori.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Rheoli gosodiadau cydweddu
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Dyfais wedi'i gysylltu

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Dal eisiau cysylltu dyfais?
pair2-authority-timeout-and-cancel-timeout-description = Mae'n edrych fel bod ein amser wedi dod i ben. Ceisiwch eto os ydych dal eisiau cysylltu eich dyfais symudol a chydweddu eich data { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Wedi'i Ddiddymu
pair2-authority-timeout-and-cancel-canceled-description = Os ydych chi'n newid eich meddwl neu eisiau cysylltu dyfais wahanol, ceisiwch eto.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Ceisiwch eto
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Gosodiadau cydweddu
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Cysylltiad wedi dod i ben
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Peidio paru

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Un cam olaf i gydweddu
pair2-supplicant-approve-sign-in-instruction = Cymeradwyo'r mewngofnodi ar eich cyfrifiadur.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Diddymu
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Un cam olaf i gydweddu

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Cysylltu'r ddyfais hon â'ch cyfrif?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Cysylltu
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Diddymu
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Cysylltu'r ddyfais hon

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Agor { -brand-firefox } ar y ddyfais hon
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Llwythwch { -brand-firefox } i lawr i gydweddu nodau tudalen, hanes, a mwy ar draws dyfeisiau.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Parhau yn { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Yn agor { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Llwytho { -brand-firefox } i lawr
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Mae gen i { -brand-firefox } yn barod
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Dysgu rhagor
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Agor { -brand-firefox } ar y ddyfais hon

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Gorffen paru yn yr ap

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = I gysylltu dyfais
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Ar eich cyfrifiadur, agorwch { -brand-firefox } ac ewch i <b>firefox.com/pair</b>, a dilynwch y cyfarwyddiadau ar y sgrin i gysylltu'r ddyfais symudol hon.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Dysgu rhagor
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Yn barod i sganio

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Mae eich dyfais wedi'i gysylltu
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Wrthi'n cydweddu. Gall gymryd peth amser i'ch data wedi'i gydweddu ymddangos. Mae croeso i chi barhau i bori.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Dyfais wedi'i gysylltu

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Mae'n edrych fel bod ein amser wedi dod i ben
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = I gysylltu eich dyfais symudol a chydweddu eich data { -brand-firefox }, ewch i <b>firefox.com/pair</b> ar eich cyfrifiadur.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Wedi'i Ddiddymu
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = I gysylltu dyfais unrhyw bryd, ewch i <b>firefox.com/pair</b> ar eich cyfrifiadur.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Mae'r ddyfais hon eisoes wedi mewngofnodi
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = I gysylltu â'ch cyfrif bwrdd gwaith, allgofnodwch o { -brand-firefox } ar y ddyfais hon, yna ewch i <b>firefox.com/pair</b> ar eich cyfrifiadur i gwblhau mewngofnodi.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Cysylltiad wedi dod i ben
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Peidio paru
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Dyfais wedi mewngofnodi yn barod

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = Mae { $serviceName } eisiau mynediad i:
permissions-label-email = Cyfeiriad e-bost
permissions-label-display-name = Enw dangos
permissions-label-avatar = Disgrifiad o'r cyfrif
permissions-continue-button = Parhau
permissions-cancel-button = Diddymu
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Adolygu'r caniatâd

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Newidiwch eich cyfrinair
force-password-change-info = Rydym wedi canfod ymddygiad amheus ar eich cyfrif { -product-mozilla-account }. I ddiogelu eich cyfrif, crëwch gyfrinair newydd. Byddwch yn defnyddio'r cyfrinair hwn i fewngofnodi eto i'ch holl wasanaethau { -product-mozilla-account }.
force-password-change-data-info = Bydd hanes, nodau tudalen, mewngofnodi a data personol eraill sydd heb eu cydweddu'n cael eu colli.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Newid eich cyfrinair

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = Cyfrif { -product-mozilla-account } wedi'i gadarnhau
service-welcome-signin-success-banner = Wedi mewngofnodi'n llwyddiannus!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Nesaf: Troi VPN ymlaen
service-welcome-vpn-description = Un cam arall i hybu preifatrwydd eich porwr. Ewch i'r panel sydd ar agor a'i droi ymlaen.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Troi'r VPN ymlaen

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Creu cyfrinair i gydweddu
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Mae hyn yn amgryptio eich data. Mae angen iddo fod yn wahanol i gyfrinair eich cyfrif { -brand-google } neu { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Mae'r cyfrinair hwn yn amgryptio'ch data wedi'i gydweddu ac yn ei gadw'n ddiogel.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Creu cyfrinair i gydweddu

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Arhoswch, rydych chi'n cael eich ailgyfeirio i'r rhaglen awdurdodedig.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Rhowch allwedd adfer eich cyfrif
account-recovery-confirm-key-instruction = Mae'r allwedd hon yn adennill eich data pori wedi'i amgryptio, fel cyfrineiriau a nodau tudalen, o weinyddion { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Rhowch allwedd adfer eich cyfrif 32 nod
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Eich awgrym cadw yw:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Parhau
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Methu â dod o hyd i allwedd adfer eich cyfrif?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Ailosod cyfrinair gydag allwedd adfer

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Creu cyfrinair newydd
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Wedi gosod y cyfrinair
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Ymddiheuriadau, bu anhawster wrth osod eich cyfrinair.
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Defnyddiwch allwedd adfer cyfrif
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Mae eich cyfrinair wedi cael ei ail osod.
reset-password-complete-banner-message = Peidiwch ag anghofio cynhyrchu allwedd adfer cyfrif newydd o'ch gosodiadau { -product-mozilla-account } i atal problemau mewngofnodi yn y dyfodol.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Creu cyfrinair newydd
confirm-backup-code-reset-password-input-label = Rhowch y cod 10 nod
confirm-backup-code-reset-password-confirm-button = Cadarnhau
confirm-backup-code-reset-password-subheader = Rhowch y cod dilysu wrth gefn
confirm-backup-code-reset-password-instruction = Rhowch un o'r codau untro y gwnaethoch chi eu cadw pan wnaethoch chi osod dilysiad dau gam.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Ydych chi wedi'ch cloi allan?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Ailosod cyfrinair gyda chod wrth gefn

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Gwiriwch eich e-bost
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Anfonwyd cod cadarnhau i <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Rhowch god 8 digid o fewn 10 munud
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Parhau
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Ail-anfon y cod
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Defnyddiwch gyfrif gwahanol
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Gwirio'ch e-bost i ailosod eich cyfrinair

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Ailosod eich cyfrinair
confirm-totp-reset-password-subheader-v2 = Rhowch god dilysu dau gam
confirm-totp-reset-password-instruction-v2 = Gwiriwch eich <strong>ap dilysu</strong> i ailosod eich cyfrinair.
confirm-totp-reset-password-trouble-code = Trafferth cyflwyno'r cod?
confirm-totp-reset-password-confirm-button = Cadarnhau
confirm-totp-reset-password-input-label-v2 = Rhowch y cod 6 digid
confirm-totp-reset-password-use-different-account = Defnyddiwch gyfrif gwahanol
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Ailosod cyfrinair gyda dilysiad dau gam

## ResetPassword start page

password-reset-flow-heading = Ailosod eich cyfrinair
password-reset-forgot-heading = Wedi anghofio eich cyfrinair?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Ceisiwch fewngofnodi gyda { -brand-google }, { -brand-apple }, neu gyfrinallwedd yn lle hynny.</signInLink> Neu rhowch eich e-bost a byddwn yn anfon cod atoch chi i ailosod eich cyfrinair.
password-reset-email-input =
    .label = Rhowch eich e-bost
password-reset-submit-button-2 = Parhau
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Gall ailosod eich cyfrinair effeithio ar p'un eich bod yn gallu adennill data porwr wedi'i gydweddu. <learnMoreLink>Dysgu rhagor</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Ailosod eich cyfrinair

## ResetPasswordConfirmed

reset-password-complete-header = Mae eich cyfrinair wedi ei ailosod
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Parhau i { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Ailosod cyfrinair wedi'i gwblhau

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Ailosod eich cyfrinair
password-reset-recovery-method-subheader = Dewiswch ddull adfer
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Gadewch i ni wneud yn siŵr mai chi sy'n defnyddio'ch dulliau adfer.
password-reset-recovery-method-phone = Ffôn adfer
password-reset-recovery-method-code = Codau dilysu wrth gefn
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [zero] { $numBackupCodes } codau'n weddill
        [one] { $numBackupCodes } cod yn weddill
        [two] { $numBackupCodes } god yn weddill
        [few] { $numBackupCodes } cod yn weddill
        [many] { $numBackupCodes } chod yn weddill
       *[other] { $numBackupCodes } cod yn weddill
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Bu anhawster wrth anfon cod i'ch ffôn adfer
password-reset-recovery-method-send-code-error-description = Ceisiwch eto yn nes ymlaen neu defnyddio eich codau dilysu wrth gefn.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Ailosod cyfrinair gyda dull adfer

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Ailosod eich cyfrinair
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Rhowch y cod adfer
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Anfonwyd cod 6 digid i'r rhif ffôn sy'n gorffen gyda <span>{ $lastFourPhoneDigits }</span> drwy neges destun. Daw'r cod hwn i ben ar ôl 5 munud. Peidiwch â rhannu’r cod hwn ag unrhyw un.
reset-password-recovery-phone-input-label = Rhowch y cod 6 digid
reset-password-recovery-phone-code-submit-button = Cadarnhau
reset-password-recovery-phone-resend-code-button = Ail-anfon y cod
reset-password-recovery-phone-resend-success = Anfonwyd y cod
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Ydych chi wedi'ch cloi allan?
reset-password-recovery-phone-send-code-error-heading = Bu anhawster wrth anfon cod
reset-password-recovery-phone-code-verification-error-heading = Bu anhawster wrth wirio'ch cod
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Ceisiwch eto'n ddiweddarach.
reset-password-recovery-phone-invalid-code-error-description = Mae'r cod yn annilys neu wedi dod i ben.
reset-password-recovery-phone-invalid-code-error-link = Defnyddio codau dilysu wrth gefn yn lle hynny?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Ailosod cyfrinair gyda ffôn adfer
reset-password-with-recovery-key-verified-page-title = Mae'r cyfrinair wedi ei ailosod yn llwyddiannus
reset-password-complete-new-password-saved = Cyfrinair newydd wedi'i gadw!
reset-password-complete-recovery-key-created = Mae allwedd adfer cyfrif newydd wedi'i chreu. Llwythwch hi i lawr a'i chadw nawr.
reset-password-complete-recovery-key-download-info = Mae'r allwedd hon yn hanfodol ar gyfer adfer data os byddwch yn anghofio eich cyfrinair. <b>Llwythwch hi i lawr a'i chadw'n ddiogel nawr, gan na fydd modd i chi allu cyrchu'r dudalen hon eto yn nes ymlaen.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Ychwanegu awgrym allwedd adfer

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Gwall 500
server-error-description = O diar, aeth rhywbeth o'i le yno. Rydym wedi cael ein hysbysu a byddwn yn dechrau gweithio ar ei drwsio.
server-error-home-button = Cartref
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Gwall gweinydd

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Gwall:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Wrthi'n dilysu mewngofnod…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Gwall cadarnhau
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Mae'r ddolen dilysu wedi dod i ben
signin-link-expired-message-2 = Mae'r ddolen a gliciwyd gennych wedi dod i ben neu eisoes wedi'i defnyddio.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Gwall cadarnhau mewngofnodi
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Cadarnhau mewngofnodi

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Rhoi eich cyfrinair
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Mewngofnodi
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Dewis dull mewngofnodi
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Rhowch eich cyfrinair <span>ar gyfer eich cyfrif { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Cychwyn cydweddu
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Parhau i { $serviceName }
signin-subheader-without-logo-default = Parhau i osodiadau cyfrif
signin-button = Mewngofnodi
signin-header = Mewngofnodi
signin-use-a-different-account-link = Defnyddiwch gyfrif gwahanol
signin-forgot-password-link = Wedi anghofio'r cyfrinair?
signin-password-button-label = Cyfrinair
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.
signin-code-expired-error = Cod wedi dod i ben. Mewngofnodwch eto.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Aeth rhywbeth o'i le. Mewngofnodwch eto.
signin-account-locked-banner-heading = Ailosodwch eich cyfrinair
signin-account-locked-banner-description = Rydym wedi cloi eich cyfrif i'w gadw'n ddiogel rhag gweithgarwch amheus.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Ailosodwch eich cyfrinair i fewngofnodi

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Mae nodau ar goll yn y ddolen rydych newydd ei chlicio ac efallai wedi ei dorri gan eich rhaglen e-bost. Copïwch y cyfeiriad yn ofalus a cheisiwch eto.
report-signin-header = Adrodd ar fewngofnodi heb ganiatâd?
report-signin-body = Rydych wedi derbyn e-bost am ymgais i gael mynediad at eich cyfrif. Hoffech chi adrodd am hyn fel digwyddiad amheus?
report-signin-submit-button = Adroddiad gweithgaredd
report-signin-support-link = Pam mae hyn yn digwydd?
report-signin-error = Ymddiheuriadau, bu anhawster wrth gyflwyno'r adroddiad.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Rhoi gwybod am fewngofnodi anawdurdodedig
signin-bounced-header = Ymddiheuriadau. Rydym wedi cloi eich  cyfrif.
# $email (string) - The user's email.
signin-bounced-message = Cafodd yr e-bost cadarnhau roeddem wedi ei anfon i { $email } ei ddychwelyd ac rydym wedi cloi eich cyfrif er mwyn diogelu eich data { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Os yw hwn yn gyfrif e-bost dilys, <linkExternal>gadewch i ni wybod</linkExternal> a byddwn yn gallu helpu i ddatgloi eich cyfrif.
signin-bounced-create-new-account = Ddim yn berchen ar yr e-bost hwn? Crëwch gyfrif newydd
back = Nôl
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Cyfrif wedi'i gloi

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Gorffen mewngofnodi
signin-passkey-fallback-heading = Rhowch eich cyfrinair i gydweddu
signin-passkey-fallback-body = Er mwyn cadw'ch data'n ddiogel, mae angen i chi roi'ch cyfrinair pan fyddwch chi'n defnyddio'r cyfrinallwedd hon.
signin-passkey-fallback-password-label = Cyfrinallwedd
signin-passkey-fallback-continue = Parhau
signin-passkey-fallback-forgot-password-link = Wedi anghofio'r cyfrinair?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Mae angen cyfrinair ar y ddyfais hon
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Does dim modd i'r porwr neu'r ddyfais hyn ddefnyddio'ch cyfrinallwedd ei hun i fewngofnodi i gydweddu.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Doedd dim modd i'ch cyfrinallwedd ddatgloi cydweddu
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Aeth rhywbeth o'i le, felly bydd angen eich cyfrinair y tro yma.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Dysgu rhagor
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Rhoi eich cyfrinair i gydweddu

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Rhowch y cod dilysu
signin-passwordless-code-subheading = Dim ond un cam y mae mewngofnodi yn ei gymryd pan fyddwch yn defnyddio'r cod hwn.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munud.
        [zero] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munudau.
        [two] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munud.
        [few] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munud.
        [many] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munud.
       *[other] Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn { $expirationMinutes } munud.
    }
signin-passwordless-code-input-label-v2 = Rhowch y cod 6 digid
signin-passwordless-code-confirm-button = Cadarnhau
signin-passwordless-code-required-error = Mae angen codi dilys
signin-passwordless-code-expired = Cod wedi dod i ben?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] E-bostio cod newydd ymhen { $seconds } eiliad
        [zero] E-bostio cod newydd ymhen { $seconds } eiliadau
        [two] E-bostio cod newydd ymhen { $seconds } eiliad
        [few] E-bostio cod newydd ymhen { $seconds } eiliad
        [many] E-bostio cod newydd ymhen { $seconds } eiliad
       *[other] E-bostio cod newydd ymhen { $seconds } eiliad
    }
signin-passwordless-code-resend-link = E-bostio cod newydd.
signin-passwordless-code-resend-error = Aeth rhywbeth o'i le. Doedd dim modd anfon cod newydd.
signin-passwordless-code-other-account-link = Defnyddio cyfrif gwahanol

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Dim ond un cam y mae cofrestru'n ei gymryd pan fyddwch chi'n defnyddio'r cod hwn.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Mae dilysu dau gam wedi'i alluogi ar eich cyfrif. Mewngofnodwch gyda'ch cyfrinair.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Mewngofnodi gyda chod e-bost
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Cofrestru gyda chod e-bost

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Mewngofnodi
signin-recovery-method-subheader = Dewiswch ddull adfer
signin-recovery-method-details = Gadewch i ni sicrhau mai chi sy'n defnyddio'ch dulliau adfer.
signin-recovery-method-phone = Ffôn adfer
signin-recovery-method-code-v2 = Codau dilysu wrth gefn
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [zero] { $numBackupCodes } codau'n weddill
        [one] { $numBackupCodes } cod yn weddill
        [two] { $numBackupCodes } god yn weddill
        [few] { $numBackupCodes } cod yn weddill
        [many] { $numBackupCodes } cod yn weddill
       *[other] { $numBackupCodes } cod yn weddill
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Bu problem wrth anfon cod i'ch ffôn adfer
signin-recovery-method-send-code-error-description = Ceisiwch eto yn nes ymlaen neu defnyddiwch eich codau dilysu wrth gefn.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Mewngofnodi gyda dull adfer

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Mewngofnodi
signin-recovery-code-sub-heading = Rhowch god dilysu wrth gefn
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Rhowch un o'r codau un-tro y gwnaethoch chi eu cadw pan wnaethoch chi osod dilysiad dau gam.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Rhowch god 10 nod
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Cadarnhau
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Defnyddiwch ffôn adfer
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Ydych chi wedi'ch cloi allan?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Mae angen cod dilysu wrth gefn
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Bu problem wrth anfon cod i'ch ffôn adfer
signin-recovery-code-use-phone-failure-description = Ceisiwch eto'n ddiweddarach.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Mewngofnodi gyda chod wrth gefn

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Mewngofnodi
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Rhowch y cod adfer
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Anfonwyd cod chwe digid i'r rhif ffôn sy'n gorffen â <span>{ $lastFourPhoneDigits }</span> drwy neges destun. Daw'r cod hwn i ben ar ôl 5 munud. Peidiwch â rhannu’r cod hwn ag unrhyw un.
signin-recovery-phone-input-label = Rhowch y cod 6 digid
signin-recovery-phone-code-submit-button = Cadarnhau
signin-recovery-phone-resend-code-button = Ail-anfon y cod
signin-recovery-phone-resend-success = Anfonwyd y cod
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Ydych chi wedi'ch cloi allan?
signin-recovery-phone-send-code-error-heading = Bu problem wrth anfon cod
signin-recovery-phone-code-verification-error-heading = Bu problem wrth wirio'ch cod
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Ceisiwch eto'n ddiweddarach.
signin-recovery-phone-invalid-code-error-description = Mae'r cod yn annilys neu wedi dod i ben.
signin-recovery-phone-invalid-code-error-link = Defnyddio codau dilysu wrth gefn yn lle hynny?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Wedi mewngofnodi yn llwyddiannus. Gall terfynau fod yn berthnasol os byddwch yn defnyddio'ch ffôn adfer eto.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Mewngofnodi gyda ffôn adfer

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Diolch am eich gwyliadwriaeth
signin-reported-message = Mae ein tîm wedi eu hysbysu. Mae adroddiadau fel hyn y ein cynorthwyo i gadw ymyrraeth allanol draw.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Adroddwyd am fewngofnodi

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Rhowch y cod cadarnhau <span> ar gyfer eich cyfrif { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn 5 munud.
signin-token-code-input-label-v2 = Rhowch y cod 6 digid
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Cadarnhau
signin-token-code-code-expired = Cod wedi dod i ben?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = E-bostiwch cod newydd.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [zero] E-bostiwch cod newydd ymhen { $seconds } eiliadau
        [two] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [few] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [many] E-bostiwch cod newydd ymhen { $seconds } eiliad
       *[other] E-bostiwch cod newydd ymhen { $seconds } eiliad
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Mae angen codi dilys
signin-token-code-resend-error = Aeth rhywbeth o'i le. Nid oedd modd anfon cod newydd.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Cadarnhau mewngofnodi gyda chod e-bost

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Mewngofnodi
signin-totp-code-subheader-v2 = Rhowch god dilysu dau gam
signin-totp-code-instruction-v4 = Gwiriwch eich <strong>ap dilysu</strong> i gadarnhau eich mewngofnodi.
signin-totp-code-input-label-v4 = Rhowch y cod 6 digid
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Pam mae angen i chi ddilysu?
signin-totp-code-aal-banner-content = Rydych chi wedi gosod dilysiad dau gam ar eich cyfrif, ond heb fewngofnodi gyda chod ar y ddyfais hon eto.
signin-totp-code-aal-sign-out = Allgofnodwch ar y ddyfais hon
signin-totp-code-aal-sign-out-error = Ymddiheuriadau, bu anhawster wrth i chi allgofnodi.
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Cadarnhau
signin-totp-code-other-account-link = Defnyddiwch gyfrif gwahanol
signin-totp-code-recovery-code-link = Trafferth cyflwyno cod?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Mae angen cod dilysu
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Mewngofnodi gyda dilysiad dau gam

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Awdurdodi'r mewngofnod hwn
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Gwiriwch eich e-bost am y cod awdurdodi anfonwyd at { $email }.
signin-unblock-code-input = Rhowch y cod awdurdodi
signin-unblock-submit-button = Parhau
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Mae angen cod awdurdodi
signin-unblock-code-incorrect-length = Rhaid i'r cod awdurdodi gynnwys 8 nod
signin-unblock-code-incorrect-format-2 = Dim ond llythrennau a/neu rifau y gall cod awdurdodi eu cynnwys
signin-unblock-resend-code-button = Ddim yn y blwch derbyn na'r sbam? Ail-anfon
signin-unblock-support-link = Pam mae hyn yn digwydd?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Awdurdodi'r mewngofnod hwn

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Cadarnhau eich e-bost
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Rhowch god cadarnhau <span>ar gyfer eich cyfrif { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Rhowch y cod anfonwyd at <email>{ $email }</email> o fewn 5 munud.
confirm-signup-code-input-label = Rhowch y cod 6 digid
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Cadarnhau
confirm-signup-code-sync-button = Cychwyn cydweddu
confirm-signup-code-code-expired = Cod wedi dod i ben?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = E-bostiwch god newydd.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [zero] E-bostiwch cod newydd ymhen { $seconds } eiliadau
        [two] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [few] E-bostiwch cod newydd ymhen { $seconds } eiliad
        [many] E-bostiwch cod newydd ymhen { $seconds } eiliad
       *[other] E-bostiwch cod newydd ymhen { $seconds } eiliad
    }
confirm-signup-code-success-alert = Cyfrif wedi'i gadarnhau'n llwyddiannus
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Mae angen cod cadarnhad
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Bydd { -brand-firefox } yn ceisio eich anfon yn ôl i ddefnyddio e-bost arallenw ar ôl i chi fewngofnodi.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Crëwch gyfrinair
signup-relay-info = Mae angen cyfrinair i reoli'ch e-byst ag arallenw yn ddiogel a chael mynediad at offer diogelwch { -brand-mozilla }.
signup-sync-info = Cydweddwch eich cyfrineiriau a nodau tudalen a rhagor ym mhob man rydych yn defnyddio { -brand-firefox }.
signup-sync-info-with-payment = Cydweddwch eich cyfrineiriau, dulliau talu a nodau tudalen, a rhagor ym mhob man rydych yn defnyddio { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Newid e-bost
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Creu eich cyfrif

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Mae cydweddu wedi'i droi ymlaen
signup-confirmed-sync-success-banner = Cyfrif { -product-mozilla-account } wedi'i gadarnhau
signup-confirmed-sync-button = Cychwyn pori
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Gall eich cyfrineiriau, dulliau talu, cyfeiriadau, nodau tudalen, hanes, a mwy gydweddu ym mhobman y byddwch yn defnyddio { -brand-firefox }.
signup-confirmed-sync-description-v2 = Gall eich cyfrineiriau, cyfeiriadau, nodau tudalen, hanes, a mwy gydweddu ym mhobman y byddwch yn defnyddio { -brand-firefox }.
signup-confirmed-sync-add-device-link = Ychwanegu dyfais arall
signup-confirmed-sync-manage-sync-button = Rheoli cydweddu
signup-confirmed-sync-set-password-success-banner = Cyfrinair cydweddu wedi'i greu
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Mae cydweddu wedi'i droi ymlaen

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Mae angen diweddaru { -brand-firefox }
update-firefox-description = Mae eich cyfrif { -product-mozilla-account } yn defnyddio nodweddion sydd ddim yn cael eu cefnogi yn eich fersiwn chi o { -brand-firefox }. Llwythwch i lawr a gosodwch y fersiwn diweddaraf o { -brand-firefox } i barhau.
update-firefox-download-button = Llwytho'r diweddariad diweddaraf i lawr
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Mae angen diweddaru { -brand-firefox }
