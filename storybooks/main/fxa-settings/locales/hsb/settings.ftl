# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Nowy kod je so na wašu e-mejlowu adresu pósłał.
resend-link-success-banner-heading = Nowy wotkaz je so na wašu e-mejlowu adresu pósłał.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Přidajće swojim kontaktam { $accountsEmail }, zo byšće dodaće bjez problemow zawěsćił.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Wróćo
button-back-title = Wróćo

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Sćahnyć a pokročować
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Bohužel je při sćahowanju  kontoweho wobnowjenskeho kluča problem nastał.

## ButtonPasskeySignin

button-passkey-signin = Z hesłowym klučom přizjewić
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Přizjewja so wěsće…

## Dark mode toggle

dark-mode-toggle-light = Swětły
dark-mode-toggle-dark = Ćmowy
dark-mode-toggle-system = System
dark-mode-toggle-label = Drastu změnić

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Sćehnjeny
datablock-copy =
    .message = Kopěrowany
datablock-print =
    .message = Ćišćane

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] { $count } kod kopěrowany
        [two] { $count } kodaj kopěrowanej
        [few] { $count } kody kopěrowane
       *[other] { $count } kodow kopěrowane
    }
datablock-download-success =
    { $count ->
        [one] { $count } kod sćehnjeny
        [two] { $count } kodaj sćehnjenej
        [few] { $count } kody sćehnjene
       *[other] { $count } kodow sćehnjene
    }
