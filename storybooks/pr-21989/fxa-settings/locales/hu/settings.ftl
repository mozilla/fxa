# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Új kód lett küldve az e-mail-címére.
resend-link-success-banner-heading = Új hivatkozás lett küldve az e-mail-címére.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Adja hozzá az { $accountsEmail } címet a névjegyei közé, a sima kézbesítés érdekében.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Vissza
button-back-title = Vissza

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Letöltés és folytatás
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Sajnos probléma merült fel a fiók-helyreállítási kulcs letöltése során.

## ButtonPasskeySignin

button-passkey-signin = Jelentkezzen be jelkulcs segítségével
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Biztonságos bejelentkezés…

## Dark mode toggle

dark-mode-toggle-light = Világos
dark-mode-toggle-dark = Sötét
dark-mode-toggle-system = Rendszer
dark-mode-toggle-label = Téma átváltása

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Letöltve
datablock-copy =
    .message = Másolva
datablock-print =
    .message = Kinyomtatva

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kód másolva
       *[other] Kódok másolva
    }
datablock-download-success =
    { $count ->
        [one] Kód letöltve
       *[other] Kódok letöltve
    }
datablock-print-success =
    { $count ->
        [one] Kód kinyomtatva
       *[other] Kódok kinyomtatva
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Másolva

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (becsült)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (becsült)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (becsült)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (becsült)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Hely ismeretlen
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } ezen: { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } ezen: { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-cím: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Szerezze be a { -brand-firefox }ot, bárhol is legyen
firefox-promo-banner-mobile-description = Szinkronizálja lapjait, könyvjelzőit és jelszavait az eszközei között. Ráadásul minden biztonságosan titkosítva marad.
firefox-promo-banner-mobile-cta = Csatlakoztasson egy eszközt
firefox-promo-banner-switch-heading = Gyors váltás. Könnyű belakás.
firefox-promo-banner-switch-description = Ha a { -brand-firefox }ra vált, akkor hozhatja a könyvjelzőit, jelszavait, előzményeit és egyebeit, így zökkenőmentesen folytathatja a böngészést.
firefox-promo-banner-switch-cta = Váltás erre: { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Lábléc
# Link to the Mozilla accounts help site
footer-help-link = Súgó
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Nyelv és téma
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Nyelv
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Téma
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Téma

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Jelszó
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Jelszó megismétlése
form-password-with-inline-criteria-signup-submit-button = Fiók létrehozása
form-password-with-inline-criteria-reset-new-password =
    .label = Új jelszó
form-password-with-inline-criteria-confirm-password =
    .label = Jelszó megerősítése
form-password-with-inline-criteria-reset-submit-button = Új jelszó létrehozása
form-password-with-inline-criteria-old-password-label =
    .label = Régi jelszó
form-password-with-inline-criteria-change-password-submit-button = Jelszó megváltoztatása
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Jelszó
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Jelszó megismétlése
form-password-with-inline-criteria-set-password-submit-button = Szinkronizálás indítása
form-password-with-inline-criteria-match-error = A jelszavak nem egyeznek
form-password-with-inline-criteria-sr-too-short-message = A jelszónak legalább 8 karakterből kell állnia.
form-password-with-inline-criteria-sr-not-email-message = A jelszó nem tartalmazhatja az e-mail-címét.
form-password-with-inline-criteria-sr-not-common-message = A jelszó nem lehet gyakran használt jelszó.
form-password-with-inline-criteria-sr-requirements-met = A megadott jelszó betartja az összes jelszókövetelményt.
form-password-with-inline-criteria-sr-passwords-match = A megadott jelszavak egyeznek.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Ez a mező kötelező

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = A folytatáshoz adja meg a { $codeLength } számjegyű kódot
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = A folytatáshoz adja meg a { $codeLength } karakteres kódot
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } fiók-helyreállítási kulcs
get-data-trio-title-backup-verification-codes = Tartalék hitelesítési kódok
get-data-trio-download-2 =
    .aria-label = Letöltés
    .title = Letöltés
get-data-trio-copy-2 =
    .aria-label = Másolás
    .title = Másolás
get-data-trio-print-2 =
    .aria-label = Nyomtatás
    .title = Nyomtatás

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Figyelmeztetés
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Figyelem
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Figyelmeztetés
authenticator-app-aria-label =
    .aria-label = Hitelesítő alkalmazás
backup-codes-icon-aria-label-v2 =
    .aria-label = Tartalék hitelesítési kódok engedélyezve
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Tartalék hitelesítési kódok letiltva
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Helyreállító SMS engedélyezve
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Helyreállító SMS letiltva
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadai zászló
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Pipa
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Sikeres
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Engedélyezve
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Jobbra mutató szimbólum
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Üzenet bezárása
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kód
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Szerkesztés
error-icon-aria-label =
    .aria-label = Hiba
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Információ
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Egyesült Államok zászlaja
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Betöltés
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Jelkulcs
hearts-broken-image-aria-label =
    .aria-label = Egy számítógép és egy mobiltelefon, mindkettőn egy összetört szív képe
hearts-verified-image-aria-label =
    .aria-label = Egy számítógép, egy mobiltelefon és egy táblagép, mindegyiken egy dobogó szívvel
signin-recovery-code-image-description =
    .aria-label = Rejtett szöveget tartalmazó dokumentum.
signin-totp-code-image-label =
    .aria-label = Egy eszköz egy rejtett 6 számjegyű kóddal.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Az illusztráció egy fiók-helyreállítási kulcsot reprezentál.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Az illusztráció egy fiók-helyreállítási kulcsot reprezentál.
password-image-aria-label =
    .aria-label = Egy jelszó beírását ábrázoló illusztráció.
lightbulb-aria-label =
    .aria-label = A tárolási tipp létrehozását jelképező illusztráció.
email-code-image-aria-label =
    .aria-label = Egy kódot tartalmazó e-mail ábrája.
recovery-phone-image-description =
    .aria-label = Mobileszköz, amely kódot kap SMS-ben.
recovery-phone-code-image-description =
    .aria-label = Mobileszközön kapott kód.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobileszköz SMS lehetőséggel
backup-authentication-codes-image-aria-label =
    .aria-label = Eszközképernyő kódokkal
sync-clouds-image-aria-label =
    .aria-label = Felhők egy szinkronizálási ikonnal
confetti-falling-image-aria-label =
    .aria-label = Animált hulló konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } ablak egy kör alakú kitűzővel, zöld pipával és „VPN” felirattal, jelezve, hogy a VPN aktív.
sync-devices-image-aria-label =
    .aria-label = Egy asztali böngészőablak és egy mobiltelefon szinkronizál, mellettük a { -brand-firefox } kabalaállata
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } logó
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ábra, amely egy sikeres jelszóváltoztatást ábrázol.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Bejelentkezett a { -brand-firefox(case: "illative") } .
inline-recovery-key-setup-create-header = Biztosítsa fiókját
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Van egy perce az adatai megvédésére?
inline-recovery-key-setup-info = Hozzon létre egy fiók-helyreállítási kulcsot, hogy helyreállítsa a szinkronizált böngészési adatait, ha elfelejtené a jelszavát.
inline-recovery-key-setup-start-button = Fiók-helyreállítási kulcs létrehozása
inline-recovery-key-setup-later-button = Tegye meg később

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Jelszó elrejtése
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Jelszó megjelenítése
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = A jelszava jelenleg látható a képernyőn.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = A jelszava jelenleg rejtett.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = A jelszava most már látható a képernyőn.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = A jelszava most már rejtett.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Válasszon országot
input-phone-number-enter-number = Adja meg a telefonszámot
input-phone-number-country-united-states = Egyesült Államok
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = A jelszó-visszaállítási hivatkozás sérült
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = A megerősítő hivatkozás sérült
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Sérült hivatkozás
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Sérült bejelentési hivatkozás
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = A hivatkozásból karakterek hiányoztak, ezt az e-mail kliense ronthatta el. Másolja be a címet körültekintően, és próbálja újra.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Új hivatkozás kérése

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Emlékszik a jelszavára?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Van jelkulcsa, vagy emlékszik a jelszavára?
# link navigates to the sign in page
remember-password-signin-link = Bejelentkezés

## Locale Toggle Component

locale-toggle-select-label = Válasszon nyelvet
locale-toggle-browser-default = Böngésző alapértelmezése
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Hibás kérés
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Hibás kérés

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Fejezze be a párosítást az alkalmazásban
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Oldal bezárása
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Koppintson az <b>alkalmazásmenüre</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Jelentkezzen be</b>, majd olvassa le a kódot
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = További tudnivalók

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Válasszon erős jelszót, melyet más oldalakon nem használt. Győződjön meg róla, hogy megfelel a biztonsági követelményeknek:
password-strength-short-instruction = Válasszon erős jelszót:
password-strength-inline-min-length = Legalább 8 karakter
password-strength-inline-not-email = Nem az Ön e-mail-címe
password-strength-inline-not-common = Nem gyakran használt jelszó
password-strength-inline-confirmed-must-match = A megerősítés egyezik az új jelszóval
password-strength-inline-passwords-match = A jelszavak egyeznek

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Az Ön telefonja. Az Ön szabályai.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Folytassa ott, ahol abbahagyta, bárhol is jár
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = A lapjai és még sok más, a telefonján készen
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = A böngésző, amelyben megbízik, a telefonján
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Ugyanaz a { -brand-firefox }. Csak más képernyőn.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Az adatvédelme nem állhat itt meg
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Tartsa meg magának a böngészése még nagyobb részét
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = A telefonjának is jót tenne a kevesebb zavaró tényező
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Vigye magával a nyugodtabb böngészés élményét
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Olvassa le a mobilalkalmazás letöltéséhez
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-kód a { -brand-firefox } mobilalkalmazás letöltéséhez. A beolvasásához irányítsa a telefonja kameráját a képernyő jobb alsó sarkára.

## Notification Promo Banner component

account-recovery-notification-cta = Létrehozás
account-recovery-notification-header-value = Ne veszítse el adatait, ha elfelejti a jelszavát
account-recovery-notification-header-description = Hozzon létre egy fiók-helyreállítási kulcsot, hogy helyreállítsa a szinkronizált böngészési adatait, ha elfelejtené a jelszavát.
recovery-phone-promo-cta = Helyreállítási telefonszám hozzáadása
recovery-phone-promo-heading = Adjon további védelmet a fiókjának egy helyreállítási telefonszámmal
recovery-phone-promo-description = Mostantól bejelentkezhet egy egyszer használatos jelszóval SMS-ben, ha nem tudja használni a kétlépcsős hitelesítő alkalmazását.
recovery-phone-promo-info-link = Tudjon meg többet a helyreállítás és a SIM-csere kockázatáról
promo-banner-dismiss-button =
    .aria-label = Banner eltüntetése

## Ready component

