# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Kode berri bat bidali da zure helbide elektronikora.
resend-link-success-banner-heading = Lotura berri bat bidali da zure helbide elektronikora.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Gehitu { $accountsEmail } zure kontaktuetara arazorik gabeko bidalketarako.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Atzera
button-back-title = Atzera

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Deskargatu eta jarraitu
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Arazo bat izan da kontua berreskuratzeko gakoa deskargatzean.

## ButtonPasskeySignin

button-passkey-signin = Hasi saioa sarbide-gakoa erabilita
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Modu seguruan saioa hasten…

## Dark mode toggle

dark-mode-toggle-light = Argia
dark-mode-toggle-dark = Iluna
dark-mode-toggle-system = Sistema
dark-mode-toggle-label = Txandakatu itxura

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Deskargatuta
datablock-copy =
    .message = Kopiatuta
datablock-print =
    .message = Inprimatuta

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kodea kopiatuta
       *[other] Kodeak kopiatuta
    }
datablock-download-success =
    { $count ->
        [one] Kodea deskargatuta
       *[other] Kodeak deskargatuta
    }
datablock-print-success =
    { $count ->
        [one] Kodea inprimatuta
       *[other] Kodeak inprimatuta
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopiatuta

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (zenbatetsia)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (zenbatetsia)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (zenbatetsia)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (zenbatetsia)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Kokapen ezezaguna
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } { $genericOSName }-(e)n
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } { $deviceName }(e)n
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP helbidea: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Eskuratu { -brand-firefox } zauden tokian zaudela
firefox-promo-banner-mobile-description = Sinkronizatu fitxak, laster-markak eta pasahitzak zure gailu guztien artean. Gainera, dena modu seguruan zifratuta mantentzen da.
firefox-promo-banner-mobile-cta = Konektatu gailua
firefox-promo-banner-switch-heading = Aldatzeko azkarra. Bertan gelditzeko erraza.
firefox-promo-banner-switch-description = { -brand-firefox }(e)ra aldatzean, zure laster-markak, pasahitzak, historia eta gehiago ekar ditzakezu, eta nabigatzen jarraitu erritmoa moteldu gabe.
firefox-promo-banner-switch-cta = Aldatu { -brand-firefox }(e)ra

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Oina
# Link to the Mozilla accounts help site
footer-help-link = Laguntza
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Hizkuntza eta itxura
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Hizkuntza
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Itxura
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Itxura

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Pasahitza
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Errepikatu pasahitza
form-password-with-inline-criteria-signup-submit-button = Sortu kontua
form-password-with-inline-criteria-reset-new-password =
    .label = Pasahitz berria
form-password-with-inline-criteria-confirm-password =
    .label = Berretsi pasahitza
form-password-with-inline-criteria-reset-submit-button = Sortu pasahitz berria
form-password-with-inline-criteria-old-password-label =
    .label = Pasahitz zaharra
form-password-with-inline-criteria-change-password-submit-button = Aldatu pasahitza
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Pasahitza
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Errepikatu pasahitza
form-password-with-inline-criteria-set-password-submit-button = Hasi sinkronizatzen
form-password-with-inline-criteria-match-error = Pasahitzak ez datoz bat
form-password-with-inline-criteria-sr-too-short-message = Psahitzak gutxienez 8 karaktere izan behar ditu.
form-password-with-inline-criteria-sr-not-email-message = Pasahitzak ezin du zure posta elektronikoa izan.
form-password-with-inline-criteria-sr-not-common-message = Pasahitza ezin da ohiko pasahitz bat izan.
form-password-with-inline-criteria-sr-requirements-met = Sartutako pasahitzak betetzen ditu eskatutako baldintza guztiak.
form-password-with-inline-criteria-sr-passwords-match = Sartutako pasahitza bat datoz.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Eremu hau beharrezkoa da

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Jarraitzeko, idatzi { $codeLength } zifrako kodea
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Jarraitzeko, idatzi { $codeLength } karaktere kodea
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }  kontua berreskuratzeko gakoa
get-data-trio-title-backup-verification-codes = Segurtasuneko autentifikazio-kodeak
get-data-trio-download-2 =
    .aria-label = Deskargatu
    .title = Deskargatu
get-data-trio-copy-2 =
    .aria-label = Kopiatu
    .title = Kopiatu
get-data-trio-print-2 =
    .aria-label = Inprimatu
    .title = Inprimatu

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Alerta
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Adi
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Abisua
authenticator-app-aria-label =
    .aria-label = Autentifikatzaileen aplikazioa
backup-codes-icon-aria-label-v2 =
    .aria-label = Segurtasuneko autentifikazio-kodeak gaituta
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Segurtasuneko autentifikazio-kodeak desgaituta
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Berreskuratze SMS gaitua
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Berreskuratze SMS desgaitua
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadako bandera
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Markatu
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Ondo burutu da
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Gaituta
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Xebroia eskuinerantz
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Itxi mezua
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kodea
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Editatu
error-icon-aria-label =
    .aria-label = Errorea
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informazioa
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Estatu Batuetako bandera
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Kargatzen
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Sarbide-gakoa
hearts-broken-image-aria-label =
    .aria-label = Ordenagailu bat eta telefono mugikor bat eta bihotz hautsi baten irudia bakoitzean
hearts-verified-image-aria-label =
    .aria-label = Ordenagailu bat eta telefono mugikor bat eta tablet bat, bakoitzean bihotza dardarka
signin-recovery-code-image-description =
    .aria-label = Ezkutuko testua duen dokumentua.
signin-totp-code-image-label =
    .aria-label = Ezkutuko 6 digituko kodea duen gailua.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Kontua berreskuratzeko gako bat irudikatzeko irudia.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Kontua berreskuratzeko gako bat irudikatzeko irudia.
password-image-aria-label =
    .aria-label = Pasahitz bat idazten irudikatzeko ilustrazioa.
lightbulb-aria-label =
    .aria-label = Biltegiratze-iradokizun bat sortzea irudikatzeko irudia.
email-code-image-aria-label =
    .aria-label = Kode bat duen mezu elektroniko bat irudikatzeko ilustrazioa.
recovery-phone-image-description =
    .aria-label = Testu-mezu bidez kode bat jasotzen duen gailu mugikorra.
recovery-phone-code-image-description =
    .aria-label = Gailu mugikor batean jasotako kodea.
backup-recovery-phone-image-aria-label =
    .aria-label = Telefono mugikorra SMS testu-mezuen gaitasunak dituena
backup-authentication-codes-image-aria-label =
    .aria-label = Gailuaren pantaila kodeekin
sync-clouds-image-aria-label =
    .aria-label = Hodeiak sinkronizatzeko ikono batekin
confetti-falling-image-aria-label =
    .aria-label = Konfeti biziduna erortzen
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } leihoa bereizgarri zirkular batekin, hautamarka berde bat eta "VPN" testua erakutsiz, VPNa aktibo dagoela adieraziz.
sync-devices-image-aria-label =
    .aria-label = Mahaigaineko nabigatzaile baten leihoa eta telefono mugikor bat, biak sinkronizatzen, { -brand-firefox } maskota aldamenean dutela
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } logoa
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Pasahitza ondo aldatu dela irudikatzen duen ilustrazioa.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = { -brand-firefox } saioa hasi duzu.
inline-recovery-key-setup-create-header = Babestu zure kontua
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Hartuko minutu bat zure datuak babesteko?
inline-recovery-key-setup-info = Sortu kontua berreskuratzeko gako bat, zure sinkronizazioaren arakatze-datuak leheneratu ahal izateko pasahitza ahazten baduzu.
inline-recovery-key-setup-start-button = Sortu kontua berreskuratzeko gakoa
inline-recovery-key-setup-later-button = Beranduago egin

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Ezkutatu pasahitza
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Erakutsi pasahitza
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Zure pasahitza ikusgai dago pantailan.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Zure pasahitza ezkutatuta dago une honetan.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Zure pasahitza orain ikusgai dago pantailan.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Zure pasahitza orain ezkutatuta dago.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Hautatu herrialdea
input-phone-number-enter-number = Idatzi telefono zenbakia
input-phone-number-country-united-states = Estatu Batuak
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Pasahitza berrezartzeko lotura hondatuta
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Berrespen-esteka kaltetuta dago
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Lotura kaltetuta dago
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Eman hondatutako loturaren berri
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Klik egin duzun loturak karaktereak falta ditu; agian zure posta-bezeroak hondatu du. Kopiatu helbidea kontuz eta saiatu berriro.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Jaso lotura berria

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Gogoratu pasahitza?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Sarbide-gakoa duzu edo pasahitza gogoratzen duzu?
# link navigates to the sign in page
remember-password-signin-link = Hasi saioa

## Locale Toggle Component

locale-toggle-select-label = Hautatu hizkuntza
locale-toggle-browser-default = Nabigatzailearen lehenetsia
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Eskaera okerra
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Eskaera okerra

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Bukatu parekatze-prozesua aplikazioan
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Itxi orri hau
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Sakatu <b>aplikazio-menua</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Hasi saioa</b>, gero eskaneatu kodea
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Argibide gehiago

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Hautatu aurretik beste guneetan erabili ez duzun pasahitz sendo bat. Ziurtatu segurtasun-eskakizunak betetzen dituela:
password-strength-short-instruction = Hautatu pasahitz sendoa:
password-strength-inline-min-length = Gutxienez 8 karaktere
password-strength-inline-not-email = Ezin da zure helbide elektronikoa izan
password-strength-inline-not-common = Ezin da askotan erabilitako pasahitza izan
password-strength-inline-confirmed-must-match = Berrespena pasahitz berriarekin bat dator
password-strength-inline-passwords-match = Pasahitzak bat datoz

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Zure telefonoa. Zure arauak.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Zoazen tokira zoazela, jarraitu utzi zenuen lekutik
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Zure fitxak eta gehiago, telefonoan erabiltzeko prest
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Zure nabigatzaile fidagarria, telefonoan
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = { -brand-firefox } bera. Pantaila desberdina.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Zure pribatutasunak ez luke hemen amaitu behar
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Mantendu pribatu zure nabigatzearen alor gehiago
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Zure telefonoak distrazio gutxiago ere izan litzake
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Aukeratu nabigatzeko modu lasaiago bat
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Eskaneatu mugikorrerako aplikazioa deskargatzeko
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Mugikorrerako { -brand-firefox } aplikazioa deskargatzeko QR kodea. Eskaneatzeko, kokatu zure telefonoaren kamera zure pantailaren beheko eskuineko izkinan.

## Notification Promo Banner component

account-recovery-notification-cta = Sortu
account-recovery-notification-header-value = Ez galdu zure datuak pasahitza ahazten baduzu
account-recovery-notification-header-description = Sortu kontua berreskuratzeko gako bat, zure sinkronizazioaren arakatze-datuak leheneratu ahal izateko pasahitza ahazten baduzu.
recovery-phone-promo-cta = Gehitu berreskuratze-telefonoa
recovery-phone-promo-heading = Gehitu aparteko babesa zure kontuan berreskuratze-telefonoa erabilita
recovery-phone-promo-description = Orain SMS bidez aldi bakarreko pasahitzarekin has dezakezu saioa ezin baduzu zure bi urratseko autentifikazio-aplikazioa erabili.
recovery-phone-promo-info-link = Berreskuratzeari eta SIM swap arriskuari buruzko argibide gehiago
promo-banner-dismiss-button =
    .aria-label = Baztertu iragarki-banda

## Ready component