datablock-print-success =
    { $count ->
        [one] { $count } kod wućišćany
        [two] { $count } kodaj wućišćanej
        [few] { $count } kody wućišćane
       *[other] { $count } kodow wućišćane
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopěrowany

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (trochowany)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (trochowany)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (trochowany)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (trochowany)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Njeznate městno
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } na { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } na { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-adresa: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Wobstarajće sej { -brand-firefox }, hdźežkuli sće
firefox-promo-banner-mobile-description = Synchronizujće swoje rajtarki, zapołožki a hesła přez graty. Nimo toho wšitko wěsće zaklučowane wostawa.
firefox-promo-banner-mobile-cta = Grat zwjazać
firefox-promo-banner-switch-heading = Spěšnje přeńć. Lochko so zažiwić.
firefox-promo-banner-switch-description = Hdyž k { -brand-firefox } přeńdźeće, móžeće swoje zapołožki, hesła, historiju a wjace sobu přinjesć, zo byšće móhł njepřestawajcy dale přehladować.
firefox-promo-banner-switch-cta = K { -brand-firefox } přeńć

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Noha
# Link to the Mozilla accounts help site
footer-help-link = Pomoc
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Rěč a drasta
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Rěč
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Drasta
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Drasta

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Hesło
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Hesło wospjetować
form-password-with-inline-criteria-signup-submit-button = Konto załožić
form-password-with-inline-criteria-reset-new-password =
    .label = Nowe hesło
form-password-with-inline-criteria-confirm-password =
    .label = Hesło wobkrućić
form-password-with-inline-criteria-reset-submit-button = Nowe hesło wutworić
form-password-with-inline-criteria-old-password-label =
    .label = Stare hesło
form-password-with-inline-criteria-change-password-submit-button = Hesło změnić
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Hesło
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Hesło wospjetować
form-password-with-inline-criteria-set-password-submit-button = Synchronizaciju započeć
form-password-with-inline-criteria-match-error = Hesle jenakej njejstej
form-password-with-inline-criteria-sr-too-short-message = Hesło dyrbi znajmjeńša 8 znamješkow wobsahować.
form-password-with-inline-criteria-sr-not-email-message = Hesło njesmě wašu e-mejlowu adresu wobsahować.
form-password-with-inline-criteria-sr-not-common-message = Hesło njesmě zhromadnje wužiwane hesło być.
form-password-with-inline-criteria-sr-requirements-met = Zapodate hesło wšě žadanja na hesło respektuje.
form-password-with-inline-criteria-sr-passwords-match = Zapodate hesła su jenake.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Tute polo je trěbne

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Zapodajće { $codeLength }-městnowy kod, zo byšće pokročował
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Zapodajće { $codeLength }-znamješkowy kod, zo byšće pokročował
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Kontowy wobnowjenski kluč { -brand-firefox }
get-data-trio-title-backup-verification-codes = Zawěsćenske awtentifikaciske kody
get-data-trio-download-2 =
    .aria-label = Sćahnyć
    .title = Sćahnyć
get-data-trio-copy-2 =
    .aria-label = Kopěrować
    .title = Kopěrować
get-data-trio-print-2 =
    .aria-label = Ćišćeć
    .title = Ćišćeć

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Warnowanje
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Kedźbu
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Warnowanje
authenticator-app-aria-label =
    .aria-label = Nałoženje awtentifikacije
backup-codes-icon-aria-label-v2 =
    .aria-label = Awtentifikaciske kody za zawěsćenje su so zmóžnili
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Awtentifikaciske kody za zawěsćenje su so znjemóžnili
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Wobnowjenski SMS zmóžnjeny
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Wobnowjenski SMS znjemóžnjeny
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Chorhojčka Kanady
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Markěrować
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Wuspěch
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Zmóžnjeny
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Kónčkojta pazorka naprawo
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Zdźělenku začinić
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kod
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Wobdźěłać
error-icon-aria-label =
    .aria-label = Zmylk
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informacije
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Chorhojčka Zjednoćenych statow
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Začituje so
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Hesłowy kluč
hearts-broken-image-aria-label =
    .aria-label = Ličak a mobilny telefon a na kóždym wobraz złamaneje wutroby
hearts-verified-image-aria-label =
    .aria-label = Ličak, mobilny telefon a tablet a na kóždym wobraz bijaceje wutroby
signin-recovery-code-image-description =
    .aria-label = Dokument, kotryž schowany tekst wobsahuje.
signin-totp-code-image-label =
    .aria-label = Grat ze schowanym 6-městnowym kodom.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Ilustracija za kontowy wobnowjenski kluč.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Ilustracija za kontowy wobnowjenski kluč.
password-image-aria-label =
    .aria-label = Ilustracija, kotraž zapodaće hesła pokazuje.
lightbulb-aria-label =
    .aria-label = Ilustracija za wutworjenje składowanskeje pokazki.
email-code-image-aria-label =
    .aria-label = Ilustracija za mejlku, kotraž kod wobsahuje.
recovery-phone-image-description =
    .aria-label = Mobilny grat, kotryž kod přez tekstowu zdźělenku dóstawa.
recovery-phone-code-image-description =
    .aria-label = Kod je so na mobilnym graće přijał.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobilny grat z móžnosću, tekstowe zdźělenki SMS słać
backup-authentication-codes-image-aria-label =
    .aria-label = Gratowa wobrazowka z kodami
sync-clouds-image-aria-label =
    .aria-label = Mróčele ze synchronizaciskim symbolom
confetti-falling-image-aria-label =
    .aria-label = Animěrowany padacy konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Wokno { -brand-firefox } z kulojtym znamješkom ze zelenej hóčku a „VPN“, kotrež  pokazuje, zo VPN je aktiwny.
sync-devices-image-aria-label =
    .aria-label = Wokno desktopoweho wobhladowaka a mobilny telefon, kotrejž so wobaj synchronizujetej, z maskotku { -brand-firefox } pódla njeju
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustracija wuspěšneje hesłoweje změny.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Sće pola { -brand-firefox } přizjewjeny.
inline-recovery-key-setup-create-header = Zawěsćće swoje konto
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Maće mjeńšinu, zo byšće swoje daty škitał?
inline-recovery-key-setup-info = Wutworće kontowy wobnowjenski kluč, zo byšće móhł swoje synchronizaciske přehladowanske daty wobnowić, jeli swoje hesło zabudźeće.
inline-recovery-key-setup-start-button = Kontowy wobnowjenski kluč wutworić
inline-recovery-key-setup-later-button = Pozdźišo činić

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Hesło schować
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Hesło pokazać
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Waše hesło je tuchwilu na wobrazowce widźomne.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Waše hesło je tuchwilu schowane.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Waše hesło je nětko na wobrazowce widźomne.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Waše hesło je nětko schowane.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Wubjerće kraj
input-phone-number-enter-number = Telefonowe čisło zapodać
input-phone-number-country-united-states = Zjednoćene staty
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Wotkaz k wróćostajenju hesła wobškodźeny
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Wobkrućenski wotkaz je wobškodźeny
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Wotkaz je wobškodźeny
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Wotkaz jako wobškodźeny zdźělić
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Wotkazej, na kotryž sće kliknył, znamješka faluja, a je snano přez waš e-mejlowy program wobškodźeny. Kopěrujće adresu kedźbliwje a spytajće hišće raz.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Nowy wotkaz dóstać

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Hesło sej spomjatkować?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Maće hesłowy kluč abo wěsće swoje hesło?
# link navigates to the sign in page
remember-password-signin-link = Přizjewić

## Locale Toggle Component

locale-toggle-select-label = Rěč wubrać
locale-toggle-browser-default = Standard wobhladowaka
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Špatne naprašowanje
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Špatne naprašowanje

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Koplowanje w nałoženju dokónčić
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Tutu stronu začinić
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Podótkńće so <b>nałoženskeho menija</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Přizjewće so</b> a skenujće potom kode
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Dalše informacije

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Wubjerće mócne hesło, kotrež njejsće na druhich sydłach wužił. Dźiwajće na to, zo wěstotnym žadanjam wotpowěduje:
password-strength-short-instruction = Wubjerće mócne hesło:
password-strength-inline-min-length = Znajmjeńša 8 znamješkow
password-strength-inline-not-email = Nic waša e-mejlowa adresa
password-strength-inline-not-common = Nic husto wužiwane hesło
password-strength-inline-confirmed-must-match = Wobkrućenje nowemu hesłu wotpowěduje
password-strength-inline-passwords-match = Hesle stej jenakej

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Waš telefon. Waše prawidła.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Čińće tam dale, hdźežkuli sće
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Waše rajtarki a wjace, hotowe na wašim telefonje
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Wobhladowak, kotremuž dowěrjeće, na wašim telefonje
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Samsny { -brand-firefox }. Druha wobrazowka.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Waša priwatnosć njeměła so tu kónčić.
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Wobchowajće wjace swojeho přehladowanja
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Waš telefon móhł trochu mjenje šuma wužiwać
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Přehladujće na wotpjate wašnje
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Skenujće, zo byšće mobilne nałoženje sćahnył
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-kod za sćahowanje mobilneho nałoženja { -brand-firefox }. Pozicioněrujće kameru swojeho telefona w róžku deleka naprawo swojeje wobrazowki, aby jón skenował.

## Notification Promo Banner component

account-recovery-notification-cta = Wutworić
account-recovery-notification-header-value = Njezhubjejće swoje daty, jeli swoje hesło zabudźeće.
account-recovery-notification-header-description = Wutworće kontowy wobnowjenski kluč, zo byšće swoje synchronizaciske přehladowanske daty wobnowił, jeli swoje hesło zabudźeće.
recovery-phone-promo-cta = Wobnowjenski telefon přidać
recovery-phone-promo-heading = Přidajće swojemu kontu přidatny škit z wobnowjenskim telefonom
recovery-phone-promo-description = Nětko móžeće so z jónkróćnym hesłom přez SMS přizjewić, jeli njemóžeće swoje nałoženje za dwukročelowu awtentifikaciju wužiwać.
recovery-phone-promo-info-link = Zhońće wjace wo wobnowjenju a riziku SIM swap
promo-banner-dismiss-button =
    .aria-label = Chorhoj zaćisnyć

## Ready component

ready-complete-set-up-instruction = Zapodajće swoje nowe hesło na swojich druhich gratach { -brand-firefox }, zo byšće zarjadowanje dokónčił.
manage-your-account-button = Rjadujće sowje konto
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Móžeće nětko { $serviceName } wužiwać
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Móžeće nětko kontowe nastajenja wužiwać
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Waše konto je hotowe!
ready-continue = Dale
sign-in-complete-header = Přizjewjenje je so wobkrućiło
sign-up-complete-header = Konto je wobkrućene
primary-email-verified-header = Primarna e-mejlowa adresa je wokrućena
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Přizjewjenje je so wobkrućiło
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Konto je wobkrućene
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primarna e-mejlowa adresa je wobkrućena

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Městna za składowanje wašeho kluča:
flow-recovery-key-download-storage-ideas-folder-v2 = Rjadowak na wěstym graće
flow-recovery-key-download-storage-ideas-cloud = Dowěryhódny składowak w cloudźe
flow-recovery-key-download-storage-ideas-print-v2 = Wućišćana kopija
flow-recovery-key-download-storage-ideas-pwd-manager = Zrjadowak hesłow

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Přidajće pokiw, zo byšće swój kluč zaso namakał
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Tutón pokiw dyrbjał wam pomhać, sej spomjatkować, hdźež sće swój kluč kontoweho wobnowjenja składował. Móžemy wam jón za wróćostajenje hesła pokazać, zo bychu so waše daty wobnowili.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Zapodajće pokiw (na přeće)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Dokónčić
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Pokiw dyrbi mjenje hač 255 znamješkow wobsahować.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Pokiw njesmě njewěste znamješka Unicode wobsahować. Jenož pismiki, ličby, interpunkciske znamješka a symbole su dowolene.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Warnowanje
password-reset-chevron-expanded = Warnowanje schować
password-reset-chevron-collapsed = Warnowanje pokazać
password-reset-warning-review-sign-in-options = Přepruwujće swoje přizjewjenske nastajenja, zo byšće daty wobhladowaka wobchował
password-reset-warning-have-key = Maće kontowy wobnowjenski kluč?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Wužiwajće jón, zo byšće swoje hesło wróćo stajił a daty swojeho wobhladowaka wobchował
password-reset-warning-signed-in-device = Sće na druhim gracé přizjewjeny?
password-reset-warning-signed-in-device-description = Daty wašeho wobhladowaka su snano k dispoziciji. Stajće swoje hesło wróćo, přizjewće so potom na tym graće, zo byšće swoje daty wobnowił a synchronizował.
password-reset-warning-restore-data-link = Zhońće, kak móžeće daty wobhladowaka z přizjewjeneho grata wobnowić
password-reset-warning-new-device = Wužiwaće nowy grat, ale nimaće přistup k swojim starym?
password-reset-warning-new-device-description = Po tym zo sće swoje hesło wróćo stajił, njebudu zaklučowane daty wobhladowaka na serwerach { -brand-firefox } na tutym graće k dispoziciji.

## Alert Bar

alert-bar-close-message = Zdźělenku začinić

## User's avatar

avatar-your-avatar =
    .alt = Waš awatar
avatar-default-avatar =
    .alt = Standardny awatar

##

bento-menu-title-3 = Produkty { -brand-mozilla }
bento-menu-tagline = Dalše produkty wot { -brand-mozilla }, kotrež wašu priwatnosć škitaja
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Wobhladowak { -brand-firefox } za desktop
bento-menu-firefox-mobile = Wobhladowak { -brand-firefox } za mobilne graty
bento-menu-made-by-mozilla = Wot { -brand-mozilla } wuwity

## Connect another device promo

connect-another-fx-mobile = Wobstarajće sej { -brand-firefox } za mobilny telefon abo tablet
connect-another-find-fx-mobile-2 = { -brand-firefox } w { -google-play } a { -app-store } namakać.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Sćehńće { -brand-firefox } wot { -google-play }
connect-another-app-store-image-3 =
    .alt = Sćehńće { -brand-firefox } wot { -app-store }

## Connected services section

cs-heading = Zwjazane słužby
cs-description = Wšitko, štož wužiwaće a hdźež sće přizjewjeny.
cs-cannot-refresh =
    Při aktualizowanju lisćiny zwjazanych słužbow je problem
    nastał.
cs-cannot-disconnect = Klient njeje so namakał, zwisk njeda so dźělić
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Wot { $service } wotzjewjeny
cs-refresh-button =
    .title = Zwjazane słužby aktualizować
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Grat zwjazać
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Falowace abo dwójne elementy?
cs-disconnect-sync-heading = Ze Sync dźělić

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Waše přehladowanske daty na <span>{ $device }</span> wostanu,
    ale njebudźe hižo z wašim kontom synchronizować.
cs-disconnect-sync-reason-3 = Što je hłowna přičina za dźělenje wot <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Grat je:
cs-disconnect-sync-opt-suspicious = Podhladny
cs-disconnect-sync-opt-lost = Zhubjeny abo kradnjeny
cs-disconnect-sync-opt-old = Stary abo wuměnjeny
cs-disconnect-sync-opt-duplicate = Dwójny
cs-disconnect-sync-opt-not-say = Bjez podaća

##

cs-disconnect-advice-confirm = W porjadku, sym zrozumił
cs-disconnect-lost-advice-heading = Zhubjeny abo kradnjeny grat je so dźělił
cs-disconnect-lost-advice-content-3 = Dokelž waš grat je so zhubił abo kradnył, wy měł hesło swojeho { -product-mozilla-account(capitalization: "lower", case: "gen") } w swojich kontowych nastajenjach změnić, zo byšće waše informacije wěste dźeržał. Wy měł tež za informacijemi wot wašeho gratoweho zhotowjerja pytać, zo by waše daty wotdaloka zhašał.
cs-disconnect-suspicious-advice-heading = Podhladny grat je so dźělił
cs-disconnect-suspicious-advice-content-2 = Jeli wotdźěleny grat je woprawdźe podhladny, wy dyrbjał hesło swojeho { -product-mozilla-account(capitalization: "lower", case: "gen") } w swojich nastajenjach změnić, zo byšće swoje informacije wěste dźeržał. Wy dyrbjał tež about:logins do adresoweho pola zapodać, zo byšće druhe hesła změnił, kotrež sće w { -brand-firefox } składował.
cs-sign-out-button = Wotzjewić

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Zatwarjeny VPN { -brand-firefox }

## Data collection section

dc-heading = Zběranje a wužiwanje datow
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Wobhladowak { -brand-firefox }
dc-subheader-content-2 = { -product-mozilla-accounts(capitalization: "upper", case: "dat") } dowolić, techniske a interakciske daty na { -brand-mozilla } pósłać.
dc-subheader-ff-content = Zo byšće techniske nastajenja a nastajenja za interakciske daty wobhladowaka { -brand-firefox } přepruwował abo aktualizował, wočińće nastajenja { -brand-firefox } a nawigěrujće k Priwatnosć a wěstota.
dc-opt-out-success-2 = Wotzjewjenje wuspěšne. { -product-mozilla-accounts } njebudźe techniske abo interakciske daty na { -brand-mozilla } słać.
dc-opt-in-success-2 = Wulki dźak! Dźělenje tutych datow nam pomha, { -product-mozilla-accounts(capitalization: "lower", case: "acc") } polěpšić.
dc-opt-in-out-error-2 = Bohužel je při měnjenju wašeho nastajenja datoweje zběrki problem nastał
dc-learn-more = Dalše informacije

## Synced data row

dc-subheader-synced-data = Synchronizowane daty
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Zhašejće synchronizowane daty, kotrež su na serwerach { -brand-mozilla } składowane. To daty na wašich gratach awtomatisce njezhaša abo synchronizaciju znjemóžni. Zo byšće rjadował, štož so na tutym graće synchronizuje, <accountSettingsLink>dźiće ke Konto a synchronizacija</accountSettingsLink> w nastajenjach { -brand-firefox }.
dc-synced-data-delete-button = Synchronizowane daty zhašeć
drop-down-menu-title-2 = Meni { -product-mozilla-account(capitalization: "lower", case: "gen") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Přizjewjeny jako
drop-down-menu-sign-out = Wotzjewić
drop-down-menu-sign-out-error-2 = Bohužel je při wotzjewjenju problem nastał

## Flow Container

flow-container-back = Wróćo

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Krok 1 z 2
delete-sync-data-confirm-pwd-heading = Zapodajće swoje hesło z přičinow wěstoty znowa
delete-sync-data-confirm-pwd-input-label = Zapodajće swoje hesło
delete-sync-data-confirm-pwd-submit-button = Dale

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Krok 2 z 2
delete-sync-data-heading = Synchronizowane daty zhašeć?
delete-sync-data-content = To waše synchronizowane daty ze serwerow { -brand-mozilla } zhaša, nic z wašich gratow. Jeli dale synchronizujeće, budu so waše daty wróćo do serwerow { -brand-mozilla } synchronizować. Synchronizacija wšudźe pokročuje, hdźežkuli sće přizjewjeny.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (tutón grat)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Njeznaty grat
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Wotzjewće so, zo byšće synchronizaciju datow skónčił
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Wotzjewić
delete-sync-data-cancel = Přetorhnyć
delete-sync-data-delete = Zhašeć
delete-sync-data-delete-and-sign-out = Zhašeć a wotzjewić

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Zapodajće swoje hesło z přičinow wěstoty znowa
flow-recovery-key-confirm-pwd-input-label = Zapodajće swoje hesło
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Kontowy wobnowjenski kluč wutworić
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Nowy kontowy wobnowjenski kluč wutworić

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kontowy wobnowjenski kluč je so wutworił – sćehńće a składujće jón nětko
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Tutón kluč wam zmóžnja, waše daty wobnowić, jeli swoje hesło zabywaće. Sćehńće jón nětko a składujće jón na městnje, kotrež móžeće sej spomjatkować – njemóžeće so pozdźišo k tutej stronje wróćić.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Dale bjez sćehnjenja

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kontowy wobnowjenski kluč je so wutworił

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Wutworće kontowy wobnowjenski kluč, jeli swoje hesło zabywaće
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Změńće swój kontowy wobnowjenski kluč
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Zaklučujemy přehladowanske daty – hesła, zapołožki a wjace. To je wulkotne za priwatnosć, ale móžeće tež swoje daty zhubić, jeli swoje hesło zabywaće.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Tohodla je tak wažnje, zo kontowy wobnowjenski kluč wutworjeće – móžeće jón wužiwać, zo byšće swoje daty wobnowił.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Prěnje kroki
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Přetorhnyć

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Z wašim nałoženjom awtentifikacije zwjazać
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Krok 1:</strong> Skenujće tutón QR-kod z pomocu nałoženja awtentifikacije kaž Duo abo Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kod za konfiguraciju dwukročeloweje awtentifikacije. Skenujće jón abo wubjerće „Njemóžeće QR-kod skenować?“, zo byšće město toho konfiguraciski kluč dóstał.
flow-setup-2fa-cant-scan-qr-button = Njemóžeće QR-kod skenować?
flow-setup-2fa-manual-key-heading = Kod manuelnje zapodać
flow-setup-2fa-manual-key-instruction = <strong>Krok 1:</strong> Zapodajće tutón kod w swojim preferowanym nałoženju awtentifikacije.
flow-setup-2fa-scan-qr-instead-button = QR-kod město toho skenować?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Zhońće wjace wo nałoženjach awtentifikacije
flow-setup-2fa-button = Dale
flow-setup-2fa-step-2-instruction = <strong>Krok 2:</strong> Zapodajće kod ze swojeho nałoženja awtentifikacije.
flow-setup-2fa-input-label = Zapodajće 6-městnowy kod
flow-setup-2fa-code-error = Njepłaćiwy abo spadnjeny kod. Přepruwujće swoje awtentifikaciske nałoženje a spytajće hišće raz.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Wubjerće wobnowjensku metodu
flow-setup-2fa-backup-choice-description = To wam zmóžnja so přizjewić, jeli přistup k swojemu mobilnemu gratej abo awtentifikaciskemu nałoženju nimaće.
flow-setup-2fa-backup-choice-phone-title = Wobnowjenski telefon
flow-setup-2fa-backup-choice-phone-badge = Najlóši
flow-setup-2fa-backup-choice-phone-info = Wobstarajće sej wobnowjenski kod přez tekstowu zdźělenku. Tuchwilu w USA a Kanadźe k dispoziciji.
flow-setup-2fa-backup-choice-code-title = Zawěsćenske awtentifikaciske kody
flow-setup-2fa-backup-choice-code-badge = Najwěsćiši
flow-setup-2fa-backup-choice-code-info = Wutworće a składujće kody awtentifikacije za jónkróćne wužiće.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Zhońće wjace wo wobnowjenju a riziku SIM swap

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Zapodajće kod za zawěsćensku awtentifikaciju
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Zapodajće kod, zo byšće wobkrućił, zo sće swoje kody składował. Bjez tutych kodow njemóžeće so snano přizjewić, jeli swoje autentifikaciske nałoženje nimaće.
flow-setup-2fa-backup-code-confirm-code-input = 10-městnowy kod zapodać
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Dokónčić

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Kod za zawěsćensku awtentifikaciju składować
flow-setup-2fa-backup-code-dl-save-these-codes = Wobchowajće je na městnje, na kotrež so dopominaće. Jeli přistup k swojemu nałoženju awtentifikacije nimaće, dyrbiće jedyn zapodać, zo byšće so přizjewił.
flow-setup-2fa-backup-code-dl-button-continue = Dale

##

flow-setup-2fa-inline-complete-success-banner = Dwukročelowa awtentifikacija zmóžnjena
flow-setup-2fa-inline-complete-success-banner-description = Zo byšće wšě swoje zwjazane graty škitał, wy měł so wšudźe, hdźež tute konto wužiwaće, wotzjewić a so potom z pomocu swojeje noweje dwukročeloweje awtentifikacije zaso přizjewić.
flow-setup-2fa-inline-complete-backup-code = Zawěsćenske awtentifikaciske kody
flow-setup-2fa-inline-complete-backup-phone = Wobnowjenski telefon
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kod wyše
        [two] { $count } kodaj wyše
        [few] { $count } kody wyše
       *[other] { $count } kodow wyše
    }
flow-setup-2fa-inline-complete-backup-code-description = To je najwěsćiša wobnowjenska metoda, jeli njemóžeće so ze swojim mobilnym gratom abo awtentifikaciske nałoženje přizjewić.
flow-setup-2fa-inline-complete-backup-phone-description = To je najlóša wobnowjenska metoda, jeli njemóžeće so ze swojim awtentifikaciskim nałoženjom přizjewić.
flow-setup-2fa-inline-complete-learn-more-link = Kak to waše konto škita
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Dale k { $serviceName }
flow-setup-2fa-prompt-heading = Dwukročelowu awtentifikaciju konfigurować
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } žada, zo dwukročelowu awtentifikaciju konfigurujeće, zo by waše konto wěste wostało.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Wuspěšnje z hesłowym klučom přizjewjeny
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } sej tež dwukročelowu awtentifikaciju za waše { -product-mozilla-account } wužaduje. Po konfiguraciji njetrjebaće ju, hdyž so z hesłowym klučom přizjewjeće.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Móžeće <authenticationAppsLink>tute awtentifikaciske nałoženja</authenticationAppsLink> wužiwać, zo byšće pokročował.
flow-setup-2fa-prompt-continue-button = Dale

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Wobkrućenski kod zapodać
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Šěsćměstnowy kod je so přez tekstowu powěsć na <span>{ $phoneNumber }</span> pósłał. Tutón kod za 5 mjeńšin spadnje.
flow-setup-phone-confirm-code-input-label = 6-městnowy kod zapodać
flow-setup-phone-confirm-code-button = Wobkrućić
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Je kod spadnył?
flow-setup-phone-confirm-code-resend-code-button = Kod znowa słać
flow-setup-phone-confirm-code-resend-code-success = Kod je so pósłał
flow-setup-phone-confirm-code-success-message-v2 = Wobnowjenski telefon přidaty
flow-change-phone-confirm-code-success-message = Wobnowjenski telefon změnjeny
flow-setup-phone-submit-number-heading = Přepruwujće swoje telefonowe čisło
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Dóstanjeće tekstowu powěsć wot { -brand-mozilla } z kodom, zo byšće swoje čisło přepruwował. Njedźělće tutón kod z někim druhim.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Wobnowjenski telefon je jenož w Zjednoćenych statach a Kanadźe k dispoziciji. Čisła VoIP a telefonowe maski so njeporučeja.
flow-setup-phone-submit-number-legal = Hdyž waše čisło podawaće, zwoliće do toho, zo móžemy jo składować, zo bychmy móhli wam zdźělenku jenož za kontowe přepruwowanje pósłali. Popłatki móža so za powěsće a datowe raty hromadźić.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Kod słać

