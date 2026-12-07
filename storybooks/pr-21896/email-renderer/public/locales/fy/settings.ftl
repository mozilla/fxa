# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Der is in nije koade nei jo e-mailadres ferstjoerd.
resend-link-success-banner-heading = Der is in nije keppeling nei jo e-mailadres ferstjoerd.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Foegje { $accountsEmail } ta oan jo kontakten om in levering sûnder problemen te garandearjen.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Tebek
button-back-title = Tebek

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Downloade en trochgean
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Sorry, der is in probleem bard by it downloaden fan de accountwerstelkaai.

## ButtonPasskeySignin

button-passkey-signin = Oanmelde mei passkey
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Feilich oanmelde…

## Dark mode toggle

dark-mode-toggle-light = Ljocht
dark-mode-toggle-dark = Donker
dark-mode-toggle-system = Systeem
dark-mode-toggle-label = Tema wikselje

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Download
datablock-copy =
    .message = Kopiearre
datablock-print =
    .message = Ofdrukt

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Koade kopiearre
       *[other] Koaden kopiearre
    }
datablock-download-success =
    { $count ->
        [one] Koade download
       *[other] Koaden download
    }
datablock-print-success =
    { $count ->
        [one] Koade ôfdrukt
       *[other] Koaden ôfdrukt
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopiearre

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (roeze)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (roeze)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (roeze)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (roeze)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Lokaasje ûnbekend
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } op { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } op { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-adres: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Untfang { -brand-firefox } wêr’t jo ek binne
firefox-promo-banner-mobile-description = Syngronisearje jo ljepblêden, blêdwizers en wachtwurden op al jo apparaten. Boppedat bliuwt alles feilich fersifere.
firefox-promo-banner-mobile-cta = In apparaat ferbine
firefox-promo-banner-switch-heading = Fluch om te wikseljen. Maklik om yn te setten.
firefox-promo-banner-switch-description = As jo nei { -brand-firefox }, oerskeakelje kinne jo jo blêdwizers, wachtwurden, skiednis en mear meinimme, sadat jo sûnder problemen sneupe kinne.
firefox-promo-banner-switch-cta = Oerstappe nei { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Footer
# Link to the Mozilla accounts help site
footer-help-link = Help
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Taal en tema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Taal
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Tema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Tema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Wachtwurd
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Nochris it wachtwurd
form-password-with-inline-criteria-signup-submit-button = Account oanmeitsje
form-password-with-inline-criteria-reset-new-password =
    .label = Nij wachtwurd
form-password-with-inline-criteria-confirm-password =
    .label = Befêstigje wachtwurd
form-password-with-inline-criteria-reset-submit-button = Nij wachtwurd oanmeitsje
form-password-with-inline-criteria-old-password-label =
    .label = Alde wachtwurd
form-password-with-inline-criteria-change-password-submit-button = Wachtwurd wizigje
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Wachtwurd
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Nochris it wachtwurd
form-password-with-inline-criteria-set-password-submit-button = Begjin mei syngronisearjen
form-password-with-inline-criteria-match-error = Wachtwurden komme net oerien
form-password-with-inline-criteria-sr-too-short-message = Wachtwurd moat op syn minst 8 karakters befetsje.
form-password-with-inline-criteria-sr-not-email-message = Wachtwurd mei net jo e-mailadres befetsje.
form-password-with-inline-criteria-sr-not-common-message = Wachtwurd mei gjin faaks brûkt wachtwurd wêze.
form-password-with-inline-criteria-sr-requirements-met = It ynfierde wachtwurd foldocht oan alle wachtwurdfereasken.
form-password-with-inline-criteria-sr-passwords-match = Ynfierde wachtwurden komme oerien.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Dit fjild is ferplichte

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Fier in { $codeLength }-siferige koade yn om troch te gean
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Fier in koade fan { $codeLength } tekens yn om troch te gean
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-accountwerstelkaai
get-data-trio-title-backup-verification-codes = Reserve-autentikaasjekoaden
get-data-trio-download-2 =
    .aria-label = Downloade
    .title = Downloade
get-data-trio-copy-2 =
    .aria-label = Kopiearje
    .title = Kopiearje
get-data-trio-print-2 =
    .aria-label = Ofdrukke
    .title = Ofdrukke

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Warskôging
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Attinsje
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Warskôging
authenticator-app-aria-label =
    .aria-label = Authenticator-tapassing
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-autentikaasjekoaden ynskeakele
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-autentikaasjekoaden útskeakele
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Werstel-sms ynskeakele
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Werstel-sms útskeakele
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadeeske flagge
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Finkje
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Slagge
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Ynskeakele
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Puntheak nei rjochts
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Berjocht slute
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Koade
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Bewurkje
error-icon-aria-label =
    .aria-label = Flater
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Ynformaasje
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Amerikaanske flagge
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Lade
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Passkey
hearts-broken-image-aria-label =
    .aria-label = In kompjûter en in mobile telefoan en op beide in ôfbylding fan in brutsen hert
hearts-verified-image-aria-label =
    .aria-label = In kompjûter en in mobile telefoan en in tablet mei op elk in ôfbylding fan in klopjend hert
signin-recovery-code-image-description =
    .aria-label = Dokumint dat ferburgen tekst befettet.
signin-totp-code-image-label =
    .aria-label = In apparaat mei in ferburgen 6-siferige koade.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Yllustraasje om in accountwerstelkaai wer te jaan.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Yllustraasje om in accountwerstelkaai wer te jaan.
password-image-aria-label =
    .aria-label = In yllustraasje om it ynfieren fan in wachtwurd wer te jaan.
lightbulb-aria-label =
    .aria-label = Yllustraasje om it meitsjen fan in ûnthâldhint wer te jaan.
email-code-image-aria-label =
    .aria-label = Yllustraasje om in e-mailberjocht mei in koade wer te jaan.
recovery-phone-image-description =
    .aria-label = Mobyl apparaat dat in koade fia sms ûntfangt.
recovery-phone-code-image-description =
    .aria-label = Koade ûntfongen op in mobyl apparaat.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobyl apparaat mei sms-mooglikheden
backup-authentication-codes-image-aria-label =
    .aria-label = Apparaatskerm mei koaden
sync-clouds-image-aria-label =
    .aria-label = Wolken mei in syngronisaasjepiktogram
confetti-falling-image-aria-label =
    .aria-label = Animearre fallende konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-finster mei in rûne badge mei in grien finkje en ‘VPN’, wat oanjout dat de VPN aktyf is.
sync-devices-image-aria-label =
    .aria-label = In desktopbrowser en in mobile telefoan, beide syngronisearjend, mei de { -brand-firefox }-maskotte dernjonken
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Yllustraasje om in suksesfolle wachtwurdwiziging wer te jaan.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Jo binne oanmeld by { -brand-firefox }.
inline-recovery-key-setup-create-header = Befeiligje jo account
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Hawwe jo in minút om jo gegevens te beskermjen?
inline-recovery-key-setup-info = Meitsje in accountwerstelkaai oan, sadat jo jo syngronisearre navigaasjegegevens weromsette kinne as jo jo wachtwurd ea ferjitte.
inline-recovery-key-setup-start-button = Accountwerstelkaai oanmeitsje
inline-recovery-key-setup-later-button = Letter

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Wachtwurd ferstopje
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Wachtwurd toane
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Jo wachtwurd is op dit stuit sichtber op it skerm.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Jo wachtwurd is op dit stuit ferburgen.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Jo wachtwurd is no sichtber op it skerm.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Jo wachtwurd is no ferburgen.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Lân selektearje
input-phone-number-enter-number = Fier telefoannûmer yn
input-phone-number-country-united-states = Ferienige Steaten
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Keppeling foar opnij ynstellen skansearre
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Befêstigingskeppeling skansearre
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Keppeling skansearre
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Meldingskeppeling skansearre
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = De keppeling wêrop jo klikt hawwe miste tekens en is mooglik skansearre rekke troch jo e-mailclient. Kopiearje foarsichtich it adres en probearje it opnij.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Nije keppeling ûntfange

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Wachtwurd ûnthâlde?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Hawwe jo in wachtwurdwurdkaai of witte jo jo wachtwurd noch?
# link navigates to the sign in page
remember-password-signin-link = Oanmelde

## Locale Toggle Component

locale-toggle-select-label = Taal selektearje
locale-toggle-browser-default = Browserstandert
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Unjildige oanfraach
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Unjildige oanfraach

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Foltôgje it keppeljen yn de app
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Dizze side slute
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tik op it <b>app-menu</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Oanmelde</b> en scan de koade
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Mear ynfo

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Kies in sterk wachtwurd dat jo net op oare websites brûkt hawwe. Soargje derfoar dat it foldocht oan de befeiligingseasken:
password-strength-short-instruction = Kies in sterk wachtwurd:
password-strength-inline-min-length = Op syn minst 8 karakters
password-strength-inline-not-email = Net jo e-mailadres
password-strength-inline-not-common = Net in faaks brûkt wachtwurd
password-strength-inline-confirmed-must-match = Befêstiging komt oerien mei it nije wachtwurd
password-strength-inline-passwords-match = Wachtwurden komme oerien

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Jo telefoan. Jo regels.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Gean fierder wêr't jo bleaun wiene, wêr’t jo ek hinne gean
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Jo ljepblêden en mear, klear op jo telefoan
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = De browser dy’t jo fertrouwe, op jo telefoan
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Deselde { -brand-firefox }. Oar skerm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Jo privacy moat hjir net ophâlde
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Hâld mear fan jo navigaasje foar josels
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Jo telefoan kin wol wat minder rûs brûke
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Nim rêstiger navigearjen mei jo mei
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Scan om de mobile app te downloaden
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-koade om de mobile { -brand-firefox }-app te downloaden. Rjochtsje de kamera fan jo telefoan yn de rjochterûnderhoek fan jo skerm om de koade te scannen.

## Notification Promo Banner component

account-recovery-notification-cta = Oanmeitsje
account-recovery-notification-header-value = Ferlies jo gegevens net as jo jo wachtwurd ferjitte
account-recovery-notification-header-description = Meitsje in accountwerstelkaai oan, sadat jo jo syngronisearre navigaasjegegevens weromsette kinne as jo jo wachtwurd ea ferjitte.
recovery-phone-promo-cta = Wersteltelefoannûmer tafoegje
recovery-phone-promo-heading = Foegje ekstra beskerming ta oan jo account mei in wersteltelefoannûmer
recovery-phone-promo-description = Jo kinne jo no oanmelde mei in ienmalich wachtwurd fia sms as jo jo twa-staps-autentikaasje-app net brûke kinne.
recovery-phone-promo-info-link = Mear ynfo oer werstel en simswaprisiko
promo-banner-dismiss-button =
    .aria-label = Banner slute

## Ready component

ready-complete-set-up-instruction = Foltôgje de ynstallaasje troch it nije wachtwurd op jo oare { -brand-firefox }-apparaten yn te foljen.
manage-your-account-button = Jo account beheare
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Jo kinne { $serviceName } no brûke
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Jo binne no ree om accountynstellingen te brûken
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Jo account is ree!
ready-continue = Trochgean
sign-in-complete-header = Oanmelding befêstige
sign-up-complete-header = Account befêstige
primary-email-verified-header = Primêr e-mailadres befêstige
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Oanmelding befêstige
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Account befêstige
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primêr e-mailadres befêstige

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Plakken om jo kaai te bewarjen:
flow-recovery-key-download-storage-ideas-folder-v2 = Map op befeilige apparaat
flow-recovery-key-download-storage-ideas-cloud = Fertroude cloudûnthâld
flow-recovery-key-download-storage-ideas-print-v2 = Ofdrukt fysyk eksimplaar
flow-recovery-key-download-storage-ideas-pwd-manager = Wachtwurdbehearder

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Foegje in hint ta om jo kaai te finen
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Dizze hint helpt jo te mei in omtinken wêr’t jo jo accountwerstelkaai bewarre hawwe. Wy kinne it jo toane as jo jo wachtwurd opnij ynstelle om jo gegevens te werstellen.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Fier in hint yn (opsjoneel)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Foltôgje
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = De hint moat minder as 255 tekens befetsje.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = De hint mei gjin ûnfeilige Unicode-tekens befetsje. Allinnich letters, sifers, leestekens en symboalen binne tastien.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Warskôging
password-reset-chevron-expanded = Warskôging ynklappe
password-reset-chevron-collapsed = Warskôging útklappe
password-reset-warning-review-sign-in-options = Oanmeldopsjes besjen om browsergegevens te behâlden
password-reset-warning-have-key = Hawwe jo in accountwerstelkaai?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Brûk dizze om jo wachtwurd opnij yn te stellen en jo browsergegevens te behâlden
password-reset-warning-signed-in-device = Noch hieltyd oanmeld op in oar apparaat?
password-reset-warning-signed-in-device-description = Jo browsergegevens binne mooglik noch beskikber. Stel jo wachtwurd opnij yn en meld jo op jo oare apparaat oan om jo gegevens te werstellen en te syngronisearjen.
password-reset-warning-restore-data-link = Lês hoe’t jo browsergegevens fan in oanmeld apparaat werstelle kinne
password-reset-warning-new-device = Brûke jo in nij apparaat, mar gjin tagong ta jo âlde?
password-reset-warning-new-device-description = Neidat jo jo wachtwurd opnij ynsteld hawwe, binne fersifere browsergegevens op { -brand-firefox }-servers net beskikber op dit apparaat.

## Alert Bar

alert-bar-close-message = Berjocht slute

## User's avatar

avatar-your-avatar =
    .alt = Jo avatar
avatar-default-avatar =
    .alt = Standertavatar

##

bento-menu-title-3 = { -brand-mozilla }-produkten
bento-menu-tagline = Mear produkten fan { -brand-mozilla } dy’t jo privacy beskermje
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } Browser foar desktop
bento-menu-firefox-mobile = { -brand-firefox } Browser foar mobyl
bento-menu-made-by-mozilla = Makke troch { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Download { -brand-firefox } op mobyl of tablet
connect-another-find-fx-mobile-2 = Sykje { -brand-firefox } yn de { -google-play } en de { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Download { -brand-firefox } op { -google-play }
connect-another-app-store-image-3 =
    .alt = Download { -brand-firefox } op { -app-store }

## Connected services section

cs-heading = Ferbûne tsjinsten
cs-description = Alles wat jo brûke en wêrby't jo oanmeld binne.
cs-cannot-refresh =
    Sorry, der is in probleem bard by it fernijen fan de list
    mei ferbûne tsjinsten.
cs-cannot-disconnect = Client net fûn, ferbining kin net ferbrutsen wurde
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Ofmeld by { $service }
cs-refresh-button =
    .title = Ferbûne tsjinsten fernije
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = In apparaat ferbine
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Untbrekkende of dûbele items?
cs-disconnect-sync-heading = Ferbining mei Sync ferbrekke

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Jo navigaasjegegevens bliuwe op <span>{ $device }</span> bestean,
    mar der wurdt net mear mei jo account syngronisearre.
cs-disconnect-sync-reason-3 = Wat is de wichtichste reden om <span>{ $device }</span> te ûntkeppeljen?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = It apparaat is:
cs-disconnect-sync-opt-suspicious = Fertocht
cs-disconnect-sync-opt-lost = Ferlern of stellen
cs-disconnect-sync-opt-old = Ald of ferfongen
cs-disconnect-sync-opt-duplicate = In duplikaat
cs-disconnect-sync-opt-not-say = Sis ik leaver net

##

cs-disconnect-advice-confirm = Oké, begrepen
cs-disconnect-lost-advice-heading = Ferlern of stellen apparaat ûntkeppele
cs-disconnect-lost-advice-content-3 =
    Omdat jo apparaat ferlern of stellen is moatte jo, om jo gegevens feilich te hâlden, jo wachtwurd fan { -product-mozilla-account } wizigje
    yn jo accountynstellingen. Jo kinne it beste ek ynformaasje by de produsint fan jo apparaat opsykje oer it op ôfstân wiskjen fan jo gegevens.
cs-disconnect-suspicious-advice-heading = Fertocht apparaat ûntkeppele
cs-disconnect-suspicious-advice-content-2 =
    As it ûntkeppele apparaat yndied fertocht is, moatte jo, om jo gegevens feilich te hâlden, it wachtwurd fan jo { -product-mozilla-account }
    wizigje yn jo accountynstellingen. Jo kinne it beste ek alle oare wachtwurden dy’t jo yn { -brand-firefox } bewarre hawwe wizigje troch yn de adresbalke about:logins yn te typen.
cs-sign-out-button = Ofmelde

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = De ynboude VPN fan { -brand-firefox }

## Data collection section

dc-heading = Gegevenssamling en gebrûk
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-browser
dc-subheader-content-2 = { -product-mozilla-accounts } tastean om technyske en ynteraksjegegevens nei { -brand-mozilla } te ferstjoeren.
dc-subheader-ff-content = As jo de technyske- en ynteraksjegegevensynstellingen fan jo { -brand-firefox }-browser besjen of bywurkje wolle, iepenje jo de ynstellingen fan { -brand-firefox } en navigearje jo nei Privacy en Befeiliging.
dc-opt-out-success-2 = Ofmelden suksesfol. { -product-mozilla-accounts } stjoert gjin technyske of ynteraksjegegevens nei { -brand-mozilla }.
dc-opt-in-success-2 = Tank! Troch dizze gegevens te dielen helpe jo ús { -product-mozilla-accounts } te ferbetterjen.
dc-opt-in-out-error-2 = Sorry, der is in probleem bard by it wizigjen fan jo foarkar foar gegevenssamling
dc-learn-more = Mear ynfo

## Synced data row

dc-subheader-synced-data = Syngronisearre gegevens
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Op de servers fan { -brand-mozilla } bewarre syngronisearre gegevens fuortsmite. Hjirtroch wurden net automatysk gegevens op jo apparaten fuortsmiten of syngronisaasje útskeakele. <accountSettingsLink>Gean nei Account en syngronisaasje</accountSettingsLink> yn de { -brand-firefox }-ynstellingen om te behearen wat op dit apparaat syngronisearre wurdt.
dc-synced-data-delete-button = Syngronisearre gegevens fuortsmite
drop-down-menu-title-2 = { -product-mozilla-account }-menu
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Oanmeld as
drop-down-menu-sign-out = Ofmelde
drop-down-menu-sign-out-error-2 = Sorry, der is in probleem bard by it ôfmelden

## Flow Container

flow-container-back = Tebek

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Stap 1 fan 2
delete-sync-data-confirm-pwd-heading = Fier jo wachtwurd opnij yn foar de feilichheid
delete-sync-data-confirm-pwd-input-label = Fier jo wachtwurd yn
delete-sync-data-confirm-pwd-submit-button = Trochgean

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Stap 2 fan 2
delete-sync-data-heading = Syngronisearre gegevens fuortsmite?
delete-sync-data-content = Dit smyt jo syngronisearre gegevens fan de servers fan { -brand-mozilla } fuort, net fan jo apparaten. As syngronisaasje ynskeakele is, sille jo gegevens werom syngronisearje nei de servers fan { -brand-mozilla }. Syngronisaasje sil trochgean, wêr’t jo ek oanmeld binne.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (dit apparaat)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Unbekend apparaat
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Meld jo ôf om it syngronisearjen fan gegevens te stopjen
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Ofmelde
delete-sync-data-cancel = Annulearje
delete-sync-data-delete = Fuortsmite
delete-sync-data-delete-and-sign-out = Fuortsmite en ôfmelde

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Fier jo wachtwurd opnij yn foar de feilichheid
flow-recovery-key-confirm-pwd-input-label = Fier jo wachtwurd yn
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Accountwerstelkaai oanmeitsje
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Nije accountwerstelkaai oanmeitsje

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Accountwerstelkaai oanmakke – Download en bewarje dizze no
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Mei dizze kaai kinne jo jo gegevens weromhelje as jo jo wachtwurd ferjitten binne. Download it no en bewarje it op in plak dat jo ûnthâlde kinne – jo kinne letter net werom nei dizze side.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Trochgean sûnder te downloaden

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kaai foar accountwerstel oanmakke

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Meitsje in accountwerstelkaai oan foar it gefal jo jo wachtwurd ferjitte
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Jo accountwerstelkaai wizigje
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Wy fersiferje navigaasjegegevens – wachtwurden, blêdwizers, en mear. It is geweldich foar de privacy, mar jo kinne jo gegevens ferlieze as jo jo wachtwurd ferjitte.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Dêrom is it meitsjen fan in accountwerstelkaai sa wichtich – jo kinne jo kaai brûke om jo gegevens te werstellen.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Begjinne
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Annulearje

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Meitsje ferbining mei jo autentikaasje-app
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Stap 1:</strong> scan dizze QR-koade mei in autentikaasje-app, lykas Duo of Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-koade foar it ynstellen fan autentikaasje yn twa stappen. Scan dizze of kies ‘Kinne jo de QR-koade net scanne?’ om yn stee dêrfan in geheime kaai foar ynstallaasje op te heljen.
flow-setup-2fa-cant-scan-qr-button = Kinne jo de QR-koade net scanne?
flow-setup-2fa-manual-key-heading = Koade hânmjittich ynfiere
flow-setup-2fa-manual-key-instruction = <strong>Stap 1:</strong> fier dizze koade yn de autentikaasje-app fan jo foarkar yn.
flow-setup-2fa-scan-qr-instead-button = QR-koade scanne?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Mear ynfo oer autentikaasje-apps
flow-setup-2fa-button = Trochgean
flow-setup-2fa-step-2-instruction = <strong>Stap 2:</strong> fier de koade fan jo autentikaasje-app yn.
flow-setup-2fa-input-label = Fier 6-siferige koade yn
flow-setup-2fa-code-error = Unjildige of ferrûne koade. Kontrolearje jo autentikaasje-app en probearje it opnij.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Kies in werstelmetoade
flow-setup-2fa-backup-choice-description = Dit makket oanmelden mooglik as jo gjin tagong hawwe ta jo mobile apparaat of autentikaasje-app.
flow-setup-2fa-backup-choice-phone-title = Wersteltelefoannûmer
flow-setup-2fa-backup-choice-phone-badge = Meast ienfâldich
flow-setup-2fa-backup-choice-phone-info = Untfang in werstelkoade fia sms. Op dit stuit beskikber yn de FS en Kanada.
flow-setup-2fa-backup-choice-code-title = Reserve-autentikaasjekoaden
flow-setup-2fa-backup-choice-code-badge = Meast feilich
flow-setup-2fa-backup-choice-code-info = Meitsje en bewarje autentikaasjekoaden foar ienmalich gebrûk.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Mear oer werstel en simswaprisiko

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Fier reserve-autentikaasjekoade yn
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Befêstigje dat jo jo koaden bewarre hawwe troch der ien yn te fieren. Sûnder dizze koaden kinne jo miskien net oanmelde as jo jo autentikaasje-app net hawwe.
flow-setup-2fa-backup-code-confirm-code-input = Fier koade fan 10 tekens yn
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Foltôgje

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Reserve-autentikaasjekoaden bewarje
flow-setup-2fa-backup-code-dl-save-these-codes = Bewarje dizze op in plak dat jo ûnthâlde kinne. As jo gjin tagong hawwe ta jo autentikaasje-app, moatte jo in koade ynfiere om oan te melden.
flow-setup-2fa-backup-code-dl-button-continue = Trochgean

##

flow-setup-2fa-inline-complete-success-banner = Autentikaasje yn twa stappen ynskeakele
flow-setup-2fa-inline-complete-success-banner-description = Om al jo ferbûne apparaten te beskermjen, moatte jo oeral wêr’t jo dizze account brûke ôfmelde, en dêrnei wer oanmelde mei jo nije autentikaasje yn twa stappen.
flow-setup-2fa-inline-complete-backup-code = Reserve-autentikaasjekoaden
flow-setup-2fa-inline-complete-backup-phone = Wersteltelefoannûmer
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } koade oer
       *[other] { $count } koaden oer
    }
flow-setup-2fa-inline-complete-backup-code-description = Dit is de feilichste werstelmetoade as jo jo net oanmelde kinne mei jo mobile apparaat of autentikaasje-app.
flow-setup-2fa-inline-complete-backup-phone-description = Dit is de ienfâldichste werstelmetoade as jo jo net oanmelde kinne mei jo autentikaasje-app.
flow-setup-2fa-inline-complete-learn-more-link = Hoe dit jo account beskermet
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Trochgean nei { $serviceName }
flow-setup-2fa-prompt-heading = Autentikaasje yn twa stappen ynstelle
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } fereasket dat jo twa-stapsautentikaasje ynstelle om jo account feilich te hâlden.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Mei sukses oanmeld mei wachtwurdkaai
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } fereasket ek twa-stapsautentikaasje foar jo { -product-mozilla-account }. Nei it ynstellen hawwe jo dizze net mear nedich as jo jo oanmelde mei in wachtwurdkaai.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Jo kinne elk fan <authenticationAppsLink>dizze autentikaasje-apps</authenticationAppsLink> brûke om troch te gean.
flow-setup-2fa-prompt-continue-button = Trochgean

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Fier ferifikaasjekoade yn
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Der is per sms in 6-siferige koade ferstjoerd nei <span>{ $phoneNumber }</span>. Dizze koade ferrint nei 5 minuten.
flow-setup-phone-confirm-code-input-label = Fier 6-siferige koade yn
flow-setup-phone-confirm-code-button = Befêstigje
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Koade ferrûn?
flow-setup-phone-confirm-code-resend-code-button = Koade nochris ferstjoere
flow-setup-phone-confirm-code-resend-code-success = Koade ferstjoerd
flow-setup-phone-confirm-code-success-message-v2 = Wersteltelefoannûmer tafoege
flow-change-phone-confirm-code-success-message = Wersteltelefoannûmer wizige
flow-setup-phone-submit-number-heading = Ferifiearje jo telefoannûmer
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Jo ûntfange in sms fan { -brand-mozilla } mei in koade om jo nûmer te ferifiearjen. Diel dizze koade mei net ien.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Wersteltelefoannûmers binne allinnich beskikber yn de Ferienige Steaten en Kanada. VoIP-nûmers en telefoanmaskers wurde net oanrekommandearre.
flow-setup-phone-submit-number-legal = Troch jo nûmer op te jaan, geane jo akkoard dat wy dit bewarje, sadat wy jo allinnich kinne sms’e foar accountferifikaasje. Berjocht- en gegevenstariven kinne fan tapassing wêze.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Koade ferstjoere