ready-complete-set-up-instruction = Fejezze be a beállítást az új jelszó megadásával a többi { -brand-firefox(case: "accusative") } használó eszközén.
manage-your-account-button = Saját fiók kezelése
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Most már készen áll a { $serviceName } használatára
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Most már készen áll a fiókbeállítások használatára
# Message shown when the account is ready but the user is not signed in
ready-account-ready = A fiókja elkészült!
ready-continue = Folytatás
sign-in-complete-header = Bejelentkezés megerősítve
sign-up-complete-header = Fiók megerősítve
primary-email-verified-header = Elsődleges e-mail-cím megerősítve
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Bejelentkezés megerősítve
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Fiók megerősítve
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Elsődleges e-mail-cím megerősítve

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Kulcstároló helyek:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappa egy biztonságos eszközön
flow-recovery-key-download-storage-ideas-cloud = Megbízható felhős tároló
flow-recovery-key-download-storage-ideas-print-v2 = Kinyomtatott fizikai másolat
flow-recovery-key-download-storage-ideas-pwd-manager = Jelszókezelő

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Tipp hozzáadása, amely segít megtalálni a kulcsát
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Ez a tipp segít megjegyezni, hogy hol tárolta a fiók-helyreállítási kulcsot. Meg tudjuk jeleníteni a jelszó-visszaállításkor, hogy helyreállítsuk az adatait.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Adjon meg egy tippet (nem kötelező)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Befejezés
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = A tippnek 255 karakternél rövidebbnek kell lennie.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = A tipp nem tartalmazhat nem biztonságos Unicode karaktereket. Csak betűk, számok, írásjelek és szimbólumok engedélyezettek.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Figyelmeztetés
password-reset-chevron-expanded = Figyelmeztetés összecsukása
password-reset-chevron-collapsed = Figyelmeztetés kinyitása
password-reset-warning-review-sign-in-options = Tekintse át a bejelentkezési beállításokat a böngészőadatok megtartásához
password-reset-warning-have-key = Van fiók-helyreállítási kulcsa?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Használja a jelszó helyreállítására és a böngésző adatainak megtartására
password-reset-warning-signed-in-device = Még mindig be van jelentkezve egy másik eszközön?
password-reset-warning-signed-in-device-description = A böngészési adatai elérhetők lehetnek. Állítsa vissza a jelszavát, majd jelentkezzen be az eszközön az adatai helyreállításához és a szinkronizálásához.
password-reset-warning-restore-data-link = Ismerje meg, hogyan állíthatja helyre a böngészési adatokat a bejelentkezett eszközről
password-reset-warning-new-device = Új eszközt használ, de nem éri el a régiket?
password-reset-warning-new-device-description = A jelszó visszaállítása után a { -brand-firefox }-kiszolgálók titkosított böngészési adatai nem lesznek elérhetők ezen az eszközön.

## Alert Bar

alert-bar-close-message = Üzenet bezárása

## User's avatar

avatar-your-avatar =
    .alt = Saját profilkép
avatar-default-avatar =
    .alt = Alapértelmezett profilkép

##

bento-menu-title-3 = { -brand-mozilla } termékek
bento-menu-tagline = A { -brand-mozilla } további termékei, amelyek védik a magánszféráját
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } asztali böngésző
bento-menu-firefox-mobile = { -brand-firefox } mobilböngésző
bento-menu-made-by-mozilla = A { -brand-mozilla } készítette

## Connect another device promo

connect-another-fx-mobile = Töltse le a { -brand-firefox }ot mobilra vagy táblagépre
connect-another-find-fx-mobile-2 = Keresse meg a { -brand-firefox(case: "accusative") } a { -google-play(case: "inessive") } és az { -app-store(case: "inessive") }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = A { -brand-firefox } letöltése a { -google-play(case: "elative") }
connect-another-app-store-image-3 =
    .alt = A { -brand-firefox } letöltése az { -app-store(case: "elative") }

## Connected services section

cs-heading = Kapcsolódó szolgáltatások
cs-description = Minden, amit használ, és ahová bejelentkezett.
cs-cannot-refresh =
    Sajnos probléma merült fel a kapcsolódó szolgáltatások
    frissítésekor.
cs-cannot-disconnect = A kliens nem található, a leválasztás sikertelen
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Kijelentkezett innen: { $service }
cs-refresh-button =
    .title = Kapcsolódó szolgáltatások frissítése
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Csatlakoztasson egy eszközt
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Hiányzó vagy ismétlődő elemek?
cs-disconnect-sync-heading = Leválás a Syncről

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Böngészési adatai megmaradnak a(z) <span>{ $device }</span> eszközön,
    de nem szinkronizálódnak a fiókjával.
cs-disconnect-sync-reason-3 = Mi a fő oka a(z) <span>{ $device }</span> eszköz leválasztásának?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Az eszköz:
cs-disconnect-sync-opt-suspicious = Gyanús
cs-disconnect-sync-opt-lost = Elvesztette vagy ellopták
cs-disconnect-sync-opt-old = Régi vagy lecserélte
cs-disconnect-sync-opt-duplicate = Másolat
cs-disconnect-sync-opt-not-say = Inkább nem mondja meg

##

cs-disconnect-advice-confirm = Rendben, értem
cs-disconnect-lost-advice-heading = Az elveszett vagy ellopott eszköz leválasztva
cs-disconnect-lost-advice-content-3 =
    Mivel az eszközét elvesztette vagy ellopták, ezért hogy biztonságban tartsa az információit, változtassa meg a { -product-mozilla-account }ja
    jelszavát a fiókbeállításokban. Érdemes megkeresni az eszköz gyártójának leírását az adatok távoli törléséről.
cs-disconnect-suspicious-advice-heading = Gyanús eszköz leválasztva
cs-disconnect-suspicious-advice-content-2 =
    Ha a leválasztott eszköz valóban gyanús, akkor hogy biztonságban tartsa az információt, változtassa meg a { -product-mozilla-account }ja
    jelszavát a fiókbeállításokban. Érdemes módosítania az összes, a { -brand-firefox(case: "inessive") } mentett jelszavát is, az about:logins beírásával a címsávba.
cs-sign-out-button = Kijelentkezés

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = A { -brand-firefox } beépített VPN-je

## Data collection section

dc-heading = Adatgyűjtés és -felhasználás
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } böngésző
dc-subheader-content-2 = Engedélyezés, hogy a { -product-mozilla-accounts } műszaki és interakciós adatokat küldjön a { -brand-mozilla(ending: "accented") }nak.
dc-subheader-ff-content = A { -brand-firefox } böngészője műszaki és interakciós adatai beállításainak áttekintéséhez vagy frissítéséhez nyissa meg a { -brand-firefox } beállításait, és navigáljon az Adatvédelem és biztonság oldalra.
dc-opt-out-success-2 = Sikeres leiratkozás. A { -product-mozilla-accounts } nem fog műszaki vagy interakciós adatokat küldeni a { -brand-mozilla(ending: "accented") }nak.
dc-opt-in-success-2 = Köszönjük! Ezen adatok megosztása segít nekünk a { -product-mozilla-accounts } fejlesztésében.
dc-opt-in-out-error-2 = Sajnos probléma merült fel az adatgyűjtési beállítás megváltoztatásakor
dc-learn-more = További tudnivalók

## Synced data row

dc-subheader-synced-data = Szinkronizált adatok
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = A { -brand-mozilla } kiszolgálóin tárolt szinkronizált adatok törlése. Ez nem törli automatikusan az adatokat az eszközeiről, és nem kapcsolja ki automatikusan a szinkronizálást. Hogy kezelje, hogy mi legyen szinkronizálva ezen az eszközön, <accountSettingsLink>ugorjon a Fiók és szinkronizálás</accountSettingsLink> részhez a { -brand-firefox } beállításaiban.
dc-synced-data-delete-button = Szinkronizált adatok törlése
drop-down-menu-title-2 = { -product-mozilla-account } menü
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Bejelentkezve mint
drop-down-menu-sign-out = Kijelentkezés
drop-down-menu-sign-out-error-2 = Sajnos probléma merült fel a kijelentkezésekor

## Flow Container

flow-container-back = Vissza

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = 1. / 2 lépés
delete-sync-data-confirm-pwd-heading = Biztonsági okokból adja meg újra a jelszavát
delete-sync-data-confirm-pwd-input-label = Írja be a jelszavát
delete-sync-data-confirm-pwd-submit-button = Folytatás

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = 2. / 2 lépés
delete-sync-data-heading = Törli a szinkronizált adatokat?
delete-sync-data-content = Ez a { -brand-mozilla } kiszolgálóiról törli a szinkronizált adatait, nem az eszközeiről. Ha a szinkronizálás be van kapcsolva, akkor az adatai vissza lesznek szinkronizálva a { -brand-mozilla } kiszolgálóira. A szinkronizálás folytatódik, bárhol is legyen bejelentkezve.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (ezen az eszközön)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Ismeretlen eszköz
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Jelentkezzen ki az adatszinkronizálás leállításához
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Kijelentkezés
delete-sync-data-cancel = Mégse
delete-sync-data-delete = Törlés
delete-sync-data-delete-and-sign-out = Törlés és kijelentkezés

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Biztonsági okokból adja meg újra a jelszavát
flow-recovery-key-confirm-pwd-input-label = Írja be a jelszavát
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Fiók-helyreállítási kulcs létrehozása
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Új fiók-helyreállítási kulcs létrehozása

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Fiók-helyreállítási kulcs létrehozva – Töltse le és tárolja most
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Ez a kulcs lehetővé teszi az adatok helyreállítását, ha elfelejti a jelszavát. Töltse le most, és tárolja olyan helyen, amelyre emlékezni fog – később nem fog tudni visszatérni erre az oldalra.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Folytatás letöltés nélkül

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Fiók-helyreállítási kulcs létrehozva

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Hozzon létre egy fiók-helyreállítási kulcsot arra az esetre, ha elfelejtené a jelszavát
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = A fiók-helyreállítási kulcs módosítása
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Titkosítjuk a böngészési adatokat – a jelszavakat, könyvjelzőket és egyebeket. Nagyszerű az adatvédelem szempontjából, de elvesztheti az adatait, ha elfelejti a jelszavát.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Ezért olyan fontos a fiók-helyreállítási kulcs létrehozása – felhasználhatja az adatai visszaszerzésére.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Kezdő lépések
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Mégse

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Csatlakoztassa a hitelesítő alkalmazásához
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>1. lépés:</strong> Olvassa le ezt a QR-kódot bármely hitelesítő alkalmazással, például a Duo vagy a Google Hitelesítő segítségével.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kód a kétlépcsős hitelesítés beállításához. Olvassa le, vagy válassza a „Nem tudja leolvasni a QR kódot?” lehetőséget. hogy helyette egy beállítási titkos kulcsot kapjon.
flow-setup-2fa-cant-scan-qr-button = Nem tudja leolvasni a QR-kódot?
flow-setup-2fa-manual-key-heading = Írja be a kódot kézzel
flow-setup-2fa-manual-key-instruction = <strong>1. lépés:</strong> Írja be ezt a kódot a kiválasztott hitelesítő alkalmazásban.
flow-setup-2fa-scan-qr-instead-button = Inkább leolvassa a QR-kódot?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Tudjon meg többet a hitelesítő alkalmazásokról
flow-setup-2fa-button = Folytatás
flow-setup-2fa-step-2-instruction = <strong>2. lépés:</strong> Adja meg a hitelesítő alkalmazásból származó kódot.
flow-setup-2fa-input-label = Adja meg a 6 számjegyű kódot
flow-setup-2fa-code-error = Érvénytelen vagy lejárt kód. Ellenőrizze a hitelesítő alkalmazást, és próbálja újra.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Válasszon helyreállítási módot
flow-setup-2fa-backup-choice-description = Ez lehetővé teszi, hogy bejelentkezzen, ha nem tudja elérni mobileszközét vagy hitelesítő alkalmazását.
flow-setup-2fa-backup-choice-phone-title = Helyreállítási telefonszám
flow-setup-2fa-backup-choice-phone-badge = Legkönnyebb
flow-setup-2fa-backup-choice-phone-info = Kapjon helyreállítási kódot szöveges üzenetben. Jelenleg az Amerikai Egyesült Államokban és Kanadában érhető el.
flow-setup-2fa-backup-choice-code-title = Tartalék hitelesítési kódok
flow-setup-2fa-backup-choice-code-badge = Legbiztonságosabb
flow-setup-2fa-backup-choice-code-info = Egyszeri hitelesítési kódok létrehozása és mentése.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Tudjon meg többet a helyreállításról és a SIM-csere kockázatáról

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Adjon meg egy tartalék hitelesítési kódot
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Egy kód beírásával erősítse meg, hogy elmentette a kódokat. Ezen kódok nélkül lehet, hogy nem fog tudni bejelentkezni, ha nem rendelkezik a hitelesítő alkalmazással.
flow-setup-2fa-backup-code-confirm-code-input = Adja meg a 10 karakteres kódot
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Befejezés

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Tartalék hitelesítési kódok mentése
flow-setup-2fa-backup-code-dl-save-these-codes = Tartsa ezeket egy olyan helyen, amelyre emlékezni fog. Ha nincs hozzáférése a hitelesítő alkalmazáshoz, akkor meg kell adnia egyet a bejelentkezéshez.
flow-setup-2fa-backup-code-dl-button-continue = Folytatás