## HeaderLockup component, the header in account settings

header-menu-open = Meni začinić
header-menu-closed = Meni sydłoweje nawigacije
header-back-to-top-link =
    .title = Wróćo horje
header-back-to-settings-link =
    .title = Wróćo k nastajenjam { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Pomoc

## Linked Accounts section

la-heading = Zwjazane konta
la-description = Smy přistup k slědowacym kontam awtorizowali.
la-unlink-button = Zwisk dźělić
la-unlink-account-button = Zwisk dźělić
la-set-password-button = Hesło nastajić
la-unlink-heading = Wot konta třećeho poskićowarja dźělić
la-unlink-content-3 = Chceće woprawdźe zwisk ze swojim kontom dźělić? Hdyž zwisk ze swojim kontom dźěliće, njewotzjewiće so awtomatisce wot swojich zwjazanych słužbow. Zo byšće to činił, dyrbiće so manuelnje wot wotrězka zwjazanych słužbow wotzjewić.
la-unlink-content-4 = Prjedy hač zwjazanje ze swojim kontom wotstronjeće, dyrbiće hesło nastajić. Bjez hesła njeje móžnosć za was, so po wotstronjenju zwjazanja z wašim kontom přizjewić.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Začinić
modal-cancel-button = Přetorhnyć
modal-default-confirm-button = Wobkrućić

## ModalMfaProtected

modal-mfa-protected-title = Wobkrućenski kod zapodać
modal-mfa-protected-subtitle = Pomhajće nam zwěsćić, zo wy sće kontowe informacije změnił
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Zapodajće kod, kotryž je so za { $expirationTime } mjeńšinu na <email>{ $email }</email> pósłał.
        [two] Zapodajće kod, kotryž je so za { $expirationTime } mjeńšinje na <email>{ $email }</email> pósłał.
        [few] Zapodajće kod, kotryž je so za { $expirationTime } mjeńšiny na <email>{ $email }</email> pósłał.
       *[other] Zapodajće kod, kotryž je so za { $expirationTime } mjeńšin na <email>{ $email }</email> pósłał.
    }
modal-mfa-protected-input-label = 6-městnowy kod zapodać
modal-mfa-protected-cancel-button = Přetorhnyć
modal-mfa-protected-confirm-button = Wobkrućić
modal-mfa-protected-code-expired = Je kod spadnył?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Nowy kod přez e-mejl pósłać.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Čas wašeho grata je wopačny.  Korigujće datum a čas swojeho grata a spytajće potom  hišće raz.

## Modal Verify Session

mvs-verify-your-email-2 = Wobkrućće swoju e-mejlowu adresu
mvs-enter-verification-code-2 = Zapodajće swój wobkrućenski kod
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Prošu zapodajće wobkrućenski kod, kotryž je so za 5 mjeńšin na <email>{ $email }</email> pósłał.
msv-cancel-button = Přetorhnyć
msv-submit-button-2 = Wobkrućić

## Settings Nav

nav-settings = Nastajenja
nav-profile = Profil
nav-security = Wěstota
nav-connected-services = Zwjazane słužby
nav-data-collection = Hromadźenje a wužiwanje datow
nav-paid-subs = Zapłaćene abonementy
nav-email-prefs = E-mejlowe nastajenja

## Page2faChange

page-2fa-change-title = Dwukročelowu awtentifikaciju změnić
page-2fa-change-success = Dwukročelowa awtentifikacija je so zaktualizowała
page-2fa-change-success-additional-message = Zo byšće wšě swoje zwjazane graty škitał, wy měł so wšudźe, hdźež tute konto wužiwaće, wotzjewić a so potom z pomocu swojeje noweje dwukročeloweje awtentifikacije zaso přizjewić.
page-2fa-change-totpinfo-error = Při wuměnjenju wašeho nałoženja dwukročeloweje awtentifikacije je zmylk nastał. Spytajće pozdźišo hišće raz.
page-2fa-change-qr-instruction = <strong>Krok 1:</strong> Skenujće tutón QR-kod z pomocu awtentifikaciskeho nałoženja, na přikład Duo abo Google Authenticator. To nowy zwisk wutworja, stare zwiski njebudu hižo fungować.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Zawěsćenske awtentifikaciske kody
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Při wuměnjenju wašich kodow za zawěsćensku awtentifikaciju je problem nastał
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Při wutworjenju wašich kodow za zawěsćensku awtentifikaciju je problem nastał
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Awtentifikaciske kody za zawěsćenje su so zaktualizowali
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Awtentifikaciske kody za zawěsćenje su so wutworili
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Wobchowajće je na městnje, na kotrež so dopominaće. Waše stare kody so wuměnja, po tym zo sće přichodny krok dokónčił.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Zapodajće kod, zo byšće wobkrućił, zo sće swoje kody składował. Waše stare zawěsćenske awtentifikaciske kody so znjemóžnja, hdyž je so tutón krok dokónčił.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Wopačny kod za zawěsćensku awtentifikaciju

## Page2faSetup

page-2fa-setup-title = Dwukročelowa awtentifikacija
page-2fa-setup-totpinfo-error = Při konfiguraciji dwukročeloweje awtentifikacije je zmylk nastał.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Tón kod korektny njeje. Spytajće hišće raz.
page-2fa-setup-success = Dwukročelowa awtentifikacija je zmóžnjena
page-2fa-setup-success-additional-message = Zo byšće wšě swoje zwjazane graty škitał, wy měł so wšudźe, hdźež tute konto wužiwaće, wotzjewić a so potom z pomocu dwukročeloweje awtentifikacije zaso přizjewić.

## Avatar change page

avatar-page-title =
    .title = Profilowy wobraz
avatar-page-add-photo = Foto přidać
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fotografować
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Foto wotstronić
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Znowa fotografować
avatar-page-cancel-button = Přetorhnyć
avatar-page-save-button = Składować
avatar-page-saving-button = Składuje so…
avatar-page-zoom-out-button =
    .title = Pomjeńšić
avatar-page-zoom-in-button =
    .title = Powjetšić
avatar-page-rotate-button =
    .title = Wjerćeć
avatar-page-camera-error = Kamera njeda so inicializować
avatar-page-new-avatar =
    .alt = nowy profilowy wobraz
avatar-page-file-upload-error-3 = Při nahrawanju wašeho profiloweho wobraza je problem nastał
avatar-page-delete-error-3 = Při hašenju wašeho profiloweho wobraza je problem nastał
avatar-page-image-too-large-error-2 = Wobrazowa dataja je přewulka za nahraće

## Password change page

pw-change-header =
    .title = Hesło změnić
pw-8-chars = Znajmjeńša 8 znamješkow
pw-not-email = Nic waša e-mejlowa adresa
pw-change-must-match = Nowe hesło wobkrućenju wotpowěduje
pw-commonly-used = Nic husto wužiwane hesło
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Wostańće wěsty – njewužiwajće hesła wjacekróć. Hlejće dalše pokiwy, zo byšće <linkExternal>sylne hesła wutworił</linkExternal>.
pw-change-cancel-button = Přetorhnyć
pw-change-save-button = Składować
pw-change-forgot-password-link = Sće hesło zabył?
pw-change-current-password =
    .label = Aktualne hesło zapodać
pw-change-new-password =
    .label = Nowe hesło zapodać
pw-change-confirm-password =
    .label = Nowe hesło wobkrućić
pw-change-success-alert-2 = Hesło je so zaktualizowało

## Password create page

pw-create-header =
    .title = Hesło wutworić
pw-create-success-alert-2 = Hesło je so nastajiło
pw-create-error-2 = Bohužel je při stajenju wašeho hesła problem nastał

## Delete account page

delete-account-header =
    .title = Konto zhašeć
delete-account-step-1-2 = Krok 1 z 2
delete-account-step-2-2 = Krok 2 z 2
delete-account-confirm-title-4 = Sće snano swoje { -product-mozilla-account(capitalization: "lower", case: "acc") } z jednym produktom abo z jednej słužbu  { -brand-mozilla } abo z wjacorymi z nich zwjazał, kotrež was wěsty a produktiwny we webje dźerža:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Daty { -brand-firefox } so synchronizuja
delete-account-product-firefox-addons = Přidatki { -brand-firefox }
delete-account-acknowledge = Prošu zhašejće swoje konto, zo byšće to wobkrućił:
delete-account-chk-box-1-v4 =
    .label = Wšě zapłaćene abonementy, kotrež maće, so wupowědźa
delete-account-chk-box-2 =
    .label = Móžeće składowane informacije a funkcije produktow { -brand-mozilla } zhubić
delete-account-chk-box-3 =
    .label = Waše składowane informacije njedadźa so snano wobnowić, hdyž tutu e-mejlowu adresu znowa aktiwizujeće
delete-account-chk-box-4 =
    .label = Rozšěrjenja, kotrež sće na addons.mozilla.org wozjewił, so zhašeja.
delete-account-continue-button = Dale
delete-account-delete-button-passwordless = Konto zhašeć
delete-account-password-input =
    .label = Hesło zapodać
delete-account-cancel-button = Přetorhnyć
delete-account-delete-button-2 = Zhašeć

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Synchronizowane daty zhašeć
delete-sync-data-back-button-title = Wróćo k nastajenjam
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Waše synchronizowane daty su so ze serwerow { -brand-mozilla } zhašeli.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Waše synchronizowane daty su so ze serwerow { -brand-mozilla } zhašeli. Daty budu so wróćo synchronizować, hdźežkuli sće hišće přizjewjeny.
delete-sync-data-error = Njemóžachmy waše synchronizowane daty ze serwerow { -brand-mozilla } zhašeć. Spytajće pozdźišo hišće raz.
delete-sync-data-sign-out-error = Waše synchronizowane daty su so ze serwerow { -brand-mozilla } zhašeli. Njemóžachmy na někotrych gratach wotzjewić. Spytajće pozdźišo hišće raz.

## Display name page

display-name-page-title =
    .title = Zwobraznjenske mjeno
display-name-input =
    .label = Zapodajće zwobraznjenske mjeno