## HeaderLockup component, the header in account settings

header-menu-open = Menu slute
header-menu-closed = Websitenavigaasjemenu
header-back-to-top-link =
    .title = Nei boppe
header-back-to-settings-link =
    .title = Tebek nei ynstellingen foar { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Help

## Linked Accounts section

la-heading = Keppele accounts
la-description = Jo hawwe tagong ta de folgjende accounts autorisearrre.
la-unlink-button = Untkeppelje
la-unlink-account-button = Untkeppelje
la-set-password-button = Wachtwurd ynstelle
la-unlink-heading = Untkeppelje fan eksterne account
la-unlink-content-3 = Binne jo wis dat jo jo account ûntkeppelje wolle? As jo jo account ûntkeppelje, wurde jo net automatysk ôfmeld by jo ferbûne tsjinsten. Om dat te dwaan, moatte jo jo hânmjittich ôfmelde fan de seksje Ferbûnen tsjinsten út.
la-unlink-content-4 = Eardat jo jo account ûntkeppelje, moatte jo in wachtwurd ynstelle. Sûnder in wachtwurd kinne jo net oanmelde neidat jo jo account ûntkeppele hawwe.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Slute
modal-cancel-button = Annulearje
modal-default-confirm-button = Befêstigje

## ModalMfaProtected

modal-mfa-protected-title = Fier befêstigingskoade yn
modal-mfa-protected-subtitle = Help ús te kontrolearjen dat jo it binne dy’t jo accountgegevens wiziget
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Fier binnen { $expirationTime } minút de koade yn dy’t nei <email>{ $email }</email> is ferstjoerd.
       *[other] Fier binnen { $expirationTime } minuten de koade yn dy’t nei <email>{ $email }</email> is ferstjoerd.
    }
