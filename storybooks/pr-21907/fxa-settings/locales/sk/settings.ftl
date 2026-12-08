# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Na váš e‑mail bol odoslaný nový kód.
resend-link-success-banner-heading = Na váš e‑mail bol odoslaný nový odkaz.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Pridajte si do svojich kontaktov adresu { $accountsEmail }. Zabezpečíte tým bezproblémové doručenie.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Naspäť
button-back-title = Naspäť

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Stiahnuť a pokračovať
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Ľutujeme, pri sťahovaní kľúča na obnovenie účtu sa vyskytol problém.

## ButtonPasskeySignin

button-passkey-signin = Prihlásiť sa pomocou prístupového kľúča
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Bezpečné prihlásenie…

## Dark mode toggle

dark-mode-toggle-light = Svetlá
dark-mode-toggle-dark = Tmavá
dark-mode-toggle-system = Podľa systému
dark-mode-toggle-label = Prepnúť tému

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Stiahnuté
datablock-copy =
    .message = Skopírovaný
datablock-print =
    .message = Vytlačený

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kód skopírovaný
        [few] Kódy skopírované
        [many] Kódy skopírované
       *[other] Kódy skopírované
    }
datablock-download-success =
    { $count ->
        [one] Kód stiahnutý
        [few] Kódy stiahnuté
        [many] Kódy stiahnuté
       *[other] Kódy stiahnuté
    }
datablock-print-success =
    { $count ->
        [one] Kód vytlačený
        [few] Kódy vytlačené
        [many] Kódy vytlačené
       *[other] Kódy vytlačené
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Skopírovaný

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (odhadnuté)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (odhadnuté)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (odhadnuté)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (odhadnuté)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Neznáma poloha
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } na { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } na zariadení { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP adresa: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Majte { -brand-firefox(case: "acc") } so sebou kdekoľvek sa nachádzate
firefox-promo-banner-mobile-description = Synchronizujte si karty, záložky a heslá na všetkých svojich zariadeniach. Navyše, všetko zostane bezpečne šifrované.
firefox-promo-banner-mobile-cta = Pripojiť zariadenie
firefox-promo-banner-switch-heading = Rýchle prepnutie. Ľahké usadenie sa.
firefox-promo-banner-switch-description = Keď prejdete na { -brand-firefox(case: "acc") }, môžete si preniesť svoje záložky, heslá, históriu a ďalšie informácie, aby ste mohli prehliadať bez problémov.
firefox-promo-banner-switch-cta = Prejsť na { -brand-firefox(case: "acc") }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Päta
# Link to the Mozilla accounts help site
footer-help-link = Pomocník
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Jazyk a téma vzhľadu
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Jazyk
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Téma vzhľadu
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Téma vzhľadu

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-signup-submit-button = Vytvoriť účet
form-password-with-inline-criteria-reset-new-password =
    .label = Nové heslo
form-password-with-inline-criteria-confirm-password =
    .label = Potvrďte heslo
form-password-with-inline-criteria-reset-submit-button = Vytvoriť nové heslo
form-password-with-inline-criteria-old-password-label =
    .label = Pôvodné heslo
form-password-with-inline-criteria-change-password-submit-button = Zmeniť heslo
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-set-password-submit-button = Spustiť synchronizáciu
form-password-with-inline-criteria-match-error = Heslá sa nezhodujú
form-password-with-inline-criteria-sr-too-short-message = Heslo musí obsahovať aspoň 8 znakov.
form-password-with-inline-criteria-sr-not-email-message = Heslo nesmie obsahovať vašu e‑mailovú adresu.
form-password-with-inline-criteria-sr-not-common-message = Heslo nesmie byť bežne používané heslo.
form-password-with-inline-criteria-sr-requirements-met = Zadané heslo rešpektuje všetky požiadavky na heslo.
form-password-with-inline-criteria-sr-passwords-match = Zadané heslá sa zhodujú.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Toto pole je povinné

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Ak chcete pokračovať, zadajte { $codeLength }-miestny číselný kód
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Ak chcete pokračovať, zadajte { $codeLength }-miestny kód
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Kľúč na obnovenie účtu { -brand-firefox }
get-data-trio-title-backup-verification-codes = Záložné overovacie kódy
get-data-trio-download-2 =
    .aria-label = Stiahnuť
    .title = Stiahnuť
get-data-trio-copy-2 =
    .aria-label = Kopírovať
    .title = Kopírovať
get-data-trio-print-2 =
    .aria-label = Tlačiť
    .title = Tlačiť

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Upozornenie
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Pozor
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Upozornenie
authenticator-app-aria-label =
    .aria-label = Overovacia aplikácia
backup-codes-icon-aria-label-v2 =
    .aria-label = Záložné overovacie kódy sú povolené
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Záložné overovacie kódy sú vypnuté
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS na obnovenie sú povolené
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS na obnovenie sú vypnuté
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadská vlajka
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Znak označenia
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Úspech
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Povolené
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Šipka vpravo
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Zavrieť správu
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kód
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Upraviť
error-icon-aria-label =
    .aria-label = Chyba
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informácia
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Vlajka Spojených štátov amerických
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Načítava sa
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Prístupový kľúč
hearts-broken-image-aria-label =
    .aria-label = Počítač a mobilný telefón a na každom obrázok zlomeného srdca
hearts-verified-image-aria-label =
    .aria-label = Počítač, mobilný telefón a tablet a na každom pulzujúce srdiečko
signin-recovery-code-image-description =
    .aria-label = Dokument, ktorý obsahuje skrytý text.
signin-totp-code-image-label =
    .aria-label = Zariadenie so skrytým šesťmiestnym kódom.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Obrázok predstavujúci kľúč na obnovenie účtu.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Obrázok predstavujúci kľúč na obnovenie účtu.
password-image-aria-label =
    .aria-label = Ilustrácia znázorňujúca zadávanie hesla.
lightbulb-aria-label =
    .aria-label = Ilustrácia znázorňujúca vytváranie tipu na uloženie.
email-code-image-aria-label =
    .aria-label = Ilustrácia znázorňujúca e‑mail obsahujúci kód.
recovery-phone-image-description =
    .aria-label = Mobilné zariadenie, ktoré prijíma kód prostredníctvom textovej správy.
recovery-phone-code-image-description =
    .aria-label = Kód prijatý na mobilné zariadenie.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobilné zariadenie s možnosťou textových správ SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Obrazovka zariadenia s kódmi
sync-clouds-image-aria-label =
    .aria-label = Oblaky s ikonou synchronizácie
confetti-falling-image-aria-label =
    .aria-label = Animované padajúce konfety
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Okno { -brand-firefox(case: "gen") } s kruhovým odznakom so zelenou fajkou a textom „VPN“, čo znamená, že VPN je aktívna.
sync-devices-image-aria-label =
    .aria-label = Okno prehliadača na počítači a mobilný telefón, obe synchronizované, s maskotom { -brand-firefox(case: "gen") } vedľa nich
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox(case: "gen") }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustrácia znázorňujúca úspešnú zmenu hesla.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Ste prihlásený/-á do { -brand-firefox(case: "gen") }.
inline-recovery-key-setup-create-header = Zabezpečte svoj účet
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Máte minútu na ochránenie svojich údajov?
inline-recovery-key-setup-info = Vytvorte si kľúč na obnovenie účtu, aby ste si mohli obnoviť synchronizované údaje prehliadania, ak niekedy zabudnete svoje heslo.
inline-recovery-key-setup-start-button = Vytvoriť kľúč na obnovenie účtu
inline-recovery-key-setup-later-button = Urobím to neskôr

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Skryť heslo
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Zobraziť heslo
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Vaše heslo je momentálne viditeľné na obrazovke.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Vaše heslo je momentálne skryté.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Vaše heslo je teraz viditeľné na obrazovke.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Vaše heslo je teraz skryté.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Zvoľte krajinu
input-phone-number-enter-number = Zadajte telefónne číslo
input-phone-number-country-united-states = Spojené štáty americké
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Odkaz na zmenu hesla je poškodený
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Potvrdzovací odkaz je poškodený
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Odkaz je poškodený
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Poškodený odkaz na nahlásenie
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Odkaz, na ktorý ste klikli, neobsahuje všetky potrebné znaky. Je možné, že nebol korektne spracovaný vašim e‑mailovým klientom. Skopírujte adresu do prehliadača a skúste to znova.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Získať nový odkaz

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Pamätáte si svoje heslo?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Máte prístupový kľúč alebo si pamätáte heslo?
# link navigates to the sign in page
remember-password-signin-link = Prihlásiť sa

## Locale Toggle Component

locale-toggle-select-label = Zvoľte jazyk
locale-toggle-browser-default = Predvolený jazyk prehliadača
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Nesprávna požiadavka
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Neplatná požiadavka

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Dokončite prepojenie v aplikácii
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Zavrieť túto stránku
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Ťuknite na <b>ponuku aplikácie</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Prihláste sa</b> a potom naskenujte kód
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Ďalšie informácie

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Zvoľte si silné heslo, ktoré ste ešte nepoužívali na iných stránkach. Uistite sa, že spĺňa bezpečnostné požiadavky:
password-strength-short-instruction = Zvoľte si silné heslo:
password-strength-inline-min-length = Minimálne 8 znakov
password-strength-inline-not-email = Nie je to vaša e‑mailová adresa
password-strength-inline-not-common = Nie je to bežne používané heslo
password-strength-inline-confirmed-must-match = Potvrdenie sa zhoduje s novým heslom
password-strength-inline-passwords-match = Heslá sa zhodujú

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Váš telefón. Vaše pravidlá.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Pokračujte tam, kde ste skončili, nech ste kdekoľvek
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Vaše karty a ďalší obsah poruke vo vašom telefóne
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Prehliadač, ktorému dôverujete, aj vo vašom telefóne
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Ten istý { -brand-firefox }. Iná obrazovka.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Vaše súkromie by sa tu nemalo končiť
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Udržte si viac zo svojho prehliadania v súkromí
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Vášmu telefónu by prospelo menej rušivých vplyvov
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Majte pokojnejšie prehliadanie vždy poruke
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Naskenujte kód a stiahnite si mobilnú aplikáciu
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR kód na stiahnutie mobilnej aplikácie { -brand-firefox }. Umiestnite fotoaparát telefónu do pravého dolného rohu obrazovky a naskenujte ho.

## Notification Promo Banner component

account-recovery-notification-cta = Vytvoriť
account-recovery-notification-header-value = Ak zabudnete heslo, neprídete o svoje údaje
account-recovery-notification-header-description = Vytvorte si kľúč na obnovenie účtu na obnovenie synchronizovaných údajov prehliadania, ak niekedy zabudnete svoje heslo.
recovery-phone-promo-cta = Pridať telefón na obnovenie prístupu
recovery-phone-promo-heading = Pridajte svojmu účtu dodatočnú ochranu pomocou telefónu na obnovenie prístupu
recovery-phone-promo-description = Ak nemôžete použiť overovaciu aplikáciu, teraz sa môžete prihlásiť jednorazovým heslom zaslaným cez SMS.
recovery-phone-promo-info-link = Ďalšie informácie o obnovení a rizikách pri výmene SIM karty
promo-banner-dismiss-button =
    .aria-label = Zavrieť banner

## Ready component