##

flow-setup-2fa-inline-complete-success-banner = Kétlépcsős hitelesítés engedélyezve
flow-setup-2fa-inline-complete-success-banner-description = A csatlakoztatott eszközeinek védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra az új kétlépcsős hitelesítésével.
flow-setup-2fa-inline-complete-backup-code = Tartalék hitelesítési kódok
flow-setup-2fa-inline-complete-backup-phone = Helyreállítási telefonszám
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kód maradt
       *[other] { $count } kód maradt
    }
flow-setup-2fa-inline-complete-backup-code-description = Ez a legbiztonságosabb helyreállítási mód, ha nem tud bejelentkezni mobileszközével vagy hitelesítő alkalmazással.
flow-setup-2fa-inline-complete-backup-phone-description = Ez a legegyszerűbb helyreállítási mód, ha nem tud bejelentkezni a hitelesítő alkalmazással.
flow-setup-2fa-inline-complete-learn-more-link = Hogyan védi ez a fiókját
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Tovább erre: { $serviceName }
flow-setup-2fa-prompt-heading = Állítsa be a kétlépcsős hitelesítést
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = A(z) { $serviceName } szolgáltatáshoz be kell állítania a kétlépcsős hitelesítést, hogy biztonságban tartsa a fiókját.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Sikeresen bejelentkezett a jelkulccsal
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = A(z) { $serviceName } is kétlépcsős hitelesítést igényel a { -product-mozilla-account }jához. A beállítás után már nem lesz rá szüksége, ha jelkulccsal jelentkezik be.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = A folytatáshoz <authenticationAppsLink>ezen hitelesítő alkalmazások</authenticationAppsLink> bármelyikét használhatja.
flow-setup-2fa-prompt-continue-button = Folytatás

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Adja meg az ellenőrzőkódot
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = SMS-ben egy hatjegyű kód lett küldve a <span>{ $phoneNumber }</span> telefonszámra. Ez a kód 5 perc után lejár.
flow-setup-phone-confirm-code-input-label = Adja meg a 6 számjegyű kódot
flow-setup-phone-confirm-code-button = Megerősítés
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = A kód lejárt?
flow-setup-phone-confirm-code-resend-code-button = Kód újraküldése
flow-setup-phone-confirm-code-resend-code-success = Kód elküldve
flow-setup-phone-confirm-code-success-message-v2 = Helyreállítási telefonszám hozzáadva
flow-change-phone-confirm-code-success-message = A helyreállítási telefonszám megváltozott
flow-setup-phone-submit-number-heading = Ellenőrizze a telefonszámát
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Kapni fog egy SMS-t a { -brand-mozilla(ending: "accented") }tól, amely egy kódot tartalmaz a száma ellenőrzéséhez. Ne ossza meg ezt a kódot másokkal.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = A helyreállítási telefonszám csak az Egyesült Államokban és Kanadában érhető el. A VoIP számok és a telefonmaszkok nem ajánlottak.
flow-setup-phone-submit-number-legal = A telefonszám megadásával beleegyezik, hogy tároljuk, de csak fiók-ellenőrzési SMS-eket küldhetünk. Üzenet- és adatforgalmi költségek merülhetnek fel.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Kód küldése

## HeaderLockup component, the header in account settings

header-menu-open = Menü bezárása
header-menu-closed = Webhely navigációs menü
header-back-to-top-link =
    .title = Vissza a tetejére
header-back-to-settings-link =
    .title = Vissza a(z) { -product-mozilla-account } beállításaihoz
header-title-2 = { -product-mozilla-account }
header-help = Súgó

## Linked Accounts section

la-heading = Összekapcsolt fiókok
la-description = A következő fiókokhoz való hozzáférést engedélyezte.
la-unlink-button = Leválasztás
la-unlink-account-button = Leválasztás
la-set-password-button = Jelszó beállítása
la-unlink-heading = Leválasztás egy harmadik féltől származó fiókról
la-unlink-content-3 = Biztos, hogy leválasztja a fiókját? A fiók leválasztásával nem jelentkezik ki automatikusan a kapcsolódó szolgáltatásokból. Ehhez kézileg kell kijelentkeznie a Kapcsolódó szolgáltatások szakaszban.
la-unlink-content-4 = A fiók leválasztása előtt meg kell adnia egy jelszót. Jelszó nélkül a fiók leválasztása után nincs lehetősége bejelentkezni.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Bezárás
modal-cancel-button = Mégse
modal-default-confirm-button = Megerősítés

## ModalMfaProtected

modal-mfa-protected-title = Adja meg a megerősítő kódot
modal-mfa-protected-subtitle = Segítsen nekünk megbizonyosodni arról, hogy megváltoztattuk-e a fiókadatait
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Adja meg a(z) <email>{ $email }</email> címre küldött kódot { $expirationTime } percen belül.
       *[other] Adja meg a(z) <email>{ $email }</email> címre küldött kódot { $expirationTime } percen belül.
    }
modal-mfa-protected-input-label = Adja meg a 6 számjegyű kódot
modal-mfa-protected-cancel-button = Mégse
modal-mfa-protected-confirm-button = Megerősítés
modal-mfa-protected-code-expired = A kód lejárt?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Új kód elküldése e-mailben.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Az eszköz órája nincs megfelelően beállítva. Javítsa az eszköz dátumát és idejét, majd próbálja újra.

## Modal Verify Session

mvs-verify-your-email-2 = Erősítse meg az e-mail-címét
mvs-enter-verification-code-2 = Adja meg a megerősítő kódját
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött megerősítő kódot.
msv-cancel-button = Mégse
msv-submit-button-2 = Megerősítés

## Settings Nav

nav-settings = Beállítások
nav-profile = Profil
nav-security = Biztonság
nav-connected-services = Kapcsolódó szolgáltatások
nav-data-collection = Adatgyűjtés és -felhasználás
nav-paid-subs = Előfizetések
nav-email-prefs = E-mail-beállítások

## Page2faChange

page-2fa-change-title = Kétlépcsős hitelesítés módosítása
page-2fa-change-success = A kétlépcsős hitelesítés frissítve lett
page-2fa-change-success-additional-message = A csatlakoztatott eszközeinek védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra az új kétlépcsős hitelesítésével.
page-2fa-change-totpinfo-error = Hiba történt a kétlépcsős hitelesítő alkalmazás cseréjekor. Próbálja újra később.
page-2fa-change-qr-instruction = <strong>1. lépés:</strong> Olvassa le ezt a QR-kódot bármely hitelesítő alkalmazással, például a Duo vagy a Google Hitelesítő segítségével. Ez egy új kapcsolatot hoz létre, a régi kapcsolatok nem fognak működni.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Tartalék hitelesítési kódok
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Hiba történt a tartalék hitelesítési kódok cseréje során
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Hiba történt a tartalék hitelesítési kódok létrehozásakor
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = A tartalék hitelesítési kódok frissítve
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Tartalék hitelesítési kódok létrehozva
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Tartsa ezeket egy olyan helyen, amelyre emlékezni fog. A régi kódok le lesznek cserélve a következő lépés befejezése után.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Erősítse meg a kódok elmentését az egyik beírásával. A lépés befejeztével a régi tartalék hitelesítési kódok le lesznek tiltva.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Érvénytelen tartalék hitelesítési kód

## Page2faSetup

page-2fa-setup-title = Kétlépcsős hitelesítés
page-2fa-setup-totpinfo-error = Hiba történt a kétlépcsős hitelesítés beállításakor. Próbálja újra később.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Ez a kód nem helyes. Próbálja újra.
page-2fa-setup-success = A kétlépcsős hitelesítés engedélyezve lett
page-2fa-setup-success-additional-message = Az összes csatlakoztatott eszközének védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra a kétlépcsős hitelesítéssel.

## Avatar change page

avatar-page-title =
    .title = Profilkép
avatar-page-add-photo = Fénykép hozzáadása
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fénykép készítése
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Fénykép eltávolítása
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Fénykép újbóli elkészítése
avatar-page-cancel-button = Mégse
avatar-page-save-button = Mentés
avatar-page-saving-button = Mentés…
avatar-page-zoom-out-button =
    .title = Kicsinyítés
avatar-page-zoom-in-button =
    .title = Nagyítás
avatar-page-rotate-button =
    .title = Forgatás
avatar-page-camera-error = A kamera nem készíthető elő
avatar-page-new-avatar =
    .alt = új profilkép
avatar-page-file-upload-error-3 = Hiba történt a profilkép feltöltésekor
avatar-page-delete-error-3 = Hiba történt a profilkép törlésekor
avatar-page-image-too-large-error-2 = A képfájl mérete túl nagy a feltöltéshez

## Password change page

pw-change-header =
    .title = Jelszó módosítása
pw-8-chars = Legalább 8 karakter
pw-not-email = Nem az Ön e-mail-címe
pw-change-must-match = Az új jelszó megegyezik a megerősítő szöveggel
pw-commonly-used = Nem gyakran használt jelszó
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Maradjon biztonságban – ne használja újra a jelszavakat. Nézzen meg további tippeket az <linkExternal>erős jelszavak létrehozásához</linkExternal>.
pw-change-cancel-button = Mégse
pw-change-save-button = Mentés
pw-change-forgot-password-link = Elfelejtette a jelszót?
pw-change-current-password =
    .label = Írja be a jelenlegi jelszavát
pw-change-new-password =
    .label = Írja be az új jelszót
pw-change-confirm-password =
    .label = Erősítse meg az új jelszót
pw-change-success-alert-2 = Jelszó frissítve

## Password create page

pw-create-header =
    .title = Jelszó létrehozása
pw-create-success-alert-2 = Jelszó megadva
pw-create-error-2 = Sajnos probléma merült fel a jelszó megadásakor

## Delete account page

delete-account-header =
    .title = Fiók törlése
delete-account-step-1-2 = 1. / 2. lépés
delete-account-step-2-2 = 2. / 2. lépés
delete-account-confirm-title-4 = Előfordulhat, hogy a { -product-mozilla-account }ját a következő { -brand-mozilla } termékekhez vagy szolgáltatásokhoz kapcsolta, amelyek segítségével biztonságban lehet és hatékonyabb lehet az interneten:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = A { -brand-firefox } adatainak szinkronizálása
delete-account-product-firefox-addons = { -brand-firefox } Kiegészítők
delete-account-acknowledge = Erősítse meg ezt a fiókja a törlésével:
delete-account-chk-box-1-v4 =
    .label = Az összes előfizetése lemondásra kerül
delete-account-chk-box-2 =
    .label = Elveszítheti a { -brand-mozilla } termékekben elmentett információkat és szolgáltatásokat
delete-account-chk-box-3 =
    .label = Az ezzel az e-mail címmel történő újraaktiválás nem biztos, hogy visszaállítja a mentett információit
delete-account-chk-box-4 =
    .label = Az addons.mozilla.org-on közzétett kiegészítők és témák törölve lesznek
delete-account-continue-button = Folytatás
delete-account-delete-button-passwordless = Fiók törlése
delete-account-password-input =
    .label = Adja meg a jelszót
delete-account-cancel-button = Mégse
delete-account-delete-button-2 = Törlés

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Szinkronizált adatok törlése
delete-sync-data-back-button-title = Vissza a beállításokhoz
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Az adatok vissza lesznek szinkronizálva onnan, ahol még be van jelentkezve.
delete-sync-data-error = Nem tudtuk törölni a szinkronizált adatait a { -brand-mozilla } kiszolgálóiról. Próbálja újra később.
delete-sync-data-sign-out-error = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Néhány eszközről nem tudtuk kijelentkeztetni. Próbálja újra később.

## Display name page

display-name-page-title =
    .title = Megjelenő név
display-name-input =
    .label = Írja be a megjelenő nevet