modal-mfa-protected-input-label = Fier 6-siferige koade yn
modal-mfa-protected-cancel-button = Annulearje
modal-mfa-protected-confirm-button = Befêstigje
modal-mfa-protected-code-expired = Koade ferrûn?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Nije koade ferstjoere.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = De klok fan jo apparaat is net krekt. Korrizjearje de datum en tiid fan jo apparaat en probearje it dan opnij.

## Modal Verify Session

mvs-verify-your-email-2 = Befêstigje jo e-mailadres
mvs-enter-verification-code-2 = Fier jo befêstigingskoade yn
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Fier binnen 5 minuten de befêstigingskoade yn dy’t nei <email>{ $email }</email> ferstjoerd is.
msv-cancel-button = Annulearje
msv-submit-button-2 = Befêstigje

## Settings Nav

nav-settings = Ynstellingen
nav-profile = Profyl
nav-security = Befeiliging
nav-connected-services = Ferbûne tsjinsten
nav-data-collection = Gegevenssamling en gebrûk
nav-paid-subs = Betelle abonneminten
nav-email-prefs = E-mailfoarkarren

## Page2faChange

page-2fa-change-title = Autentikaasje yn twa stappen wizigje
page-2fa-change-success = Twa-stapautentikaasje is bywurke
page-2fa-change-success-additional-message = Om al jo ferbûne apparaten te beskermjen, moatte jo oeral wêr’t jo dizze account brûke ôfmelde, en dêrnei wer oanmelde mei jo nije autentikaasje yn twa stappen.
page-2fa-change-totpinfo-error = Der is in flater bard by it ferfangen fan jo twa-stapsautentikaasje-app. Probearje it letter opnij.
page-2fa-change-qr-instruction = <strong>Stap 1:</strong> scan dizze QR-koade mei in autentikaasje-app, lykas Duo of Google Authenticator. Dit makket in nije ferbining, âlde ferbiningen sille net mear wurkje.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Reserve-autentikaasjekoaden
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Der is in probleem bard by it ferfangen fan jo reserve-autentikaasjekoaden
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Der is in probleem bard by it oanmeitsjen fan jo reserve-autentikaasjekoaden
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Reserve-autentikaasjekoaden bywurke
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Reserve-autentikaasjekoaden oanmakke
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Bewarje dizze op in plak dat jo ûnthâlde sille. Jo âlde koaden wurde ferfongen neidat jo de folgjende stap foltôge hawwe.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Befêstigje dat jo jo koaden bewarre hawwe troch der ien yn te fieren. Jo âlde reserve-autentikaasjekoaden wurde útskeakele as dizze stap foltôge is.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Ferkearde reserve-autentikaasjekoade

## Page2faSetup

page-2fa-setup-title = Autentikaasje yn twa stappen
page-2fa-setup-totpinfo-error = Der is in flater bard by it ynstellen fan twastapsautentikaasje. Probearje it letter opnij.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Dy koade is net korrekt. Probearje it opnij.
page-2fa-setup-success = Autentikaasje yn twa stappen is ynskeakele
page-2fa-setup-success-additional-message = Om al jo ferbûne apparaten te beskermjen, moatte jo oeral wêr’t jo dizze account brûke ôfmelde, en dêrnei wer oanmelde mei autentikaasje yn twa stappen.

## Avatar change page

avatar-page-title =
    .title = Profylfoto
avatar-page-add-photo = Foto tafoegje
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Foto meitsje
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Foto fuortsmite
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Foto opnij meitsje
avatar-page-cancel-button = Annulearje
avatar-page-save-button = Bewarje
avatar-page-saving-button = Bewarje…
avatar-page-zoom-out-button =
    .title = Utzoome
avatar-page-zoom-in-button =
    .title = Ynzoome
avatar-page-rotate-button =
    .title = Draaie
avatar-page-camera-error = Koe kamera net inisjalisearje
avatar-page-new-avatar =
    .alt = nije profylôfbylding
avatar-page-file-upload-error-3 = Der is in probleem bard wylst it opladen fan jo profylôfbylding
avatar-page-delete-error-3 = Der is in probleem bard by it fuortsmiten fan jo profylôfbylding
avatar-page-image-too-large-error-2 = De ôfbyldingbestângrutte is te grut om op te laden

## Password change page

pw-change-header =
    .title = Wachtwurd wizigje
pw-8-chars = Op syn minst 8 karakters
pw-not-email = Net jo e-mailadres
pw-change-must-match = Nij wachtwurd komt oerien mei befêstiging
pw-commonly-used = Net in faaks brûkt wachtwurd
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Bliuw feilich — brûk wachtwurden net opnij. Besjoch mear tips om <linkExternal>sterke wachtwurden te meitsjen</linkExternal>.
pw-change-cancel-button = Annulearje
pw-change-save-button = Bewarje
pw-change-forgot-password-link = Wachtwurd ferjitten?
pw-change-current-password =
    .label = Fier aktuele wachtwurd yn
pw-change-new-password =
    .label = Fier nij wachtwurd yn
pw-change-confirm-password =
    .label = Befêstigje nij wachtwurd
pw-change-success-alert-2 = Wachtwurd bywurke

## Password create page

pw-create-header =
    .title = Wachtwurd oanmeitsje
pw-create-success-alert-2 = Wachtwurd ynsteld
pw-create-error-2 = Sorry, der is in probleem bard by it ynstellen fan jo wachtwurd

## Delete account page

delete-account-header =
    .title = Account fuortsmite
delete-account-step-1-2 = Stap 1 fan 2
delete-account-step-2-2 = Stap 2 fan 2
delete-account-confirm-title-4 = Jo hawwe miskien jo { -product-mozilla-account } ferbûn mei ien of mear fan de folgjende { -brand-mozilla }-produkten of -tsjinsten dy’t jo feilich en produktyf hâlde op it ynternet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox }-gegevens syngronisearje
delete-account-product-firefox-addons = { -brand-firefox }-add-ons
delete-account-acknowledge = Befêstigje dat troch jo account fuort te smiten:
delete-account-chk-box-1-v4 =
    .label = Alle betelle abonneminten wurde opsein
delete-account-chk-box-2 =
    .label = Jo bewarre ynformaasje en funksjes yn { -brand-mozilla }-produkten ferlieze kinne
delete-account-chk-box-3 =
    .label = Jo bewarre ynformaasje mooglik net wersteld wurde kinne, as jo dit e-mailadres opnij aktivearje
delete-account-chk-box-4 =
    .label = Alle útwreidingen en tema’s dy’t jo op addons.mozilla.org publisearre hawwe sille fuortsmiten wurde
delete-account-continue-button = Trochgean
delete-account-delete-button-passwordless = Account fuortsmite
delete-account-password-input =
    .label = Fier wachtwurd yn
delete-account-cancel-button = Annulearje
delete-account-delete-button-2 = Fuortsmite

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Syngronisearre gegevens fuortsmite
delete-sync-data-back-button-title = Tebek nei ynstellingen
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Jo syngronisearre gegevens binne fan de servers fan { -brand-mozilla } fuortsmiten.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Jo syngronisearre gegevens binne fan de servers fan { -brand-mozilla } fuortsmiten. Gegevens wurde oeral wêr’t jo noch oanmeld binne opnij syngronisearre.
delete-sync-data-error = Wy koene jo syngronisearre gegevens net fan de servers fan { -brand-mozilla } fuortsmite. Probearje it letter opnij.
delete-sync-data-sign-out-error = Jo syngronisearre gegevens binne fan de servers fan { -brand-mozilla } fuortmiten. Wy koene op guon apparaten net ôfmelde. Probearje it letter opnij.

## Display name page

display-name-page-title =
    .title = Werjeftenamme
display-name-input =
    .label = Fier skermnamme yn