ready-complete-set-up-instruction = Dokončite nastavenie zadaním nového hesla na ostatných zariadeniach s { -brand-firefox(case: "ins") }.
manage-your-account-button = Spravovať účet
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Odteraz môžete využívať službu { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Teraz ste pripravení použiť nastavenia účtu
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Váš účet je pripravený.
ready-continue = Pokračovať
sign-in-complete-header = Prihlásenie potvrdené
sign-up-complete-header = Účet bol potvrdený
primary-email-verified-header = Hlavná e‑mailová adresa bola potvrdená
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Prihlásenie potvrdené
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Účet potvrdený
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Hlavná e‑mailová adresa potvrdená

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Miesta na uloženie kľúča:
flow-recovery-key-download-storage-ideas-folder-v2 = Priečinok na zabezpečenom zariadení
flow-recovery-key-download-storage-ideas-cloud = Dôveryhodné cloudové úložisko
flow-recovery-key-download-storage-ideas-print-v2 = Vytlačená fyzická kópia
flow-recovery-key-download-storage-ideas-pwd-manager = Správca hesiel

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Pridajte si pomôcku, ktorá vám pomôže nájsť kľúč
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Táto pomôcka by vám mala pomôcť zapamätať si, kde ste uložili kľúč na obnovenie účtu. Zobrazíme vám ju počas procesu zmeny hesla a vašich údajov.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Zadajte pomôcku (voliteľné)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Dokončiť
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Pomôcka musí obsahovať menej ako 255 znakov.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Pomôcka nemôže obsahovať nebezpečné znaky Unicode. Povolené sú iba písmená, čísla, interpunkčné znamienka a symboly.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Upozornenie
password-reset-chevron-expanded = Zbaliť upozornenie
password-reset-chevron-collapsed = Rozbaliť upozornenie
password-reset-warning-review-sign-in-options = Skontrolujte možnosti prihlásenia, aby ste si zachovali údaje prehliadača
password-reset-warning-have-key = Máte kľúč na obnovenie účtu?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Použite ho na obnovenie hesla a uchovanie údajov prehliadača
password-reset-warning-signed-in-device = Stále ste prihlásený/á na inom zariadení?
password-reset-warning-signed-in-device-description = Dáta vášho prehliadača môžu byť k dispozícii. Obnovte si heslo a potom sa prihláste na danom zariadení, aby ste obnovili a synchronizovali svoje údaje.
password-reset-warning-restore-data-link = Zistite, ako obnoviť údaje prehliadača z prihláseného zariadenia
password-reset-warning-new-device = Používate nové zariadenie, ale nemáte prístup k starému?
password-reset-warning-new-device-description = Po obnovení hesla nebudú šifrované údaje prehliadača na serveroch { -brand-firefox(case: "gen") } na tomto zariadení k dispozícii.

## Alert Bar

alert-bar-close-message = Zavrieť správu

## User's avatar

avatar-your-avatar =
    .alt = Váš avatar
avatar-default-avatar =
    .alt = Predvolený avatar

##

bento-menu-title-3 = Produkty { -brand-mozilla }
bento-menu-tagline = Ďalšie produkty od { -brand-mozilla(case: "gen") }, ktoré chránia vaše súkromie
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Prehliadač { -brand-firefox } pre počítač
bento-menu-firefox-mobile = Prehliadač { -brand-firefox } pre mobilné zariadenia
bento-menu-made-by-mozilla = Od spoločnosti { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Získajte { -brand-firefox } pre mobilné zariadenia
connect-another-find-fx-mobile-2 = Nájdite { -brand-firefox } v { -google-play } a { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Stiahnite si { -brand-firefox } na { -google-play }
connect-another-app-store-image-3 =
    .alt = Stiahnite si { -brand-firefox } z { -app-store }

## Connected services section

cs-heading = Pripojené služby
cs-description = Všetko, čo používate a k čomu ste sa prihlásili.
cs-cannot-refresh =
    Ľutujeme, pri obnovení zoznamu pripojených služieb sa vyskytol
    problém.
cs-cannot-disconnect = Klient sa nenašiel, nedá sa odpojiť
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Odhlásené zo služby { $service }
cs-refresh-button =
    .title = Obnoviť pripojené služby
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Pripojiť zariadenie
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Chýbajúce alebo duplicitné položky?
cs-disconnect-sync-heading = Odpojiť zo služby Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = Údaje vášho prehliadania zostanú aj naďalej na zariadení <span>{ $device }</span>, ale nebudú sa synchronizovať s vaším účtom.
cs-disconnect-sync-reason-3 = Aký je hlavný dôvod odpojenia zariadenia <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Zariadenie je:
cs-disconnect-sync-opt-suspicious = podozrivé
cs-disconnect-sync-opt-lost = stratené alebo ukradnuté
cs-disconnect-sync-opt-old = staré alebo nahradené
cs-disconnect-sync-opt-duplicate = duplicitné
cs-disconnect-sync-opt-not-say = neželám si odpovedať

##

cs-disconnect-advice-confirm = Ok, rozumiem
cs-disconnect-lost-advice-heading = Stratené alebo odcudzené zariadenie bolo odpojené
cs-disconnect-lost-advice-content-3 = Keďže vaše zariadenie bolo stratené alebo odcudzené, mali by ste si v nastaveniach účtu zmeniť heslo pre { -product-mozilla-account(capitalization: "lower", case: "acc") }, aby ste udržali svoje informácie v bezpečí. Mali by ste tiež vyhľadať informácie od výrobcu zariadenia o vzdialenom vymazaní údajov.
cs-disconnect-suspicious-advice-heading = Podozrivé zariadenie je odpojené
cs-disconnect-suspicious-advice-content-2 = Ak je odpojené zariadenie skutočne podozrivé, mali by ste si v nastaveniach účtu zmeniť heslo pre { -product-mozilla-account(capitalization: "lower", case: "acc") }, aby boli vaše informácie v bezpečí. Mali by ste tiež zmeniť všetky ostatné heslá, ktoré ste uložili v prehliadači { -brand-firefox }, zadaním about:logins do panela s adresou.
cs-sign-out-button = Odhlásiť sa

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Vstavaná VPN prehliadača { -brand-firefox }

## Data collection section

dc-heading = Zhromažďovanie a používanie údajov
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Prehliadač { -brand-firefox }
dc-subheader-content-2 = Povoliť { -product-mozilla-accounts(capitalization: "lower", case: "dat") } odosielať technické údaje a údaje o používaní spoločnosti { -brand-mozilla }.
dc-subheader-ff-content = Ak chcete skontrolovať alebo aktualizovať nastavenia prehliadača { -brand-firefox } týkajúce sa údajov, otvorte nastavenia prehliadača { -brand-firefox } a prejdite na Súkromie a bezpečnosť.
dc-opt-out-success-2 = Odhlásenie bolo úspešné. { -product-mozilla-accounts } nebudú posielať technické údaje ani údaje o používaní spoločnosti { -brand-mozilla }.
dc-opt-in-success-2 = Vďaka! Zdieľanie týchto údajov nám pomáha zlepšovať { -product-mozilla-accounts(capitalization: "lower", case: "acc") }.
dc-opt-in-out-error-2 = Ľutujeme, pri zmene predvoľby zhromažďovania údajov sa vyskytol problém
dc-learn-more = Ďalšie informácie

## Synced data row

dc-subheader-synced-data = Synchronizované údaje
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Odstráňte synchronizované údaje uložené na serveroch { -brand-mozilla(case: "gen") }. Údaje vo vašich zariadeniach sa tým automaticky neodstránia ani sa nevypne synchronizácia. Ak chcete nastaviť, čo sa má synchronizovať v tomto zariadení, v nastaveniach prehliadača { -brand-firefox } <accountSettingsLink>prejdite do časti Účet a synchronizácia</accountSettingsLink>.
dc-synced-data-delete-button = Odstrániť synchronizované údaje
drop-down-menu-title-2 = Ponuka { -product-mozilla-account(capitalization: "lower", case: "gen") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Prihlásený ako
drop-down-menu-sign-out = Odhlásiť sa
drop-down-menu-sign-out-error-2 = Ľutujeme, vyskytol sa problém s odhlásením

## Flow Container

flow-container-back = Naspäť

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Krok 1 z 2
delete-sync-data-confirm-pwd-heading = Z bezpečnostných dôvodov znova zadajte svoje heslo
delete-sync-data-confirm-pwd-input-label = Zadajte svoje heslo
delete-sync-data-confirm-pwd-submit-button = Pokračovať

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Krok 2 z 2
delete-sync-data-heading = Odstrániť synchronizované údaje?
delete-sync-data-content = Týmto odstránite synchronizované údaje zo serverov { -brand-mozilla(case: "gen") }, nie zo svojich zariadení. Ak máte synchronizáciu zapnutú, údaje sa znova nahrajú na servery { -brand-mozilla(case: "gen") }. Synchronizácia bude pokračovať na všetkých zariadeniach, na ktorých ste prihlásení.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (toto zariadenie)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Neznáme zariadenie
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Odhlásením zastavíte synchronizáciu údajov
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Odhlásiť sa
delete-sync-data-cancel = Zrušiť
delete-sync-data-delete = Odstrániť
delete-sync-data-delete-and-sign-out = Odstrániť a odhlásiť sa

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Kvôli bezpečnosti znova zadajte svoje heslo
flow-recovery-key-confirm-pwd-input-label = Zadajte svoje heslo
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Vytvoriť kľúč na obnovenie účtu
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Vytvoriť nový kľúč na obnovenie účtu

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kľúč na obnovenie účtu bol vytvorený – stiahnite si ho a uložte
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Tento kľúč vám umožňuje obnoviť údaje, ak zabudnete heslo. Stiahnite si ho a uložte na miesto, ktoré si zapamätáte – neskôr sa na túto stránku už nebudete môcť vrátiť.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Pokračovať bez stiahnutia

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kľúč na obnovenie účtu bol vytvorený

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Vytvorte si kľúč na obnovenie účtu pre prípad, že zabudnete heslo
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Zmeňte si kľúč na obnovenie účtu
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Šifrujeme údaje prehliadania – heslá, záložky a ďalšie. Je to skvelé pre súkromie, ale ak zabudnete heslo, môžete prísť o svoje údaje.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Preto je vytvorenie kľúča na obnovenie účtu také dôležité – môžete ho použiť na obnovenie údajov.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Poďme na to
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Zrušiť

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Pripojte sa k svojej overovacej aplikácii
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocou ľubovoľnej overovacej aplikácie, ako je Duo alebo Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR kód na nastavenie dvojstupňového overenia. Naskenujte ho alebo vyberte možnosť „Nedá sa naskenovať QR kód?“ a namiesto toho získajte tajný kľúč nastavenia.
flow-setup-2fa-cant-scan-qr-button = Nedá sa naskenovať QR kód?
flow-setup-2fa-manual-key-heading = Zadajte kód ručne
flow-setup-2fa-manual-key-instruction = <strong>Krok 1:</strong> Zadajte tento kód do svojej preferovanej overovacej aplikácie.
flow-setup-2fa-scan-qr-instead-button = Chcete radšej naskenovať QR kód?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Ďalšie informácie o overovacích aplikáciách
flow-setup-2fa-button = Pokračovať
flow-setup-2fa-step-2-instruction = <strong>Krok 2:</strong> Zadajte kód z overovacej aplikácie.
flow-setup-2fa-input-label = Zadajte šesťmiestny kód
flow-setup-2fa-code-error = Neplatný alebo vypršaný kód. Skontrolujte overovaciu aplikáciu a skúste to znova.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Vyberte spôsob obnovenia prístupu
flow-setup-2fa-backup-choice-description = To vám umožní prihlásiť sa, ak nemáte prístup k mobilnému zariadeniu alebo overovacej aplikácii.
flow-setup-2fa-backup-choice-phone-title = Telefón na obnovenie prístupu
flow-setup-2fa-backup-choice-phone-badge = Najjednoduchšie
flow-setup-2fa-backup-choice-phone-info = Získajte kód na obnovenie prostredníctvom textovej správy. Momentálne k dispozícii v USA a Kanade.
flow-setup-2fa-backup-choice-code-title = Záložné overovacie kódy
flow-setup-2fa-backup-choice-code-badge = Najbezpečnejšie
flow-setup-2fa-backup-choice-code-info = Vytvorte a uložte si jednorazové overovacie kódy.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Informácie o obnovení a rizikách pri výmene SIM karty

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Zadajte záložný overovací kód
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Zadaním kódu potvrďte, že ste kódy uložili. Bez týchto kódov sa možno nebudete môcť prihlásiť, ak nemáte overovaciu aplikáciu.
flow-setup-2fa-backup-code-confirm-code-input = Zadajte 10‑miestny kód
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Dokončiť

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Uložte si záložné overovacie kódy
flow-setup-2fa-backup-code-dl-save-these-codes = Uschovajte si ich na mieste, na ktoré si nezabudnete. Ak nemáte prístup k overovacej aplikácii, budete jeden z nich musieť zadať pri prihlásení.
flow-setup-2fa-backup-code-dl-button-continue = Pokračovať

##

flow-setup-2fa-inline-complete-success-banner = Dvojstupňové overenie bolo povolené
flow-setup-2fa-inline-complete-success-banner-description = Ak chcete chrániť všetky pripojené zariadenia, mali by ste sa odhlásiť všade, kde používate tento účet, a potom sa znova prihlásiť pomocou nového dvojstupňového overenia.
flow-setup-2fa-inline-complete-backup-code = Záložné overovacie kódy
flow-setup-2fa-inline-complete-backup-phone = Telefón na obnovenie prístupu
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } zostávajúci kód
        [few] { $count } zostávajúce kódy
        [many] { $count } zostávajúcich kódov
       *[other] { $count } zostávajúcich kódov
    }
flow-setup-2fa-inline-complete-backup-code-description = Toto je najbezpečnejší spôsob obnovenia prístupu, ak sa nemôžete prihlásiť pomocou mobilného zariadenia alebo overovacej aplikácie.
flow-setup-2fa-inline-complete-backup-phone-description = Toto je najjednoduchší spôsob obnovenia prístupu, ak sa nemôžete prihlásiť pomocou overovacej aplikácie.
flow-setup-2fa-inline-complete-learn-more-link = Ako to chráni váš účet
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = A pokračovať do služby { $serviceName }
flow-setup-2fa-prompt-heading = Nastavenie dvojstupňového overenia
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } vyžaduje nastavenie dvojstupňového overenia, aby bol váš účet v bezpečí.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Úspešné prihlásenie pomocou prístupového kľúča
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } tiež vyžaduje dvojstupňové overenie pre váš { -product-mozilla-account(capitalization: "lower", case: "acc") }. Po nastavení ho už nebudete potrebovať pri prihlasovaní pomocou prístupového kľúča.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Na pokračovanie môžete použiť ktorúkoľvek z <authenticationAppsLink>týchto overovacích aplikácií</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Pokračovať

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Zadajte overovací kód
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Na číslo <span>{ $phoneNumber }</span> bol prostredníctvom textovej správy odoslaný šesťmiestny kód. Platnosť tohto kódu vyprší po 5 minútach.
flow-setup-phone-confirm-code-input-label = Zadajte šesťmiestny kód
flow-setup-phone-confirm-code-button = Potvrdiť
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Platnosť kódu vypršala?
flow-setup-phone-confirm-code-resend-code-button = Znova odoslať kód
flow-setup-phone-confirm-code-resend-code-success = Kód bol odoslaný
flow-setup-phone-confirm-code-success-message-v2 = Telefónne číslo na obnovenie prístupu bolo pridané
flow-change-phone-confirm-code-success-message = Telefónne číslo na obnovenie prístupu bolo zmenené
flow-setup-phone-submit-number-heading = Overte svoje telefónne číslo
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Dostanete textovú správy od { -brand-mozilla(case: "gen") } s kódom na overenie vášho čísla. S nikým tento kód nezdieľajte.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Telefón na obnovenie prístupu je k dispozícii iba v Spojených štátoch a Kanade. Čísla VoIP a masky telefónov sa neodporúčajú.
flow-setup-phone-submit-number-legal = Poskytnutím svojho čísla súhlasíte s jeho uložením, aby sme vám mohli posielať textové správy na overenie účtu. Môžu sa účtovať poplatky za správy a dáta.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Odoslať kód

