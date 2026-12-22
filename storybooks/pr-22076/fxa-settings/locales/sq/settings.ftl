# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Badge component
## A small inline label for a short status or descriptor.

# Label of a badge that marks a feature as in beta
badge-beta = Beta
# Label of a badge that marks a feature as new
badge-new = E re

## Banner component

resend-code-success-banner-heading = Te email-i juaj u dërgua një kod i ri.
resend-link-success-banner-heading = Te email-i juaj u dërgua një lidhje e re.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Shtoni te kontaktet tuaja { $accountsEmail }, që të sigurohet dërgim i rrjedhshëm.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Mbrapsht
button-back-title = Mbrapsht

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Shkarkoje dhe vazhdo
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Na ndjeni, pati një problem me shkarkimin e kyçit tuaj të rimarrjes së llogarisë.

## ButtonPasskeySignin

button-passkey-signin = Hyni me kyçkalim
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Po hyhet në mënyrë të siguruar…

## Dark mode toggle

dark-mode-toggle-light = E çelët
dark-mode-toggle-dark = E errët
dark-mode-toggle-system = E sistemit
dark-mode-toggle-label = Ndërro temë

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = U shkarkua
datablock-copy =
    .message = U kopjua
datablock-print =
    .message = U shtyp

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kodi u kopjua
       *[other] Kodet u kopjuan
    }
datablock-download-success =
    { $count ->
        [one] Kodi u shkarkua
       *[other] Kodet u shkarkuan
    }