ready-complete-set-up-instruction = Konfigurazioa osatzeko, idatzi pasahitz berria { -brand-firefox } darabilzun beste gailuetan.
manage-your-account-button = Kudeatu zure kontua
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Dena prest dago { $serviceName } erabiltzen hasteko
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Kontuaren ezarpenak erabiltzeko prest zaude orain
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Zure kontua prest dago!
ready-continue = Jarraitu
sign-in-complete-header = Saio-hasiera berretsita
sign-up-complete-header = Kontua berretsi da
primary-email-verified-header = Helbide elektroniko nagusia berretsi da
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Saio-hasiera berretsita
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Kontua berretsita
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Helbide elektroniko nagusia berretsita

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Zure gakoa gordetzeko tokiak:
flow-recovery-key-download-storage-ideas-folder-v2 = Karpeta gailu seguruan
flow-recovery-key-download-storage-ideas-cloud = Hodeiko biltegiratze fidagarria
flow-recovery-key-download-storage-ideas-print-v2 = Kopia fisiko inprimatua
flow-recovery-key-download-storage-ideas-pwd-manager = Pasahitz-kudeatzailea

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Gehitu aholku bat zure giltza aurkitzen laguntzeko
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Aholku honek zure kontua berreskuratzeko gakoa non gorde zenuen gogoratzen lagunduko dizu. Pasahitza berrezartzean erakutsiko dizugu zure datuak berreskuratzeko.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Idatzi aholku bat (aukerakoa)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Amaitu
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Aholkuak 255 karaktere baino gutxiago izan behar ditu.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Aholkuak ezin ditu Unicode karaktere arriskutsuak izan. Letrak, zenbakiak, puntuazio-ikurrak eta ikurrak soilik onartzen dira.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Abisua
password-reset-chevron-expanded = Tolestu abisua
password-reset-chevron-collapsed = Zabaldu abisua
password-reset-warning-review-sign-in-options = Berrikusi saioa hasteko aukerak nabigatzailearen datuak mantentzeko
password-reset-warning-have-key = Kontua berreskuratzeko gakoa baduzu?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Erabil ezazu zure pasahitza berrezarri eta nabigatzailearen zure datuak gordetzeko
password-reset-warning-signed-in-device = Beste gailu batean saioa hasita duzu oraindik?
password-reset-warning-signed-in-device-description = Baliteke zure nabigatzailearen datuak erabilgarri egotea. Berrezarri pasahitza eta ondoren hasi saioa bertan zure datuak leheneratu eta sinkronizatzeko.
password-reset-warning-restore-data-link = Ikasi nola berreskuratu nabigatzailearen datuak saioa hasita duen gailu batetik
password-reset-warning-new-device = Gailu berria darabilzu baina ez duzu gailu zaharretarako sarbiderik?
password-reset-warning-new-device-description = Zure pasahitza berrezarri ondoren, { -brand-firefox } zerbitzarietan zifratuta dauden nabigatzailearen datuak ez dira erabilgarri egongo gailu honetan.

## Alert Bar

alert-bar-close-message = Itxi mezua

## User's avatar

avatar-your-avatar =
    .alt = Zure abatarra
avatar-default-avatar =
    .alt = Abatar lehenetsia

##

bento-menu-title-3 = { -brand-mozilla } produktuak
bento-menu-tagline = Zure pribatutasuna babesten duten { -brand-mozilla }ren produktu gehiago
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Mahaigainerako { -brand-firefox } nabigatzailea
bento-menu-firefox-mobile = Mugikorrerako { -brand-firefox } nabigatzailea
bento-menu-made-by-mozilla = { -brand-mozilla }(e)k egina

## Connect another device promo

connect-another-fx-mobile = Eskuratu mugikor edo tabletarako { -brand-firefox }
connect-another-find-fx-mobile-2 = Bilatu { -brand-firefox } { -google-play }(e)n eta { -app-store }(e)n.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Deskargatu { -brand-firefox } { -google-play }(e)n
connect-another-app-store-image-3 =
    .alt = Deskargatu { -brand-firefox } { -app-store }(e)n

## Connected services section

cs-heading = Konektatutako zerbitzuak
cs-description = Erabiltzen ari zaren eta saioa hasita duzun guztia.
cs-cannot-refresh = Barkatu, arazo bat gertatu da konektatutako zerbitzuen zerrenda berritzean.
cs-cannot-disconnect = Ez da bezeroa aurkitu, ezin da deskonektatu
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = { $service } zerbitzutik saioa amaituta.
cs-refresh-button =
    .title = Berritu konektatutako zerbitzuak
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Konektatu gailua
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Faltan edo bikoiztuta dauden elementuak?
cs-disconnect-sync-heading = Deskonektatu sinkronizaziotik

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Zure nabigazio-datuak <span>{ $device }</span>(e)n geratuko dira,
    baina jada ez da zure kontuarekin sinkronizatuko.
cs-disconnect-sync-reason-3 = Zein da <span>{ $device }</span>tik deskonektatzeko arrazoi nagusia?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Gailua ondorengoa da:
cs-disconnect-sync-opt-suspicious = Susmagarria
cs-disconnect-sync-opt-lost = Galduta edo lapurtuta
cs-disconnect-sync-opt-old = Zaharra edo ordezkatua
cs-disconnect-sync-opt-duplicate = Bikoiztua
cs-disconnect-sync-opt-not-say = Nahiago dut ez esan

##

cs-disconnect-advice-confirm = Ados, ulertuta
cs-disconnect-lost-advice-heading = Galdutako edo lapurtutako gailua deskonektatuta
cs-disconnect-lost-advice-content-3 =
    Zure gailua galdu edo lapurtu egin denez, 
    zure informazioa seguru mantentzeko zure { -product-mozilla-account } pasahitza aldatu behar zenuke
    kontuaren ezarpenetan. Era berean, gailuko datuak urrunetik ezabatzeko informazioa
    bilatu beharko zenuke.
cs-disconnect-suspicious-advice-heading = Gailu susmagarria deskonektatuta
cs-disconnect-suspicious-advice-content-2 =
    Deskonektatutako gailua susmagarria bada,
    zure informazioa seguru mantentzeko zure { -product-mozilla-account } pasahitza aldatu behar zenuke
    kontuaren ezarpenetan. Era berean, { -brand-firefox }(e)n gordetako beste edozein
    pasahitz ere aldatu beharko zenuke, helbide-barran about:logins idatziz.
cs-sign-out-button = Amaitu saioa

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox }(r)en integratutako VPNa

## Data collection section

dc-heading = Datuen bilketa eta erabilera
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } nabigatzailea
dc-subheader-content-2 = Baimendu { -product-mozilla-accounts }(r)i datu teknikoak eta interakzio-datuak bidaltzea { -brand-mozilla }ra.
dc-subheader-ff-content = Zure { -brand-firefox } nabigatzailearen datu teknikoen eta interakzio datuen ezarpenak berrikusteko edo eguneratzeko, ireki { -brand-firefox } ezarpenak eta joan Pribatutasuna eta segurtasuna atalera.
dc-opt-out-success-2 = Aukeratu arrakastaz. { -product-mozilla-accounts }k ez du bidaliko datu tekniko edo interakzio-daturik { -brand-mozilla }ra.
dc-opt-in-success-2 = Eskerrik asko! Datu hauek partekatzeak { -product-mozilla-accounts } hobetzen laguntzen digu.
dc-opt-in-out-error-2 = Barkatu, arazo bat izan da zure datuak biltzeko hobespenak aldatzean
dc-learn-more = Argibide gehiago

## Synced data row

dc-subheader-synced-data = Sinkronizatutako datuak
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Ezabatu { -brand-mozilla }(r)en zerbitzarietan biltegiratuta dauden sinkronizatutako datuak. Honek ez ditu zure gailuetako datuak automatikoki ezabatuko edo sinkronizazioa desaktibatuko. Gailu honetan sinkronizatzen dena kudeatzeko, <accountSettingsLink>zoaz Kontua eta sinkronizazioa</accountSettingsLink> atalera { -brand-firefox }(r)en ezarpenetan.
dc-synced-data-delete-button = Ezabatu sinkronizatutako datuak
drop-down-menu-title-2 = { -product-mozilla-account } menua
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Saioa hasita:
drop-down-menu-sign-out = Amaitu saioa
drop-down-menu-sign-out-error-2 = Barkatu, arazo bat gertatu da zure saioa amaitzean

## Flow Container

flow-container-back = Atzera

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = 2tik 1. urratsa
delete-sync-data-confirm-pwd-heading = Idatzi berriro zure pasahitza segurtasunagatik
delete-sync-data-confirm-pwd-input-label = Idatzi zure pasahitza
delete-sync-data-confirm-pwd-submit-button = Jarraitu

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = 2tik 2. urratsa
delete-sync-data-heading = Ezabatu sinkronizatutako datuak?
delete-sync-data-content = Honek sinkronizatutako zure datuak { -brand-mozilla }(r)en zerbitzarietatik ezabatzen du, ez zure gailuetatik. Sinkronizazioa gaituta badago, zure datuak { -brand-mozilla }(r)en zerbitzarietara sinkronizatuko dira berriro. Sinkronizazioak bere horretan jarraituko du saioa hasita duzun toki orotan.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (gailu hau)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Gailu ezezaguna
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Amaitu saioa datuen sinkronizazioa gelditzeko
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Amaitu saioa
delete-sync-data-cancel = Utzi
delete-sync-data-delete = Ezabatu
delete-sync-data-delete-and-sign-out = Ezabatu eta amaitu saioa

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Sartu berriz zure pasahitza segurtasunagatik
flow-recovery-key-confirm-pwd-input-label = Sartu zure pasahitza
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Sortu kontua berreskuratzeko gakoa
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Sortu kontua berreskuratzeko gako berria

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kontua berreskuratzeko gakoa sortu da — Deskargatu eta gorde ezazu orain
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Gako honekin zure datuak berreskura ditzakezu pasahitza ahazten baduzu. Deskargatu orain eta gorde gogoratuko duzun leku batean; ezin izango zara orri honetara itzuli geroago.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Jarraitu deskargatu gabe

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kontuaren berreskuratze-gakoa sortuta

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Sortu kontua berreskuratzeko gako bat pasahitza ahazten duzunerako
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Aldatu zure kontua berreskuratzeko gakoa
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Nabigazio-datuak enkriptatzen ditugu: pasahitzak, laster-markak eta abar. Pribatutasunerako oso ona da, baina pasahitza ahazten baduzu zure datuak gal ditzakezu.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Horregatik, kontua berreskuratzeko gako bat sortzea oso garrantzitsua da -- zure datuak leheneratzeko erabil dezakezu.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Hasi erabiltzen
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Utzi

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Konektatu zure autentifikazio-aplikaziora
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>1. urratsa:</strong> eskaneatu QR kode hau edozein autentifikazio-aplikazio erabiliz, adibidez Duo edo Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Bi urratseko autentifikazioa konfiguratzeko QR kodea. Eskanea ezazu hau, edo aukeratu "Ezin duzu QR kodea eskaneatu?" horren ordez konfiguraziorako gako sekretu bat jasotzeko.
flow-setup-2fa-cant-scan-qr-button = Ezin duzu QR kodea eskaneatu?
flow-setup-2fa-manual-key-heading = Idatzi kodea eskuz
flow-setup-2fa-manual-key-instruction = <strong>1. urratsa:</strong> idatzi kodea hau zuk hobetsitako autentifikazio-aplikazioa erabiliz.
flow-setup-2fa-scan-qr-instead-button = Eskaneatu QR kodea horren ordez?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Autentifikazio-aplikazioei buruzko argibide gehiago
flow-setup-2fa-button = Jarraitu
flow-setup-2fa-step-2-instruction = <strong>2. urratsa:</strong> idatzi zure autentifikazio-aplikazioko kodea.
flow-setup-2fa-input-label = Idatzi 6 digituko kodea
flow-setup-2fa-code-error = Kodea baliogabea da edo iraungita dago. Egiaztatu zure autentifikazio-aplikazioa eta saiatu berriro.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Aukeratu berreskuratzeko metodoa
flow-setup-2fa-backup-choice-description = Honen bitartez saioa has dezakezu zure gailu mugikor edo autentifikazio-aplikaziorako sarbiderik ez baduzu.
flow-setup-2fa-backup-choice-phone-title = Berreskuratze-telefonoa
flow-setup-2fa-backup-choice-phone-badge = Errazena
flow-setup-2fa-backup-choice-phone-info = Jaso berreskuratze-kodea testu-mezu bidez. Une honetan AEBtan eta Kanadan erabilgarri soilik.
flow-setup-2fa-backup-choice-code-title = Segurtasuneko autentifikazio-kodeak
flow-setup-2fa-backup-choice-code-badge = Seguruena
flow-setup-2fa-backup-choice-code-info = Sortu eta gorde erabilpen bakarreko autentifikazio-kodeak.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Berreskuratzeari eta SIM swap arriskuari buruzko argibide gehiago

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Idatzi segurtasuneko autentifikazio-kodea
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Berretsi kodeak gorde dituzula bat eskuz sartuz. Kode hauek gabe, litekeena da ezingo duzula saiorik hasi autentifikazio-aplikaziorik gabe.
flow-setup-2fa-backup-code-confirm-code-input = Sartu 10 karaktereko kodea
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Amaitu

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Gorde segurtasuneko autentifikazio-kodeak
flow-setup-2fa-backup-code-dl-save-these-codes = Gorde hauek gogoratzeko moduko leku batean. Ez baduzu autentifikazio-aplikazioa alboan, segurtasuneko kode bat erabili beharko duzu saioa hasteko.
flow-setup-2fa-backup-code-dl-button-continue = Jarraitu

##