submit-display-name = Bewarje
cancel-display-name = Annulearje
display-name-update-error-2 = Der is in probleem bard by it bywurkjen fan jo skermnamme
display-name-success-alert-2 = Skermnamme bywurke

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Wachtwurdkaai meitsje…
page-passkey-add-follow-prompts = Folgje de oanwizingen op jo apparaat.
page-passkey-add-cancel = Annulearje

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Wachtwurdkaai oanmakke
page-passkey-add-error-system-v2 = Der is in probleem bard by it oanmeitsjen fan jo wachtwurdkaai. Probearje it letter nochris.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Resinte accountaktiveit
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Mear toane
recent-activity-account-create-v2 = Account oanmakke
recent-activity-account-disable-v2 = Account útskeakele
recent-activity-account-enable-v2 = Account ynskeakele
recent-activity-account-login-v2 = Accountoanmelding start
recent-activity-account-reset-v2 = Wachtwurdwerinitsjalisaasje start
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-mailbounces wiske
recent-activity-account-login-failure = Accountoanmeldingsbesykjen mislearre
recent-activity-account-two-factor-added = Twa-stapsautentikaasje ynskeakele
recent-activity-account-two-factor-requested = Twa-stapsautentikaasje oanfrege
recent-activity-account-two-factor-failure = Twa-stapsautentikaasje mislearre
recent-activity-account-two-factor-success = Twa-stapsautentikaasje slagge
recent-activity-account-two-factor-removed = Twa-stapsautentikaasje fuortsmiten
recent-activity-account-password-reset-requested = Account hat wachtwurdwerinisjalisaasje oanfrege
recent-activity-account-password-reset-success = Accountwachtwurd mei sukses opnij ynsteld
recent-activity-account-recovery-key-added = Accountwerstelkaai ynskeakele
recent-activity-account-recovery-key-verification-failure = Ferifikaasje fan accountwerstelkaai mislearre
recent-activity-account-recovery-key-verification-success = Ferifikaasje fan accountwerstelkaai slagge
recent-activity-account-recovery-key-removed = Kaai foar accountwerstel fuortsmiten
recent-activity-account-password-added = Nij wachtwurd tafoege
recent-activity-account-password-changed = Wachtwurd wizige
recent-activity-account-secondary-email-added = Sekundêr e-mailadres tafoege
recent-activity-account-secondary-email-removed = Sekundêr e-mailadres fuortsmiten
recent-activity-account-emails-swapped = Primêre en sekundêre e-mailadressen wiksele
recent-activity-session-destroy = Ofmeld by sesje
recent-activity-account-recovery-phone-send-code = Wersteltelefoankoade ferstjoerd
recent-activity-account-recovery-phone-setup-complete = Ynstellen wersteltelefoannûmer foltôge
recent-activity-account-recovery-phone-signin-complete = Oanmelden mei wersteltelefoannûmer foltôge
recent-activity-account-recovery-phone-signin-failed = Oanmelding mei wersteltelefoannûmer mislearre
recent-activity-account-recovery-phone-removed = Wersteltelefoannûmer fuortsmiten
recent-activity-account-recovery-codes-replaced = Werstelkoaden ferfongen
recent-activity-account-recovery-codes-created = Werstelkoaden oanmakke
recent-activity-account-recovery-codes-signin-complete = Oanmelden mei werstelkoaden foltôge
recent-activity-password-reset-otp-sent = Befêstigingskoade foar wachtwurdwerinisjalisaasje ferstjoerd
recent-activity-password-reset-otp-verified = Befêstigingskoade fan wachtwurdwerinisjalisaasje ferifiearre
recent-activity-must-reset-password = Wachtwurd opnij ynstelle fereaske
recent-activity-account-recovery-phone-replace-complete = Wersteltelefoannûmer ferfongen
recent-activity-account-recovery-phone-replace-failure = Ferfanging fan wersteltelefoannûmer mislearre
recent-activity-account-two-factor-replace-success = Autentikaasje yn twa stappen ferfongen
recent-activity-account-two-factor-replace-failure = Autentikaasje yn twa stappen mislearre
recent-activity-account-recovery-phone-setup-failed = Ynstellen wersteltelefoannûmer mislearre
recent-activity-account-recovery-phone-reset-password-complete = Wachtwurdwerinisjalisaasje mei wersteltelefoannûmer foltôge
recent-activity-account-recovery-phone-reset-password-failed = Wachtwurdwerinisjalisaasje mei wersteltelefoannûmer mislearre
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Autorisaasje foar accountwiziging oanfrege
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Accoantwiziging autorisearre
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorisaasje foar accountwiziging mislearre
recent-activity-account-passkey-registration-success = Wachtwurdkaai tafoege
recent-activity-account-passkey-registration-failure = Registraasje wachtwurdkaai mislearre
recent-activity-account-passkey-removed = Wachtwurdkaai fuortsmiten
recent-activity-account-passkey-authentication-success = Oanmelden mei wachtwurdkaai foltôge
recent-activity-account-passkey-authentication-failure = Oanmelden mei wachtwurdkaai mislearre
recent-activity-account-passwordless-login-otp-sent = Koade foar oanmelden sûnder wachtwurd ferstjoerd
recent-activity-account-passwordless-login-otp-failed = Koade foar oanmelden sûnder wachtwurd mislearre
recent-activity-account-passwordless-login-otp-verified = Koade foar oanmelden sûnder wachtwurd ferifiearre
recent-activity-account-passwordless-registration-complete = Wachtwurdleaze accountregistraasje foltôge
recent-activity-account-recovery-codes-set = Werstelkoaden ynsteld
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Wachtwurdkaai foar syngronisaasje ynskeakele
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Syngronisaasje ynstelle mei wachtwurdkaai mislearre
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Tagong ta wachtwurdkaaisyngronisaasje fuortsmiten
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Fuortsmiten fan tagong ta wachtwurdkaaisyngronisaasje is mislearre
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Wachtwurdkaai-syngronisaasjetagong fuortsmiten nei opnij ynstellen wachtwurd
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Oare accountaktiviteit

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Accountwerstelkaai
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Tebek nei ynstellingen

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Wersteltelefoannûmer fuortsmite
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Dit sil <strong>{ $formattedFullPhoneNumber }</strong> fuortsmite as jo wersteltelefoannûmer.
settings-recovery-phone-remove-recommend = Wy riede jo oan dat jo dizze metoade behâlde, omdat it makliker is as it bewarjen fan reservekopy-autentikaasjekoaden.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = As jo de add-on fuortsmite, soargje der dan foar dat o jo bewarre reserve-autentikaasjekoaden noch hawwe. <linkExternal>Werstelmetoaden fergelykje</linkExternal>
settings-recovery-phone-remove-button = Telefoannûmer fuortsmite
settings-recovery-phone-remove-cancel = Annulearje
settings-recovery-phone-remove-success = Wersteltelefoannûmer fuortsmiten

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Wersteltelefoannûmer tafoegje
page-change-recovery-phone = Wersteltelefoannûmer wizigje
page-setup-recovery-phone-back-button-title = Tebek nei ynstellingen
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefoannûmer wizigje

## Add secondary email page

add-secondary-email-step-1 = Stap 1 fan 2
add-secondary-email-error-2 = Der is in probleem bard by it oanmeitsjen fan dit e-mailadres
add-secondary-email-page-title =
    .title = Sekundêr e-mailadres
add-secondary-email-enter-address =
    .label = Fier e-mailadres yn
add-secondary-email-cancel-button = Annulearje
add-secondary-email-save-button = Bewarje
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-mailmaskers kinne net as sekundêr e-mailadres brûkt wurde

## Verify secondary email page

add-secondary-email-step-2 = Stap 2 fan 2
verify-secondary-email-page-title =
    .title = Sekundêr e-mailadres
verify-secondary-email-verification-code-2 =
    .label = Fier jo befêstigingskoade yn
verify-secondary-email-cancel-button = Annulearje
verify-secondary-email-verify-button-2 = Befêstigje
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Fier binnen 5 minuten de befêstigingskoade yn dy’t nei <strong>{ $email }</strong> ferstjoerd is.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } mei sukses tafoege
verify-secondary-email-resend-code-button = Befêstigingskoade opnij ferstjoere

##

# Link to delete account on main Settings page
delete-account-link = Account fuortsmite
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Mei sukses oanmeld. Jo { -product-mozilla-account } en gegevens bliuwe aktyf.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Untdek wêr’t jo priveegegevens lekt binne en nim de kontrôle
# Links out to the Monitor site
product-promo-monitor-cta = Untfang in fergeze scan
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Untdek in ekstra laach fan anonym navigearjen en beskerming.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short } downloade

## Profile section

profile-heading = Profyl
profile-picture =
    .header = Ofbylding
profile-display-name =
    .header = Werjeftenamme
profile-primary-email =
    .header = Primêr e-mailadres

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Stap { $currentStep } fan { $numberOfSteps }.

## Security section of Setting

security-heading = Befeiliging
security-password =
    .header = Wachtwurd
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Makke op { $date }
security-not-set = Net ynsteld
security-action-create = Oanmeitsje
security-set-password = Stel in wachtwurd yn om te syngronisearjen en bepaalde accountbefeiligingsfunksjes te brûken.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Resinte accountaktiviteit besjen
signout-sync-header = Sesje ferrûn
signout-sync-session-expired = Sorry, der is wat misgien. Meld jo ôf fan it browsermenu út en probearje it opnij.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sesje ferrûn

## SubRow component

tfa-row-backup-codes-title = Reserve-autentikaasjekoaden
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Gjin koaden beskikber
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } koade restearjend
       *[other] { $numCodesAvailable } koaden restearjend
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Nije koaden oanmeitsje
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Tafoegje
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dit is de feilichste werstelmetoade as jo jo mobile apparaat of autentikaasje-app net brûke kinne.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Wersteltelefoannûmer
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Gjin telefoannûmer tafoege
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Wizigje
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Tafoegje
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Fuortsmite
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Wersteltelefoannûmer fuortsmite
tfa-row-backup-phone-delete-restriction-v2 = As jo jo wersteltelefoan fuortsmite wolle, foegje dan earst reserve-autentikaasjekoaden ta of skeakelje earst twastapsautentikaasje út om foar te kommen dat jo gjin tagong mear hawwe ta jo account.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dit is de ienfâldichste werstelmetoade as jo jo autentikaasje-app net brûke kinne.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Mear ynfo oer it risiko fan simkaartwikseling
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Oanmakke: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Lêst brûkt: { $lastUsedDate }
passkey-sub-row-delete-title = Wachtwurdkaai fuortsmite
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } fuortsmite
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Fuortsmite
passkey-delete-modal-heading = Jo wachtwurdkaai fuortsmite?
passkey-delete-modal-content-v3 = Dizze wachtwurdkaai sil fan jo account fuortsmiten wurde. Jo moatte jo oanmelde mei in wachtwurd, in oare wachtwurdkaai of keppele account.
passkey-delete-modal-cancel-button = Annulearje
passkey-delete-modal-confirm-button = Wachtwurdkaai fuortsmite
passkey-delete-success = Wachtwurdkaai fuortsmiten
passkey-delete-error = Der is in probleem bard by it fuortsmiten fan jo wachtwurdkaai. Probearje it oer in pear minuten opnij.
passkey-sub-row-rename-title = Wachtwurdkaai omneame
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } omneame
passkey-rename-modal-heading = Wachtwurdkaai omneame
passkey-rename-modal-description = Fier in nije namme foar dizze wachtwurdkaai yn.
passkey-rename-input-label = Wachtwurdkaainamme
passkey-rename-save-button = Bewarje
passkey-rename-cancel-button = Annulearje
passkey-rename-error-empty = Fier in namme foar dizze wachtwurdkaai yn
passkey-rename-error-too-long = De namme moat minder as 256 tekens befetsje.
passkey-rename-error-invalid = Allinnich letters, sifers, lêstekens en symboalen binne tastien.
passkey-rename-error-duplicate = Der bestiet al in wachtwurdkaai mei dizze namme
passkey-rename-success = Wachtwurdkaai omneamd
passkey-rename-error = Der is in probleem bard by it omneamen fan jo wachtwurdkaai. Probearje it oer in pear minuten opnij.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Utskeakelje
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Ynskeakelje
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Yntsjinje…
switch-is-on = oan
switch-is-off = út

## Sub-section row Defaults

row-defaults-action-add = Tafoegje
row-defaults-action-change = Wizigje
row-defaults-action-disable = Utskeakelje
row-defaults-status = Gjin

## UnitRowPasskey