submit-display-name = Składować
cancel-display-name = Přetorhnyć
display-name-update-error-2 = Při aktualizowanju wašeho zwobraznjenskeho mjena je problem nastał
display-name-success-alert-2 = Zwobraznjenske mjeno zaktualizowane

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Hesłowy kluč so wutworja…
page-passkey-add-follow-prompts = Slědujće namołwam na swojim graće.
page-passkey-add-cancel = Přetorhnyć

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Hesłowy kluč je so wutworił
page-passkey-add-error-system-v2 = Při wutworjenju wašeho hesłoweho kluča je problem nastał. Spytajće pozdźišo hišće raz.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Najnowša kontowa aktiwita
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Wjace pokazać
recent-activity-account-create-v2 = Konto załožene
recent-activity-account-disable-v2 = Konto znjemóžnjene
recent-activity-account-enable-v2 = Konto zmóžnjene
recent-activity-account-login-v2 = Kontowe přizjewjenje je so iniciěrowało
recent-activity-account-reset-v2 = Wróćostajenje je so iniciěrowało
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-mejlowe wotpokazanja zhašane
recent-activity-account-login-failure = Pospyt kontoweho přizjewjenja njeje so poradźiło
recent-activity-account-two-factor-added = Dwukročelowa awtentifikacija zmóžnjena
recent-activity-account-two-factor-requested = Dwukročelowa awtentifikacija požadana
recent-activity-account-two-factor-failure = Dwukročelowa awtentifikacija je so nimokuliła
recent-activity-account-two-factor-success = Dwukročelowa awtentifikacija wuspěšna
recent-activity-account-two-factor-removed = Dwukročelowa awtentifikacija wotstronjena
recent-activity-account-password-reset-requested = Konto je wróćostajenje hesła požadało
recent-activity-account-password-reset-success = Kontowe hesło je so wuspěšnje wróćo stajiło
recent-activity-account-recovery-key-added = Kontowy wobnowjenski kluč zmóžnjeny
recent-activity-account-recovery-key-verification-failure = Přepruwowanje kontoweho wobnowjenskeho kluča njeje so poradźiło
recent-activity-account-recovery-key-verification-success = Přepruwowanje kontoweho wobnowjenskeho kluča wuspěšne
recent-activity-account-recovery-key-removed = Kontowy wobnowjenski kluč je so wotstronił
recent-activity-account-password-added = Nowe hesło je so přidało
recent-activity-account-password-changed = Hesło je so změniło
recent-activity-account-secondary-email-added = Sekundarna e-mejlowa adresa je so přidała
recent-activity-account-secondary-email-removed = Sekundarna e-mejlowa adresa je so wotstroniła
recent-activity-account-emails-swapped = Primarne a sekundarne e-mejlowe adresy su zaměnjene
recent-activity-session-destroy = Wot posedźenja wotzjewjeny
recent-activity-account-recovery-phone-send-code = Telefonowy kod za wobnowjenje pósłany
recent-activity-account-recovery-phone-setup-complete = Konfiguracija wobnowjenskeho telefona dokónčena
recent-activity-account-recovery-phone-signin-complete = Přizjewjenje z wobnowjenskim telefonom dokónčene
recent-activity-account-recovery-phone-signin-failed = Přizjewjenje z wobnowjenskim telefonom njeporadźene
recent-activity-account-recovery-phone-removed = Wobnowjenski telefon wotstronjeny
recent-activity-account-recovery-codes-replaced = Wobnowjenski kod wuměnjeny
recent-activity-account-recovery-codes-created = Wobnowjenske kody wutworjene
recent-activity-account-recovery-codes-signin-complete = Přizjewjenje z wobnowjenskimi kodami dokónčene
recent-activity-password-reset-otp-sent = Wobkrućenski kod za wróćostajenje hesła je so pósłał
recent-activity-password-reset-otp-verified = Wobkrućenski kod za wróćostajenje hesła je so přepruwował
recent-activity-must-reset-password = Wróćostajenje hesło trěbne
recent-activity-account-recovery-phone-replace-complete = Wobnowjenske telefonowe čisło je wuměnjene
recent-activity-account-recovery-phone-replace-failure = Wuměnjenje wobnowjenskeho telefonoweho čisło je so nimokuliło.
recent-activity-account-two-factor-replace-success = Dwukročelowa awtentifikacija je wuměnjena
recent-activity-account-two-factor-replace-failure = Wuměnjenje dwukročeloweje awtentifikacije je so nimokuliło
recent-activity-account-recovery-phone-setup-failed = Konfiguracija wobnowjenskeho telefonoweho čisła je so nimokuliła
recent-activity-account-recovery-phone-reset-password-complete = Wróćostajenje hesła z wobnowjenskim telefonowym čisłom dokónčene
recent-activity-account-recovery-phone-reset-password-failed = Wróćostajenje hesła z wobnowjenskim telefonowym čisłom je so nimokuliło
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Awtorizowanje kontoweje změny trěbne
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Kontowa změna awtorizowana
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Awtorizowanje kontoweje změny je so nimokuliło
recent-activity-account-passkey-registration-success = Hesłowy kluč přidaty
recent-activity-account-passkey-registration-failure = Registracija hesłoweho kluča njeje so poradźiła
recent-activity-account-passkey-removed = Hesłowy kluč je so wotstronił
recent-activity-account-passkey-authentication-success = Přizjewjenje z hesłowym klučom je dokónčene
recent-activity-account-passkey-authentication-failure = Přizjewjenje z hesłowym klučom je so nimokuliło
recent-activity-account-passwordless-login-otp-sent = Přizjewjenski kod bjez hesła pósłany
recent-activity-account-passwordless-login-otp-failed = Přizjewjenski kod bjez hesła je so nimokulił
recent-activity-account-passwordless-login-otp-verified = Přizjewjenski kod bjez hesła přepruwowany
recent-activity-account-passwordless-registration-complete = Kontowa registracija bjez hesła dokónčena
recent-activity-account-recovery-codes-set = Wobnowjenske kody nastajene
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Hesłowy kluč je so za synchronizaciju zmóžnił
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Konfiguracija synchronizacije z hesłowym klučom je so nimokuliła
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Přistup hesłoweho kluča na synchronizaciju wotstronjeny
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Wotstronjenje přistupa hesłoweho kluča na synchronizaciju je so nimokuliło
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Synchronizaciski přistup z hesłowym klučom je so po wróćostajenju hesła wotstronił
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Druha kontowa aktiwita

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kontowy wobnowjenski kluč
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Wróćo k nastajenjam

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Čisło wobnowjenskeho telefona wotstronić
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = To <strong>{ $formattedFullPhoneNumber }</strong> jako waš wobnowjenski telefon wotstroni.
settings-recovery-phone-remove-recommend = Poručamy, při tutej metodźe wostać, dokelž je lóša, hač awtentifikaciske kody za zawěsćenje składować.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Jeli je zhašeće, zawěsćće, zo maće swoje składowane awtentifikaciske kody. <linkExternal>Wobnowjenske metody přirunać</linkExternal>
settings-recovery-phone-remove-button = Telefonowe čisło wotstronić
settings-recovery-phone-remove-cancel = Přetorhnyć
settings-recovery-phone-remove-success = Wobnowjenski telefon wotstronjeny

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Wobnowjenski telefon přidać
page-change-recovery-phone = Wobnowjenski telefon změnić
page-setup-recovery-phone-back-button-title = Wróćo k nastajenjam
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefonowe čisło změnić

## Add secondary email page

add-secondary-email-step-1 = Krok 1 z 2
add-secondary-email-error-2 = Při wutworjenje tuteje e-mejloweje adresy je problem nastał
add-secondary-email-page-title =
    .title = Druha e-mejlowa adresa
add-secondary-email-enter-address =
    .label = E-mejlowu adresu zapodać
add-secondary-email-cancel-button = Přetorhnyć
add-secondary-email-save-button = Składować
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-mejlowe maski njedadźa so jako sekundarna e-mejlow adresa wužiwać

## Verify secondary email page

add-secondary-email-step-2 = Krok 2 z 2
verify-secondary-email-page-title =
    .title = Druha e-mejlowa adresa
verify-secondary-email-verification-code-2 =
    .label = Zapodajće swój wobkrućenski kod
verify-secondary-email-cancel-button = Přetorhnyć
verify-secondary-email-verify-button-2 = Wobkrućić
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Prošu zapodajće wobkrućenski kod, kotryž je so za 5 mjeńšin na <strong>{ $email }</strong> pósłał.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } je so wuspěšnje přidała
verify-secondary-email-resend-code-button = Wobkrućenski kod hišće raz pósłać

##

# Link to delete account on main Settings page
delete-account-link = Konto zhašeć
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Wuspěšnje přizjewjeny. Waše { -product-mozilla-account } a daty aktiwne wostanu.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Wuslědźće, hdźež so waše informacije wotkrywaja a přewozmiće kontrolu
# Links out to the Monitor site
product-promo-monitor-cta = Dóstańće darmotny sken
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Wotkryjće přidatu runinu anonymneho přehladowanja a škita.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short } wobstarać

## Profile section

profile-heading = Profil
profile-picture =
    .header = Wobraz
profile-display-name =
    .header = Zwobraznjenske mjeno
profile-primary-email =
    .header = Primarna e-mejlowa adresa

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Krok { $currentStep } z { $numberOfSteps }.

## Security section of Setting

security-heading = Wěstota
security-password =
    .header = Hesło
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Wutworjeny: { $date }
security-not-set = Njenastajeny
security-action-create = Wutworić
security-set-password = Nastajće hesło, zo byšće wěste wěstotne funkcije konta synchronizował a wužiwał.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Najnowšu kontowu aktiwitu pokazać
signout-sync-header = Posedźenje je spadnyło
signout-sync-session-expired = Bohužel něšto je so nimokuliło. Prošu wotzjewće so z menija wobhladowaka a spytajće hišće raz.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Posedźenje je spadnjene

## SubRow component

tfa-row-backup-codes-title = Zawěsćenske awtentifikaciske kody
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Žane kody k dispoziciji
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kod zwostawacy
        [two] { $numCodesAvailable } kodaj zwostawacej
        [few] { $numCodesAvailable } kody zwostawace
       *[other] { $numCodesAvailable } kodow zwostawace
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Nowe kody wutworić
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Přidać
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = To je najwěsćiša wobnowjenska metoda, jeli njemóžeće swój mobilny grat abo awtentifikaciske nałoženje wužiwać.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Wobnowjenski telefon
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Žane telefonowe čisło přidate
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Změnić
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Přidać
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Wotstronić
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Wobnowjenski telefon wotstronić
tfa-row-backup-phone-delete-restriction-v2 = Jeli chceće swój wobnowjenski telefon wotstronić, přidajće zawěsćenske awtentifikaciske kody abo znjemóžńće najprjedy dwukročelowu awtentifikaciju, zo byšće wobešoł, zo so ze swojeho konta wuzamknjeće.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = To je najlóša wobnowjenska metoda, jeli njemóžeće swoje awtentifikaciske nałoženje wužiwać.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Informacije wo riziku padustwa SIM (SIM swap)
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Wutworjeny: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Posledni raz wužity: { $lastUsedDate }
passkey-sub-row-delete-title = Hesłowy kluč zhašeć
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } zhašeć
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Wotstronić
passkey-delete-modal-heading = Waš hesłowy kluč zhašeć?
passkey-delete-modal-content-v3 = Tutón hesłowy kluč so z wašeho konta wotstroni. Dyrbiće so z pomocu hesła, druheho hesłoweho kluča abo zwjazaneho konta přizjewić.
passkey-delete-modal-cancel-button = Přetorhnyć
passkey-delete-modal-confirm-button = Hesłowy kluč zhašeć
passkey-delete-success = Hesłowy kluč je so zhašał
passkey-delete-error = Při zhašenju wašeho hesłoweho kluča je problem nastał. Spytajće za mało mjeńšin hišće raz.
passkey-sub-row-rename-title = Hesłowy kluč přemjenować
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } přemjenować
passkey-rename-modal-heading = Hesłowy kluč přemjenować
passkey-rename-modal-description = Zapodajće nowe mjeno za tutón hesłowy kluč.
passkey-rename-input-label = Mjeno hesłoweho kluča
passkey-rename-save-button = Składować
passkey-rename-cancel-button = Přetorhnyć
passkey-rename-error-empty = Zapodajće mjeno za tutón hesłowy kluč
passkey-rename-error-too-long = Mjeno dyrbi mjenje hač 256 znamješkow wobsahować.
passkey-rename-error-invalid = Jenož pismiki, ličby, interpunkciske znamješka a symbole su dowolene.
passkey-rename-error-duplicate = Hesłowy kluč z tym mjenom hižo eksistuje
passkey-rename-success = Hesłowy kluč je so přemjenował
passkey-rename-error = Při přemjenowanju wašeho hesłoweho kluča je problem nastał. Spytajće za mało mjeńšin hišće raz.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Znjemóžnić
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Zmóžnić
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Sćele so…
switch-is-on = zapinjeny
switch-is-off = wupinjeny

## Sub-section row Defaults

row-defaults-action-add = Přidać
row-defaults-action-change = Změnić
row-defaults-action-disable = Znjemóžnić
row-defaults-status = Žadyn

## UnitRowPasskey