submit-display-name = Mentés
cancel-display-name = Mégse
display-name-update-error-2 = Hiba történt a megjelenő név frissítésekor
display-name-success-alert-2 = A megjelenő név frissítve

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Jelkulcs létrehozása…
page-passkey-add-follow-prompts = Kövesse az eszközén megjelenő utasításokat.
page-passkey-add-cancel = Mégse

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Jelkulcs létrehozva
page-passkey-add-error-system-v2 = Hiba történt a jelkulcs létrehozásakor. Próbálja újra később.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Legutóbbi fióktevékenység
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Több megjelenítése
recent-activity-account-create-v2 = Fiók létrehozva
recent-activity-account-disable-v2 = Fiók letiltva
recent-activity-account-enable-v2 = Fiók engedélyezve
recent-activity-account-login-v2 = Fiókbejelentkezés kezdeményezve
recent-activity-account-reset-v2 = Jelszó-visszaállítás kezdeményezve
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Az e-mail visszapattanások törölve
recent-activity-account-login-failure = A fiók bejelentkezési kísérlete sikertelen
recent-activity-account-two-factor-added = Kétlépcsős hitelesítés engedélyezve
recent-activity-account-two-factor-requested = Kétlépcsős hitelesítés kérve
recent-activity-account-two-factor-failure = Kétlépcsős hitelesítés sikertelen
recent-activity-account-two-factor-success = Kétlépcsős hitelesítés sikeres
recent-activity-account-two-factor-removed = Kétlépcsős hitelesítés eltávolítva
recent-activity-account-password-reset-requested = A fiók jelszó-visszaállítást kért
recent-activity-account-password-reset-success = A fiókjelszó visszaállítása sikeres
recent-activity-account-recovery-key-added = Fiók-helyreállítási kulcs engedélyezve
recent-activity-account-recovery-key-verification-failure = A fiók-helyreállítási kulcs ellenőrzése sikertelen
recent-activity-account-recovery-key-verification-success = A fiók-helyreállítási kulcs ellenőrzése sikeres
recent-activity-account-recovery-key-removed = Fiók-helyreállítási kulcs eltávolítva
recent-activity-account-password-added = Új jelszó hozzáadva
recent-activity-account-password-changed = A jelszó megváltozott
recent-activity-account-secondary-email-added = Másodlagos e-mail-cím hozzáadva
recent-activity-account-secondary-email-removed = Másodlagos e-mail-cím eltávolítva
recent-activity-account-emails-swapped = Elsődleges és másodlagos e-mail címek felcserélve
recent-activity-session-destroy = Kijelentkezett a munkamenetből
recent-activity-account-recovery-phone-send-code = Helyreállítási telefonszám elküldve
recent-activity-account-recovery-phone-setup-complete = Helyreállítási telefonszám beállítása befejezve
recent-activity-account-recovery-phone-signin-complete = Bejelentkezés a helyreállítási telefonszámmal befejezve
recent-activity-account-recovery-phone-signin-failed = Nem sikerült bejelentkezni a helyreállítási telefonszámmal
recent-activity-account-recovery-phone-removed = Helyreállítási telefonszám eltávolítva
recent-activity-account-recovery-codes-replaced = Helyreállítási kódok lecserélve
recent-activity-account-recovery-codes-created = Helyreállítási kódok létrehozva
recent-activity-account-recovery-codes-signin-complete = Bejelentkezés a helyreállítási kódokkal befejezve
recent-activity-password-reset-otp-sent = Jelszó-visszaállítási megerősítő kód elküldve
recent-activity-password-reset-otp-verified = Jelszó-visszaállítási megerősítő kód ellenőrizve
recent-activity-must-reset-password = Jelszó-visszaállítás szükséges
recent-activity-account-recovery-phone-replace-complete = Helyreállítási telefonszám lecserélve
recent-activity-account-recovery-phone-replace-failure = A helyreállítási telefonszámcseréje nem sikerült
recent-activity-account-two-factor-replace-success = Kétlépcsős hitelesítés lecserélve
recent-activity-account-two-factor-replace-failure = A kétlépcsős hitelesítés cseréje sikertelen
recent-activity-account-recovery-phone-setup-failed = A helyreállítási telefonszám beállítása sikertelen
recent-activity-account-recovery-phone-reset-password-complete = Helyreállítási telefonszámmal történő jelszó-visszaállítás befejezve
recent-activity-account-recovery-phone-reset-password-failed = Helyreállítási telefonszámmal történő jelszó-visszaállítás sikertelen
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Fiókmódosítási engedély kérve
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Fiókmódosítás engedélyezve
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = A fiókmódosítás engedélyezése sikertelen
recent-activity-account-passkey-registration-success = Jelkulcs hozzáadva
recent-activity-account-passkey-registration-failure = A jelkulcs regisztrációja sikertelen
recent-activity-account-passkey-removed = Jelkulcs eltávolítva
recent-activity-account-passkey-authentication-success = Jelkulccsal történő bejelentkezés befejezve
recent-activity-account-passkey-authentication-failure = Nem sikerült bejelentkezni a jelkulccsal
recent-activity-account-passwordless-login-otp-sent = Jelszó nélküli bejelentkezési kód elküldve
recent-activity-account-passwordless-login-otp-failed = A jelszó nélküli bejelentkezési kóddal történő bejelentkezés sikertelen
recent-activity-account-passwordless-login-otp-verified = Jelszó nélküli bejelentkezési kód ellenőrizve
recent-activity-account-passwordless-registration-complete = Jelszó nélküli fiókregisztráció befejezve
recent-activity-account-recovery-codes-set = Helyreállítási kódok beállítva
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = A jelkulcs engedélyezve a szinkronizáláshoz
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = A jelkulcsos szinkronizálás beállítása sikertelen
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = A jelkulcs-szinkronizálás hozzáférése eltávolítva
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Nem sikerült a jelkulcs-szinkronizálási hozzáférés eltávolítása
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = A jelkulcsos szinkronizálás hozzáférése eltávolítva a jelszó-visszaállítás után
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Egyéb fióktevékenység

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Fiók-helyreállítási kulcs
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Vissza a beállításokhoz

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Helyreállítási telefonszám eltávolítása
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Ez eltávolítja a(z) <strong>{ $formattedFullPhoneNumber }</strong> telefonszámot helyreállítási telefonszámként.
settings-recovery-phone-remove-recommend = Javasoljuk, hogy tartsa meg ezt a módszert, mert könnyebb, mint a tartalék hitelesítési kódok elmentése.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Ha törli, győződjön meg róla, hogy megvannak-e még az elmentett tartalék hitelesítési kódjai. <linkExternal>Helyreállítási módok összehasonlítása</linkExternal>
settings-recovery-phone-remove-button = Telefonszám eltávolítása
settings-recovery-phone-remove-cancel = Mégse
settings-recovery-phone-remove-success = Helyreállítási telefonszám eltávolítva

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Helyreállítási telefonszám hozzáadása
page-change-recovery-phone = Helyreállítási telefonszám módosítása
page-setup-recovery-phone-back-button-title = Vissza a beállításokhoz
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefonszám módosítása

## Add secondary email page

add-secondary-email-step-1 = 1. / 2. lépés
add-secondary-email-error-2 = Hiba történt az e-mail létrehozásakor
add-secondary-email-page-title =
    .title = Másodlagos e-mail
add-secondary-email-enter-address =
    .label = Adja meg az e-mail-címet
add-secondary-email-cancel-button = Mégse
add-secondary-email-save-button = Mentés
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Az e-mail-maszkok nem használhatók másodlagos e-mail-címként

## Verify secondary email page

add-secondary-email-step-2 = 2. / 2. lépés
verify-secondary-email-page-title =
    .title = Másodlagos e-mail
verify-secondary-email-verification-code-2 =
    .label = Adja meg a megerősítő kódját
verify-secondary-email-cancel-button = Mégse
verify-secondary-email-verify-button-2 = Megerősítés
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Adja meg 5 percen belül a(z) <strong>{ $email }</strong> címre küldött megerősítő kódot.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = A(z) { $email } sikeresen hozzáadva
verify-secondary-email-resend-code-button = Megerősítő kód újraküldése

##

# Link to delete account on main Settings page
delete-account-link = Fiók törlése
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Sikeresen bejelentkezett. A { -product-mozilla-account }ja és adatai aktívak maradnak.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Találja meg, hol kerülnek ki a személyes adatai, és vegye kezébe az irányítást
# Links out to the Monitor site
product-promo-monitor-cta = Ingyenes vizsgálat kérése
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Fedezze fel az anonim böngészés és védelem további rétegét.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short } beszerzése

## Profile section

profile-heading = Profil
profile-picture =
    .header = Kép
profile-display-name =
    .header = Megjelenő név
profile-primary-email =
    .header = Elsődleges e-mail

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = { $currentStep }. / { $numberOfSteps } lépés.

## Security section of Setting

security-heading = Biztonság
security-password =
    .header = Jelszó
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Létrehozva: { $date }
security-not-set = Nincs beállítva
security-action-create = Létrehozás
security-set-password = Állítson be jelszót a szinkronizáláshoz és bizonyos fiókbiztonsági funkciók használatához.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Legutóbbi fióktevékenységek megtekintése
signout-sync-header = A munkamenet lejárt
signout-sync-session-expired = Elnézést, hiba történt. Jelentkezzen ki a böngésző menüjéből, és próbálja újra.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = A munkamenet lejárt

## SubRow component

tfa-row-backup-codes-title = Tartalék hitelesítési kódok
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Nem érhetők el kódok
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kód maradt
       *[other] { $numCodesAvailable } kód maradt
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Új kódok létrehozása
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Hozzáadás
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Ez a legbiztonságosabb helyreállítási mód, ha nem tudja használni a mobileszközét vagy a hitelesítő alkalmazást.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Helyreállítási telefonszám
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nincs telefonszám hozzáadva
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Módosítás
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Hozzáadás
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Eltávolítás
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Helyreállítási telefonszám eltávolítása
tfa-row-backup-phone-delete-restriction-v2 = Ha el akarja távolítani a helyreállítási telefonszámát, adjon hozzá tartalék hitelesítési kódokat vagy először kapcsolja ki a kétlépcsős hitelesítést, hogy elkerülje azt, hogy kizárja magát a fiókjából.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Ez a legkönnyebb helyreállítási mód, ha nem tudja használni a hitelesítő alkalmazást.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Tudjon meg többet a SIM-csere kockázatáról
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Létrehozva: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Utoljára használva: { $lastUsedDate }
passkey-sub-row-delete-title = Jelkulcs törlése
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } törlése
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Eltávolítás
passkey-delete-modal-heading = Törli a jelkulcsot?
passkey-delete-modal-content-v3 = Ez a jelkulcs el lesz távolítva a fiókjából. Be kell jelentkeznie egy jelszóval, egy másik jelkulccsal vagy egy összekapcsolt fiókkal.
passkey-delete-modal-cancel-button = Mégse
passkey-delete-modal-confirm-button = Jelkulcs törlése
passkey-delete-success = Jelkulcs törölve
passkey-delete-error = Hiba történt a jelkulcs törlésekor. Próbálja újra néhány perc múlva.
passkey-sub-row-rename-title = Jelkulcs átnevezése
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } átnevezése
passkey-rename-modal-heading = Jelkulcs átnevezése
passkey-rename-modal-description = Adjon meg egy új nevet ennek a jelkulcsnak.
passkey-rename-input-label = Jelkulcs neve
passkey-rename-save-button = Mentés
passkey-rename-cancel-button = Mégse
passkey-rename-error-empty = Adjon meg egy nevet ennek a jelkulcsnak
passkey-rename-error-too-long = A névnek 256 karakternél rövidebbnek kell lennie.
passkey-rename-error-invalid = Csak betűk, számok, írásjelek és szimbólumok engedélyezettek.
passkey-rename-error-duplicate = Már létezik ilyen nevű jelkulcs
passkey-rename-success = Jelszó átnevezve
passkey-rename-error = Hiba történt a jelkulcs átnevezésekor. Próbálja újra néhány perc múlva.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Kikapcsolás
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Bekapcsolás
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Beküldés…
switch-is-on = be
switch-is-off = ki

