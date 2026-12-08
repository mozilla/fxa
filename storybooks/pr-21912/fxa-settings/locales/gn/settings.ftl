# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Oñemondo mba’eñemi ne ñanduti vevépe.
resend-link-success-banner-heading = Oñemondo juajuha ne ñanduti vevépe.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Embojuaju { $accountsEmail } ne ñomongetahápe og̃uahẽ hag̃ua apañuai’ỹre.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Tapykue
button-back-title = Tapykue

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Emboguejy ha eku’ejey
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Ore ñyro, oĩ apañuái hekopyahúvo ne mba’ete mba’eñemi jeguerujeyrã.

## ButtonPasskeySignin

button-passkey-signin = Eikekuaa ñe’ẽñemi reheve
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Eikekuaa tekorosãme…

## Dark mode toggle

dark-mode-toggle-light = Tesakã
dark-mode-toggle-dark = Ypytũ
dark-mode-toggle-system = Apopyvusu
dark-mode-toggle-label = Emoambue téma

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Mboguejypyre
datablock-copy =
    .message = Monguatiapyre
datablock-print =
    .message = Monguatiapyre

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Ayvu monguatiapyre
       *[other] Ayvukuéra monguatiapyre
    }
datablock-download-success =
    { $count ->
        [one] Ayvu mboguejypyre
       *[other] Ayvukuéra mboguejypyre
    }
datablock-print-success =
    { $count ->
        [one] Ayvu Ikuatiapyréva
       *[other] Ayvukuéra Ikuatiapyréva
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Monguatiapyre

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (ojekuaaporã’ỹva)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (ojekuaaporã’ỹva)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (ojekuaaporã’ỹva)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (ojekuaaporã’ỹva)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Tendatee ojekuaa’ỹva
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } { $genericOSName }-pe
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } { $deviceName }-pe
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP kundaharape: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Emohenda { -brand-firefox } peteĩva mba’e’okápe
firefox-promo-banner-mobile-description = Embojuehepa ne rendayke, techaukaha ha ñe’ẽñemi opaite ne mba’e’okápe. Avei, ipapapypa tekorosãme.
firefox-promo-banner-mobile-cta = Embojuaju ba’e’oka
firefox-promo-banner-switch-heading = Pya’e iñambue. Ndahasýi imohenda.
firefox-promo-banner-switch-description = Emoambuévo { -brand-firefox }-pe, eguerukuaa nde rechaukaha, ñe’ẽñemi, tembiasakue ha hetave mba’e ikatu hag̃uáicha eñepyrũ eikundaha apañuai’ỹre.
firefox-promo-banner-switch-cta = Eguerova { -brand-firefox }-pe

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Kuatiarogueguygua
# Link to the Mozilla accounts help site
footer-help-link = Pytyvõ
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Ñe’ẽ ha téma
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Ñe’ẽ
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Téma
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Téma

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Ñe’ẽñemi
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Ehai jey ñe’ẽñemi
form-password-with-inline-criteria-signup-submit-button = Emoheñói mba’ete
form-password-with-inline-criteria-reset-new-password =
    .label = Ñe’ẽñemi pyahu
form-password-with-inline-criteria-confirm-password =
    .label = Emoneĩ ñe'ẽñemi
form-password-with-inline-criteria-reset-submit-button = Emoheñói ñe’ẽñemi pyahu
form-password-with-inline-criteria-old-password-label =
    .label = Ñe’ẽñemi itujáva
form-password-with-inline-criteria-change-password-submit-button = Emoambue ñe’ẽñemi
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Ñe’ẽñemi
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Emoingejey ñe’ẽñemi
form-password-with-inline-criteria-set-password-submit-button = Eñepyrũ embojuehe
form-password-with-inline-criteria-match-error = Ko’ã ñe’ẽñemi ndojojoguái
form-password-with-inline-criteria-sr-too-short-message = Pe ñe’ẽñemi oguerekova’erã michĩ’vérõ 8 tai.
form-password-with-inline-criteria-sr-not-email-message = Pe ñe’ẽñemi ani oreko ne ñanduti veve kundaharape.
form-password-with-inline-criteria-sr-not-common-message = Pe ñe’ẽñemi ani oreko ñe’ẽñemi ojeporumeméva.
form-password-with-inline-criteria-sr-requirements-met = Pe ñe’ẽñemi haipyre ohechapava’erã ñe’ẽñemi oikotevẽva.
form-password-with-inline-criteria-sr-passwords-match = Ko’ã ñe’ẽñemi haipyre ojuehegua.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Ko korápe ahaiva’erã

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Ehai ayvu orekóva { $codeLength } tai eku’e hag̃ua
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Ehai ayvu orekóva { $codeLength } tai eku’e hag̃ua
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } Mba’ete mba’eñemi jeguerujeyrã
get-data-trio-title-backup-verification-codes = Ayvu ñemoneĩrã jeykekoha
get-data-trio-download-2 =
    .aria-label = Mboguejy
    .title = Mboguejy
get-data-trio-copy-2 =
    .aria-label = Monguatia
    .title = Monguatia
get-data-trio-print-2 =
    .aria-label = Ñemonguatia
    .title = Ñemonguatia

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Kyhyjerã
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Ema’ẽmi
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Kyhyjerã
authenticator-app-aria-label =
    .aria-label = Ñemoñeĩha ñemboguata
backup-codes-icon-aria-label-v2 =
    .aria-label = Ayvu ñemoneĩrã jeykekoha jurujapyre
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Ayvu ñemoneĩrã jeykekoha pe’apyre
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS guerujeyrã jurujapyre
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS guerujeyrã pe’apyre
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Canadá Poyvi
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Mongurusu
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Oĩporãva
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Myandypyre
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Comilla angular akatúa gotyo
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Emboty ñe’ẽmondo
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Ayvu
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Mbosako’i
error-icon-aria-label =
    .aria-label = Javy
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Ñemomarandu
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Estados Unidos poyvi
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Henyhẽhína
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Ñe’ẽñemi
hearts-broken-image-aria-label =
    .aria-label = Mohendaha ha pumbyry popegua korasõ jeka ra’ãnga reheve peteĩteĩvape
hearts-verified-image-aria-label =
    .aria-label = Mohendaha, pumbyry popegua ha tabléta korasõ otytýiva ra’ãnga reheve peteĩteĩvape
signin-recovery-code-image-description =
    .aria-label = Kuatiaite orekóva moñe’ẽrã kañymby.
signin-totp-code-image-label =
    .aria-label = Mba’e’oka ayvu kañymby 6 tai reheve.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Ta’ãnga ehechauka hag̃ua mba’ete mba’eñemi guerujeyrã.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Ta’ãnga ehechauka hag̃ua mba’ete mba’eñemi guerujeyrã.
password-image-aria-label =
    .aria-label = Ñemopyenda ehaikuaa hag̃ua ñe’ẽñemi jegueroike.
lightbulb-aria-label =
    .aria-label = Ta’ãnga ehechauka hag̃ua ñemoñe’ẽ moheñoimby ñembyatyha rendarã.
email-code-image-aria-label =
    .aria-label = Ta’ãnga ehechaukakuaa hag̃ua ñanduti veve ijayvúva.
recovery-phone-image-description =
    .aria-label = Pumbyrýpe og̃uahẽva ayvu ñe’ẽmondo jehaíva rehegua.
recovery-phone-code-image-description =
    .aria-label = Ayvu og̃uahẽva pumbyry popeguápe.
backup-recovery-phone-image-aria-label =
    .aria-label = Pumbyry popegua ikatuhápe eñe’ẽmondo
backup-authentication-codes-image-aria-label =
    .aria-label = Mba’e’oka rechaha ijayvúva
sync-clouds-image-aria-label =
    .aria-label = Arai ñembojuehe ra’ãnga’i ndive
confetti-falling-image-aria-label =
    .aria-label = Kuatia vore’i ho’áva vevépe
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } rovetã ta’ãngai apu’a reheve ohechaukáva jehechajeykue hovyũva ha "VPN", ohechaukáva VPN hendyha.
sync-devices-image-aria-label =
    .aria-label = Kundahára mesa arigua rovetã ha pumbyry popegua, mokõivéva oñembojuehe, { -brand-firefox } mymba ijykerekuéra
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } ra’ãnga’i
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ñemyesakã mba’éicha emoambuekuaa ñe’ẽñemi apañuai’ỹre.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Emoñepyrũma tembiapo { -brand-firefox }-pe.
inline-recovery-key-setup-create-header = Emo’ã ne mba’ete
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = ¿Ereko peteĩ aravo emo’ã hag̃ua ne mba’ekuaarã?
inline-recovery-key-setup-info = Emoheñói mba’ete guerujeyrã mba’eñemi emyatyrõ hag̃ua ne ñeikundaha mba’ekuaarã mbojuehepyre nderesaráirõ ne ñe’ẽñemi.
inline-recovery-key-setup-start-button = Emoheñói mba’ete mba’eñemi guerujeyrã
inline-recovery-key-setup-later-button = Ejapo uperire

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Emokañy ñe’ẽñemi
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Ehechauka ñe’ẽñemi
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Ne ñe’ẽñemi ojekuaa mba’erechahápe.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Ne ñe’ẽñemi ko’ag̃aite oĩ kañyhápe.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Ne ñe’ẽñemi ojekuaa mba’erechahápe.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Ne ñe’ẽñemi ko’ag̃aite oĩ kañyhápe.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Eiporavo tetã
input-phone-number-enter-number = Ehai pumbyry papapy
input-phone-number-country-united-states = Estados Unidos
input-phone-number-country-canada = Canadá

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Juajuha eguerujey hag̃ua ñe’ẽñemi oñembyai
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Juajuha hechajeyha oñembyai
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Juajuha ndoikóiva
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Emonbe’u juajuha oĩvaíva
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Pe juajuha eiporavóva ndorekopái tai ha ikatu ne ñanduti veve poruhára ombyai. Emonguatia pe kundaharape mbeguemi ha eha’ã jey uperire.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Ereko juajuha pyahu

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = ¿Nemandu’áke ñe’ẽñemíre?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = ¿Erekópa ñe’ẽ ñemi térã nemandu’a ne ñe’ẽñemíre?
# link navigates to the sign in page
remember-password-signin-link = Eñepyrũ tembiapo

## Locale Toggle Component

locale-toggle-select-label = Eiporavo ñe’ẽ
locale-toggle-browser-default = Kundahára ypyguáva
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Mba’ejerure ojavýva
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Emba’ejerure vai

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Emohu’ã tembiporu’i mbojuehe
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Emboty ko kuatiarogue
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Eikutu <b>tembiporu’i poravoha</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Eike</b> ha emoha’ãnga ayvu
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Eikuaave

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Eiporavo ñe’ẽñemi hekorosãva eiporu’ỹva ambue tendápe. Ehecha omoañetépa ojejeruréva tekorosãrã:
password-strength-short-instruction = Eiporavo ñe’ẽñemi hekorosãva:
password-strength-inline-min-length = Michĩvéramo 8 tai
password-strength-inline-not-email = Ani ne ñanduti veve kundaharape
password-strength-inline-not-common = Ndaha’éi ne ñe’ẽñemi eiporumeméva
password-strength-inline-confirmed-must-match = Pe ñemoneĩ ojokupyty ñe’ẽñemi pyahúre
password-strength-inline-passwords-match = Ñe’ẽñemi ojueheguáva

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Ne pumbyry. Nde rekoguata.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Eku’ejey epytahague guive, tereime reimehápe
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Ne rendaykeita ha hetave, tysýi ne pumbyrýpe
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Pe kundahára ejeroviaha, ne pumbyrýpe avei
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = { -brand-firefox } tee. Mba’erechaha ambuéva.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Ne rekoñemi ndopakuaái ko’ápe
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Eguerekove ne ñeikundaha tekoñemíme
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Ne pumbyry ikatu hína hyapu’ive
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Egueraha ne ñeikundaha oikóva nendive
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Emoha’ãnga emboguejy hag̃ua tembiporu’i pumbyrygua
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR ayvu emboguejy hag̃ua pumbyry rembiporu’i { -brand-firefox }. Emoĩ ne pumbyry ra’ãnganohẽha iguy akatúa gotyo emoha’ãngakuaa hag̃ua.

## Notification Promo Banner component

account-recovery-notification-cta = Moheñói
account-recovery-notification-header-value = Nokañyiva’erã ne mba’ekuaarã nderesaráirõ ne ñe’ẽñemi
account-recovery-notification-header-description = Emoheñói mba’ete guerujeyrã mba’eñemi emyatyrõ hag̃ua ne ñeikundaha mba’ekuaarã mbojuehepyre nderesaráirõ ne ñe’ẽñemi.
recovery-phone-promo-cta = Embojuaju pumbyry guerujeyrã
recovery-phone-promo-heading = Embojuaju ñemo’ãha ne mba’etépe pumbyry guerujeyrã ndive
recovery-phone-promo-description = Ko’ág̃a eikekuaa ñe’ẽñemi reheve peteĩ jeýnte SMS rupive ndaikatúirõ eiporu tembiporu’i jeykekorã mokõi jeku’épe.
recovery-phone-promo-info-link = Eikuaave guerujeyrã rehegua ha SIM ñemoambue imarãkuaaha
promo-banner-dismiss-button =
    .aria-label = Emboyke báner

## Ready component