passkey-row-header = Hesłowe kluče
passkey-row-enabled = Zmóžnjeny
passkey-row-not-set = Njenastajeny
passkey-row-action-create = Wutworić
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Hesłowy kluč wutworić
passkey-row-description = Wosnadńće přizjewjenje a wěsćiše wužiwajo waš telefon abo druhi podpěrany grat, zo byšće so do swojeho konta dóstał.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Dalše informacije
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Sće wšě { $count } hesłowy kluč wužił. Zhašejće hesłowy kluč, zo byšće nowy wutworił.
        [two] Sće wšě { $count } hesłowej klučej wužił. Zhašejće hesłowy kluč, zo byšće nowy wutworił.
        [few] Sće wšě { $count } hesłowe kluče wužił. Zhašejće hesłowy kluč, zo byšće nowy wutworił.
       *[other] Sće wšě { $count } hesłowych klučow wužił. Zhašejće hesłowy kluč, zo byšće nowy wutworił.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Sće maksimalnu ličbu hesłowych klučow docpěł.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kontowy wobnowjenski kluč
rk-enabled = Zmóžnjeny
rk-not-set = Njenastajeny
rk-action-create = Wutworić
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Změnić
rk-action-remove = Wotstronić
rk-key-removed-2 = Kontowy wobnowjenski kluč je so wotstronił
rk-cannot-remove-key = Wobnowjenski kluč wašeho konta njeda so wotstronić.
rk-refresh-key-1 = Kontowy wobnowjenski kluč aktualizować
rk-content-explain = Wobnowće swoje informacije, hdyž sće swoje hesło zabył.
rk-cannot-verify-session-4 = Bohužel je při přepruwowanju wašeho posedźenja problem nastał
rk-remove-modal-heading-1 = Kontowy wobnowjenski kluč wotstronić?
rk-remove-modal-content-1 =
    Jeli waše hesło wróćo stajeće, njemóžeće swój
    kontowy wobnowjenski kluč wužiwać, zo byšće přistup k swojim datam měł. Njemóžeće tutu akciju cofnyć.
rk-remove-error-2 = Wobnowjenski kluč wašeho konta njeda so wotstronić
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Kontowy wobnowjenski kluč zhašeć

## Secondary email sub-section on main Settings page

se-heading = Druha e-mejlowa adresa
    .header = Druha e-mejlowa adresa
se-cannot-refresh-email = Bohužel je při aktualizowanju teje e-mejloweje adresy problem nastał.
se-cannot-resend-code-3 = Bohužel je při wospjetnym słanju wobkrućenskeho koda problem nastał
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } je nětko waša primarna e-mejlowa adresa
se-set-primary-error-2 = Bohužel je při měnjenju wašeje primarneje e-mejloweje adresy problem nastał
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } je so wuspěšnje zhašała
se-delete-email-error-2 = Bohužel je při hašenju teje e-mejloweje adresy problem nastał
se-verify-session-3 = Dyrbiće swoje aktualne posedźenje přepruwować, zo byšće tutu akciju wuwjedł
se-verify-session-error-3 = Bohužel je při přepruwowanju wašeho posedźenja problem nastał
# Button to remove the secondary email
se-remove-email =
    .title = E-mejlowu adresu wotstronić
# Button to refresh secondary email status
se-refresh-email =
    .title = E-mejlowu adresu aktualizować
se-unverified-2 = njewobkrućeny
se-resend-code-2 =
    Wobkručenje trěbne. <button>Sćelće wobkrućenski kod znowa</button>,
    jeli we wašim rjadowaku póstoweho dochada abo w spamowym rjadowaku njeje.
# Button to make secondary email the primary
se-make-primary = K primarnej adresy činić
se-default-content = Mějće přistup k swojemu kontu, jeli njemóžeće so pola swojeje primarneje e-mejloweje adresy přizjewić.
se-content-note-1 =
    Pokazka: Sekundarna e-mejlowa adresa waše informacije njewobnowi – trjebaće
    <a>kontowy wobnowjenski kluč</a> za to.
# Default value for the secondary email
se-secondary-email-none = Žana

## Two Step Auth sub-section on Settings main page

tfa-row-header = Dwukročelowa awtentifikacija
tfa-row-enabled = Zmóžnjeny
tfa-row-disabled-status = Znjemóžnjeny
tfa-row-action-add = Přidać
tfa-row-action-disable = Znjemóžnić
tfa-row-action-change = Změnić
tfa-row-button-refresh =
    .title = Dwukročelowu awtentifikaciju aktualizować
tfa-row-cannot-refresh =
    Bohužel je při aktualizowanju dwukročeloweje awtentfikacije
    problem nastał.
tfa-row-enabled-description = Waše konto so přez dwukročelowu awtentifikaciju škita. Dyrbiće jónkróćny hesłowy kod  z nałoženja awtentifikacije  zapodać, hdyž so pola swojeho { -product-mozilla-account } přizjewjeće.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Kak to waše konto škita
tfa-row-disabled-description-v2 = Wužiwajće nałoženje awtentifikacije třećeho poskićowarja jako druhi krok, zo byšće pomhał, swoje konto zawěsćił a přizjewće so.
tfa-row-cannot-verify-session-4 = Bohužel je při přepruwowanju wašeho posedźenja problem nastał
tfa-row-disable-modal-heading = Dwukročelowu awtentifikaciju znjemóžnić?
tfa-row-disable-modal-confirm = Znjemóžnić
tfa-row-disable-modal-explain-1 =
    Njemóžeće tutu akciju cofnyć. Maće tež
    móžnosć <linkExternal>swoje kody za zawěsćensku awtentifikaciju wuměnić</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Dwukročelowa awtentifikacija znjemóžnjena