## Sub-section row Defaults

row-defaults-action-add = Hozzáadás
row-defaults-action-change = Módosítás
row-defaults-action-disable = Letiltás
row-defaults-status = Nincs

## UnitRowPasskey

passkey-row-header = Jelkulcsok
passkey-row-enabled = Engedélyezve
passkey-row-not-set = Nincs beállítva
passkey-row-action-create = Létrehozás
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Jelkulcs létrehozása
passkey-row-description = Tegye könnyebbé és biztonságosabbá a bejelentkezést a telefonjával vagy más támogatott eszközével, hogy belépjen a fiókjába.
# External link to a support article about passkeys.
passkey-row-info-link-2 = További tudnivalók
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Használta mind a(z) { $count } jelkulcsot. Töröljön egy jelkulcsot, hogy újat hozhasson létre.
       *[other] Használta mind a(z) { $count } jelkulcsot. Töröljön egy jelkulcsot, hogy újat hozhasson létre.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Elérte a jelkulcsok maximális számát.

## Account recovery key sub-section on main Settings page

rk-header-1 = Fiók-helyreállítási kulcs
rk-enabled = Engedélyezve
rk-not-set = Nincs beállítva
rk-action-create = Létrehozás
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Módosítás
rk-action-remove = Eltávolítás
rk-key-removed-2 = Fiók-helyreállítási kulcs eltávolítva
rk-cannot-remove-key = A fiók-helyreállítási kulcsot nem sikerült eltávolítani.
rk-refresh-key-1 = Fiók-helyreállítási kulcs frissítése
rk-content-explain = Állítsa vissza adatait, ha elfelejtette jelszavát.
rk-cannot-verify-session-4 = Sajnos probléma merült fel a munkamenet megerősítésekor
rk-remove-modal-heading-1 = Eltávolítja a fiók-helyreállítási kulcsot?
rk-remove-modal-content-1 =
    Ha visszaállítja jelszavát, akkor nem fogja tudni használni
    a fiók-helyreállítási kulcsot az adatai eléréséhez. Ezt a műveletet nem lehet visszavonni.
rk-remove-error-2 = A fiók-helyreállítási kulcsot nem sikerült eltávolítani
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Fiók-helyreállítási kulcs törlése

## Secondary email sub-section on main Settings page

se-heading = Másodlagos e-mail
    .header = Másodlagos e-mail
se-cannot-refresh-email = Sajnos probléma merült fel az e-mail frissítésekor.
se-cannot-resend-code-3 = Sajnos probléma merült fel a megerősítő kód újraküldésekor
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = A(z) { $email } az elsődleges e-mail-címe
se-set-primary-error-2 = Sajnos probléma merült fel az elsődleges e-mail-cím megváltoztatásakor
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = A(z) { $email } sikeresen törölve
se-delete-email-error-2 = Sajnos probléma merült fel az e-mail-cím törlésekor
se-verify-session-3 = A művelet végrehajtásához meg kell erősítenie a jelenlegi munkamenetet
se-verify-session-error-3 = Sajnos probléma merült fel a munkamenet megerősítésekor
# Button to remove the secondary email
se-remove-email =
    .title = E-mail-cím eltávolítása
# Button to refresh secondary email status
se-refresh-email =
    .title = E-mail-cím frissítése
se-unverified-2 = nem megerősített
se-resend-code-2 =
    Megerősítés szükséges. <button>Küldje újra a megerősítő kódot</button>,
    ha nincs a beérkezett levelek vagy a levélszemét mappában.
# Button to make secondary email the primary
se-make-primary = Elsődlegessé tétel
se-default-content = Érje el a fiókját, ha nem tud bejelentkezni az elsődleges e-mail-fiókjába.
se-content-note-1 =
    Megjegyzés: a másodlagos e-mail-címe nem fogja visszaállítani az
    adatait – ahhoz <a>fiók-helyreállítási kulcs</a> szükséges.
# Default value for the secondary email
se-secondary-email-none = Nincs

## Two Step Auth sub-section on Settings main page

tfa-row-header = Kétlépcsős hitelesítés
tfa-row-enabled = Engedélyezve
tfa-row-disabled-status = Letiltva
tfa-row-action-add = Hozzáadás
tfa-row-action-disable = Letiltás
tfa-row-action-change = Módosítás
tfa-row-button-refresh =
    .title = Kétlépcsős hitelesítés frissítése
tfa-row-cannot-refresh =
    Sajnos probléma merült fel a kétlépéses hitelesítés
    frissítésekor.
tfa-row-enabled-description = Fiókját kétlépcsős hitelesítés védi. Meg kell adnia egy egyszer használatos jelkódot a hitelesítő alkalmazásból, amikor bejelentkezik a { -product-mozilla-account }jába.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Hogyan védi ez a fiókját
tfa-row-disabled-description-v2 = Segítsen biztonságban tartani fiókját azzal, hogy a bejelentkezés második lépéseként egy harmadik féltől származó hitelesítő alkalmazást használ.
tfa-row-cannot-verify-session-4 = Sajnos probléma merült fel a munkamenet megerősítésekor
tfa-row-disable-modal-heading = Letiltja a kétlépcsős hitelesítést?
tfa-row-disable-modal-confirm = Letiltás
tfa-row-disable-modal-explain-1 =
    Ezt a műveletet nem fogja tudni visszavonni. Arra is van
    lehetősége, hogy <linkExternal>lecserélje a tartalék hitelesítési kódjait</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Kétlépcsős hitelesítés letiltva
tfa-row-cannot-disable-2 = A kétlépcsős hitelesítést nem lehetett letiltani
tfa-row-verify-session-info = A kétlépcsős hitelesítés beállításához meg kell erősítenie a jelenlegi munkamenetet

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = A továbblépéssel elfogadja a következőket:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Szolgáltatási feltételek</termsLink> és <privacyLink>Adatvédelmi nyilatkozat</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts }: <mozillaAccountsTos>Szolgáltatási feltételek</mozillaAccountsTos> és<mozillaAccountsPrivacy>Adatvédelmi nyilatkozat</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = A folytatással elfogadja a <mozillaAccountsTos>Szolgáltatási feltételeket</mozillaAccountsTos> és az <mozillaAccountsPrivacy>Adatvédelmi nyilatkozatot</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Vagy
continue-with-google-button = Folytatás a { -brand-google }-lel
continue-with-apple-button = Folytatás az { -brand-apple }-lel

## Auth-server based errors that originate from backend service