ready-complete-set-up-instruction = Embohekopa emoingévo pe ñe’ẽñemi pyahu ne ambue mba’e’oka { -brand-firefox } ndive.
manage-your-account-button = Eñangareko ne mba’etére
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Ko’ág̃a eiporukuaáma { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Eiporukuaáma pe mba’ete ñemboheko
# Message shown when the account is ready but the user is not signed in
ready-account-ready = ¡Ne mba’ete oĩmbáma!
ready-continue = Ku’ejey
sign-in-complete-header = Tembiapo ñepyrũ moneĩmbyre
sign-up-complete-header = Mba’ete moneĩmbyre
primary-email-verified-header = Ñanduti veve tuichavéva moneĩmbyre
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Ñemboheraguapy moneĩmbyre
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Mba’ete moneĩmbyre
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Ñanduti veve moneĩmbyre

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Eñongatukuaaha mba’eñemi:
flow-recovery-key-download-storage-ideas-folder-v2 = Marandurenda mba’e’oka hekorosãvape
flow-recovery-key-download-storage-ideas-cloud = Ñeñongatuha araípe jeroviaha
flow-recovery-key-download-storage-ideas-print-v2 = Ñemonguatiapyre
flow-recovery-key-download-storage-ideas-pwd-manager = Ñe’ẽñemi ñangarekohára

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Embojuaju tape roipytyvõ hag̃ua ne mba’eñemi guerujeyrã
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Ko tape nepytyvõta nemandu’a hag̃ua moõpa eñongatu mba’ete mba’eñemi guerujeyrã. Rohechaukakuaa erujey aja ne ñe’ẽñemi erekojey hag̃ua ne mba’ekuaarã.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Emoinge tape (ejaposérõ)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Mbopaha
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Pe tape oguerekova’erã hetave 255 tairendágui.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Pe jehoha ndorekoiva’erã taichagua Unicode hekorosã’ỹva. Oñemoneĩ tai añónte, papapy, kyta aty ha ta’ãnga’i.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Jesarekorã
password-reset-chevron-expanded = Ñemongyhyje
password-reset-chevron-collapsed = Emyasãi mongyhyje
password-reset-warning-review-sign-in-options = Ehecha jeike poravorã ha eñongatu kundahára mba’ekuaarã
password-reset-warning-have-key = ¿Eguereko mba’ete jeguerujeyrã?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Eiporu egueru jey hag̃ua ne ñe’ẽñemi ha ani ogue ne mba’ekuaarã
password-reset-warning-signed-in-device = ¿Erekóiti eikehague ambue mba’e’okápe?
password-reset-warning-signed-in-device-description = Mba’ekuaarãita ne kundaharagua ojeporukuaa. Erujey ne ñe’ẽñemi, upéi eike mba’e’okápe erujey ha embojuehe hag̃ua ne mba’ekuaarã.
password-reset-warning-restore-data-link = Eikuaa mba’éicha erujeýta kundahára mba’ekuaarã eikehaguépe
password-reset-warning-new-device = ¿Eiporu mba’e’oka pyahu katu ndaikatúi eike ymaveguápe?
password-reset-warning-new-device-description = Eru rire jey ne ñe’ẽñemi, mba’ekuaarãita ipapapýva mohendahavusu { -brand-firefox } ndojeporukuaamo’ãi ko mba’e’okápe.

## Alert Bar

alert-bar-close-message = Emboty ñe’ẽmondo

## User's avatar

avatar-your-avatar =
    .alt = Nde avatar
avatar-default-avatar =
    .alt = Avatar ypyguáva

##

bento-menu-title-3 = { -brand-mozilla } apopyrekuéra
bento-menu-tagline = { -brand-mozilla } apopyrekuéra omo’ãva nde rekoñemi
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } kundahára mesa arigua
bento-menu-firefox-mobile = { -brand-firefox } kundahára pumbyrýpe g̃uarã
bento-menu-made-by-mozilla = { -brand-mozilla } moheñoimby

## Connect another device promo

connect-another-fx-mobile = Ereko { -brand-firefox } mba’e’oka térã tablétape
connect-another-find-fx-mobile-2 = Eheka { -brand-firefox } { -google-play } ha { -app-store } ndive.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Emboguejy { -brand-firefox } { -google-play }pe
connect-another-app-store-image-3 =
    .alt = Emboguejy { -brand-firefox } { -app-store } rupi

## Connected services section

cs-heading = Mba’eporu mbojuajupyre
cs-description = Eiporúva guive ha emoñepyrũhápe tembiapo.
cs-cannot-refresh =
    Rombyasy, oĩ apañuái hekopyahúvo mba’epytyvõrã rysýi
    juajupyre.
cs-cannot-disconnect = Joguahára ndojejuhúi, ndaikatúi osẽ
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Osẽma { $service }-gui.
cs-refresh-button =
    .title = Embohekopyahu mba’epytyvõrã mbojuajupyre
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Embojuaju mba’e’oka
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = ¿Mba’eporu oĩ’ỹva térã ikõiva?
cs-disconnect-sync-heading = Sync-gui ñesẽ

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Ne kundahára mba’ekuaarã opytáta <span>{ $device }</span>-pe,
    hákatu ndojuehemo’ãvéima nemba’ete ndive.
cs-disconnect-sync-reason-3 = ¿Mba’érepa remboykese añetehápe <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Pe mba’e’oka ha’e:
cs-disconnect-sync-opt-suspicious = Ivaikuaáva
cs-disconnect-sync-opt-lost = Okañy térã mondapyre
cs-disconnect-sync-opt-old = Ituya térã hekoviapyréva
cs-disconnect-sync-opt-duplicate = Mokõimbyre
cs-disconnect-sync-opt-not-say = Nda’eséinte

##

cs-disconnect-advice-confirm = Oĩma, aikumbýma
cs-disconnect-lost-advice-heading = Pe mba’e’oka kañymby térã mondapyre ojepe’áma
cs-disconnect-lost-advice-content-3 = Ojehechávo ne mba’e’oka okañy térã oñemonaha, ereko hag̃ua ne marandu tekorosãme, emoambue ñe’ẽñemi { -product-mozilla-account } pegua ne mba’ete ñembohekahápe. Avei eheka pe marandu mba’e’oka apoharégui mba’éicapa emboguéta ne mba’ekuaarã oka guive.
cs-disconnect-suspicious-advice-heading = Pe mba’e’oka imarãkuaáva ojepe’áma
cs-disconnect-suspicious-advice-content-2 = Pe mba’e’oka pe’apyre ehecháramo ivaikuaaha, ereko hag̃ua ne marandu tekorosãme, emoambue ne ñe’ẽñemi { -product-mozilla-account } pegua ne mba’ete ñembohekohápe. Avei emoambue oimeraẽva ambue ñe’ẽñemi eñongatuva’ekue { -brand-firefox }-pe ehaívo about:logins kundaharape rendápe.
cs-sign-out-button = Emboty tembiapo

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox } VPN juajupyre

## Data collection section

dc-heading = Ñembyaty ha mba’ekuaarã jeporu
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } kundahára
dc-subheader-content-2 = Emoneĩ { -product-mozilla-accounts } omondóvo mba’ekuaarã aporekogua ha ñomongeta { -brand-mozilla }-pe.
dc-subheader-ff-content = Ehechajey térã embohekopyahu mba’ekuaarã ñomongeta ha aporekogua { -brand-firefox } kundahárape, embojuruja { -brand-firefox } moĩporãha ha eikundaha tekoñemi ha tekorosãme.
dc-opt-out-success-2 = Esẽ porã. { -product-mozilla-accounts } nomondomo’ãi mba’ekuaarã aporeko térã ñomongetagua { -brand-mozilla }-pe.
dc-opt-in-success-2 = ¡Aguyje! Emoherakuãvo ko’ã mba’ekuaarã ore pytyvõta { -product-mozilla-accounts } oiko porãvévo.
dc-opt-in-out-error-2 = Ore ñyrõ, iñapañuái emoambuévo mba’ekuaarã ñembyaty eguerohoryvéva
dc-learn-more = Kuaave

## Synced data row

dc-subheader-synced-data = Mba’ekuaarã mbojuehepyre
dc-synced-data-delete-button = Embogue mba’ekuaarã mbojuehepyre
drop-down-menu-title-2 = { -product-mozilla-account } poravorã
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Eike peteĩramo
drop-down-menu-sign-out = Ñesẽ
drop-down-menu-sign-out-error-2 = Ore ñyrõ, iñapañuái embotykuévo ne rembiapo

## Flow Container

flow-container-back = Tapykue

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Ku’e 1 2-gui
delete-sync-data-confirm-pwd-heading = Ehaijey ne ñe’ẽñemi tekorosãrãve
delete-sync-data-confirm-pwd-input-label = Ehai ne ñe’ẽñemi
delete-sync-data-confirm-pwd-submit-button = Eku’ejey

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Ku’e 2 2-gui
delete-sync-data-heading = ¿Embogue mba’ekuaarã mbojuehepyre?
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (ko mba’e’oka)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Mba’e’oka jekuaa’ỹva
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Emboty ne rembiapo eheja hag̃ua mba’ekuaarã mbojuehe
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Emboty tembiapo
delete-sync-data-cancel = Eheja
delete-sync-data-delete = Mboguete
delete-sync-data-delete-and-sign-out = Emboguete ha emboty jeike

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Ehaijey ne ñe’ẽñemi tekorosãrãve
flow-recovery-key-confirm-pwd-input-label = Ehai ne ñe’ẽñemi
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Emoheñói mba’ete mba’eñemi guerujeyrã
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Emoheñói mba’ete mba’eñemi jeguerujeyrã pyahu

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Mba’ete mba’eñemi guerujeyrã moheñoimbyre — Emboguejy ha eñongatu
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Ko mba’eñemi omoneĩ erujey hag̃ua ne mba’ekuaarã nderesaráirõ ñe’ẽñemígui. Emboguejy ko’ág̃a ha eñongatu nemandu’a hag̃uáme — nderejevykuaamo’ãvéima ko kuatiaroguépe upe rire.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Eku’ejey emboguejy’ỹre

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Mba’ete mba’eñemi guerujeyrã moheñoimbyre

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Emoheñói mba’ete mba’eñemi guerujeyrã nderesaráirõ ne ñe’ẽñemígui
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Emoambue ne mba’ete mba’eñemi guerujeyrã
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Rombopapapy kundahára mba’ekuaarã: ñe’ẽñemi, techaukaha ha hetave. Iporã añete tekorosãrã, hákatu okañykuaa mba’ekuaarã nde rasaráirõ ñe’ẽñemígui.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Upévare natekotevéi emoheñói mba’eñemi guerujeyrã mba’ete –– eiporukuaa erujey hag̃ua ne mba’ekuaarã
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Eñepyrũ
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Heja

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Eike tembiporu’i ñemoneĩhávape
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Jeku’e 1:</strong> Emoha’ãnga QR ayvu eiporúvo peteĩva tembiporu’i ñemoneĩrã, ikatúva Duo térã Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR ayvu emboheko hag̃ua ñemoneĩ mokõi jeku’egua. Emoha’ãnga térã eiporavo "¿Ndaikatúi emoha’ãnga QR ayvu?" ehupyty hag̃ua ñe’ẽñemi ñemboheko ñemigua.
flow-setup-2fa-cant-scan-qr-button = ¿Ndaikatúi emoha’ãnga QR ayvu?
flow-setup-2fa-manual-key-heading = Emoinge ayvu nde poitépe
flow-setup-2fa-manual-key-instruction = <strong>Ku’e 1:</strong> Emoinge ko ayvu ne rembiporu’i ñemoneĩrã eipotávape.
flow-setup-2fa-scan-qr-instead-button = ¿Emoha’ãnga QR ayvu hendaguépe?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Eikuaave tembiporu’i ñemoneĩrã rehegua
flow-setup-2fa-button = Ku’ejey
flow-setup-2fa-step-2-instruction = <strong>Ku’e 1:</strong> Emoinge ko ayvu ne rembiporu’i ñemoneĩrã.
flow-setup-2fa-input-label = Emoinge ayvu 6 taíva
flow-setup-2fa-code-error = Ayvu oiko’ỹ térã opámava. Ehecha tembiporu’i ñemoneĩha ha eha’ã ag̃ave.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Eiporavo mba’éichapa erujeýta
flow-setup-2fa-backup-choice-description = Kóva omoneĩ eikévo ndaikatúiramo jepe eike ne mba’e’oka pumbyrygua térã ne rembiporu’i ñemoneĩhápe.
flow-setup-2fa-backup-choice-phone-title = Pumbyry guerujeyrã
flow-setup-2fa-backup-choice-phone-badge = Ndahasýi
flow-setup-2fa-backup-choice-phone-info = Ehupyty peteĩ ayvu guerujerã SMS rupive. Ko’ág̃a oĩva EE. UU. ha Canadá-pe.
flow-setup-2fa-backup-choice-code-title = Ayvu ñemoneĩrã jeykekoha
flow-setup-2fa-backup-choice-code-badge = Hekorosãve
flow-setup-2fa-backup-choice-code-info = Ejapo ha eñongatu umi ayvu ñemoneĩrã peteĩ jeygua.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Eikuaave guerujeyrã rehegua ha SIM ñemoambue imarãkuaaha

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Emoinge ayvu ñemoneĩrã jeykekoha
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Emoañete eñongatuhague ne ayvukuéra ehaívo peteĩ. Ko’ã ayvu’ỹre, ikatuhína ndereikekuaái ndereguerekóiramo ne rembiporu’i ñemoneĩrã.
flow-setup-2fa-backup-code-confirm-code-input = Ehai ayvu orekóva 10 tai
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Mbopaha

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Eñongatu ayvu ñemoneĩrã jeykekoha
flow-setup-2fa-backup-code-dl-save-these-codes = Eñongatu umíva peteĩ tenda nemanduʼatahápe. Ndaikatúiramo eike ne rembiporu’i ñemoneĩrãme, eikotevẽta peteĩ eikekuaa hag̃ua.
flow-setup-2fa-backup-code-dl-button-continue = Ku’ejey