## HeaderLockup component, the header in account settings

header-menu-open = Zavrieť ponuku
header-menu-closed = Navigačná ponuka stránok
header-back-to-top-link =
    .title = Návrat hore
header-back-to-settings-link =
    .title = Späť na nastavenia { -product-mozilla-account(capitalization: "lower", case: "gen") }
header-title-2 = { -product-mozilla-account }
header-help = Pomocník

## Linked Accounts section

la-heading = Prepojené účty
la-description = Máte autorizovaný prístup k nasledujúcim účtom.
la-unlink-button = Zrušiť prepojenie
la-unlink-account-button = Zrušiť prepojenie
la-set-password-button = Nastaviť heslo
la-unlink-heading = Zrušenie prepojenia s účtom tretej strany
la-unlink-content-3 = Naozaj chcete odpojiť svoj účet? Odpojením vášho účtu sa automaticky neodhlásite z pripojených služieb. Ak to chcete urobiť, budete sa musieť manuálne odhlásiť v sekcii Pripojené služby.
la-unlink-content-4 = Pred odpojením účtu musíte nastaviť heslo. Bez hesla sa po odpojení účtu nemôžete prihlásiť.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Zavrieť
modal-cancel-button = Zrušiť
modal-default-confirm-button = Potvrdiť

## ModalMfaProtected

modal-mfa-protected-title = Zadajte potvrdzovací kód
modal-mfa-protected-subtitle = Pomôžte nám uistiť sa, že ste to vy, kto mení informácie o vašom účte
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] V priebehu { $expirationTime } minúty zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
        [few] V priebehu { $expirationTime } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
        [many] V priebehu { $expirationTime } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
       *[other] V priebehu { $expirationTime } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
    }
modal-mfa-protected-input-label = Zadajte šesťmiestny kód
modal-mfa-protected-cancel-button = Zrušiť
modal-mfa-protected-confirm-button = Potvrdiť
modal-mfa-protected-code-expired = Platnosť kódu vypršala?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Odoslať e‑mailom nový kód.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Hodiny vo vašom zariadení nie sú nastavené správne. Upravte dátum a čas zariadenia a skúste to znova.

## Modal Verify Session

mvs-verify-your-email-2 = Potvrďte vašu e‑mailovú adresu
mvs-enter-verification-code-2 = Zadajte svoj potvrdzovací kód
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = V priebehu 5 minút zadajte potvrdzovací kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
msv-cancel-button = Zrušiť
msv-submit-button-2 = Potvrdiť

## Settings Nav

nav-settings = Nastavenia
nav-profile = Profil
nav-security = Zabezpečenie
nav-connected-services = Pripojené služby
nav-data-collection = Zhromažďovanie a používanie údajov
nav-paid-subs = Predplatné
nav-email-prefs = Nastavenia e‑mailov

## Page2faChange

page-2fa-change-title = Zmena dvojstupňového overenia
page-2fa-change-success = Dvojstupňové overenie bolo aktualizované
page-2fa-change-success-additional-message = Ak chcete chrániť všetky pripojené zariadenia, mali by ste sa odhlásiť všade, kde používate tento účet, a potom sa znova prihlásiť pomocou nového dvojstupňového overenia.
page-2fa-change-totpinfo-error = Pri zmene overovacej aplikácie pre dvojstupňové overenie sa vyskytla chyba. Skúste to znova neskôr.
page-2fa-change-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocou ľubovoľnej overovacej aplikácie, ako je Duo alebo Google Authenticator. Týmto sa vytvorí nové pripojenie, všetky staré pripojenia už nebudú fungovať.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Záložné overovacie kódy
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Pri výmene záložných overovacích kódov sa vyskytol problém
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Pri vytváraní záložných overovacích kódov sa vyskytol problém
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Záložné overovacie kódy boli aktualizované
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Záložné overovacie kódy boli vytvorené
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Uschovajte si ich na mieste, ktoré si zapamätáte. Vaše staré kódy budú nahradené po dokončení ďalšieho kroku.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Potvrďte uloženie kódov zadaním jedného z nich. Vaše staré záložné overovacie kódy budú po dokončení tohto kroku deaktivované.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Nesprávny záložný overovací kód

## Page2faSetup

page-2fa-setup-title = Dvojstupňové overenie
page-2fa-setup-totpinfo-error = Pri nastavovaní dvojstupňového overenia sa vyskytla chyba. Skúste to znova neskôr.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Tento kód nie je správny. Skúste to znova.
page-2fa-setup-success = Dvojstupňové overenie bolo povolené
page-2fa-setup-success-additional-message = Ak chcete chrániť všetky pripojené zariadenia, mali by ste sa odhlásiť všade, kde používate tento účet, a potom sa znova prihlásiť pomocou dvojstupňového overenia.

## Avatar change page

avatar-page-title =
    .title = Profilová fotografia
avatar-page-add-photo = Nahrať fotografiu
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Urobiť fotografiu
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Odstrániť fotografiu
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Znovu urobiť fotografiu
avatar-page-cancel-button = Zrušiť
avatar-page-save-button = Uložiť
avatar-page-saving-button = Ukladá sa…
avatar-page-zoom-out-button =
    .title = Oddialiť
avatar-page-zoom-in-button =
    .title = Priblížiť
avatar-page-rotate-button =
    .title = Otočiť
avatar-page-camera-error = Nepodarilo sa aktivovať fotoaparát
avatar-page-new-avatar =
    .alt = nová profilová fotografia
avatar-page-file-upload-error-3 = Pri nahrávaní profilovej fotografie sa vyskytol problém
avatar-page-delete-error-3 = Pri odstraňovaní vašej profilovej fotky sa vyskytol problém
avatar-page-image-too-large-error-2 = Nie je možné nahrať obrázok, pretože je príliš veľký

## Password change page

pw-change-header =
    .title = Zmena hesla
pw-8-chars = Minimálne 8 znakov
pw-not-email = Nepoužívajte vašu e‑mailovú adresu
pw-change-must-match = nové heslo sa musí zhodovať s potvrdzujúcim
pw-commonly-used = Nezadávajte bežne používané heslo
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Zostaňte v bezpečí – nepoužívajte heslá znova. Pozrite si ďalšie tipy na <linkExternal>vytvorenie silných hesiel</linkExternal>.
pw-change-cancel-button = Zrušiť
pw-change-save-button = Uložiť
pw-change-forgot-password-link = Zabudli ste heslo?
pw-change-current-password =
    .label = Zadajte súčasné heslo
pw-change-new-password =
    .label = Zadajte nové heslo
pw-change-confirm-password =
    .label = Potvrďte nové heslo
pw-change-success-alert-2 = Heslo bolo aktualizované

## Password create page

pw-create-header =
    .title = Vytvorenie hesla
pw-create-success-alert-2 = Heslo bolo nastavené
pw-create-error-2 = Ľutujeme, pri nastavovaní hesla sa vyskytol problém

## Delete account page

delete-account-header =
    .title = Odstrániť účet
delete-account-step-1-2 = Krok 1 z 2
delete-account-step-2-2 = Krok 2 z 2
delete-account-confirm-title-4 = Možno ste svoj { -product-mozilla-account(capitalization: "lower", case: "acc") } pripojili k jednému alebo viacerým z nasledujúcich produktov alebo služieb od { -brand-mozilla(case: "gen") }, ktoré vám zabezpečujú bezpečnosť a produktivitu na webe:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synchronizujú sa údaje { -brand-firefox(case: "gen") }
delete-account-product-firefox-addons = Doplnky pre { -brand-firefox }
delete-account-acknowledge = Potvrďte, že odstránením svojho účtu:
delete-account-chk-box-1-v4 =
    .label = Všetky platené predplatné, ktoré máte, budú zrušené
delete-account-chk-box-2 =
    .label = môžete prísť o uložené informácie a niektoré funkcie produktov { -brand-mozilla(case: "gen") }
delete-account-chk-box-3 =
    .label = opätovná aktivácia pomocou tejto e‑mailovej adresy nemusí obnoviť vaše uložené informácie
delete-account-chk-box-4 =
    .label = všetky rozšírenia a témy vzhľadu, ktoré ste zverejnili na addons.mozilla.org, budú odstránené
delete-account-continue-button = Pokračovať
delete-account-delete-button-passwordless = Odstrániť účet
delete-account-password-input =
    .label = Zadajte heslo
delete-account-cancel-button = Zrušiť
delete-account-delete-button-2 = Odstrániť

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Odstrániť synchronizované údaje
delete-sync-data-back-button-title = Späť na nastavenia
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Vaše synchronizované údaje boli vymazané zo serverov { -brand-mozilla(case: "gen") }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Vaše synchronizované údaje boli odstránené zo serverov { -brand-mozilla(case: "gen") }. Na zariadeniach, na ktorých ste stále prihlásení, sa údaje znova synchronizujú.
delete-sync-data-error = Vaše synchronizované údaje sa nepodarilo odstrániť zo serverov { -brand-mozilla(case: "gen") }. Skúste to znova neskôr.
delete-sync-data-sign-out-error = Vaše synchronizované údaje boli odstránené zo serverov { -brand-mozilla(case: "gen") }. Niektoré zariadenia sa nepodarilo odhlásiť. Skúste to znova neskôr.

## Display name page

display-name-page-title =
    .title = Zobrazované meno
display-name-input =
    .label = Zadajte zobrazované meno