auth-error-102 = Ismeretlen fiók
auth-error-103 = Helytelen jelszó
auth-error-105-2 = Érvénytelen megerősítő kód!
auth-error-110 = Érvénytelen token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Túl sokszor próbálkozott. Próbálja újra később.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Túl sokszor próbálkozott. Próbálja újra { $retryAfter }.
auth-error-125 = A kérés biztonsági okokból blokkolva lett
auth-error-129-2 = Érvénytelen telefonszámot adott meg. Ellenőrizze, és próbálja újra.
auth-error-138-2 = Meg nem erősített munkamenet
auth-error-139 = A másodlagos e-mail-címnek különböznie kell a fiók e-mail-címétől
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Ezt az e-mail-címet egy másik fiók foglalta le. Próbálja újra később, vagy adjon meg egy másik e-mail-címet.
auth-error-155 = A TOTP token nem található
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Nem található tartalék hitelesítési kód
auth-error-159 = Érvénytelen fiók-helyreállítási kulcs
auth-error-183-2 = Érvénytelen vagy lejárt megerősítő kód
auth-error-202 = A funkció nem engedélyezett
auth-error-203 = A rendszer nem érhető el, próbálja újra később
auth-error-206 = Nem hozható létre jelszó, mert már be van állítva egy
auth-error-214 = A helyreállítási telefonszám már létezik
auth-error-215 = A helyreállítási telefonszám nem létezik
auth-error-216 = Az SMS-ek korlátja elérve
auth-error-218 = Nem távolítható el a helyreállítási telefonszám, hiányoznak a tartalék hitelesítési kódok.
auth-error-219 = Ez a telefonszám túl sok fiókkal lett regisztrálva. Próbálkozzon egy másik számmal.
auth-error-224 = A jelkulcs nem található
auth-error-225 = A jelkulcs már regisztrálva van
auth-error-226 = A jelkulcsok korlátja elérve
auth-error-227 = A jelkulcsos hitelesítés sikertelen
auth-error-228 = A jelkulcs regisztrációja sikertelen
auth-error-233 = Jelkulcs létrehozásához állítson be képernyőzárat, PIN-kódot, ujjlenyomat- vagy arcfelismerést az eszközén, vagy egy biztonsági kulcsot. Ezután próbálja újra.
auth-error-238 = A jelkulcs kihívása sikertelen
auth-error-239 = Sajnáljuk, nem tudtuk törölni a fiókját. Próbálja újra, vagy lépjen kapcsolatba az ügyfélszolgálattal, ha a probléma továbbra is fennáll.
auth-error-240 = Ez a fiók le lett tiltva
auth-error-999 = Nem várt hiba
auth-error-1001 = Bejelentkezési kísérlet megszakítva
auth-error-1002 = A munkamenet lejárt. Jelentkezzen be a folytatáshoz.
auth-error-1003 = A helyi tároló vagy a sütik továbbra is le vannak tiltva
auth-error-1008 = Az új jelszónak különbözőnek kell lennie
auth-error-1010 = Érvényes jelszó szükséges
auth-error-1011 = Érvényes e-mail-cím szükséges
auth-error-1018 = A megerősítő e-mail visszapattant. Talán elgépelte az e-mail-címét?
auth-error-1020 = Elírta az e-mail-címet? A firefox.com nem érvényes levelezőszolgáltatás.
auth-error-1031 = A regisztrációhoz meg kell adnia az életkorát
auth-error-1032 = A regisztrációhoz érvényes életkort kell megadnia
auth-error-1054 = Érvénytelen kétlépcsős hitelesítési kód
auth-error-1056 = Érvénytelen tartalék hitelesítési kód
auth-error-1062 = Érvénytelen átirányítás
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Elírta az e-mail-címet? A(z) { $domain } nem érvényes levelezőszolgáltatás.
auth-error-1066 = Az e-mail-maszkok nem használhatók fiók létrehozásához.
auth-error-1067 = Elírta az e-mail-címet?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = { $lastFourPhoneNumber } végű szám
oauth-error-1000 = Hiba történt. Zárja be ezt a lapot, és próbálja újra.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = A jelkulcs beállítása sikertelen vagy nem érhető el. Próbálja újra, vagy válasszon másik módszert.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Vagy az eszköz már regisztrálva lett, vagy a telepítési folyamat megszakításra került.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = A jelkulcsbeállítás meg lett szakítva. Próbálja újra.
passkey-registration-canceled-v2 = A jelkulcsbeállítás túllépte az időkorlátot vagy meg lett szakítva.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = További tudnivalók
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = A böngészője vagy az eszköze nem támogatja a jelkulcsokat.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = További tudnivalók
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = A jelkulcs beállítása nem fejezhető be. Próbálkozzon másik módszerrel vagy eszközzel.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = További tudnivalók
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Ezen az oldalon nem állíthatók be jelkulcsok. Használja a biztonságos webhelyet, és próbálja újra.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Ez a jelkulcs már regisztrálva van. Használja a bejelentkezéshez, vagy adjon hozzá másik jelkulcsot.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nem tudtuk elérni a hitelesítőt. Próbálja újra, vagy válasszon másik módszert.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Próbálkozzon másik módszerrel vagy eszközzel.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = A jelkulcs beállítása sikertelen. Próbálja újra, vagy válasszon másik módszert.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Nem sikerült jelkulccsal bejelentkezni
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Próbálja újra, vagy használjon másik bejelentkezési lehetőséget.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Jelkulcsok használata
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = A jelkulccsal történő bejelentkezés sikertelen vagy nem érhető el. Próbálja újra, vagy válasszon másik módszert.
# User already registered a device
passkey-authentication-error-not-allowed-existing = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Próbálja újra, vagy válasszon másik módszert.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = A jelkulcskérés túllépte az időkorlátot. Próbálja újra.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = A jelkulcsos bejelentkezés túllépte az időkorlátot. Próbálja újra.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = A böngészője vagy az eszköze nem támogatja a jelkulcsokat.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Ezen az oldalon nem használhatók jelkulcsok. Ellenőrizze, hogy a megfelelő biztonságos webhelyen jár-e, és próbálja újra.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Hiba történt a jelkulcsával. Próbálja újra, vagy használjon másik bejelentkezési módszert.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nem tudtuk elérni a hitelesítőt. Próbálja újra, vagy használjon másik bejelentkezési módszert.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Hiba történt. Próbálja újra, vagy válasszon másik bejelentkezési módszert.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = A jelkulcs nem ismerhető fel. Használjon másik bejelentkezési módot.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Bejelentkezett a { -brand-firefox(case: "illative") }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-mail-cím megerősítve
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Bejelentkezés megerősítve
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Jelentkezzen be ebbe a { -brand-firefox(case: "illative") } a beállítás befejezéséhez
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Bejelentkezés
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Még ad hozzá eszközöket? Jelentkezzen be a { -brand-firefox(case: "illative") } egy másik eszközről a beállítás befejezéséhez
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Jelentkezzen be a { -brand-firefox(case: "illative") } egy másik eszközről a beállítás befejezéséhez
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Szeretné átvinni lapjait, könyvjelzőit és jelszavait egy másik eszközre?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Másik eszköz csatlakoztatása
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Most nem
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Jelentkezzen be a { -brand-firefox } for Androidba a beállítás befejezéséhez
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Jelentkezzen be a { -brand-firefox } for iOS-be a beállítás befejezéséhez
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Másik eszköz csatlakoztatása

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Helyi tároló és sütik szükségesek
cookies-disabled-enable-prompt-2 = Kérjük, engedélyezze a sütiket és a helyi tárolást a böngészőjében, hogy elérje a { -product-mozilla-account }ját. Ezzel lehetővé válik olyan funkciók, mint az adatok megjegyzése a munkamenetek között.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Újrapróbálkozás
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = További tudnivalók
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Sütik és helyi tárhely szükséges

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Jelentkezzen be vagy hozzon létre egy fiókot
index-header = Adja meg az e-mail-címét
index-sync-header = Tovább a { -product-mozilla-account }jához
index-sync-subheader = Szinkronizálja jelszavait, lapjait és könyvjelzőit mindenütt, ahol { -brand-firefox(case: "accusative") } használ.
index-relay-header = Hozzon létre egy e-mail-maszkot
index-relay-subheader = Adja meg azt az e-mail-címet, ahová a maszkolt e-mail-címből érkező leveleket továbbítani szeretné.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Tovább erre: { $serviceName }
index-subheader-default = Folytatás a fiókbeállításokhoz
index-cta = Regisztráljon vagy jelentkezzen be
index-account-info = Egy { -product-mozilla-account } a { -brand-mozilla } további adatvédelmi termékeihez is hozzáférést biztosít.
index-email-input =
    .label = Adja meg az e-mail-címét
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Fiók sikeresen törölve
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Az adatok vissza lesznek szinkronizálva onnan, ahol még be van jelentkezve.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = A megerősítő e-mail visszapattant. Talán elgépelte az e-mail-címét?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Legközelebb kihagyja a jelszót?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Bejelentkezett, és a szinkronizálás be van kapcsolva
inline-passwordless-sync-setup-heading = Legközelebb kihagyja a jelszót?
inline-passwordless-sync-setup-description = Használja ezt a jelkulcsot a gyorsabb bejelentkezéshez.
inline-passwordless-sync-setup-enable-button = Jelkulcs engedélyezése
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Engedélyezés…
inline-passwordless-sync-setup-not-now-button = Most nem
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Ez a jelkulcs engedélyezve van a szinkronizálásba való bejelentkezéshez
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = A jelszó megerősítése nem fejeződött be
inline-passwordless-sync-setup-error-cancelled-description = Erősítse meg a jelkulcsával, hogy legközelebb kihagyja a jelszót.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Nem tudtuk engedélyezni ezt a jelkulcsot a szinkronizálásba való bejelentkezésnél. Legközelebb szüksége lesz a jelszavára.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Hoppá! Nem tudtuk létrehozni a fiók-helyreállítási kulcsát. Próbálja újra később.
inline-recovery-key-setup-recovery-created = Fiók-helyreállítási kulcs létrehozva
inline-recovery-key-setup-download-header = Biztosítsa fiókját
inline-recovery-key-setup-download-subheader = Töltse le és tegye el most
inline-recovery-key-setup-download-info = Tárolja Olyan helyen ezt a kulcsot, amelyre emlékezni fog – később nem fog tudni visszatérni erre az oldalra.
inline-recovery-key-setup-hint-header = Biztonsági javaslat
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Fiók-helyreállítási kulcs létrehozása
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Fiók-helyreállítási kulcs letöltése
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Helyreállítási kulcs tippjének hozzáadása
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Válasszon helyreállítási módot
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Tartalék kódok mentése
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Tartalék kód megerősítése
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Helyreállítási telefonszám hozzáadása
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Helyreállítási telefonszám megerősítése
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Kétlépcsős hitelesítés bekapcsolva

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Beállítás megszakítása
inline-totp-setup-continue-button = Folytatás
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Adjon egy biztonsági réteget a fiókjához az <authenticationAppsLink>ezen hitelesítő alkalmazások</authenticationAppsLink> egyikéből származó hitelesítési kódok megkövetelésével.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Engedélyezze a kétlépcsős hitelesítést, <span>a fiókbeállításokhoz való továbblépéshez</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Engedélyezze a kétlépcsős hitelesítést <span>a következőhöz való továbblépéshez: { $serviceName }</span>
inline-totp-setup-ready-button = Kész
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Olvassa le a hitelesítési kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Adja meg kézileg a kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Olvassa le a hitelesítési kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Adja meg kézileg a kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Írja be ezt a titkos kulcsot a hitelesítő alkalmazásba. <toggleToQRButton>Inkább beolvassa a QR-kódot?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Olvassa be a QR-kódot a hitelesítő alkalmazásában, és adja meg az általa biztosított hitelesítési kódot. <toggleToManualModeButton>Nem tudja leolvasni a kódot?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Ha kész, megkezdi az Ön hitelesítési kódjainak előállítását.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Hitelesítési kód
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Hitelesítési kód szükséges
tfa-qr-code-alt = Használja a(z) { $code } kódot a kétlépcsős hitelesítés beállításához a támogatott alkalmazásokban.
inline-totp-setup-page-title = Kétlépcsős hitelesítés
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Kétlépcsős hitelesítés beállítása
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Hitelesítő alkalmazás csatlakoztatása

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Az oldal nem található
page-not-found-description = A kért oldal nem található. Értesítést kaptunk, és kijavítunk minden, esetleg hibás hivatkozást.
page-not-found-home-button = Kezdőlap
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Az oldal nem található

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Most jelentkezett be a { -brand-firefox }ba?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Igen, jóváhagyom az eszközt
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Ha nem Ön volt az, <a>változtassa meg jelszavát</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox } bejelentkezés jóváhagyása

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Eszköz csatlakoztatva
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Most már szinkronizál a következővel: { $deviceFamily } a következőn: { $deviceOS }
pair-auth-complete-sync-benefits-text = Mostantól az összes eszközén elérheti nyitott lapjait, jelszavait és könyvjelzőit.
pair-auth-complete-see-tabs-button = Lapok megtekintése más szinkronizált eszközökről
pair-auth-complete-manage-devices-link = Eszközök kezelése

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Készen áll néhány lap küldésére
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = A { $deviceFamily } for { $deviceOS } kapcsolódik.
pair-auth-complete-send-tab-benefits = A megnyitott lapokat, jelszavakat és könyvjelzőket azonnal átküldheti az eszközök között.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Eszköz csatlakoztatva
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Készen áll a lapok küldésére

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Adja meg a hitelesítési kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Adja meg a hitelesítési kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
auth-totp-instruction = Nyissa meg a hitelesítő alkalmazását, és adja meg az általa adott hitelesítési kódot.
auth-totp-input-label = Adja meg a 6 számjegyű kódot
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Megerősítés
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Hitelesítési kód szükséges
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Párosítás kétlépcsős hitelesítéssel

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Most jóváhagyás szükséges <span>a másik eszközéről</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Jóváhagyás a másik eszközén

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Nem sikerült az eszközpárosítás
pair-failure-message-v2 = A telepítés nem fejezhető be. Jelentkezzen be az e-mail-címével.
pair-failure-try-again-link = Újrapróbálkozás
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Nem sikerült az eszközpárosítás

## Pair index page