flow-setup-2fa-inline-complete-success-banner = Bi urratseko autentifikazioa gaituta
flow-setup-2fa-inline-complete-success-banner-description = Konektatutako zure gailu guztiak babesteko, kontu hau darabilzun gailu guztietan saioa amaitu behar zenuke eta gero saioa berriro hasi bi urratseko autentifikazio berria erabiliz.
flow-setup-2fa-inline-complete-backup-code = Segurtasuneko autentifikazio-kodeak
flow-setup-2fa-inline-complete-backup-phone = Berreskuratze-telefonoa
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Kode { $count } faltan
       *[other] { $count } kode faltan
    }
flow-setup-2fa-inline-complete-backup-code-description = Hau da berreskuratzeko metodo seguruena ezin baduzu saiorik hasi zure gailu mugikor edo autentifikazio-aplikazioarekin.
flow-setup-2fa-inline-complete-backup-phone-description = Hau da berreskuratzeko metodo seguruena ezin baduzu saiorik hasi zure autentifikazio-aplikazioarekin.
flow-setup-2fa-inline-complete-learn-more-link = Honek nola babesten duen zure kontua
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Jarraitu { $serviceName } zerbitzura
flow-setup-2fa-prompt-heading = Konfiguratu bi urratseko autentifikazioa
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } zerbitzuak bi urratseko autentifikazioa konfiguratzea eskatzen du zure kontua seguru mantentzeko.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Sarbide-gako bidez saioa ondo hasita
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } zerbitzuak bi urratseko autentifikazioa eskatzen du zure { -product-mozilla-account } konturako ere. Konfiguratu ondoren, ez duzu gehiago beharko sarbide-gakoarekin saioa hastean.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = <authenticationAppsLink>Autentifikazio-aplikazio hauetako edozein</authenticationAppsLink> erabil dezakezu jarraitzeko.
flow-setup-2fa-prompt-continue-button = Jarraitu

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Idatzi egiaztapen-kodea
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Sei digituko kodea bidali da <span>{ $phoneNumber }</span> zenbakira testu-mezu bidez. Kode hau 5 minuturen buruan iraungiko da.
flow-setup-phone-confirm-code-input-label = Sartu 6 digituko kodea
flow-setup-phone-confirm-code-button = Berretsi
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Kodea iraungita?
flow-setup-phone-confirm-code-resend-code-button = Birbidali kodea
flow-setup-phone-confirm-code-resend-code-success = Kodea bidalia
flow-setup-phone-confirm-code-success-message-v2 = Berreskuratze telefonoa gehitu da
flow-change-phone-confirm-code-success-message = Berreskuratze-telefonoa aldatuta
flow-setup-phone-submit-number-heading = Egiaztatu zure telefono zenbakia
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = { -brand-mozilla } erabiltzailearen testu-mezu bat jasoko duzu zure zenbakia egiaztatzeko kode batekin. Ez partekatu kode hau inorekin.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Berreskuratzeko telefonoa Estatu Batuetan eta Kanadan bakarrik dago erabilgarri. Ez dira gomendatzen VoIP zenbakiak eta telefono-maskarak.
flow-setup-phone-submit-number-legal = Zure zenbakia emanez gero, onartzen diguzu gordetzera, kontua egiaztatzeko mezuak soilik bidali ahal izateko. Mezuen eta datuen tarifak aplika daitezke.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Bidali kodea

## HeaderLockup component, the header in account settings

header-menu-open = Itxi menua
header-menu-closed = Gunearen nabigazio-menua
header-back-to-top-link =
    .title = Itzuli gora
header-back-to-settings-link =
    .title = Itzuli { -product-mozilla-account } ezarpenetara
header-title-2 = { -product-mozilla-account }
header-help = Laguntza

## Linked Accounts section

la-heading = Lotutako kontuak
la-description = Hurrengo kontuetarako sarbidea baimendu duzu.
la-unlink-button = Lotura kendu
la-unlink-account-button = Lotura kendu
la-set-password-button = Ezarri pasahitza
la-unlink-heading = Lotura kendu hirugarrenen kontuei
la-unlink-content-3 = Ziur kontua deskonektatu nahi duzula? Kontuaren lotura kentzeak ez du automatikoki saioa amaituko zure Konektatutako Zerbitzuetatik. Horretarako, eskuz amaitu beharko duzu Konektatutako Zerbitzuak atalean.
la-unlink-content-4 = Zure kontua deskonektatu aurretik, pasahitz bat ezarri behar duzu. Pasahitzik gabe, ez duzu saioa hasteko modurik zure kontuari lotura kendu ondoren.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Itxi
modal-cancel-button = Utzi
modal-default-confirm-button = Berretsi

## ModalMfaProtected

modal-mfa-protected-title = Idatzi berrespen-kodea
modal-mfa-protected-subtitle = Lagun gaitzazu egiaztatzen zu zeu ari zarela kontuaren informazioa aldatzen
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Idatzi <email>{ $email }</email> helbidera bidali den kodea minutu { $expirationTime }eko epean.
       *[other] Idatzi <email>{ $email }</email> helbidera bidali den kodea { $expirationTime } minutuko epean.
    }
modal-mfa-protected-input-label = Idatzi 6 digituko kodea
modal-mfa-protected-cancel-button = Utzi
modal-mfa-protected-confirm-button = Berretsi
modal-mfa-protected-code-expired = Kodea iraungita?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Bidali kode berria posta elektronikora.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Zure gailuaren erlojua gaizki dago. Zuzendu zure gailuaren data eta ordua eta saiatu berriro.

## Modal Verify Session

mvs-verify-your-email-2 = Berretsi helbide elektronikoa
mvs-enter-verification-code-2 = Sartu zure baieztapen-kodea
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = 5 minuturen buruan idatzi <email>{ $email }</email> helbidera bidalitako berrespen-kodea.
msv-cancel-button = Utzi
msv-submit-button-2 = Berretsi

## Settings Nav

nav-settings = Ezarpenak
nav-profile = Profila
nav-security = Segurtasuna
nav-connected-services = Konektatutako zerbitzuak
nav-data-collection = Datuen bilketa eta erabilera
nav-paid-subs = Ordainpeko harpidetzak
nav-email-prefs = Posta-hobespenak

## Page2faChange

page-2fa-change-title = Aldatu bi urratseko autentifikazioa
page-2fa-change-success = Bi urratseko autentifikazioa eguneratu egin da
page-2fa-change-success-additional-message = Konektatutako zure gailu guztiak babesteko, kontu hau darabilzun gailu guztietan saioa amaitu behar zenuke eta gero saioa berriro hasi bi urratseko autentifikazio berria erabiliz.
page-2fa-change-totpinfo-error = Errorea gertatu da zure bi urratseko autentifikazio-aplikazioa ordezkatzean. Saiatu berriro geroago.
page-2fa-change-qr-instruction = <strong>1. urratsa:</strong> eskaneatu QR kode hau edozein autentifikazio-aplikazio erabiliz, adibidez Duo edo Google Authenticator. Honek konexio berri bat sortzen du eta konexio zaharrek ez dute gehiago funtzionatuko.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Segurtasuneko autentifikazio-kodeak
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Arazo bat gertatu da zure segurtasuneko autentifikazio-kodeak ordezkatzean
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Arazo bat gertatu da zure segurtasuneko autentifikazio-kodeak sortzean
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Segurtasuneko autentifikazio-kodeak eguneratuta
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Segurtasuneko autentifikazio-kodeak sortuta
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Gorde hauek gogoratzeko moduko leku batean. Zure kode zaharrak ordezkatu egingo dira hurrengo urratsa amaitu ondoren.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Berretsi kodeak gorde dituzula bat eskuz sartuz. Zure segurtasuneko autentifikazio-kodeak desgaitu egingo dira urrats hau burutu ondoren.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Segurtasuneko autentifikazio-kode okerra

## Page2faSetup

page-2fa-setup-title = Bi urratseko autentifikazioa
page-2fa-setup-totpinfo-error = Errorea gertatu da zure bi urratseko autentifikazioa konfiguratzean. Saiatu berriro geroago.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Kodea ez da zuzena. Saiatu berriro.
page-2fa-setup-success = Bi urratseko autentifikazioa gaitu da
page-2fa-setup-success-additional-message = Konektatutako zure gailu guztiak babesteko, kontu hau darabilzun gailu guztietan saioa amaitu behar zenuke eta gero saioa berriro hasi bi urratseko autentifikazioa erabiliz.

## Avatar change page

avatar-page-title =
    .title = Profileko irudia
avatar-page-add-photo = Gehitu argazkia
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Hartu argazkia
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Kendu argazkia
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Hartu berriro argazkia
avatar-page-cancel-button = Utzi
avatar-page-save-button = Gorde
avatar-page-saving-button = Gordetzen…
avatar-page-zoom-out-button =
    .title = Urrundu zooma
avatar-page-zoom-in-button =
    .title = Gerturatu zooma
avatar-page-rotate-button =
    .title = Biratu
avatar-page-camera-error = Ezin da kamera hasieratu
avatar-page-new-avatar =
    .alt = profileko irudi berria
avatar-page-file-upload-error-3 = Arazoa egon da zure profileko irudia igotzean
avatar-page-delete-error-3 = Arazoa egon da zure profileko irudia ezabatzean
avatar-page-image-too-large-error-2 = Irudi-fitxategiaren tamaina handiegia da igotzeko

## Password change page

pw-change-header =
    .title = Aldatu pasahitza
pw-8-chars = Gutxienez 8 karaktere
pw-not-email = Ezin da zure helbide elektronikoa izan
pw-change-must-match = Pasahitz berria berrespenarekin bat dator
pw-commonly-used = Ezin da askotan erabilitako pasahitza izan
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Egon seguru — Ez berrerabili pasahitzak. Ikusi aholku gehiago <LinkExternal>pasahitz sendoak sortzeko</LinkExternal>.
pw-change-cancel-button = Utzi
pw-change-save-button = Gorde
pw-change-forgot-password-link = Pasahitza ahaztu duzu?
pw-change-current-password =
    .label = Idatzi uneko pasahitza
pw-change-new-password =
    .label = Idatzi pasahitz berria
pw-change-confirm-password =
    .label = Berretsi pasahitz berria
pw-change-success-alert-2 = Pasahitza eguneratuta

## Password create page

pw-create-header =
    .title = Sortu pasahitza
pw-create-success-alert-2 = Ezarri pasahitza
pw-create-error-2 = Barkatu, arazo bat izan da pasahitza ezartzean

## Delete account page

delete-account-header =
    .title = Ezabatu kontua
delete-account-step-1-2 = 2tik 1. urratsa
delete-account-step-2-2 = 2tik 2. urratsa
delete-account-confirm-title-4 = Baliteke zure { -product-mozilla-account } sarean seguru eta produktiboa mantentzen zaituen { -brand-mozilla } produktu edo zerbitzu hauetako bati edo gehiagori konektatu izana:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox } datuak sinkronizatzen
delete-account-product-firefox-addons = { -brand-firefox } gehigarriak
delete-account-acknowledge = Mesedez aitor ezazu kontua ezabatzeak ondorengoa eragingo duela:
delete-account-chk-box-1-v4 =
    .label = Dauzkazun ordainpeko harpidetzak bertan behera utziko dira
delete-account-chk-box-2 =
    .label = { -brand-mozilla } produktuetan gordeta duzun informazio eta eginbideak gal litzakezu
delete-account-chk-box-3 =
    .label = Helbide elektroniko honekin berriro aktibatzeak ezin lezake zure gordetako informazioa leheneratu
delete-account-chk-box-4 =
    .label = addons.mozilla.org gunean argitaratu duzun edozein hedapen eta itxura ezabatu egingo da
delete-account-continue-button = Jarraitu
delete-account-delete-button-passwordless = Ezabatu kontua
delete-account-password-input =
    .label = Idatzi pasahitza
delete-account-cancel-button = Utzi
delete-account-delete-button-2 = Ezabatu

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Ezabatu sinkronizatutako datuak
delete-sync-data-back-button-title = Itzuli ezarpenetara
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Sinkronizatutako zure datuak ezabatu egin dira { -brand-mozilla }(r)en zerbitzarietatik.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Sinkronizatutako zure datuak ezabatu egin dira { -brand-mozilla }(r)en zerbitzarietatik. Datuak berriro sinkronizatuko dira saioa hasita duzun toki orotan.
delete-sync-data-error = Ezin izan ditugu sinkronizatutako zure datuak { -brand-mozilla }(r)en zerbitzarietatik ezabatu. Saiatu berriro geroago.
delete-sync-data-sign-out-error = Sinkronizatutako zure datuak ezabatu egin dira { -brand-mozilla }(r)en zerbitzarietatik. Ezin izan dugu zure saioa zenbait gailutan amaitu. Saiatu berriro geroago.

## Display name page

display-name-page-title =
    .title = Bistaratzeko izena