datablock-print-success =
    { $count ->
        [one] Kodi u shtyp
       *[other] Kodet u shtypën
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = U kopjua

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (hamendësim)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (hamendësim)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (hamendësim)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (hamendësim)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Vendndodhje e panjohur
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } në { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } te { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Adresë IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Merreni { -brand-firefox }-in kudo që gjendeni
firefox-promo-banner-mobile-cta = Lidhni një pajisje
firefox-promo-banner-switch-cta = Hidhuni në { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Fundfaqe
# Link to the Mozilla accounts help site
footer-help-link = Ndihmë
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Gjuhë dhe temë
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Gjuhë
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Temë
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Temë

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Fjalëkalim
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Rijepeni fjalëkalimin
form-password-with-inline-criteria-signup-submit-button = Krijoje llogarinë
form-password-with-inline-criteria-reset-new-password =
    .label = Fjalëkalim i ri
form-password-with-inline-criteria-confirm-password =
    .label = Ripohoni fjalëkalimin
form-password-with-inline-criteria-reset-submit-button = Krijoni fjalëkalim të ri
form-password-with-inline-criteria-old-password-label =
    .label = Fjalëkalimi i vjetër
form-password-with-inline-criteria-change-password-submit-button = Ndryshoni fjalëkalimin
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Fjalëkalim
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Rijepeni fjalëkalimin
form-password-with-inline-criteria-set-password-submit-button = Fillo njëkohësim
form-password-with-inline-criteria-match-error = Fjalëkalimet nuk përputhen
form-password-with-inline-criteria-sr-too-short-message = Fjalëkalimi duhet të përmbajë të paktën 8 shenja.
form-password-with-inline-criteria-sr-not-email-message = Fjalëkalimi s’duhet të përmbajë adresën tuaj email.
form-password-with-inline-criteria-sr-not-common-message = Fjalëkalimi s’duhet të jetë një fjalëkalim i përdorur rëndom.
form-password-with-inline-criteria-sr-requirements-met = Fjalëkalimi i dhënë respekton krejt domosdoshmëritë për fjalëkalim.
form-password-with-inline-criteria-sr-passwords-match = Fjalëkalimet e dhënë përputhen.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Kjo fushë është e domosdoshme

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Që të vazhdohet, jepni kodin me { $codeLength } shifra
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Që të vazhdohet, jepni kodin me { $codeLength } shenja
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Kyç rimarrjeje llogarie { -brand-firefox }
get-data-trio-title-backup-verification-codes = Kode mirëfilltësimi kopjeruajtjeje
get-data-trio-download-2 =
    .aria-label = Shkarkoje
    .title = Shkarkoje
get-data-trio-copy-2 =
    .aria-label = Kopjoje
    .title = Kopjoje
get-data-trio-print-2 =
    .aria-label = Shtype
    .title = Shtype

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Sinjalizim
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Kujdes
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Sinjalizim
authenticator-app-aria-label =
    .aria-label = Aplikacion Mirëfilltësimesh
backup-codes-icon-aria-label-v2 =
    .aria-label = U aktivizua kopjeruajtje kodesh mirëfilltësimi kopjeruajtjeje
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = U aktivizua kopjeruajtje kodesh mirëfilltësimi kopjeruajtjeje
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = U aktivizua SMS Rikthimesh
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = U çaktivizua SMS Rikthimesh
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Flamuri Kanadez
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = I vini shenjë
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Sukses
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = E aktivizuar
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Mbylle mesazhin
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kod
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Përpunoni
error-icon-aria-label =
    .aria-label = Gabim
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informacion
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Flamuri i Shteteve të Bashkuara
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Po ngarkohet
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Kyçkalim
hearts-broken-image-aria-label =
    .aria-label = Një kompjuter dhe një celular dhe pamje e një zemre të copëtuar, në secilin
hearts-verified-image-aria-label =
    .aria-label = Një kompjuter, një celular dhe një tablet, me pamje e një zemre të copëtuar, në secilin
signin-recovery-code-image-description =
    .aria-label = Dokument që përmban tekst të fshehur.
signin-totp-code-image-label =
    .aria-label = Një pajisje me një kod të fshehur prej 6 shifrash.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Ilustrim që përfaqëson një kyç rimarrjeje llogarie.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Ilustrim që përfaqëson një kyç rimarrjeje llogarie.
password-image-aria-label =
    .aria-label = Një ilustrim për të treguar shtypje fjalëkalimi.
lightbulb-aria-label =
    .aria-label = Ilustrim që përfaqëson krijimin e një ndihmëze depozitimi.
email-code-image-aria-label =
    .aria-label = Ilustrim për të treguar një email që përmban një kod.
recovery-phone-image-description =
    .aria-label = Pajisja celulare që merr një kod përmes një mesazhi tekst.
recovery-phone-code-image-description =
    .aria-label = Kod i marrë në një pajisje celulare.
backup-recovery-phone-image-aria-label =
    .aria-label = Pajisje celulare me aftësi mesazhesh tekst SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Ekran pajisje me kode
sync-clouds-image-aria-label =
    .aria-label = Re me një ikonë njëkohësimi
confetti-falling-image-aria-label =
    .aria-label = Karamele që bien nga qielli
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Dritare { -brand-firefox }-i me një stemë rrethore e cila shfaq një shenjë dhe të gjelbër dhe “VPN,” për të treguar që VPN-ja është aktive.
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Stemë { -brand-firefox }-i
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustrim për të paraqitur një ndryshim të suksesshëm fjalëkalimi.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Keni bërë hyrjen në llogarinë { -brand-firefox }.
inline-recovery-key-setup-create-header = Siguroni llogarinë tuaj
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Ju tepron një minutë, për mbrojtjen e të dhënave tuaja?
inline-recovery-key-setup-info = Krijoni një kyç rimarrjeje llogarie, që të mund të riktheni të dhëna shfletimi të njëkohësuara, nëse harroni ndonjëherë fjalëkalimin tuaj.
inline-recovery-key-setup-start-button = Krijoni kyç rimarrjeje llogarie
inline-recovery-key-setup-later-button = Bëje më vonë

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Fshihe fjalëkalimin
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Shfaqe fjalëkalimin
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Fjalëkalimi juaj aktualisht është i dukshëm në ekran.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Fjalëkalimi juaj aktualisht është i fshehur.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Fjalëkalimi juaj tani është i dukshëm në ekran.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Fjalëkalimi juaj tani është i fshehur.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Përzgjidhni vendin
input-phone-number-enter-number = Jepni numër telefoni
input-phone-number-country-united-states = Shtetet e Bashkuara
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Lidhja e ricaktimit të fjalëkalimit është e dëmtuar
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Lidhje ripohimi e dëmtuar
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Lidhje e dëmtuar
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Lidhjes që klikuat i mungonin shenja, dhe mund të jetë dëmtuar nga klienti juaj email. Kopjojeni adresën me kujdes, dhe riprovoni.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Merrni lidhje të re

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = E mbani mend fjalëkalimin tuaj?
# link navigates to the sign in page
remember-password-signin-link = Hyni

## Locale Toggle Component

locale-toggle-select-label = Përzgjidhni gjuhë
locale-toggle-browser-default = Parazgjedhje shfletuesi
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Kërkesë e Gabuar
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Kërkesë e gabuar

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Përfundoni çiftimin te aplikacioni
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Mbylle këtë faqe
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Prekni <b>menunë e aplikacionit</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Bëni hyrjen</b>, mandej skanoni kodin
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Mësoni më tepër

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Zgjidhni një fjalëkalim të fuqishëm që s’e keni përdorur në sajte të tjerë. Sigurohuni se plotëson domosdoshmëritë për sigurinë.
password-strength-short-instruction = Zgjidhni një fjalëkalim të fuqishëm:
password-strength-inline-min-length = Të paktën 8 shenja
password-strength-inline-not-email = Jo adresën tuaj email
password-strength-inline-not-common = Jo një fjalëkalim të përdorur rëndom
password-strength-inline-confirmed-must-match = Ripohimi përkon me fjalëkalimin e ri
password-strength-inline-passwords-match = Fjalëkalimi përputhet

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Vazhdoni atje ku e latë, kudo ku shkoni
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Skedat tuaja, etj, gati në telefonin tuaj
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Shfletuesi të cilit i zini besë, në telefonin tuaj
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = I njëjti { -brand-firefox }. Ekran i ndryshëm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Privatësia juaj s’duhet të ndalë këtu

## Notification Promo Banner component

account-recovery-notification-cta = Krijoje
account-recovery-notification-header-value = Mos humbni të dhënat tuaja, nëse harroni fjalëkalimin
account-recovery-notification-header-description = Krijoni një kyç rimarrjeje llogarie, që të riktheni të dhëna shfletimi të njëkohësuara, nëse harroni ndonjëherë fjalëkalimin tuaj.
recovery-phone-promo-cta = Shtoni telefon rimarrjeje
recovery-phone-promo-heading = Shtojini llogarisë tuaj edhe më tepër mbrojtje përmes një telefoni rimarrjeje
recovery-phone-promo-description = Tani mund të bëni hyrjen me një fjalëkalim për një herë të vetme, përmes SMS-je, nëse s’përdorni dot aplikacionin tuaj për mirëfilltësim dyhapësh.
recovery-phone-promo-info-link = Mësoni më tepër rreth rimarrjesh dhe rrezikut nga këmbim SIM-esh
promo-banner-dismiss-button =
    .aria-label = Hidh tej banderolën

## Ready component

ready-complete-set-up-instruction = Plotësojeni rregullimin duke dhënë fjalëkalimin tuaj të ri te pajisjet tuaja të tjera me { -brand-firefox }.
manage-your-account-button = Administroni llogarinë tuaj
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Tani jeni gati të përdorni { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Tani jeni gati të përdorni rregullimet e llogarisë
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Llogaria juaj është gati!
ready-continue = Vazhdo
sign-in-complete-header = Hyrje e ripohuar
sign-up-complete-header = Llogaria u ripohua
primary-email-verified-header = Email-i parësor u ripohua
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Hyrje e ripohuar
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Llogaria u ripohua
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Email-i parësor u ripohua

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Vende ku të depozitoni kyçin tuaj:
flow-recovery-key-download-storage-ideas-folder-v2 = Dosje në pajisje të siguruar
flow-recovery-key-download-storage-ideas-cloud = Depozitim i besueshëm në re
flow-recovery-key-download-storage-ideas-print-v2 = Kopje materiale e shtypur
flow-recovery-key-download-storage-ideas-pwd-manager = Përgjegjës fjalëkalimesh

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Shtoni një ndihmëz për t’ju ndihmuar të gjeni kyçin tuaj
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Kjo ndihmëz duhet t’ju ndihmojë të kujtoni se ku e depozituat kyçin e rimarrjes së llogarisë tuaj. Mund ta shfaqim gjatë ricaktimit të fjalëkalimit, për të rimarrë të dhënat tuaja.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Jepni një ndihmëz (në daçi)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Përfundoje
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Ndihmëza duhet të përmbajë më pak se 255 shenja.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Ndihmëza s’mund të përmbajë shenja unikod jo të parrezik. Lejohen vetëm shkronja, numra, shenja pikësimi dhe simbole.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Sinjalizim
password-reset-chevron-expanded = Tkurre sinjalizimin
password-reset-chevron-collapsed = Zgjeroje sinjalizimin
password-reset-warning-have-key = Keni një kyç rimarrjeje llogarie?

## Alert Bar

alert-bar-close-message = Mbylle mesazhin

## User's avatar

avatar-your-avatar =
    .alt = Avatari juaj
avatar-default-avatar =
    .alt = Avatar parazgjedhje

##

bento-menu-title-3 = Produkte { -brand-mozilla }
bento-menu-tagline = Më tepër produkte nga { -brand-mozilla } që mbrojnë privatësinë tuaj
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Shfletuesi { -brand-firefox } për Desktop
bento-menu-firefox-mobile = Shfletuesi { -brand-firefox } për Celular
bento-menu-made-by-mozilla = Krijuar nga { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Merreni { -brand-firefox }-in për celular ose tablet
connect-another-find-fx-mobile-2 = Gjejeni { -brand-firefox }-in te { -google-play } dhe { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Shkarkojeni  { -brand-firefox } nga { -google-play }
connect-another-app-store-image-3 =
    .alt = Shkarkojeni { -brand-firefox } nga { -app-store }

## Connected services section

cs-heading = Shërbime të Lidhura
cs-description = Gjithçka që po përdorni dhe ku keni bërë hyrje.
cs-cannot-refresh = Na ndjeni, pati një problem me rifreskimin e listës së shërbimeve të lidhura.
cs-cannot-disconnect = S’u gjet klient, s’arrihet të bëhet shkëputje
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = U dol nga { $service }
cs-refresh-button =
    .title = Rifresko shërbime të lidhura
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Lidhni një pajisje
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Elementë që mungojnë apo të përsëdytur?
cs-disconnect-sync-heading = Shkëputu prej Sync-u

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Të dhënat mbi shfletimin tuaj do të mbeten në <span>{ $device }</span>,
    por s’do të njëkohësohen më me llogarinë tuaj.
cs-disconnect-sync-reason-3 = Cila është arsyeja kryesore për shkëputjen e <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Pajisja është:
cs-disconnect-sync-opt-suspicious = E dyshimtë
cs-disconnect-sync-opt-lost = E vjedhur ose e Humbur
cs-disconnect-sync-opt-old = E vjetër ose e Zëvendësuar
cs-disconnect-sync-opt-duplicate = Përsëdytje
cs-disconnect-sync-opt-not-say = S’dëshiroj ta them

##

cs-disconnect-advice-confirm = OK, e mora vesh
cs-disconnect-lost-advice-heading = U shkëput pajisje e humbur ose e vjedhur
cs-disconnect-lost-advice-content-3 = Meqë pajisja juaj qe vjedhur ose humbur, për të mbajtur të parrezik të dhënat tuaja, duhet të ndryshoni fjalëkalimin e { -product-mozilla-account } tuaj, te rregullimet e llogarisë tuaj. Duhet të kërkoni gjithashtu informacion nga prodhuesi i pajisjes tuaj rreth fshirjes së të dhënave së largëti.
cs-disconnect-suspicious-advice-heading = U shkëput pajisje e dyshimtë
cs-disconnect-suspicious-advice-content-2 = Nëse pajisja e shkëputur është vërtet e dyshimtë, për t’i mbajtur të parrezik të dhënat tuaja, duhet të ndryshoni fjalëkalimin e { -product-mozilla-account } tuaj, te rregullimet e llogarisë tuaj. Duhet të ndryshoni edhe çfarëdo fjalëkalimi tjetër që keni ruajtur në { -brand-firefox } duke shtypur about:logins te shtylla e adresave.
cs-sign-out-button = Dilni

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = VPN e brendshme e { -brand-firefox }-it

## Data collection section

dc-heading = Grumbullim dhe Përdorim të Dhënash
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Shfletuesi { -brand-firefox }
dc-subheader-content-2 = Lejojeni { -product-mozilla-accounts } të dërgojë te { -brand-mozilla } të dhëna teknike dhe ndërveprimesh.
dc-subheader-ff-content = Që të shqyrtoni, ose përditësoni rregullimet tuaja mbi të dhëna teknike dhe ndërveprimesh, të shfletuesit { -brand-firefox }, hapni rregullimet e { -brand-firefox }-it dhe kaloni te Privatësi dhe Siguri.
dc-opt-out-success-2 = Lënie jashtë e suksesshme. { -product-mozilla-accounts } s’do të dërgojë e { -brand-mozilla } të dhëna teknike ose ndërveprimesh.
dc-opt-in-success-2 = Faleminderit! Ndarja e këtyre të dhënave na ndihmon të përmirësojmë { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Na ndjeni, pati një problem në ndryshimin e parapëlqimit tuaj për grumbullim të dhënash
dc-learn-more = Mësoni më tepër

## Synced data row

dc-subheader-synced-data = Të dhëna të njëkohësuara
drop-down-menu-title-2 = Menu { -product-mozilla-account }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Futur si
drop-down-menu-sign-out = Dilni
drop-down-menu-sign-out-error-2 = Na ndjeni, pati një problem me daljen tuaj nga llogaria

## Flow Container

flow-container-back = Mbrapsht

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Hapi 1 nga 2
delete-sync-data-confirm-pwd-heading = Për siguri, rijepeni fjalëkalimin tuaj
delete-sync-data-confirm-pwd-input-label = Jepni fjalëkalimin tuaj
delete-sync-data-confirm-pwd-submit-button = Vazhdo

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Hapi 2 nga 2
delete-sync-data-heading = Të fshihen të dhëna të njëkohësuara?
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (kjo pajisje)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Pajisje e panjohur
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Që të reshtë njëkohësimi i të dhënave, dilni nga llogaria
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Dilni
delete-sync-data-cancel = Anuloje
delete-sync-data-delete = Fshije

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Për siguri, rijepeni fjalëkalimin tuaj
flow-recovery-key-confirm-pwd-input-label = Jepni fjalëkalimin tuaj
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Krijoni kyç rimarrjeje llogarie
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Krijo kyç të ri rimarrjeje llogarie

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kyçi i rimarrjes së llogarisë u krijua — Tani shkarkojeni dhe depozitojeni
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Ky kyç ju lejon të rimerrni të dhënat tuaja, në rast se harroni fjalëkalimin tuaj. Shkarkoheni dhe depozitojeni diku ku e mbani mend — s’do të jeni në gjendje të ktheheni te kjo faqe më vonë.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Vazhdo pa e shkarkuar

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = U krijua kyç rimarrjeje llogarie

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Krijoni një kyç rimarrjeje llogarie, për rastin kur harroni fjalëkalimin tuaj
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Ndryshoni kyçin e rimarrjes së llogarisë tuaj
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Të dhënat e shfletimit i fshehtëzojmë –– fjalëkalime, faqerojtës, etj. Kjo është e mirë për privatësinë, por mund të humbni të dhënat tuaja, nëse harroni fjalëkalimin.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Kjo është arsyeja pse një kyç rimarrjeje llogarie është kaq i rëndësishëm –– mund ta përdorni për të rikthyer të dhënat tuaja.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Fillojani
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Anuloje

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Lidhuni me aplikacioni tuaj të mirëfilltësimeve
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Hapi 1:</strong> Skanoni këtë kod QR duke përdorur çfarëdo aplikacioni mirëfilltësimesh, fjala vjen, Duo, ose Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Kod QR për ujdisje mirëfilltësimi dyfaktorësh. Skanojeni, ose zgjidhni “Nuk skanoni dot kodin QR?”, që të merrni në vend të tij një kyç të fshehtë ujdisjeje.
flow-setup-2fa-cant-scan-qr-button = S’e skanoni dot kodin QR?
flow-setup-2fa-manual-key-heading = Jepeni kodin dorazi
flow-setup-2fa-manual-key-instruction = <strong>Hapi 1:</strong> Jepeni këtë kod te aplikacioni juaj i parapëlqyer i mirëfilltësimeve.
flow-setup-2fa-scan-qr-instead-button = Të skanohet kodi QR, në vend të kësaj?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Mësoni më tepër mbi aplikacione mirëfilltësimesh
flow-setup-2fa-button = Vazhdo
flow-setup-2fa-step-2-instruction = <strong>Hapi 2:</strong> Jepni kodin prej aplikacionit tuaj të mirëfilltësimeve.
flow-setup-2fa-input-label = Jepni kodin 6-shifror
flow-setup-2fa-code-error = Kod i pavlefshëm, ose i skaduar. Kontrolli aplikacionin tuaj të mirëfilltësimeve dhe riprovoni.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Zgjidhni një metodë rikthimi
flow-setup-2fa-backup-choice-description = Kjo ju lejon të bëni hyrje, nëse s’përdorni dot pajisjen tuaj celulare, ose aplikacionin e mirëfilltësimeve.
flow-setup-2fa-backup-choice-phone-title = Telefon rimarrjeje
flow-setup-2fa-backup-choice-phone-badge = Më i lehti
flow-setup-2fa-backup-choice-phone-info = Merrni një kod rimarrjeje përmes mesazhi tekst. Aktualisht e mundshme në ShBA dhe Kanada.
flow-setup-2fa-backup-choice-code-title = Kode mirëfilltësimi kopjeruajtjeje
flow-setup-2fa-backup-choice-code-badge = Më i siguruari
flow-setup-2fa-backup-choice-code-info = Krijoni dhe ruani kode njëpërdorimsh mirëfilltësimi .
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Mësoni rreth rimarrjesh dhe rrezikut nga këmbim SIM-esh

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Jepni kod mirëfilltësimi kopjeruajtjeje
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Ripohoni se i ruajtët kodet tuaj, duke dhënë një të tillë. Pa këta kode, mund të mos jeni në gjendje të bëni hyrjen, nëse s’keni aplikacionin tuaj të mirëfilltësimeve.
flow-setup-2fa-backup-code-confirm-code-input = Jepni kodin me 10 shenja
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Përfundoje

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Ruani kode mirëfilltësimi kopjeruajtjeje
flow-setup-2fa-backup-code-dl-save-these-codes = Mbajini në një vend që s’e harroni. Nëse s’përdorni dot aplikacionin tuaj të mirëfilltësimeve, do t’ju duhet të jepni një prej tyre, që të bëni hyrjen.
flow-setup-2fa-backup-code-dl-button-continue = Vazhdo

##

flow-setup-2fa-inline-complete-success-banner = Mirëfilltësimi dyhapësh u aktivizua
flow-setup-2fa-inline-complete-success-banner-description = Që të mbroni krejt pajisjet tuaja të lidhura, duhet të bëni daljen nga llogaria kudo ku e keni në përdorim atë dhe mandej të ribëni hyrjen duke përdorur mirëfilltësimin tuaj të ri dyhapësh.
flow-setup-2fa-inline-complete-backup-code = Kode mirëfilltësimi kopjeruajtjeje
flow-setup-2fa-inline-complete-backup-phone = Telefon rimarrjeje
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Edhe { $count } kod
       *[other] Edhe { $count } kode
    }
flow-setup-2fa-inline-complete-backup-code-description = Kjo është metoda më e parrezik për rimarrje, nëse s’arrini të bëni hyrjen me pajisjen tuaj celulare, apo aplikacionin e mirëfilltësimeve.
flow-setup-2fa-inline-complete-backup-phone-description = Kjo është metoda më e kollajtë për rimarrje, nëse s’arrini të bëni hyrjen me aplikacionin tuaj të mirëfilltësimeve.
flow-setup-2fa-inline-complete-learn-more-link = Si e mbron kjo llogarinë tuaj
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Vazhdoni te { $serviceName }
flow-setup-2fa-prompt-heading = Ujdisni mirëfilltësim dyhapësh
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } lyp të ujdisni mirëfilltësim dyhapësh që të mbahet e parrezik llogaria juaj.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Që të vazhdohet, mund të përdorni cilindo nga <authenticationAppsLink>këta aplikacione mirëfilltësimi</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Vazhdo

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Jepni kodin e verifikimit
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Te <span>{ $phoneNumber }</span> u dërgua përmes një mesazhi tekst një kod gjashtëshifror. Ky kod skadon pas 5 minutash.
flow-setup-phone-confirm-code-input-label = Jepni kodin 6-shifror
flow-setup-phone-confirm-code-button = Ripohojeni
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Skadoi kodi?
flow-setup-phone-confirm-code-resend-code-button = Ridërgo kodin
flow-setup-phone-confirm-code-resend-code-success = Kodi i dërgua
flow-setup-phone-confirm-code-success-message-v2 = U shtua telefon rimarrje
flow-change-phone-confirm-code-success-message = U ndryshua telefon rimarrje
flow-setup-phone-submit-number-heading = Verifikoni numrin tuaj të telefonit
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Do të merrni një mesazh tekst nga { -brand-mozilla } me një kod që të verifikoni numrin tuaj. Mos ia tregoni kujt këtë kod.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Telefon rimarrje mund të përdorni vetëm Shtetet e Bashkuara dhe Kanada. Nuk rekomandohen numra VoIP dhe maska telefonash.
flow-setup-phone-submit-number-legal = Duke dhënë numrin tuaj, pajtoheni me depozitimin e tij prej nesh, që të mund t’ju dërgojmë mesazh tekst vetëm për verifikimin e llogarisë tuaj. Mund të ketë vend për tarifa mesazhesh dhe të dhënash.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Dërgo kod

## HeaderLockup component, the header in account settings

header-menu-open = Mbylle menunë
header-menu-closed = Menu lëvizje në sajt
header-back-to-top-link =
    .title = Mbrapsht te kreu
header-back-to-settings-link =
    .title = Mbrapsht te rregullime { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Ndihmë

## Linked Accounts section

la-heading = Llogari të Lidhura
la-description = Keni autorizuar hyrje te llogaritë vijuese.
la-unlink-button = Shkëpute
la-unlink-account-button = Shkëpute
la-set-password-button = Caktoni Fjalëkalim
la-unlink-heading = Shkëpute prej llogarie palësh të treta
la-unlink-content-3 = Jeni i sigurt se doni të shkëputet llogaria juaj? Shkëputja e llogarisë tuaj nuk do të thotë nxjerrje juaj automatikisht jashtë Shërbimesh tuaja të Lidhura. Për ta bërë këtë, do t’ju duhet të dilni dorazi që nga ndarja Shërbime të Lidhura.
la-unlink-content-4 = Para shkëputjes së llogarisë tuaj, duhet të caktoni një fjalëkalim. Pa një fjalëkalim, nuk ka ndonjë mënyrë për të bërë hyrjen, pas shkëputjes së llogarisë tuaj.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Mbylle
modal-cancel-button = Anuloje
modal-default-confirm-button = Ripohojeni

## ModalMfaProtected

modal-mfa-protected-title = Jepni kodin e ripohimit
modal-mfa-protected-subtitle = Ndihmoni të sigurohemi se jeni ju që po ndryshoni hollësi të llogarisë tuaj
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Jepni brenda { $expirationTime } minute kodin që u dërgua te <email>{ $email }</email>.
       *[other] Jepni brenda { $expirationTime } minutash kodin që u dërgua te <email>{ $email }</email>
    }
modal-mfa-protected-input-label = Jepni kodin 6-shifror
modal-mfa-protected-cancel-button = Anuloje
modal-mfa-protected-confirm-button = Ripohojeni
modal-mfa-protected-code-expired = Skadoi kodi?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Dërgo me email kod të ri.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Sahati i pajisjes tuaj është gabim. Saktësoni datën dhe kohën e pajisjes tuaj, mandej riprovoni.

## Modal Verify Session

mvs-verify-your-email-2 = Ripohoni email-in tuaj
mvs-enter-verification-code-2 = Jepni kodin tuaj të ripohimit
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Ju lutemi, jepni brenda 5 minutash kodin e ripohimit që u dërgua te <email>{ $email }</email>.
msv-cancel-button = Anuloje
msv-submit-button-2 = Ripohojeni

## Settings Nav

nav-settings = Rregullime
nav-profile = Profil
nav-security = Siguri
nav-connected-services = Shërbime të Lidhura
nav-data-collection = Grumbullim dhe Përdorim të Dhënash
nav-paid-subs = Pajtime Me Pagesë
nav-email-prefs = Parapëlqime Email-i

## Page2faChange

page-2fa-change-title = Ndryshoni mirëfilltësim dyhapësh
page-2fa-change-success = Mirëfilltësimi dyhapësh u përditësua
page-2fa-change-success-additional-message = Që të mbroni krejt pajisjet tuaja të lidhura, duhet të bëni daljen nga llogaria kudo ku e keni në përdorim atë dhe mandej të ribëni hyrjen duke përdorur mirëfilltësimin tuaj të ri dyhapësh.
page-2fa-change-totpinfo-error = Pati një gabim me zëvendësimin e aplikacionit tuaj të mirëfilltësimeve dyhapësh. Riprovoni më vonë.
page-2fa-change-qr-instruction = <strong>Hapi 1:</strong> Skanojeni këtë kod QR duke përdor çfarëdo aplikacioni mirëfilltësimesh, bie fjala, Duo, ose Google Authenticator. Kjo krijon një lidhje të re, çfarëdo lidhjesh të dikurshme s’do të funksionojnë më.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Kode mirëfilltësimi kopjeruajtjeje
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Pati një problem me zëvendësimin e kodeve tuaj të mirëfilltësimit kopjeruajtje.
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Pati një problem me krijimin e kodeve tuaj të mirëfilltësimit të kopjeruajtjes.
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = U përditësuan kode mirëfilltësimi kopjeruajtjeje
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = U krijuan kode mirëfilltësimi kopjeruajtjeje
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Mbajini në një vend që s’e harroni. Kodet tuaj të vjetër do të zëvendësohen pasi të përfundoni hapin vijues.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Ripohoni se i ruajtët kodet tuaj, duke dhënë një të tillë. Kodet tuaj të vjetër të mirëfilltësimit do të çaktivizohen, sapo të jetë plotësuar ky hap.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Kod mirëfilltësimi kopjeruajtje i pasaktë

## Page2faSetup

page-2fa-setup-title = Mirëfilltësim dyhapësh
page-2fa-setup-totpinfo-error = Pati një gabim me ujdisjen e mirëfilltësimeve dyhapësh. Riprovoni më vonë.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Ai kod s’është i saktë. Riprovoi.
page-2fa-setup-success = Mirëfilltësimi dyhapësh u aktivizua
page-2fa-setup-success-additional-message = Që të mbroni krejt pajisjet tuaja të lidhura, duhet të bëni daljen nga llogaria kudo ku e keni në përdorim atë dhe mandej të ribëni hyrjen duke përdorur mirëfilltësimin dyhapësh.

## Avatar change page

avatar-page-title =
    .title = Foto Profili
avatar-page-add-photo = Shtoni Foto
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Bëni Foto
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Hiqe Foton
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Ribëni Foto
avatar-page-cancel-button = Anuloje
avatar-page-save-button = Ruaje
avatar-page-saving-button = Po ruhet…
avatar-page-zoom-out-button =
    .title = Zvogëlojeni
avatar-page-zoom-in-button =
    .title = Zmadhojeni
avatar-page-rotate-button =
    .title = Rrotulloje
avatar-page-camera-error = Nuk u gatit dot kamera
avatar-page-new-avatar =
    .alt = foto e re profili
avatar-page-file-upload-error-3 = Pati një problem gjatë ngarkimit të fotos tuaj të profilit.
avatar-page-delete-error-3 = Pati një problem gjatë fshirjes së fotos tuaj të profilit
avatar-page-image-too-large-error-2 = Madhësi e kartelës së figurës është shumë e madhe për ngarkim

## Password change page

pw-change-header =
    .title = Ndryshoni Fjalëkalimin
pw-8-chars = Të paktën 8 shenja
pw-not-email = Jo adresën tuaj email
pw-change-must-match = Fjalëkalimi i ri përputhet me të ripohuarin
pw-commonly-used = Jo në fjalëkalim të përdorur rëndom
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Jini të parrezik — mos ripërdorni fjalëkalime. Shihni më tepër ndihmëza se si të  <linkExternal>krijohen fjalëkalime të fuqishëm</linkExternal>.
pw-change-cancel-button = Anuloje
pw-change-save-button = Ruaje
pw-change-forgot-password-link = Harruat  fjalëkalimin?
pw-change-current-password =
    .label = Jepni fjalëkalimin e tanishëm
pw-change-new-password =
    .label = Jepni fjalëkalimin e ri
pw-change-confirm-password =
    .label = Ripohoni fjalëkalimin e ri
pw-change-success-alert-2 = Fjalëkalimi u përditësua

## Password create page

pw-create-header =
    .title = Krijoni fjalëkalim
pw-create-success-alert-2 = Fjalëkalimi u caktua
pw-create-error-2 = Na ndjeni, pati një problem me ujdisjen e fjalëkalimit tuaj

## Delete account page

delete-account-header =
    .title = Fshijeni Llogarinë
delete-account-step-1-2 = Hapi 1 nga 2
delete-account-step-2-2 = Hapi 2 nga 2
delete-account-confirm-title-4 = Munde të keni lidhur { -product-mozilla-account } tuaj me një ose më tepër produkte ose shërbime vijues { -brand-mozilla } që ju mbajnë në internet të parrezik dhe prodhimtar në internet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Po njëkohësohen të dhëna { -brand-firefox }
delete-account-product-firefox-addons = Shtesa { -brand-firefox }
delete-account-acknowledge = Ju lutemi, dijeni që duke fshirë llogarinë tuaj:
delete-account-chk-box-1-v4 =
    .label = Do të anulohet çfarëdo pajtimi me pagesë që keni
delete-account-chk-box-2 =
    .label = Mund të humbni të dhëna dhe veçori të ruajtura brenda produktesh { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Riaktivizimi me këtë email mund të mos rikthejë të dhënat tuaja të ruajtura
delete-account-chk-box-4 =
    .label = Çfarëdo zgjerimi dhe teme që keni botuar te addons.mozilla.org do të fshihet
delete-account-continue-button = Vazhdo
delete-account-delete-button-passwordless = Fshije llogarinë
delete-account-password-input =
    .label = Jepni fjalëkalimin
delete-account-cancel-button = Anuloje
delete-account-delete-button-2 = Fshije

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Fshi të dhëna të njëkohësuara
delete-sync-data-back-button-title = Mbrapsht te rregullimet

## Display name page

display-name-page-title =
    .title = Emër në ekran
display-name-input =
    .label = Jepni emër për në ekran
submit-display-name = Ruaje
cancel-display-name = Anuloje
display-name-update-error-2 = Pati një problem me përditësimin e emrit tuaj në ekran
display-name-success-alert-2 = Emri për në ekran u përditësua

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Po krijohet kyçkalim…
page-passkey-add-cancel = Anuloje

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Kyçkalimi u krijua
page-passkey-add-error-system-v3 = Ujdisja e kyçkalimit s’u plotësua dot. Riprovoni më vonë.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Veprimtari Llogarie Së Fundi
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Shfaq më tepër
recent-activity-account-create-v2 = Llogaria u krijua
recent-activity-account-disable-v2 = Llogaria u çaktivizua
recent-activity-account-enable-v2 = Llogaria u aktivizua
recent-activity-account-login-v2 = U fillua hyrje në llogari
recent-activity-account-reset-v2 = U fillua ricaktim fjalëkalimi
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = U spastruan email-e të kthyer mbrapsht
recent-activity-account-login-failure = Dështoi përpjekje për hyrje në llogari
recent-activity-account-two-factor-added = Mirëfilltësimi dyhapësh u aktivizua
recent-activity-account-two-factor-requested = U kërkua mirëfilltësim dyhapësh
recent-activity-account-two-factor-failure = Mirëfilltësimi dyhapësh dështoi
recent-activity-account-two-factor-success = Mirëfilltësimi dyhapësh qe i suksesshëm
recent-activity-account-two-factor-removed = Mirëfilltësimi dyhapësh u hoq
recent-activity-account-password-reset-requested = Ricaktim fjalëkalimi kërkuar nga llogaria
recent-activity-account-password-reset-success = Ricaktim fjalëkalimi llogarie i suksesshëm
recent-activity-account-recovery-key-added = U aktivizua kyç rimarrjeje llogarie
recent-activity-account-recovery-key-verification-failure = Verifikimi i kyçit të rimarrjes së llogarisë dështoi
recent-activity-account-recovery-key-verification-success = Verifikim i suksesshëm i kyçit të rimarrjes së llogarisë
recent-activity-account-recovery-key-removed = Kyçi i rimarrjes së llogarisë u hoq
recent-activity-account-password-added = U shtua fjalëkalim i ri
recent-activity-account-password-changed = Fjalëkalimi u ndryshua
recent-activity-account-secondary-email-added = U shtua adresë email dytësore
recent-activity-account-secondary-email-removed = U hoq adresë email dytësore
recent-activity-account-emails-swapped = Ndërruan vendet email-i parësor me atë dytësor
recent-activity-session-destroy = U dol nga sesion
recent-activity-account-recovery-phone-send-code = U dërgua kod telefoni rimarrjeje
recent-activity-account-recovery-phone-setup-complete = U plotësua ujdisje telefoni rimarrje
recent-activity-account-recovery-phone-signin-complete = U plotësua hyrje me telefon rimarrjeje
recent-activity-account-recovery-phone-signin-failed = Dështoi hyrje me telefon rimarrjeje
recent-activity-account-recovery-phone-removed = U hoq telefon rimarrjeje
recent-activity-account-recovery-codes-replaced = U zëvendësua telefon rimarrjeje
recent-activity-account-recovery-codes-created = U krijuan kode rimarrjeje
recent-activity-account-recovery-codes-signin-complete = U plotësua hyrje me kode rimarrjeje
recent-activity-password-reset-otp-sent = Kodi i ripohimit për ricaktim fjalëkalimi u dërgua
recent-activity-password-reset-otp-verified = Kodi i ripohimit për ricaktim fjalëkalimi u verifikua
recent-activity-must-reset-password = Ricaktim i domosdoshëm fjalëkalimi
recent-activity-account-two-factor-replace-success = U zëvendësua mirëfilltësimi dyhapësh
recent-activity-account-two-factor-replace-failure = Zëvendësimi i mirëfilltësimit dyhapësh dështoi
recent-activity-account-passkey-registration-success = U shtua kyçkalim
recent-activity-account-passkey-registration-failure = Regjistrimi i kyçkalimit dështoi
recent-activity-account-passkey-removed = Kyçkalimi u hoq
recent-activity-account-passkey-authentication-success = Hyrja me kyçkalim u plotësua
recent-activity-account-passkey-authentication-failure = Hyrja me kyçkalim dështoi
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Tjetër veprimtari në llogari

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kyç Rimarrjeje Llogarie
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Mbrapsht te rregullimet

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Hiq numër telefoni rimarrjesh
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Kjo do të heqë <strong>{ $formattedFullPhoneNumber }</strong> si telefonin tuaj të rimarrjes.
settings-recovery-phone-remove-recommend = Rekomandojmë ta mbani këtë metodë, ngaqë është më e lehtë se sa ruajtja e kodeve të mirëfilltësimit të kopjeruajtjeve.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Nëse e fshini, sigurohuni se keni ende kodet tuaj të ruajtur të mirëfilltësimit të kopjeruajtjeve. <linkExternal>Krahasoni metoda rimarrjeje</linkExternal>
settings-recovery-phone-remove-button = Hiq numër telefoni
settings-recovery-phone-remove-cancel = Anuloje
settings-recovery-phone-remove-success = U hoq telefon rimarrjeje

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Shtoni telefon rimarrjeje
page-change-recovery-phone = Ndryshoni telefon rimarrjeje
page-setup-recovery-phone-back-button-title = Mbrapsht te rregullimet
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Ndryshoni numër telefoni

## Add secondary email page

add-secondary-email-step-1 = Hapi 1 nga 2
add-secondary-email-error-2 = Pati një problem me krijimin e këtij email-i
add-secondary-email-page-title =
    .title = Email dytësor
add-secondary-email-enter-address =
    .label = Jepni adresë email
add-secondary-email-cancel-button = Anuloje
add-secondary-email-save-button = Ruaje
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Maskat email s’mund të përdoren si një email dytësor

## Verify secondary email page

add-secondary-email-step-2 = Hapi 2 nga 2
verify-secondary-email-page-title =
    .title = Email dytësor
verify-secondary-email-verification-code-2 =
    .label = Jepni kodin tuaj të ripohimit
verify-secondary-email-cancel-button = Anuloje
verify-secondary-email-verify-button-2 = Ripohojeni
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Ju lutemi, jepni brenda 5 minutash kodin e ripohimit që u dërgua te <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } u shtua me sukses
verify-secondary-email-resend-code-button = Ridërgoni kod ripohimi

##

# Link to delete account on main Settings page
delete-account-link = Fshijeni Llogarinë
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = U hy me sukses. { -product-mozilla-account } dhe të dhënat tuaja do të mbesin aktive.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Gjeni se ku është ekspozuar informacion i juaji privat dhe rifitoni kontrollin
# Links out to the Monitor site
product-promo-monitor-cta = Përfitoni kontroll falas
# Links out to the VPN site
product-promo-vpn-cta = Merrni { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Foto
profile-display-name =
    .header = Emër në ekran
profile-primary-email =
    .header = Email parësor

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Hapi { $currentStep } nga { $numberOfSteps }.

## Security section of Setting

security-heading = Siguri
security-password =
    .header = Fjalëkalim
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Krijuar më { $date }
security-not-set = I paujdisur
security-action-create = Krijoje
security-set-password = Caktoni një fjalëkalim për të njëkohësuar dhe përdorur disa veçori sigurie llogarie.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Shihni veprimtari së fundi në llogari
signout-sync-header = Sesion i Skaduar
signout-sync-session-expired = Na ndjeni, diç shkoi ters. Ju lutemi, dilni nga llogaria e shfletuesit që nga menuja e tij dhe riprovoni.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sesioni skadoi

## SubRow component

tfa-row-backup-codes-title = Kode mirëfilltësimi kopjeruajtjeje
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = S’ka më kode
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Edhe { $numCodesAvailable } kod
       *[other] Edhe { $numCodesAvailable } kode
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Krijoni kode të rinj
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Shtoje
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Kjo është metoda më e parrezik për rimarrje, nëse s’mundeni të përdorni pajisjen tuaj celulare, apo aplikacionin e mirëfilltësimeve.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefon rimarrjeje
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = S’u shtua numër telefoni
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Ndryshoje
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Shtoje
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Hiqe
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Hiq telefon rimarrjeje
tfa-row-backup-phone-delete-restriction-v2 = Nëse doni të hiqni telefonin tuaj të rikthimit, shtoni kode mirëfilltësimi kopjeruajtjesh, apo të çaktivizoni, së pari, mirëfilltësimin me dy hapa, që të shmangni lënien jashtë llogarie.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Kjo është metoda më e kollajtë për rimarrje, nëse s’mundeni të përdorni aplikacionin e mirëfilltësimeve.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Mësoni rreth rrezikut të ndërrimit të SIM-eve
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Krijuar më: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Përdorur së fundi më: { $lastUsedDate }
passkey-sub-row-delete-title = Fshije kyçkalimin
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Fshije { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Hiqe
passkey-delete-modal-heading = Të fshihet kyçkalimi juaj?
passkey-delete-modal-cancel-button = Anuloje
passkey-delete-modal-confirm-button = Fshije kyçkalimin
passkey-delete-success = Kyçkalimi u fshi
passkey-delete-error = Pati një problem gjatë fshirjes së kyçkalimit tuaj. Riprovoni pas pak minutash.
passkey-sub-row-rename-title = Riemërtojeni kyçkalimin
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Riemërtojeni { $nickname }
passkey-rename-modal-heading = Riemërtojeni kyçkalimin
passkey-rename-modal-description = Jepni një emër të ri për këtë kyçkalim.
passkey-rename-input-label = Emër kyçkalimi
passkey-rename-save-button = Ruaje
passkey-rename-cancel-button = Anuloje
passkey-rename-error-empty = Jepni një emër për këtë kyçkalim
passkey-rename-error-too-long = Emri duhet të përmbajë më pak se 256 shenja.
passkey-rename-error-invalid = Lejohen vetëm shkronja, numra, shenja pikësimi dhe simbole.
passkey-rename-error-duplicate = Ka tashmë një kyçkalim me këtë emër
passkey-rename-success = Kyçkalimi u riemërtua

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Çaktivizojeni
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Aktivizojeni
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Po parashtrohet…
switch-is-on = on
switch-is-off = off

## Sub-section row Defaults

row-defaults-action-add = Shtoje
row-defaults-action-change = Ndryshoje
row-defaults-action-disable = Çaktivizoje
row-defaults-status = Asnjë

## UnitRowPasskey

passkey-row-header = Kyçkalime
passkey-row-enabled = E aktivizuar
passkey-row-not-set = S’është caktuar
passkey-row-action-create = Krijoje
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Krijoje kyçkalimin
passkey-row-description = Bëjeni më të lehtë hyrjen dhe më të siguruar, duke përdorur telefonin tuaj, ose tjetër pajisje të mbuluar, për të hyrë në llogarinë tuaj.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Mësoni më tepër

## Account recovery key sub-section on main Settings page

rk-header-1 = Kyç rimarrjeje llogarie
rk-enabled = E aktivizuar
rk-not-set = S’është caktuar
rk-action-create = Krijoje
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Ndryshoje
rk-action-remove = Hiqe
rk-key-removed-2 = Kyçi i rimarrjes së llogarisë u hoq
rk-cannot-remove-key = Kyçi juaj i rimarrjes së llogarisë s’u hoq dot.
rk-refresh-key-1 = Rifreskoni kyç rimarrjeje llogarie
rk-content-explain = Riktheni të dhënat tuaja, kur harroni fjalëkalimin tuaj.
rk-cannot-verify-session-4 = Na ndjeni, pati një problem në ripohimin e sesionit tuaj
rk-remove-modal-heading-1 = Të hiqet kyç rimarrjeje llogarie?
rk-remove-modal-content-1 =
    Për rastet kur ricaktoni fjalëkalimin tuaj, s’do të jeni
    në gjendje të përdorni kyçin tuaj të rimarrjeve të llogarisë për të hyrë në të dhënat tuaja. Këtë veprim s’mund ta zhbëni.
rk-remove-error-2 = Kyçi juaj i rimarrjes së llogarisë s’u hoq dot
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Fshini kyç rimarrjeje llogarie

## Secondary email sub-section on main Settings page

se-heading = Email dytësor
    .header = Email Dytësor
se-cannot-refresh-email = Na ndjeni, pati një problem në rifreskimin e këtij email-i
se-cannot-resend-code-3 = Na ndjeni, pati një problem me ridërgimin e kodit të ripohimit.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } është tani e tutje email-i juaj parësor
se-set-primary-error-2 = Na ndjeni, pati një problem në ndryshimin e email-it tuaj parësor
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } u fshi me sukses
se-delete-email-error-2 = Na ndjeni, pati një problem në fshirjen e këtij email-i
se-verify-session-3 = Që të kryhet ky veprim, do t’ju duhet të ripohoni sesionin tuaj të tanishëm
se-verify-session-error-3 = Na ndjeni, pati një problem në ripohimin e sesionit tuaj
# Button to remove the secondary email
se-remove-email =
    .title = Hiqe email-in
# Button to refresh secondary email status
se-refresh-email =
    .title = Rifreskoni email-in
se-unverified-2 = i paripohuar
# Badge shown next to a secondary email that is not confirmed yet
se-unverified-3 = I paripohuar
se-resend-code-2 =
    Lypset ripohim. <button>Ridërgo kod ripohimi</button>,
    nëse s’gjendet te Të marrët, ose te dosja juaj e të padëshiruarve.
# Button to make secondary email the primary
se-make-primary = Kaloje si parësor
se-default-content = Hyni në llogarinë tuaj, nëse s’përdorni dot email-n tuaj parësor.
se-content-note-1 =
    Shënim: një email dytësor s’do t’ju rikthejë të dhënat tuaja — për
    këtë punë do t’ju duhet një <a>kyç rimarrjeje llogarie</a>.
# Default value for the secondary email
se-secondary-email-none = Asnjë

## Two Step Auth sub-section on Settings main page

tfa-row-header = Mirëfilltësim dyhapësh
tfa-row-enabled = I aktivizuar
tfa-row-disabled-status = E çaktivizuar
tfa-row-action-add = Shtoje
tfa-row-action-disable = Çaktivizoje
tfa-row-action-change = Ndryshoje
tfa-row-button-refresh =
    .title = Rifreskoni mirëfilltësim dyhapësh
tfa-row-cannot-refresh =
    Na ndjeni, pati një problem në rifreskimin e
    mirëfilltësimit dyfaktorësh.
tfa-row-enabled-description = Llogaria juaj mbrohet me mirëfilltësim dyfaktorësh. Do t’ju duhet të jepni një kodkalim një here, prej aplikacionit tuaj të mirëfilltësimeeve, kur bëni hyrjen në { -product-mozilla-account } tuaj.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Si e mbron kjo llogarinë tuaj
tfa-row-disabled-description-v2 = Ndihmoni të sigurohet llogaria juaj, duke përdorur një aplikacion mirëfilltësimesh nga palë e tretë, si një hap të dytë gjatë bërjes së hyrjes.
tfa-row-cannot-verify-session-4 = Na ndjeni, pati një problem në ripohimin e sesionit tuaj
tfa-row-disable-modal-heading = Të çktivizoni mirëfilltësim dyhapësh?
tfa-row-disable-modal-confirm = Çaktivizoje
tfa-row-disable-modal-explain-1 =
    S’do të jeni në gjendje ta zhbëni këtë veprim. Keni
    edhe mundësinë e <linkExternal>zëvendësimit të kodeve tuaj të mirëfilltësimit kopjeruajtje</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Mirëfilltësimi dyhapësh u çaktivizua
tfa-row-cannot-disable-2 = Mirëfilltësimi dyhapësh s’u çaktivizua dot
tfa-row-verify-session-info = Që të ujdiset mirëfilltësim dyhapësh, duhet të ripohoni sesionin tuaj të tanishëm

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Duke vazhduar, pajtoheni me sa vijon:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Kushte Shërbimi</termsLink> dhe <privacyLink>Shënim Mbi Privatësinë</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Kushte Shërbimi</mozillaAccountsTos> dhe <mozillaAccountsPrivacy>Shënim mbi Privatësinë</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Duke vazhduar, pajtoheni me <mozillaAccountsTos>Kushte Shërbimi</mozillaAccountsTos> dhe <mozillaAccountsPrivacy>Shënim Privatësie</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Ose
continue-with-google-button = Vazhdo me { -brand-google }
continue-with-apple-button = Vazhdo me { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Llogari e panjohur
auth-error-103 = Fjalëkalim i pasaktë
auth-error-105-2 = Kod i pavlefshëm ripohimi
auth-error-110 = Token i pavlefshëm
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = E provuat shumë herë. Ju lutemi, riprovoni më vonë.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = E provuat shumë herë. Ju lutemi, riprovoni pas { $retryAfter }
auth-error-125 = Kërkesa u bllokua për arsye sigurie
auth-error-129-2 = Dhatë një numër të pavlefshëm telefoni. Ju lutemi, kontrollojeni dhe riprovoni.
auth-error-138-2 = Sesion i paripohuar
auth-error-139 = Email-i dytësor duhet të jetë i ndryshëm nga llogaria juaj email
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Ky email është rezervuar nga një llogari tjetër. Provoni më vonë, ose përdorni një tjetër adresë email.
auth-error-155 = S’u gjet token TOTP
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = S’u gjet kod mirëfilltësimi kopjeruajtjeje
auth-error-159 = Kyç rimarrjeje llogarie i pavlefshëm
auth-error-183-2 = Kod ripohim i pavlefshëm ose i skaduar
auth-error-202 = Veçori e paaktivizuar
auth-error-203 = Sistemi s’është në punë, riprovoni së shpejti
auth-error-206 = S’mund të krijohet fjalëkalim, fjalëkalim tashmë i krijuar
auth-error-214 = Numri i telefonit për rikthim ekziston tashmë
auth-error-215 = Numri i telefonit për rikthim s’ekziston
auth-error-216 = U mbërrit në kufi mesazhi tekst
auth-error-218 = S’arrihet të hiqet telefon rikthimi, mungojnë kode kopjeruajtje mirëfilltësimi
auth-error-219 = Ky numër telefoni është regjistruar me shumë llogari. Ju lutemi, provoni një numër tjetër.
auth-error-224 = S’u gjet kyçkalim
auth-error-225 = Kyçkalim tashmë i regjistruar
auth-error-227 = Mirëfilltësimi me kyçkalim dështoi
auth-error-228 = Regjistrimi i kyçkalimit dështoi
auth-error-240 = Kjo llogari është çaktivizuar
auth-error-999 = Gabim i papritur
auth-error-1001 = Përpjekja për hyrje u anulua
auth-error-1002 = Sesioni skadoi. Që të vazhdohet, bëni hyrjen.
auth-error-1003 = Depozitimi vendor, ose cookie-t ende janë të çaktivizuara
auth-error-1008 = Fjalëkalimi juaj i ri duhet të jetë i ndryshëm
auth-error-1010 = Lyp fjalëkalim të vlefshëm
auth-error-1011 = Lypset email i vlefshëm
auth-error-1018 = Email-i juaj i ripohimit sapo u kthye mbrapsht. E shkruat keq email-in?
auth-error-1020 = Email i shkruar gabim? firefox.com s’është shërbim email i vlefshëm
auth-error-1031 = Duhet të jepni moshën tuaj që të regjistroheni
auth-error-1032 = Që të regjistroheni, duhet të jepni një moshë të vlefshme
auth-error-1054 = Kod i pavlefshëm mirëfilltësimi dyhapësh
auth-error-1056 = Kod i pavlefshëm mirëfilltësimi kopjeruajtjeje
auth-error-1062 = Ridrejtim i pavlefshëm
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Email i shkruar gabim? { $domain } s’është shërbim email i vlefshëm
auth-error-1066 = Maskat email s’mund të përdoren për të krijuar një llogari.
auth-error-1067 = Email i shkruar gabim?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Numër që përfundon me { $lastFourPhoneNumber }
oauth-error-1000 = Diç shkoi ters. Ju lutemi, mbylleni këtë skedë dhe riprovoni.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# Shown as a warning when the user cancels passkey setup, from the page or the browser prompt.
passkey-registration-canceled-v3 = Ujdisja e kyçkalimit u anulua. Riprovoni.
# Shown as a warning when the browser prompt was dismissed, verification failed, or no authenticator was available.
# Also shown as an error when the authenticator stopped responding partway through setup.
passkey-registration-error-try-again = Ujdisja e kyçkalimit s’u plotësua dot. Riprovoni.
# Shown as a warning when the account already has passkeys and the browser prompt fails. Some browsers
# report a duplicate passkey and a cancelled prompt the same way, so either may be the cause.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-not-allowed-existing-v2 = Ujdisja e kyçkalimit s’u plotësua dot. Ky kyçkalim mund të jetë regjistruar tashmë.
# Shown as a warning when the browser prompt was left open until it expired.
passkey-registration-error-timeout-v2 = Ujdisjes së kyçkalimit i mbaroi koha, Riprovoni.
# Shown before setup starts, when the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-registration-error-not-supported-v3 = Shfletuesi, ose pajisja juaj mund të mos mbulojnë kyçkalime.
# Link label appended after passkey-registration-error-not-supported-v3, opens a SUMO support article.
passkey-registration-error-not-supported-link = Mësoni më tepër
# Link label appended after a passkey setup error message, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Mësoni më tepër
# Shown when this device already holds a passkey for this account.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-invalid-state-v2 = Ujdisja e kyçkalimit s’u plotësua dot. Ky kyçkalim është i regjistruar tashmë.
# Shown when the chosen authenticator (for example, a security key or password manager) can’t meet the passkey requirements.
# "Authenticator" means whatever stores the passkey (a device, security key, or password manager),
# not an authenticator app that generates two-step authentication codes.
passkey-registration-error-constraint-v2 = Ujdisja e kyçkalimit s’u plotësua dot. Riprovoni me një tjetër metodë mirëfilltësimesh.
# Heading of the banner shown when passkey sign-in fails or is cancelled.
passkey-authentication-trouble-heading = S’u bë dot hyrje me një kyçkalim
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Riprovoni, ose përdorni një tjetër mundësi hyrjesh.
# Label for the support link in passkey sign-in warning and error messages; opens a SUMO article
# about using passkeys.
passkey-authentication-trouble-link = Si të përdoren kyçkalimet
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Hyrjes me kyçkalim i mbaroi koha. Riprovoni.
# Shown when the user tries to sign in with a passkey and the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-authentication-error-not-supported-v3 = Shfletuesi, ose pajisja juaj mund të mos mbulojnë kyçkalime.
# Shown when the passkey the user picked no longer exists on their account
# (for example, they deleted it in account settings but it is still on their device).
# "method" means another sign-in option on the page, such as a password.
passkey-authentication-error-not-found-v2 = Kyçkalim jo i njohur. Provoni të hyni me një tjetër metodë.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Jeni futur në { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Email-i u ripohua
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Hyrje e ripohuar
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Hyni te ky { -brand-firefox } që të plotësohet rregullimi
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Hyni
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Tjetër shtim pajisjesh? Që të plotësohet rregullimi, hyni te { -brand-firefox }-i që nga një pajisje tjetër
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Hyni te { -brand-firefox }-i në një pajisje tjetër që të plotësohet rregullimi
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Doni të merrni skedat, faqerojtësit dhe fjalëkalimet tuaja në pajisje tjetër?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Lidhni pajisje tjetër
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Jo tani
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Hyni te { -brand-firefox }-i për Android që të plotësohet rregullimi
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Hyni te { -brand-firefox }-i për iOS që të plotësohet rregullimi
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Lidhni pajisje tjetër

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Depozitimi vendor dhe cookie-t janë të domosdoshme
cookies-disabled-enable-prompt-2 = Ju lutemi, që të përdorni { -product-mozilla-account } tuajën, aktivizoni te shfletuesi juaj cookie-t dhe depozitimin vendor. Kjo do të bëjë të mundur funksione të tillë si mbajtja mend e përdoruesit mes dy sesionesh.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Riprovoni
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Mësoni më tepër

## Index / home page

index-header = Jepni email-in tuaj
index-sync-header = Vazhdoni te { -product-mozilla-account } juaj
index-sync-subheader = Njëkohësoni fjalëkalimet, skedat dhe faqerojtësit tuaj, kudo që përdorni { -brand-firefox }-in.
index-relay-header = Krijoni një maskë email-i
index-relay-subheader = Ju lutemi, jepni adresën email ku do të doni të përcillen email-et prej email-it tuaj të maskuar.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Vazhdoni te { $serviceName }
index-subheader-default = Vazhdoni te rregullime llogarie
index-cta = Regjistrohuni, ose bëni hyrjen
index-account-info = Një { -product-mozilla-account } shkyç gjithashtu përdorim të më tepër produktesh nga { -brand-mozilla } që mbrojnë privatësinë.
index-email-input =
    .label = Jepni email-in tuaj
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Llogaria u fshi me sukses
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Email-i juaj i ripohimit sapo u kthye mbrapsht. E shkruat keq email-in?

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Hëm! S’e krijuam dot kodin tuaj të rimarrjes së llogarisë. Ju lutemi, riprovoni më vonë.
inline-recovery-key-setup-recovery-created = U krijua kyç rimarrjeje llogarie
inline-recovery-key-setup-download-header = Siguroni llogarinë tuaj
inline-recovery-key-setup-download-subheader = Shkarkojeni dhe depozitojeni që tani
inline-recovery-key-setup-download-info = Ruajeni këtë kyç diku ku e mbani mend — s’do të jini në gjendje të ktheheni te kjo faqe më vonë.
inline-recovery-key-setup-hint-header = Rekomandim sigurie

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Anuloje ujdisjen
inline-totp-setup-continue-button = Vazhdo
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Shtoni te llogaria juaj një shtresë sigurie duke kërkuar kode sigurie prej një nga <authenticationAppsLink>këto aplikacione mirëfilltësimi</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = <span>Që të vazhdoni te rregullimet e llogarisë</span>, aktivizoni mirëfilltësim dyfaktorësh
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = <span>Që të vazhdohet te { $serviceName }</span>, aktivizoni mirëfilltësim dyfaktorësh
inline-totp-setup-ready-button = Gati
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = <span>Që të vazhdohet te { $serviceName }</span>, skanoni kod mirëfilltësimi
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = <span>Që të vazhdohet te { $serviceName }</span>, jepeni kodin dorazi
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = <span>Që të vazhdoni te rregullimet e llogarisë</span>, skanoni kod mirëfilltësimi
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = <span>Që të vazhdoni te rregullimet e llogarisë</span>, jepeni kodin dorazi
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Jepeni këtë kyç të fshehtë te aplikacioni juaj i mirëfilltësimeve. <toggleToQRButton>Të skanohet kodi QR, në vend të kësaj?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Skanojeni kodin QR te aplikacioni juaj i mirëfilltësimeve dhe jepeni mandej kodin tuaj të mirëfilltësimi që tregohet. <toggleToManualModeButton>Nuk skanoni dot kod?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Pasi të jetë plotësuar, do të fillohet të prodhohen kode mirëfilltësimi për t’i dhënë ju.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Kod mirëfilltësimi
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Lypset kod mirëfilltësimi
tfa-qr-code-alt = Përdoreni kodin { $code } që të rregulloni mirëfilltësim dyhapësh te aplikacione që e mbulojnë.
inline-totp-setup-page-title = Mirëfilltësim dyhapësh

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Mos sapo hytë në { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Po, miratoje pajisjen
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Nëse s’qetë ju, <a>ndryshoni fjalëkalimin tuaj</a>

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Pajisja u lidh
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Tani po njëkohësoni me: { $deviceFamily } në { $deviceOS }
pair-auth-complete-sync-benefits-text = Tani mund të përdorni skedat tuaja të hapura, fjalëkalime dhe faqerojtës në krejt pajisjet tuaja.
pair-auth-complete-see-tabs-button = Shihni skeda prej pajisjesh të njëkohësuara
pair-auth-complete-manage-devices-link = Administroni pajisje

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = <span>Që të vazhdoni te rregullimet e llogarisë</span>, jepni kod mirëfilltësimi
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = <span>Që të vazhdohet te { $serviceName }</span>, jepni kod mirëfilltësimi
auth-totp-instruction = Hapni aplikacionin tuaj të mirëfilltësimeve dhe jepni kodin e mirëfilltësimit që ofron.
auth-totp-input-label = Jepni kodin 6-shifror
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Ripohojeni
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Lypset kod mirëfilltësimi

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Miratim i domosdoshëm tani <span>që nga pajisja juaj tjetër</span>

## Pair index page

pair-sync-header = Njëkohësoni { -brand-firefox }-in te telefoni ose tableti juaj
pair-already-have-firefox-paragraph = Keni tashmë { -brand-firefox } te telefoni ose tableti juaj?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Njëkohësoni pajisjen tuaj
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Ose shkarkoni
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Skanojeni që të shkarkohet { -brand-firefox } për celular, ose dërgojini vetes një <linkExternal>lidhje shkarkimi</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Jo tani
pair-take-your-data-message = Merrni skedat, faqerojtësit dhe fjalëkalimet me vete, kudo që përdorni { -brand-firefox }-in.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Fillojani
# This is the aria label on the QR code image
pair-qr-code-aria-label = Kod QR

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Pajisja u lidh
pair-success-message-2 = Çiftimi qe i suksesshëm.

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Ripohoni çiftim <span>për { $email }</span>
pair-supp-allow-confirm-button = Ripohoni çiftim
pair-supp-allow-cancel-link = Anuloje

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Miratim i domosdoshëm tani <span>që nga pajisja juaj tjetër</span>

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Çiftoji duke përdorur një aplikacion
pair-unsupported-message = Përdorët kamerën e sistemit? Duhet të bëni çiftim që nga brenda aplikacionit { -brand-firefox }.
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Diç shkoi ters

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Anuloje

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Hëpërhë anashkaloje

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Riprovoni

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Anuloje

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

permissions-label-email = Adresë email
permissions-label-display-name = Emër në ekran
permissions-label-avatar = Foto llogarie
permissions-continue-button = Vazhdo
permissions-cancel-button = Anuloje

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } u ripohua
service-welcome-signin-success-banner = U hy me sukses!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Më pas: Hapni VPN-në
service-welcome-vpn-description = Edhe një hap për të përforcuar privatësinë e shfletuesit tuaj. Kaloni te paneli i hapur dhe aktivizojeni.

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Që të bëhet njëkohësim, krijoni fjalëkalim
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Kjo fshehtëzon të dhënat tuaja. Lypset të jetë i ndryshëm nga fjalëkalimi juaj për llogarinë në { -brand-google }, ose { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Ky fjalëkalim fshehtëzon të dhënat tuaja të njëkohësuara dhe i mban të siguruara.

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Ju lutemi, pritni, po ridrejtoheni te aplikacioni i autorizuar.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Jepni kyçin tuaj të rimarrjes së llogarisë
account-recovery-confirm-key-instruction = Ky kyç rikthen të dhënat tuaja të fshehtëzuara të shfletimit, bie fjala, fjalëkalime dhe faqerojtës, që nga shërbyes { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Jepni kyçin tuaj prej 32 shenjash të rikthimit të llogarisë
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Ndihmëza për depozitën tuaj është:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Vazhdo
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = S’gjeni dot kyçin tuaj të rimarrjes së llogarisë?

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Krijoni fjalëkalim të ri
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Fjalëkalimi u caktua
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Na ndjeni, pati një problem me ujdisjen e fjalëkalimit tuaj
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Përdorni kyç rimarrjeje llogarie
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Fjalëkalimi juaj u ricaktua.
reset-password-complete-banner-message = Mos harroni të prodhoni një kyç të ri rimarrjeje llogarie që nga rregullimet e { -product-mozilla-account } tuaja, për të penguar probleme të ardhshme hyrjeje.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.
confirm-backup-code-reset-password-input-label = Jepni kodin me 10 shenja
confirm-backup-code-reset-password-confirm-button = Ripohojeni
confirm-backup-code-reset-password-subheader = Jepni kod mirëfilltësimi kopjeruajtjeje
confirm-backup-code-reset-password-instruction = Jepni një nga kodet për përdorim vetëm një herë që ruajtët kur ujdisët mirëfilltësimin dyhapësh.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Jeni kyçur jashtë?

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Shihni email-in tuaj
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Dërguam një kod ripohimi te <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Jepeni kodin me 8-shifra brenda 10 minutash
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Vazhdoni
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Ridërgo kodin
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Përdorni një llogari tjetër

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Ricaktoni fjalëkalimin tuaj
confirm-totp-reset-password-subheader-v2 = Jepni kod mirëfilltësimi dyfaktorësh
confirm-totp-reset-password-instruction-v2 = Shihni te <strong>aplikacioni juaj i mirëfilltësimeve</strong> si të ricaktoni fjalëkalimin tuaj.
confirm-totp-reset-password-trouble-code = Probleme me dhënien e kodit?
confirm-totp-reset-password-confirm-button = Ripohojeni
confirm-totp-reset-password-input-label-v2 = Jepni kodin 6-shifror
confirm-totp-reset-password-use-different-account = Përdorni një llogari tjetër

## ResetPassword start page

password-reset-flow-heading = Ricaktoni fjalëkalimin tuaj
password-reset-forgot-heading = Harruat fjalëkalimin?
password-reset-email-input =
    .label = Jepni email-in tuaj
password-reset-submit-button-2 = Vazhdo

## ResetPasswordConfirmed

reset-password-complete-header = Fjalëkalimi juaj u ricaktua
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Vazhdoni te { $serviceName }

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Ricaktoni fjalëkalimin tuaj
password-reset-recovery-method-subheader = Zgjidhni një metodë rikthimi
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Le të sigurohemi se jeni ju ai që po përdorni metodat tuaja të rimarrjes.
password-reset-recovery-method-phone = Telefon rimarrjeje
password-reset-recovery-method-code = Kode mirëfilltësimi kopjeruajtjeje
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Edhe { $numBackupCodes } kod
       *[other] Edhe { $numBackupCodes } kode
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Pati një problem me dërgimin e një kodi te telefoni juaj i rimarrjes
password-reset-recovery-method-send-code-error-description = Ju lutemi, riprovoni, ose përdorni kodet tuaj kopjeruajtje të mirëfilltësimit.

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Ricaktoni fjalëkalimin tuaj
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Jepni kod rikthimi
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Te numri i telefonit që mbaron me <span>{ $lastFourPhoneDigits }</span> u dërgua përmes një mesazhi tekst një kod 6-shifror. Ky kod skadon pas 5 minutash. Mos ia tregoni kujt këtë kod.
reset-password-recovery-phone-input-label = Jepni kodin 6-shifror
reset-password-recovery-phone-code-submit-button = Ripohojeni
reset-password-recovery-phone-resend-code-button = Ridërgo kodin
reset-password-recovery-phone-resend-success = Kodi u dërgua
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Jeni kyçur jashtë?
reset-password-recovery-phone-send-code-error-heading = Pati një problem me dërgimin e një kodi
reset-password-recovery-phone-code-verification-error-heading = Pati një problem me verifikimin e kodit tuaj
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Ju lutemi, riprovoni më vonë.
reset-password-recovery-phone-invalid-code-error-description = Kodi është i pavlefshëm, ose ka skaduar.
reset-password-recovery-phone-invalid-code-error-link = Në vend të kësaj, të përdoren kode mirëfilltësimi kopjeruajtjeje?
reset-password-with-recovery-key-verified-page-title = Fjalëkalimi u ricaktua me sukses
reset-password-complete-new-password-saved = Fjalëkalimi i ri u ruajt!
reset-password-complete-recovery-key-created = U krijua kyç i ri rimarrjeje llogarie. Tani shkarkojeni dhe depozitojeni.
reset-password-complete-recovery-key-download-info =
    Ky kyç është thelbësor për
    rimarrje të dhënash, nëse harroni fjalëkalimin tuaj. <b>Shkarkojeni dhe depozitojeni
    tani në mënyrë të sigurt, ngaqë s’do të jeni në gjendje të rihapni këtë faqe më vonë.</b>

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Gabim:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Po vlerësohet hyrja…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Gabim ripohimi
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Lidhje ripohimi e skaduar
signin-link-expired-message-2 = Lidhja që klikuat, ka skaduar, ose është përdorur tashmë.

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Jepni fjalëkalimin tuaj
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Hyni
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Jepni fjalëkalimin tuaj <span>për { -product-mozilla-account } tuaj</span>
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Vazhdoni te { $serviceName }
signin-subheader-without-logo-default = Vazhdoni te rregullime llogarie
signin-button = Hyni
signin-header = Hyni
signin-use-a-different-account-link = Përdorni një llogari tjetër
signin-forgot-password-link = Harruat  fjalëkalimin?
signin-password-button-label = Fjalëkalim
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.
signin-code-expired-error = Kodi ka skaduar. Ju lutemi, ribëni hyrjen.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Diç shkoi ters. Ju lutemi, ribëni hyrjen.
signin-account-locked-banner-heading = Ricaktoni fjalëkalimin tuaj
signin-account-locked-banner-description = E kyçëm llogarinë tuaj për ta mbajtur të parrezik nga veprimtari e dyshimtë.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Që të bëni hyrjen, ricaktoni fjalëkalimin tuaj

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Lidhjes që klikuat i mungonin shenja, dhe mund të jetë dëmtuar nga klienti juaj email. Kopjojeni adresën me kujdes, dhe riprovoni.
report-signin-header = Të raportohet hyrja e paautorizuar?
report-signin-body = Morët një email rreth përpjekjesh hyrjeje te llogaria juaj. Do të donit ta raportonit këtë veprimtari si të dyshimtë?
report-signin-submit-button = Raportoje aktin
report-signin-support-link = Pse ndodh kjo?
report-signin-error = Na ndjeni, pati një problem me parashtrimin e njoftimit.
signin-bounced-header = Na ndjeni. Kemi kyçur llogarinë tuaj.
# $email (string) - The user's email.
signin-bounced-message = Email-i i ripohimit që dërguam te { $email } u kthye mbrapsht dhe e kemi kyçur llogarinë tuaj që të mbrojmë të dhënat tuaja { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Nëse kjo është një adresë email e vlefshme, <linkExternal>na e bëni të ditur</linkExternal> dhe do t’ju ndihmojmë ta zhbllokoni llogarinë tuaj.
signin-bounced-create-new-account = S’e keni më në zotërim atë email? Krijoni një llogari të re
back = Mbrapsht

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Përfundoni hyrjen
signin-passkey-fallback-heading = Që të bëhet njëkohësimi, jepni fjalëkalimin tuaj
signin-passkey-fallback-body = Që të ruhen të parrezik të dhënat tuaja, ju duhet të jepni fjalëkalimin tuaj, kur përdorni këtë kyçkalim.
signin-passkey-fallback-password-label = Fjalëkalim
signin-passkey-fallback-continue = Vazhdo
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Mësoni më tepër
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Që të bëhet njëkohësimi, jepni fjalëkalimin tuaj

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Jepni kodin e ripohimit
signin-passwordless-code-subheading = Hyrja zë vetëm një hap, kur përdorni këtë kod.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Jepni brenda { $expirationMinutes } minute kodin që u dërgua te <email>{ $email }</email>
       *[other] Jepni brenda { $expirationMinutes } minutash kodin që u dërgua te <email>{ $email }</email>
    }
signin-passwordless-code-input-label-v2 = Jepni kodin 6-shifror
signin-passwordless-code-confirm-button = Ripohojeni
signin-passwordless-code-required-error = Lypset kod ripohimi
signin-passwordless-code-expired = Skadoi kodi?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Dërgo kod të ri me email pas { $seconds } sekonde
       *[other] Dërgo kod të ri me email pas { $seconds } sekondash
    }
signin-passwordless-code-resend-link = Dërgo me email kod të ri.
signin-passwordless-code-resend-error = Diç shkoi ters. S’u dërgua dot një kod i ri.
signin-passwordless-code-other-account-link = Përdorni një llogari tjetër

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Regjistrimi zë vetëm një hap, kur përdorni këtë kod.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Mirëfilltësimi dyhapësh është i aktivizuar në llogarinë tuaj. Ju lutemi, bëni hyrjen me fjalëkalimin tuaj.

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Hyni
signin-recovery-method-subheader = Zgjidhni një metodë rikthimi
signin-recovery-method-details = Le të sigurohemi se jeni ju ai që po përdorni metodat tuaja të rimarrjes.
signin-recovery-method-phone = Telefon rimarrjeje
signin-recovery-method-code-v2 = Kode mirëfilltësimi kopjeruajtjeje
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Edhe { $numBackupCodes } kod
       *[other] Edhe { $numBackupCodes } kode
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Pati një problem me dërgimin e një kodi te telefoni juaj i rimarrjes
signin-recovery-method-send-code-error-description = Ju lutemi, riprovoni, ose përdorni kodet tuaj kopjeruajtje të mirëfilltësimit.

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Hyni
signin-recovery-code-sub-heading = Jepni kod mirëfilltësimi kopjeruajtjeje
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Jepni një nga kodet për përdorim vetëm një herë që ruajtët kur ujdisët mirëfilltësimin dyhapësh.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Jepni kodin me 10 shenja
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Ripohojeni
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Përdorni telefon rimarrjeje
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Jeni kyçur jashtë?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Lypset kod mirëfilltësimi kopjeruajtjeje
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Pati një problem me dërgimin e një kodi te telefoni juaj i rimarrjes
signin-recovery-code-use-phone-failure-description = Ju lutemi, riprovoni më vonë.

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Hyni
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Jepni kod rikthimi
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Te numri i telefonit që mbaron me <span>{ $lastFourPhoneDigits }</span> u dërgua përmes një mesazhi tekst një kod gjashtëshifror. Ky kod skadon pas 5 minutash. Mos ia tregoni kujt këtë kod.
signin-recovery-phone-input-label = Jepni kodin 6-shifror
signin-recovery-phone-code-submit-button = Ripohojeni
signin-recovery-phone-resend-code-button = Ridërgo kodin
signin-recovery-phone-resend-success = Kodi i dërgua
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Jeni kyçur jashtë?
signin-recovery-phone-send-code-error-heading = Pati një problem me dërgimin e një kodi
signin-recovery-phone-code-verification-error-heading = Pati një problem me verifikimin e kodit tuaj
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Ju lutemi, riprovoni më vonë.
signin-recovery-phone-invalid-code-error-description = Kodi është i pavlefshëm, ose ka skaduar.
signin-recovery-phone-invalid-code-error-link = Në vend të kësaj, të përdoren kode mirëfilltësimi kopjeruajtjeje?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Hytë me sukses. Mund të ketë kufij, nëse e përdorni sërish telefonin e rimarrjes.

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Faleminderit për vigjilencën tuaj
signin-reported-message = Ekipi ynë i njoftua. Raporte si ky na ndihmojnë të mbajmë jashtë të padëshiruarit.

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Jepni kod ripohimi <span>për { -product-mozilla-account } tuajën</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Jepni brenda 5 minutash kodin që u dërgua te <email>{ $email }</email>.
signin-token-code-input-label-v2 = Jepni kodin 6-shifror
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Ripohojeni
signin-token-code-code-expired = Skadoi kodi?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Dërgo me email kod të ri.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Dërgo kod të ri me email pas { $seconds } sekonde
       *[other] Dërgo kod të ri me email pas { $seconds } sekondash
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Lypset kod ripohimi
signin-token-code-resend-error = Diç shkoi ters. S’u dërgua dot një kod i ri.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Hyni
signin-totp-code-subheader-v2 = Jepni kod mirëfilltësimi dyfaktorësh
signin-totp-code-instruction-v4 = Shihni te <strong>aplikacioni juaj i mirëfilltësimeve</strong>, për ripohim se është bërë hyrja.
signin-totp-code-input-label-v4 = Jepni kodin 6-shifror
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Pse po ju kërkohet të bëni mirëfilltësim?
signin-totp-code-aal-banner-content = Ujdisët mirëfilltësim dyhapësh në llogarinë tuaj, por ende s’keni bërë hyrje me ndonjë kod në këtë pajisje.
signin-totp-code-aal-sign-out = Dilni nga llogaria në këtë pajisje
signin-totp-code-aal-sign-out-error = Na ndjeni, pati një problem me daljen tuaj nga llogaria
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Ripohojeni
signin-totp-code-other-account-link = Përdorni një llogari tjetër
signin-totp-code-recovery-code-link = Probleme me dhënien e kodit?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Lypset kod mirëfilltësimi
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorizoje këtë hyrje
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Kontrolloni email-in tuaj për kodin e autorizimit dërguar te { $email }.
signin-unblock-code-input = Jepni kodin e autorizimit
signin-unblock-submit-button = Vazhdoni
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Lyp kod autorizimi
signin-unblock-code-incorrect-length = Kodi i autorizimit duhet të përmbajë 8 shenja
signin-unblock-code-incorrect-format-2 = Kodi i autorizimit mund të përmbajë vetëm shkronja dhe/ose numra
signin-unblock-resend-code-button = S’gjendet te dosja e të marrëve apo e të padëshiruarave? Ridërgojeni
signin-unblock-support-link = Pse ndodh kjo?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Jepni kod ripohimi <span>për { -product-mozilla-account } tuajën</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Jepni brenda 5 minutash kodin që u dërgua te <email>{ $email }</email>.
confirm-signup-code-input-label = Jepni kodin 6-shifror
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Ripohojeni
confirm-signup-code-sync-button = Fillo njëkohësim
confirm-signup-code-code-expired = Skadoi kodi?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Dërgo me email kod të ri.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Dërgo kod të ri me email pas { $seconds } sekonde
       *[other] Dërgo kod të ri me email pas { $seconds } sekondash
    }
confirm-signup-code-success-alert = Llogaria u ripohua me sukses
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Kodi i ripohimit është i domosdoshëm
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Pasi të bëni hyrjen në llogari, { -brand-firefox }-i do të provojë t’ju dërgojë një maskë email për ta përdorur.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Krijoni fjalëkalim
signup-relay-info = A password is needed Që të administroni në mënyrë të siguruar email-et tuaj të maskuar dhe të përdorni mjete sigurie { -brand-mozilla }, lypset një fjalëkalim.
signup-sync-info = Njëkohësoni fjalëkalimet, faqerojtësit tuaj, etj, kudo që përdorni { -brand-firefox }-in.
signup-sync-info-with-payment = Njëkohësoni fjalëkalimet tuaja, metoda pagesash, faqerojtës, etj, kudo që përdorni { -brand-firefox }-in.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Ndryshoni email

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Njëkohësimi është i aktivizuar
signup-confirmed-sync-success-banner = { -product-mozilla-account } u ripohua
signup-confirmed-sync-button = Nisni shfletimin
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Fjalëkalimet tuaj, metodat e pagesave, adresa, faqerojtës, historik, etj mund të njëkohësohen kudo që përdorni { -brand-firefox }-in.
signup-confirmed-sync-description-v2 = Fjalëkalimet tuaj, adresa, faqerojtës, historik, etj mund të njëkohësohen kudo që përdorni { -brand-firefox }-in.
signup-confirmed-sync-add-device-link = Shtoni pajisje tjetër
signup-confirmed-sync-manage-sync-button = Administroni njëkohësim
signup-confirmed-sync-set-password-success-banner = U krijua fjalëkalim njëkohësimesh
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Njëkohësimi është i aktivizuar