pair-sync-header = Szinkronizálja a { -brand-firefox(case: "accusative") } a telefonján vagy táblagépén
pair-cad-header-v2 = Másik eszköz csatlakoztatása
pair-already-have-firefox-paragraph = Már van { -brand-firefox } a telefonján vagy a táblagépén?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Szinkronizálja az eszközét
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Vagy töltse le
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Olvassa be a { -brand-firefox } mobilra történő letöltéséhez, vagy küldjön magának egy <linkExternal>letöltési hivatkozást</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Most nem
pair-take-your-data-message = Vigye el lapjait, könyvjelzőit és jelszavait bárhová, ahol { -brand-firefox(case: "accusative") } használ.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Kezdő lépések
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-kód

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Szinkronizálja a { -brand-firefox }-élményét
# Description shown on the choice screen
pair-choice-description = Tekintse meg a mentett jelszavait, lapjait, böngészési előzményeit és egyebeit – az összes eszközén.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Töltse le vagy nyissa meg a { -brand-firefox }ot azon az eszközön, ahová a lapokat szeretné küldeni
# Legend for the radio button fieldset
pair-choice-legend = Válasszon egy lehetőséget a folytatáshoz:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Már van mobilos { -brand-firefox }om
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Indítsa el a szinkronizálást most, ha már rendelkezik { -brand-firefox }szal a mobileszközén.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nincs mobilos { -brand-firefox }om
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Töltse le a { -brand-firefox }ot a mobileszközére, majd indítsa el a szinkronizálást.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Folytatás
# Success banner shown after signing in
pair-signed-in-successfully = Sikeresen bejelentkezett!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Fiók létrehozva. Most már szinkronizál.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Jelszó létrehozva. Most már szinkronizál.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = { -brand-firefox } letöltése mobilra
# Description for the download screen
pair-download-description = A { -brand-firefox } telefonján vagy táblagépén történő szinkronizálásához először le kell töltenie a mobilos { -brand-firefox }ot. Így teheti:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>{ $stepNumber }. lépés</b>: Töltse le a { -brand-firefox }ot úgy, hogy leolvassa ezt a QR-kódot a mobileszköze kamerájával:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>{ $stepNumber }. lépés</b>: Válassza a „Tovább a szinkronizáláshoz” lehetőséget, hogy szinkronizálja a { -brand-firefox }-élményét a mobileszközén.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Tovább a szinkronizáláshoz
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Másik eszköz csatlakoztatása
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Lapok küldése másik eszközre
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = { -brand-firefox } letöltése mobilra

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Eszköz csatlakoztatva
pair-success-message-2 = A párosítás sikeres volt.
pair-success-tab-close-message = A { -brand-firefox } automatikusan bezárja ezt a lapot.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Eszköz csatlakoztatva

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Párosítás megerősítése<span> a következővel: { $email }</span>
pair-supp-allow-confirm-button = Párosítás megerősítése
pair-supp-allow-cancel-link = Mégse
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Párosítás megerősítése

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Most jóváhagyás szükséges <span>a másik eszközéről</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Jóváhagyás a másik eszközén

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Párosítás egy alkalmazás segítségével
pair-unsupported-message = Használta a rendszerkamerát? Párosítania kell egy { -brand-firefox } alkalmazásból.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Hoppá! Úgy tűnik, hogy nem { -brand-firefox }ot használ.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Váltson a { -brand-firefox }ra, és nyissa meg ezt az oldalt egy másik eszköz csatlakoztatásához.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Hoppá! Úgy tűnik, hogy nem a { -brand-firefox }ot használja.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = A mobileszköze összekapcsolása a { -product-mozilla-account }jával
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Nyissa meg a { -brand-firefox }ot a számítógépén, keresse fel a <b>firefox.com/pair</b> oldalt, és kövesse a képernyőn megjelenő utasításokat a mobileszköz csatlakoztatásához.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = További tudnivalók
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Hoppá, hiba történt.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zárja be ezt a lapot, és próbálja újra.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } szükséges
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Párosítás egy alkalmazás segítségével
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Mobileszköz csatlakoztatása
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Hiba történt

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Jóváhagyja a bejelentkezést?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Igen, a bejelentkezés jóváhagyása
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Nem Ön az? <changePassword>Változtassa meg a jelszavát</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Bejelentkezés jóváhagyása

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Folytatás a mobileszközén
pair2-authority-continue-on-mobile-description = Kövesse a lépéseket a telefonján vagy táblagépén.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Mégse
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Folytatás a mobileszközén

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = A { -brand-firefox } megnyitása a szinkronizáláshoz
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Az eszközök közti szinkronizálás beállításához nyissa meg a { -brand-firefox } böngészőt ezen az eszközön, és keresse fel a <b>firefox.com/pair</b> oldalt.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = A { -brand-firefox } letöltése
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = A { -brand-firefox } megnyitása a szinkronizáláshoz

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Olvassa le a mobileszköze csatlakoztatásához
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Olvassa le a QR-kódot telefonjával vagy táblagépével, és szinkronizálja a { -brand-firefox } könyvjelzőit, lapjait és egyebeit.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-kód a mobileszköz csatlakoztatásához
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = A bejelentkezés egyéb módjai
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Kihagyás
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Leolvasás a mobileszköze csatlakoztatásához

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Az eszköze csatlakoztatva van
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = A szinkronizálás folyamatban. Eltarthat egy ideig, amíg megjelennek a szinkronizált adatok. Nyugodtan böngésszen.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Szinkronizálási beállítások kezelése
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Eszköz csatlakoztatva

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Még mindig csatlakoztatni szeretne egy eszközt?
pair2-authority-timeout-and-cancel-timeout-description = Úgy tűnik, túlléptük az időkorlátot. Próbálja újra, ha továbbra is csatlakoztatni szeretné mobileszközét, és szinkronizálni szeretné a { -brand-firefox } adatait:.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Megszakítva
pair2-authority-timeout-and-cancel-canceled-description = Ha meggondolja magát, vagy egy másik eszközt szeretne csatlakoztatni, próbálja újra.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Újrapróbálkozás
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Szinkronizálási beállítások
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = A kapcsolat időtúllépés miatt megszakadt.
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Párosítás megszakítva

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Még egy utolsó lépés a szinkronizáláshoz
pair2-supplicant-approve-sign-in-instruction = Hagyja jóvá a bejelentkezést a számítógépén.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Mégse
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Még egy utolsó lépés a szinkronizáláshoz

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Összekapcsolja ezt az eszközt a fiókjával?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Kapcsolódás
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Mégse
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Eszköz csatlakoztatása

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Nyissa meg a { -brand-firefox }ot ezen az eszközön
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Töltse le a { -brand-firefox }ot, és szinkronizálja a könyvjelzőket, az előzményeket és egyebeket az eszközök között.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Folytatás a { -brand-firefox }ban
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = A { -brand-firefox } megnyitása…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = A { -brand-firefox } letöltése
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Már van { -brand-firefox }om
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = További tudnivalók
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = A { -brand-firefox } megnyitása ezen az eszközön

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Párosítás befejezése az alkalmazásban

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Eszköz csatlakoztatása
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Nyissa meg a { -brand-firefox }ot a számítógépén, lépjen a <b>firefox.com/pair</b> oldalra, és kövesse a képernyőn megjelenő utasításokat a mobileszköze csatlakoztatásához.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = További tudnivalók
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Leolvasásra kész

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Az eszköze csatlakoztatva van
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = A szinkronizálás folyamatban. Eltarthat egy ideig, amíg megjelennek a szinkronizált adatok. Nyugodtan böngésszen.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Eszköz csatlakoztatva

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Úgy tűnik, túlléptük az időkorlátot
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = A mobileszköz csatlakoztatásához és a { -brand-firefox } adatainak szinkronizálásához keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Megszakítva
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Eszköz csatlakoztatásához keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Ez az eszköz már be van jelentkezve
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Az asztali fiókjához való csatlakozáshoz jelentkezzen ki a { -brand-firefox }ból ezen az eszközön, majd keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén a bejelentkezés befejezéséhez.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = A kapcsolat időtúllépés miatt megszakadt
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Párosítás megszakítva
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Az eszköz már be van jelentkezve

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = A(z) { $serviceName } hozzáférést kér a következőhöz:
permissions-label-email = E-mail-cím
permissions-label-display-name = Megjelenítendő név
permissions-label-avatar = Fiók képe
permissions-continue-button = Folytatás
permissions-cancel-button = Mégse
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Engedélyek áttekintése

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Változtassa meg a jelszavát
force-password-change-info = Gyanús viselkedést észleltünk a { -product-mozilla-account }jánál. Fiókja védelme érdekében hozzon létre egy új jelszót. Ezzel a jelszóval újra bejelentkezhet a { -product-mozilla-account }ja összes szolgáltatásába.
force-password-change-data-info = A szinkronizált előzmények, könyvjelzők, bejelentkezések és egyéb személyes adatok nem vesznek el.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Jelszó megváltoztatása

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = A { -product-mozilla-account } megerősítve
service-welcome-signin-success-banner = Sikeresen bejelentkezett!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Következő: A VPN bekapcsolása
service-welcome-vpn-description = Még egy lépés a böngészője adatvédelmének megerősítéséhez. Ugorjon a nyitott panelre, és kapcsolja be.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN bekapcsolása

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Jelszó létrehozása a szinkronizáláshoz
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Ez titkosítja az adatait. Különböznie kell a { -brand-google } vagy { -brand-apple }-fiókjához tartozó jelszavától.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Ez a jelszó titkosítja és biztonságban tartja a szinkronizált adatait.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Jelszó létrehozása a szinkronizáláshoz

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Kis türelmet, át lesz irányítva az engedélyezett alkalmazáshoz.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Adja meg a fiók-helyreállítási kulcsát
account-recovery-confirm-key-instruction = Ez a kulcs helyreállítja a titkosított böngészési adatait, mint a jelszavak és a könyvjelzők, a { -brand-firefox } kiszolgálóiról.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Adja meg a 32 karakteres fiók-helyreállítási kulcsát
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = A tárolási emlékeztető:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Folytatás
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Nem találja a fiók-helyreállítási kulcsát?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Jelszó visszaállítása helyreállítási kulccsal

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Új jelszó létrehozása
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Jelszó megadva
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Sajnos probléma merült fel a jelszó megadásakor
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Fiók-helyreállítási kulcs használata
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = A mesterjelszó törölve
reset-password-complete-banner-message = Ne felejtsen el egy új fiók-helyreállítási kulcsot előállítani a { -product-mozilla-account } beállításaiban, hogy megakadályozza a jövőbeli bejelentkezési problémákat.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Új jelszó létrehozása
confirm-backup-code-reset-password-input-label = Adja meg a 10 karakteres kódot
confirm-backup-code-reset-password-confirm-button = Megerősítés
confirm-backup-code-reset-password-subheader = Adjon meg egy tartalék hitelesítési kódot
confirm-backup-code-reset-password-instruction = Adja meg a kétlépcsős hitelesítés beállításakor mentett egyszer használatos kódok egyikét.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Kizárta magát?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Jelszó visszaállítása egy tartalék kóddal

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Ellenőrizze a leveleit
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Elküldtünk egy megerősítő kódot a következő címre: <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Adja meg a 8 számjegyű kódot 10 percen belül
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Folytatás
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Kód újraküldése
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Másik fiók használata
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Ellenőrizze az e-mailjeit, hogy visszaállítsa a jelszavát

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Jelszó visszaállítása
confirm-totp-reset-password-subheader-v2 = Adja meg a kétlépcsős hitelesítési kódot
confirm-totp-reset-password-instruction-v2 = Ellenőrizze a <strong>hitelesítő alkalmazását</strong>, hogy visszaállítsa a jelszavát.
confirm-totp-reset-password-trouble-code = Nem tudja beírni a kódot?
confirm-totp-reset-password-confirm-button = Megerősítés
confirm-totp-reset-password-input-label-v2 = Adja meg a 6 számjegyű kódot
confirm-totp-reset-password-use-different-account = Másik fiók használata
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Jelszó visszaállítása kétlépcsős hitelesítéssel

## ResetPassword start page

password-reset-flow-heading = Jelszó visszaállítása
password-reset-forgot-heading = Elfelejtette a jelszavát?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Próbáljon meg bejelentkezni a { -brand-google }, az { -brand-apple } vagy egy jelkulcs használatával.</signInLink> Vagy adja meg az e-mail-címét, és küldünk egy kódot, amellyel visszaállíthatja a jelszavát.
password-reset-email-input =
    .label = Adja meg az e-mail-címét
password-reset-submit-button-2 = Folytatás
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = A jelszó visszaállítása befolyásolhatja, hogy visszaállíthatja-e a szinkronizált böngészőadatokat. <learnMoreLink>További tudnivalók</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Jelszó visszaállítása

## ResetPasswordConfirmed