##

flow-setup-2fa-inline-complete-success-banner = Ijurujáma mokõi jeku’épe ñemoneĩ
flow-setup-2fa-inline-complete-success-banner-description = Emo’ãmbaite hag̃ua ne mba’e’okakuéra eikehaguépe, embotypaite’arã opaite tenda eiporuhápe ko mba’ete ha upéi eike jey ñemoneĩ mokõi jeku’egua rupive.
flow-setup-2fa-inline-complete-backup-code = Ayvu ñemoneĩrã jeykekoha
flow-setup-2fa-inline-complete-backup-phone = Pumbyry guerujeyrã
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } ayvu hembýva
       *[other] { $count } ayvuita hembýva
    }
flow-setup-2fa-inline-complete-backup-code-description = Kóicha añoite erujeýta tekorosãme ndereiporukuaáiramo ne pumbyry mba’e’oka térã tembiporu’i ñemoneĩrã.
flow-setup-2fa-inline-complete-backup-phone-description = Kóicha erujeýta tekorosãme ndereiporukuaáirõ pumbyry mba’e’oka térã tembiporu’i ñemoneĩrã.
flow-setup-2fa-inline-complete-learn-more-link = Mba’éichapa omo’ãta ne mba’ete
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Eku’ejey { $serviceName } ndive
flow-setup-2fa-prompt-heading = Emboheko ñemoneĩ mokõi jeku’épe
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } ojerure emohenda hag̃ua mokõi tape ñemoneĩrã ereko hag̃ua ne mba’ete tekorosãme.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Hendýma ñe’ẽ ñemi jeikerã ndive
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Eiporukuaa oimeraẽva <authenticationAppsLink>ko’ã tembiporu’i ñemoneĩrã</authenticationAppsLink> eku’ejey hag̃ua.
flow-setup-2fa-prompt-continue-button = Ku’ejey

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Emoinge ayvu jehechajeyrã
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Ohóma peteĩ ayvu orekóva 6 tai <span>{ $phoneNumber }</span> SMS rupive. Ko ayvu opareíta 5 aravo’ípe.
flow-setup-phone-confirm-code-input-label = Emoinge ayvu 6 taíva
flow-setup-phone-confirm-code-button = Moneĩ
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = ¿Ndoikovéima ayvu?
flow-setup-phone-confirm-code-resend-code-button = Emondojey ayvu
flow-setup-phone-confirm-code-resend-code-success = Ayvu mondopyre
flow-setup-phone-confirm-code-success-message-v2 = Pumbyry guerujeyrã mbojuajupyre
flow-change-phone-confirm-code-success-message = Oñemoambue pumbyry guerujeyrã
flow-setup-phone-submit-number-heading = Ehechajey ne pumbyry papapy
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Og̃uahẽta ñe’ẽmondo jehaipy { -brand-mozilla } guive peteĩ ayvu ehechajey hag̃ua nde papapy. Aníke emoherakuã ko ayvu.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Pumbyry guerujeyrã ojeporukuaa Estados Unidos ha Canadá-pe añoite. Noñemoneĩri VoIP papapy avei pumbyry rovamo’ãha.
flow-setup-phone-submit-number-legal = Reme’ẽvo papapy, emoneĩ rombyaty romondokuaa hag̃ua ñe’ẽmondo haipýva roikuaa potávo mba’ete. Ikatu jehepyme’ẽrã ñe’ẽmondo ha mba’ekuaarã rupi.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Emondo ayvu

## HeaderLockup component, the header in account settings

header-menu-open = Emboty poravorã
header-menu-closed = Tenda kundahára poravorã
header-back-to-top-link =
    .title = Ejevy yvateguápe
header-back-to-settings-link =
    .title = Eho { -product-mozilla-account } ñembohekópe
header-title-2 = { -product-mozilla-account }
header-help = Pytyvõ

## Linked Accounts section

la-heading = Mba’ete juajupyre
la-description = Eikekuaa apañuai’ỹre ko’ã mba’etépe.
la-unlink-button = Pe’aite
la-unlink-account-button = Pe’aite
la-set-password-button = Emoĩ Ñe’ẽñemi
la-unlink-heading = Eipe’aite mbohapyháva mba’etégui
la-unlink-content-3 = ¿Eipe’asépa añetehápe ne mba’ete? Eipe’ávo ne mba’ete ndaha’éi esẽtakuaámava pya’ekuépe umi mba’eporúgui. Ejapo hag̃ua upéicha, embotyraẽva’erã tembiapo nde pópe pe Mba’eporu jeikepyréva ndive.
la-unlink-content-4 = Ejeiete mboyve ne mba’etégui, emoheñói ñe’ẽñemi. Ñe’ẽñemi’ỹre, neremoñepyrũkuaamo’ãi tembiapo ejei rire ne mba’etégui.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Mboty
modal-cancel-button = Heja
modal-default-confirm-button = Moneĩ

## ModalMfaProtected

modal-mfa-protected-title = Emoinge ayvu ñemoneĩrã
modal-mfa-protected-subtitle = Ore pytyvõ roikuaa hag̃ua ndeha emoambuéva ne mba’ete marandu.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Ehai ayvu ohóva <email>{ $email }</email>-pe { $expirationTime } aravo’i pa’ũme.
       *[other] Ehai ayvu ohóva <email>{ $email }</email>-pe { $expirationTime } aravo’ieta pa’ũme.
    }
modal-mfa-protected-input-label = Emoinge ayvu 6 taíva
modal-mfa-protected-cancel-button = Heja
modal-mfa-protected-confirm-button = Moneĩ
modal-mfa-protected-code-expired = ¿Hembýva ayvu?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Emondo ayvu pyahu ñanduti veve rupi.

## Modal Verify Session

mvs-verify-your-email-2 = Emoneĩ ne ñandutiveve
mvs-enter-verification-code-2 = Emoinge nde ayvu jehechajeyrã
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Ikatúpiko ehai 5 aravo’i mboyve ayvu ñemoneĩrã oñemondopyre <email>{ $email }</email>-pe.
msv-cancel-button = Heja
msv-submit-button-2 = Moneĩ

## Settings Nav

nav-settings = Ñemboheko
nav-profile = Mba’ete
nav-security = Tekorosã
nav-connected-services = Mba’epytyvõrã mbojuajupyre
nav-data-collection = Ñembyaty ha mba’ekuaarã jeporu
nav-paid-subs = Ñemboheraguapy ñehepyme’ẽgua
nav-email-prefs = Ñanduti veve erohoryvéva

## Page2faChange

page-2fa-change-title = Emombue ñemboaje mokõi jeku’egua
page-2fa-change-success = Oñembohekopyahúma ñemboaje mokõi jeku’egua
page-2fa-change-success-additional-message = Emo’ãmbaite hag̃ua ne mba’e’okakuéra eikehaguépe, embotypaite’arã opaite tenda eiporuhápe ko mba’ete ha upéi eike jey ñemoneĩ mokõi jeku’egua rupive.
page-2fa-change-totpinfo-error = Oiko jejavy emyengoviávo tembiporu’i ñemoneĩha mokõi jeku’egua. Eha’ã jey ag̃ave.
page-2fa-change-qr-instruction = <strong>Jeku’e 1:</strong> Emoha’ãnga QR ayvu oimera’ẽva tembiporu’i ñemoneĩha, ikatúva Duo térã Google Authenticator. Kóva omoheñói juaju pyahu, oimera’ẽva jeike itujavéva ndoikomo’ãvéima.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Ayvu ñemoneĩrã jeykekoha
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Oiko apañuái emyengoviakuévo nde ayvu jeguerujeyrã jeykekoha
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Oiko apañuái emyengoviakuévo nde ayvu jeguerujeyrã jeykekoha
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Ayvu ñemoneĩrã jeykekoha hekopyahupyre
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Ayvu ñemoneĩrã jeykekoha moheñoimbyre
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Eñongatu nemandu’a hag̃uáme uperire. Nde ayvu itujavéva hekoviáta ejapopávo ko jeku’e.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Emoañete eñongatuhague nde ayvukuéra emoingévo peteĩ. Umi ayvu ñemoneĩrãva jeykokeha oguéta ejapopávo ko jeku’e.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Ayvu ñemoneĩrã ñongatujeyrã ndoikói

## Page2faSetup

page-2fa-setup-title = Ñemoneĩ mokõi jeku’épe
page-2fa-setup-totpinfo-error = Oiko jejavy embohekokuévo ñemoneĩ mokõi jeku’egua. Eha’ã jey ag̃amieve.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Pe ayvu naiporãi. Eha’ã jey ag̃amieve.
page-2fa-setup-success = Oñembojurujáma ñemoneĩ mokõi jeku’egua
page-2fa-setup-success-additional-message = Emo’ãmbaite hag̃ua ne mba’e’okakuéra jeikepyre, embotypaite’arã opaite tenda eiporuhápe ko mba’ete ha upéi eike jey ñemoneĩ mokõi jeku’egua rupive.

## Avatar change page

avatar-page-title =
    .title = Ta’ãnga mba’etegua
avatar-page-add-photo = Embojuaju Ta’ãnga
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Eguenohẽ ta’ãnga
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Emboguete Ta’ãnga
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Eguenohẽjey ta’ãnga
avatar-page-cancel-button = Heja
avatar-page-save-button = Ñongatu
avatar-page-saving-button = Oñongatuhína…
avatar-page-zoom-out-button =
    .title = Momichĩ
avatar-page-zoom-in-button =
    .title = Mbotuicha
avatar-page-rotate-button =
    .title = Mbojere
avatar-page-camera-error = Noñemyandykuaái ta’ãnganohẽha
avatar-page-new-avatar =
    .alt = ta’ãnga pyahu mba’etépe
avatar-page-file-upload-error-3 = Iñapysẽ apañuái ehupívo nera’ãnga mba’etépe
avatar-page-delete-error-3 = Iñapysẽ apañuái emboguévo nera’ãnga mba’etégui
avatar-page-image-too-large-error-2 = Pe ta’ãnga marandurenda tuicha emyanyhẽ hag̃ua

## Password change page

pw-change-header =
    .title = Emoambue ñe’ẽñemi
pw-8-chars = Michĩvéramo 8 tai
pw-not-email = Iñambue ne ñanduti veve kundaharapégui
pw-change-must-match = Pe ñe’ẽñemi pyahu ojokupyty ñemoneĩ ndive
pw-commonly-used = Ndaha’éi ñe’ẽñemi ojeporumeméva
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Epyta porã — ani reiporu jey ñe’ẽñemi. Eikuaave ñe’ẽñemi <linkExternal>emoheñói hag̃ua ñe’ẽñemi mbarete</linkExternal>.
pw-change-cancel-button = Heja
pw-change-save-button = Ñongatu
pw-change-forgot-password-link = ¿Nderesaráipa ñe’ẽñemígui?
pw-change-current-password =
    .label = Emoinge ñe’ẽñemi ag̃agua
pw-change-new-password =
    .label = Emoinge ñe’ẽñemi pyahu
pw-change-confirm-password =
    .label = Emoneĩ ñe’ẽñemi pyahu
pw-change-success-alert-2 = Ñe’ẽñemi hekopyahúva

## Password create page

pw-create-header =
    .title = Emoheñói ñe’ẽñemi
pw-create-success-alert-2 = Ñe’ẽñemi moĩmbyre
pw-create-error-2 = Rombyasy, oiko apañuái emoĩnguévo ne ñe’ẽñemi

## Delete account page

delete-account-header =
    .title = Embogue mba’ete
delete-account-step-1-2 = Ku’e 1 2-gui
delete-account-step-2-2 = Ku’e 2 2-gui
delete-account-confirm-title-4 = Ikatu kuri embojuaju ne { -product-mozilla-account } peteĩ térã hetaiteve apopyre térã mba’eporu { -brand-mozilla } mba’etéva rehe nemohekorosã ha nemboha’evétava ñandutípe:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Embojuehe mba’ekuaarã { -brand-firefox } rehegua
delete-account-product-firefox-addons = { -brand-firefox } Moĩmbaha
delete-account-acknowledge = Nemandu’áke emboguetéramo ne mba’ete:
delete-account-chk-box-1-v4 =
    .label = Opaite ñemboheraguapy jehepyme’ẽgua opytareíta
delete-account-chk-box-2 =
    .label = Ikatu okañy marandu ha tembiapoite ñongatupyre { -brand-mozilla } apopyrépe
delete-account-chk-box-3 =
    .label = Ikatu eiporujeýrõ ko ñanduti veve ndogueruvéima marandu ñongatupyre
delete-account-chk-box-4 =
    .label = Oimeraẽva jepysokue ha téma emoherakuãva’ekue addons.mozilla.org-pe oñemboguepáta
delete-account-continue-button = Ku’ejey
delete-account-delete-button-passwordless = Emboguete mba’ete
delete-account-password-input =
    .label = Emoinge ñe’ẽñemi
delete-account-cancel-button = Heja
delete-account-delete-button-2 = Mboguete

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Embogue mba’ekuaarã mbojuehepyre
delete-sync-data-back-button-title = Eguevi ñembohekópe