passkey-row-header = Wachtwurdkaaien
passkey-row-enabled = Ynskeakele
passkey-row-not-set = Net ynsteld
passkey-row-action-create = Oanmeitsje
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Wachtwurdkaai oanmeitsje
passkey-row-description = Meitsje oanmelden makliker en feiliger troch jo telefoan of oar stipe apparaat te brûken om tagong te krijen ta jo account.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Mear ynfo
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Jo hawwe alle { $count } wachtwurdkaaien brûkt. Smyt in wachtwurdkaai fuort om in nije oan te meitsjen.
       *[other] Jo hawwe alle { $count } wachtwurdkaaien brûkt. Smyt in wachtwurdkaai fuort om in nije oan te meitsjen.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Jo hawwe it maksimale oantal wachtwurdkaaien berikt.

## Account recovery key sub-section on main Settings page

rk-header-1 = Accountwerstelkaai
rk-enabled = Ynskeakele
rk-not-set = Net ynsteld
rk-action-create = Oanmeitsje
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Wizigje
rk-action-remove = Fuortsmite
rk-key-removed-2 = Kaai foar accountwerstel fuortsmiten
rk-cannot-remove-key = Jo kaai foar accountwerstel koe net fuortsmiten wurde.
rk-refresh-key-1 = Accountwerstelkaai fernije
rk-content-explain = Jo gegevens werstelle wannear’t jo jo wachtwurd ferjitte.
rk-cannot-verify-session-4 = Sorry, der is in probleem bard by it befêstigjen fan jo sesje
rk-remove-modal-heading-1 = Accountwerstelkaai fuortsmite?
rk-remove-modal-content-1 =
    As jo jo wachtwurd opnij inisjalisearje, kinne jo jo accountwerstelkaai net brûke
    om tagong te krijen ta jo gegevens. Jo kinne dizze aksje net ûngedien meitsje.
rk-remove-error-2 = Jo kaai foar accountwerstel koe net fuortsmiten wurde
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Accountwerstelkaai fuortsmite

## Secondary email sub-section on main Settings page

se-heading = Sekundêr e-mailadres
    .header = Sekundêr e-mailadres
se-cannot-refresh-email = Sorry, der is in probleem bard by it fernijen fan dat e-mailadres.
se-cannot-resend-code-3 = Sorry, der is in probleem bard by it opnij ferstjoeren fan de befêstigingskoade
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } is no jo primêre e-mailadres
se-set-primary-error-2 = Sorry, der is in probleem bard by it wizigjen fan jo primêre e-mailadres
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } mei sukses fuortsmiten
se-delete-email-error-2 = Sorry, der is in probleem bard by it fuortsmiten fan dit e-mailadres
se-verify-session-3 = Jo moatte jo aktuele sesje befêstigje om dizze aksje út te fieren
se-verify-session-error-3 = Sorry, der is in probleem bard by it befêstigjen fan jo sesje
# Button to remove the secondary email
se-remove-email =
    .title = E-mailadres fuortsmite
# Button to refresh secondary email status
se-refresh-email =
    .title = E-mailadres fernije
se-unverified-2 = net befêstige
se-resend-code-2 =
    Befêstiging fereaske. <button>Ferstjoer de befêstigingskoade opnij</button>
    as dizze net yn jo Postfek YN of jo map Net-winske stiet.
# Button to make secondary email the primary
se-make-primary = Primêr meitsje
se-default-content = Tagong ta jo account as jo net oanmelde kinne op jo primêre e-mailadres.
se-content-note-1 =
    Noat: in sekundêr e-mailadres werstelt jo gegevens net – dêrfoar
    hawwe jo in <a>accountwerstelkaai</a> nedich.
# Default value for the secondary email
se-secondary-email-none = Gjin

## Two Step Auth sub-section on Settings main page

tfa-row-header = Autentikaasje yn twa stappen
tfa-row-enabled = Ynskeakele
tfa-row-disabled-status = Utskeakele
tfa-row-action-add = Tafoegje
tfa-row-action-disable = Utskeakelje
tfa-row-action-change = Wizigje
tfa-row-button-refresh =
    .title = Autentikaasje yn twa stappen fernije
tfa-row-cannot-refresh =
    Sorry, der is in probleem bard by it fernijen fan autentikaasje
    yn twa stappen.