reset-password-complete-header = A jelszó vissza lett állítva
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Tovább erre: { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Jelszó-visszaállítás kész

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Jelszó visszaállítása
password-reset-recovery-method-subheader = Válasszon helyreállítási módot
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = A helyreállítási módok segítségével meggyőződünk arról, hogy Ön az.
password-reset-recovery-method-phone = Helyreállítási telefonszám
password-reset-recovery-method-code = Tartalék hitelesítési kódok
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kód maradt
       *[other] { $numBackupCodes } kód maradt
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Hiba történt a kód helyreállítási telefonra küldésekor
password-reset-recovery-method-send-code-error-description = Próbálja meg később, vagy használja a tartalék hitelesítési kódjait.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Jelszó visszaállítása helyreállítási módszerrel

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Jelszó visszaállítása
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Adja meg a helyreállítási kódot
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = SMS-ben egy 6 számjegyű kód lett küldve a(z) <span>{ $lastFourPhoneDigits }</span> végű telefonszámra. Ez a kód 5 perc után lejár. Ne ossza meg ezt a kódot másokkal.
reset-password-recovery-phone-input-label = Adja meg a 6 számjegyű kódot
reset-password-recovery-phone-code-submit-button = Megerősítés
reset-password-recovery-phone-resend-code-button = Kód újraküldése
reset-password-recovery-phone-resend-success = Kód elküldve
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Kizárta magát?
reset-password-recovery-phone-send-code-error-heading = Hiba történt a kód küldésekor
reset-password-recovery-phone-code-verification-error-heading = Hiba történt a kód ellenőrzésekor
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Próbálja meg újra később.
reset-password-recovery-phone-invalid-code-error-description = A kód érvénytelen vagy lejárt.
reset-password-recovery-phone-invalid-code-error-link = Inkább tartalék hitelesítési kódokat használ?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Jelszó visszaállítása a helyreállítási telefonszámmal
reset-password-with-recovery-key-verified-page-title = Jelszó sikeresen visszaállítva
reset-password-complete-new-password-saved = Új jelszó elmentve!
reset-password-complete-recovery-key-created = Új fiók-helyreállítási kulcs létrehozva. Töltse le és tárolja most.
reset-password-complete-recovery-key-download-info =
    Ez a kulcs elengedhetetlen az adat-helyreállításhoz,
    ha elfelejti a jelszavát. <b>Töltse le és tárolja biztonságosan most,
    mert később nem fogja tudni újra elérni ezt az oldalt.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Helyreállítási kulcs tippjének hozzáadása

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = 500-as hiba
server-error-description = Ó jaj, valami hiba történt. Értesítést kaptunk, és elkezdünk a javításon dolgozni.
server-error-home-button = Kezdőlap
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Kiszolgálóhiba

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Hiba:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Bejelentkezés ellenőrzése…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Megerősítési hiba
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = A megerősítő hivatkozás lejárt
signin-link-expired-message-2 = A hivatkozás, amelyre kattintott, lejárt, vagy már használták.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Hiba a bejelentkezés megerősítésekor
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Bejelentkezés megerősítése

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Írja be a jelszavát
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Bejelentkezés
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Válasszon bejelentkezési módot
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Adja meg a <span>{ -product-mozilla-account }</span> jelszavát
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Szinkronizálás indítása
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Tovább erre: { $serviceName }
signin-subheader-without-logo-default = Folytatás a fiókbeállításokhoz
signin-button = Bejelentkezés
signin-header = Bejelentkezés
signin-use-a-different-account-link = Másik fiók használata
signin-forgot-password-link = Elfelejtette a jelszót?
signin-password-button-label = Jelszó
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
signin-code-expired-error = A kód lejárt. Jelentkezzen be újra.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Hiba történt. Jelentkezzen be újra.
signin-account-locked-banner-heading = Jelszó visszaállítása
signin-account-locked-banner-description = Fiókját zároltuk, hogy biztonságban legyen a gyanús tevékenységektől.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = A bejelentkezéshez állítsa vissza a jelszavát

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = A hivatkozásból karakterek hiányoztak, ezt az e-mail-kliense ronthatta el. Másolja be a címet körültekintően, és próbálja újra.
report-signin-header = Jelenti a jogosulatlan bejelentkezést?
report-signin-body = Levelet kapott arról, hogy megpróbáltak hozzáférni a fiókjához. Szeretné gyanúsnak jelenteni ezt a tevékenységet?
report-signin-submit-button = Tevékenység jelentése
report-signin-support-link = Miért történik ez?
report-signin-error = Elnézést, hiba történt a jelentés beküldésekor.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Jogosulatlan bejelentkezés jelentése
signin-bounced-header = Sajnáljuk. A fiókját zároltuk.
# $email (string) - The user's email.
signin-bounced-message = A megerősítő e-mail elküldésre került ide: { $email }, de az visszatért, így zároltuk a fiókját, hogy megvédjük a { -brand-firefox(case: "inessive") } tárolt adatait.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Ha ez egy érvényes e-mail-cím, <linkExternal>tudassa velünk</linkExternal>, és segítünk feloldani a fiókját.
signin-bounced-create-new-account = Már nem az Öné az e-mail-cím? Hozzon létre új fiókot
back = Vissza
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Fiók zárolva

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Bejelentkezés befejezése
signin-passkey-fallback-heading = Adja meg a jelszavát a szinkronizáláshoz
signin-passkey-fallback-body = Hogy adatait biztonságban tartsa, meg kell adnia a jelszavát, amikor ezt a jelkulcsot használja.
signin-passkey-fallback-password-label = Jelszó
signin-passkey-fallback-continue = Folytatás
signin-passkey-fallback-forgot-password-link = Elfelejtette a jelszót?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Jelszó szükséges ezen az eszközön
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Ez a böngésző vagy eszköz nem használhatja a jelkulcsot, hogy magától jelentkezzen be a szinkronizáláshoz.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = A jelkulcs nem tudta feloldani a szinkronizálást
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Valami hiba történt, így most szüksége lesz a jelszavára.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = További tudnivalók
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Jelszó megadása a szinkronizáláshoz

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Adja meg a megerősítő kódot
signin-passwordless-code-subheading = A bejelentkezés csak egy lépésből áll, ha ezt a kódot használja.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Adja meg { $expirationMinutes } percen belül a(z) <email>{ $email }</email> címre küldött kódot.
       *[other] Adja meg { $expirationMinutes } percen belül a(z) <email>{ $email }</email> címre küldött kódot.
    }
signin-passwordless-code-input-label-v2 = Adja meg a 6 számjegyű kódot
signin-passwordless-code-confirm-button = Megerősítés
signin-passwordless-code-required-error = Megerősítési kód szükséges
signin-passwordless-code-expired = A kód lejárt?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
signin-passwordless-code-resend-link = Új kód elküldése e-mailben.
signin-passwordless-code-resend-error = Hiba történt. Nem sikerült új kódot küldeni.
signin-passwordless-code-other-account-link = Másik fiók használata

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = A regisztráció csak egy lépésből áll, ha ezt a kódot használja.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = A kétlépcsős hitelesítés engedélyezve van a fiókjában. Jelentkezzen be a jelszavával.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Bejelentkezés e-mailben kapott kóddal
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Regisztráció e-mailben kapott kóddal

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Bejelentkezés
signin-recovery-method-subheader = Válasszon helyreállítási módot
signin-recovery-method-details = A helyreállítási módok segítségével meggyőződünk arról, hogy Ön az.
signin-recovery-method-phone = Helyreállítási telefonszám
signin-recovery-method-code-v2 = Tartalék hitelesítési kódok
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kód maradt
       *[other] { $numBackupCodes } kód maradt
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Hiba történt a kód helyreállítási telefonra küldésekor
signin-recovery-method-send-code-error-description = Próbálja meg később, vagy használja a tartalék hitelesítési kódjait.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Bejelentkezés helyreállítási móddal

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Bejelentkezés
signin-recovery-code-sub-heading = Adjon meg egy tartalék hitelesítési kódot
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Adja meg a kétlépcsős hitelesítés beállításakor mentett egyszer használatos kódok egyikét.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Adja meg a 10 karakteres kódot
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Megerősítés
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Helyreállítási telefonszám használata
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Kizárta magát?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Tartalék hitelesítési kód szükséges
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Hiba történt a kód helyreállítási telefonra küldésekor
signin-recovery-code-use-phone-failure-description = Próbálja meg újra később.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Bejelentkezés biztonsági kóddal

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Bejelentkezés
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Adja meg a helyreállítási kódot
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = SMS-ben egy hatjegyű kód lett küldve a(z) <span>{ $lastFourPhoneDigits }</span> végű telefonszámra. Ez a kód 5 perc után lejár. Ne ossza meg ezt a kódot másokkal.
signin-recovery-phone-input-label = Adja meg a 6 számjegyű kódot
signin-recovery-phone-code-submit-button = Megerősítés
signin-recovery-phone-resend-code-button = Kód újraküldése
signin-recovery-phone-resend-success = Kód elküldve
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Kizárta magát?
signin-recovery-phone-send-code-error-heading = Hiba történt a kód küldésekor
signin-recovery-phone-code-verification-error-heading = Hiba történt a kód ellenőrzésekor
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Próbálja meg újra később.
signin-recovery-phone-invalid-code-error-description = A kód érvénytelen vagy lejárt.
signin-recovery-phone-invalid-code-error-link = Inkább tartalék hitelesítési kódokat használ?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Sikeresen bejelentkezett. Korlátozások merülhetnek fel, ha újra használja a helyreállítási telefonszámát.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Bejelentkezés helyreállítási telefonszámmal

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Köszönjük az éberségét
signin-reported-message = Értesítette csapatunkat. Az ilyen jelentések segítenek kivédeni a behatolókat.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Bejelentkezés jelentve

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Adja meg a megerősítő kódot<span> a { -product-mozilla-account }</span> számára
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött kódot.
signin-token-code-input-label-v2 = Adja meg a 6 számjegyű kódot
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Megerősítés
signin-token-code-code-expired = A kód lejárt?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Új kód elküldése e-mailben.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Megerősítési kód szükséges
signin-token-code-resend-error = Hiba történt. Nem sikerült új kódot küldeni.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Bejelentkezés megerősítése e-mailben kapott kóddal

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Bejelentkezés
signin-totp-code-subheader-v2 = Adja meg a kétlépcsős hitelesítési kódot
signin-totp-code-instruction-v4 = Ellenőrizze a <strong>hitelesítő alkalmazását</strong>, hogy megerősítse bejelentkezését.
signin-totp-code-input-label-v4 = Adja meg a 6 számjegyű kódot
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Miért kérjük, hogy hitelesítsen?
signin-totp-code-aal-banner-content = Beállította a kétlépcsős hitelesítést a fiókjában, de még nem jelentkezett be kóddal ezen az eszközön.
signin-totp-code-aal-sign-out = Jelentkezzen ki ezen az eszközön
signin-totp-code-aal-sign-out-error = Sajnos probléma merült fel a kijelentkezésekor
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Megerősítés
signin-totp-code-other-account-link = Másik fiók használata
signin-totp-code-recovery-code-link = Nem tudja beírni a kódot?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Hitelesítési kód szükséges
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Bejelentkezés kétlépcsős hitelesítéssel

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Bejelentkezés engedélyezése
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Ellenőrizze a leveleit, hogy megérkezett-e az ide küldött engedélyezési kód: { $email }.
signin-unblock-code-input = Adja meg az engedélyezési kódot
signin-unblock-submit-button = Folytatás
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Engedélyezési kód szükséges
signin-unblock-code-incorrect-length = Az engedélyezési kódnak 8 karakterből kell állnia
signin-unblock-code-incorrect-format-2 = Az engedélyezési kód csak betűket és/vagy számokat tartalmazhat
signin-unblock-resend-code-button = Nincs a beérkezett vagy a levélszemét mappában? Újraküldés
signin-unblock-support-link = Miért történik ez?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Bejelentkezés engedélyezése

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = E-mail-cím megerősítése
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Adja meg a megerősítő kódot <span>a { -product-mozilla-account }</span> számára
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött kódot.
confirm-signup-code-input-label = Adja meg a 6 számjegyű kódot
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Megerősítés
confirm-signup-code-sync-button = Szinkronizálás indítása
confirm-signup-code-code-expired = A kód lejárt?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Új kód elküldése e-mailben.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
confirm-signup-code-success-alert = A fiók sikeresen megerősítve
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Megerősítési kód szükséges
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Jelszó létrehozása
signup-relay-info = Egy jelszóra van szükség a maszkolt e-mailek biztonságos kezeléséhez és a { -brand-mozilla } biztonsági eszközeinek eléréséhez.
signup-sync-info = Szinkronizálja jelszavait, könyvjelzőit és egyebeket mindenhol, ahol a { -brand-firefox }ot használja.
signup-sync-info-with-payment = Szinkronizálja jelszavait, fizetési módjait, könyvjelzőit és egyebeket mindenhol, ahol a { -brand-firefox }ot használja.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-mail-cím módosítása
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Fiók létrehozása

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = A szinkronizálás be van kapcsolva
signup-confirmed-sync-success-banner = A { -product-mozilla-account } megerősítve
signup-confirmed-sync-button = Böngészés megkezdése
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Jelszavai, fizetési módjai, címei, könyvjelzői, előzményei és egyebei mindenhol szinkronizálhatóak, ahol a { -brand-firefox }ot használja.
signup-confirmed-sync-description-v2 = Jelszavai, címei, könyvjelzői, előzményei és egyebei mindenhol szinkronizálhatóak, ahol a { -brand-firefox }ot használja.
signup-confirmed-sync-add-device-link = További eszköz hozzáadása
signup-confirmed-sync-manage-sync-button = Szinkronizálás kezelése
signup-confirmed-sync-set-password-success-banner = Szinkronizálási jelszó létrehozva
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Szinkronizálás bekapcsolva

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } frissítés szükséges
update-firefox-description = A { -product-mozilla-account } olyan funkciókat használ, amelyek nem támogatottak a { -brand-firefox }-verziójában. A folytatáshoz töltse le és telepítse a { -brand-firefox } legfrissebb verzióját.
update-firefox-download-button = Legfrissebb letöltése
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } frissítés szükséges