submit-display-name = Uložiť
cancel-display-name = Zrušiť
display-name-update-error-2 = Pri aktualizácii vášho zobrazovaného mena sa vyskytol problém
display-name-success-alert-2 = Zobrazované meno aktualizované

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Vytvára sa prístupový kľúč…
page-passkey-add-follow-prompts = Postupujte podľa pokynov na vašom zariadení.
page-passkey-add-cancel = Zrušiť

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Prístupový kľúč bol vytvorený
page-passkey-add-error-system-v2 = Pri vytváraní vášho prístupového kľúča sa vyskytol problém. Skúste to znova neskôr.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Nedávna aktivita účtu
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Zobraziť viac
recent-activity-account-create-v2 = Účet bol vytvorený
recent-activity-account-disable-v2 = Účet bol deaktivovaný
recent-activity-account-enable-v2 = Účet bol povolený
recent-activity-account-login-v2 = Prihlásenie do účtu bolo spustené
recent-activity-account-reset-v2 = Proces zmeny hesla bol spustený
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E‑maily o nedoručení boli vymazané
recent-activity-account-login-failure = Pokus o prihlásenie do účtu zlyhal
recent-activity-account-two-factor-added = Dvojstupňové overenie bolo povolené
recent-activity-account-two-factor-requested = Dvojstupňové overenie bolo vyžiadané
recent-activity-account-two-factor-failure = Dvojstupňové overenie zlyhalo
recent-activity-account-two-factor-success = Dvojstupňové overenie bolo úspešné
recent-activity-account-two-factor-removed = Dvojstupňové overenie bolo odstránené
recent-activity-account-password-reset-requested = Účet si vyžiadal zmenu hesla
recent-activity-account-password-reset-success = Zmena hesla účtu bola úspešná
recent-activity-account-recovery-key-added = Kľúč na obnovenie účtu bol povolený
recent-activity-account-recovery-key-verification-failure = Overenie kľúča na obnovenie účtu zlyhalo
recent-activity-account-recovery-key-verification-success = Overenie kľúča na obnovenie účtu bolo úspešné
recent-activity-account-recovery-key-removed = Kľúč na obnovenie účtu bol odstránený
recent-activity-account-password-added = Nové heslo bolo pridané
recent-activity-account-password-changed = Heslo bolo zmenené
recent-activity-account-secondary-email-added = Alternatívna e‑mailová adresa bola pridaná
recent-activity-account-secondary-email-removed = Alternatívna e‑mailová adresa bola odstránená
recent-activity-account-emails-swapped = Hlavná a alternatívna e‑mailová adresa boli vzájomne vymenené
recent-activity-session-destroy = Odhlásený z relácie
recent-activity-account-recovery-phone-send-code = Kód bol odoslaný na telefónne číslo na obnovenie prístupu
recent-activity-account-recovery-phone-setup-complete = Nastavenie telefónu na obnovenie prístupu bolo dokončené
recent-activity-account-recovery-phone-signin-complete = Prihlásenie pomocou telefónu na obnovenie prístupu bolo dokončené
recent-activity-account-recovery-phone-signin-failed = Prihlásenie pomocou telefónu na obnovenie prístupu zlyhalo
recent-activity-account-recovery-phone-removed = Telefónne číslo na obnovenie prístupu bolo odstránené
recent-activity-account-recovery-codes-replaced = Kódy na obnovenie boli vymenené
recent-activity-account-recovery-codes-created = Kódy na obnovenie boli vytvorené
recent-activity-account-recovery-codes-signin-complete = Prihlásenie pomocou kódov na obnovenie bolo dokončené
recent-activity-password-reset-otp-sent = Potvrdzovací kód pre zmenu hesla bol odoslaný
recent-activity-password-reset-otp-verified = Potvrdzovací kód pre zmenu hesla bol overený
recent-activity-must-reset-password = Zmena hesla bola vyžiadaná
recent-activity-account-recovery-phone-replace-complete = Telefónne číslo na obnovenie prístupu bolo vymenené
recent-activity-account-recovery-phone-replace-failure = Výmena telefónu na obnovenie prístupu zlyhala
recent-activity-account-two-factor-replace-success = Dvojstupňové overenie bolo vymenené
recent-activity-account-two-factor-replace-failure = Vymenenie dvojstupňového overenia zlyhalo
recent-activity-account-recovery-phone-setup-failed = Nastavenie telefónu na obnovenie prístupu zlyhalo
recent-activity-account-recovery-phone-reset-password-complete = Obnovenie hesla pomocou telefónu na obnovenie prístupu bolo dokončené
recent-activity-account-recovery-phone-reset-password-failed = Obnovenie hesla pomocou telefónu na obnovenie prístupu zlyhalo
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Autorizácia zmeny účtu bola vyžiadaná
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Zmena účtu bola autorizovaná
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorizácia zmeny účtu zlyhala
recent-activity-account-passkey-registration-success = Prístupový kľúč bol pridaný
recent-activity-account-passkey-registration-failure = Registrácia prístupového kľúča zlyhala
recent-activity-account-passkey-removed = Prístupový kľúč bol odstránený
recent-activity-account-passkey-authentication-success = Prihlásenie pomocou prístupového kľúča bolo dokončené
recent-activity-account-passkey-authentication-failure = Prihlásenie pomocou prístupového kľúča zlyhalo
recent-activity-account-passwordless-login-otp-sent = Kód na prihlásenie bez hesla bol odoslaný
recent-activity-account-passwordless-login-otp-failed = Kód na prihlásenie bez hesla zlyhal
recent-activity-account-passwordless-login-otp-verified = Kód na prihlásenie bez hesla bol overený
recent-activity-account-passwordless-registration-complete = Registrácia účtu bez hesla bola dokončená
recent-activity-account-recovery-codes-set = Kódy na obnovenie boli vytvorené
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Prístupový kľúč bol povolený na synchronizáciu
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Nastavenie synchronizácie s prístupovým kľúčom zlyhalo
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Prístupovému kľúču bol odobratý prístup k synchronizovaným údajom
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Prístup prístupového kľúča k synchronizovaným údajom sa nepodarilo zrušiť
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Prístup k synchronizácii s prístupovým kľúčom bol odstránený po obnovení hesla
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Iná aktivita účtu

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kľúč na obnovenie účtu
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Späť na nastavenia

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Odstránenie telefónneho čísla na obnovenie prístupu
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Týmto odstránite číslo <strong>{ $formattedFullPhoneNumber }</strong> ako telefónne číslo na obnovenie prístupu k účtu.
settings-recovery-phone-remove-recommend = Odporúčame vám ponechať si túto metódu, pretože je jednoduchšia ako ukladanie záložných overovacích kódov.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Ak ho vymažete, uistite sa, že máte stále uložené záložné overovacie kódy. <linkExternal>Porovnať spôsoby obnovenia prístupu</linkExternal>
settings-recovery-phone-remove-button = Odstrániť telefónne číslo
settings-recovery-phone-remove-cancel = Zrušiť
settings-recovery-phone-remove-success = Telefónne číslo na obnovenie prístupu bolo odstránené

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Pridať telefón na obnovenie prístupu
page-change-recovery-phone = Zmeniť telefón na obnovenie prístupu
page-setup-recovery-phone-back-button-title = Späť na nastavenia
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Zmeniť telefónne číslo

## Add secondary email page

add-secondary-email-step-1 = Krok 1 z 2
add-secondary-email-error-2 = Pri vytváraní tohto e‑mailu sa vyskytol problém
add-secondary-email-page-title =
    .title = Alternatívna e‑mailová adresa
add-secondary-email-enter-address =
    .label = Zadajte e‑mailovú adresu
add-secondary-email-cancel-button = Zrušiť
add-secondary-email-save-button = Uložiť
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E‑mailové masky nie je možné použiť ako alternatívny e‑mail.

## Verify secondary email page

add-secondary-email-step-2 = Krok 2 z 2
verify-secondary-email-page-title =
    .title = Alternatívna e‑mailová adresa
verify-secondary-email-verification-code-2 =
    .label = Zadajte svoj potvrdzovací kód
verify-secondary-email-cancel-button = Zrušiť
verify-secondary-email-verify-button-2 = Potvrdiť
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Do 5 minút zadajte potvrdzovací kód, ktorý bol odoslaný na e‑mailovú adresu <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = Adresa { $email } bola úspešne pridaná
verify-secondary-email-resend-code-button = Znovu odoslať potvrdzovací kód

##