tfa-row-cannot-disable-2 = Dwukročelowa awtentifikacija njeda so znjemóžnić
tfa-row-verify-session-info = Dyrbiće swoje aktualne posedźenje wobkrućić, zo byšće dwukročelowu awtentifikaciju konfigurował

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Hdyž pokročujeće, zwoliće do tole:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Wužiwanske wuměnjenja</termsLink> a <privacyLink>zdźělenka priwatnosće</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>Wužiwanske wuměnjenja</mozillaAccountsTos> a <mozillaAccountsPrivacy>zdźělenki priwatnosće</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Hdyž pokročujeće, zwoliće do <mozillaAccountsTos>wužiwanskich wuměnjenjow</mozillaAccountsTos> a <mozillaAccountsPrivacy>zdźělenki priwatnosće</mozillaAccountsPrivacy>

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = abo
continue-with-google-button = Dale z { -brand-google }
continue-with-apple-button = Dale z { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Njeznate konto
auth-error-103 = Wopačne hesło
auth-error-105-2 = Njepłaćiwy wobkrućenski kod
auth-error-110 = Njepłaćiwy token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Sće to přehusto spytał. Spytajće prošu pozdźišo hišće raz.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Sće to přehusto spytał. Spytajće za { $retryAfter } hišće raz.
auth-error-125 = Naprašowanje je so z přičinow wěstoty zablokowało
auth-error-129-2 = Sće njepłaćiwe telefonowe čisło zapodał. Prošu přepruwujće jo a spytajće hišće raz.
auth-error-138-2 = Njewobkrućene posedźenje
auth-error-139 = Druha e-mejlowa adresa dyrbi so wot adresy wašeho konta rozeznać
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Tuta e-mejlowa adresa je druhemu kontu wuměnjena. Spytajće pozdźišo hišće raz abo wužiwajće druhu e-mejlowu adresu.
auth-error-155 = TOTP-token njeje so namakał
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Awtentifikaciski kod za zawěsćenje njeje so namakał
auth-error-159 = Njepłaćiwy kontowy wobnowjenski kluč
auth-error-183-2 = Njepłaćiwy abo spadnjeny wobkrućenski kod
auth-error-202 = Funkcija zmóžnjena njeje
auth-error-203 = System k dispoziciji njesteji, spytajće za krótki čas hišće raz
auth-error-206 = Njeje móžno hesło wutworić, dokelž hesło je hižo nastajene
auth-error-214 = Čisło wobnowjenskeho telefona hižo eksistuje
auth-error-215 = Čisło wobnowjenskeho telefona njeeksistuje
auth-error-216 = Limit tekstoweje powěsće docpěty
auth-error-218 = Njeje móžno wobnowjenski telefon wotstronić, awtentifikaciske kody za zawěsćenje faluja.
auth-error-219 = Tute telefonowe čisło je so z přewjele kontami zregistrowało. Prošu spytajće druhe čisło.
auth-error-224 = Hesłowy kluč njeje so namakał
auth-error-225 = Hesłowy kluč je hižo zregistrowany
auth-error-226 = Limit za hesłowy kluč docpěty
auth-error-227 = Awtentifikacija hesłoweho kluča njeje so poradźiła
auth-error-228 = Registracija hesłoweho kluča njeje so poradźiła
auth-error-233 = Zo byšće hesłowy kluč wutworił, konfigurujće zawěru wobrazowki, PIN, porstowy wotćišć abo wobličowe spóznaće na swojim graće abo wěstotnym kluču. Spytajće potom hišće raz.
auth-error-238 = Přepruwowanje hesłoweho kluča njeje so poradźiło
auth-error-239 = Bohužel njemóžachmy waše konto zhašeć. Prošu spytajće hišće raz abo stajće so z teamom pomocy do zwiska, jeli problem dale eksistuje.
auth-error-240 = Konto je so znjemóžniło
auth-error-999 = Njewočakowany zmylk
auth-error-1001 = Přizjewjenski pospyt přetorhnjeny
auth-error-1002 = Posedźenje jo wotběžało. Přizjewće so, zo byšće pokročował.
auth-error-1003 = Local Storage abo placki su hišće znjemóžnjene
auth-error-1008 = Waše nowe hesło dyrbi druhe być
auth-error-1010 = Płaćiwe hesło trěbne
auth-error-1011 = Płaćiwa e-mejlowa adresa trěbna
auth-error-1018 = Waša wobkrućenska e-mejl je so runje wróćiła. Je e-mejlowa adresa wopak?
auth-error-1020 = E-mejlowa adresa je wopak napisana? firefox.com je njepłaćiwa e-mejlowa słužba
auth-error-1031 = Dyrbiće swoju starobu zapodać, zo byšće so registrował
auth-error-1032 = Dyrbiće płaćiwu starobu zapodać, zo byšće so registrował
auth-error-1054 = Njepłaćiwy kod za dwukročelowu awtentifikacija
auth-error-1056 = Njepłaćiwy kod za zawěsćensku awtentifikaciju
auth-error-1062 = Njepłaćiwe dalesposrědkowanje
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = E-mejlowa adresa je wopak napisana? { $domain } je njepłaćiwa e-mejlowa słužba
auth-error-1066 = E-mejlowe maski njedadźa so za wutworjenje konta wužiwać.
auth-error-1067 = Sće e-mejlowu adresu wopak napisał?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Čisło, kotrež so na { $lastFourPhoneNumber } kónči.
oauth-error-1000 = Něšto je so nimokuliło. Prošu začińće tutón rajtark a spytajće hišće raz.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Konfiguracija hesłoweho kluča njeje so poradźiła abo njeje k dispoziciji. Spytajće hišće raz abo wubjerće druhu metodu.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Konfiguracija hesłoweho kluča z tutym gratom k dispoziciji njeje. Pak je grat hižo zregistrowany pak konfiguraciski proces je so přetorhnył.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Konfiguracija hesłoweho kluča je so přetorhnyła. Spytajće hišće raz.
passkey-registration-canceled-v2 = Konfiguracija hesłoweho kluča je čas překročiła abo je so přetorhnyła.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Dalše informacije
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Waš wobhladowak abo grat hesłowe kluče njepodpěruje.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Dalše informacije
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Konfiguracija hesłoweho kluča njeda so dokónčić. Spytajće druhu metodu abo druhi grat.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Dalše informacije
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Hesłowe kluče njedadźa so na tutej stronje konfigurować. Wužiwajće wěste sydło a spytajće hišće raz.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Tutón hesłowy kluč je hižo zregistrowany. Wužiwajće jón, zo byšće so přizjewił abo přidajće druhi hesłowy kluč.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Njemóžachmy přistup k awtentifikatorej dóstać. Spytajće hišće raz abo wubjerće druhu metodu.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Konfiguracija hesłoweho kluča z tutym gratom k dispoziciji njeje. Spytajće druhu metodu abo druhi grat.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Konfiguracija hesłoweho kluča njeje so poradźiła. Spytajće hišće raz abo wubjerće druhu metodu.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Přizjewjenje z hesłowym klučom njeje móžne
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Spytajće hišće raz abo wužiwajće druhu přizjewjensku móžnosć.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Kak so hesłowe kluče wužiwaja
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Přizjewjenje z hesłowym klučom njeje so poradźiło abo njeje k dispoziciji. Spytajće hišće raz abo wubjerće druhu metodu.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Konfiguracija hesłoweho kluča z tutym gratom k dispoziciji njeje. Spytajće prošu hišće raz abo wubjerće druhu metodu.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Překročenje časa při naprašowanju hesłoweho kluča. Spytajće prošu hišće raz.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Přizjewjenje z hesłowym klučom je čas překročił. Spytajće hišće raz.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Waš wobhladowak abo grat hesłowe kluče njepodpěruje.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Hesłowe kluče njedadźa so na tutej stronje wužiwać. Přepruwujće, hač sće na korektnym wěstym sydle a spytajće hišće raz.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Něšto je so z wašim hesłowym klučom nimokuliło. Spytajće hišće raz abo wužiwajće druhu přizjewjensku metodu.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Njemóžachmy přistup k awtentifikatorej dóstać. Spytajće hišće raz abo wubjerće druhu přizjewjensku metodu.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Něšto je so nimokuliło. Spytajće hišće raz abo wubjerće druhu přizjewjensku metodu.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Hesłowy kluč njeje so spóznał. Wužiwajće druhu přizjewjensku metodu.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Sće pola { -brand-firefox } přizjewjeny
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-mejlowa adresa je so wobkrućiła
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Přizjewjenje je so wobkrućiło
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Přizjewće so pola tutoho { -brand-firefox }, zo byšće zarjadowanje dokónčił
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Přizjewić
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Chceće dalše graty přidać? Přizjewće so pola { -brand-firefox }x, na druhim graće zo byšće zarjadowanje dokónčił
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Přizjewće so pola { -brand-firefox }, na druhim graće zo byšće zarjadowanje dokónčił
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Chceće swoje rajtarki, zapołožki a hesła na druhim graće dóstać?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Z druhim gratom zwjazać
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Nic nětko
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Přizjewće so pola { -brand-firefox } za Android, zo byšće zarjadowanje dokónčił
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Přizjewće so pola { -brand-firefox } za iOS, zo byšće zarjadowanje dokónčił
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Z druhim gratom zwjazać

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Local storage a placki su trěbne
cookies-disabled-enable-prompt-2 = Prošu zmóžńće placki a lokalny składowak we wašim wobhladowaku, zo byšće přistup k swojemu { -product-mozilla-account(capitalization: "lower", case: "dat") } měł. To funkcije zmóžnja, kaž na přikład spomjatkowanje přez posedźenja.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Hišće raz spytać
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Dalše informacije
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Placki a lokalny składowak su trěbne

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Přizjewić abo konto załožić
index-header = Zapodajće swoju e-mejlowu adresu
index-sync-header = Dale k swojemu kontu { -product-mozilla-account }
index-sync-subheader = Synchronizujće swoje hesła, rajtarki a zapołožki wšudźe, hdźež { -brand-firefox } wužiwaće.
index-relay-header = E-mejlowu masku wutworić
index-relay-subheader = Prošu podajće e-mejlowu adresu, na kotruž chceće mejlki wot swojeje maskowaneje e-mejle dale sposrědkować.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Dale k { $serviceName }
index-subheader-default = Dale ke kontowym nastajenjam
index-cta = Registrować abo přizjewić
index-account-info = Konto { -product-mozilla-account } tež přistup k wjace produktam škita datow wot { -brand-mozilla } zmóžnja.
index-email-input =
    .label = Zapodajće swoju e-mejlowu adresu
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Konto je so wuspěšnje zhašało
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Waše synchronizowane daty su so ze serwerow { -brand-mozilla } zhašeli.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Waše synchronizowane daty su so ze serwerow { -brand-mozilla } zhašeli. Daty budu so wróćo synchronizować, hdźežkuli sće hišće přizjewjeny.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Waša wobkrućenska e-mejl je so runje wróćiła. Je e-mejlowa adresa wopak?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Hesło přichodny raz přeskočić?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Sće přizjewjeny a synchronizacija je zmóžnjena
inline-passwordless-sync-setup-heading = Hesło přichodny raz přeskočić?
inline-passwordless-sync-setup-description = Wužiwajće tutón hesłowy kluč, zo byšće so spěšnišo přizjewił.
inline-passwordless-sync-setup-enable-button = Hesłowy kluč zmóžnić
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Zmóžnja so…
inline-passwordless-sync-setup-not-now-button = Nic nětko
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Hesłowy kluč je za synchronizaciske přizjewjenje zmóžnjeny
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Wobkrućenje hesłoweho kluča so njekónči
inline-passwordless-sync-setup-error-cancelled-description = Wobkrućće ze swojim hesłowym klučom, zo byšće hesło přichodny raz přeskočił.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Njemóžachmy tutón hesłowy kluč za synchronizaciske přizjewjenje zmóžnić. Budźeće přichodny raz waše hesło trjebać.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Hopla! Njemóžachmy waš kontowy wobnowjenski kluč wutworić. Prošu spytajće pozdźišo hišće raz.
inline-recovery-key-setup-recovery-created = Kontowy wobnowjenski kluč je so wutworił
inline-recovery-key-setup-download-header = Zawěsćće swoje konto
inline-recovery-key-setup-download-subheader = Sćehńće a składujće jón nětko
inline-recovery-key-setup-download-info = Składujće tutón kluč na městnje, na kotrež so dopominaće – njemóžeće so k tutej stronje pozdźišo wróćić.
inline-recovery-key-setup-hint-header = Wěstotne poručenje
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Kontowy wobnowjenski kluč wutworić
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Sćehńće swój kontowy wobnowjenski kluč
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Pokaz na wobnowjenski kluč přidać
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Wubjerće wobnowjensku metodu
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Składujće swoje zawěsćenske kody
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Zawěsćenski kode wobkrućić
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Wobnowjenski telefon přidać
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Waš wobnowjenski telefon wobkrućić
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Dwukročelowa awtentifikacija

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Instalaciju přetorhnyć
inline-totp-setup-continue-button = Dale
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Požadajće awtentifikaciske kody z jednoho z <authenticationAppsLink>tutych awtentifikaciskich nałoženjow</authenticationAppsLink>, zo byšće swojemu kontu wěstotnu runinu přidał.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Zmóžńće dwukročelowu awtentifikaciju, <span>zo byšće z kontowymi nastajenjemi pokročował</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Zmóžńće dwukročelowu awtentifikaciju, <span>zo byšće z { $serviceName } pokročował</span>
inline-totp-setup-ready-button = Hotowy
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Skenujće awtentifikaciski kod, <span>zo byšće z { $serviceName } pokročował</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Zapodajće kod z ruku, <span>zo byšće z { $serviceName } pokročował</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Skenujće awtentifikaciski kod, <span>zo byšće z kontowymi nastajenjemi pokročował</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Zapodajće kod z ruku, <span>zo byšće z kontowymi nastajenjemi pokročował</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Zapodajće tutón tajny kluč do swojeho awtentifikaciskeho nałoženja. <toggleToQRButton>QR-kod město toho skenować?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Skenujće QR-kod w swojim awtentifikaciskim nałoženju a zapodajće potom awtentifikaciski kod, kotryž so k dispoziciji staja. <toggleToManualModeButton>Njemóžeće kod skenować?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Hdyž proces je dokónčeny, so awtentifikaciske kody wutworjeja, kotrež móžeće zapodać.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Awtentifikaciski kod
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Awtentifikaciski kod trěbny
tfa-qr-code-alt = Wužiwajće kod { $code }, zo byšće dwukročelowu awtentifikaciju w podpěranych nałoženjach připrawił.
inline-totp-setup-page-title = Dwukročelowa awtentifikacija
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Dwukročelowu awtentifikaciju konfigurować
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Waše nałoženje awtentifikacije zwjazać

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Strona njeje so namakała
page-not-found-description = Strona, kotruž sće požadał, njeje so namakała. Smy powěsć dóstali a porjedźimy skóncowane wotkazy.
page-not-found-home-button = Startowa strona
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Strona njeje so namakała

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Sće so runje pola { -brand-firefox } přizjewił?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Haj, grat schwalić
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Jeli njejsće to był wy, <a>změńće swoje hesło</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Přizjewjenje { -brand-firefox } schwalić

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Grat je zwjazany
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Synchronizujeće nětko z: { $deviceFamily } na { $deviceOS }
pair-auth-complete-sync-benefits-text = Nětko maće přistup k swojim wočinjenym rajtarkam, hesłam a zapołožkam na wšěch swojich gratach.
pair-auth-complete-see-tabs-button = Rajtarki ze synchronizowanych gratow pokazać
pair-auth-complete-manage-devices-link = Graty rjadować

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Sće hotowy, zo byšće někotre rajtarki pósłał
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } za { $deviceOS } je zwjazany.
pair-auth-complete-send-tab-benefits = Móžeće hnydom wočinjene rajtarki, hesła zapołožki mjez gratami pósłać.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Grat je zwjazany
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Hotowy za słanje rajtarkow

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Zapodajće awtentifikaciski kod, <span>zo byšće z kontowymi nastajenjemi pokročował</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Zapodajće awtentifikaciski kod, <span>zo byšće z { $serviceName } pokročował</span>
auth-totp-instruction = Wočińće swoje awtentifikowanske nałoženje a zapodajće k dispoziciji stajeny awtentifikaciski kod.
auth-totp-input-label = 6-městnowy kod zapodać
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Wobkrućić
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Awtentifikaciski kod trěbny
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Z dwukročelowej awtentifikaciju koplować

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Schwalenje je nětko <span>wot wašeho druheho grata</span> trěbne
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Na wašim druhim graće schwalić

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Koplowanje gratow njeje so poradźiło
pair-failure-message-v2 = Instalaciski proces njeda so dokónčić. Prošu přizjewće so ze swojej e-mejlowej adresu.
pair-failure-try-again-link = Hišće raz spytać
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Koplowanje gratow njeje so poradźiło

## Pair index page