tfa-row-enabled-description = Jo account wurdt beskerme troch twa-stapsautentikaasje. Jo moatte ien kear in tagongskoade ynfiere fan jo autentikaasje-app ôf by it oanmelden by jo { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Hoe dit jo account beskermet
tfa-row-disabled-description-v2 = Help jo account te befeiligjen troch in autentikaasje-app fan tredden te brûken as twadde stap om jo oan te melden.
tfa-row-cannot-verify-session-4 = Sorry, der is in probleem bard by it befêstigjen fan jo sesje
tfa-row-disable-modal-heading = Autentikaasje yn twa stappen útskeakelje?
tfa-row-disable-modal-confirm = Utskeakelje
tfa-row-disable-modal-explain-1 =
    Jo kinne dizze aksje net ûngedien meitsje. Jo hawwe ek
    de opsje <linkExternal>jo reserve-accountwerstelkoaden te ferfangen</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Twa-staps autentikaasje útskeakele
tfa-row-cannot-disable-2 = Autentikaasje yn twa stappen koe net útskeakele wurde
tfa-row-verify-session-info = Jo moatte jo aktuele sesje befêstigje om autentikaasje yn twa stappen yn te stellen

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Troch troch te gean, geane jo akkoard mei it folgjende:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Tsjinstbetingsten</termsLink> en <privacyLink>Privacyferklearring</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = <mozillaAccountsTos>Tsjinstbetingsten</mozillaAccountsTos> en <mozillaAccountsPrivacy>Privacyferklearring</mozillaAccountsPrivacy> fan { -product-mozilla-accounts(capitalization: "uppercase") }
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Troch fierder te gean, geane jo akkoard mei de <mozillaAccountsTos>Tsjinbetingsten</mozillaAccountsTos> en de <mozillaAccountsPrivacy>Privacyferklearring</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Of
continue-with-google-button = Trochgean mei { -brand-google }
continue-with-apple-button = Trochgean mei { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Unbekend account
auth-error-103 = Ferkeard wachtwurd
auth-error-105-2 = Ferkearde befêstigingskoade
auth-error-110 = Unjildich token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Jo hawwe te faaks besocht. Probearje letter opnij.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Jo hawwe it te faak probearre. Probearje it { $retryAfter } opnij.
auth-error-125 = De oanfraach is om reden fan feilichheid blokkearre
auth-error-129-2 = Jo hawwe in ûnjildich telefoannûmer ynfierd. Kontrolearje dit en probearje it opnij.
auth-error-138-2 = Net-befêstige sesje
auth-error-139 = Sekundêr e-mailadres moat oars wêze as jo account-e-mailadres
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Dit e-mailadres is troch in oare account reservearre. Probearje it letter nochris of brûk in oar e-mailadres.
auth-error-155 = TOTP-token net fûn
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Reserve-autentikaasjekoade net fûn
auth-error-159 = Unjildige accountwerstelkaai
auth-error-183-2 = Unjildige of ferrûne befêstigingskoade
auth-error-202 = Funksje net ynskeakele
auth-error-203 = Systeem net beskikber, probearje it letter opnij
auth-error-206 = Kin gjin wachtwurd oanmeitsje, wachtwurd is al ynsteld
auth-error-214 = Wersteltelefoannûmer bestiet al
auth-error-215 = Wersteltelefoannûmer bestiet net
auth-error-216 = SMS-limyt berikt
auth-error-218 = Kin wersteltelefoannûmer net fuortsmite, reservekopy-autentikaasjekoaden ûntbrekke.
auth-error-219 = Dit telefoannûmer is by tefolle accounts registrearre. Probearje in oar nûmer.
auth-error-224 = Wachtwurdkaai net fûn
auth-error-225 = Wachtwurdkaai al registrearre
auth-error-226 = Wachtwurdkaailimyt berikt
auth-error-227 = Wachtwurdkaaiautentikaasje mislearre
auth-error-228 = Registraasje wachtwurdkaai mislearre
auth-error-233 = Stel in skermbeskoatteling, pinkoade, fingerôfdruk of gesichtswerkenning op jo apparaat of befeiligingskaai yn om in wachtwurdkaai oan te meitsjen. Probearje it dêrnei opnij.
auth-error-238 = Wachtwurdkaai-útdaging mislearre
auth-error-239 = Sorry, wy koene jo account net fuortsmite. Probearje it opnij, of nim kontakt op mei de stipe as it probleem oanhâldt.
auth-error-240 = Dizze account is útskeakele
auth-error-999 = Unferwachte flater
auth-error-1001 = Oanmeldbesykjen annulearre
auth-error-1002 = Sesje ferrûn. Meld jo oan om troch te gean.
auth-error-1003 = Lokale ûnthâld of cookies binne noch hieltyd útskeakele
auth-error-1008 = Jo âlde en nije wachtwurd meie net lyk wêze
auth-error-1010 = Jildich wachtwurd fereaske
auth-error-1011 = Jildich e-mailadres fereaske
auth-error-1018 = Jo befêstigings-e-mailberjocht is sakrekt weromkaam. Hawwe jo it e-mailadres ferkeard ynfierd?
auth-error-1020 = Hawwe jo it e-mailadres ferkeard ynfierd? firefox.com is gjin jildige e-mailtsjinst
auth-error-1031 = Jo moatte jo leeftiid ynfiere om te registrearjen
auth-error-1032 = Jo moatte in jildige leeftiid ynfiere om te registrearjen
auth-error-1054 = Unjildige koade foar autentikaasje yn twa stappen
auth-error-1056 = Unjildige reserve-autentikaasjekoade
auth-error-1062 = Unjildige trochferwizing
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Hawwe jo it e-mailadres ferkeard ynfierd? { $domain } is gjin jildige e-mailtsjinst
auth-error-1066 = E-mailmaskers kinne net brûkt wurde om in account oan te meitsjen.
auth-error-1067 = Hawwe jo it e-mailadres ferkeard ynfierd?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Nûmer dat einiget op { $lastFourPhoneNumber }
oauth-error-1000 = Der is wat misgien. Slút dit ljepblêd en probearje it opnij.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Ynstellen fan wachtwurd mislearre of is net beskikber. Probearje it opnij of kies in oare metoade.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Ynstellen fan wachtwurdkaai is net beskikber op dit apparaat. It apparaat is al registrearre, of it ynstelproses is annulearre.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Ynstellen fan wachtwurdkaai is annulearre. Probearje it opnij.
passkey-registration-canceled-v2 = Ynstellen fan wachtwurdkaai ferrûn of annulearre.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Mear ynfo
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Jo browser of apparaat stipet gjin wachtwurdkaaien.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Mear ynfo
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = It ynstellen fan de wachtwurdkaai koe net foltôge wurde. Probearje in oare metoade of in oar apparaat.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Mear ynfo
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Wachtwurdkaaien kinne net op dizze side ynsteld wurde. Brûk de befeilige website en probearje it opnij.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Dizze wachtwurdkaai is al registrearre. Brûk it om jo oan te melden of foegje in oare wachtwurdkaai ta.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Wy krije gjin tagong krije ta de authenticator. Probearje it opnij of kies in oare metoade.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = It ynstellen fan in wachtwurdkaai is net beskikber mei dit apparaat. Probearje in oare metoade of apparaat.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Ynstellen fan wachtwurdkaai mislearre. Probearje it opnij of kies in oare metoade.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Kin net oanmelde mei in wachtwurdkaai
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Probearje it opnij of brûk in oare oanmeldingsopsje.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Wachtwurdkaaien brûke
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Oanmelding mei wachtwurdkaai mislearre of is net beskikber. Probearje it opnij of kies in oare metoade.
# User already registered a device
passkey-authentication-error-not-allowed-existing = It ynstellen fan in wachtwurdkaai is net beskikber op dit apparaat. Probearje it opnij of kies in oare metoade.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Wachtwurdkaaifersyk ferrûn. Probearje it opnij.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Wachttiid foar oanmelden mei wachtwurdkaai is ferrûn. Probearje it opnij.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Jo browser of apparaat stipet gjin wachtwurdkaaien.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Wachtwurdkaaien kinne net op dizze side brûkt wurde. Kontrolearje oft jo op de krekte befeilige website binne en probearje it opnij.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Der is wat misgien mei jo wachtwurdkaai. Probearje it opnij of brûk in oare oanmeldingsmetoade.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Wy krije gjin tagong krije ta de authenticator. Probearje it opnij of brûk in oare oanmeldingsmetoade.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Der is wat misgien. Probearje it opnij of brûk in oare oanmeldingsmetoade.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Wachtwurdkaai wurdt net werkend. Brûk in oare oanmeldmetoade.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Jo binne oanmeld by { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-mailadres befêstige
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Oanmelding befêstige
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Meld jo oan by dizze { -brand-firefox } om de ynstallaasje te foltôgjen
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Oanmelde
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Noch mear apparaten tafoegje? Meld jo oan by { -brand-firefox } op in oar apparaat om de ynstallaasje te foltôgjen
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Meld jo oan by { -brand-firefox } op in oar apparaat om de ynstallaasje te foltôgjen
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Wolle jo tagong ta jo ljepblêden, blêdwizers en wachtwurden op in oar apparaat?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Noch in apparaat keppelje
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = No net
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Meld jo oan by { -brand-firefox } foar Android om de ynstallaasje te foltôgjen
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Meld jo oan by { -brand-firefox } foar iOS om de ynstallaasje te foltôgjen
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = In oar apparaat ferbine

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Lokale opslach en cookies binne ferplicht
cookies-disabled-enable-prompt-2 = Skeakel cookies en lokale opslach yn jo browser yn foar tagong ta { -product-mozilla-account }. Hjirtroch wurde funksjonaliteiten lykas it ûnthâlden fan jo, tusken sesjes ynskeakele.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Opnij probearje
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Mear ynfo
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookies en lokale opslach binne fereaske

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Oanmelde of in account oanmeitsje
index-header = Fier jo e-mailadres yn
index-sync-header = Trochgean nei jo { -product-mozilla-account }
index-sync-subheader = Syngronisearje jo wachtwurden, ljepblêden en blêdwizers oeral wêr't jo { -brand-firefox } brûke.
index-relay-header = In e-mailmasker oanmeitsje
index-relay-subheader = Jou it e-mailadres op wêrnei’t jo e-mailberjochten fan jo maskearre e-mailadres út trochstjoere wolle.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Trochgean nei { $serviceName }
index-subheader-default = Trochgean nei accountynstellingen
index-cta = Registrearje of meld jo oan
index-account-info = In { -product-mozilla-account } ûntskoattelet ek de tagong ta mear privacybeskermende produkten fan { -brand-mozilla }.
index-email-input =
    .label = Fier jo e-mailadres yn
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Account mei sukses fuortsmiten
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Jo syngronisearre gegevens binne fan de servers fan { -brand-mozilla } fuortsmiten.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Jo syngronisearre gegevens binne fan de servers fan { -brand-mozilla } fuortsmiten. Gegevens wurde oeral wêr’t jo noch oanmeld binne opnij syngronisearre.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Jo befêstigings-e-mailberjocht is sakrekt weromkaam. Hawwe jo it e-mailadres ferkeard ynfierd?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = De folgjende kear it wachtwurd oerslaan?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Jo binne oanmeld en syngronisaasje is ynskeakele
inline-passwordless-sync-setup-heading = De folgjende kear it wachtwurd oerslaan?
inline-passwordless-sync-setup-description = Brûk dizze wachtwurdkaai om jo flugger oan te melden.
inline-passwordless-sync-setup-enable-button = Wachtwurdkaai ynskeakelje
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Ynskeakelje…
inline-passwordless-sync-setup-not-now-button = No net
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Dizze wachtwurdkaai is ynskeakele foar oanmelden en syngronisearjen
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Befêstiging fan wachtwurdkaai net foltôge
inline-passwordless-sync-setup-error-cancelled-description = Befêstigje mei jo wachtwurdkaai om it wachtwurd de folgjende kear oer te slaan.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Wy koene dizze wachtwurdkaai net ynskeakelje foar oanmelden mei syngronisaasje. De folgjende kear hawwe jo jo wachtwurd nedich.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Oeps! Wy koenen jo accountwerstelkaai net oanmeitsje. Probearje it letter nochris.
inline-recovery-key-setup-recovery-created = Kaai foar accountwerstel oanmakke
inline-recovery-key-setup-download-header = Befeiligje jo account
inline-recovery-key-setup-download-subheader = No downloade en bewarje
inline-recovery-key-setup-download-info = Bewarje dizze kaai op in plak dy’t jo ûnthâlde kinne – jo kinne dizze side letter net mear iepenje.
inline-recovery-key-setup-hint-header = Befeiligingsoanrekommandaasje
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = In accountwerstelkaai oanmeitsje
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Jo accountwerstelkaai downloade
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = In werstelkaaihint tafoegje
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Kies in werstelmetoade
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Jo reservekopykoaden bewarje
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = In reservekopykoade befêstigje
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = In wersteltelefoannûmer tafoegje
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Befêstigje jo wersteltelefoannûmer
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Autentikaasje yn twa stappen ynskeakele

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Konfiguraasje annulearje
inline-totp-setup-continue-button = Trochgean
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Foegje in befeiligingslaach ta oan jo account troch befeiligingskoaden fan ien fan<authenticationAppsLink>dizze apps foar autentikaasje</authenticationAppsLink> te easkjen.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Skeakelje twastapsautentikaasje yn <span>om troch te gean nei jo accountynstellingen</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Skeakelje twastapsautentikaasje yn <span>om troch te gean nei { $serviceName }</span>
inline-totp-setup-ready-button = Klear
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scan jo autentikaasjekoade <span>om troch te gean nei { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Fier hânmjittich jo koade yn <span>om troch te gean nei { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scan jo autentikaasjekoade <span>om troch te gean nei jo accountynstellingen</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Fier hânmjittich jo koade yn <span>om troch te gean nei accountynstellingen</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Typ dizze geheime kaai yn jo autentikaasje-app. <toggleToQRButton>QR-koade scanne?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scan de QR-koade yn jo autentikaasje-app en fier dênnei de autentikaasjekoade yn dy’t opjûn wurdt. <toggleToManualModeButton>Kinne jo de koade net scanne?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Nei foltôgjen wurde autentikaasjekoaden foar jo generearre dy’t jo ynfiere kinne.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Autentikaasjekoade
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Autentikaasjekoade fereaske
tfa-qr-code-alt = Brûk de koade { $code } om autentikaasje yn twa stappen yn stipe tapassingen yn te skeakeljen.
inline-totp-setup-page-title = Autentikaasje yn twa stappen
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Autentikaasje yn twa stappen ynstelle
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Ferbyn jo autentikaasje-app

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Side net fûn
page-not-found-description = De opfrege side is net fûn. Wy binne op de hichte en sille keppelingen dy’t mooglik net wurkje werom bringe.
page-not-found-home-button = Startside
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Side net fûn

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Hawwe jo jo krekt oanmeld by { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ja, apparaat goedkarre
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = As dit jo net wiene, <a>wizigje dan jo wachtwurd</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox }-oanmelding goedkarre

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Apparaat ferbûn
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Jo syngronisearje no mei: { $deviceFamily } op { $deviceOS }
pair-auth-complete-sync-benefits-text = Jo kinne no op al jo apparaten tagong krije ta jo iepen ljepblêden, wachtwurden en blêdwizers.
pair-auth-complete-see-tabs-button = Besjoch ljepblêden fan syngronisearre apparaten
pair-auth-complete-manage-devices-link = Apparaten beheare

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Jo binne klear om inkelde ljepblêden te ferstjoeren
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } foar { $deviceOS } is ferbûn.
pair-auth-complete-send-tab-benefits = Jo binne frij om iepen ljepblêden, wachtwurden en blêdwizers direkt tusken apparaten te ferstjoeren.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Apparaat ferbûn
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Ree foar it ferstjoeren fan ljepblêden

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Fier jo autentikaasjekoade yn <span>om troch te gean nei jo accountynstellingen</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Fier jo autentikaasjekoade yn <span>om troch te gean nei { $serviceName }</span>
auth-totp-instruction = Iepenje jo app foar autentikaasje en fier de oanbeane autentikaasjekoade yn.
auth-totp-input-label = Fier 6-siferige koade yn
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Befêstigje
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Autentikaasjekoade fereaske
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Keppeljen mei autentikaasje yn twa stappen

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Goedkarring <span>fan jo oare apparaat ôf</span> no fereaske
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Befêstigje op jo oare apparaat

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Apparaatkeppeling mislearre
pair-failure-message-v2 = De ynstallaasje koe net foltôge wurde. Meld jo oan mei jo e-mailadres.
pair-failure-try-again-link = Opnij probearje
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Apparaatkeppeling mislearre

## Pair index page

pair-sync-header = { -brand-firefox } syngronisearje op jo telefoan of tablet
pair-cad-header-v2 = Noch in apparaat keppelje
pair-already-have-firefox-paragraph = Hawwe jo al { -brand-firefox } op in telefoan of tablet?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Jo apparaat syngronisearje
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Of downloade
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scan om { -brand-firefox } foar mobyl te downloaden, of stjoer josels in <linkExternal>downloadkeppeling</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = No net
pair-take-your-data-message = Nim jo ljepblêden, blêdwizers en wachtwurden oeral mei hinne wêr’t jo { -brand-firefox } brûke.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Begjinne
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-koade

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Syngronisearje jo { -brand-firefox }-ûnderfining
# Description shown on the choice screen
pair-choice-description = Besjoch jo bewarre wachtwurden, ljepblêden, navigaasjeskiednis en mear – op al jo apparaten.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Download of iepenje { -brand-firefox } op it apparaat wêr't jo ljepblêden nei tastjoere wolle
# Legend for the radio button fieldset
pair-choice-legend = Selektearje in opsje om troch te gean:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Ik haw { -brand-firefox } foar mobyl al
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Begjin no mei syngronisearjen as jo { -brand-firefox } al op jo mobile apparaat stean hawwe.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Ik haw { -brand-firefox } foar mobyl noch net
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Download { -brand-firefox } op jo mobile apparaat en start dêrnei mei syngronisearjen.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Trochgean
# Success banner shown after signing in
pair-signed-in-successfully = Mei sukses oanmeld!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Account oanmakke. Jo syngronisearje no.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Wachtwurd oanmakke. Jo syngronisearje no.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = { -brand-firefox } foar mobyl downloade
# Description for the download screen
pair-download-description = Om { -brand-firefox } op jo telefoan of tablet te syngronisearjen, moatte jo earst { -brand-firefox } foar mobyl downloade. Jo dogge dit sa:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Stap { $stepNumber }</b>: Download { -brand-firefox } troch dizze QR-koade te scannen mei de kamera op jo mobile apparaat:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Stap { $stepNumber }</b>: Selektearje ‘Trochgean om te syngronisearjen’ om jo { -brand-firefox }-ûnderfining op jo mobile apparaat te syngronisearjen.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Trochgean om te syngronisearjen
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = In oar apparaat ferbine
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Ljepblêden nei in oar apparaat fersrjoere
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = { -brand-firefox } foar mobyl downloade

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Apparaat ferbûn
pair-success-message-2 = Keppeling slagge.
pair-success-tab-close-message = Dit ljepblêd wurdt automatysk sluten troch { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Apparaat ferbûn

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Keppeling <span>foar { $email }</span> befêstigje
pair-supp-allow-confirm-button = Keppeling befêstigje
pair-supp-allow-cancel-link = Annulearje
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Keppeling befêstigje

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Goedkarring <span>fan jo oare apparaat ôf</span> no fereaske
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Befêstigje op jo oare apparaat

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Keppelje mei in app
pair-unsupported-message = Hawwe jo de systeemkamera brûkt? Jo moatte fan in { -brand-firefox }-app út keppelje.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Oepsie! It liket derop dat jo gjin { -brand-firefox } brûke.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Skeakelje oer nei { -brand-firefox } en iepenje dizze side om in oar apparaat te ferbinen.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Oepsie! It liket derop dat jo gjin { -brand-firefox } brûke.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Jo mobile apparaat ferbine mei jo { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Iepenje { -brand-firefox } op jo kompjûter, besykje <b>firefox.com/pair</b>, en folgje de ynstruksjes op it skerm om jo mobile apparaat te ferbinen.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Mear ynfo
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Oepsie, der is wat misgien.
pair-unsupported-desktop-firefox-fallback-message-v2 = Slút dit ljepblêd en probearje it nochris.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } fereaske
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Keppelje fia in app
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Mobyl apparaat ferbine
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Der is wat misgien

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Oanmelden goedkarre?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ja, oanmelding goedkarre
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Binne jo dit net? <changePassword>Wizigje jo wachtwurd</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Oanmelding goedkarre

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Trochgean op jo mobile apparaat
pair2-authority-continue-on-mobile-description = Folgje de stappen op jo telefoan of tablet.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Annulearje
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Trochgean op jo mobile apparaat

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Iepenje { -brand-firefox } om te syngronisearjen
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Iepenje { -brand-firefox } op dit apparaat en besykje <b>firefox.com/pair</b> om syngronisaasje tusken apparaten yn te stellen.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox } downloade
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Iepenje { -brand-firefox } om te syngronisearjen

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Scan om jo mobile apparaat te ferbinen
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scan de QR-koade mei jo telefoan of tablet om jo { -brand-firefox }-blêdwizers, ljepblêden en mear te syngronisearjen.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-koade om jo mobile apparaat te ferbinen
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Oare manieren om oan te melden
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Foarearst oerslaan
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Scan om jo mobile apparaat te ferbinen

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Jo apparaat is ferbûn
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Syngronisaasje is start. It kin in skoftke duorje eardat jo syngronisearre gegevens ferskine. Fiel jo frij om troch te sneupen.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Syngronisaasje-ynstellingen beheare
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Apparaat ferbûn

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Wolle jo dochs in apparaat ferbine?
pair2-authority-timeout-and-cancel-timeout-description = It liket derop dat de tiid ferrûn is. Probearje it nochris as jo jo mobyl apparaat noch ferbine wolle en jo { -brand-firefox }-gegevens syngronisearje wolle.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Annulearre
pair2-authority-timeout-and-cancel-canceled-description = As jo fan gedachten feroarje of in oar apparaat ferbine wolle, probearje it dan opnij.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Opnij probearje
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Syngronisaasje-ynstellingen
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Wachttiid foar ferbining ferstrutsen
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Keppeljen annulearre

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Ien lêste syngronisaasjestap
pair2-supplicant-approve-sign-in-instruction = Keur de oanmelding op jo kompjûter goed.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Annulearje
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Ien lêste syngronisaasjestap

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Dit apparaat mei jo account ferbine?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Ferbine
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Annulearje
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Dit apparaat ferbine

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = { -brand-firefox } op dit apparaat iepenje
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Download { -brand-firefox } om blêdwizers, skiednis en mear tusken ferskate apparaten te syngronisearjen.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Trochgean yn { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } iepenje…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox } downloade
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Ik haw { -brand-firefox } al
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Mear ynfo
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = { -brand-firefox } op dit apparaat iepenje

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Foltôgje it keppeljen yn de app

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = In apparaat ferbine
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Iepenje { -brand-firefox } op jo kompjûter, besykje <b>firefox.com/pair</b> en folgje de ynstruksjes op it skerm om jo mobile apparaat te ferbinen.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Mear ynfo
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Ree om te scannen

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Jo apparaat is ferbûn
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Syngronisaasje is start. It kin in skoftke duorje eardat jo syngronisearre gegevens ferskine. Fiel jo frij om troch te sneupen.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Apparaat ferbûn

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = It liket derop dat der in time-out bard is
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Besykje <b>firefox.com/pair</b> op jo kompjûter om jo mobile apparaat te ferbinen en jo { -brand-firefox }-gegevens te syngronisearjen.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Annulearre
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Besykje <b>firefox.com/pair</b> op jo kompjûter om op elk winske momint in apparaat te ferbinen.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Dit apparaat is al oanmeld
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Meld jo ôf by { -brand-firefox } op dit apparaat en gean dernei op jo kompjûter nei <b>firefox.com/pair</b> om de oanmelding te foltôgjen en ferbining te meitsjen mei jo desktopaccount.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Wachttiid foar ferbining ferstrutsen
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Keppeljen annulearre
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Apparaat al oanmeld

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } wol tagong ta:
permissions-label-email = E-mailadres
permissions-label-display-name = Werjeftenamme
permissions-label-avatar = Accountôfbylding
permissions-continue-button = Trochgean
permissions-cancel-button = Annulearje
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Machtigingen kontrolearje

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Wizigje jo wachtwurd
force-password-change-info = Wy hawwe fertocht gedrach op jo { -product-mozilla-account } detektearre. Meitsje in nij wachtwurd oan om jo account te beskermjen. Dit wachtwurd brûke jo om jo wer by al jo { -product-mozilla-account }-tsjinsten oan te melden.
force-password-change-data-info = Syngronisearre skiednis, blêdwizers, oanmeldingen en oare persoanlike gegevens sille net ferlern gean.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Jo wachtwurd wizigje

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } befêstige
service-welcome-signin-success-banner = Mei sukses oanmeld!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Folgjende: VPN ynskeakelje
service-welcome-vpn-description = Noch ien stap om de privacy fan jo browser te ferbetterjen. Gean nei it iepen paniel en skeakelje VPN yn.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN ynskeakelje

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Meitsje in wachtwurd oan om te syngronisearjen
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Hjirtroch wurde jo gegevens fersifere. It moat wat oars wêze as jo { -brand-google }- of { -brand-apple }-accountwachtwurd.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Dit wachtwurd fersiferet jo syngronisearre gegevens en hâldt se feilich.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = In wachtwurd oanmeitsje om te syngronisearjen

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = In amerijke, jo wurde omlaat nei de autorisearre applikaasje.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Fier jo accountwerstelkaai yn
account-recovery-confirm-key-instruction = Dizze kaai werstelt jo fersifere navigaasjegegevens, lykas wachtwurden en blêdwizers, fan { -brand-firefox }-servers.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Fier jo accountwerstelkaai fan 32 tekens yn
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Jo opslachhint is:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Trochgean
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Kinne jo jo accountwerstelkaai net fine?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Wachtwurd opnij ynstelle mei werstelkaai

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Nij wachtwurd oanmeitsje
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Wachtwurd ynsteld
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Sorry, der is in probleem bard by it ynstellen fan jo wachtwurd
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Accountwerstelkaai brûke
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Jo wachtwurd is opnij inisjalisearre.
reset-password-complete-banner-message = Ferjit net in nije accountwerstelkaai te meitsjen fan jo { -product-mozilla-account }-ynstellingen út om takomstige oanmeldingsproblemen foar te kommen.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Nij wachtwurd oanmeitsje
confirm-backup-code-reset-password-input-label = Fier koade fan 10 tekens yn
confirm-backup-code-reset-password-confirm-button = Befêstigje
confirm-backup-code-reset-password-subheader = Fier reserve-autentikaasjekoade yn
confirm-backup-code-reset-password-instruction = Fier ien fan de koaden om ien kear te brûken yn dy’t jo bewarre hawwe by it ynstellen fan autentikaasje yn twa stappen.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Binne jo bûten sluten?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Wachtwurd opnij ynstelle mei in reservekoade

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Kontrolearje jo e-mail
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Wy hawwe in befêstigingskoade nei <span>{ $email }</span> stjoerd.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Fier binnen 10 minuten in 8-siferige koade yn
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Trochgean
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Koade nochris ferstjoere
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = In oar account brûke
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Kontrolearje jo e-mail om jo wachtwurd opnij yn te stellen

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Stel jo wachtwurd opnij yn
confirm-totp-reset-password-subheader-v2 = Fier twastaps-autentikaasjekoade yn
confirm-totp-reset-password-instruction-v2 = Kontrolearje jo <strong>autentikaasje-app</strong> om jo wachtwurd opnij yn te stellen.
confirm-totp-reset-password-trouble-code = Problemen by it ynfieren fan de koade?
confirm-totp-reset-password-confirm-button = Befêstigje
confirm-totp-reset-password-input-label-v2 = Fier 6-siferige koade yn
confirm-totp-reset-password-use-different-account = In oar account brûke
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Wachtwurd opnij ynstelle mei autentikaasje yn twa stappen

## ResetPassword start page

password-reset-flow-heading = Jo wachtwurd opnij ynstelle
password-reset-forgot-heading = Jo wachtwurd ferjitten?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Probearje jo oan te melden mei { -brand-google }, { -brand-apple } of in wachtwurdkaai.</signInLink> Of fier jo e-mailadres yn en wy stjoere jo in koade om jo wachtwurd opnij yn te stellen.
password-reset-email-input =
    .label = Fier jo e-mailadres yn
password-reset-submit-button-2 = Trochgean
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = It opnij ynstellen fan jo wachtwurd kin ynfloed hawwe op of jo syngronisearre browsergegevens werstelle kinne. <learnMoreLink>Mear ynfo</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Jo wachtwurd opnij ynstelle

## ResetPasswordConfirmed

reset-password-complete-header = Jo wachtwurd is opnij ynsteld
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Trochgean nei { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Wachtwurd opnij ynsteld

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Jo wachtwurd werinisjalisearje
password-reset-recovery-method-subheader = In werstelmetoade kieze
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Litte wy der wis fan wêze dat jo it binne dy’t jo werstelmetoaden brûke.
password-reset-recovery-method-phone = Wersteltelefoannûmer
password-reset-recovery-method-code = Reserve-autentikaasjekoaden
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } koade restearjend
       *[other] { $numBackupCodes } koaden restearjend
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Der is in probleem bard by it ferstjoeren fan in koade nei jo wersteltelefoannûmer
password-reset-recovery-method-send-code-error-description = Probearje it letter opnij of brûk jo reservekopy-autentikaasjekoaden.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Wachtwurd opnij ynstelle mei in werstelmetoade

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Inisjalisearje jo wachtwurd opnij
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Fier werstelkoade yn
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Der is in 6-siferige koade ferstjoerd nei it telefoannûmer einigjend op <span>{ $lastFourPhoneDigits }</span>. Dizze koade ferrint nei 5 minuten. Diel dizze koade mei net ien.
reset-password-recovery-phone-input-label = Fier 6-siferige koade yn
reset-password-recovery-phone-code-submit-button = Befêstigje
reset-password-recovery-phone-resend-code-button = Koade nochris ferstjoere
reset-password-recovery-phone-resend-success = Koade ferstjoerd
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Binne jo bûten sluten?
reset-password-recovery-phone-send-code-error-heading = Der is in probleem bard by it ferstjoeren fan in koade
reset-password-recovery-phone-code-verification-error-heading = Der is in probleem bard by it ferifiearjen fan jo koade.
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Probearje it letter noch ris.
reset-password-recovery-phone-invalid-code-error-description = De koade is ûnjildich of ferrûn.
reset-password-recovery-phone-invalid-code-error-link = Reserve-autentikaasjekoaden yn stee hjirfan brûke?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Wachtwurd opnij ynstelle mei wersteltelefoannûmer
reset-password-with-recovery-key-verified-page-title = Wachtwurd mei sukses opnij ynsteld
reset-password-complete-new-password-saved = Nij wachtwurd bewarre!
reset-password-complete-recovery-key-created = Nije accountwerstelkaai oanmakke. Download en bewarje dizze no.
reset-password-complete-recovery-key-download-info = Dizze kaai is essinsjeel foar gegevenswerstel as jo jo wachtwurd ferjitte. <b>Download en bewarje it no feilich, omdat jo dizze side letter net mear iepenje kinne.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = In werstelkaaihint tafoegje

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Flater 500
server-error-description = Och heden, der gie wat mis. Wy binne op ’e hichte brocht en wurkje oan in oplossing.
server-error-home-button = Startside
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Serverflater

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Flater:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Oanmelding falidearje…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Befêstigingsflater
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Befêstigingskeppeling ferrûn
signin-link-expired-message-2 = De keppeling wêrop jo klikt hawwe is ferrûn of is al brûkt.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Flater by oanmeldingsbefêstiging
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Oanmelding befêstigje

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Fier jo wachtwurd yn
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Oanmelde
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Kies in oanmeldmetoade
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Fier jo wachtwurd <span>foar jo { -product-mozilla-account }</span> yn
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Begjin mei syngronisearjen
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Trochgean nei { $serviceName }
signin-subheader-without-logo-default = Trochgean nei accountynstellingen
signin-button = Oanmelde
signin-header = Oanmelde
signin-use-a-different-account-link = In oar account brûke
signin-forgot-password-link = Wachtwurd ferjitten?
signin-password-button-label = Wachtwurd
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.
signin-code-expired-error = Koade ferrûn. Meld jo opnij oan.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Der is wat misgien. Meld jo opnij oan.
signin-account-locked-banner-heading = Wachtwurd opnij ynstelle
signin-account-locked-banner-description = Wy hawwe jo account beskoattele om dizze te beskermjen tsjin fertochte aktiviteit.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Stel jo wachtwurd opnij yn om jo oan te melden

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = De keppeling wêrop jo klikt hawwe miste tekens en is mooglik defekt rekke troch jo e-mailclient. Kopiearje foarsichtich it adres en probearje it opnij.
report-signin-header = Net-autorisearre oanmelding rapportearje?
report-signin-body = Jo hawwe in e-mail ûntfongen oer in besykjen tagong te krijen ta jo account. Wolle jo dizze aktiviteit as fertocht rapportearje?
report-signin-submit-button = Aktiviteit rapportearje
report-signin-support-link = Werom bart dit?
report-signin-error = Sorry, der wie in probleem mei it yntsjinjen fan jo rapport.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Net-autorisearre oanmelding melde
signin-bounced-header = Sorry. Wy hawwe jo account beskoattele.
# $email (string) - The user's email.
signin-bounced-message = De befêstigingsmail dy’t wy nei { $email } ferstjoerd hawwe, is retoernearre en om jo { -brand-firefox }-gegevens te beskermjen, is jo account beskoattele.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = As dit in jildich e-mailadres is, <linkExternal>lit dit dan witte</linkExternal> en wy helpe jo account te ûntskoatteljen.
signin-bounced-create-new-account = Hawwe jo dat e-mailadres net mear? Meitsje in nije account
back = Tebek
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Account beskoattele

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Oanmelding foltôgje
signin-passkey-fallback-heading = Fier jo wachtwurd yn om te syngronisearjen
signin-passkey-fallback-body = Om jo gegevens feilich te hâlden, moatte jo jo wachtwurd ynfiere as jo dizze wachtwurdkaai brûke.
signin-passkey-fallback-password-label = Wachtwurd
signin-passkey-fallback-continue = Trochgean
signin-passkey-fallback-forgot-password-link = Wachtwurd ferjitten?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Wachtwurd fereaske op dit apparaat
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Dizze browser of dit apparaat kin jo wachtwurdkaai net brûke om selsstannich oan te melden foar syngronisaasje.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Jo wachtwurdkaai kin de syngronisaasje net ûntskoattelje
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Der gie wat mis, dus jo hawwe diskear jo wachtwurd nedich.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Mear ynfo
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Fier jo wachtwurd yn om te syngronisearjen

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Fier befêstigingskoade yn
signin-passwordless-code-subheading = Oanmelden duorret mar ien stap as jo dizze koade brûke.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Fier binnen { $expirationMinutes } minút de koade yn dy’t nei <email>{ $email }</email> ferstjoerd is.
       *[other] Fier binnen { $expirationMinutes } minuten de koade yn dy’t nei <email>{ $email }</email> ferstjoerd is.
    }