display-name-input =
    .label = Idatzi bistaratzeko izena
submit-display-name = Gorde
cancel-display-name = Utzi
display-name-update-error-2 = Arazoa egon da zure bistaratzeko izena eguneratzean
display-name-success-alert-2 = Bistaratze-izena eguneratua

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Sarbide-gakoa sortzen…
page-passkey-add-follow-prompts = Jarraitu zure gailuko gonbitak.
page-passkey-add-cancel = Utzi

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Sarbide-gakoa sortuta
page-passkey-add-error-system-v2 = Arazo bat egon da zure sarbide-gakoa sortzean. Saiatu berriro geroago.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Kontuaren azken jarduerak
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Erakutsi gehiago
recent-activity-account-create-v2 = Kontua sortua
recent-activity-account-disable-v2 = Kontu desgaitua
recent-activity-account-enable-v2 = Kontu gaitua
recent-activity-account-login-v2 = Kontuaren saioa hasi da
recent-activity-account-reset-v2 = Pasahitza berrezartzea hasi da
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Ezabatu dira mezu elektronikoen erreboteak
recent-activity-account-login-failure = Kontuan saioa hasteko saiakerak huts egin du
recent-activity-account-two-factor-added = Bi urratseko autentifikazioa gaituta
recent-activity-account-two-factor-requested = Bi urratseko autentifikazioa eskatu da
recent-activity-account-two-factor-failure = Bi urratseko autentifikazioak huts egin du
recent-activity-account-two-factor-success = Bi urratseko autentifikazioa arrakastatsua
recent-activity-account-two-factor-removed = Bi urratseko autentifikazioa kendu da
recent-activity-account-password-reset-requested = Kontuak pasahitza berrezartzea eskatu du
recent-activity-account-password-reset-success = Kontuko pasahitza ondo berrezarri da
recent-activity-account-recovery-key-added = Kontu berreskuratzeko gakoa gaitua
recent-activity-account-recovery-key-verification-failure = Kontu berreskuratzeko gako egiaztatzeak huts egin du
recent-activity-account-recovery-key-verification-success = Kontu berreskuratzeko gako egiaztatze zuzena
recent-activity-account-recovery-key-removed = Kontuaren berreskuratze-gakoa kenduta
recent-activity-account-password-added = Pasahitz berria gehituta
recent-activity-account-password-changed = Pasahitza aldatuta
recent-activity-account-secondary-email-added = Helbide elektroniko alternatiboa gehitua
recent-activity-account-secondary-email-removed = Helbide elektroniko alternatiboa kenduta
recent-activity-account-emails-swapped = Mezu elektroniko nagusiak eta alternatiboa trukatu dira
recent-activity-session-destroy = Saioa amaitu da
recent-activity-account-recovery-phone-send-code = Berreskuratzeko telefono kodea bidali da
recent-activity-account-recovery-phone-setup-complete = Berreskuratzeko telefonoaren konfigurazioa bukatu da
recent-activity-account-recovery-phone-signin-complete = Saio hasiera berreskuratzeko telefonoaz amaituta
recent-activity-account-recovery-phone-signin-failed = Saio hasiera berreskuratzeko telefonoaz huts egin du
recent-activity-account-recovery-phone-removed = Berreskuratze telefonoa kendu da
recent-activity-account-recovery-codes-replaced = Berreskuratzeko kodeak ordezkatu dira
recent-activity-account-recovery-codes-created = Berreskuratzeko kodeak sortu dira
recent-activity-account-recovery-codes-signin-complete = Saio hasiera berreskuratze kodeaz amaituta
recent-activity-password-reset-otp-sent = Pasahitza berrezartzeko berrespen-kodea bidalita
recent-activity-password-reset-otp-verified = Pasahitza berrezartzeko berrespen-kodea egiaztatuta
recent-activity-must-reset-password = Pasahitz-berrezartzea behar da
recent-activity-account-recovery-phone-replace-complete = Berreskuratze-telefonoa ordezkatuta
recent-activity-account-recovery-phone-replace-failure = Berreskuratze-telefonoa ordezkatzeak huts egin du
recent-activity-account-two-factor-replace-success = Bi urratseko autentifikazioa ordezkatuta
recent-activity-account-two-factor-replace-failure = Bi urratseko autentifikazioa ordezkatzeak huts egin du
recent-activity-account-recovery-phone-setup-failed = Berreskuratze-telefonoaren konfigurazioak huts egin du
recent-activity-account-recovery-phone-reset-password-complete = Pasahitz-berrezartzea berreskuratze-telefonoa erabiliz burututa
recent-activity-account-recovery-phone-reset-password-failed = Pasahitz-berrezartzeak berreskuratze-telefonoa erabiliz huts egin du
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Kontu-aldaketarako baimena eskatuta
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Kontu-aldaketa baimenduta
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Kontu-aldaketarako baimena emateak huts egin du
recent-activity-account-passkey-registration-success = Sarbide-gakoa gehituta
recent-activity-account-passkey-registration-failure = Sarbide-gakoa erregistratzeak huts egin du
recent-activity-account-passkey-removed = Sarbide-gakoa kenduta
recent-activity-account-passkey-authentication-success = Sarbide-gako bidezko saio-hasiera burututa
recent-activity-account-passkey-authentication-failure = Sarbide-gako bidezko saio-hasierak huts egin du
recent-activity-account-passwordless-login-otp-sent = Pasahitz gabeko saio-hasierarako kodea bidalita
recent-activity-account-passwordless-login-otp-failed = Pasahitz gabeko saio-hasierarako kodeak huts egin du
recent-activity-account-passwordless-login-otp-verified = Pasahitz gabeko saio-hasierarako kodea egiaztatuta
recent-activity-account-passwordless-registration-complete = Pasahitz gabeko kontuaren erregistroa burututa
recent-activity-account-recovery-codes-set = Berreskuratze-kodeak ezarrita
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Sarbide-gakoa sinkronizaziorako gaituta
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Sarbide-gako bidezko sinkronizazioaren konfigurazioak huts egin du
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Sarbide-gako bidezko sinkronizaziorako sarbidea kenduta
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Sarbide-gako bidezko sinkronizaziorako sarbidea kentzeak huts egin du
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Sarbide-gako bidezko sinkronizaziorako sarbidea kenduta pasahitza berrezarri ondoren
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Beste kontuaren jarduera

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kontua berreskuratzeko gakoa
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Itzuli ezarpenetara

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Kendu berreskuratze telefono zenbakia
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Honek <strong>{ $formattedFullPhoneNumber }</strong> kenduko du berreskuratzeko telefono gisa.
settings-recovery-phone-remove-recommend = Metodo hau mantentzea gomendatzen dugu, segurtasuneko autentifikazio-kodeak gordetzea baino errazagoa delako.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Ezabatzen baduzu, ziurtatu segurtasuneko autentifikazio-kodeak gordeta dituzula. <linkExternal>Konparatu berreskuratzeko metodoak</linkExternal>
settings-recovery-phone-remove-button = Kendu telefono zenbakia
settings-recovery-phone-remove-cancel = Utzi
settings-recovery-phone-remove-success = Berreskuratu kendutako telefonoa

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Gehitu berreskuratze telefonoa
page-change-recovery-phone = Aldatu berreskuratze-telefonoa
page-setup-recovery-phone-back-button-title = Itzuli ezarpenetara
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Aldatu telefono zenbakia

## Add secondary email page

add-secondary-email-step-1 = 2tik 1. urratsa
add-secondary-email-error-2 = Arazo bat egon da mezu elektroniko hau sortzean
add-secondary-email-page-title =
    .title = Ordezko helbide elektronikoa
add-secondary-email-enter-address =
    .label = Idatzi helbide elektronikoa
add-secondary-email-cancel-button = Utzi
add-secondary-email-save-button = Gorde
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Posta elektronikoko maskarak ezin dira bigarren posta elektroniko gisa erabili

## Verify secondary email page

add-secondary-email-step-2 = 2tik 2. urratsa
verify-secondary-email-page-title =
    .title = Ordezko helbide elektronikoa
verify-secondary-email-verification-code-2 =
    .label = Sartu zure baieztapen-kodea
verify-secondary-email-cancel-button = Utzi
verify-secondary-email-verify-button-2 = Berretsi
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = 5 minuturen buruan idatzi <strong>{ $email }</strong> helbidera bidalitako baieztapen-kodea.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } ondo gehituta
verify-secondary-email-resend-code-button = Birbidali berrespen-kodea

##