## Display name page

display-name-page-title =
    .title = Téra ehechauka hag̃ua
display-name-input =
    .label = Emoinge téra ehechauka hag̃ua
submit-display-name = Ñongatu
cancel-display-name = Heja
display-name-update-error-2 = Oĩ apañuái embohekopyahúvo nde réra ehechauka hag̃ua
display-name-success-alert-2 = Téra ojehecháva hekopyahúma

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Emoheñói ñe’ẽ ñimi…
page-passkey-add-follow-prompts = Ejapo pe he’iháicha ne mba’e’okápe.
page-passkey-add-cancel = Eheja

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Ñe’ẽ ñemi mboheñoipyre
page-passkey-add-error-system-v2 = Oiko apañuái emoheñoinguévo ne ñe’ẽ ñemi. Eha’ã jey ag̃ave.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Mba’ete rembiapo ramoguavéva
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Ehechaukave
recent-activity-account-create-v2 = Mba’ete moheñoimbyre
recent-activity-account-disable-v2 = Mba’ete pe’apyre
recent-activity-account-enable-v2 = Mba’ete mbojurujapyre
recent-activity-account-login-v2 = Mba’ete moñepyrũmbyre
recent-activity-account-reset-v2 = Oñepyrũma ñe’ẽñemi ñemyatyrõ
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Ñandutiveve ojevýva mboguepyre
recent-activity-account-login-failure = Ndoikói mba’etépe jeike
recent-activity-account-two-factor-added = Ijurujáma mokõi jeku’épe ñemoneĩ
recent-activity-account-two-factor-requested = Ñemoneĩ mokõijeýpe jerurepyre
recent-activity-account-two-factor-failure = Ndoikói ñemoneĩ mokõijeyguáva
recent-activity-account-two-factor-success = Oikoite ñemoneĩ mokõijeyguáva
recent-activity-account-two-factor-removed = Oñembogue ñemoneĩ mokõijeyguáva
recent-activity-account-password-reset-requested = Ojejerure ñe’ẽñemi ñemyatyrõjey
recent-activity-account-password-reset-success = Oĩporãjeýma mba’ete ñe’ẽñemi
recent-activity-account-recovery-key-added = Oĩporãjeýma mba’ete ñe’ẽñemi
recent-activity-account-recovery-key-verification-failure = Ndoikói mba’ete mba’eñemi jeguerujeyrã
recent-activity-account-recovery-key-verification-success = Ojehechajey mba’ete mba’eñemi jeguerujeyrã
recent-activity-account-recovery-key-removed = Oguéma ayvu jeguerujeyrã mba’ete
recent-activity-account-password-added = Ñe’ẽñemi pyahu mbojuajupyre
recent-activity-account-password-changed = Ñe’ẽñemi moambuepyre
recent-activity-account-secondary-email-added = Ñanduti veve mokõiháva mbojuajupyre
recent-activity-account-secondary-email-removed = Ñanduti veve mokõiháva mboguepyre
recent-activity-account-emails-swapped = Ñanduti veve ha’etéva ha mokõiháva mbojuasapyre
recent-activity-session-destroy = Esẽma tembiapohágui
recent-activity-account-recovery-phone-send-code = Ojererahauka ayvu guerujeyrã
recent-activity-account-recovery-phone-setup-complete = Pumbyry ñemboheko guerujeyrã henyhẽma
recent-activity-account-recovery-phone-signin-complete = Tembiapo ñepyrũ pumbyry guerujeyrã henyhẽma
recent-activity-account-recovery-phone-signin-failed = Ojavy emba’apóvo ne pumbyry guerujeyrã ndive
recent-activity-account-recovery-phone-removed = Pumbyry guerujeyrã mboguepyre
recent-activity-account-recovery-codes-replaced = Ayvu guerujeyrã myengoviapyre
recent-activity-account-recovery-codes-created = Ayvu guerujeyrã moheñoimbyre
recent-activity-account-recovery-codes-signin-complete = Ojavy emba’apóvo nde ayvu guerujeyrã henyhẽva ndive
recent-activity-password-reset-otp-sent = Ohóma ayvu ñemoneĩ oiko jey hag̃ua ñe’ẽñemi
recent-activity-password-reset-otp-verified = Ojehechajey ayvu ñemoneĩ oikoporã hag̃ua ñe’ẽñemi
recent-activity-must-reset-password = Tekotevẽ emoĩporã ñe’ẽñemi
recent-activity-account-recovery-phone-replace-complete = Pumbyry guerujeyrã moambuepyre
recent-activity-account-recovery-phone-replace-failure = Ojavy pumbyry guerujeyrã myengovia
recent-activity-account-two-factor-replace-success = Oñemyengovia moneĩmby mokõi jeku’egua
recent-activity-account-two-factor-replace-failure = Ojavy moneĩmby mokõi jeku’egua myengovia
recent-activity-account-recovery-phone-setup-failed = Ojavy pumbyry guerujeyrã ñemboheko
recent-activity-account-recovery-phone-reset-password-complete = Ñe’ẽñemi ñemyatyrõ pumbyry guerujeyrã henyhẽma
recent-activity-account-recovery-phone-reset-password-failed = Ñe’ẽñemi ñemyatyrõ pumbyry guerujeyrã ndive
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Ñemoneĩ mba’ete jerurepyre moambuerã
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Mba’ete moambuerã moneĩmbyre
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Ojavy moneĩmby mba’ete moambuepyrã
recent-activity-account-passkey-registration-success = Ñe’ẽ ñemi juajupyre
recent-activity-account-passkey-registration-failure = Ndoikói ñe’ẽ ñemi mboheraguapy
recent-activity-account-passkey-removed = Ñe’ẽ ñemi guerovapyre
recent-activity-account-passkey-authentication-success = Eike ñe’ẽ ñemi oĩmbáva ndive
recent-activity-account-passkey-authentication-failure = Ndoikói nde jeike ñe’ẽ ñemi ndive
recent-activity-account-passwordless-login-otp-sent = Ayvu jeikerã ñe’ẽñemi’ỹre mondopyre
recent-activity-account-passwordless-login-otp-failed = Ndoikói ayvu jeikerã ñe’ẽñemi’ỹre
recent-activity-account-passwordless-login-otp-verified = Ayvu jeikerã ñe’ẽñemi’ỹre hechajeypyre
recent-activity-account-passwordless-registration-complete = Oĩmbáma mba’ete mboheraguapy ñe’ẽñemi’ỹre
recent-activity-account-recovery-codes-set = Ayvu guerujeyrãva mboajepyre
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Ñe’ẽ ñemi oikóva embojuehe hag̃ua
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Ndoikói Sync ñemboheko ñe’ẽ ñemi ndive
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Oñembogue Sync-pe jeike ñe’ẽ ñemi ndive
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Ojavy emboguévo ñembojuehépe jeike ñe’ẽ ñemi ndive
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Ojepe’a ñembojuehe ñe’ẽ ñemi ndive ñe’ẽñemi oikojey rire
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Mba’ete rembiapo ambuéva

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Mba’ete mba’eñemi jeguerujeyrã
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Eguevi ñembohekópe

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Embogue pumbyry papapy guerujeyrã
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Kóva omboguetéta <strong>{ $formattedFullPhoneNumber }</strong> ne pumbyry guerujeyha.
settings-recovery-phone-remove-recommend = Roñemoñe’ẽ ndéve ereko tapia hag̃ua ko ayvu ndahasyive rupi iñeñongatu ayvu ñemoneĩrã jeykekoha.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Emboguérõ, eñangareko ereko gueteriha ñongatuhápe umi ayvu ñemoneĩrã jeykekoha. <linkExternal>Emoñondive umi jegueru jeyha</linkExternal>
settings-recovery-phone-remove-button = Embogue pumbyry papapy
settings-recovery-phone-remove-cancel = Heja
settings-recovery-phone-remove-success = Pumbyry guerujeyrã mboguepyre

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Embojuaju pumbyry guerujeyrã
page-change-recovery-phone = Emoambue pumbyry guerujeyrã
page-setup-recovery-phone-back-button-title = Eguevi ñembohekópe
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Emoambue pumbyry papapy

## Add secondary email page

add-secondary-email-step-1 = Ku’e 1 2-gui
add-secondary-email-error-2 = Oiko apañuái emoheñóivo ko ñanduti veve
add-secondary-email-page-title =
    .title = Ñanduti veve mokõiháva
add-secondary-email-enter-address =
    .label = Ehai ñanduti veve kundaharape
add-secondary-email-cancel-button = Heja
add-secondary-email-save-button = Ñongatu
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Ñanduti veve rovamo’ãha ndojeporukuaái ñanduti veve mbohapyhárõ

## Verify secondary email page

add-secondary-email-step-2 = Ku’e 2 2-gui
verify-secondary-email-page-title =
    .title = Ñanduti veve mokõiháva
verify-secondary-email-verification-code-2 =
    .label = Emoinge nde ayvu jehechajeyrã
verify-secondary-email-cancel-button = Heja
verify-secondary-email-verify-button-2 = Moneĩ
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Ikatúpa ehai 5 aravo’i mboyve pe ayvu ñemoneĩrã emondóva <strong>{ $email }</strong>-pe.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } ojuajúma hekoitépe
verify-secondary-email-resend-code-button = Emondojey ayvu ñemoneĩrã

##

# Link to delete account on main Settings page
delete-account-link = Emboguete mba’ete
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Emoñepyrũ porã tembiapo. Nde { -product-mozilla-account } ha ne mba’ekuaarã oĩta hendyhápe.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Eikuaa moõpa ivaikuaa ne marandu ñemiguáva ha ehechameme
# Links out to the Monitor site
product-promo-monitor-cta = Emoha’ãnga reiete
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Ejuhu peteĩ ñepytyvõrã kundaharagua ha ñemo’ã ojekuaa’ỹvagui.
# Links out to the VPN site
product-promo-vpn-cta = Erekóke { -product-mozilla-vpn-short }

## Profile section

profile-heading = Mba’ete
profile-picture =
    .header = Ta’ãnga
profile-display-name =
    .header = Téra ehechauka hag̃ua
profile-primary-email =
    .header = Ñandutiveve mba’eguasuvéva

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Ambohasa { $currentStep } { $numberOfSteps } mba’e.

## Security section of Setting

security-heading = Tekorosã
security-password =
    .header = Ñe’ẽñemi
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Heñoipyre { $date }
security-not-set = Heko’ỹva
security-action-create = Moheñói
security-set-password = Emoĩ ñe’ẽñemi embojuehe hag̃ua ha eiporu peteĩva mba’ete rekorosã rembiapoite.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Ejecha mba’ete rembiapo ramoguavéva
signout-sync-header = Jeikerã opámava
signout-sync-session-expired = Oĩ ndoikoporãiva. Emboty tembiapo kundahára poravorãme ha ag̃amieve eha’ã jey.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Jeikerã opámava

## SubRow component

tfa-row-backup-codes-title = Ayvu ñemoneĩrã jeykekoha
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Ndaipóri mba’eñemi porupyrã
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } ayvu hembýva
       *[other] { $numCodesAvailable } ayvu hembýva
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Emoheñói ayvukuéra pyahu
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Mbojuaju
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Kóicha añoite erujeýta tekorosãme ndereiporukuaáiramo ne pumbyry mba’e’oka térã tembiporu’i ñemoneĩrã.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Pumbyry guerujeyrã
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Ndojehaíri pumbyry papapy
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Moambue
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Mbojuaju
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Mboguete
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Embogue pumbyry guerujeyrã
tfa-row-backup-phone-delete-restriction-v2 = Embogueséramo ne pumbyry guerujeyharã, emoĩraẽ umi ayvu ñemoneĩrã jeykekoha térã embogue ñemoneĩrã mokõi jeku’eguáva emboykekuaa hag̃ua ne mba’ete jejoko.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Kóicha añoite erujeýta tekorosãme ndereiporukuaáirõ pumbyry mba’e’oka térã tembiporu’i ñemoneĩrã.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Maranduve SIM ñemoambue rehegua
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Heñói: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Jeporu ramovéva: { $lastUsedDate }
passkey-sub-row-delete-title = Emboguete ñe’ẽñemi
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Mboguete { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Mboguete
passkey-delete-modal-heading = ¿Emboguete pe ñe’ẽñemi?
passkey-delete-modal-cancel-button = Eheja
passkey-delete-modal-confirm-button = Emboguete ñe’ẽñemi
passkey-delete-success = Ñe’ẽñemi mboguetepyre
passkey-delete-error = Iñapysẽ apañuái emboguévo ne ñe’ẽ ñemi jeikeha. Eha’ã jey ag̃amieve.
passkey-sub-row-rename-title = Emboherajey ñe’ẽ ñemi jeikeha
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Mboherajey { $nickname }
passkey-rename-modal-heading = Emboherajey ñe’ẽ ñemi jeikeha
passkey-rename-modal-description = Ehai téra ko ñe’ẽ ñemi jeikerãme g̃uarã.
passkey-rename-input-label = Ñe’ẽ ñemi jeikeha réra
passkey-rename-save-button = Ñongatu
passkey-rename-cancel-button = Eheja
passkey-rename-error-empty = Ehai peteĩ téra ko ñe’ẽ ñemíme g̃uarã
passkey-rename-error-too-long = Pe téra oguerekova’erã michĩvérõ 256 tairenda.
passkey-rename-error-invalid = Oñemoneĩ tai, papapy, kyta aty ha ta’ãngachu’i añónte.
passkey-rename-error-duplicate = Oĩma ñe’ẽ ñemi ko térape ojehaipyréva
passkey-rename-success = Ñe’ẽ ñemi mboherapyre
passkey-rename-error = Iñapysẽ apañuái emboherajeývo upe ñe’ẽ ñemi jeikeha. Eha’ã jey ag̃ave.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Pe’aite
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Myandy
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Ohohína…
switch-is-on = Myandypyre
switch-is-off = Mboguepyre

## Sub-section row Defaults

row-defaults-action-add = Mbojuaju
row-defaults-action-change = Moambue
row-defaults-action-disable = Pe’a
row-defaults-status = Avave

## UnitRowPasskey

passkey-row-header = Ñe’ẽñemi
passkey-row-enabled = Myandypyre
passkey-row-not-set = Heko’ỹva
passkey-row-action-create = Moheñói
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Emoheñói ñe’ẽ ñimi
passkey-row-description = Ejapo nde jeike ndahasýi ha tahekorosã eiporúvo pumbyry térã ambue mba’e’oka ojokupytýva eike hag̃ua ne mba’etépe.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Eikuaave
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] Eiporupáma { $count } ñe’ẽ ñemi. Embogue jeikeha emoheñói hag̃ua ipyahúva.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Ehupytýma ñe’ẽ ñemigua papapy ru’ã rehegua.