signin-passwordless-code-input-label-v2 = Fier 6-siferige koade yn
signin-passwordless-code-confirm-button = Befêstigje
signin-passwordless-code-required-error = Befêstigingskoade nedich
signin-passwordless-code-expired = Koade ferrûn?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Nije koade oer { $seconds } sekonde ferstjoere
       *[other] Nije koade oer { $seconds } sekonden ferstjoere
    }
signin-passwordless-code-resend-link = Nije koade per e-mail ferstjoere.
signin-passwordless-code-resend-error = Der is wat misgien. Der koe gjin nije koade ferstjoerd wurde.
signin-passwordless-code-other-account-link = In oar account brûke

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registraasje duorret mar ien stap as jo dizze koade brûke.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Twa-stapsautentikaasje is ynskeakele op jo account. Meld jo oan mei jo wachtwurd.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Oanmelde mei e-mailkoade
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registrearje mei e-mailkoade

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Oanmelde
signin-recovery-method-subheader = Kies in werstelmetoade
signin-recovery-method-details = Litte wy der wis fan wêze dat jo it binne dy’t jo werstelmetoaden brûke.
signin-recovery-method-phone = Wersteltelefoannûmer
signin-recovery-method-code-v2 = Reserve-autentikaasjekoaden
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } koade restearjend
       *[other] { $numBackupCodes } koaden restearjend
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Der is in probleem bard by it ferstjoeren fan in koade nei jo wersteltelefoannûmer
signin-recovery-method-send-code-error-description = Probearje it letter opnij of brûk jo reservekopy-autentikaasjekoaden.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Oanmelde mei in werstelmetoade

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Oanmelde
signin-recovery-code-sub-heading = Fier reserve-autentikaasjekoade yn
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Fier ien fan de koaden foar ienmalich gebrûk yn dy’t jo bewarre hawwe by it ynstellen fan autentikaasje yn twa stappen.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Fier koade fan 10 tekens yn
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Befêstigje
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Wersteltelefoannûmer brûke
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Binne jo bûten sluten?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Reserve-autentikaasjekoade fereaske
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Der is in probleem bard by it ferstjoeren fan in koade nei jo wersteltelefoannûmer
signin-recovery-code-use-phone-failure-description = Probearje it letter noch ris.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Oanmelde mei in reservekoade

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Oanmelde
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Fier werstelkoade yn
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Der is per sms in 6-siferige koade ferstjoerd nei it telefoannûmer einigjend op <span>{ $lastFourPhoneDigits }</span>. Dizze koade ferrint nei 5 minuten. Diel dizze koade mei net ien.
signin-recovery-phone-input-label = Fier 6-siferige koade yn
signin-recovery-phone-code-submit-button = Befêstigje
signin-recovery-phone-resend-code-button = Koade nochris ferstjoere
signin-recovery-phone-resend-success = Koade ferstjoerd
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Binne jo bûten sluten?
signin-recovery-phone-send-code-error-heading = Der is in probleem bard by it ferstjoeren fan in koade
signin-recovery-phone-code-verification-error-heading = Der is in probleem bard by it ferifiearjen fan jo koade.
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Probearje it letter noch ris.
signin-recovery-phone-invalid-code-error-description = De koade is ûnjildich of ferrûn.
signin-recovery-phone-invalid-code-error-link = Reserve-autentikaasjekoaden yn stee hjirfan brûke?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Mei súkses oanmeld. Der kinne beheiningen fan tapassing wêze as jo jo wersteltelefoannûmer opnij brûke.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Oanmelde mei in wersteltelefoannûmer

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Tank foar jo wachens
signin-reported-message = Us team is op ’e hichte brocht. Rapporten as dizze helpe ús ynkringers tsjin te hâlden.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Oanmelding rapportearre

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Fier befêstigingskoade <span>foar jo { -product-mozilla-account }</span> yn
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Fier binnen 5 minuten de koade yn dy’t nei <email>{ $email }</email> is ferstjoerd.
signin-token-code-input-label-v2 = Fier 6-siferige koade yn
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Befêstigje
signin-token-code-code-expired = Koade ferrûn?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Nije koade ferstjoere.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Nije koade oer { $seconds } sekonde ferstjoere
       *[other] Nije koade oer { $seconds } sekonden ferstjoere
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Befêstigingskoade nedich
signin-token-code-resend-error = Der is wat misgien. Der koe gjin nije koade ferstjoerd wurde.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Oanmelding befêstigje mei e-mailkoade

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Oanmelde
signin-totp-code-subheader-v2 = Fier twastaps-autentikaasjekoade yn
signin-totp-code-instruction-v4 = Kontrolearje jo <strong>autentikaasje-app</strong> om jo oanmelding te befêstigjen.
signin-totp-code-input-label-v4 = Fier 6-siferige koade yn
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Wêrom wurdt jo frege om te autentisearjen?
signin-totp-code-aal-banner-content = Jo hawwe twastapsautentikaasje ynsteld op jo account, mar jo hawwe noch net oanmeld mei in koade op dit apparaat.
signin-totp-code-aal-sign-out = Ofmelde op dit apparaat
signin-totp-code-aal-sign-out-error = Sorry, der is in probleem bard by it ôfmelden
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Befêstigje
signin-totp-code-other-account-link = In oar account brûke
signin-totp-code-recovery-code-link = Problemen by it ynfieren fan de koade?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Autentikaasjekoade fereaske
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Oanmelde mei autentikaasje yn twa stappen

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Dizze oanmelding autorisearje
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Kontrolearje jo e-mail op de autorisaasjekoade dy’t nei { $email } ferstjoerd is.
signin-unblock-code-input = Fier autorisaasjekoade yn
signin-unblock-submit-button = Trochgean
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Autorisaasjekoade fereaske
signin-unblock-code-incorrect-length = Autorisaasjekoade moat 8 tekens befetsje
signin-unblock-code-incorrect-format-2 = Autorisaasjekoade mei allinnich letters en/of sifers befetsje
signin-unblock-resend-code-button = Net yn Postfek YN of map mei net-winske? Opnij ferstjoere
signin-unblock-support-link = Werom bart dit?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Dizze oanmelding autorisearje

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Befêstigje jo e-mailadres
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Fier befêstigingskoade <span>foar jo { -product-mozilla-account }</span> yn
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Fier binnen 5 minuten de koade yn dy’t nei <email>{ $email }</email> is ferstjoerd.
confirm-signup-code-input-label = Fier 6-siferige koade yn
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Befêstigje
confirm-signup-code-sync-button = Begjin mei syngronisearjen
confirm-signup-code-code-expired = Koade ferrûn?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Nije koade ferstjoere pr e-mail.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Nije koade oer { $seconds } sekonde ferstjoere
       *[other] Nije koade oer { $seconds } sekonden ferstjoere
    }