# Link to delete account on main Settings page
delete-account-link = Ezabatu kontua
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Behar bezala hasi da saioa. Zure { -product-mozilla-account } eta datuak aktibo egongo dira.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Aurkitu zure informazio pribatua non agertzen den eta hartu kontrola
# Links out to the Monitor site
product-promo-monitor-cta = Lortu eskaneatzea doan
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Aurkitu nabigatze anonimo eta babesaren aparteko geruza bat.
# Links out to the VPN site
product-promo-vpn-cta = Eskuratu { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profila
profile-picture =
    .header = Irudia
profile-display-name =
    .header = Bistaratzeko izena
profile-primary-email =
    .header = Helbide elektroniko nagusia

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = { $numberOfSteps } pausotik { $currentStep }.

## Security section of Setting

security-heading = Segurtasuna
security-password =
    .header = Pasahitza
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Sortze-data: { $date }
security-not-set = Ezarri gabe
security-action-create = Sortu
security-set-password = Ezarri pasahitz bat kontuaren segurtasun-eginbide jakin batzuk sinkronizatzeko eta erabiltzeko.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Begiratu kontuaren azken jarduerak
signout-sync-header = Saioa iraungi da
signout-sync-session-expired = Arazoren bat izan da. Mesedez, amaitu saioa nabigatzailearen menuan eta saiatu berriro.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Saioa iraungita

## SubRow component

tfa-row-backup-codes-title = Segurtasuneko autentifikazio-kodeak
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Ez dago koderik erabilgarri
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Kode { $numCodesAvailable } geratzen da
       *[other] { $numCodesAvailable } kode geratzen dira
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Sortu kode berriak
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Gehitu
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Hau da berreskuratzeko metodorik seguruena zure gailu mugikorra edo autentifikatzaile aplikazioa erabili ezin baduzu.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Berreskuratze telefonoa
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Ez da telefono-zenbakirik gehitu
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Aldatu
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Gehitu
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Kendu
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Kendu berreskuratze telefonoa
tfa-row-backup-phone-delete-restriction-v2 = Berreskuratzeko telefonoa kendu nahi baduzu, gehitu segurtasuneko autentifikazio-kodeak edo desgaitu bi urratseko autentifikazioa lehenik zure kontutik kanpo gelditzea saihesteko.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Hau da berreskuratzeko metodorik errazena zure autentifikatzaile aplikazioa erabili ezin baduzu.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Lortu informazio gehiago SIM trukatzeko arriskuari buruz
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Sortuta: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Azkenekoz erabilia: { $lastUsedDate }
passkey-sub-row-delete-title = Ezabatu sarbide-gakoa
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Ezabatu { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Kendu
passkey-delete-modal-heading = Ezabatu zure sarbide-gakoa?
passkey-delete-modal-content-v3 = Sarbide-gako hau zure kontutik kendu egingo da. Pasahitza, beste sarbide-gako bat edo lotutako kontu bat erabiliz hasi beharko duzu saioa.
passkey-delete-modal-cancel-button = Utzi
passkey-delete-modal-confirm-button = Ezabatu sarbide-gakoa
passkey-delete-success = Sarbide-gakoa ezabatuta
passkey-delete-error = Arazo bat egon da zure sarbide-gakoa ezabatzean. Saiatu berriro minutu batzuk barru.
passkey-sub-row-rename-title = Berrizendatu sarbide-gakoa
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Berrizendatu { $nickname }
passkey-rename-modal-heading = Berrizendatu sarbide-gakoa
passkey-rename-modal-description = Idatzi izen berria sarbide-gako honentzat.
passkey-rename-input-label = Sarbide-gakoaren izena
passkey-rename-save-button = Gorde
passkey-rename-cancel-button = Utzi
passkey-rename-error-empty = Idatzi izena sarbide-gako honentzat
passkey-rename-error-too-long = Izenak 256 karaktere baino gutxiago izan behar ditu.
passkey-rename-error-invalid = Bakarrik letrak, zenbakiak, puntuazio-markak eta sinboloak onartzen dira.
passkey-rename-error-duplicate = Badago lehendik ere izen bereko sarbide-gako bat
passkey-rename-success = Sarbide-gakoa berrizendatuta
passkey-rename-error = Arazo bat egon da zure sarbide-gakoa berrizendatzean. Saiatu berriro minutu batzuk barru.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Itzali
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Piztu
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Bidaltzen…
switch-is-on = piztuta
switch-is-off = itzalita

## Sub-section row Defaults

row-defaults-action-add = Gehitu
row-defaults-action-change = Aldatu
row-defaults-action-disable = Desgaitu
row-defaults-status = Bat ere ez

## UnitRowPasskey

passkey-row-header = Sarbide-gakoak
passkey-row-enabled = Gaituta
passkey-row-not-set = Ezarri gabe
passkey-row-action-create = Sortu
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Sortu sarbide-gakoa
passkey-row-description = Egin saio-hasiera errazago eta seguruago zure kontura sartzeko telefonoa edo onartutako beste gailu bat erabiliz.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Argibide gehiago
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Sarbide-gako guztiak erabili dituzu ({ $count }). Berri bat sortzeko, ezabatu lehendik dagoen sarbide-gakoetako bat.
       *[other] Sarbide-gako guztiak erabili dituzu ({ $count }). Berri bat sortzeko, ezabatu lehendik dagoen sarbide-gakoetako bat.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Sarbide-gakoen gehienezko kopurura heldu zara.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kontua berreskuratzeko gakoa
rk-enabled = Gaituta
rk-not-set = Ezarri gabe
rk-action-create = Sortu
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Aldatu
rk-action-remove = Kendu
rk-key-removed-2 = Kontuaren berreskuratze-gakoa kenduta
rk-cannot-remove-key = Ezin izan da zure kontuaren berreskuratze-gakoa kendu.
rk-refresh-key-1 = Freskatu kontua berreskuratzeko gakoa
rk-content-explain = Berrezarri zure informazioa pasahitza ahazten duzunean.
rk-cannot-verify-session-4 = Arazo bat izan da zure saioa berresteko
rk-remove-modal-heading-1 = Kontua berreskuratzeko gakoa kendu?
rk-remove-modal-content-1 =
    Pasahitza berrezartzen baduzu, ezingo duzu
    kontua berreskuratze-gakoa erabili zure datuetarako sarbidea izateko. Ezin duzu ekintza hau desegin.
rk-remove-error-2 = Ezin izan da zure kontuaren berreskuratze-gakoa kendu
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Ezabatu kontua berreskuratzeko gakoa

## Secondary email sub-section on main Settings page

se-heading = Ordezko helbide elektronikoa
    .header = Ordezko helbide elektronikoa
se-cannot-refresh-email = Barkatu, arazoa egon da helbide elektroniko hori berritzean.
se-cannot-resend-code-3 = Arazo bat izan da berrespen-kodea berriro bidaltzean
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = Zure helbide elektroniko nagusia da orain { $email }
se-set-primary-error-2 = Barkatu, arazoa egon da zure helbide elektroniko nagusia aldatzean
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } ondo ezabatuta
se-delete-email-error-2 = Barkatu, arazoa egon da helbide elektroniko hori ezabatzean
se-verify-session-3 = Zure uneko saioa berretsi beharko duzu ekintza hau burutzeko.
se-verify-session-error-3 = Arazo bat izan da zure saioa berresteko
# Button to remove the secondary email
se-remove-email =
    .title = Kendu helbide elektronikoa
# Button to refresh secondary email status
se-refresh-email =
    .title = Berritu helbide elektronikoa
se-unverified-2 = Berretsigabea
se-resend-code-2 =
    Berrespena behar da. <button>Birbidali berrespen-kodea</button>
    ez baduzu zure sarrera-ontzian edo spam karpetan aurkitzen.
# Button to make secondary email the primary
se-make-primary = Bihurtu nagusi
se-default-content = Sartu zure kontura ezin baduzu zure helbide elektroniko nagusiarekin saioa hasi.
se-content-note-1 =
    Oharra: ordezko helbide elektronikoak ez du zure informazioa leheneratuko —
    <a>kontua berreskuratze-gakoa</a> beharko duzu horretarako.
# Default value for the secondary email
se-secondary-email-none = Bat ere ez

## Two Step Auth sub-section on Settings main page

tfa-row-header = Bi urratseko autentifikazioa
tfa-row-enabled = Gaituta
tfa-row-disabled-status = Desgaituta
tfa-row-action-add = Gehitu
tfa-row-action-disable = Desgaitu
tfa-row-action-change = Aldatu
tfa-row-button-refresh =
    .title = Berritu bi urratseko autentifikazioa
tfa-row-cannot-refresh = Barkatu, arazoa egon da bi urratseko autentifikazioa berritzean.
tfa-row-enabled-description = Zure kontua bi urratseko autentifikazioaren bidez babestuta dago. Zure { -product-mozilla-account }-n saioa hastean zure autentifikazio-aplikazioko pasahitz bakarra sartu beharko duzu.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Honek zure kontua nola babesten duen
tfa-row-disabled-description-v2 = Lagundu zure kontua babesten hirugarrenen autentifikazio-aplikazio bat erabiliz saioa hasteko bigarren urrats gisa.
tfa-row-cannot-verify-session-4 = Arazo bat izan da zure saioa berresteko
tfa-row-disable-modal-heading = Bi urratseko autentifikazioa desgaitu?
tfa-row-disable-modal-confirm = Desgaitu
tfa-row-disable-modal-explain-1 =
    Ezin izango duzu ekintza hau desegin.
    <linkExternal>Segurtasuneko autentifikazio-kodeak ordezkatzeko</linkExternal> aukera ere baduzu.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Bi urratseko autentifikazioa desgaituta
tfa-row-cannot-disable-2 = Bi urratseko autentifikazioa ezin da desgaitu
tfa-row-verify-session-info = Zure uneko saioa berretsi behar duzu bi urratseko autentifikazioa konfiguratzeko

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Jarraitzearekin bat, ondorengoak onartzen dituzu:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>zerbitzuaren baldintzak</termsLink> eta <privacyLink>pribatutasun-oharra</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>Zzerbitzuaren baldintzak</mozillaAccountsTos> eta <mozillaAccountsPrivacy>pribatutasun-oharra</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Aurrera eginez gero, <mozillaAccountsTos>Zerbitzu-baldintzak</mozillaAccountsTos> eta <mozillaAccountsPrivacy>Pribatutasun-oharra</mozillaAccountsPrivacy> onartzen dituzu.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = edo
continue-with-google-button = { -brand-google }ekin jarraitu
continue-with-apple-button = { -brand-apple }(e)kin jarraitu

## Auth-server based errors that originate from backend service

auth-error-102 = Kontu ezezaguna
auth-error-103 = Pasahitz okerra
auth-error-105-2 = Berrespen-kode baliogabea!
auth-error-110 = Token baliogabea
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Gehiegitan saiatu zara. Mesedez, saiatu berriro geroago.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Gehiegitan saiatu zara. Mesedez, saiatu berriro { $retryAfter }.
auth-error-125 = Eskaera blokeatu egin da segurtasun-arrazoiak tarteko
auth-error-129-2 = Telefono zenbaki baliogabea idatzi duzu. Egiazta ezazu eta saiatu berriro.
auth-error-138-2 = Berretsi gabeko saioa
auth-error-139 = Helbide elektroniko alternatiboak zure kontuaren helbide elektronikoaren desberdina izan behar du
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Helbide elektroniko hau beste kontu batek erreserbatu du. Saiatu berriro geroago edo erabili beste helbide elektroniko bat.
auth-error-155 = Ez da TOTP tokena aurkitu
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Autentifikazio-kodearen babes-kopia ez da aurkitu
auth-error-159 = Kontua berreskuratzeko gako baliogabea
auth-error-183-2 = Berrespen-kode baliogabea edo iraungita
auth-error-202 = Ezaugarri ez gaitua
auth-error-203 = Sistema ez dago erabilgarri, saiatu berrio beranduago
auth-error-206 = Ezin da pasahitza sortu, pasahitza ezarrita dago jada
auth-error-214 = Dagoeneko badago berreskuratzeko telefono-zenbakia
auth-error-215 = Berreskuratzeko telefono-zenbakia ez dago
auth-error-216 = Testu-mezuen mugara iritsi da
auth-error-218 = Ezin izan da berreskuratzeko telefonoa kendu, segurtasuneko autentifikazio-kodeak falta dira.
auth-error-219 = Telefono-zenbaki hau kontu gehiegirekin erregistratu da. Mesedez, saiatu beste zenbaki batekin.
auth-error-224 = Ez da sarbide-gakoa aurkitu
auth-error-225 = Sarbide-gakoa erregistratuta dago jada
auth-error-226 = Sarbide-gakoen mugara heldu da
auth-error-227 = Sarbide-gakoa autentifikatzeak huts egin du
auth-error-228 = Sarbide-gakoa erregistratzeak huts egin du
auth-error-233 = Sarbide-gako bat sortzeko, konfiguratu pantailaren blokeoa, PINa, hatz-marka, edo aurpegiaren ezagutza zure gailuan edo segurtasun-giltzan. Gero saiatu berriro.
auth-error-238 = Sarbide-gakoaren erronkak huts egin du
auth-error-239 = Sentitzen dugu, ezin izan dugu zure kontua ezabatu. Saiatu berriro mesedez, edo jarri harremanetan laguntzarekin arazoak irauten badu.
auth-error-240 = Kontu hau desgaitu egin da
auth-error-999 = Espero gabeko errorea
auth-error-1001 = Saio-hasiera saiakera utzita
auth-error-1002 = Saioa iraungita. Jarraitzeko, hasi saioa.
auth-error-1003 = Tokiko biltegiratzea edo cookieak desgaituta daude oraindik
auth-error-1008 = Pasahitz berriak desberdina izan behar du
auth-error-1010 = Baliozko pasahitza behar da
auth-error-1011 = Baliozko helbide elektronikoa behar da
auth-error-1018 = Zure berrespen-mezu elektronikoa itzuli berri da. Helbide elektronikoa gaizki idatzita zegoen?
auth-error-1020 = Gaizki idatzitako posta elektronikoa? firefox.com ez da baliozko posta elektroniko zerbitzu bat
auth-error-1031 = Zure izena sartu behar duzu erregistratzeko
auth-error-1032 = Adin egoki bat sartu behar duzu erregistratzeko
auth-error-1054 = Bi urratseko autentifikazio kode baliogabea
auth-error-1056 = Babeskopiako autentifikazio-kode baliogabea
auth-error-1062 = Birbideraketa baliogabea
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Gaizki idatzitako helbide elektronikoa? { $domain } ez da baliozko posta elektroniko zerbitzu bat
auth-error-1066 = Ezin dira erabili posta elektronikoko maskarak kontu bat sortzeko.
auth-error-1067 = Gaizki idatzitako helbidea?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = { $lastFourPhoneNumber }z amaitzen den zenbakia
oauth-error-1000 = Zerbait gaizki joan da. Itxi fitxa hau eta saiatu berriro.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Sarbide-gakoaren konfigurazioak huts egin du edo ez dago erabilgarri. Saiatu berriro edo aukeratu beste metodo bat.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Sarbide-gakoaren konfigurazioa ez dago gailu honetarako erabilgarri. Gailua dagoneko erregistratuta edo konfigurazio-prozesua bertan behera utzita dago.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Sarbide-gakoaren konfigurazioa utzi egin da. Saiatu berriro.
passkey-registration-canceled-v2 = Sarbide-gakoaren konfigurazioa denboraz kanpo edo bertan behera utzi da.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Argibide gehiago
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Zure nabigatzaile edo gailuak ez ditu sarbide-gakoak onartzen.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Argibide gehiago
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Sarbide-gakoen konfigurazioa ezin da burutu. Saiatu beste metodo edo gailu batekin.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Argibide gehiago
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Sarbide-gakoak ezin dira orri honetan konfiguratu. Erabili gune segurua eta saiatu berriro.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Sarbide-gako hau erregistratuta dago jada. Erabil ezazu saioa hasteko edo gehitu beste sarbide-gako bat.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Ezin izan dugu autentifikatzailea atzitu. Saiatu berriro edo erabili beste metodo bat.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Sarbide-gakoaren konfigurazioa ez dago gailu honetarako erabilgarri. Probatu beste metodo edo gailu bat.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Sarbide-gakoaren konfigurazioak huts egin du. Saiatu berriro edo aukeratu beste metodo bat.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Ezin izan da sarbide-gako bidez saioa hasi
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Saiatu berriro edo erabili saioa hasteko beste aukera bat.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Nola erabili sarbide-gakoak
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Sarbide-gako bidezko saio-hasierak huts egin du edo ez dago erabilgarri. Saiatu berriro edo aukeratu beste metodo bat.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Sarbide-gakoaren konfigurazioa ez dago gailu honetarako erabilgarri. Saiatu berriro edo aukeratu beste metodo bat.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Sarbide-gakoaren eskaeraren denbora-muga gaindituta. Saiatu berriro mesedez.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Sarbide-gako bidezko saio-hasieraren denbora-muga gaindituta. Saiatu berriro.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Zure nabigatzaile edo gailuak ez ditu sarbide-gakoak onartzen.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Sarbide-gakoak ezin dira orri honetan erabili. Egiaztatu gune seguru zuzenean zaudela eta saiatu berriro.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Zerbait gaizki joan da zure sarbide-gakoarekin. Saiatu berriro edo erabili saioa hasteko beste metodo bat.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Ezin izan dugu autentifikatzailea atzitu. Saiatu berriro edo erabili saioa hasteko beste metodo bat.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Zerbait gaizki joan da. Saiatu berriro edo aukeratu saioa hasteko beste metodo bat.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Sarbide-gakoa ez da ezagutzen. Erabili saioa hasteko beste metodo bat.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = { -brand-firefox } saioa hasi duzu
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Helbide elektronikoa berretsi da
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Saio-hasiera berretsita
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Konfigurazioa osatzeko, hasi saioa { -brand-firefox } honetan
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Hasi saioa
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Oraindik gailuak gehitzen? Konfigurazioa osatzeko, hasi saioa { -brand-firefox }en beste gailu batean
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Konfigurazioa osatzeko, hasi saioa { -brand-firefox }en beste gailu batean
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Zure fitxak, laster-markak eta pasahitzak beste gailu batean eduki nahi dituzu?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Konektatu beste gailu bat
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Une honetan ez
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Konfigurazioa osatzeko, hasi saioa Androiderako { -brand-firefox }en
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Konfigurazioa osatzeko, hasi saioa iOSerako { -brand-firefox }en
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Konektatu beste gailu bat

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Tokiko biltegiratzea eta cookieak beharrezkoak dira
cookies-disabled-enable-prompt-2 = Mesedez, gaitu cookieak eta tokiko biltegiratzea zure nabigatzailean { -product-mozilla-account } atzitzeko. Hori eginez gero, saioen artean zu gogoratzea bezalako funtzionaltasunak gaituko dira.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Saiatu berriro
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Argibide gehiago
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookieak eta biltegiratze lokala beharrezkoak dira

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Hasi saioa edo sortu kontu bat
index-header = Idatzi zure helbide elektronikoa
index-sync-header = Jarraitu zure { -product-mozilla-account }ra
index-sync-subheader = Sinkronizatu zure pasahitzak, fitxak eta laster-markak { -brand-firefox } erabiltzen duzun toki orotan.
index-relay-header = Sortu posta elektronikoko maskara bat
index-relay-subheader = Mesedez, eman maskaratutako mezu elektronikoak birbidali nahi dituzun helbide elektronikoa.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Jarraitu { $serviceName } zerbitzura
index-subheader-default = Jarraitu kontu-ezarpenekin
index-cta = Erregistratu edo hasi saioa
index-account-info = { -product-mozilla-account } batek pribatutasuna babesten duten produktu gehiagorako sarbidea desblokeatzen du { -brand-mozilla }-tik.
index-email-input =
    .label = Idatzi zure helbide elektronikoa
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Kontua ondo ezabatu da
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Sinkronizatutako zure datuak ezabatu egin dira { -brand-mozilla }(r)en zerbitzarietatik.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Sinkronizatutako zure datuak ezabatu egin dira { -brand-mozilla }(r)en zerbitzarietatik. Datuak berriro sinkronizatuko dira saioa hasita duzun toki orotan.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Zure berrespen-mezu elektronikoa itzuli berri da. Helbide elektronikoa gaizki idatzita zegoen?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Saltatu pasahitza hurrengoan?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Saioa hasita duzu eta sinkronizazioa aktibo dago
inline-passwordless-sync-setup-heading = Saltatu pasahitza hurrengoan?
inline-passwordless-sync-setup-description = Erabili sarbide-gako hau saioa azkarrago hasteko.
inline-passwordless-sync-setup-enable-button = Gaitu sarbide-gakoa
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Gaitzen…
inline-passwordless-sync-setup-not-now-button = Une honetan ez
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Sarbide-gakoa gaituta dago sinkronizazioaren saio-hasierarako
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Sarbide-gakoaren berrespena ez da amaitu
inline-passwordless-sync-setup-error-cancelled-description = Berretsi zure sarbide-gakoarekin pasahitza saltatzeko hurrengo aldian.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Ezin izan dugu sarbide-gako hau gaitu sinkronizazioaren saio-hasierarako. Zure pasahitza beharko duzu hurrengo aldian.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Oops! Ezin izan dugu sortu zure kontua berreskuratzeko gakoa. Saiatu berriro geroago.
inline-recovery-key-setup-recovery-created = Kontuaren berreskuratze-gakoa sortuta
inline-recovery-key-setup-download-header = Babestu zure kontua
inline-recovery-key-setup-download-subheader = Deskargatu eta gorde orain
inline-recovery-key-setup-download-info = Gorde gako hau gogoratuko duzun leku batean — ezin izango zara orri honetara itzuli geroago.
inline-recovery-key-setup-hint-header = Segurtasun gomendioa
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Sortu kontua berreskuratzeko gakoa
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Deskargatu zure kontua berreskuratzeko gakoa
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Gehitu berreskuratze-gakoaren iradokizuna
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Aukeratu berreskuratzeko metodoa
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Gorde zure segurtasuneko kodeak
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Berretsi segurtasuneko kodea
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Gehitu berreskuratze-telefonoa
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Berretsi zure berreskuratze-telefonoa
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Bi urratseko autentifikazioa gaituta

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Utzi konfigurazioa
inline-totp-setup-continue-button = Jarraitu
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Gehitu segurtasun-geruza bat zure kontuari <authenticationAppsLink>autentifikazio-aplikazio hauetariko</authenticationAppsLink>  autentifikazio-kodeak eskatuz.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Gaitu bi urratseko autentifikazioa <span>kontuaren ezarpenekin jarraitzeko</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Gaitu bi urratseko autentifikazioa <span>{ $serviceName }</span>-ra jarraitzeko
inline-totp-setup-ready-button = Prest
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Eskaneatu autentifikazio-kodea <span> { $serviceName }</span>-ra joateko
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Sartu kodea eskuz <span>{ $serviceName }</span>-ra joateko
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Eskaneatu babeskopia autentifikazio-kodea <span>kontuaren ezarpenetara jarraitzeko</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Sartu kodea eskuz <span>kontuaren ezarpenetara jarraitzeko</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Idatzi gako sekretu hau zure autentifikazio aplikazioan. <toggleToQRButton>QR kodea eskaneatu beharrean?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Eskaneatu QR kodea zure autentifikazio-aplikazioan eta, ondoren, idatzi ematen duen autentifikazio-kodea. <toggleToManualModeButton>Ezin duzu kodea eskaneatu?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Amaitutakoan, autentifikazio-kodeak sortzen hasiko da zuk sartu ahal izateko.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = autentifikazio-kode
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Autentifikazioa kodea beharrezkoa
tfa-qr-code-alt = Erabili { $code } kodea onartzen diren aplikazioetan bi urratseko autentifikazioa konfiguratzeko.
inline-totp-setup-page-title = Bi urratseko autentifikazioa
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Konfiguratu bi urratseko autentifikazioa
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Konektatu zure autentifikazio-aplikaziora

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Ez da orria aurkitu
page-not-found-description = Eskatu duzun orria ez dago. Abisua jaso dugu eta hautsita egon daitezkeen estekak konponduko ditugu.
page-not-found-home-button = Hasiera
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Ez da orria aurkitu

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = { -brand-firefox }en saioa hasi berri duzu?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Bai, onartu gailua
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Hau ez bazara, <a>aldatu pasahitza</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Onartu { -brand-firefox } saio-hasiera

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Gailua konektatua
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Honekin sinkronizatzen ari zara: { $deviceFamily } { $deviceOS }-n
pair-auth-complete-sync-benefits-text = Orain irekitako fitxak, pasahitzak eta laster-markak atzi ditzakezu gailu guztietan.
pair-auth-complete-see-tabs-button = Ikusi sinkronizatutako gailuetako fitxak
pair-auth-complete-manage-devices-link = Kudeatu gailuak

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Fitxak bidaltzeko prest zaude
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceOS } sistemarako { $deviceFamily } konektatuta dago.
pair-auth-complete-send-tab-benefits = Aukera duzu irekitako fitxak, pasahitzak eta laster-markak gailuen artean berehala bidaltzeko.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Gailua konektatua
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Fitxak bidaltzeko prest

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Sartu babeskopia autentifikazio-kodea <span>kontuaren ezarpenetara jarraitzeko</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Sartu autentifikazio-kodea <span> { $serviceName }</span>-ra joateko
auth-totp-instruction = Ireki zure autentifikazio-aplikazioa eta idatzi ematen duen autentifikazio-kodea.
auth-totp-input-label = Sartu 6 digituko kodea
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Berretsi
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Autentifikazioa kodea beharrezkoa
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Parekatu bi urratseko autentifikazioa erabiliz

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Onarpena behar da <span>beste gailutik</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Onartu zure beste gailuan

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Gailua parekatzeak huts egin du
pair-failure-message-v2 = Ezin izan da konfigurazioa osatu. Hasi saioa zure helbide elektronikoarekin mesedez.
pair-failure-try-again-link = Saiatu berriro
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Gailua parekatzeak huts egin du