## Account recovery key sub-section on main Settings page

rk-header-1 = Mba’ete jeguerujey
rk-enabled = Myandypyre
rk-not-set = Noñembohekóiva
rk-action-create = Moheñói
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Moambue
rk-action-remove = Mboguete
rk-key-removed-2 = Oguéma ayvu jeguerujeyrã mba’ete
rk-cannot-remove-key = Ndaikatúi oñembogue mba’eñemi jeguerujeyrã ne mba’etégui.
rk-refresh-key-1 = Embohekopyahu mba’eñemi jeguerujeyrã
rk-content-explain = Emboguevijey ne marandu nderesaráirõ ne ñe’ẽñemígui.
rk-cannot-verify-session-4 = Rombyasy, oiko apañuái guasu emoneĩjeývo tembiapo
rk-remove-modal-heading-1 = Embogue mba’ete mba’eñemi jeguerujeyrã
rk-remove-modal-content-1 =
    Emoĩporãsejeýramo ne ñe’ẽñemi, ndaikatumo’ãi
    eiporu mba’eñemi jeguerujeyrã eike hag̃ua mba’ekuaarãme. Ndaikatúi embojevyjey ko jeku’e.
rk-remove-error-2 = Noñemboguekuaái mba’eñemi jeguerujeyrã ne mba’etégui
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Embogue mba’ete mba’eñemi guerujeyrã

## Secondary email sub-section on main Settings page

se-heading = Ñanduti veve mokõiháva
    .header = Ñanduti veve mokõiháva
se-cannot-refresh-email = Ore ñyrõ oĩ apañuái hekopyahúvo pe ñanduti veve.
se-cannot-resend-code-3 = Ore ñyrõ, oiko apañuái emondojeykuévo ayvu jehechajeyrã
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } ha’e ñanduti veve eiporuvéva
se-set-primary-error-2 = Ore ñyrõ, oĩ apañuái emoambuévo ñanduti veve eiporuvéva
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } oñembogue hekopete
se-delete-email-error-2 = Ore ñyrõ, oĩ apañuái emboguévo ko ñanduti veve
se-verify-session-3 = Tekotevẽ emoneĩjey ne rembiapo ag̃agua ejapo mboyve ko jeku’e
se-verify-session-error-3 = Rombyasy, oiko apañuái guasu emoneĩjeývo tembiapo
# Button to remove the secondary email
se-remove-email =
    .title = Embogue ñanduti veve
# Button to refresh secondary email status
se-refresh-email =
    .title = Embohekopyahu ñanduti veve
se-unverified-2 = ñemoneĩ’ỹva
se-resend-code-2 =
    Tekotevẽ ñemoneĩ. <button>Emondojey ayvu ñemoneĩrã</button>
    ndaipórirõ ñe’ẽmondo g̃uahẽha térã spam ñongatuhápe.
# Button to make secondary email the primary
se-make-primary = Ejapo peteĩháramo
se-default-content = Eike ne mba’etépe ndaikatúirõ emoñepyrũ tembiapo ñanduti vevépe.
se-content-note-1 =
    Jehaipy: ñanduti veve mokõiháva nomoĩporãmo’ãi ne marandu —
    ejapo hag̃ua eikotevẽta <a>mba’eñemi guerujeyrã</a>.
# Default value for the secondary email
se-secondary-email-none = Avave

## Two Step Auth sub-section on Settings main page

tfa-row-header = Ñemoneĩ mokõi jeku’épe
tfa-row-enabled = Myandypyre
tfa-row-disabled-status = Pe’apyre
tfa-row-action-add = Mbojuaju
tfa-row-action-disable = Pe’a
tfa-row-action-change = Moambue
tfa-row-button-refresh =
    .title = Embopyahu ñemoneĩ mokõi jeku’egua
tfa-row-cannot-refresh =
    Rombyasy, oiko apañuái embopyahúvo ñemoneĩ
    mokõi jeku’egua.
tfa-row-enabled-description = Ne mba’ete oñemo’ã hechajeyha mokõi jeku’eguáva rupive. Tekotevẽta emoinge peteĩ ayvu eiporútava ha’eñomi eikévo { -product-mozilla-account } rembiporu’i ñemoneĩrãme.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Mba’éicha omo’ãta ne mba’ete
tfa-row-disabled-description-v2 = Eipytyvõ emo’ã hag̃ua ne mba’ete eiporúvo tembiporu’i ñemoneĩrã mbohapyháva mokõiha jeku’egua eike hag̃ua.
tfa-row-cannot-verify-session-4 = Rombyasy, oiko apañuái guasu emoneĩjeývo tembiapo
tfa-row-disable-modal-heading = ¿Eipe’a ñemoneĩ mokõi jeku’egua?
tfa-row-disable-modal-confirm = Pe’a
tfa-row-disable-modal-explain-1 =
    Nerembojevymo’ãi ko tembiapo. Nde avei
    eguereko poravopyrã <linkExternal>emyengovia nde ayvu guerujeyrã jeykekoguáva </linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Ojepe’áma ñemoneĩ mokõi jeku’egua
tfa-row-cannot-disable-2 = Ñemoneĩrigui mokõi jeku’egua ndaikatúi eipe’a
tfa-row-verify-session-info = Tekotevẽ emoneĩ ne rembiapo ag̃agua emboheko hag̃ua ñemoneĩ mokõi jeku’egua

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Eku’ejeývo, emoneĩ ko mba’e:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Mba’epytyvõrã ñemboguata</termsLink> ha <privacyLink>ñemigua jehaipy</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Mba’eporurã Ñemboguata</mozillaAccountsTos> ha <mozillaAccountsPrivacy>Marandu’i ñemigua</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Eku’ejeývo, emoneĩ umi <mozillaAccountsTos>Mba’eporurã Ñemboguata</mozillaAccountsTos> ha <mozillaAccountsPrivacy>Marandu ñemigua</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Térã
continue-with-google-button = Eku’ejey { -brand-google } ndive
continue-with-apple-button = Eku’ejey { -brand-apple } ndive

## Auth-server based errors that originate from backend service