confirm-signup-code-success-alert = Account mei sukses befêstige
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Befêstigingskoade is fereaske
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } probearret jo werom te stjoeren om in e-mailmasker te brûken neidat jo jo oanmeld hawwe.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Meitsje in wachtwurd oan
signup-relay-info = Der is in wachtwurd nedich om jo maskearre e-mailadressen feilich te behearen en tagong te krijen ta de befeiligingshelpmiddelen fan { -brand-mozilla }.
signup-sync-info = Syngronisearje jo wachtwurden, blêdwizers en mear, oeral wêr't jo { -brand-firefox } brûke.
signup-sync-info-with-payment = Syngronisearje jo wachtwurden, betellingsmetoaden, blêdwizers en mear, oeral wêr't jo { -brand-firefox } brûke.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-mailadres wizigje
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Jo account oanmeitsje

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Syngronisaasje is ynskeakele
signup-confirmed-sync-success-banner = { -product-mozilla-account } befêstige
signup-confirmed-sync-button = Start mei browsen
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Jo wachtwurden, betellingsmetoaden, adressen, blêdwizers, skiednis en mear, kinne oeral syngronisearre wurde wêr’t jo { -brand-firefox } brûke.
signup-confirmed-sync-description-v2 = Jo wachtwurden, adressen, blêdwizers, skiednis en mear, kinne oeral syngronisearre wurde wêr’t jo { -brand-firefox } brûke.
signup-confirmed-sync-add-device-link = Noch in apparaat tafoegje
signup-confirmed-sync-manage-sync-button = Syngronisaasje beheare
signup-confirmed-sync-set-password-success-banner = Syngronisaasjewachtwurd oanmakke
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Syngronisaasje is ynskeakele

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } moat bywurke wurde
update-firefox-description = Jo { -product-mozilla-account } makket gebrûk fan funksjes dy't net stipe wurde yn jo ferzje fan { -brand-firefox }. Download en ynstallearje de lêste ferzje fan { -brand-firefox } om troch te gean.
update-firefox-download-button = Nijste ferzje downloade
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } moat bywurke wurde