pair-sync-header = { -brand-firefox } na swójim šmóratce abo tableće synchronizować
pair-cad-header-v2 = Z druhim gratom zwjazać
pair-already-have-firefox-paragraph = Maće hižo { -brand-firefox } na šmóratce abo tableće?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synchronizujće swój grat
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Abo sćehńće
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Skenujće jón, zo byšće { -brand-firefox } za mobilny grat sćahnył, abo sćelće sej <linkExternal>sćehnjenski wotkaz</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Nic nětko
pair-take-your-data-message = Wzmiće swoje rajtarki, zapołožki a hesła wšudźe, hdźež { -brand-firefox } wužiwaće.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Prěnje kroki
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-kod

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchronizujće swoje dožiwjenje { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Wobhladajće sej swoje składowane hesła, rajtarki, přehladowansku historiju a wjace – na wšěch swojich gratach.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Sćehńće abo wočińće { -brand-firefox } na graće, na kotrymž chceće rajtarki pósłać
# Legend for the radio button fieldset
pair-choice-legend = Wubjerće nastajenje, zo byšće pokročował:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Mam hižo { -brand-firefox } za mobilne graty
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Startujće swoju synchronizaciju, jeli hižo { -brand-firefox } na swojim mobilnym graće maće.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nimam { -brand-firefox } za mobilne graty
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Sćehńće { -brand-firefox } do swojeho mobilneho grata a startujće potom swoju synchronizaciju.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Dale
# Success banner shown after signing in
pair-signed-in-successfully = Wuspěšnje přizjewjeny!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Konto je so wutworiło. Synchronizujeće nětko.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Hesło je so wutworiło. Synchronizujeće nětko.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = { -brand-firefox } za mobilne graty sćahnyć
# Description for the download screen
pair-download-description = Zo byšće { -brand-firefox } na swojim telefonje abo tableće synchronizował, dyrbiće najprjedy { -brand-firefox } za mobilne graty sćahnyć. Tak to dźe:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Krok { $stepNumber }</b>: Skenujće tutón QR-kod z kameru na swojim mobilnym graće, zo byšće { -brand-firefox } sćahnył:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Krok { $stepNumber }</b>: Wubjerće „Dale k synchronizaciji“, zo byšće swoje dožiwjenje { -brand-firefox } na swojim mobilnym graće synchronizował.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Dale k synchronizaciji
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Druhi grat zwjazać
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Rajtarki na druhi grat pósłać
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = { -brand-firefox } za mobilne graty sćahnyć

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Grat je zwjazany
pair-success-message-2 = Koplowanje je so poradźiło.
pair-success-tab-close-message = Tutón rajtark so awtomatisce přez { -brand-firefox } začini.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Grat je zwjazany

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Wobkrućće koplowanje <span>za { $email }</span>
pair-supp-allow-confirm-button = Koplowanje wobkrućić
pair-supp-allow-cancel-link = Přetorhnyć
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Koplowanje wobkrućić

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Schwalenje je nětko <span>wot wašeho druheho grata</span> trěbne
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Na wašim druhim graće schwalić

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Z nałoženjom koplować
pair-unsupported-message = Sće systemowu kameru wužił? Dyrbiće w nałoženju { -brand-firefox } koplować.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Hopla! Po wšěm zdaću { -brand-firefox } njewužiwaće.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Wužiwajće { -brand-firefox } a wočińće tutu stronu, zo byšće z druhim gratom zwjazał.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Hopla! Po wšěm zdaću { -brand-firefox } njewužiwaće.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Waš mobilny grat z wašim kontom { -product-mozilla-account } zwjazać
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Wočińće { -brand-firefox } na swojim ličaku, wopytajće <b>firefox.com/pair</b> a slědujće instrukcijam na wobrazowce, zo byšće swój mobilny grat zwjazał.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Dalše informacije
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Hopla! Něšto je so nimokuliło.
pair-unsupported-desktop-firefox-fallback-message-v2 = Prošu začińće tutón rajtark a spytajće hišće raz.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } trěbny
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Z nałoženjom koplować
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Waš mobilny grat zwjazać
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Něšto je so nimokuliło

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Přizjewjenje schwalić?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Haj, přizjewjenje schwalić
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = To wy njejsće? <changePassword>Změńće swoje hesło</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Přizjewjenje schwalić

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Na swojim mobilnym graće pokročować
pair2-authority-continue-on-mobile-description = Slědujće krokam na swojim telefonje abo tableće.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Přetorhnyć
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Na swojim mobilnym graće pokročować

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = { -brand-firefox } za synchronizaciju wočinić
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Zo byšće synchronizaciju na gratach konfigurował, wočińće { -brand-firefox } na tutym graće a wopytajće <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox } scahnyć
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = { -brand-firefox } za synchronizaciju wočinić

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Skenujće, zo byšće ze swojim mobilnym gratom zwjazał
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Skenujće QR-kod ze swojim telefonom abo tabletom, zo byšće swoje zapołožki, rajtarki { -brand-firefox } a wjace synchronizował.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-kod za zwjazowanje z wašim mobilnym gratom
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Druhe móžnosće přizjewjenja
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Mjeztym přeskočić
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Skenujće, zo byšće ze swojim mobilnym gratom zwjazał

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Waš grat je zwjazany
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Synchronizacija je po puću. Móže chwilku trać, doniž so waše synchronizowane daty njejewja. Móžeće woměrnje dale přehladować.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Nastajenja synchronizacije rjadować
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Grat je zwjazany

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Chceće hišće grat zwjazać?
pair2-authority-timeout-and-cancel-timeout-description = Zda so, zo smy čas překročili. Spytajće hišće raz, jeli hišće chceće swój mobilny grat zwjazać a swoje daty { -brand-firefox } synchronizować.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Přetorhnjeny
pair2-authority-timeout-and-cancel-canceled-description = Jeli swoje měnjenje měnjeće abo chceće druhi grat zwjazać, spytajće hišće raz.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Hišće raz spytać
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Nastajenja synchronizacije
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Čas zwiska překročeny
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Koplowanje přetorhnjene

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Jedyn posledni krok k synchronizaciji
pair2-supplicant-approve-sign-in-instruction = Zwolće do přizjewjenja na swojim ličaku.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Přetorhnyć
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Jedyn posledni krok k synchronizaciji

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Tutón grat z wašim kontom zwjazać?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Zwjazać
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Přetorhnyć
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Tutón grat zwjazać

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = { -brand-firefox } na tutym graće wočinić
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Sćehńće { -brand-firefox }, zo byšće zapołožki, historiju a wjace přez graty synchronizował.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Z { -brand-firefox } pokročować
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } so wočinja …
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox } scahnyć
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Mam hižo { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Dalše informacije
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = { -brand-firefox } na tutym graće wočinić

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Koplowanje w nałoženju dokónčić

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Grat zwjazać
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Wočińće { -brand-firefox } na swojim ličaku a wopytajće <b>firefox.com/pair</b> a slědujće instrukcijam na wobrazowce, zo byšće swój mobilny grat zwjazał.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Dalše informacije
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Hotowy za skenowanje

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Waš grat je zwjazany
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Synchronizacija je po puću. Móže chwilku trać, doniž so waše synchronizowane daty njejewja. Móžeće woměrnje dale přehladować.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Grat je zwjazany

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Zda so, zo smy čas překročili
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Zo byšće swój mobilny grat zwjazał a swoje daty { -brand-firefox } synchronizował, wopytajće <b>firefox.com/pair</b> na swojim ličaku.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Přetorhnjeny
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Zo byšće grat kóždy čas zwjazał, wopytajće <b>firefox.com/pair</b> na swojim ličaku.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Grat je hižo přizjewjeny
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Zo byšće so ze swojim desktopowym kontom zwjazał, wotzjewće so wot { -brand-firefox } na tutym graće a wopytajće potom <b>firefox.com/pair</b> na swojim ličaku, zo byšće přizjewjenje dokónčił.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Čas zwiska překročeny
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Koplowanje přetorhnjene
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Grat je hižo přizjewjeny

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } chce přistup k:
permissions-label-email = E-mejlowa adresa
permissions-label-display-name = Pokazowane mjeno
permissions-label-avatar = Kontowy wobraz
permissions-continue-button = Dale
permissions-cancel-button = Přetorhnyć
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Prawa přepruwować

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Změńće prošu swoje hesło
force-password-change-info = Smy podhladne zadźerženje we wašim konće { -product-mozilla-account } zwěsćili. Zo byšće swoje konto škitał, wutworće prošu nowe hesło. Wužiwajće te hesło, zo byšće so zaso pola słužbow swojeho konta { -product-mozilla-account } přizjewił.
force-password-change-data-info = Synchronizowana historija, zapołožki, přizjewjenja a druhe wosobinske daty so njezhubja.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Změńće swoje hesło

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } wobkrućene
service-welcome-signin-success-banner = Wuspěšnje přizjewjeny!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Přichodny krok: VPN zmóžnić
service-welcome-vpn-description = Dalši krok, zo by so priwatnosć wašeho wobhladowaka skrućiła. Přeńdźće k wočinjenemu woknu a zmóžńće jón.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN zmóžnić

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Wutworće hesło za synchronizaciju
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = To waše daty zaklučuje. Dyrbi so wot kontoweho hesła { -brand-google } abo { -brand-apple } rozeznać.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Tute hesło waše synchronizowane daty zaklučuje a wobchowuje je wěsće.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Wutworće hesło za synchronizaciju

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Prošu čakajće, budźeće so k awtorizowanemu nałoženju dale posrědkować.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Zapodajće swój kontowy wobnowjenski kluč
account-recovery-confirm-key-instruction = Tutón kluč waše zaklučowane přehladowanske daty, na přikład hesła a zapołožki, ze serwerow { -brand-firefox } wobnowja.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Zapodajće swój 32-znamješkowy kontowy wobnowjenski kluč
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Waš składowanski pokaz je:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Dale
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Njemóžeće swój kontowy wobnowjenski kluč namakać?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Hesło z wobnowjenskim klučom wróćo stajić

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Nowe hesło wutworić
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Hesło je so nastajiło
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Bohužel je při stajenju wašeho hesła problem nastał
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Kontowy wobnowjenski kluč wužiwać
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Waše hesło bu wróćo stajene.
reset-password-complete-banner-message = Njezabywajće nowy kontowy wobnowjenski kluč ze swojich nastajenjow { -product-mozilla-account } generěrować, zo byšće přichodnym přizjewjenskim problemam zadźěwał.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Nowe hesło wutworić
confirm-backup-code-reset-password-input-label = 10-městnowy kod zapodać
confirm-backup-code-reset-password-confirm-button = Wobkrućić
confirm-backup-code-reset-password-subheader = Zapodajće kod za zawěsćensku awtentifikaciju
confirm-backup-code-reset-password-instruction = Zapodajće jedyn z kodow za jónkróćne wužiwanje, hdyž dwukročelowu awtentifikaciju konfigurujeće.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Sće wuzamknjeny?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Hesło ze zawěsćenskim kodom wróćo stajić

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Přepruwujće swoju e-mejl
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Smy wobkrućenski kod do <span>{ $email }</span> pósłali.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Zapodajće 8-městnowy kod za 10 mjeńšin
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Dale
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Kod znowa słać
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Wužiwajće druhe konto
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Hladajće do swojich mejlkow, zo byšće swoje hesło wróćo stajił

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Stajće swoje hesło wróćo
confirm-totp-reset-password-subheader-v2 = Zapodajće kod za dwukročelowu awtentifikaciju
confirm-totp-reset-password-instruction-v2 = Zmóžńće swoje <strong>nałoženje awtentizowanja</strong>, zo byšće swoje hesło wróćo stajił.
confirm-totp-reset-password-trouble-code = Maće problemy při zapodawanju koda?
confirm-totp-reset-password-confirm-button = Wobkrućić
confirm-totp-reset-password-input-label-v2 = 6-městnowy kod zapodać
confirm-totp-reset-password-use-different-account = Druhe konto wužiwać
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Hesło z dwukročelowej awtentifikaciju wróćo stajić

## ResetPassword start page

password-reset-flow-heading = Stajće swoje hesło wróćo
password-reset-forgot-heading = Sće swoje hesło zabył?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Spytajće sej z { -brand-google }, { -brand-apple } abo hesłowym klučom město toho přizjewić.</signInLink> Abo zapodajće swoju e-mejlowu adresu a budźemy wam kode słać, zo byšće swoje hesło wróćo stajił.
password-reset-email-input =
    .label = Zapodajće swoju e-mejlowu adresu
password-reset-submit-button-2 = Dale
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Wróćostajenje wašeho hesła móže so na to wuskutkować, hač móžeće synchronizowane daty wobhladowaka wobnowić. <learnMoreLink>Dalše informacije</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Stajće swoje hesło wróćo

## ResetPasswordConfirmed