## Pair index page

pair-sync-header = Sinkronizatu { -brand-firefox } zure telefonoan edo tabletan
pair-cad-header-v2 = Konektatu beste gailu bat
pair-already-have-firefox-paragraph = Dagoeneko { -brand-firefox } duzu telefono edo tablet batean?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Sinkronizatu zure gailua
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Edo deskargatu
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Eskaneatu { -brand-firefox } mugikorrerako deskargatzeko edo bidali <linkExternal>deskargarako esteka</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Une honetan ez
pair-take-your-data-message = Eraman zure fitxak, laster-markak eta pasahitzak { -brand-firefox } erabiltzen duzun edonora.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Hasi erabiltzen
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR kodea

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Sinkronizatu zure { -brand-firefox } esperientzia
# Description shown on the choice screen
pair-choice-description = Ikusi gordetako pasahitzak, fitxak, nabigazio-historia eta gehiago — zure gailu guztietan.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Deskargatu edo ireki { -brand-firefox } fitxak bidali nahi dituzun gailuan
# Legend for the radio button fieldset
pair-choice-legend = Hautatu aukera bat jarraitzeko:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Dagoeneko badut mugikorrerako { -brand-firefox }
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Hasi sinkronizazioa orain zure gailu mugikorrean dagoeneko { -brand-firefox } baduzu.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Ez daukat mugikorrerako { -brand-firefox }
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Deskargatu { -brand-firefox } zure gailu mugikorrean, eta hasi sinkronizazioa.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Jarraitu
# Success banner shown after signing in
pair-signed-in-successfully = Saioa ondo hasi da!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Kontua sortuta. Sinkronizatzen ari zara orain.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Pasahitza sortuta. Sinkronizatzen ari zara orain.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Deskargatu mugikorrerako { -brand-firefox }
# Description for the download screen
pair-download-description = { -brand-firefox } zure telefono edo tabletan sinkronizatzeko, lehenik eta behin mugikorrerako { -brand-firefox } deskargatu behar duzu. Hona hemen nola:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>{ $stepNumber }. urratsa</b>: Deskargatu { -brand-firefox } QR kode hau zure gailu mugikorreko kamerarekin eskaneatuz:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>{ $stepNumber }. urratsa</b>: Hautatu "Jarraitu sinkronizatzeko" zure { -brand-firefox } esperientzia gailu mugikorrean sinkronizatzeko.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Jarraitu sinkronizatzeko
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Konektatu beste gailu bat
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Bidali fitxak beste gailu batera
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Deskargatu mugikorrerako { -brand-firefox }

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Gailua konektatua
pair-success-message-2 = Parekatzea ondo egin da.
pair-success-tab-close-message = Fitxa hau automatikoki itxiko du { -brand-firefox }(e)k.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Gailua konektatua

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Berretsi <span>for { $email }</span>-kin parekatzea
pair-supp-allow-confirm-button = Berretsi parekatzea
pair-supp-allow-cancel-link = Utzi
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Berretsi parekatzea

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Onarpena behar da <span>beste gailutik</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Onartu zure beste gailuan

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Parekatzea aplikazioa erabiliz
pair-unsupported-message = Sistemako kamera darabilzu? { -brand-firefox } aplikazio batetik parekatu behar duzu.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ene! Badirudi ez darabilzula { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Aldatu { -brand-firefox }(e)ra eta ireki orri hau beste gailu bat konektatzeko.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ene! Badirudi ez darabilzula { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Zure gailu mugikorra zure { -product-mozilla-account }(r)ekin konektatzen
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Ireki { -brand-firefox } zure ordenagailuan, bisitatu <b>firefox.com/pair</b> eta jarraitu pantailako argibideei zure gailu mugikorra konektatzeko.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Argibide gehiago
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ene! Zerbait gaizki joan da.
pair-unsupported-desktop-firefox-fallback-message-v2 = Itxi fitxa hau eta saiatu berriz.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } behar da
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Parekatzea aplikazioa erabiliz
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Konektatu zure gailu mugikorra
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Zerbait gaizki joan da

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Onartu saio-hasiera?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Bai, saio-hasiera onartu
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Ez zara zu? <changePassword>Aldatu zure pasahitza</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Onartu saio-hasiera

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Jarraitu zure gailu mugikorrean
pair2-authority-continue-on-mobile-description = Jarraitu urratsak zure telefono edo tabletan.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Utzi
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Jarraitu zure gailu mugikorrean

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Sinkronizatzeko, ireki { -brand-firefox }
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Gailuen arteko sinkronizazioa konfiguratzeko, ireki { -brand-firefox } gailu honetan eta bisitatu <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Deskargatu { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Ireki { -brand-firefox } sinkronizatzeko

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Eskaneatu zure gailu mugikorra konektatzeko
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Eskaneatu QR kodea zure telefono edo tabletarekin zure { -brand-firefox } laster-markak, fitxak eta gehiago sinkronizatzeko.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Zure gailu mugikorra konektatzeko QR kodea
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Saioa hasteko beste modu batzuk
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Saltatu oraingoz
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Eskaneatu zure gailu mugikorra konektatzeko

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Zure gailua konektatuta dago
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Sinkronizazioa lanean ari da. Denbora pixka bat har lezake sinkronizatutako datuak agertu arte. Jarraitu nabigatzen lasai.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Kudeatu sinkronizazio-ezarpenak
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Gailua konektatuta

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Gailu bat konektatu nahi duzu oraindik?
pair2-authority-timeout-and-cancel-timeout-description = Badirudi denbora-muga gainditu dugula. Saiatu berriro oraindik ere zure gailu mugikorra konektatu eta zure { -brand-firefox } datuak sinkronizatu nahi badituzu.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Bertan behera utzita
pair2-authority-timeout-and-cancel-canceled-description = Iritziz aldatzen baduzu edo beste gailu bat konektatu nahi baduzu, saiatu berriro.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Saiatu berriro
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Sinkronizazio-ezarpenak
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Konexioaren denbora-muga gainditu da
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Parekatzea bertan behera utzita

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Sinkronizatzeko azken urrats bat
pair2-supplicant-approve-sign-in-instruction = Onartu saio-hasiera zure ordenagailuan.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Utzi
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Sinkronizatzeko azken urrats bat

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Konektatu gailu hau zure kontura?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Konektatu
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Utzi
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Konektatu gailu honetara

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Ireki { -brand-firefox } gailu honetan
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Deskargatu { -brand-firefox } gailuen artean laster-markak, historia eta gehiago sinkronizatzeko.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Jarraitu { -brand-firefox }(e)n
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } irekitzen…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Deskargatu { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Dagoeneko badut { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Argibide gehiago
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Ireki { -brand-firefox } gailu honetan

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Bukatu parekatze-prozesua aplikazioan

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Gailu bat konektatzeko
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Zure ordenagailuan, ireki { -brand-firefox }, zoaz <b>firefox.com/pair</b> helbidera, eta jarraitu gailu mugikor hau konektatzeko pantailako argibideak.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Argibide gehiago
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Eskaneatzeko prest

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Zure gailua konektatuta dago
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Sinkronizazioa lanean ari da. Denbora pixka bat har lezake sinkronizatutako datuak agertu arte. Jarraitu nabigatzen lasai.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Gailua konektatua

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Badirudi denbora-muga gainditu dugula
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Zure gailu mugikorra konektatu eta { -brand-firefox }(e)ko datuak sinkronizatzeko, bisitatu <b>firefox.com/pair</b> zure ordenagailuan.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Bertan behera utzita
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Edonoiz gailu bat konektatzeko, bisitatu <b>firefox.com/pair</b> zure ordenagailuan.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Gailuak saioa hasita du jada
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Mahaigaineko zure kontua lotzeko, amaitu saioa gailu honetako { -brand-firefox }(e)n, gero joan <b>firefox.com/pair</b> helbidera eta hasi saioa zure ordenagailuan.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Konexioaren denbora-muga gainditu da
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Parekatzea bertan behera utzita
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Gailuan dagoeneko saioa hasita

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } zerbitzuak ondorengorako sarbidea nahi du:
permissions-label-email = Helbide elektronikoa
permissions-label-display-name = Bistaratzeko izena
permissions-label-avatar = Kontuaren argazkia
permissions-continue-button = Jarraitu
permissions-cancel-button = Utzi
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Berrikusi baimenak

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Aldatu zure pasahitza mesedez
force-password-change-info = Portaera susmagarria antzeman dugu zure { -product-mozilla-account } kontuan. Kontua babesteko, sortu pasahitz berria mesedez. Pasahitz hau zure { -product-mozilla-account } zerbitzu guztietan saioa berriro hasteko erabiliko duzu.
force-password-change-data-info = Sinkronizatutako historia, laster-markak, saio-hasierak eta bestelako datuak ez dira galduko.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Aldatu zure pasahitza

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } berretsita
service-welcome-signin-success-banner = Saioa ondo hasi da!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Hurrengoa: aktibatu VPNa
service-welcome-vpn-description = Urrats bat gehiago zure nabigatzailearen pribatutasunari bultzada emateko. Zoaz irekita dagoen panelera eta aktiba ezazu.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Aktibatu VPNa

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Sortu pasahitza sinkronizatzeko
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Honek zure datuak zifratzen ditu. Zure { -brand-google } edo { -brand-apple } kontuko pasahitzaren ezberdina izan behar du.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Pasahitz honek sinkronizatutako zure datuak zifratu eta seguru mantentzen ditu.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Sortu pasahitza sinkronizatzeko

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Mesedez, itxaron, baimendutako aplikaziora birbideratzen ari zara.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Sartu kontua berreskuratzeko gakoa
account-recovery-confirm-key-instruction = Gako honek { -brand-firefox } zerbitzarietatik enkriptatutako nabigatze-datuak berreskuratzen ditu, hala nola pasahitzak eta laster-markak.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Sartu 32 karaktereko kontua berreskuratzeko gakoa
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Zure biltegiratzeko aholkua hau da:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Jarraitu
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Ez da aurkitzen zure kontua berreskuratzeko gakoa
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Berrezarri pasahitza berreskuratzeko gakoa erabiliz

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Sortu pasahitz berria
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Ezarri pasahitza
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Barkatu, arazo bat izan da pasahitza ezartzean
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Erabili kontua berreskuratzeko gakoa
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Pasahitza berrezarri da.
reset-password-complete-banner-message = Ez ahaztu kontua berreskuratzeko gako berri bat sortzea { -product-mozilla-account } ezarpenetatik aurrera begira saioa hasteko arazoak saihesteko.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Sortu pasahitz berria
confirm-backup-code-reset-password-input-label = Idatzi 10 karaktereko kodea
confirm-backup-code-reset-password-confirm-button = Berretsi
confirm-backup-code-reset-password-subheader = Idatzi segurtasuneko autentifikazio-kodea
confirm-backup-code-reset-password-instruction = Sartu bi urratseko autentifikazioa konfiguratzean gorde dituzun erabilera bakarreko kodeetako bat.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Blokeatuta zaude?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Berrezarri pasahitza segurtasuneko kodea erabiliz

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Egiaztatu zure posta elektronikoa
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Berrespen-kode bat bidali dugu <span>{ $email }</span> helbidera.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Sartu 8 digituko kodea 10 minutuko epean
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Jarraitu
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Birbidali kodea
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Erabili beste kontu bat
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Egiaztatu posta elektronikoa zure pasahitza berrezartzeko

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Berrezarri pasahitza
confirm-totp-reset-password-subheader-v2 = Sartu bi urratseko autentifikazio kodea
confirm-totp-reset-password-instruction-v2 = Begiratu <strong>autentifikazio-aplikazioa</strong> pasahitza berrezartzeko.
confirm-totp-reset-password-trouble-code = Arazoak kodea sartzean?
confirm-totp-reset-password-confirm-button = Berretsi
confirm-totp-reset-password-input-label-v2 = Sartu 6 digituko kodea
confirm-totp-reset-password-use-different-account = Erabili beste kontu bat
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Pasahitza berrezarri bi urratseko autentifikazioa erabiliz

## ResetPassword start page

password-reset-flow-heading = Berrezarri pasahitza
password-reset-forgot-heading = Pasahitza ahaztu duzu?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Horren ordez, saiatu saioa hasten { -brand-google }, { -brand-apple } edo sarbide-gakoa erabiliz</signInLink>. Edo idatzi zure helbide elektronikoa eta zure pasahitza berrezartzeko kodea bidaliko dizugu.
password-reset-email-input =
    .label = Idatzi zure helbide elektronikoa
password-reset-submit-button-2 = Jarraitu
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Pasahitza berrezartzeak eragina izan lezake sinkronizatutako nabigatzaile-datuak berreskuratzeko aukeran. <learnMoreLink>Argibide gehiago</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Berrezarri pasahitza

## ResetPasswordConfirmed

reset-password-complete-header = Zure pasahitza berrezarri egin da
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Jarraitu { $serviceName } zerbitzura
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Pasahitz-berrezartzea burututa

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Berrezarri pasahitza
password-reset-recovery-method-subheader = Aukeratu berreskuratzeko metodoa
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Ziurta gaitezen zu ari zarela zure berreskuratzeko metodoak erabiltzen.
password-reset-recovery-method-phone = Berreskuratze-telefonoa
password-reset-recovery-method-code = Segurtasuneko autentifikazio-kodeak
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Kode { $numBackupCodes } gelditzen da
       *[other] { $numBackupCodes } kode gelditzen dira
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Arazo bat egon da kodea berreskuratzeko telefonora bidaltzean
password-reset-recovery-method-send-code-error-description = Saiatu berriro geroago edo erabili segurtasuneko autentifikazio-kodeak.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Berrezarri pasahitza berreskuratzeko metodoa erabiliz

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Berrezarri pasahitza
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Idatzi berreskuratze-kodea
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Sei digituko kodea bidali da <span>{ $lastFourPhoneDigits }</span>z amaitzen den telefono-zenbakira testu-mezu bidez. Kode hau 5 minuturen buruan iraungiko da. Ez partekatu kode hau inorekin.
reset-password-recovery-phone-input-label = Idatzi 6 digituko kodea
reset-password-recovery-phone-code-submit-button = Berretsi
reset-password-recovery-phone-resend-code-button = Birbidali kodea
reset-password-recovery-phone-resend-success = Kodea bidalita
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Blokeatuta zaude?
reset-password-recovery-phone-send-code-error-heading = Arazoa egon da zure kodea bidaltzean.
reset-password-recovery-phone-code-verification-error-heading = Arazoa egon da zure kodea egiaztatzean
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Saiatu berriro geroago.
reset-password-recovery-phone-invalid-code-error-description = Kodea baliogabea da edo iraungi da.
reset-password-recovery-phone-invalid-code-error-link = Erabili segurtasuneko autentifikazio-kodeak horren ordez?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Berrezarri pasahitza berreskuratze-telefonoa erabiliz
reset-password-with-recovery-key-verified-page-title = Pasahitza ondo berrezarri da
reset-password-complete-new-password-saved = Pasahitz berria gorde da!
reset-password-complete-recovery-key-created = Kontua berreskuratzeko gako berria sortu da. Deskargatu eta gorde ezazu orain.
reset-password-complete-recovery-key-download-info =
    Gako hau ezinbestekoa da 
    datuak berreskuratzeko pasahitza ahazten baduzu. <b>Deskargatu eta gorde ezazu
    modu seguruan orain, ezin izango baikara orri honetara berriro sartu geroago</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Gehitu berreskuratze-gakoaren iradokizuna

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = 500 errorea
server-error-description = Ai ene, zerbait gaizki joan da. Jaso dugu abisua eta arazoa konpontzen saiatuko gara.
server-error-home-button = Hasiera
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Zerbitzariaren errorea

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Errorea:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Saio hasiera balioztatzen…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Berrespen-errorea
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Berrespen-lotura iraungita
signin-link-expired-message-2 = Sakatu duzun esteka iraungi egin da edo dagoeneko erabili da.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Saio-hasiera berresteko errorea
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Saio-hasiera berresten

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Idatzi zure pasahitza
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Hasi saioa
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Aukeratu saio-hasiera metodoa
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Sartu <span>zure { -product-mozilla-account }</span> pasahitza
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Hasi sinkronizatzen
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Jarraitu { $serviceName } zerbitzura
signin-subheader-without-logo-default = Jarraitu kontu-ezarpenekin
signin-button = Hasi saioa
signin-header = Hasi saioa
signin-use-a-different-account-link = Erabili beste kontu bat
signin-forgot-password-link = Pasahitza ahaztu duzu?
signin-password-button-label = Pasahitza
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.
signin-code-expired-error = Kodea iraungi da. Hasi saioa berriro mesedez.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Zerbait gaizki joan da. Hasi saioa berriro mesedez.
signin-account-locked-banner-heading = Berrezarri pasahitza
signin-account-locked-banner-description = Zure kontua blokeatu dugu jarduera susmagarritik seguru mantentzeko.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Berrezarri zure pasahitza saioa hasteko

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Klik egin duzun loturak karaktereak falta ditu; agian zure posta-bezeroak hondatu du. Kopiatu helbidea kontuz eta saiatu berriro.
report-signin-header = Baimenik gabeko saio-hasiera baten berri eman?
report-signin-body = Mezu bat jaso duzu zure kontuan saio hasiera saiakera bati buruz. Aktibitate hau susmagarri gisa jakinarazi nahi duzu?
report-signin-submit-button = Eman jardueraren berri
report-signin-support-link = Zergatik ari da hau gertatzen?
report-signin-error = Arazo bat izan da txostena bidaltzean.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Eman baimenik gabeko saio-hasiera baten berri
signin-bounced-header = Barkatu. Zure kontua blokeatu dugu.
# $email (string) - The user's email.
signin-bounced-message = { $email } helbidera bidali zen berrespen mezua itzuli egin zen eta zure kontua blokeatu dugu zure { -brand-firefox } datuak babesteko.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Helbide elektroniko hau baliozkoa bada, <linkExternal>esaguzu</linkExternal> eta zure kontua desblokeatzen lagunduko dizugu.
signin-bounced-create-new-account = Helbide elektronikoa ez da jada zurea? Sortu kontu berri bat
back = Atzera
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Kontua blokeatuta

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Amaitu saio-hasiera
signin-passkey-fallback-heading = Idatzi zure pasahitza sinkronizatzeko
signin-passkey-fallback-body = Zure datuak seguru mantentzeko, zure pasahitza idatzi behar duzu sarbide-gako hau erabiltzean.
signin-passkey-fallback-password-label = Pasahitza
signin-passkey-fallback-continue = Jarraitu
signin-passkey-fallback-forgot-password-link = Pasahitza ahaztu duzu?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Pasahitza behar da gailu honetan
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Nabigatzaile edo gailu honek ezin du zure sarbide-gakoa erabili saioa hasi eta bere kasa sinkronizatzeko.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Zure sarbide-gakoak ezin izan du sinkronizazioa desblokeatu
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Zerbait gaizki joan da, beraz zure pasahitza beharko duzu hurrengo aldian.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Argibide gehiago
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Idatzi zure pasahitza sinkronizatzeko

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Idatzi berrespen-kodea
signin-passwordless-code-subheading = Saio-hasierak urrats bakarra behar du kode hau erabiltzen duzunean.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Idatzi <email>{ $email }</email> helbidera bidali den kodea minutu bateko epean.
       *[other] Idatzi <email>{ $email }</email> helbidera bidali den kodea { $expirationMinutes } minutuko epean.
    }