auth-error-102 = Mba’ete ojeikuaa’ỹva
auth-error-103 = Ñe’ẽñemi oiko’ỹva
auth-error-105-2 = Ayvu ñemoneĩrã oiko’ỹva
auth-error-110 = Token oiko’ỹva
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Eiporuse heta jeýma. Ikatúpiko eha’ã jey ag̃amieve.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Eiporuse heta jeýma. Eha’ã jey { $retryAfter }-pe.
auth-error-125 = Ojejokóma ko mba’ejerure tekorosãrãve
auth-error-129-2 = Ehaíma peteĩ pumbyry papapy ndovaléiva. Ehechajey ha eha’ã ag̃amie.
auth-error-138-2 = Tembiapo oñemoneĩ’ỹva
auth-error-139 = Pe ñanduti veve mokõiháva iñambueva’erã ñanduti veve ne mba’ete reheguávagui
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Ko ñanduti vevére oñembojárama ambue mba’ete. Eha’ã jey ag̃ave térã eiporu ambue ñandti veve.
auth-error-155 = Token TOTP ojejuhu’ỹva
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Ndojejuhúi ayvu ñemoneĩrã jeykekoha
auth-error-159 = Mba’eñemi jeguerujeyrã ndoikóiva
auth-error-183-2 = Ayvu jehechajeyrã ndoikói térã hekoru’ãmava
auth-error-202 = Tembiapoite ijuruja’ỹva
auth-error-203 = Apopyvusu ndoikói, eha’ã jey ag̃ave
auth-error-206 = Neremoheñoikuaái ñe’ẽñemi, pe ñe’ẽñemi ipyendáma
auth-error-214 = Pe pumbyry papapy guerujeyrã oĩmavoi
auth-error-215 = Pumbyry papapy guerujeyrã noĩri gueteri
auth-error-216 = Ehupytýma hu’ã ñe’ẽmondorã
auth-error-218 = Ndaikatúi embogue pumbyry guerujeyha, ndorekói ayvukuéra ñemoneĩha.
auth-error-219 = Ko pumbyry papapy ojeporu hetaiterei mba’etépe. Eha’ã ambue papapýpe.
auth-error-224 = Ñe’ẽ ñemi ojejuhu’ỹva
auth-error-225 = Ñe’ẽ ñemi mbokuatiapyre
auth-error-226 = Ojehupyty ñe’ẽ ñemi ru’ã
auth-error-227 = Ndoikói pe ñe’ẽ ñemi ñemoneĩ
auth-error-228 = Ndoikói pe ñe’ẽ ñemi ñembokuatia
auth-error-233 = Ejapo hag̃ua ñe’ẽ ñemi jeikaha, emboheko mba’erechaha jokoha, PIN, kuãhũ térã tova jeikuaaha ne mba’e’okápe térã ñe’ẽ ñemi rekorosãrã. Ejapo rire, ehaʼã jey.
auth-error-238 = Ndoikói ñe’ẽ ñemi raperã
auth-error-239 = Rombyasy, ndaikatúikuri rombogue ne mba’ete. Eha’ã jey térã eñe’ẽ pytyvõhára ndive ndopáirõ apañuái.
auth-error-240 = Ko mba’ete oñemboguéma
auth-error-999 = Jejavy eha’ãrõ’ỹva
auth-error-1001 = Ojejokóma tembiapo ñepyrũ
auth-error-1002 = Hu’ãma tembiapo. Eñepyrũjey emba’apo hag̃ua.
auth-error-1003 = Ñeñongatu pypegua térã umi kookie noñembojurujái gueteri
auth-error-1008 = Ñe’ẽñemi pyahu iñambueva’erã
auth-error-1010 = Eikotevẽ ñe’ẽñemi oikóva
auth-error-1011 = Eikotevẽ ñanduti veve oikóva
auth-error-1018 = Ne ñanduti veve ñemoneĩrã oujey. ¿Ikatu ehaivai kundaharape?
auth-error-1020 = ¿Ñanduti veve ehaivai? firefox.com ndaha’éi ñanduti veve oikóva
auth-error-1031 = Emoinge nde arytee eñemboheraguapývo
auth-error-1032 = Emoinge nde arytee eñemboheraguapývo
auth-error-1054 = Pe ayvu ñemoneĩ mokõi jeku’épe ndoikói
auth-error-1056 = Pe ayvu ñemoneĩrã jeykekoha ndoikói
auth-error-1062 = Ñemondojey ndoikói
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = ¿Ñanduti veve ojehaivai? { $domain } nome’ẽi ñanduti veve oikóva
auth-error-1066 = Ndojeporukuaái ñanduti veve rovamo’ãha mba’ete moheñoirã.
auth-error-1067 = ¿Ñanduti veve ojehaivai?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Papapy opáva { $lastFourPhoneNumber }-pe
oauth-error-1000 = Oĩ ndoikóiva. Emboty ko tendayke ha eha’ã jey.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Pe ñe’ẽ ñemi ñemboheko ndoikói térã ndojeporukuaái. Eha’ãjey ag̃ave térã eiporavo ambue.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Ñe’ẽ ñemi ñemoheñói ndereiporukuaamo’ãi ko mba’e’okápe. Ikatu pe mba’e’oka oñemboheraguapýma térã ikatu ojehejareíma pe iñemboheko.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Ojehejarei ñe’ẽ ñemi ñemboheko. Eha’ãjey ag̃ave.
passkey-registration-canceled-v2 = Ñe’ẽ ñemi jeikeha ñemboheko ijaravopa térã ojepe’a.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Eikuaave
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Ne kundahára térã mba’e’oka ndaipu’akái ñe’ẽ ñemíme.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Eikuaave
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Ñe’ẽñemi jeikerã ñemboheko nahu’ãporãi. Eiporu ayvu térã ambue mba’e’oka.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Eikuaave
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Ndaikatúi emboheko ñe’ẽ ñemi ko kuatiaroguepegua. Eiporu tenda hekorosãva ha eha’ãjey.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Ko ñemigua oñemboheraguapýma. Eiporu eike hag̃ua térã embojuaju ñemigua ambuéva.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Ndoroikekuaái moañetehápe. Eha’ã pyahu jey térã eiporavo ambueháicha.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Ñe’ẽ ñemi jeikeha ñemboheko noĩri ko mba’e’okápe. Eiporu ambue mba’e térã mba’e’oka.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Ñe’ẽ ñemi jeikeha ñemboheko ndoikói. Eha’ãjey térã eiporavo ambue.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Ndaikatúi eike ñe’ẽ ñemi jeikaha ndive
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Eha’ẽ jey térã eiporu ambue mba’e eike hag̃ua.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Mba’éicha eiporúta ñe’ẽ ñemi jeikaha
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Pe ñe’ẽ ñemi jeikeha ñemboheko ndoikói. Eha’ãjey ag̃ave térã eiporavo ambue mba’e.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Ñe’ẽ ñemi jeikeha ñemboheko noĩri ko mba’e’okápe. Ikatu eha’ã jey térã eiporavo ambue mba’e.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Opáma ejerure hag̃ua ñemigua. Eha’ãjey ag̃ave.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Opáma aravo eike hag̃ua ñe’ẽ ñemi jeikaha ndive. Eha’ã jey.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Ne kundahára térã mba’e’oka ndaipu’akái ñe’ẽ ñemíme.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Ndaikatúi eiporu ñe’ẽ ñemieta ko kuatiaroguepegua. Ehecha eĩha tenda hekorosãvape ha eha’ãjey.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Oĩ osẽvaíva ne ñe’ẽ ñemi jeikehápe. Eha’ãjey térã eiporavo ambuéva eike hag̃ua.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Ndoroikekuaái moañetehápe. Eha’ã pyahu jey térã eiporavo ambueháicha eike hag̃ua.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Oĩ osẽvaíva. Eha’ãjey térã eiporavo ambue mba’e eikekuaa hag̃ua.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Ñe’ẽ ñemi ojekuaa’ỹva. Eiporu ambue mba’e eike hag̃ua.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Emoñepyrũ tembiapo { -brand-firefox }-pe
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Ñanduti veve moneĩmbyre
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Tembiapo ñepyrũ moneĩmbyre
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Eñepyrũ tembiapo { -brand-firefox }-pe embohekopa hag̃ua
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Eñepyrũ tembiapo
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = ¿Embohetave mba’e’oka? Emoñepyrũ tembiapo { -brand-firefox }-pe ambue mba’e’okápe emohendapa hag̃ua
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Emoñepyrũ tembiapo { -brand-firefox }-pe ambue mba’e’okápe embohekopa hag̃ua
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = ¿Erekose tendayke, techaukaha ha ñe’ẽñemi ambue mba’e’okápe?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Embojuaju ambue mba’e’oka
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Ani ko’ág̃a
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Emoñepyrũ tembiapo { -brand-firefox }-pe Android peg̃uarã embohekopa hag̃ua
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Emoñepyrũ tembiapo { -brand-firefox }-pe iOS peg̃uarã embohekopa hag̃ua
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Embojuaju ambue mba’e’oka

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Eikotevẽ ñembyaty pepeguáva ha kookie
cookies-disabled-enable-prompt-2 = Emyandy umi kookie ha ñembyatyha pypegua ne kundahárape eikekuaa hag̃ua { -product-mozilla-account }-pe. Ejapóramo péicha, hendýta tembiapoite nemomandu’átava ne rembiapo pa’ũme.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Eha’ã jey
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Kuaave
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Orekova’erã kookie ha ñembyatyha

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Eike térã emoheñói mba’ete
index-header = Emoinge ne ñanduti veve
index-sync-header = Eku’e jey nde { -product-mozilla-account } ndive
index-sync-subheader = Embojuehe ñe’ẽñemi, tendayke ha techaukaha tenda eiporuhápe { -brand-firefox }.
index-relay-header = Emoheñói ñanduti veve rovamo’ãha
index-relay-subheader = Ikatúpa, eme’ẽ ne ñanditi veve réra emondojeyseha ne ñanditi veve hovañemo’ãva guive.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Eku’ejey { $serviceName } ndive
index-subheader-default = Eku’ejey mba’ete mbohekopyahúpe
index-cta = Emoinge térã eñemboheraguapy
index-account-info = Peteĩ { -product-mozilla-account } ombojurujakuaa heta apopyrépe jeike { -brand-mozilla } ñemigua omo’ãvape.
index-email-input =
    .label = Emoinge ne ñanduti veve
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Mba’ete oñembogue apañuai’ỹre
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Ne ñanduti veve ñemoneĩrã ojevyjeýma. ¿Ikatu ehaivai kundaharape?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = ¿Ehejarei ñe’ẽñemi eiporujeývo?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Emoñepyrũ tembiapo ha hendýma ñembojuehe
inline-passwordless-sync-setup-heading = ¿Ehejarei ñe’ẽñemi eiporujeývo?
inline-passwordless-sync-setup-description = Eiporu ko ñe’ẽ ñemi eike pya’eve hag̃ua.
inline-passwordless-sync-setup-enable-button = Ejora ñe’ẽ ñemi jeikeha
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Emyandyhína…
inline-passwordless-sync-setup-not-now-button = Ani ko’ág̃a
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Ko ñe’ẽ ñemi oĩma eike ha embojuehe hag̃ua
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Nahu’ãi upe ñe’ẽ ñemi ñemoneĩ
inline-passwordless-sync-setup-error-cancelled-description = Emoneĩ ñe’ẽ ñemi emboyke hag̃ua ñe’ẽñemi eiporujeývo.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = ¡Ajépa! Ndaikatúi romoheñói ne mba’ete jeguerujeyrã. Eha’ã jey ag̃amieve.
inline-recovery-key-setup-recovery-created = Oñemoheñói mba’eñemi jeguerujeyrã
inline-recovery-key-setup-download-header = Embojuaju ne mba’ete
inline-recovery-key-setup-download-subheader = Emboguejy ha eñongatu
inline-recovery-key-setup-download-info = Eñongatu ko mba’eñemi tenda nemandu’a hag̃uáme; ndaikatumo’ãi eike jey kóvape tenondeve.
inline-recovery-key-setup-hint-header = Ñemoñe’ẽ tekorosãrã
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Emoheñói mba’ete mba’eñemi guerujeyrã
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Emboguejy ne mba’ete mba’eñemi guerujeyrã
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Embojuaju tape mba’eñemi guerujeyrã
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Eiporavo mba’éichapa erujeýta
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Eñongatu nde ykekpova ayvu
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Emoneĩ nde ykekpova ayvu
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Embojuaju pumbyry guerujeyrã
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Emoneĩ pumbyry guerujeyrã
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Hendýma ñemoneĩ mokõi jeku’egua

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Eheja ñemboheko
inline-totp-setup-continue-button = Ku’ejey
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Embojuaju tekorosãve ne mba’etépe ejerurevévo ayvu ñemoneĩrã peteĩva <authenticationAppsLink>ko’ã tembiporu’i ñemoneĩrãvape</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Embojuruja ñemoneĩrã mokõi jeku’épe <span>eku’e hag̃ua mba’ete ñembohekópe</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Embojuruja ñemoneĩrã mokõi jeku’épe <span>eku’e hag̃ua { $serviceName }</span>
inline-totp-setup-ready-button = Oĩma
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Emoha’ãnga ayvu ñemoneĩrã <span>eku’e hag̃ua { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Ehai ayvu nde pópe <span>eku’ejey hag̃ua { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Emoha’ãnga ayvu ñemoneĩrã jeykekoha <span>eku’e hag̃ua mba’ete ñemboheko</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Ehai ayvu nde pópe <span>eku’e hag̃ua mba’ete ñembohekópe</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Emoinge mba’e ñemi ñemoneĩrã rembiporu’ípe. <toggleToQRButton>¿ Emoha’ãnga QR ayvu hekovia?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Emoha’ãnga QR ayvu ñemoneĩrã rembiporu’ípe ha upéi emoinge pe ayvu me’ẽmbyre. <toggleToManualModeButton>¿Ndaikatúi oñemoha’ãnga pe ayvu?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Emoĩmba vove, oñepyrũta omoheñóifta ayvu rekorosãrã eikekuaa hag̃ua.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Ayvu ñemoneĩgua
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Ayvu ñemoneĩgua jerurepyre
tfa-qr-code-alt = Eiporu { $code } ayvu emboheko hag̃ua ñemoneĩ mokõi jeku’épe tembiporu’i moneĩmbyre.
inline-totp-setup-page-title = Ñemoneĩ mokõi jeku’épe
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Emboheko ñemoneĩ mokõi jeku’egua
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Eike tembiporu’i ñemoneĩhávape

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Kuatiarogue ojejuhu’ỹva
page-not-found-home-button = Ñepyrũ
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Kuatiarogue ojejuhu’ỹva

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = ¿Eikeramoite { -brand-firefox } ndive?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Héẽ, emboaje mba’e’oka
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Nandéiramo, <a>emoambue ne ñe’ẽñemi</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Emoneĩ { -brand-firefox }-pe jeike

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Mba’e’oka oikepyréva
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Embojuehehína: { $deviceFamily } ndive { $deviceOS } rupi
pair-auth-complete-sync-benefits-text = Eikekuaáma ne rendayke ijurujáva, ñe’ẽñemi ha techaukaha opavave ne mba’e’okápe.
pair-auth-complete-see-tabs-button = Ehecha mba’e’oka mbojuehepyréva rendayke
pair-auth-complete-manage-devices-link = Eñangareko mba’e’okáre

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Emondokuaáma ndahetái tendayke
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } { $deviceOS }-pe g̃uarã hendyhína.
pair-auth-complete-send-tab-benefits = Emondokuaa pya’e tendayke ijurujáva, ñe’ẽñemi ha techaukaha mba’e’oka pa’ũme.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Mba’e’oka ojuajupyréva
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Emondokuaa’áma tendayke

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Emoinge ayvu guerujeyrã <span>eku’e hag̃ua mba’ete ñembohekópe</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Ehai ayvu ñemoneĩgua jeykekoha <span>eku’e hag̃ua ndive { $serviceName }</span>
auth-totp-instruction = Embojuruja ne rembiporu’i ñemoneĩgua ha emoinge ayvu ñemoneĩgua eipotáva.
auth-totp-input-label = Emoinge ayvu 6 taíva
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Moneĩ
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Ayvu ñemoneĩgua jerurepyre
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Embojuaju mokõi jeku’egua ñemoneĩ ndive

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Oñemoneĩva’erã <span>pe ambue mba’e’oka guive</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Emoneĩ ambue mba’e’okápe

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Ojavy mba’e’oka ñembojuehe
pair-failure-message-v2 = Noñembohekopái. Emoñepyrũ tembiapo ne ñanduti veve rupive.
pair-failure-try-again-link = Eha’ã jey
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Ojavy mba’e’oka ñembojuehe

## Pair index page

pair-sync-header = Embojuehe { -brand-firefox } pumbyry térã tablétape
pair-cad-header-v2 = Embojuaju ambue mba’e’oka
pair-already-have-firefox-paragraph = Erekóma { -brand-firefox } ne pumbyry térã tablétape
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Embojuehe ne mba’e’oka
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Térã emboguejy
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Emoha’ãnga emboguejy hag̃ua { -brand-firefox } pumbyrýpe g̃uarã térã emondo <linkExternal>mboguejy juajuha</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Ani ko’ág̃a
pair-take-your-data-message = Egueraha ne rendayke, techaukaha ha ñe’ẽñemi eiporuhápe { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Eñepyrũ
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR ayvu

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Embojuehe ne rembiasa { -brand-firefox } pegua
# Description shown on the choice screen
pair-choice-description = Ehecha ñe’ẽñemi ñongatupyre, tendayke, kundahára rembiasakue ha hetave, opaite mba’e’okápe.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Emboguejy térã embojuruja { -brand-firefox } mba’e’oka emondosehápe tendaykeita
# Legend for the radio button fieldset
pair-choice-legend = Eiporavo ambuéva eku’e jey hag̃ua:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Arekóma { -brand-firefox } pumbyrýpe g̃uarã
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Embojuehe ñepyrũntema eguerekóramo { -brand-firefox } ne pumbyry popeguápe.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Ndarekói { -brand-firefox } pumbyrýpe g̃uarã
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Emboguejy { -brand-firefox } ne pumbyrýpe ha emoñepyrũ iñembojuehe.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Eku’ejey
# Success banner shown after signing in
pair-signed-in-successfully = ¡Emoñepyrũ porã tembiapo!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Emoheñóima mba’ete. Emoñondivehína.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Emoheñóima ñe’ẽñemi. Emoñondivehína.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Emboguejy { -brand-firefox } pumbyrýpe g̃uarã
# Description for the download screen
pair-download-description = Embojuehe hag̃ua { -brand-firefox } ne pumbyry térã tablétape, emboguejyraẽ { -brand-firefox } ne pumbyrýpe. Mba’éichapa:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Jeku’e { $stepNumber }</b>: Emboguejy { -brand-firefox } emoha’ãngávo ko QR ayvu ne pumbyry popegua moha’ãngaha rupive:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Jeku’e { $stepNumber }</b>: Eiporavo “Ku’ejey embojuehe hag̃ua” embojuehe hag̃ua nde jeike { -brand-firefox } pumbyry rupive.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Eku’ejey embojuehe hag̃ua
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Embojuaju ambue mba’e’oka
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Emondo tendayke ambue mba’e’okápe
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Emboguejy { -brand-firefox } pumbyrýpe g̃uarã

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Mba’e’oka oikepyréva
pair-success-message-2 = Embojuehe hekoitépe.
pair-success-tab-close-message = Ko tendayke { -brand-firefox } ombotýta ijeheguiete.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Mba’e’oka oikepyréva

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Emoneĩ moñondive <span> { $email }</span> peg̃uarã
pair-supp-allow-confirm-button = Emoneĩ ñemoñondive
pair-supp-allow-cancel-link = Heja
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Emoneĩ ñembojuehe

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Oñemoneĩva’erã <span>pe ambue mba’e’oka guive</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Emoneĩ ambue mba’e’okápe

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Eike eiporúvo tembiporu’i
pair-unsupported-message = ¿Eiporu apopyvusu ra’ãnganohẽha? Eikeva’erã { -brand-firefox } rembiporu’i rupive.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = ¡Cháke! Hi’ã chéve ndereiporuihína { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Eva { -brand-firefox } ndive ha embojuruja ko kuatiarogue eike hag̃ua ambue mba’e’okápe.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = ¡Cháke! Hi’ã chéve ndereiporuihína { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Embojuaju ne pumbyry nde  { -product-mozilla-account } pegua ndive
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Embojuruja { -brand-firefox } ne mohendahápe, eike <b>firefox.com/pair</b>-pe ha ejapo oĩva mba’erechahápe embojoaju hag̃ua ne pumbyry.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Eikuaave
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = ¡Oops! Oĩ mba’e asẽvaíva.
pair-unsupported-desktop-firefox-fallback-message-v2 = Emboty ko tendayke ha eha’ã jey.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } jerurepyre
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Eike eiporúvo tembiporu’i
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Embojuaju ne pumbyry rehe
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Oĩvaicha osẽvaíva

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = ¿Emoneĩ jeike?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Héẽ, emoneĩ jeike ñepyrũ
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = ¿Ndaha’éi nde? <changePassword>Emoambue ne ñe’ẽñemi</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Emoneĩ jeike

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Eime ne mba’e’oka oku’évape
pair2-authority-continue-on-mobile-description = Esegi jeku’e nde pumbyry térã tablétape.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Eheja
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Eime ne pumbyrýpe

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Embojuruja { -brand-firefox } embojuehe hag̃ua
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Emboguejy { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Embojuruja { -brand-firefox } embojuehe hag̃ua

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Emoha’ãnga eike hag̃ua ambue mba’e’okápe
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Emoha’ãnga QR ayvu ne pumbyry térã tablétape embojuehe hag̃ua { -brand-firefox } rechaukaha ha hetave.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR ayvu eike hag̃ua ne mba’e’okápe
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Ambueháicha eike hag̃ua
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Ehasa ko’ág̃a
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Emoha’ãnga eike hag̃ua ne pumbyrýpe

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Ne mba’e’oka ojuajuhína
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Eñangareko mbojueherã ñembohekóre
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Mba’e’oka oikepyréva

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = ¿Embojuajuse gueteri ne mba’e’oka?
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Hejapyre
pair2-authority-timeout-and-cancel-canceled-description = Remoambuérõ ne remiandu térã embojoajusérõ ambue mba’e’oka, eha’ã jey.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Eha’ã jey
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Sync ñemboheko
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Jeike imbeguetereíma
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Ojejoko ñembojuehe

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Ejapova’erã embojuehe hag̃ua
pair2-supplicant-approve-sign-in-instruction = Emoneĩ jeike ne mohendahápe.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Eheja
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Ejapova’erã embojuehe hag̃ua

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = ¿Embojuaju ko mba’e’oka ne mba’etére?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Jeike
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Eheja
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Embojuaju mba’e’oka

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Embojuruja { -brand-firefox } ko mba’e’okápe
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Eku’ejey { -brand-firefox } ndive
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Ijurujahína { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Emboguejy { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Aguerekóma { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Eikuaave
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Embojuruja { -brand-firefox } ko mba’e’okápe

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Emohu’ã tembiporu’i mbojuehe

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Embojuaju hag̃ua mba’e’oka
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Ne mohendahápe embojuruja { -brand-firefox }, eike <b>firefox.com/pair</b>-pe ha ejapo oĩva mba’erechahápe embojoaju hag̃ua ne pumbyry.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Eikuaave
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Ikatúma emoha’ãnga

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Ne mba’e’oka ojuajuhína
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Mba’e’oka oikepyréva

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Ha’ete opámava ñeha’ãrõ
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Embojoaju hag̃ua ne pumbyry ha embojuehe ne mba’ekuaarãita { -brand-firefox }, eike <b>firefox.com/pair</b> ne mohendahápe.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Hejapyre
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Eike hag̃ua mba’e’okápe eikese vove, eho <b>firefox.com/pair</b> ne mohendaha guive.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Ko mba’e’oka oñepyrũma hembiapo
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Jeike imbeguetereíma
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Ojejoko ñembojuehe
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Pe mba’e’oka oikéma

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } oikese amo:
permissions-label-email = Ñanduti veve kundaharape
permissions-label-display-name = Téra ehechauka hag̃ua
permissions-label-avatar = Mba’ete ra’ãnga
permissions-continue-button = Eku’ejey
permissions-cancel-button = Eheja
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Ehechajey ñemoneĩ

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Emoambuéke ne ñe’ẽñemi
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Emoambue ne ñe’ẽñemi

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } moneĩmbyre
service-welcome-signin-success-banner = ¡Emoñepyrũ porã tembiapo!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Upéi: Emyandy VPN
service-welcome-vpn-description = Eku’e oikoporã hag̃ua ne kundahára rekoñemi. Eho ta’ãngarupa ijurujávape ha emyandy.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Emyandy VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Emoheñói ñe’ẽñemi embojuehe hag̃ua
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Kóva ombopapapy ne mba’ekuaarã. Iñambueva’erã ne ñe’ẽñemi { -brand-google } térã { -brand-apple } mba’etepeguágui.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Ko ñe’ẽñemi ombopapapy ne mba’ekuaarã ojuehepyréva ha omohekorosã.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Emoheñói ñe’ẽñemi embojuehe hag̃ua

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Eha’ãrõmína, ejeguerahajeyhína tembiporu’i oñemoneĩmbyrévape.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Ehai mba’ete mba’eñemi jeguerujeyrã
account-recovery-confirm-key-instruction = Ko ñemigua orujey ne mba’ekuaarã kundahára ipapapýva, ha’éva ñe’ẽñemi ha techaukaha, { -brand-firefox } apopyvusu guive.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Ehai mba’ete mba’eñemi guerujeyrã orekóva 32 tai
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Ne ñe’ẽ ñembyatyrã ha’e:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Ku’ejey
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = ¿Nderejuhukuaái ne mba’ete jeguerujeyrã?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Erujey ñe’ẽñemi mba’eñemi guerujeyrãndi

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Emoheñói ñe’ẽñemi pyahu
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Ñe’ẽñemi moĩmbyre
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Rombyasy, oiko apañuái emoĩnguévo ne ñe’ẽñemi
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Eiporu mba’eñemi jeguerujeyrã
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Ojeguerujeýma ne ñe’ẽñemi.
reset-password-complete-banner-message = Ani nderesarái emoheñóivo mba’eñemi pyahu mba’ete guerujeyrã { -product-mozilla-account } ñemboheko guive ani hag̃ua iñapañuái nde jeike.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } orahaukajeýta ndéve eiporu hag̃ua ñanduti veve rovamo’ãha eike rire ñandutípe.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Emoheñói ñe’ẽñemi pyahu
confirm-backup-code-reset-password-input-label = Ehai ayvu orekóva 10 tai
confirm-backup-code-reset-password-confirm-button = Moneĩ
confirm-backup-code-reset-password-subheader = Emoinge ayvu ñemoneĩrã jeykekoha
confirm-backup-code-reset-password-instruction = Ehai peteĩva ayvueta ojeporu ha’eñóva eñongatúva embohekóvo ñemoneĩ mokõi jeku’eguáva.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = ¿Rejehejáma okápe?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Erujey ñe’ẽñemi jeykekoha ayvu ndive

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Ehechajey ne ñanduti veve
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Romondo ayvu ñemoneĩrã <span>{ $email }</span>-pe.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Ehai 8 tai ayvu 10 aravo’i oútavape
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Eku’ejey
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Emondojey ayvu
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Eiporu ambuéva mba’ete
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Ehechajey ne ñanduti veve erujey hag̃ua ne ñe’ẽñemi

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Embojevyjey ne ñe’ẽñemi
confirm-totp-reset-password-subheader-v2 = Ehai mba’eñemi ñemoneĩrã mokõi jeku’épe
confirm-totp-reset-password-instruction-v2 = Ehechajey ne <strong>rembiporu’i ñemoneĩrã</strong> erujey hag̃ua ne ñe’ẽñemi.
confirm-totp-reset-password-trouble-code = ¿Apañuái emoinge hag̃ua ayvu?
confirm-totp-reset-password-confirm-button = Moneĩ
confirm-totp-reset-password-input-label-v2 = Emoinge mba’eñemi 6 taíva
confirm-totp-reset-password-use-different-account = Eiporu ambuéva mba’ete
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Erujey ñe’ẽñemi jeykekoha mokõi jeku’egua ndive

## ResetPassword start page

password-reset-flow-heading = Embojevyjey ne ñe’ẽñemi
password-reset-forgot-heading = ¿Nderesaráipa ñe’ẽñemi?
password-reset-email-input =
    .label = Ehai ne ñandutiveve
password-reset-submit-button-2 = Ku’ejey
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Embojevyjey ne ñe’ẽñemi

## ResetPasswordConfirmed

reset-password-complete-header = Oikojeýma ne ñe’ẽñemi
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Eku’ejey { $serviceName } ndive
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Oñepyrũma ñe’ẽñemi ñemyatyrõ

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Embojevyjey ne ñe’ẽñemi
password-reset-recovery-method-subheader = Eiporavo mba’éichapa erujeýta
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Eñeha’ãke ndete eiporu mba’éichapa erujeýta eipotáva.
password-reset-recovery-method-phone = Pumbyry guerujeyrã
password-reset-recovery-method-code = Ayvu ñemoneĩrã jeykekoha
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } ayvu hembýva
       *[other] { $numBackupCodes } ayvukuéra hembýva
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Oiko apañuái emondóvo pe ayvu ne pumbyry jeguerujeyrãme
password-reset-recovery-method-send-code-error-description = Eha’ã jey ag̃amieve térã eiporu nde ñemoneĩrã jeykekoha ayvu.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Erujey ñe’ẽñemi mba’eñemi guerujeyrã ndive

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Embojevyjey ne ñe’ẽñemi
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Emoinge ayvu guerujeyrã
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Oñemondóma ayvu 6 taíva pumbyry papapy oñemohu’ãva <span>{ $lastFourPhoneDigits }</span>-pe ñe’ẽmondo jehaipyrépe. Ko ayvu hu’ãta 5 aravo’ípe. Ani emoherakuã ko ayvu avave ndive.
reset-password-recovery-phone-input-label = Emoinge ayvu 6 taíva
reset-password-recovery-phone-code-submit-button = Moneĩ
reset-password-recovery-phone-resend-code-button = Emondojey ayvu
reset-password-recovery-phone-resend-success = Ayvu mondopyre
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = ¿Rejehejáma okápe?
reset-password-recovery-phone-send-code-error-heading = Oiko apañuái emondokuévo pe ayvu
reset-password-recovery-phone-code-verification-error-heading = Oiko peteĩ apañuái ehechajeývo ayvu
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Eha’ã jey ag̃amieve.
reset-password-recovery-phone-invalid-code-error-description = Pe ayvu naiporãi térã ndoikovéima.
reset-password-recovery-phone-invalid-code-error-link = ¿Eiporu ayvu ñemoneĩrã jeykekoha hendaguépe?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Erujey ñe’ẽñemi pumbyry guerujeyrã ndive
reset-password-with-recovery-key-verified-page-title = Ñe’ẽñemi jeguerujeypyre
reset-password-complete-new-password-saved = ¡Ñe’ẽñemi pyahu ñongatupyre!
reset-password-complete-recovery-key-created = Mba’ete mba’eñemi guerujeyrã moheñoimbyre. Emboguejy ha eñongatu.
reset-password-complete-recovery-key-download-info =
    Ko mba’eñemi tuichamba’e ojeguerujey
    hag̃ua mba’ekuaarãita nde resaráirõ ñe’ẽñemígui. <b>Emboguejy ha eñongatu tekorosãme
    ko’ag̃a, ndaikatumo’ãigui ejevy ko kuatiaroguépe uperire.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Embojuaju tape mba’eñemi guerujeyrã

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = 500 Javy
server-error-home-button = Ñepyrũ
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Mohendahavusu jejavy

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Javy:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Amoneĩ tembiapo ñepyrũ…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Ñemoneĩha jejavy
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Juajuha ñemoneĩha ndoikovéima
signin-link-expired-message-2 = Pe juajuha eikutuva’ekue ndoikovéima térã ojeporúma.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Ojavy ñemoneĩ jeike rehegua
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Tembiapo ñepyrũ ñemoneĩ

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Ehai ne ñe’ẽñemi
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Eñemboheraguapy
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Eiporavo mba’éichapa eikéta
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Ehai ñe’ẽñemi <span>ne { -product-mozilla-account }</span> peg̃uarã
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Eñepyrũ ñembojuehe
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Eku’ejey { $serviceName }
signin-subheader-without-logo-default = Eku’ejey mba’ete mbohekopyahúpe
signin-button = Eñemboheraguapy
signin-header = Eñemboheraguapy
signin-use-a-different-account-link = Eiporu ambuéva mba’ete
signin-forgot-password-link = ¿Nderesaráipa ñe’ẽñemígui?
signin-password-button-label = Ñe’ẽñemi
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } orahaukajeýta eimehápe eiporu hag̃ua ñanduti veve rovamo’ãha eñepyrũ rire tembiapo.
signin-code-expired-error = Ayvu hu’ãmava. Emoñepyrũjey tembiapo.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Oĩvaicha osẽvaíva. Eha’ã jey ag̃amieve.
signin-account-locked-banner-heading = Eguerujey ne ñe’ẽñemi
signin-account-locked-banner-description = Rojoko ne mba’ete ani hag̃ua oiko hese mba’e ivaíva.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Erujey ne ñe’ẽñemi eike hag̃ua

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Pe juajuha eiporavóva ndorekopái tai ha ikatu ne ñanduti veve poruhára ombyai. Emonguatia pe kundaharape mbeguemi ha eha’ã jey uperire.
report-signin-header = ¿Emomarandu jeike ñemoneĩ’ỹva?
report-signin-body = Og̃uahẽ ndéve ñanduti veve peteĩ jeikese ne mba’etépe rehegua. ¿Emombe’usépa ko tembiapo ivaikuaávaramo?
report-signin-submit-button = Emomarandu tembiaporã
report-signin-support-link = ¿Mba’ére oiko ko’ãva?
report-signin-error = Rombyasy, oiko apañuái emondóvo ne rembiapo.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Emomarandu jeike ñemoneĩ’ỹva
signin-bounced-header = Rombyasy. Rojokóma ne mba’ete.
# $email (string) - The user's email.
signin-bounced-message = Ko ñanduti veve ñemoneĩgua romondóva { $email }-pe nog̃uahẽi ha rojokóma mba’ete romo’ã hag̃ua mba’ekuaarã { -brand-firefox } pegua.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Kóva ha’erõ ñanduti veve oikóva, <linkExternal>emombe’u oréve</linkExternal> ha roipytyvõta erekojey hag̃ua ne mba’ete.
signin-bounced-create-new-account = ¿Ndereguerkovéima ñanduti veve? Emoheñói ipyahúva
back = Tapykue
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Mba’ete jokopyre

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Emohu’ã jeike pyahu
signin-passkey-fallback-heading = Ehai ñe’ẽñemi embojuehe hag̃ua
signin-passkey-fallback-body = Ereko hag̃ua mba’ekuaarã tekosãme, eikotevẽ ehai ñe’ẽñemi eiporu vove ko ñe’ẽ ñemi.
signin-passkey-fallback-password-label = Ñe’ẽñemi
signin-passkey-fallback-continue = Ku’ejey
signin-passkey-fallback-forgot-password-link = ¿Nderesarái ñe’ẽñemígui?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Eikoteve ñe’ẽñemi ko mba’e’okápe
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Ko kundahára térã mba’e’oka ndoiporukuaái ne ñe’ẽ ñemi eike hag̃ua ha oñembojuehe ha’eño.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Pe ñe’ẽ ñemi nombojurujái ñembojuehe
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Oĩ osẽ vaíva, upévare eikotevẽta ko’ág̃a ne ñe’ẽñemi.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Eikuaave
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Ehai ñe’ẽñemi embojuehe hag̃ua

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Emoinge ayvu ñemoneĩrã
signin-passwordless-code-subheading = Eike hag̃ua eikotevẽ jeku’e’i eiporúvo ko ayvu.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Ehai ayvu ohóva <email>{ $email }</email>-pe { $expirationMinutes } aravo’ieta pa’ũme.
       *[other] Ehai ayvu ohóva <email>{ $email }</email>-pe { $expirationMinutes } aravo’ietaite pa’ũme.
    }
signin-passwordless-code-input-label-v2 = Emoinge ayvu 6 taíva
signin-passwordless-code-confirm-button = Ñemoneĩ
signin-passwordless-code-required-error = Ayvu ñemoneĩrã tekotevẽva
signin-passwordless-code-expired = ¿Ndoikovéima ayvu?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
       *[other] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
    }