reset-password-complete-header = Waše hesło je so wróćo stajiło
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Dale k { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Hesło je so wróćo stajiło

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Waše hesło wróćo stajić
password-reset-recovery-method-subheader = Wubjerće wobnowjensku metodu
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Přeswědčće so, zo wy swoje wobnowjenske metody wužiwaće.
password-reset-recovery-method-phone = Wobnowjenski telefon
password-reset-recovery-method-code = Zawěsćenske awtentifikaciske kody
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kod zwostawacy
        [two] { $numBackupCodes } kodaj zwostawacej
        [few] { $numBackupCodes } kody zwostawace
       *[other] { $numBackupCodes } kodow zwostawace
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Při słanju koda na waš wobnowjenski telefon je problem nastał
password-reset-recovery-method-send-code-error-description = Prošu spytajće pozdźišo hišće raz abo wužiwajće swoje awtentifikaciske kody za zawěsćenje.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Hesło z wobnowjenskej metodu wróćo stajić

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Stajće swoje hesło wróćo
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Wobnowjenski kod zapodać
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = 6-městnowy kod je so na telefonowe čisło pósłał, kotrež so na <span>{ $lastFourPhoneDigits }</span> kónči. Tutón kod za 5 mjeńšin płaćiwosć zhubi. Njezdźělejće nikomu tutón kod.
reset-password-recovery-phone-input-label = 6-městnowy kod zapodać
reset-password-recovery-phone-code-submit-button = Wobkrućić
reset-password-recovery-phone-resend-code-button = Kod znowa słać
reset-password-recovery-phone-resend-success = Kod je so pósłał
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Sće wuzamknjeny?
reset-password-recovery-phone-send-code-error-heading = Při słanju koda je problem nastał
reset-password-recovery-phone-code-verification-error-heading = Při přepruwowanju wašeho koda je problem nastał
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Prošu spytaj pozdźišo hišće raz.
reset-password-recovery-phone-invalid-code-error-description = Kod je njepłaćiwy abo zestarjeny.
reset-password-recovery-phone-invalid-code-error-link = Awtentifikaciske kody za zawěsćenje město toho wužiwać?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Hesło z wobnowjenskim telefonom wróćo stajić
reset-password-with-recovery-key-verified-page-title = Hesło je so wuspěšnje wróćo stajiło
reset-password-complete-new-password-saved = Nowe hesło je so składowało!
reset-password-complete-recovery-key-created = Nowy kontowy wobnowjenski kluč je so wutworił. Sćehńće a składujće jón nětko.
reset-password-complete-recovery-key-download-info =
    Tutón kluč je bytostny za
    datowe wobnowjenje, jeli swoje hesło zabywaće. <b>Sćehńće a składujće jón nětko wěsće
    dokelž pozdźišo k tutej stronje hižo přistup nimaće.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Pokaz na wobnowjenski kluč přidać

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Zmylk 500
server-error-description = Božo mój, něšto je so nimokuliło. Smy so informowali a damy so do wotstronjenja problema.
server-error-home-button = Startowa strona
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Serwerowy zmylk

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Zmylk:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Přizjewjenje so wobkrućuje…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Wobkrućenski zmylk
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Wobkrućenski wotkaz spadnjeny
signin-link-expired-message-2 = Wotkaz, na kotryž sće kliknył, je spadnjeny abo je so hižo wužiwał.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Wobkrućenski zmylk přizjewjenja
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Přizjewjenje so wobkruća

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Zapodajće swoje hesło
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Přizjewić
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Wubjerće přizjewjensku metodu
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Zapodajće swoje hesło <span>za swoje { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Synchronizaciju započeć
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Dale k { $serviceName }
signin-subheader-without-logo-default = Dale ke kontowym nastajenjam
signin-button = Přizjewić
signin-header = Přizjewić
signin-use-a-different-account-link = Druhe konto wužiwać
signin-forgot-password-link = Sće hesło zabył?
signin-password-button-label = Hesło
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.
signin-code-expired-error = Kod je spadnjeny. Prošu přizjewće so znowa.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Něšto je so nimokuliło. Prošu přizjewće so hišće raz.
signin-account-locked-banner-heading = Stajće swoje hesło wróćo
signin-account-locked-banner-description = Smy waše konto zawrěli, zo bychmy was před podhladnej aktiwitu škitali.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Stajće swoje hesło wróćo, zo byšće so přizjewił

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Wotkazej, na kotryž sće kliknył, znamješka faluja, a je snano přez waš e-mejlowy program wobškodźeny. Kopěrujće adresu kedźbliwje a spytajće hišće raz.
report-signin-header = Njeawtorizowane přizjewjenje zdźělić?
report-signin-body = Sće mejlku wo spytanym přistupu na swoje konto dóstał. Chceće tutu aktiwitu jako podhladnu zdźělić?
report-signin-submit-button = Aktiwitu zdźělić
report-signin-support-link = Čehodla so to stawa?
report-signin-error = Bohužel je při słanju wašeje rozprawy problem nastał.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Njeawtorizowane přizjewjenje zdźělić
signin-bounced-header = Bohužel je waše konto zawrjene.
# $email (string) - The user's email.
signin-bounced-message = Wobkrućenska e-mejlka, kotruž smy na { $email } pósłali, je so wróćiła a smy waše konto zawrěli, zo bychmy waše daty { -brand-firefox } škitali.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Jeli to je płaćiwa adresa, <linkExternal>informujće nas</linkExternal> a móžemy pomhać, waše konto wotewrěć.
signin-bounced-create-new-account = Tuta e-mejlowa hižo wam njesłuša? Załožće konto
back = Wróćo
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Konto je zawrjene

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Přizjewjenje dokónčić
signin-passkey-fallback-heading = Zapodajće swoje hesło, zo byšće synchronizował
signin-passkey-fallback-body = Zo byšće swoje daty wěste wobchował, dyrbiće swoje hesło zapodać, hdyž tutón hesłowy kluč wužiwaće.
signin-passkey-fallback-password-label = Hesło
signin-passkey-fallback-continue = Dale
signin-passkey-fallback-forgot-password-link = Sće hesło zabył?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Hesło je na tutym graće trěbne
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Tutón wobhladowak abo grat njemóže waš hesłowy kluč wužiwać, zo by so za synchronizaciju přizjewił.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Waš hesłowy kluč njemóžeše synchronizaciju wotewrić
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Něšto je so nimokuliło, tohodla trjebaće tónkróć swoje hesło.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Dalše informacije
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Zapodajće swoje hesło, zo byšće synchronizował

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Wobkrućenski kod zapodać
signin-passwordless-code-subheading = Přizjewjenje jenož jedyn krok traje, hdyž tutón kod wužiwaće.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Zapodajće kod, kotryž je so za { $expirationMinutes } mjeńšinu na <email>{ $email }</email> pósłał.
        [two] Zapodajće kod, kotryž je so za { $expirationMinutes } mjeńšinje na <email>{ $email }</email> pósłał.
        [few] Zapodajće kod, kotryž je so za { $expirationMinutes } mjeńšiny na <email>{ $email }</email> pósłał.
       *[other] Zapodajće kod, kotryž je so za { $expirationMinutes } mjeńšin na <email>{ $email }</email> pósłał.
    }
signin-passwordless-code-input-label-v2 = 6-městnowy kod zapodać
signin-passwordless-code-confirm-button = Wobkrućić
signin-passwordless-code-required-error = Wobkrućenski kod trěbny
signin-passwordless-code-expired = Je kod spadnył?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Nowy kod za { $seconds } sekundu přez e-mejl słać
        [two] Nowy kod za { $seconds } sekundźe přez e-mejl słać
        [few] Nowy kod za { $seconds } sekundy přez e-mejl słać
       *[other] Nowy kod za { $seconds } sekundow přez e-mejl słać
    }
signin-passwordless-code-resend-link = Nowy kod přez e-mejl pósłać.
signin-passwordless-code-resend-error = Něšto je so nimokuliło. Nowy kod njeda so słać.
signin-passwordless-code-other-account-link = Wužiwajće druhe konto

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registrowanje jenož jedyn krok traje, hdyž tutón kod wužiwaće.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Dwukročelowa awtentifikacija je za waše konto zmóžnjena. Prošu přizjewće so ze swojim hesłom.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Z e-mejlowym kodom přizjewić
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Z e-mejlowym kodom registrować

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Přizjewić
signin-recovery-method-subheader = Wubjerće wobnowjensku metodu
signin-recovery-method-details = Přeswědčće so, zo wy swoje wobnowjenske metody wužiwaće.
signin-recovery-method-phone = Wobnowjenski telefon
signin-recovery-method-code-v2 = Zawěsćenske awtentifikaciske kody
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kod zwostawacy
        [two] { $numBackupCodes } kodaj zwostawacej
        [few] { $numBackupCodes } kody zwostawace
       *[other] { $numBackupCodes } kodow zwostawace
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Při słanju koda na waš wobnowjenski telefon je problem nastał
signin-recovery-method-send-code-error-description = Prošu spytajće pozdźišo hišće raz abo wužiwajće swoje awtentifikaciske kody za zawěsćenje.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Z wobnowjenskej metodu přizjewić

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Přizjewić
signin-recovery-code-sub-heading = Zapodajće kod za zawěsćensku awtentifikaciju
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Zapodajće jedyn z kodow za jónkróćne wužiwanje, hdyž dwukročelowu awtentifikaciju konfigurujeće.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = 10-městnowy kod zapodać
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Wobkrućić
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Wobnowjenski telefon wužiwać
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Sće wuzamknjewny?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Awtentifikaciski kod za zawěsćenje trěbny
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Při słanju koda na waš wobnowjenski telefon je problem nastał
signin-recovery-code-use-phone-failure-description = Prošu spytaj pozdźišo hišće raz.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Ze zawěsćenskim kodom přizjewić

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Přizjewić
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Wobnowjenski kod zapodać
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Šěsćměstnowy kod je so na telefonowe čisło pósłał, kotrež so na <span>{ $lastFourPhoneDigits }</span> kónči. Tutón kod za 5 mjeńšin płaćiwosć zhubi. Njezdźělejće nikomu tutón kod.
signin-recovery-phone-input-label = 6-městnowy kod zapodać
signin-recovery-phone-code-submit-button = Wobkrućić
signin-recovery-phone-resend-code-button = Kod znowa słać
signin-recovery-phone-resend-success = Kod je so pósłał
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Sće wuzamknjeny?
signin-recovery-phone-send-code-error-heading = Při słanju koda je problem nastał
signin-recovery-phone-code-verification-error-heading = Při přepruwowanju wašeho koda je problem nastał
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Prošu spytaj pozdźišo hišće raz.
signin-recovery-phone-invalid-code-error-description = Kod je njepłaćiwy abo zestarjeny.
signin-recovery-phone-invalid-code-error-link = Awtentifikaciske kody za zawěsćenje město toho wužiwać?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Wuspěšnje přizjewjeny. Su snano wobmjezowanja, jeli waš wobnowjenski telefon znowa wužiwaće.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Z wobnowjenskim telefonom přizjewić

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Dźakujemy so za wašu stražliwosć
signin-reported-message = Naš team je zdźělenku dóstał. Rozprawy kaž tuta nam pomhaja, zadobywarjow wotwobarać.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Přizjewjenje zdźělene

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Zapodajće wobkrućenski kod<span>za swoje { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Zapodajće kod, kotryž je so za 5 mjeńšin na <email>{ $email }</email> pósłał.
signin-token-code-input-label-v2 = 6-městnowy kod zapodać
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Wobkrućić
signin-token-code-code-expired = Je kod spadnył?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Nowy kod přez e-mejl pósłać.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Nowy kod za { $seconds } sekundu přez e-mejl słać
        [two] Nowy kod za { $seconds } sekundźe přez e-mejl słać
        [few] Nowy kod za { $seconds } sekundy přez e-mejl słać
       *[other] Nowy kod za { $seconds } sekundow přez e-mejl słać
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Wobkrućenski kod trěbny
signin-token-code-resend-error = Něšto je so nimokuliło. Nowy kod njeda so słać.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Přizjewjenje z e-mejlowym kodom wobkrućić

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Přizjewić
signin-totp-code-subheader-v2 = Zapodajće kod za dwukročelowu awtentifikaciju
signin-totp-code-instruction-v4 = Zmóžńće swoje <strong>nałoženje awtentizowanja</strong>, zo byšće swoje přizjewjenje wobkrućił.
signin-totp-code-input-label-v4 = 6-městnowy kod zapodać
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Čehodla proša was wo awtentifikaciju?
signin-totp-code-aal-banner-content = Sće dwukročelowu awtentifikaciju na swojim konće konfigurował, ale hišće njejsće so z kodom na tutym graće přizjewił.
signin-totp-code-aal-sign-out = Na tutym graće wotzjewić
signin-totp-code-aal-sign-out-error = Bohužel je při wotzjewjenju problem nastał
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Wobkrućić
signin-totp-code-other-account-link = Wužiwajće druhe konto
signin-totp-code-recovery-code-link = Maće problemy při zapodawanju koda?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Awtentifikaciski kod trěbny
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Z dwukročelowej awtentifikaciju přizjewić

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Tute přizjewjenje awtorizować
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Přepytajće swoju e-mejl za awtorizowanskim kodom, kotryž je so na { $email } pósłał.
signin-unblock-code-input = Awtorizowanski kod zapodać
signin-unblock-submit-button = Dale
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Awtorizowanski kod trěbny
signin-unblock-code-incorrect-length = Kod awtorizacije dyrbi 8 znamješkow wobsahować
signin-unblock-code-incorrect-format-2 = Awtorizaciski kod móže jenož pismiki a/abo ličby wobsahować
signin-unblock-resend-code-button = Ani w póstowym dochadźe ani w spamowym rjadowaku? Znowa pósłać
signin-unblock-support-link = Čehodla so to stawa?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Tute přizjewjenje awtorizować

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Wašu e-mejlowu adresu wobkrućić
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Zapodajće wobkrućenski kod <span>za swoje { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Zapodajće kod, kotryž je so za 5 mjeńšin na <email>{ $email }</email> pósłał.
confirm-signup-code-input-label = 6-městnowy kod zapodać
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Wobkrućić
confirm-signup-code-sync-button = Synchronizaciju započeć
confirm-signup-code-code-expired = Je kod spadnył?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Nowy kod přez e-mejl pósłać.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Nowy kod za { $seconds } sekundu přez e-mejl słać
        [two] Nowy kod za { $seconds } sekundźe přez e-mejl słać
        [few] Nowy kod za { $seconds } sekundy přez e-mejl słać
       *[other] Nowy kod za { $seconds } sekundow přez e-mejl słać
    }
confirm-signup-code-success-alert = Konto je so wuspěšnje wobkrućiło
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Wobkrućenski kod je trěbny
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } budźe was wróćo słać, zo byšće po přizjewjenju e-mejlowu masku wužiwał.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Hesło wutworić
signup-relay-info = Hesło je trěbna, zo byšće swoje maskowane mejlki wěsće rjadować a k wěstotnym nastrojam { -brand-mozilla } přistup měł.
signup-sync-info = Synchronizujće swoje hesła, zapołožki a wjace wšudźe, hdźež { -brand-firefox } wužiwaće.
signup-sync-info-with-payment = Synchronizujće swoje hesła, płaćenske metody, zapołožki a wjace wšudźe, hdźež { -brand-firefox } wužiwaće.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-mejlowu adresu změnić
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Waše konto załožić

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synchronizacija je zmóžnjena
signup-confirmed-sync-success-banner = { -product-mozilla-account } wobkrućene
signup-confirmed-sync-button = Přehladowanje započeć
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Waše hesła, płaćenske metody, adresy, zapołožki, historija a wjace dadźa so wšudźe synchronizować, hdźež { -brand-firefox } wužiwaće.
signup-confirmed-sync-description-v2 = Waše hesła, adresy, zapołožki, historija a wjace dadźa so wšudźe synchronizować, hdźež { -brand-firefox } wužiwaće.
signup-confirmed-sync-add-device-link = Dalši grat přidać
signup-confirmed-sync-manage-sync-button = Synchronizaciju rjadować
signup-confirmed-sync-set-password-success-banner = Hesło za synchronizaciju wutworjene
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synchronizacija je zmóžnjena

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Aktualizacija { -brand-firefox } trěbna
update-firefox-description = Waše konto { -product-mozilla-account } funkcije wužiwa, kotrež waša wersija { -brand-firefox } njepodpěruje. Prošu sćehńće a instalujće najnowšu wersiju { -brand-firefox }, zo byšće pokročował.
update-firefox-download-button = Najnowšu wersiju sćahnyć
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Aktualizacija { -brand-firefox } trěbna