signin-passwordless-code-input-label-v2 = Idatzi 6 digituko kodea
signin-passwordless-code-confirm-button = Berretsi
signin-passwordless-code-required-error = Berrespen-kodea behar da
signin-passwordless-code-expired = Kodea iraungita?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Bidali kodea posta elektronikoz segundo { $seconds } barru
       *[other] Bidali kodea posta elektronikoz { $seconds } segundo barru
    }
signin-passwordless-code-resend-link = Bidali kode berria posta elektronikora.
signin-passwordless-code-resend-error = Zerbait gaizki joan da. Ezin izan da kode berri bat bidali.
signin-passwordless-code-other-account-link = Erabili beste kontu bat

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Erregistroak urrats bakarra behar du kode hau erabiltzen duzunean.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Bi urratseko autentifikazioa gaituta dago zure kontuan. Hasi saioa zure pasahitzarekin mesedez.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Hasi saioa posta elektronikora bidalitako kodea erabiliz
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Eman izena posta elektronikora bidalitako kodea erabiliz

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Hasi saioa
signin-recovery-method-subheader = Aukeratu berreskuratzeko metodoa
signin-recovery-method-details = Ziurtatu zure berreskuratzeko metodoak erabiltzen ari zarela.
signin-recovery-method-phone = Berreskuratze telefonoa
signin-recovery-method-code-v2 = Segurtasuneko autentifikazio-kodeak
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Kode { $numBackupCodes } gelditzen da
       *[other] { $numBackupCodes } kode gelditzen dira
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Arazo bat izan da kodea berreskuratzeko telefonora bidaltzean
signin-recovery-method-send-code-error-description = Saiatu berriro geroago edo erabili segurtasuneko autentifikazio-kodeak.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Hasi saioa berreskuratzeko metodoa erabiliz

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Hasi saioa
signin-recovery-code-sub-heading = Sartu babeskopirako autentifikazio-kodea
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Sartu bi urratseko autentifikazioa konfiguratzean gorde dituzun erabilera bakarreko kodeetako bat.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Sartu 10 karaktereko kodea
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Berretsi
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Erabili berreskuratze telefonoa
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Blokeatuta zaude?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Segurtasuneko autentifikazio-kodea behar da
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Arazo bat izan da kodea berreskuratzeko telefonora bidaltzean
signin-recovery-code-use-phone-failure-description = Saiatu berriro geroago.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Hasi saioa segurtasuneko kodea erabiliz

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Hasi saioa
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Sartu berreskuratze kodea
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Sei digituko kodea bidali da <span>{ $lastFourPhoneDigits }</span>z amaitzen den telefono-zenbakira testu-mezu bidez. Kode hau 5 minuturen buruan iraungiko da. Ez partekatu kode hau inorekin.
signin-recovery-phone-input-label = Sartu 6 digituko kodea
signin-recovery-phone-code-submit-button = Berretsi
signin-recovery-phone-resend-code-button = Birbidali kodea
signin-recovery-phone-resend-success = Kodea bidalia
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Blokeatuta zaude?
signin-recovery-phone-send-code-error-heading = Arazoa egon da zure kodea bidaltzen.
signin-recovery-phone-code-verification-error-heading = Arazoa egon da zure kodea egiaztatzen
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Saiatu berriro geroago.
signin-recovery-phone-invalid-code-error-description = Kodea baliogabea da edo iraungi da.
signin-recovery-phone-invalid-code-error-link = Erabili segurtasuneko autentifikazio-kodeak horren ordez?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Saioa hasi da. Baliteke mugak aplikatzea berreskuratzeko telefonoa berriro erabiltzen baduzu.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Hasi saioa berreskuratze-telefonoa erabiliz

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Eskerrik asko zure zaintzagatik
signin-reported-message = Gure taldeari jakinarazi zaio. Horrelako txostenek arrotzak kanpo mantentzen laguntzen digu.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Saio-hasieraren berri emanda

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Sartu zure { -product-mozilla-account }</span> berrespen-kodea<span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Idatzi <email>{ $email }</email> helbidera bidali den kodea 5 minutuko epean.
signin-token-code-input-label-v2 = Sartu 6 digituko kodea
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Berretsi
signin-token-code-code-expired = Kodea iraungita?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Posta elektroniko kode berria.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Bidali kodea posta elektronikoz segundo { $seconds } barru
       *[other] Bidali kodea posta elektronikoz { $seconds } segundo barru
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Berrespen kodea beharrezkoa da
signin-token-code-resend-error = Zerbait gaizki joan da. Ezin izan da kode berri bat bidali.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Berretsi saio-hasiera posta elektronikora bidalitako kodea erabiliz

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Hasi saioa
signin-totp-code-subheader-v2 = Sartu bi urratseko autentifikazio kodea
signin-totp-code-instruction-v4 = Egiaztatu zure <strong>autentifikazio-aplikazioa</strong> saioa hastea berresteko.
signin-totp-code-input-label-v4 = Sartu 6 digituko kodea
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Zergatik eskatzen zaizu autentifikatzea?
signin-totp-code-aal-banner-content = Bi urratseko autentifikazioa konfiguratuta duzu zure kontuan baina oraindik ez duzu kode bidez saiorik hasi gailu honetan.
signin-totp-code-aal-sign-out = Amaitu gailu honetako saioa
signin-totp-code-aal-sign-out-error = Barkatu, arazo bat gertatu da zure saioa amaitzean
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Berretsi
signin-totp-code-other-account-link = Erabili beste kontu bat
signin-totp-code-recovery-code-link = Arazoak kodea sartzean?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Autentifikazioa kodea beharrezkoa
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Hasi saioa bi urratseko autentifikazioa erabiliz

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Baimendu saio-hasiera hau
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Begiratu zure posta elektronikoa { $email } helbidera bidalitako baimen-kodea.
signin-unblock-code-input = Idatzi baimen-kodea
signin-unblock-submit-button = Jarraitu
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Baimen-kodea behar da
signin-unblock-code-incorrect-length = Baimen-kodeak 8 karaktere izan behar ditu
signin-unblock-code-incorrect-format-2 = Baimen-kodeak letrak edota zenbakiak soilik izan ditzake
signin-unblock-resend-code-button = Ez dago sarrera-ontzian edo spam karpetan? Bidali berriro
signin-unblock-support-link = Zergatik ari da hau gertatzen?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Baimendu saio-hasiera hau

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Berretsi helbide elektronikoa
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Sartu <span>zure { -product-mozilla-account }</span>ko  berrespen-kodea
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Idatzi <email>{ $email }</email> helbidera bidali den kodea 5 minutuko epean.
confirm-signup-code-input-label = Sartu 6 digituko kodea
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Berretsi
confirm-signup-code-sync-button = Hasi sinkronizatzen
confirm-signup-code-code-expired = Kodea iraungita?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Posta elektroniko kode berria.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Bidali kodea posta elektronikoz segundo { $seconds } barru
       *[other] Bidali kodea posta elektronikoz { $seconds } segundo barru
    }