# Link to delete account on main Settings page
delete-account-link = Odstrániť účet
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Úspešne ste sa prihlásili. Váš { -product-mozilla-account(capitalization: "lower") } a údaje zostanú aktívne.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Zistite, kde sú vaše súkromné informácie zverejnené, a prevezmite nad nimi kontrolu
# Links out to the Monitor site
product-promo-monitor-cta = Skontrolovať
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Objavte ďalšiu vrstvu anonymného prehliadania a ochrany.
# Links out to the VPN site
product-promo-vpn-cta = Získajte { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Obrázok
profile-display-name =
    .header = Zobrazované meno
profile-primary-email =
    .header = Hlavná e‑mailová adresa

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Krok { $currentStep } z { $numberOfSteps }.

## Security section of Setting

security-heading = Zabezpečenie
security-password =
    .header = Heslo
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Vytvorené { $date }
security-not-set = Nie je nastavené
security-action-create = Vytvoriť
security-set-password = Nastavte si heslo na synchronizáciu a používanie určitých funkcií zabezpečenia účtu.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Zobraziť nedávnu aktivitu účtu
signout-sync-header = Relácia vypršala
signout-sync-session-expired = Prepáčte, niečo sa pokazilo. Odhláste sa v ponuke prehliadača a skúste to znova.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Platnosť relácie uplynula

## SubRow component

tfa-row-backup-codes-title = Záložné overovacie kódy
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Nie sú k dispozícii žiadne kódy
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Zostáva { $numCodesAvailable } kód
        [few] Zostávajú { $numCodesAvailable } kódy
        [many] Zostáva { $numCodesAvailable } kódov
       *[other] Zostáva { $numCodesAvailable } kódov
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Vytvoriť nové kódy
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Pridať
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Toto je najbezpečnejší spôsob obnovenia prístupu, ak nemôžete použiť svoje mobilné zariadenie alebo overovaciu aplikáciu.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefón na obnovenie prístupu k účtu
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nebolo pridané žiadne telefónne číslo
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Zmeniť
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Pridať
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Odstrániť
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Odstrániť telefónne číslo na obnovenie prístupu
tfa-row-backup-phone-delete-restriction-v2 = Ak chcete odstrániť telefónne číslo na obnovenie prístupu, pridajte záložné overovacie kódy alebo najprv vypnite dvojstupňové overenie, aby ste sa vyhli zablokovaniu prístupu k svojmu účtu.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Toto je najjednoduchší spôsob obnovenia prístupu, ak nemôžete použiť overovaciu aplikáciu.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Prečítajte si o riziku pri výmene SIM karty
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Vytvorený: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Naposledy použitý: { $lastUsedDate }
passkey-sub-row-delete-title = Odstrániť prístupový kľúč
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Odstrániť { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Odstrániť
passkey-delete-modal-heading = Odstrániť prístupový kľúč?
passkey-delete-modal-content-v3 = Tento prístupový kľúč sa odstráni z vášho účtu. Na prihlásenie budete musieť použiť heslo, iný prístupový kľúč alebo prepojený účet.
passkey-delete-modal-cancel-button = Zrušiť
passkey-delete-modal-confirm-button = Odstrániť prístupový kľúč
passkey-delete-success = Prístupový kľúč bol odstránený
passkey-delete-error = Pri odstraňovaní vášho prístupového kľúča sa vyskytol problém. Skúste to znova o niekoľko minút.
passkey-sub-row-rename-title = Premenovať prístupový kľúč
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Premenovať { $nickname }
passkey-rename-modal-heading = Premenovať prístupový kľúč
passkey-rename-modal-description = Zadajte nový názov pre tento prístupový kľúč.
passkey-rename-input-label = Názov prístupového kľúča
passkey-rename-save-button = Uložiť
passkey-rename-cancel-button = Zrušiť
passkey-rename-error-empty = Zadajte názov pre tento prístupový kľúč
passkey-rename-error-too-long = Názov musí obsahovať menej ako 256 znakov.
passkey-rename-error-invalid = Povolené sú iba písmená, čísla, interpunkčné znamienka a symboly.
passkey-rename-error-duplicate = Prístupový kľúč s týmto názvom už existuje
passkey-rename-success = Prístupový kľúč premenovaný
passkey-rename-error = Pri premenovaní vášho prístupového kľúča sa vyskytol problém. Skúste to znova o niekoľko minút.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Vypnúť
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Zapnúť
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Odosiela sa…
switch-is-on = zapnuté
switch-is-off = vypnuté

## Sub-section row Defaults

row-defaults-action-add = Pridať
row-defaults-action-change = Zmeniť
row-defaults-action-disable = Vypnúť
row-defaults-status = Žiadne

## UnitRowPasskey

passkey-row-header = Prístupové kľúče
passkey-row-enabled = Povolený
passkey-row-not-set = Nie sú nastavené
passkey-row-action-create = Vytvoriť
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Vytvoriť prístupový kľúč
passkey-row-description = Zjednodušte si prihlasovanie a zabezpečte ho pomocou telefónu alebo iného podporovaného zariadenia na prístup do svojho účtu.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Ďalšie informácie
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Použili ste všetky prístupové kľúče ({ $count }). Ak chcete vytvoriť nový prístupový kľúč, odstráňte jeden.
        [few] Použili ste všetky prístupové kľúče ({ $count }). Ak chcete vytvoriť nový prístupový kľúč, odstráňte jeden.
        [many] Použili ste všetky prístupové kľúče ({ $count }). Ak chcete vytvoriť nový prístupový kľúč, odstráňte jeden.
       *[other] Použili ste všetky prístupové kľúče ({ $count }). Ak chcete vytvoriť nový prístupový kľúč, odstráňte jeden.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Dosiahli ste maximálny počet prístupových kľúčov.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kľúč na obnovenie účtu
rk-enabled = Povolený
rk-not-set = Nie je nastavený
rk-action-create = Vytvoriť
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Zmeniť
rk-action-remove = Odstrániť
rk-key-removed-2 = Obnovovací kľúč k účtu bol odstránený
rk-cannot-remove-key = Kľúč na obnovenie účtu nebolo možné odstrániť.
rk-refresh-key-1 = Obnoviť kľúč na obnovenie účtu
rk-content-explain = Získajte prístup k svojim údajom v prípade, že zabudnete heslo.
rk-cannot-verify-session-4 = Ľutujeme, pri potvrdení vašej relácie sa vyskytol problém
rk-remove-modal-heading-1 = Chcete odstrániť kľúč na obnovenie účtu?
rk-remove-modal-content-1 =
    V prípade, že si zmeníte heslo, nebudete už môcť
    použiť kľúč na obnovenie účtu na prístup k vašim údajom.
    Túto akciu nie je možné vrátiť späť.
rk-remove-error-2 = Kľúč na obnovenie účtu nebolo možné odstrániť
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Odstrániť kľúč na obnovenie účtu

## Secondary email sub-section on main Settings page

se-heading = Alternatívna e‑mailová adresa
    .header = Alternatívna e‑mailová adresa
se-cannot-refresh-email = Ľutujeme, ale pri obnovení tohto e‑mailu sa vyskytol problém.
se-cannot-resend-code-3 = Ľutujeme, pri opätovnom odosielaní potvrdzovacieho kódu sa vyskytol problém
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = Adresa { $email } je teraz vašou hlavnou e‑mailovou adresou
se-set-primary-error-2 = Ľutujeme, ale pri zmene vašej hlavnej e‑mailovej adresy sa vyskytol problém
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = Adresa { $email } bola úspešne odstránená
se-delete-email-error-2 = Ľutujeme, ale pri odstraňovaní tejto e‑mailovej adresy sa vyskytol problém
se-verify-session-3 = Ak chcete vykonať túto akciu, budete musieť potvrdiť svoju aktuálnu reláciu
se-verify-session-error-3 = Ľutujeme, pri potvrdení vašej relácie sa vyskytol problém
# Button to remove the secondary email
se-remove-email =
    .title = Odstrániť e‑mailovú adresu
# Button to refresh secondary email status
se-refresh-email =
    .title = Obnoviť e‑mailovú adresu
se-unverified-2 = nepotvrdený
se-resend-code-2 =
    Vyžaduje sa potvrdenie. <button>Opäť si pošlite potvrdzovací kód</button>,
    ak sa tento nenachádza vo vašej doručenej pošte alebo priečinku so spamom.
# Button to make secondary email the primary
se-make-primary = Nastaviť ako hlavnú adresu
se-default-content = Získajte prístup k svojmu účtu, ak sa vám nepodarí prihlásiť pomocou svojej hlavnej e‑mailovej adresy.
se-content-note-1 = Poznámka: alternatívna e‑mailová adresa neumožní obnoviť vaše informácie – na to budete potrebovať <a>kľúč na obnovenie účtu</a>.
# Default value for the secondary email
se-secondary-email-none = žiadna

## Two Step Auth sub-section on Settings main page

tfa-row-header = Dvojstupňové overenie
tfa-row-enabled = Povolené
tfa-row-disabled-status = Zakázané
tfa-row-action-add = Pridať
tfa-row-action-disable = Zakázať
tfa-row-action-change = Zmeniť
tfa-row-button-refresh =
    .title = Obnoviť dvojstupňové overenie
tfa-row-cannot-refresh = Je nám ľúto, ale pri obnovovaní dvojstupňového overenia sa vyskytol problém.
tfa-row-enabled-description = Váš účet je chránený dvojstupňovým overením. Pri prihlasovaní do svojho { -product-mozilla-account(capitalization: "lower", case: "gen") } budete musieť zadať jednorazový prístupový kód z overovacej aplikácie.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Ako toto chráni váš účet
tfa-row-disabled-description-v2 = Pomôžte zabezpečiť svoj účet pomocou overovacej aplikácie tretej strany ako druhého kroku prihlásenia.
tfa-row-cannot-verify-session-4 = Ľutujeme, pri potvrdení vašej relácie sa vyskytol problém
tfa-row-disable-modal-heading = Zakázať dvojstupňové overenie?
tfa-row-disable-modal-confirm = Zakázať
tfa-row-disable-modal-explain-1 =
    Túto akciu nebudete môcť vrátiť späť. Máte tiež
    možnosť <linkExternal>nahradiť svoje záložné overovacie kódy</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Dvojstupňové overenie bolo zakázané
tfa-row-cannot-disable-2 = Dvojstupňové overenie sa nepodarilo zakázať
tfa-row-verify-session-info = Na nastavenie dvojstupňového overenia musíte potvrdiť svoju aktuálnu reláciu.

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Pokračovaním súhlasíte s nasledujúcim:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Podmienky používania služby</termsLink> a <privacyLink>Vyhlásenie o ochrane osobných údajov</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Podmienky používania služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Vyhlásenie o ochrane osobných údajov</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Pokračovaním vyjadrujete súhlas s <mozillaAccountsTos>Podmienkami používania služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Vyhlásením o ochrane osobných údajov</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = alebo
continue-with-google-button = Pokračovať pomocou { -brand-google }
continue-with-apple-button = Pokračovať pomocou { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Neznámy účet
auth-error-103 = Nesprávne heslo
auth-error-105-2 = Neplatný potvrdzovací kód
auth-error-110 = Neplatný token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Vykonali ste príliš veľa pokusov. Skúste to znova neskôr.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Vykonali ste príliš veľa pokusov. Skúste to znova { $retryAfter }.
auth-error-125 = Z bezpečnostných dôvodov bola požiadavka zablokovaná
auth-error-129-2 = Zadali ste neplatné telefónne číslo. Skontrolujte ho a skúste to znova.
auth-error-138-2 = Nepotvrdená relácia
auth-error-139 = Alternatívna e‑mailová adresa musí byť iná ako adresa účtu
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Tento e‑mail je rezervovaný pre iný účet. Skúste to znova neskôr alebo použite inú e‑mailovú adresu.
auth-error-155 = Token TOTP sa nenašiel
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Záložný overovací kód sa nenašiel
auth-error-159 = Neplatný kľúč na obnovenie účtu
auth-error-183-2 = Neplatný potvrdzovací kód alebo kód s vypršanou platnosťou
auth-error-202 = Funkcia nie je povolená
auth-error-203 = Systém nie je dostupný, skúste to znova neskôr.
auth-error-206 = Nie je možné vytvoriť heslo, heslo je už nastavené
auth-error-214 = Telefónne číslo na obnovenie prístupu už existuje
auth-error-215 = Telefónne číslo na obnovenie prístupu neexistuje
auth-error-216 = Bol dosiahnutý limit textových správ
auth-error-218 = Telefón na obnovenie prístupu sa nepodarilo odstrániť, chýbajú záložné overovacie kódy.
auth-error-219 = Toto telefónne číslo bolo zaregistrované s príliš veľkým počtom účtov. Skúste iné číslo.
auth-error-224 = Prístupový kľúč sa nenašiel
auth-error-225 = Prístupový kľúč je už zaregistrovaný
auth-error-226 = Dosiahnutý limit prístupových kľúčov
auth-error-227 = Overenie pomocou prístupového kľúča zlyhalo
auth-error-228 = Registrácia prístupového kľúča zlyhala
auth-error-233 = Ak chcete vytvoriť prístupový kľúč, nastavte si na zariadení alebo bezpečnostnom kľúči zámok obrazovky, PIN kód, odtlačok prsta alebo rozpoznávanie tváre. Potom to skúste znova.
auth-error-238 = Overenie pomocou prístupového kľúča sa nepodarilo
auth-error-239 = Je nám ľúto, váš účet sa nám nepodarilo odstrániť. Skúste to znova alebo kontaktujte podporu, ak problém pretrváva.
auth-error-240 = Tento účet je deaktivovaný
auth-error-999 = Neočakávaná chyba
auth-error-1001 = Pokus o prihlásenie bol zrušený
auth-error-1002 = Platnosť relácie vypršala. Ak chcete pokračovať, prihláste sa.
auth-error-1003 = Miestne úložisko alebo súbory cookie sú stále zakázané
auth-error-1008 = Staré a nové heslo sa musia líšiť
auth-error-1010 = Vyžaduje sa zadanie platného hesla
auth-error-1011 = Vyžaduje sa platná e‑mailová adresa
auth-error-1018 = Váš potvrdzujúci e‑mail sa práve vrátil. Nesprávne zadaný e‑mail?
auth-error-1020 = Nesprávne zadaný e‑mail? firefox.com nie je platná e‑mailová služba
auth-error-1031 = Ak sa chcete prihlásiť, musíte zadať svoj vek
auth-error-1032 = Ak sa chcete prihlásiť, musíte zadať platný vek
auth-error-1054 = Neplatný dvojstupňový overovací kód
auth-error-1056 = Neplatný záložný overovací kód
auth-error-1062 = Neplatné presmerovanie
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Nesprávne zadaný e‑mail? { $domain } nie je platná e‑mailová služba
auth-error-1066 = Na vytvorenie účtu nie je možné použiť e‑mailovú masku.
auth-error-1067 = Nesprávna e‑mailová adresa?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Číslo končiace na { $lastFourPhoneNumber }
oauth-error-1000 = Niečo sa pokazilo. Prosím, zatvorte túto kartu a skúste to znova.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Nastavenie prístupového kľúča zlyhalo alebo nie je k dispozícii. Skúste to znova alebo vyberte inú metódu.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Nastavenie prístupového kľúča nie je s týmto zariadením k dispozícii. Zariadenie už bolo zaregistrované alebo bol proces nastavenia zrušený.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Nastavenie prístupového kľúča bolo zrušené. Skúste to znova.
passkey-registration-canceled-v2 = Časový limit nastavenia prístupového kľúča uplynul alebo nastavenie bolo zrušené.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Ďalšie informácie
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Váš prehliadač alebo zariadenie nepodporuje prístupové kľúče.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Ďalšie informácie
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Nastavenie prístupového kľúča sa nepodarilo dokončiť. Skúste iný spôsob alebo zariadenie.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Ďalšie informácie
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Na tejto stránke nie je možné nastaviť prístupové kľúče. Použite zabezpečenú stránku a skúste to znova.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Tento prístupový kľúč je už zaregistrovaný. Použite ho na prihlásenie alebo pridajte iný prístupový kľúč.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nepodarilo sa nám získať prístup k overovaču. Skúste to znova alebo vyberte inú metódu.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Nastavenie prístupového kľúča nie je s týmto zariadením k dispozícii. Skúste iný spôsob alebo zariadenie.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Nastavenie prístupového kľúča zlyhalo. Skúste to znova alebo vyberte inú metódu.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Nepodarilo sa prihlásiť pomocou prístupového kľúča
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Skúste to znova alebo použite inú možnosť prihlásenia.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Ako používať prístupové kľúče
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Prihlásenie pomocou prístupového kľúča zlyhalo alebo nie je k dispozícii. Skúste to znova alebo vyberte inú metódu.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Nastavenie prístupového kľúča nie je s týmto zariadením k dispozícii. Skúste to znova alebo vyberte iný spôsob.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Časový limit žiadosti o prístupový kľúč vypršal. Skúste to znova.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Časový limit prihlásenia pomocou prístupového kľúča vypršal. Skúste to znova.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Váš prehliadač alebo zariadenie nepodporuje prístupové kľúče.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Na tejto stránke nie je možné použiť prístupové kľúče. Skontrolujte, či ste na správnej zabezpečenej stránke a skúste to znova.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Vyskytol sa problém s vaším prístupovým kľúčom. Skúste to znova alebo použite iný spôsob prihlásenia.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nepodarilo sa nám získať prístup k overovaču. Skúste to znova alebo použite iný spôsob prihlásenia.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Vyskytla sa chyba. Skúste to znova alebo vyberte iný spôsob prihlásenia.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Prístupový kľúč nebol rozpoznaný. Použite iný spôsob prihlásenia.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Ste prihlásený/-á do { -brand-firefox(case: "gen") }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E‑mail potvrdený
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Prihlásenie potvrdené
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Pre dokončenie nastavení sa prihláste do { -brand-firefox(case: "gen") }
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Prihlásiť sa
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Stále pridávate ďalšie zariadenia? Prihláste sa do { -brand-firefox(case: "gen") } na inom zariadení a dokončite nastavenie
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Prihláste sa do { -brand-firefox(case: "gen") } na inom zariadení a dokončite nastavenie
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Chcete získať svoje karty, záložky a heslá na inom zariadení?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Pripojiť ďalšie zariadenie
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Teraz nie
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Prihláste sa do { -brand-firefox(case: "gen") } pre Android a dokončite nastavenie
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Prihláste sa do { -brand-firefox(case: "gen") } pre iOS a dokončite nastavenie
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Pripojenie ďalšieho zariadenia

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Vyžaduje sa miestne úložisko a súbory cookie
cookies-disabled-enable-prompt-2 = Aby ste mohli používať váš { -product-mozilla-account(capitalization: "lower", case: "acc") }, povoľte prosím cookies a lokálne úložisko. Vďaka tomu si vás budeme môcť zapamätať medzi jednotlivými reláciami.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Skúsiť znova
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Ďalšie informácie
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookies a lokálne úložisko požadované

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Prihlásenie alebo vytvorenie účtu
index-header = Zadajte e‑mailovú adresu
index-sync-header = Pokračovať do vášho { -product-mozilla-account(capitalization: "lower", case: "gen") }
index-sync-subheader = Synchronizujte svoje heslá, karty a záložky všade, kde používate { -brand-firefox }.
index-relay-header = Vytvorenie e‑mailovej masky
index-relay-subheader = Zadajte e‑mailovú adresu, na ktorú chcete posielať e‑maily zo svojho maskovaného e‑mailu.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = A pokračovať do služby { $serviceName }
index-subheader-default = A pokračovať do nastavení účtu
index-cta = Zaregistrujte sa alebo sa prihláste
index-account-info = { -product-mozilla-account } tiež odomkne prístup k ďalším produktom chrániacim súkromie od { -brand-mozilla(case: "gen") }.
index-email-input =
    .label = Zadajte e‑mailovú adresu
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Účet bol úspešne odstránený
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Vaše synchronizované údaje boli vymazané zo serverov { -brand-mozilla(case: "gen") }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Vaše synchronizované údaje boli odstránené zo serverov { -brand-mozilla(case: "gen") }. Na zariadeniach, na ktorých ste stále prihlásení, sa údaje znova synchronizujú.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Váš potvrdzujúci e‑mail sa práve vrátil. Nesprávne zadaný e‑mail?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Nabudúce sa prihlásiť bez hesla?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Prihlásenie bolo úspešné a synchronizácia je zapnutá
inline-passwordless-sync-setup-heading = Nabudúce sa prihlásiť bez hesla?
inline-passwordless-sync-setup-description = S týmto prístupovým kľúčom sa prihlásite rýchlejšie.
inline-passwordless-sync-setup-enable-button = Povoliť prístupový kľúč
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Aktivuje sa…
inline-passwordless-sync-setup-not-now-button = Teraz nie
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Tento prístupový kľúč umožňuje prihlásenie so synchronizáciou
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Prístupový kľúč sa nepodarilo potvrdiť
inline-passwordless-sync-setup-error-cancelled-description = Overte sa prístupovým kľúčom, aby ste nabudúce nemuseli zadávať heslo.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Tento prístupový kľúč sa nepodarilo nastaviť na prihlásenie so synchronizáciou. Nabudúce budete musieť zadať heslo.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Ojoj! Nepodarilo sa nám vytvoriť kľúč na obnovenie účtu. Skúste to znova neskôr.
inline-recovery-key-setup-recovery-created = Bol vytvorený kľúč na obnovenie účtu
inline-recovery-key-setup-download-header = Zabezpečte svoj účet
inline-recovery-key-setup-download-subheader = Stiahnuť a uložiť
inline-recovery-key-setup-download-info = Uložte si tento kľúč niekde, kde si ho zapamätáte – neskôr sa na túto stránku už nebudete môcť vrátiť.
inline-recovery-key-setup-hint-header = Bezpečnostné odporúčanie
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Vytvorenie kľúča na obnovenie účtu
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Stiahnutie kľúča na obnovenie účtu
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Pridanie pomôcky ku kľúču na obnovenie
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Výber spôsobu obnovenia prístupu
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Uloženie záložných kódov
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Overenie záložného kódu
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Pridanie telefónu na obnovenie prístupu
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Potvrdenie telefónu na obnovenie prístupu
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Dvojstupňové overenie zapnuté

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Zrušiť nastavenie
inline-totp-setup-continue-button = Pokračovať
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Zvýšte zabezpečenie svojho účtu pridaním povinného zadávania overovacích kódov vygenerovaných jednou z <authenticationAppsLink>týchto overovacích aplikácií</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Povoľte dvojstupňové overenie <span>a pokračujte na nastavenia účtu</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Povoľte dvojstupňové overenie <span>a pokračujte do služby { $serviceName }</span>
inline-totp-setup-ready-button = Hotovo
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Naskenujte overovací kód <span>a pokračujte do služby { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Zadajte kód manuálne <span>a pokračujte do služby { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Naskenujte overovací kód <span>a pokračujte do nastavení účtu</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Zadajte kód manuálne <span>a pokračujte do nastavení účtu</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Zadajte tento tajný kľúč do overovacej aplikácie. <toggleToQRButton>Naskenovať radšej QR kód?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Naskenujte QR kód vo svojej overovacej aplikácii a potom zadajte overovací kód, ktorý vám poskytne. <toggleToManualModeButton>Nemôžete naskenovať kód?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Po dokončení začne generovať overovacie kódy, ktoré môžete zadať.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Overovací kód
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Vyžaduje sa overovací kód
tfa-qr-code-alt = Pomocou kódu { $code } nastavte dvojstupňové overenie v podporovaných aplikáciách.
inline-totp-setup-page-title = Dvojstupňové overenie
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Nastavenie dvojstupňového overenia
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Pripojenie overovacej aplikácie

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Stránka nebola nájdená
page-not-found-description = Požadovaná stránka neexistuje. O probléme už vieme a prípadné nefunkčné odkazy opravíme.
page-not-found-home-button = Domov
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Stránka nebola nájdená

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Prihlásili ste sa do { -brand-firefox(case: "gen") }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Áno, schváliť zariadenie
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Ak ste to neboli vy, <a>zmeňte si heslo</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Schválenie prihlásenia do { -brand-firefox(case: "gen") }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Zariadenie bolo pripojené
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Teraz synchronizujete: { $deviceFamily } ({ $deviceOS })
pair-auth-complete-sync-benefits-text = Teraz máte prístup k otvoreným kartám, heslám a záložkám na všetkých svojich zariadeniach.
pair-auth-complete-see-tabs-button = Pozrite si karty zo synchronizovaných zariadení
pair-auth-complete-manage-devices-link = Spravovať zariadenia

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Ste pripravení odoslať niekoľko kariet
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } pre { $deviceOS } je pripojený.
pair-auth-complete-send-tab-benefits = Medzi zariadeniami si môžete posielať otvorené karty, heslá a záložky.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Zariadenie pripojené
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Pripravené na odoslanie kariet

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Zadajte overovací kód <span>a pokračujte do nastavení účtu</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Zadajte overovací kód <span>a pokračujte do služby { $serviceName }</span>
auth-totp-instruction = Otvorte svoju overovaciu aplikáciu a opíšte z nej overovací kód.
auth-totp-input-label = Zadajte šesťmiestny kód
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Potvrdiť
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Vyžaduje sa overovací kód
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Párovanie s dvojstupňovým overením

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Vyžaduje sa schválenie <span>z vášho ďalšieho zariadenia</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Schválenie na druhom zariadení

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Párovanie zariadenia zlyhalo
pair-failure-message-v2 = Nastavenie nebolo možné dokončiť. Prihláste sa pomocou svojho e‑mailu.
pair-failure-try-again-link = Skúsiť znova
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Párovanie zariadenia zlyhalo

## Pair index page

pair-sync-header = Synchronizujte { -brand-firefox } na svojom telefóne alebo tablete
pair-cad-header-v2 = Pripojiť ďalšie zariadenie
pair-already-have-firefox-paragraph = Máte už { -brand-firefox } na telefóne alebo tablete?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synchronizujte svoje zariadenie
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Alebo si stiahnite
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Naskenujte QA kód a stiahnite si { -brand-firefox } pre mobilné zariadenia alebo si pošlite <linkExternal>odkaz na stiahnutie</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Teraz nie
pair-take-your-data-message = Vezmite si svoje karty, záložky a heslá všade, kde používate { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Poďme na to
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR kód

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchronizujte si svoj { -brand-firefox(case: "acc") }
# Description shown on the choice screen
pair-choice-description = Zobrazte si uložené heslá, karty, históriu prehliadania a ďalšie – na všetkých svojich zariadeniach.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Stiahnite si alebo otvorte { -brand-firefox(case: "acc") } na zariadení, na ktoré chcete odoslať karty
# Legend for the radio button fieldset
pair-choice-legend = Pokračujte výberom možnosti:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = { -brand-firefox(case: "acc") } pre mobilné zariadenia už mám
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Ak už { -brand-firefox(case: "acc") } na svojom mobilnom zariadení máte, začnite so synchronizáciou.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nemám { -brand-firefox(case: "acc") } pre mobilné zariadenia
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Stiahnite si { -brand-firefox(case: "acc") } do svojho mobilného zariadenia a potom spustite synchronizáciu.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Pokračovať
# Success banner shown after signing in
pair-signed-in-successfully = Prihlásenie bolo úspešné!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Účet bol vytvorený. Práve prebieha synchronizácia.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Heslo bolo vytvorené. Teraz prebieha synchronizácia.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Stiahnite si { -brand-firefox(case: "acc") } pre mobilné zariadenia
# Description for the download screen
pair-download-description = Ak chcete synchronizovať { -brand-firefox(case: "acc") } na svojom telefóne alebo tablete, musíte si najprv stiahnuť { -brand-firefox(case: "acc") } pre mobilné zariadenia. Tu je postup:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Krok { $stepNumber }</b>: Stiahnite si { -brand-firefox(case: "acc") } naskenovaním tohto QR kódu pomocou fotoaparátu vo svojom mobilnom zariadení:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Krok { $stepNumber }</b>: Ak chcete synchronizovať prostredie { -brand-firefox(case: "gen") } na svojom mobilnom zariadení, vyberte možnosť „Pokračovať so synchronizáciou“.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Pokračovať so synchronizáciou
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Pripojenie ďalšieho zariadenia
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Odoslanie kariet do iného zariadenia
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Stiahnutie { -brand-firefox(case: "gen") } pre mobilné zariadenia

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Zariadenie bolo pripojené
pair-success-message-2 = Párovanie bolo úspešné.
pair-success-tab-close-message = Túto kartu { -brand-firefox } automaticky zatvorí.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Zariadenie pripojené

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Potvrďte párovanie <span>pre { $email }</span>
pair-supp-allow-confirm-button = Potvrdiť párovanie
pair-supp-allow-cancel-link = Zrušiť
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Potvrdenie párovania

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Vyžaduje sa schválenie <span>z vášho ďalšieho zariadenia</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Schválenie na druhom zariadení

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Spárovať pomocou aplikácie
pair-unsupported-message = Použili ste fotoaparát systému? Párovanie je potrebné zahájiť z prehliadača { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ojoj! Zdá sa, že nepoužívate { -brand-firefox(case: "acc") }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Ak chcete pripojiť ďalšie zariadenie, prejdite do { -brand-firefox(case: "gen") } a otvorte túto stránku.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ojoj! Zdá sa, že nepoužívate { -brand-firefox(case: "acc") }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Pripojenie mobilného zariadenia k { -product-mozilla-account(capitalization: "lower", case: "dat") }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Otvorte { -brand-firefox(case: "acc") } na svojom počítači, navštívte <b>firefox.com/pair</b> a podľa pokynov na obrazovke pripojte svoje mobilné zariadenie.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Ďalšie informácie
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ups! Niečo sa pokazilo.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zatvorte túto kartu a skúste to znova.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Vyžaduje sa { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Spárovanie cez aplikáciu
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Pripojenie mobilného zariadenia
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Niečo sa pokazilo

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Schváliť prihlásenie?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Áno, schváliť prihlásenie
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Nie vy? <changePassword>Zmeňte si heslo</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Schválenie prihlásenia

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Pokračujte na svojom mobilnom zariadení
pair2-authority-continue-on-mobile-description = Postupujte podľa krokov na telefóne alebo tablete.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Zrušiť
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Pokračujte na svojom mobilnom zariadení

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Otvorte { -brand-firefox(case: "acc") } a synchronizujte
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Ak chcete synchronizovať svoje zariadenia, otvorte na tomto zariadení { -brand-firefox } a prejdite na <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Stiahnuť { -brand-firefox(case: "acc") }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Otvorte { -brand-firefox(case: "acc") } a synchronizujte

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Skenovaním pripojte svoje mobilné zariadenie
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Naskenujte QR kód telefónom alebo tabletom a synchronizujte záložky, karty a ďalšie položky vo { -brand-firefox(case: "loc") }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR kód na pripojenie vášho mobilného zariadenia
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Ďalšie možnosti prihlásenia
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Teraz preskočiť
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Naskenovaním pripojte mobilné zariadenie

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Vaše zariadenie je pripojené
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Synchronizácia prebieha. Môže chvíľu trvať, kým sa zobrazia synchronizované údaje. Zatiaľ môžete pokračovať v prehliadaní.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Spravovať nastavenia synchronizácie
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Zariadenie pripojené

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Stále chcete pripojiť zariadenie?
pair2-authority-timeout-and-cancel-timeout-description = Zdá sa, že vypršal časový limit. Skúste to znova, ak stále chcete pripojiť svoje mobilné zariadenie a synchronizovať údaje { -brand-firefox(case: "gen") }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Zrušené
pair2-authority-timeout-and-cancel-canceled-description = Ak si to rozmyslíte alebo chcete pripojiť iné zariadenie, skúste to znova.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Skúsiť znova
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Nastavenia synchronizácie
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Čas pripojenia vypršal
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Párovanie zrušené

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Posledný krok k synchronizácii
pair2-supplicant-approve-sign-in-instruction = Schváľte prihlásenie na počítači.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Zrušiť
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Posledný krok k synchronizácii

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Pripojiť toto zariadenie k vášmu účtu?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Pripojiť
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Zrušiť
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Pripojenie zariadenia

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Spustite { -brand-firefox(case: "acc") } v tomto zariadení
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Stiahnite si { -brand-firefox(case: "acc") } a synchronizujte záložky, históriu a ďalšie údaje medzi zariadeniami.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Pokračujte vo { -brand-firefox(case: "loc") }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Spúšťa sa { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Stiahnuť { -brand-firefox(case: "acc") }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = { -brand-firefox(case: "acc") } už mám
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Ďalšie informácie
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Spustite { -brand-firefox(case: "acc") } v tomto zariadení

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Dokončenie párovania v aplikácii

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Pripojenie zariadenia
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = V počítači otvorte { -brand-firefox(case: "acc") }, prejdite na stránku <b>firefox.com/pair</b> a podľa pokynov na obrazovke pripojte toto mobilné zariadenie.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Ďalšie informácie
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Pripravené na skenovanie

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Vaše zariadenie je pripojené
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Synchronizácia prebieha. Môže chvíľu trvať, kým sa zobrazia synchronizované údaje. Zatiaľ môžete pokračovať v prehliadaní.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Zariadenie pripojené

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Zdá sa, že nám vypršal časový limit
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Ak chcete pripojiť svoje mobilné zariadenie a synchronizovať údaje z prehliadača { -brand-firefox }, navštívte stránku <b>firefox.com/pair</b> na svojom počítači.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Zrušené
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Ak chcete kedykoľvek pripojiť zariadenie, navštívte na svojom počítači stránku <b>firefox.com/pair</b>.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Toto zariadenie je už prihlásené
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Ak chcete prepojiť účet v počítači, odhláste sa z aplikácie { -brand-firefox } na tomto zariadení a potom v počítači prejdite na <b>firefox.com/pair</b> a dokončite prihlásenie.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Čas pripojenia vypršal
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Párovanie zrušené
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Zariadenie je už prihlásené

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } požaduje prístup k:
permissions-label-email = E‑mailová adresa
permissions-label-display-name = Zobrazované meno
permissions-label-avatar = Profilový obrázok
permissions-continue-button = Pokračovať
permissions-cancel-button = Zrušiť
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Kontrola oprávnení

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Zmeňte si heslo
force-password-change-info = Vo vašom { -product-mozilla-account(capitalization: "lower", case: "loc") } sme zaznamenali podozrivú aktivitu. V záujme ochrany účtu si vytvorte nové heslo. Pomocou neho sa znova prihlásite do všetkých služieb  { -product-mozilla-account(capitalization: "lower", case: "gen") }.
force-password-change-data-info = Synchronizovaná história, záložky, prihlásenia a ďalšie osobné údaje sa nestratia.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Zmena hesla

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } potvrdený
service-welcome-signin-success-banner = Prihlásenie bolo úspešné!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Ďalej: Zapnite VPN
service-welcome-vpn-description = Ešte jeden krok k zvýšeniu súkromia vášho prehliadača. Prejdite na otvorený panel a zapnite ju.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Zapnutie VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Pre potreby synchronizácie si vytvorte heslo
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Toto šifruje vaše údaje. Musí sa líšiť od hesla vášho účtu { -brand-google } alebo { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Toto heslo šifruje vaše synchronizované údaje a chráni ich.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Vytvorenie hesla na synchronizáciu

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Počkajte, prosím, budete presmerovaní na autorizovanú aplikáciu.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Zadajte kľúč na obnovenie účtu
account-recovery-confirm-key-instruction = Tento kľúč obnoví vaše zašifrované údaje prehliadania, ako sú heslá a záložky, zo serverov { -brand-firefox(case: "gen") }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Zadajte 32‑miestny kľúč na obnovenie účtu
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Tip, kam ste ho uložili:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Pokračovať
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Nemôžete nájsť kľúč na obnovenie účtu?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Obnovenie hesla pomocou obnovovacieho kľúča

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Vytvorte si nové heslo
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Heslo bolo nastavené
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Ľutujeme, pri nastavovaní hesla sa vyskytol problém
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Použiť kľúč na obnovenie účtu
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Vaše heslo bolo zmenené.
reset-password-complete-banner-message = Nezabudnite si vygenerovať nový kľúč na obnovenie účtu v nastaveniach { -product-mozilla-account(capitalization: "lower", case: "gen") }, aby ste predišli budúcim problémom s prihlásením.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Vytvorenie nového hesla
confirm-backup-code-reset-password-input-label = Zadajte 10‑miestny kód
confirm-backup-code-reset-password-confirm-button = Potvrdiť
confirm-backup-code-reset-password-subheader = Zadajte záložný overovací kód
confirm-backup-code-reset-password-instruction = Zadajte jeden z kódov na jednorazové použitie, ktoré ste si uložili pri nastavovaní dvojstupňového overenia.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Stratili ste prístup?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Obnovenie hesla pomocou záložného kódu

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Skontrolujte svoju e‑mailovú schránku
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Potvrdzovací kód sme odoslali na adresu <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Do 10 minút zadajte 8-miestny kód
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Pokračovať
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Znova odoslať kód
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Použiť iný účet
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Skontrolujte si e‑mail a obnovte heslo

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Zmena hesla
confirm-totp-reset-password-subheader-v2 = Zadajte kód pre dvojstupňové overenie
confirm-totp-reset-password-instruction-v2 = Ak chcete zmeniť heslo, skontrolujte <strong>overovaciu aplikáciu</strong>.
confirm-totp-reset-password-trouble-code = Máte problémy so zadaním kódu?
confirm-totp-reset-password-confirm-button = Potvrdiť
confirm-totp-reset-password-input-label-v2 = Zadajte šesťmiestny kód
confirm-totp-reset-password-use-different-account = Použiť iný účet
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Obnovenie hesla pomocou dvojstupňového overenia

## ResetPassword start page

password-reset-flow-heading = Zmena hesla
password-reset-forgot-heading = Zabudli ste heslo?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Namiesto toho sa skúste prihlásiť cez { -brand-google }, { -brand-apple } alebo pomocou prístupového kľúča.</signInLink> Prípadne zadajte svoj e‑mail a pošleme vám kód na obnovenie hesla.
password-reset-email-input =
    .label = Zadajte svoju e‑mailovú adresu
password-reset-submit-button-2 = Pokračovať
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Obnovenie hesla môže ovplyvniť možnosť obnoviť synchronizované údaje prehliadača. <learnMoreLink>Ďalšie informácie</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Obnovenie hesla

## ResetPasswordConfirmed

reset-password-complete-header = Vaše heslo bolo zmenené
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = A pokračovať do služby { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Obnovenie hesla dokončené

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Zmena hesla
password-reset-recovery-method-subheader = Vyberte spôsob obnovenia prístupu
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Uistime sa, že ste to vy, kto používa spôsoby obnovenia prístupu.
password-reset-recovery-method-phone = Telefón na obnovenie prístupu k účtu
password-reset-recovery-method-code = Záložné overovacie kódy
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Zostáva { $numBackupCodes } kód
        [few] Zostávajú { $numBackupCodes } kódy
        [many] Zostáva { $numBackupCodes } kódov
       *[other] Zostáva { $numBackupCodes } kódov
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Pri odosielaní kódu na váš telefón na obnovenie prístupu sa vyskytol problém
password-reset-recovery-method-send-code-error-description = Skúste to znova neskôr alebo použite záložné overovacie kódy.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Obnovenie hesla pomocou obnovenia prístupu

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Zmeniť heslo
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Zadajte kód na obnovenie
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Na telefónne číslo končiace číslicami <span>{ $lastFourPhoneDigits }</span> bol prostredníctvom textovej správy odoslaný šesťmiestny kód. Platnosť tohto kódu vyprší po 5 minútach. Nezdieľajte tento kód s nikým.
reset-password-recovery-phone-input-label = Zadajte šesťmiestny kód
reset-password-recovery-phone-code-submit-button = Potvrdiť
reset-password-recovery-phone-resend-code-button = Znova odoslať kód
reset-password-recovery-phone-resend-success = Kód bol odoslaný
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Stratili ste prístup?
reset-password-recovery-phone-send-code-error-heading = Pri odosielaní kódu sa vyskytol problém
reset-password-recovery-phone-code-verification-error-heading = Pri overovaní vášho kódu sa vyskytol problém
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Skúste to znova neskôr.
reset-password-recovery-phone-invalid-code-error-description = Kód je neplatný alebo jeho platnosť vypršala.
reset-password-recovery-phone-invalid-code-error-link = Chcete namiesto toho použiť záložné overovacie kódy?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Obnovenie hesla pomocou telefónu
reset-password-with-recovery-key-verified-page-title = Zmena hesla bolo úspešná
reset-password-complete-new-password-saved = Nové heslo bolo uložené!
reset-password-complete-recovery-key-created = Bol vytvorený nový kľúč na obnovenie účtu. Stiahnite si ho a uložte teraz.
reset-password-complete-recovery-key-download-info =
    Tento kľúč je nevyhnutný pre
    obnovu dát v prípade zabudnutia hesla. <b>Stiahnite ho a bezpečne uložte, pretože neskôr už nebudete mať prístup k tejto stránke.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Pridanie pomôcky ku kľúču na obnovenie

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Chyba 500
server-error-description = Ľutujeme, niečo sa pokazilo. O probléme už vieme a pracujeme na jeho odstránení.
server-error-home-button = Domov
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Chyba servera

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Chyba:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Overuje sa prihlásenie…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Chyba potvrdenia
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Platnosť potvrdzovacieho odkazu vypršala
signin-link-expired-message-2 = Platnosť odkazu, na ktorý ste klikli, vypršala alebo už bol použitý.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Chyba pri potvrdení prihlásenia
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Potvrdenie prihlásenia

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Zadajte svoje heslo
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Prihlásenie
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Výber spôsobu prihlásenia
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Zadajte heslo<span> pre svoj { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Spustiť synchronizáciu
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = A pokračovať do služby { $serviceName }
signin-subheader-without-logo-default = A pokračovať do nastavení účtu
signin-button = Prihlásiť sa
signin-header = Prihlásiť sa
signin-use-a-different-account-link = Použiť iný účet
signin-forgot-password-link = Zabudli ste heslo?
signin-password-button-label = Heslo
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.
signin-code-expired-error = Platnosť kódu vypršala. Prihláste sa znova.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Vyskytla sa chyba. Prihláste sa znova.
signin-account-locked-banner-heading = Zmena hesla
signin-account-locked-banner-description = Váš účet sme zablokovali, aby sme ho ochránili pred podozrivou aktivitou.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Zmeňte si heslo a prihláste sa

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Odkaz, na ktorý ste klikli, neobsahuje všetky potrebné znaky. Je možné, že nebol korektne spracovaný vašim e‑mailovým klientom. Skopírujte adresu do prehliadača a skúste to znova.
report-signin-header = Nahlásiť neoprávnené prihlásenie?
report-signin-body = Dostali ste e‑mail o pokuse o prihlásenie sa k vášmu účtu. Chcete túto aktivitu nahlásiť ako podozrivú?
report-signin-submit-button = Nahlásiť aktivitu
report-signin-support-link = Prečo sa to stalo?
report-signin-error = Ľutujeme, pri odosielaní hlásenia sa vyskytol problém.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Nahlásenie neoprávneného prihlásenia
signin-bounced-header = Mrzí nás to, no váš účet bol uzamknutý.
# $email (string) - The user's email.
signin-bounced-message = Potvrdzovací e‑mail, ktorý sme poslali na adresu { $email }, nebol doručený. Aby sme ochránili vaše údaje { -brand-firefox(case: "gen") }, váš účet sme uzamkli.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Ak ide o platnú e‑mailovú adresu, <linkExternal>dajte nám vedieť</linkExternal> a my vám pomôžeme odomknúť váš účet.
signin-bounced-create-new-account = Už tento účet nevlastníte? Vytvorte si nový účet
back = Naspäť
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Účet uzamknutý

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Dokončiť prihlásenie
signin-passkey-fallback-heading = Zadajte heslo pre synchronizáciu
signin-passkey-fallback-body = Pre zachovanie bezpečnosti vašich údajov je potrebné pri použití tohto prístupového kľúča zadať heslo.
signin-passkey-fallback-password-label = Heslo
signin-passkey-fallback-continue = Pokračovať
signin-passkey-fallback-forgot-password-link = Zabudli ste heslo?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Na tomto zariadení je potrebné heslo
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Tento prehliadač alebo zariadenie nedokáže použiť váš prístupový kľúč na samostatné prihlásenie do synchronizácie.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Prístupovým kľúčom sa nepodarilo odomknúť synchronizáciu
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Vyskytla sa chyba, preto tentoraz budete musieť zadať heslo.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Ďalšie informácie
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Zadajte heslo pre synchronizáciu

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Zadajte potvrdzovací kód
signin-passwordless-code-subheading = Prihlásenie s týmto kódom má iba jeden krok.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] V priebehu { $expirationMinutes } minúty zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
        [few] V priebehu { $expirationMinutes } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
        [many] V priebehu { $expirationMinutes } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
       *[other] V priebehu { $expirationMinutes } minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
    }
signin-passwordless-code-input-label-v2 = Zadajte šesťmiestny kód
signin-passwordless-code-confirm-button = Potvrdiť
signin-passwordless-code-required-error = Vyžaduje sa potvrdzovací kód
signin-passwordless-code-expired = Platnosť kódu vypršala?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Odoslať nový kód e‑mailom o { $seconds } sekundu
        [few] Odoslať nový kód e‑mailom o { $seconds } sekundy
        [many] Odoslať nový kód e‑mailom o { $seconds } sekúnd
       *[other] Odoslať nový kód e‑mailom o { $seconds } sekúnd
    }
signin-passwordless-code-resend-link = Odoslať e‑mailom nový kód.
signin-passwordless-code-resend-error = Niečo sa pokazilo. Nový kód sa nepodarilo odoslať.
signin-passwordless-code-other-account-link = Použiť iný účet

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registrácia s týmto kódom má iba jeden krok.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Vo vašom účte je povolené dvojstupňové overenie. Prihláste sa pomocou hesla.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Prihlásenie e‑mailovým kódom
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registrácia e‑mailovým kódom

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Prihlásenie
signin-recovery-method-subheader = Vyberte spôsob obnovenia prístupu
signin-recovery-method-details = Uistime sa, že ste to vy, kto používa spôsoby obnovenia prístupu.
signin-recovery-method-phone = Telefón na obnovenie prístupu k účtu
signin-recovery-method-code-v2 = Záložné overovacie kódy
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Zostáva { $numBackupCodes } kód
        [few] Zostávajú { $numBackupCodes } kódy
        [many] Zostáva { $numBackupCodes } kódov
       *[other] Zostáva { $numBackupCodes } kódov
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Pri odosielaní kódu na váš telefón na obnovenie prístupu sa vyskytol problém
signin-recovery-method-send-code-error-description = Skúste to znova neskôr alebo použite záložné overovacie kódy.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Prihlásenie pomocou obnovenia prístupu

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Prihlásenie
signin-recovery-code-sub-heading = Zadajte záložný overovací kód
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Zadajte jeden z kódov na jednorazové použitie, ktoré ste si uložili pri nastavovaní dvojstupňového overenia.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Zadajte 10‑miestny kód
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Potvrdiť
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Použiť telefón na obnovenie prístupu
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Stratili ste prístup?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Vyžaduje sa záložný overovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Pri odosielaní kódu na váš telefón na obnovenie prístupu sa vyskytol problém
signin-recovery-code-use-phone-failure-description = Skúste to znova neskôr.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Prihlásenie záložným kódom

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Prihlásenie
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Zadajte kód na obnovenie
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Na telefónne číslo končiace číslicami <span>{ $lastFourPhoneDigits }</span> bol prostredníctvom textovej správy odoslaný šesťmiestny kód. Platnosť tohto kódu vyprší po 5 minútach. Nezdieľajte tento kód s nikým.
signin-recovery-phone-input-label = Zadajte šesťmiestny kód
signin-recovery-phone-code-submit-button = Potvrdiť
signin-recovery-phone-resend-code-button = Znova odoslať kód
signin-recovery-phone-resend-success = Kód bol odoslaný
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Stratili ste prístup?
signin-recovery-phone-send-code-error-heading = Pri odosielaní kódu sa vyskytol problém
signin-recovery-phone-code-verification-error-heading = Pri overovaní vášho kódu sa vyskytol problém
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Skúste to znova neskôr.
signin-recovery-phone-invalid-code-error-description = Kód je neplatný alebo jeho platnosť vypršala.
signin-recovery-phone-invalid-code-error-link = Chcete namiesto toho použiť záložné overovacie kódy?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Úspešné prihlásenie. Ak znova použijete telefón na obnovenie prístupu, môžu sa uplatňovať obmedzenia.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Prihlásenie cez telefón na obnovenie prístupu

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Ďakujeme za vašu ostražitosť
signin-reported-message = Náš tím bol informovaný. Podobné hlásenia nám pomáhajú odrážať narušiteľov.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Prihlásenie nahlásené

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Zadajte potvrdzovací kód<span> pre svoj { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = V priebehu 5 minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
signin-token-code-input-label-v2 = Zadajte šesťmiestny kód
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Potvrdiť
signin-token-code-code-expired = Platnosť kódu vypršala?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Odoslať e‑mailom nový kód.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Odoslať nový kód e‑mailom o { $seconds } sekundu
        [few] Odoslať nový kód e‑mailom o { $seconds } sekundy
        [many] Odoslať nový kód e‑mailom o { $seconds } sekúnd
       *[other] Odoslať nový kód e‑mailom o { $seconds } sekúnd
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Vyžaduje sa potvrdzovací kód
signin-token-code-resend-error = Niečo sa pokazilo. Nový kód sa nepodarilo odoslať.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Potvrdenie prihlásenia kódom z e‑mailu

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Prihlásenie
signin-totp-code-subheader-v2 = Zadajte kód pre dvojstupňové overenie
signin-totp-code-instruction-v4 = Skontrolujte svoju <strong>overovaciu aplikáciu</strong> a potvrďte svoje prihlásenie.
signin-totp-code-input-label-v4 = Zadajte šesťmiestny kód
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Prečo sa od vás žiada o overenie totožnosti?
signin-totp-code-aal-banner-content = Nastavili ste si dvojstupňové overenie vo svojom účte, ale ešte ste sa na tomto zariadení neprihlásili pomocou kódu.
signin-totp-code-aal-sign-out = Odhlásiť sa na tomto zariadení
signin-totp-code-aal-sign-out-error = Ľutujeme, vyskytol sa problém s odhlásením
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Potvrdiť
signin-totp-code-other-account-link = Použiť iný účet
signin-totp-code-recovery-code-link = Máte problémy so zadaním kódu?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Vyžaduje sa overovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Prihlásenie s dvojstupňovým overením

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorizovať toto prihlásenie
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Na e‑mailovú adresu { $email } sme poslali autorizačný kód.
signin-unblock-code-input = Zadajte autorizačný kód
signin-unblock-submit-button = Pokračovať
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Vyžaduje sa autorizačný kód
signin-unblock-code-incorrect-length = Autorizačný kód musí obsahovať 8 znakov
signin-unblock-code-incorrect-format-2 = Autorizačný kód môže obsahovať iba písmená a/alebo čísla
signin-unblock-resend-code-button = Nemáte nič v schránke ani v priečinku so spamom? Chcete, aby sme vám e‑mail odoslali znova?
signin-unblock-support-link = Prečo sa to stalo?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Schválenie prihlásenia

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Potvrdenie e‑mailovej adresy
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Zadajte potvrdzovací kód <span>pre svoj { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = V priebehu 5 minút zadajte kód, ktorý bol odoslaný na e‑mailovú adresu <email>{ $email }</email>.
confirm-signup-code-input-label = Zadajte šesťmiestny kód
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Potvrdiť
confirm-signup-code-sync-button = Spustiť synchronizáciu
confirm-signup-code-code-expired = Platnosť kódu vypršala?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Odoslať e‑mailom nový kód.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Odoslať nový kód e‑mailom o { $seconds } sekundu
        [few] Odoslať nový kód e‑mailom o { $seconds } sekundy
        [many] Odoslať nový kód e‑mailom o { $seconds } sekúnd
       *[other] Odoslať nový kód e‑mailom o { $seconds } sekúnd
    }
confirm-signup-code-success-alert = Účet bol úspešne potvrdený
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Vyžaduje sa potvrdzovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } sa vás po prihlásení pokúsi poslať späť, aby ste mohli použiť e‑mailovú masku.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Vytvoriť heslo
signup-relay-info = Heslo je potrebné na bezpečnú správu vašich maskovaných e‑mailov a prístup k bezpečnostným nástrojom od { -brand-mozilla(case: "gen") }.
signup-sync-info = Synchronizujte svoje heslá, záložky a ďalšie údaje všade, kde používate { -brand-firefox }.
signup-sync-info-with-payment = Synchronizujte svoje heslá, spôsoby platby, záložky a ďalšie údaje všade, kde používate { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Zmeniť e‑mailovú adresu
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Vytvorenie účtu

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synchronizácia je zapnutá
signup-confirmed-sync-success-banner = { -product-mozilla-account } potvrdený
signup-confirmed-sync-button = Začať prehliadanie
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Vaše heslá, spôsoby platby, adresy, záložky, história a ďalšie sa môžu synchronizovať všade, kde používate { -brand-firefox }.
signup-confirmed-sync-description-v2 = Vaše heslá, adresy, záložky, história a ďalšie sa môžu synchronizovať všade, kde používate { -brand-firefox }.
signup-confirmed-sync-add-device-link = Pridať ďalšie zariadenie
signup-confirmed-sync-manage-sync-button = Spravovať synchronizáciu
signup-confirmed-sync-set-password-success-banner = Synchronizačné heslo vytvorené
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synchronizácia zapnutá

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Je potrebné aktualizovať { -brand-firefox(case: "acc") }
update-firefox-description = Váš { -product-mozilla-account(capitalization: "lower") } používa funkcie, ktoré vaša verzia prehliadača { -brand-firefox } nepodporuje. Ak chcete pokračovať, stiahnite si a nainštalujte najnovšiu verziu prehliadača { -brand-firefox }.
update-firefox-download-button = Stiahnuť najnovšiu verziu
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Je potrebné aktualizovať { -brand-firefox(case: "acc") }