signin-passwordless-code-resend-link = Emondo ayvu pyahu ñanduti veve rupive.
signin-passwordless-code-resend-error = Oĩ nosẽporãiva. Noñemondokuaái ayvu ipyahúva.
signin-passwordless-code-other-account-link = Eiporu ambuéva mba’ete

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Eñemboheraguapy hag̃ua eikotevẽ jeku’e’i eiporúvo ko ayvu.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Mokõi ñemoneĩ rehegua oñembojurujáma ne mba’etépe. Eike ne ñe’ẽñemi rupive.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Eike ñanduti veve ayvu ndive
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Eñemboheraguapy ñanduti veve ayvu ndive

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Eñemboheraguapy
signin-recovery-method-subheader = Eiporavo mba’éichapa erujeýta
signin-recovery-method-details = Eñeha’ãke ndete eiporu mba’éichapa erujeýta eipotáva.
signin-recovery-method-phone = Pumbyry guerujeyrã
signin-recovery-method-code-v2 = Ayvu ñemoneĩrã jeykekoha
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } ayvu hembýva
       *[other] { $numBackupCodes } ayvu hembýva
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Oiko apañuái emondóvo pe ayvu ne pumbyry jeguerujeyrãme
signin-recovery-method-send-code-error-description = Eha’ã jey ag̃amieva térã eiporu nde ñemoneĩrã jeykekoha ayvu.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Eike peteĩ jeguerukuaajeyrã ndive

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Eñepyrũ tembiapo
signin-recovery-code-sub-heading = Emoinge ayvu ñemoneĩrã jeykekoha
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Ehai peteĩva ayvueta ojeporu ha’eñóva eñongatúva embohekóvo ñemoneĩ mokõi jeku’eguáva.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Ehai ayvu orekóva 10 tai
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Moneĩ
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Eiporu pumbyry guerujeyrã
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = ¿Rejejokóma?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Ayvu ñemoneĩrã jeykekoha jerurepyre
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Oiko apañuái emondóvo pe ayvu ne pumbyry jeguerujeyrãme
signin-recovery-code-use-phone-failure-description = Eha’ã jey ag̃amieve.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Eike ñanduti ykekoha ayvu ndive

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Eñemboheraguapy
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Emoinge ayvu jeguerujeyrã
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Oñemondóma ayvu 6 taíva pumbyry papapy oñemohu’ãva <span>{ $lastFourPhoneDigits }</span>-pe ñe’ẽmondo jehaipyrépe. Ko ayvu hu’ãta 5 aravo’ípe. Ani emoherakuã ko ayvu avave ndive.
signin-recovery-phone-input-label = Emoinge ayvu 6 taíva
signin-recovery-phone-code-submit-button = Moneĩ
signin-recovery-phone-resend-code-button = Emondojey ayvu
signin-recovery-phone-resend-success = Ayvu mondopyre
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = ¿Nderejáma okápe?
signin-recovery-phone-send-code-error-heading = Oiko peteĩ apañuái emondóvo pe ayvu
signin-recovery-phone-code-verification-error-heading = Oiko peteĩ apañuái ehechajeývo ayvu.
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Eha’ã jey ag̃amieve.
signin-recovery-phone-invalid-code-error-description = Pe ayvu naiporãi térã ndoikovéima
signin-recovery-phone-invalid-code-error-link = ¿Eiporu ayvu ñemoneĩrã jeykekoha hendaguépe?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Eike porãiterei. Ikatu ojeporu hu’ã meve eipuru jeýramo ne pumbyry guerujeyrã.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Eike pumbyry guerujeyrã ndive

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Aguyje ne ñangareko rehe
signin-reported-message = Ore aty oñemomarandu. Marandu’i kóva rehegua ore pytyvõ roñemo’ã hag̃ua iñañávagui.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Jeike mombe’upyre

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Emoinge ayvu ñemoneĩrã<span> ne { -product-mozilla-account }</span> peg̃uarã
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Ehai ayvu jehechajeyrã 5 aravo’i oútavape oñemondóva <email>{ $email }</email>.
signin-token-code-input-label-v2 = Emoinge ayvu 6 taíva
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Moneĩ
signin-token-code-code-expired = ¿Ndoikovéima ayvu?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Emondo ayvu pyahu.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
       *[other] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Ayvu ñemoneĩrã tekotevẽva