confirm-signup-code-success-alert = Kontua behar bezala berretsi da
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Berrespen kodea beharrezkoa da
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } saioa hasi ondoren posta elektronikoko maskara bat erabiltzera bidaltzen saiatuko da.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Sortu pasahitza
signup-relay-info = Pasahitz bat behar da maskaratutako mezu elektronikoak modu seguruan kudeatzeko eta { -brand-mozilla }-ren segurtasun-tresnetara atzitzeko.
signup-sync-info = Sinkronizatu zure pasahitzak, laster-markak eta gehiago { -brand-firefox } erabiltzen duzun toki guztietan.
signup-sync-info-with-payment = Sinkronizatu zure pasahitzak, ordainketa-metodoak, laster-markak eta gehiago { -brand-firefox } erabiltzen duzun toki guztietan.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Aldatu helbide elektronikoa
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Sortu zure kontua

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Sinkronizazioa aktibo dago
signup-confirmed-sync-success-banner = { -product-mozilla-account } berretsita
signup-confirmed-sync-button = Hasi nabigatzen
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Zure pasahitzak, ordainketa-metodoak, helbideak, laster-markak, historia eta gehiago { -brand-firefox } erabiltzen duzun toki guztietan sinkroniza daiteke.
signup-confirmed-sync-description-v2 = Zure pasahitzak, helbideak, laster-markak, historia eta gehiago { -brand-firefox } erabiltzen duzun toki guztietan sinkroniza daiteke.
signup-confirmed-sync-add-device-link = Gehitu beste gailu bat
signup-confirmed-sync-manage-sync-button = Kudeatu sinkronizazioa
signup-confirmed-sync-set-password-success-banner = Sinkronizatzeko pasahitza sortuta
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Sinkronizazioa aktibo dago

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } eguneratu behar da
update-firefox-description = Zure { -product-mozilla-account } zerbitzuak darabilzun { -brand-firefox } bertsioak onartzen ez dituen eginbideak erabiltzen ditu. Jarraitzeko, deskargatu eta instalatu { -brand-firefox }(e)n azken bertsioa mesedez.
update-firefox-download-button = Deskargatu azkena
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } eguneratu behar da