signin-token-code-resend-error = Oiko apañuái. Noñemondokuaái mba’eñemi ipyahúva.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } orahaukajeýta eimehápe eiporu hag̃ua ñanduti veve rovamo’ãha eñepyrũ rire tembiapo.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Emoneĩ jeike ñanduti veve ayvu ndive

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Eñemboheraguapy
signin-totp-code-subheader-v2 = Ehai mba’eñemi ñemoneĩrã mokõi jeku’épe
signin-totp-code-instruction-v4 = Ehechajey ne <strong>rembiporu’i ñemoneĩrã</strong> emoneĩ hag̃ua nde jeike.
signin-totp-code-input-label-v4 = Emoinge mba’eñemi 6 taíva
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = ¿Mba’érepa ojejerure ndéve ejekuaaukávo?
signin-totp-code-aal-banner-content = Embohekóma ñemoneĩ mokõi jeku’gua ne mba’etépe, hákatu na’írã gueteri eike pe ayvu ndive ko mba’e’okápe.
signin-totp-code-aal-sign-out = Emboty tembiapo ko mba’e’okápe
signin-totp-code-aal-sign-out-error = Ore ñyrõ, iñapañuái embotykuévo ne rembiapo
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Moneĩ
signin-totp-code-other-account-link = Eiporu ambuéva mba’ete
signin-totp-code-recovery-code-link = ¿Apañuái emoinge hag̃ua ayvu?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Ayvu ñemoneĩgua jerurepyre
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } orahaukajeýta eimehápe eiporu hag̃ua ñanduti veve rovamo’ãha eñepyrũ rire tembiapo.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Eike mokõi jeku’egua ñemoneĩ ndive

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Emoneĩ ko tembiapo ñepyrũ
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Ehechajey ne ñanduti veve ayvu ñemoneĩva emondopyre { $email }-pe.
signin-unblock-code-input = Emoinge ayvu ñemoneĩrã
signin-unblock-submit-button = Eku’ejey
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Ayvu ñemoneĩrã jerurepyre
signin-unblock-code-incorrect-length = Pe ayvu ñemoneĩrã orekova’erã michĩvérõ 8 tai
signin-unblock-code-incorrect-format-2 = Pe ayvu ñemoneĩrã orekova’erã tai ha/térã papapy
signin-unblock-resend-code-button = ¿Ndaipóri ñe’ẽmondo g̃uahẽhápe térã spam marandurendápe? Emondojey
signin-unblock-support-link = ¿Mba’ére oiko ko’ãva?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } orahaukajeýta eimehápe eiporu hag̃ua ñanduti veve rovamo’ãha eñepyrũ rire tembiapo.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Emoneĩ ko jeike

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Emoneĩ ne ñanduti veve
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Emoinge ayvu ñemoneĩrã <span>ne { -product-mozilla-account }</span> peg̃uarã
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Ehai ayvu jehechajeyrã 5 aravo’i oútavape oñemondóva <email>{ $email }</email>.
confirm-signup-code-input-label = Emoinge ayvu 6 taíva
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Moneĩ
confirm-signup-code-sync-button = Eñepyrũ ñembojuehe
confirm-signup-code-code-expired = ¿Ayvu oiko’ỹva?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Emondo ayvu pyahu ñanduti vevépe.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
       *[other] Emondo ayvu pyahu ñanduti veve rupi { $seconds } aravo’ivépe
    }
confirm-signup-code-success-alert = Mba’ete oñemoneĩva apañuai’ỹre
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Ayvu ñemoneĩrã tekotevẽva
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } orahaukajeýta eimehápe eiporu hag̃ua ñanduti veve rovamo’ãha eñepyrũ rire tembiapo.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Emoheñói ñe’ẽñemi
signup-relay-info = Tekotevẽ ñe’ẽñemi eñangareko hag̃ua tekorosãme ñanduti veve hovamo’ãvare ha eike { -brand-mozilla } rembiporu hekorosãvape.
signup-sync-info = Embojuehe ñe’ẽñemi, techaukaha ha hetave oimeraẽ tenda eiporuhápe { -brand-firefox }.
signup-sync-info-with-payment = Embojuehe ñe’ẽñemi, jepagarã, techaukaha ha hetave oimeraẽ tenda eiporuhápe { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Emoambue  ñanduti veve
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Amoheñóita che mba’ete

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Ñembojuehe hendyhína
signup-confirmed-sync-success-banner = { -product-mozilla-account } moneĩmbyre
signup-confirmed-sync-button = Eñepyrũ eikundaha
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Ñe ñe’ẽñemi, jepagarã, kundaharape, techaukaha, tembiasakue ha hetave embojuehekuaa oimeraẽ tenda eiporuhápe { -brand-firefox }.
signup-confirmed-sync-description-v2 = Ñe’ẽñemi, kundaharape, techaukaha, tembiasakue ha embojuehekuaa oimeraẽ tenda eiporuhápe { -brand-firefox }.
signup-confirmed-sync-add-device-link = Embojuaju ambue mba’e’oka
signup-confirmed-sync-manage-sync-button = Eñangareko ñembojuehére
signup-confirmed-sync-set-password-success-banner = Ñe’ẽñemi ñembojuehe moheñoipyre
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Ñembojuehe hendyhína

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Tekotevẽ { -brand-firefox } mbohekopyahu
update-firefox-download-button = Emboguejy mbohekopyahu ramovegua
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Tekotevẽ { -brand-firefox } hekopyahu
