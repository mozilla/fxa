# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Na váš e-mail byl odeslán nový kód.
resend-link-success-banner-heading = Na váš e-mail byl odeslán nový odkaz.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Pro jistotu si přidejte adresu { $accountsEmail } do svých kontaktů.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Zpět
button-back-title = Zpět

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Stáhnout a pokračovat
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Je nám líto, ale při stahování klíče pro obnovení účtu došlo k problému.

## ButtonPasskeySignin

button-passkey-signin = Přihlaste se pomocí přístupového klíče
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Bezpečné přihlašování…

## Dark mode toggle

dark-mode-toggle-light = Světlý
dark-mode-toggle-dark = Tmavý
dark-mode-toggle-system = Systémový
dark-mode-toggle-label = Přepnout motiv vzhledu

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Staženo
datablock-copy =
    .message = Zkopírováno
datablock-print =
    .message = Vytištěno

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kód zkopírován
        [few] Kódy zkopírovány
       *[other] Kódy zkopírovány
    }
datablock-download-success =
    { $count ->
        [one] Kód byl stažen
        [few] Kódy staženy
       *[other] Kódy staženy
    }
datablock-print-success =
    { $count ->
        [one] Kód vytištěn
        [few] Kódy vytištěny
       *[other] Kódy vytištěny
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Zkopírováno

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (odhad)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (odhad)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (odhad)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (odhad)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Neznámá poloha
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } na { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } na zařízení { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP adresa: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Mějte { -brand-firefox(case: "acc") } s sebou kdekoliv se nacházíte
firefox-promo-banner-mobile-description = Synchronizujte si panely, záložky a hesla napříč všemi svými zařízeními. Navíc je vše bezpečně zašifrováno.
firefox-promo-banner-mobile-cta = Připojit zařízení
firefox-promo-banner-switch-heading = Rychlé přepnutí. Snadné zapojení.
firefox-promo-banner-switch-description = Když přejdete na { -brand-firefox }, můžete si přenést své záložky, hesla, historii a další údaje, abyste mohli pokračovat v prohlížení webu bez problémů.
firefox-promo-banner-switch-cta = Přejít na { -brand-firefox(case: "acc") }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Patička
# Link to the Mozilla accounts help site
footer-help-link = Nápověda
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Jazyk a vzhled
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Jazyk
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Vzhled
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Vzhled

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-signup-submit-button = Vytvořit účet
form-password-with-inline-criteria-reset-new-password =
    .label = Nové heslo
form-password-with-inline-criteria-confirm-password =
    .label = Potvrdit heslo
form-password-with-inline-criteria-reset-submit-button = Vytvořit nové heslo
form-password-with-inline-criteria-old-password-label =
    .label = Staré heslo
form-password-with-inline-criteria-change-password-submit-button = Změna hesla
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-set-password-submit-button = Spustit synchronizaci
form-password-with-inline-criteria-match-error = Hesla se neshodují
form-password-with-inline-criteria-sr-too-short-message = Heslo musí obsahovat alespoň 8 znaků.
form-password-with-inline-criteria-sr-not-email-message = Heslo nesmí obsahovat vaši e-mailovou adresu.
form-password-with-inline-criteria-sr-not-common-message = Heslo nesmí být běžně používaným heslem.
form-password-with-inline-criteria-sr-requirements-met = Zadané heslo respektuje všechny požadavky na heslo.
form-password-with-inline-criteria-sr-passwords-match = Zadaná hesla se shodují.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Toto pole je povinné

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Pro pokračování vložte { $codeLength }-místný číselný kód
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Pro pokračování vložte { $codeLength } znakový kód
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Klíč k obnovení účtu { -brand-firefox }
get-data-trio-title-backup-verification-codes = Záložní ověřovací kódy
get-data-trio-download-2 =
    .aria-label = Stáhnout
    .title = Stáhnout
get-data-trio-copy-2 =
    .aria-label = Kopírovat
    .title = Kopírovat
get-data-trio-print-2 =
    .aria-label = Vytisknout
    .title = Vytisknout

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Upozornění
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Upozornění
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Varování
authenticator-app-aria-label =
    .aria-label = Ověřovací aplikace
backup-codes-icon-aria-label-v2 =
    .aria-label = Záložní ověřovací kódy povoleny
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Záložní ověřovací kódy jsou zakázány
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Obnovovací SMS povoleny
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Obnovovací SMS jsou zakázány
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadská vlajka
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Zaškrtnout
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Úspěch
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Povoleno
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Šipka vpravo
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Zavřít zprávu
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kód
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Upravit
error-icon-aria-label =
    .aria-label = Chyba
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informace
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Vlajka Spojených států amerických
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Načítání
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Přístupový klíč
hearts-broken-image-aria-label =
    .aria-label = Počítač a mobil a na každém obrázek zlomeného srdce
hearts-verified-image-aria-label =
    .aria-label = Počítač, mobilní telefon a tablet a na každém pulzující srdíčko
signin-recovery-code-image-description =
    .aria-label = Dokument, který obsahuje skrytý text.
signin-totp-code-image-label =
    .aria-label = Zařízení se skrytým 6místným kódem.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Ilustrace představující klíč pro obnovení účtu.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Ilustrace představující klíč pro obnovení účtu.
password-image-aria-label =
    .aria-label = Ilustrace při zadávání hesla.
lightbulb-aria-label =
    .aria-label = Ilustrace znázorňující vytvoření nápovědy k úložišti.
email-code-image-aria-label =
    .aria-label = Ilustrace znázorňující e-mail obsahující kód.
recovery-phone-image-description =
    .aria-label = Mobilní zařízení, které přijímá kód prostřednictvím textové zprávy.
recovery-phone-code-image-description =
    .aria-label = Kód byl přijat na mobilní zařízení.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobilní zařízení s možností zasílání SMS zpráv
backup-authentication-codes-image-aria-label =
    .aria-label = Obrazovka zařízení s kódy
sync-clouds-image-aria-label =
    .aria-label = Mraky s ikonou synchronizace
confetti-falling-image-aria-label =
    .aria-label = Animované padající konfety
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Okno { -brand-firefox(case: "gen") } s kruhovým odznakem, na kterém je zelená zaškrtávací značka a nápis „VPN“, což signalizuje, že je VPN aktivní.
sync-devices-image-aria-label =
    .aria-label = Okno prohlížeče na stolním počítači a mobilní telefon, oba se synchronizují, a vedle nich maskot aplikace { -brand-firefox }
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox(case: "gen") }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustrace znázorňující úspěšnou změnu hesla.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Jste přihlášeni do { -brand-firefox(case: "gen") }.
inline-recovery-key-setup-create-header = Zabezpečte svůj účet
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Máte minutku na ochranu svých údajů?
inline-recovery-key-setup-info = Vytvořte si k účtu obnovovací klíč, abyste mohli obnovit synchronizovaná data o prohlížení v případě, že zapomenete své heslo.
inline-recovery-key-setup-start-button = Vytvořit obnovovací klíč k účtu
inline-recovery-key-setup-later-button = Udělám to později

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Skrýt heslo
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Zobrazit heslo
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Vaše heslo je aktuálně viditelné na obrazovce.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Vaše heslo je aktuálně skryté.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Vaše heslo je nyní viditelné na obrazovce.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Vaše heslo je nyní skryté.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Vyberte zemi
input-phone-number-enter-number = Zadejte telefonní číslo
input-phone-number-country-united-states = Spojené státy
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Odkaz pro obnovení je poškozen
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Odkaz pro potvrzení je poškozen
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Odkaz je poškozen
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Odkaz pro nahlášení je poškozený
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Adresa odkazu, na který jste klikli, nebyla kompletní, a mohla být poškozena například vaším e-mailovým klientem. Zkopírujte pečlivě celou adresu a zkuste to znovu.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Získat nový odkaz

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Pamatujete si své heslo?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Máte přístupový kód nebo si pamatujete heslo?
# link navigates to the sign in page
remember-password-signin-link = Přihlásit se

## Locale Toggle Component

locale-toggle-select-label = Vyberte jazyk
locale-toggle-browser-default = Předvolený jazyk prohlížeče
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Špatný požadavek
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Chybný požadavek

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Dokončete párování v aplikaci
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Zavřít tuto stránku
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Klepněte na <b>nabídku aplikace</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Přihlaste se</b>, a poté naskenujte kód
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Zjistit více

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Zvolte si silné heslo, které jste na jiných stránkách ještě nepoužívali. Ujistěte se, že splňuje bezpečnostní požadavky:
password-strength-short-instruction = Zvolte silné heslo:
password-strength-inline-min-length = Alespoň 8 znaků
password-strength-inline-not-email = Není vaše e-mailová adresa
password-strength-inline-not-common = Není běžně používané heslo
password-strength-inline-confirmed-must-match = Potvrzení odpovídá novému heslu
password-strength-inline-passwords-match = Hesla se shodují

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Váš telefon. Vaše pravidla.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Pokračujte tam, kde jste přestali, ať už jste kdekoli
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Vaše panely a další funkce – vše připraveno ve vašem telefonu
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Prohlížeč, kterému důvěřujete, přímo ve vašem telefonu
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Stejný { -brand-firefox }. Jiná obrazovka.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Vaše soukromí by tím nemělo končit
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Nechte si více svého prohlížení pro sebe
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Tvůj telefon by snesl trochu méně rušení
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Vezměte si s sebou klidnější způsob procházení webu
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Naskenujte tento kód a stáhněte si mobilní aplikaci
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR kód ke stažení mobilní aplikace { -brand-firefox }. Nasměrujte fotoaparát telefonu do pravého dolního rohu obrazovky a naskenujte jej.

## Notification Promo Banner component

account-recovery-notification-cta = Vytvořit
account-recovery-notification-header-value = Neztraťte svá data, pokud zapomenete své heslo
account-recovery-notification-header-description = Vytvořte si k účtu obnovovací klíč pro obnovení synchronizovaných dat v případě, že zapomenete své heslo.
recovery-phone-promo-cta = Přidat telefon pro obnovení
recovery-phone-promo-heading = Přidejte do svého účtu další ochranu pomocí telefonu pro obnovení
recovery-phone-promo-description = Nyní se můžete přihlásit pomocí jednorázového hesla přes SMS, pokud nemůžete použít svou aplikaci pro dvoufázové ověření.
recovery-phone-promo-info-link = Přečtěte si více o riziku pro obnovu a výměnu SIM
promo-banner-dismiss-button =
    .aria-label = Zavřít banner

## Ready component

ready-complete-set-up-instruction = Dokončete nastavení zadáním nového hesla na ostatní zařízeních s { -brand-firefox(case: "ins") }.
manage-your-account-button = Správa účtu
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Nyní můžete používat službu { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Nyní jste připraveni použít nastavení účtu
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Váš účet je dokončen!
ready-continue = Pokračovat
sign-in-complete-header = Přihlášení potvrzeno
sign-up-complete-header = Účet ověřen
primary-email-verified-header = Hlavní e-mailová adresa byla potvrzena
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Přihlášení potvrzeno
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Účet ověřen
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Hlavní e-mailová adresa byla potvrzena

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Místa pro uložení vašeho klíče:
flow-recovery-key-download-storage-ideas-folder-v2 = Složka na zabezpečeném zařízení
flow-recovery-key-download-storage-ideas-cloud = Důvěryhodné cloudové úložiště
flow-recovery-key-download-storage-ideas-print-v2 = Tištěná fyzická kopie
flow-recovery-key-download-storage-ideas-pwd-manager = Správce hesel

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Přidejte nápovědu, která vám pomůže najít klíč
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Tato nápověda by vám měla pomoci zapamatovat si, kam jste si uložili obnovovací klíč k účtu. Můžeme vám ji zobrazit v průběhu obnovy hesla a pomoci vám tak obnovit vaše data.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Zadejte nápovědu (volitelné)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Dokončit
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Nápověda musí mít méně než 255 znaků.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Nápověda nemůže obsahovat nebezpečné znaky Unicode. Povoleny jsou pouze písmena, číslice, interpunkční znaménka a symboly.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Varování
password-reset-chevron-expanded = Skrýt varování
password-reset-chevron-collapsed = Rozbalit varování
password-reset-warning-review-sign-in-options = Projděte si možnosti přihlášení, abyste si zachovali data prohlížeče
password-reset-warning-have-key = Máte k účtu obnovovací klíč?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Použijte tuto možnost k obnovení hesla a zachování údajů v prohlížeči
password-reset-warning-signed-in-device = Jste stále přihlášeni na jiném zařízení?
password-reset-warning-signed-in-device-description = Možná jsou k dispozici údaje z vašeho prohlížeče. Obnovte si heslo, a poté se na daném zařízení přihlaste, abyste obnovili a synchronizovali svá data.
password-reset-warning-restore-data-link = Zjistěte, jak obnovit data prohlížeče ze zařízení, na kterém jste přihlášeni
password-reset-warning-new-device = Používáte nové zařízení, ale nemáte přístup ke svým starým?
password-reset-warning-new-device-description = Po obnovení hesla nebudou na tomto zařízení k dispozici šifrovaná data prohlížeče uložená na serverech { -brand-firefox(case: "gen") }.

## Alert Bar

alert-bar-close-message = Zavřít zprávu

## User's avatar

avatar-your-avatar =
    .alt = Váš avatar
avatar-default-avatar =
    .alt = Výchozí avatar

##

bento-menu-title-3 = produkty { -brand-mozilla(case: "gen") }
bento-menu-tagline = Další produkty od { -brand-mozilla(case: "gen") }, které chrání vaše soukromí
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Prohlížeč { -brand-firefox } pro počítač
bento-menu-firefox-mobile = Prohlížeč { -brand-firefox } pro mobily
bento-menu-made-by-mozilla = Od { -brand-mozilla(case: "gen") }

## Connect another device promo

connect-another-fx-mobile = Získejte { -brand-firefox(case: "acc") } na mobil nebo tablet
connect-another-find-fx-mobile-2 = { -brand-firefox } najdete na { -google-play } a { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Stáhnout { -brand-firefox } z { -google-play }
connect-another-app-store-image-3 =
    .alt = Stáhnout { -brand-firefox } z { -app-store }

## Connected services section

cs-heading = Propojené služby
cs-description = Co vše používáte a kde jste přihlášeni.
cs-cannot-refresh = Nepodařilo se obnovit seznam propojených služeb.
cs-cannot-disconnect = Klient nebyl nalezen, nelze se odpojit
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Byli jste odhlášeni ze služby { $service }
cs-refresh-button =
    .title = Aktualizovat propojené služby
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Připojit zařízení
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Chybějící nebo duplicitní položky?
cs-disconnect-sync-heading = Odpojit od Syncu

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = Vaše data o prohlížení zůstanou v zařízení <span>{ $device }</span>, ale už nebudou synchronizována s vaším účtem.
cs-disconnect-sync-reason-3 = Jaký byl váš hlavní důvod pro odpojení zařízení <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Zařízení je:
cs-disconnect-sync-opt-suspicious = podezřelé
cs-disconnect-sync-opt-lost = ztracené nebo ukradené
cs-disconnect-sync-opt-old = staré nebo nahrazené
cs-disconnect-sync-opt-duplicate = duplicitní
cs-disconnect-sync-opt-not-say = Raději neupřesňovat

##

cs-disconnect-advice-confirm = Ok, rozumím
cs-disconnect-lost-advice-heading = Ztracené nebo ukradené zařízení bylo odpojeno
cs-disconnect-lost-advice-content-3 =
    Pokud bylo vaše zařízení ztraceno nebo ukradeno,
    pro zabezpečení vašich dat byste si měli změnit heslo svého { -product-mozilla-account(capitalization: "lower", case: "gen") }.
    Doporučujeme také u výrobce svého zařízení zjistit možnosti pro jeho vzdálené vymazání.
cs-disconnect-suspicious-advice-heading = Podezřelé zařízení bylo odpojeno
cs-disconnect-suspicious-advice-content-2 =
    Pokud je odpojované zařízení skutečně podezřejmé,
    pro zabezpečení vašich dat byste si měli změnit heslo svého { -product-mozilla-account(capitalization: "lower", case: "gen") }.
    Doporučujeme také změnit všechna hesla uložená ve { -brand-firefox(case: "loc") }, která najdete po zadání about:logins do adresního řádku.
cs-sign-out-button = Odhlásit se

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Vestavěná VPN aplikace { -brand-firefox }

## Data collection section

dc-heading = Sběr dat a jejich použití
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Prohlížeč { -brand-firefox }
dc-subheader-content-2 = Povolte { -product-mozilla-accounts(capitalization: "lower", case: "dat") } zasílat { -brand-mozilla(case: "dat") } technické údaje a údaje o interakcích
dc-subheader-ff-content = Pokud chcete zkontrolovat nebo aktualizovat nastavení odesílání technických údajů a údajů o interakcích prohlížečem { -brand-firefox }, otevřete nastavení { -brand-firefox } a přejděte do sekce Soukromí a zabezpečení.
dc-opt-out-success-2 = Sdílení dat bylo úspěšně zrušeno. { -product-mozilla-accounts } nebude { -brand-mozilla(case: "dat") } odesílat technické údaje a údaje o interakcích.
dc-opt-in-success-2 = Díky! Sdílení těchto dat nám pomáhá vylepšovat { -product-mozilla-accounts(capitalization: "lower", case: "acc") }.
dc-opt-in-out-error-2 = Při změně předvolby shromažďování dat došlo k problému
dc-learn-more = Zjistit více

## Synced data row

dc-subheader-synced-data = Synchronizované údaje
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Smazat synchronizovaná data uložená na serverech aplikace { -brand-mozilla }. Tímto automaticky nesmažete data na vašich zařízeních ani nevypnete synchronizaci. Pro správu toho, co se má synchronizovat na tomto zařízení, <accountSettingsLink>přejděte do Účtu a synchronizace</accountSettingsLink> v nastavení { -brand-firefox }.
dc-synced-data-delete-button = Smazat synchronizovaná data
drop-down-menu-title-2 = Nabídka { -product-mozilla-account(capitalization: "lower", case: "gen") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Přihlášen(a) jako
drop-down-menu-sign-out = Odhlásit se
drop-down-menu-sign-out-error-2 = Omlouváme se, odhlášení se nezdařilo

## Flow Container

flow-container-back = Zpět

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Krok 1 ze 2
delete-sync-data-confirm-pwd-heading = Z důvodu zabezpečení zadejte znovu své heslo
delete-sync-data-confirm-pwd-input-label = Zadání hesla
delete-sync-data-confirm-pwd-submit-button = Pokračovat

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Krok 2 ze 2
delete-sync-data-heading = Smazat synchronizovaná data?
delete-sync-data-content = Tímto smažete synchronizovaná data ze serverů aplikace { -brand-mozilla }, nikoliv ze svých zařízení. Pokud je synchronizace zapnutá, vaše data se budou synchronizovat zpět na servery aplikace { -brand-mozilla }. Synchronizace bude pokračovat všude, kde budete přihlášeni.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (toto zařízení)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Neznámé zařízení
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Odhlaste se pro ukončení synchronizace dat
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Odhlásit se
delete-sync-data-cancel = Zrušit
delete-sync-data-delete = Smazat
delete-sync-data-delete-and-sign-out = Smazat a odhlásit se

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Z důvodu zabezpečení zadejte znovu své heslo
flow-recovery-key-confirm-pwd-input-label = Zadání hesla
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Vytvořit obnovovací klíč k účtu
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Vytvořit nový obnovovací klíč k účtu

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Obnovovací klíč k účtu byl vytvořen — stáhněte si jej a uložte
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Tento klíč umožňuje obnovit data, pokud zapomenete heslo. Stáhněte si jej nyní a uložte na místo, které si budete pamatovat — později se na tuto stránku nebudete moci vrátit.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Pokračovat bez stahování

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Obnovovací klíč k účtu byl vytvořen

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Vytvořte si obnovovací klíč k účtu pro případ, když zapomenete své heslo
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Změna vašeho obnovovacího klíče k účtu
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Šifrujeme data prohlížení – hesla, záložky a další věci. Je to skvělé pro ochranu soukromí, ale znamená to, že pokud zapomenete heslo, můžete ztratit svá data.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Proto je vytvoření obnovovacího klíče k účtu tak důležité – svůj klíč můžete použít k obnovu svých dat.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Začít
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Zrušit

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Připojte se ke své ověřovací aplikaci
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocí libovolné ověřovací aplikace, např. Duo nebo Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR kód pro nastavení dvoufázového ověřování. Naskenujte ho, nebo zvolte „Nemůžete QR kód naskenovat?“
flow-setup-2fa-cant-scan-qr-button = Nemůžete QR kód naskenovat?
flow-setup-2fa-manual-key-heading = Zadejte kód ručně
flow-setup-2fa-manual-key-instruction = <strong>Krok 1:</strong> Zadejte tento kód do preferované ověřovací aplikace.
flow-setup-2fa-scan-qr-instead-button = Místo toho naskenovat QR kód?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Zjistit více o ověřovacích aplikacích
flow-setup-2fa-button = Pokračovat
flow-setup-2fa-step-2-instruction = <strong>Krok 2:</strong>Zadejte kód z vaší ověřovací aplikace.
flow-setup-2fa-input-label = Zadejte šestimístný kód
flow-setup-2fa-code-error = Neplatný nebo prošlý kód. Zkontrolujte údaj ve své ověřovací aplikaci a zkuste to znovu.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Vyberte způsob obnovení
flow-setup-2fa-backup-choice-description = Díky tomu se můžete přihlásit, pokud nemáte přístup ke svému mobilnímu zařízení nebo své ověřovací aplikaci.
flow-setup-2fa-backup-choice-phone-title = Telefon pro obnovení
flow-setup-2fa-backup-choice-phone-badge = Nejjednodušší
flow-setup-2fa-backup-choice-phone-info = Získejte obnovovací kód prostřednictvím textové zprávy. Momentálně dostupné v USA a Kanadě.
flow-setup-2fa-backup-choice-code-title = Záložní ověřovací kódy
flow-setup-2fa-backup-choice-code-badge = Nejbezpečnější
flow-setup-2fa-backup-choice-code-info = Vytvářejte a ukládejte jednorázové ověřovací kódy.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Další informace o riziku obnovení a výměně SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Zadejte záložní ověřovací kód
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Potvrďte uložení kódů zadáním jednoho z nich. Bez těchto kódů se možná nebudete moci přihlásit, pokud nemáte ověřovací aplikaci.
flow-setup-2fa-backup-code-confirm-code-input = Zadejte 10místný kód
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Dokončit

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Uložit záložní ověřovací kódy
flow-setup-2fa-backup-code-dl-save-these-codes = Uložte si je na místo, které si budete pamatovat. Pokud nemáte přístup ke své ověřovací aplikaci, budete muset při přihlašování jeden z nich zadat.
flow-setup-2fa-backup-code-dl-button-continue = Pokračovat

##

flow-setup-2fa-inline-complete-success-banner = Dvoufázové ověřování je zapnuto
flow-setup-2fa-inline-complete-success-banner-description = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí nového dvoufázového ověření.
flow-setup-2fa-inline-complete-backup-code = Záložní ověřovací kódy
flow-setup-2fa-inline-complete-backup-phone = Telefon pro obnovení
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Zbývá { $count } kód
        [few] Zbývají { $count } kódy
       *[other] Zbývá { $count } kódů
    }
flow-setup-2fa-inline-complete-backup-code-description = Toto je nejbezpečnější způsob obnovení, pokud se nemůžete přihlásit pomocí svého mobilního zařízení nebo své ověřovací aplikace.
flow-setup-2fa-inline-complete-backup-phone-description = Toto je nejjednodušší způsob obnovení, pokud se nemůžete přihlásit pomocí své ověřovací aplikace.
flow-setup-2fa-inline-complete-learn-more-link = Jak tato funkce chrání váš účet
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Pokračovat do služby { $serviceName }
flow-setup-2fa-prompt-heading = Nastavení dvoufázového ověřování
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } vyžaduje, abyste si nastavili dvoufázové ověřování, aby byl váš účet v bezpečí.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Přihlášení pomocí klíče bylo úspěšné
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = Služba { $serviceName } také vyžaduje dvoufázové ověření pro váš { -product-mozilla-account(capitalization: "lower", case: "acc") }. Po dokončení nastavení už ho nebudete potřebovat, když se přihlásíte pomocí přístupového klíče.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Pro pokračování můžete použít kteroukoliv z <authenticationAppsLink>těchto ověřovacích aplikací</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Pokračovat

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Zadejte ověřovací kód
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Na číslo <span>{ $phoneNumber }</span> byl odeslán šestimístný kód jako textová zpráva. Tento kód vyprší po 5 minutách.
flow-setup-phone-confirm-code-input-label = Zadejte šestimístný kód
flow-setup-phone-confirm-code-button = Potvrdit
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Platnost kódu vypršela?
flow-setup-phone-confirm-code-resend-code-button = Znovu odeslat kód
flow-setup-phone-confirm-code-resend-code-success = Kód byl odeslán
flow-setup-phone-confirm-code-success-message-v2 = Telefon pro obnovení byl přidán
flow-change-phone-confirm-code-success-message = Telefon pro obnovení se změnil
flow-setup-phone-submit-number-heading = Ověřte své telefonní číslo
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = { -brand-mozilla } vám zašle textovou zprávu s kódem pro ověření vašeho čísla. Tento kód s nikým nesdílejte.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Telefon pro obnovení je k dispozici pouze ve Spojených státech a Kanadě. VoIP čísla a telefonní masky se nedoporučují.
flow-setup-phone-submit-number-legal = Poskytnutím vašeho telefonního čísla souhlasíte s jeho uložením, abychom vám mohli posílat textové zprávy pouze pro ověření účtu. Mohou být účtovány poplatky za zprávy a data.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Zaslat kód

## HeaderLockup component, the header in account settings

header-menu-open = Zavřít nabídku
header-menu-closed = Nabídka navigace na webu
header-back-to-top-link =
    .title = Zpět nahoru
header-back-to-settings-link =
    .title = Zpět na nastavení { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Nápověda

## Linked Accounts section

la-heading = Propojené účty
la-description = Máte autorizovaný přístup k následujícím účtům.
la-unlink-button = Odpojit
la-unlink-account-button = Odpojit
la-set-password-button = Nastavení hesla
la-unlink-heading = Odpojit od účtu třetí strany
la-unlink-content-3 = Opravdu chcete odpojit svůj účet? Jeho odpojení vás automaticky neodhlásí z vašich propojených služeb. K tomu je třeba se odhlásit ručně v sekci Propojené služby.
la-unlink-content-4 = Před odpojením účtu je nutné nastavit heslo. Bez hesla byste se po odpojení účtu neměli moci jak přihlásit.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Zavřít
modal-cancel-button = Zrušit
modal-default-confirm-button = Potvrdit

## ModalMfaProtected

modal-mfa-protected-title = Zadejte potvrzovací kód
modal-mfa-protected-subtitle = Pomozte nám ujistit se, že jste to vy, kdo mění informace o vašem účtu.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Vložte kód, který vám byl během { $expirationTime } minuty zaslán na adresu <email>{ $email }</email>.
        [few] Vložte kód, který vám byl během { $expirationTime } minut zaslán na adresu <email>{ $email }</email>.
       *[other] Vložte kód, který vám byl během { $expirationTime } minut zaslán na adresu <email>{ $email }</email>.
    }
modal-mfa-protected-input-label = Zadejte šestimístný kód
modal-mfa-protected-cancel-button = Zrušit
modal-mfa-protected-confirm-button = Potvrdit
modal-mfa-protected-code-expired = Platnost kódu vypršela?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Zaslat e-mailem nový kód.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Čas na vašem zařízení není nastaven správně. Upravte datum a čas a zkuste to znovu.

## Modal Verify Session

mvs-verify-your-email-2 = Potvrďte svou e-mailovou adresu
mvs-enter-verification-code-2 = Zadejte potvrzovací kód
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Vložte prosím během 5 minut potvrzovací kód, který vám byl zaslán na <email>{ $email }</email>.
msv-cancel-button = Zrušit
msv-submit-button-2 = Potvrdit

## Settings Nav

nav-settings = Nastavení
nav-profile = Profil
nav-security = Zabezpečení
nav-connected-services = Propojené služby
nav-data-collection = Sběr dat a jejich použití
nav-paid-subs = Předplatné
nav-email-prefs = Předvolby e-mailu

## Page2faChange

page-2fa-change-title = Změnit dvoufázové ověřování
page-2fa-change-success = Dvoufázové ověřování bylo aktualizováno
page-2fa-change-success-additional-message = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí nového dvoufázového ověření.
page-2fa-change-totpinfo-error = Při výměně vaší aplikace pro dvoufázové ověřování nastala chyba. Zkuste to znovu později.
page-2fa-change-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocí libovolné aplikace, jako je Duo nebo Google Authenticator. Tím se vytvoří nové připojení a všechna stará připojení přestanou fungovat.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Záložní ověřovací kódy
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Při výměně záložních ověřovacích kódů se vyskytl problém
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Při vytváření záložních ověřovacích kódů se vyskytl problém
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Záložní ověřovací kódy byly aktualizovány
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Záložní ověřovací kódy byly vytvořeny
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Uložte si je na místo, které si budete pamatovat. Vaše staré kódy budou nahrazeny po dokončení dalšího kroku.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Potvrďte uložení kódů zadáním jednoho z nich. Vaše staré záložní ověřovací kódy budou po dokončení tohoto kroku deaktivovány.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Nesprávný záložní ověřovací kód

## Page2faSetup

page-2fa-setup-title = Dvoufázové ověřování
page-2fa-setup-totpinfo-error = Při nastavování dvoufázového ověřování došlo k chybě. Zkuste to znovu později.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Tento kód není správný. Zkuste to znovu.
page-2fa-setup-success = Bylo povoleno dvoufázové ověřování
page-2fa-setup-success-additional-message = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí dvoufázového ověření.

## Avatar change page

avatar-page-title =
    .title = Profilový obrázek
avatar-page-add-photo = Přidat fotografii
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Pořídit fotografii
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Odstranit fotografii
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Znovu pořídit fotografii
avatar-page-cancel-button = Zrušit
avatar-page-save-button = Uložit
avatar-page-saving-button = Ukládání…
avatar-page-zoom-out-button =
    .title = Zmenšit
avatar-page-zoom-in-button =
    .title = Zvětšit
avatar-page-rotate-button =
    .title = Otočit
avatar-page-camera-error = Nepodařilo se inicializovat fotoaparát
avatar-page-new-avatar =
    .alt = nový profilový obrázek
avatar-page-file-upload-error-3 = Váš profilový obrázek se nepodařilo nahrát
avatar-page-delete-error-3 = Váš profilový obrázek se nepodařilo smazat
avatar-page-image-too-large-error-2 = Obrázek je pro nahrání příliš velký

## Password change page

pw-change-header =
    .title = Změna hesla
pw-8-chars = Alespoň 8 znaků
pw-not-email = Není vaše e-mailová adresa
pw-change-must-match = odpovídá potvrzení
pw-commonly-used = Není běžně používané heslo
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Nepřepoužívejte stejné heslo a přečtěte si další tipy pro <linkExternal>vytváření silných hesel</linkExternal>.
pw-change-cancel-button = Zrušit
pw-change-save-button = Uložit
pw-change-forgot-password-link = Zapomněli jste heslo?
pw-change-current-password =
    .label = Zadejte stávající heslo
pw-change-new-password =
    .label = Zadejte nové heslo
pw-change-confirm-password =
    .label = Potvrďte nové heslo
pw-change-success-alert-2 = Heslo změněno

## Password create page

pw-create-header =
    .title = Vytvoření hesla
pw-create-success-alert-2 = Heslo nastaveno
pw-create-error-2 = Vaše heslo se nepodařilo nastavit

## Delete account page

delete-account-header =
    .title = Smazat účet
delete-account-step-1-2 = Krok 1 ze 2
delete-account-step-2-2 = Krok 2 ze 2
delete-account-confirm-title-4 = Možná jste svůj { -product-mozilla-account(capitalization: "lower", case: "acc") }  připojili k jednomu nebo více z následujících produktů nebo služeb od { -brand-mozilla(case: "gen") }, které vám zajišťují bezpečnost a produktivitu na webu:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synchronizují se údaje { -brand-firefox(case: "gen") }
delete-account-product-firefox-addons = Doplňky { -brand-firefox(case: "gen") }
delete-account-acknowledge = Potvrďte prosím, že berete na vědomí, že smazáním svého účtu:
delete-account-chk-box-1-v4 =
    .label = Veškeré placené předplatné, které máte, bude zrušeno.
delete-account-chk-box-2 =
    .label = V produktech { -brand-mozilla(case: "gen") } můžete přijít o uložené informace a funkce
delete-account-chk-box-3 =
    .label = Opětovná aktivace pomocí tohoto e-mailu nemusí obnovit vaše uložené informace
delete-account-chk-box-4 =
    .label = Všechna rozšíření a vzhledy vámi zveřejněná na serveru addons.mozilla.org budou smazána
delete-account-continue-button = Pokračovat
delete-account-delete-button-passwordless = Smazat účet
delete-account-password-input =
    .label = Zadejte heslo
delete-account-cancel-button = Zrušit
delete-account-delete-button-2 = Smazat

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Smazat synchronizovaná data
delete-sync-data-back-button-title = Zpět do nastavení
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Data se budou zpětně synchronizovat všude, kde jste ještě přihlášeni.
delete-sync-data-error = Nemohli jsme smazat vaše synchronizovaná data ze serverů aplikace { -brand-mozilla }. Zkuste to znovu později.
delete-sync-data-sign-out-error = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Odhlášení z některých zařízení se nezdařilo. Zkuste to znovu později.

## Display name page

display-name-page-title =
    .title = Zobrazované jméno
display-name-input =
    .label = Zadejte zobrazované jméno
submit-display-name = Uložit
cancel-display-name = Zrušit
display-name-update-error-2 = Vaši zobrazované jméno se nepodařilo změnit
display-name-success-alert-2 = Zobrazované jméno aktualizováno

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Vytváření přístupového klíče…
page-passkey-add-follow-prompts = Postupujte podle pokynů na vašem zařízení.
page-passkey-add-cancel = Zrušit

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Přístupový klíč byl vytvořen
page-passkey-add-error-system-v2 = Při vytváření vašeho přístupového klíče se vyskytl problém. Zkuste to znovu později.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Nedávná aktivita účtu
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Zobrazit více
recent-activity-account-create-v2 = Účet vytvořen
recent-activity-account-disable-v2 = Účet deaktivován
recent-activity-account-enable-v2 = Účet povolen
recent-activity-account-login-v2 = Přihlašování pomocí účtu
recent-activity-account-reset-v2 = Spuštěno obnovení hesla
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-maily o nedoručení vymazány
recent-activity-account-login-failure = Pokus o přihlášení selhal
recent-activity-account-two-factor-added = Povoleno dvoufázové ověřování.
recent-activity-account-two-factor-requested = Vyžaduje se dvoufázové ověření
recent-activity-account-two-factor-failure = Dvoufázové ověření selhalo
recent-activity-account-two-factor-success = Dvoufázové ověření bylo úspěšné
recent-activity-account-two-factor-removed = Dvoufázové ověřování zrušeno
recent-activity-account-password-reset-requested = Vyžádáno obnovení hesla u účtu
recent-activity-account-password-reset-success = Obnovení hesla u účtu bylo úspěšné
recent-activity-account-recovery-key-added = Povolen obnovovací klíč k účtu
recent-activity-account-recovery-key-verification-failure = Ověření pomocí obnovovacího klíče selhalo
recent-activity-account-recovery-key-verification-success = Ověření obnovovacího klíče k účtu bylo úspěšné
recent-activity-account-recovery-key-removed = Odstraněn obnovovací klíč k účtu
recent-activity-account-password-added = Nastaveno nové heslo
recent-activity-account-password-changed = Heslo změněno
recent-activity-account-secondary-email-added = Přidán záložní e-mail
recent-activity-account-secondary-email-removed = Odebrán záložní e-mail
recent-activity-account-emails-swapped = Prohozen hlavní a záložní e-mail
recent-activity-session-destroy = Odhlášení z relace
recent-activity-account-recovery-phone-send-code = Obnovovací kód na telefonu byl odeslán
recent-activity-account-recovery-phone-setup-complete = Nastavení telefonu pro obnovení bylo dokončeno
recent-activity-account-recovery-phone-signin-complete = Přihlášení pomocí telefonního čísla pro obnovení bylo dokončeno
recent-activity-account-recovery-phone-signin-failed = Přihlášení pomocí telefonního čísla pro obnovení selhalo
recent-activity-account-recovery-phone-removed = Telefon pro obnovení byl odebrán
recent-activity-account-recovery-codes-replaced = Obnovovací kódy byly nahrazeny
recent-activity-account-recovery-codes-created = Obnovovací kódy byly vytvořeny
recent-activity-account-recovery-codes-signin-complete = Přihlášení pomocí obnovovacích kódů bylo dokončeno
recent-activity-password-reset-otp-sent = Potvrzovací kód pro obnovu hesla byl odeslán
recent-activity-password-reset-otp-verified = Potvrzovací kód pro obnovení hesla byl ověřen
recent-activity-must-reset-password = Je vyžadována obnova hesla
recent-activity-account-recovery-phone-replace-complete = Telefon pro obnovení vyměněn
recent-activity-account-recovery-phone-replace-failure = Náhrada telefonu pro obnovení se nezdařila
recent-activity-account-two-factor-replace-success = Dvoufázové ověřování bylo nahrazeno
recent-activity-account-two-factor-replace-failure = Nahrazení dvoufázového ověřování se nezdařilo
recent-activity-account-recovery-phone-setup-failed = Nastavení telefonu pro obnovení se nezdařilo
recent-activity-account-recovery-phone-reset-password-complete = Obnovení hesla pomocí záložního telefonního čísla bylo dokončeno
recent-activity-account-recovery-phone-reset-password-failed = Obnovení hesla pomocí záložního telefonního čísla se nezdařilo
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Žádost o schválení změny účtu
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Změna účtu byla schválena
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorizace změny účtu selhala
recent-activity-account-passkey-registration-success = Přístupový klíč byl přidán
recent-activity-account-passkey-registration-failure = Registrace přístupového klíče selhala
recent-activity-account-passkey-removed = Přístupový klíč byl odebrán
recent-activity-account-passkey-authentication-success = Přihlášení pomocí přístupového klíče bylo dokončeno
recent-activity-account-passkey-authentication-failure = Přihlášení pomocí přístupového klíče selhalo
recent-activity-account-passwordless-login-otp-sent = Byl odeslán kód pro přihlášení bez hesla
recent-activity-account-passwordless-login-otp-failed = Selhal kód pro přihlášení bez hesla
recent-activity-account-passwordless-login-otp-verified = Ověřen kód pro přihlášení bez hesla
recent-activity-account-passwordless-registration-complete = Registrace účtu bez hesla byla dokončena
recent-activity-account-recovery-codes-set = Obnovovací kódy jsou nastaveny
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Přístupový klíč byl povolen pro synchronizaci
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Nastavení synchronizace s přístupovým klíčem selhalo
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Přístup k synchronizaci pomocí přístupového klíče byl odstraněn
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Odstranění přístupu k synchronizaci pomocí přístupového klíče se nezdařilo
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Po resetování hesla byl zrušen přístup k synchronizaci pomocí přístupového klíče
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Jiná aktivita u účtu

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Obnovovací klíč k účtu
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Zpět do nastavení

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Odebrat telefonní číslo pro obnovení
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Tímto odstraníte <strong>{ $formattedFullPhoneNumber }</strong> jako své telefonní číslo pro obnovení.
settings-recovery-phone-remove-recommend = Tuto metodu doporučujeme ponechat, protože je jednodušší než ukládání záložních ověřovacích kódů.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Pokud ji smažete, ujistěte se, že máte uložené záložní ověřovací kódy. <linkExternal>Porovnání metod obnovení</linkExternal>
settings-recovery-phone-remove-button = Odebrat telefonní číslo
settings-recovery-phone-remove-cancel = Zrušit
settings-recovery-phone-remove-success = Telefon pro obnovení byl odebrán

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Přidat telefon pro obnovení
page-change-recovery-phone = Změna telefonu pro obnovení
page-setup-recovery-phone-back-button-title = Zpět na nastavení
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Změna telefonního čísla

## Add secondary email page

add-secondary-email-step-1 = Krok 1 ze 2
add-secondary-email-error-2 = Při vytvoření tohoto e-mailu došlo k chybě
add-secondary-email-page-title =
    .title = Záložní e-mailová adresa
add-secondary-email-enter-address =
    .label = Zadejte e-mailovou adresu
add-secondary-email-cancel-button = Zrušit
add-secondary-email-save-button = Uložit
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-mailové masky nelze použít jako záložní e-mailovou adresu

## Verify secondary email page

add-secondary-email-step-2 = Krok 2 ze 2
verify-secondary-email-page-title =
    .title = Záložní e-mailová adresa
verify-secondary-email-verification-code-2 =
    .label = Zadejte potvrzovací kód
verify-secondary-email-cancel-button = Zrušit
verify-secondary-email-verify-button-2 = Potvrdit
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Zadejte prosím potvrzovací kód, který bude během 5 minut doručen na adresu <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = Adresa { $email } úspěšně přidána
verify-secondary-email-resend-code-button = Znovu odeslat potvrzovací kód

##

# Link to delete account on main Settings page
delete-account-link = Smazat účet
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Přihlášení bylo úspěšné. Váš { -product-mozilla-account(capitalization: "lower") } a jeho údaje zůstanou aktivní.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Zjistěte, kde jsou vaše soukromé informace vystaveny, a převezměte kontrolu
# Links out to the Monitor site
product-promo-monitor-cta = Zkontrolovat
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Objevte další úroveň anonymního prohlížení a ochrany.
# Links out to the VPN site
product-promo-vpn-cta = Získejte { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Obrázek
profile-display-name =
    .header = Zobrazované jméno
profile-primary-email =
    .header = Hlavní e-mailová adresa

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Krok { $currentStep } z { $numberOfSteps }.

## Security section of Setting

security-heading = Zabezpečení
security-password =
    .header = Heslo
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Vytvořeno { $date }
security-not-set = Nenastaveno
security-action-create = Vytvořit
security-set-password = Pro synchronizaci a některé bezpečnostní funkce vašeho účtu si nastavte heslo.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Zobrazit nedávnou aktivitu u účtu
signout-sync-header = Relace vypršela
signout-sync-session-expired = Omlouváme se, něco se pokazilo. Odhlaste se prosím z nabídky prohlížeče a zkuste to znovu.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Relace vypršela

## SubRow component

tfa-row-backup-codes-title = Záložní ověřovací kódy
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Žádné kódy nejsou k dispozici
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Zbývá { $numCodesAvailable } kód
        [few] Zbývající kódy: { $numCodesAvailable }
       *[other] Zbývající kódy: { $numCodesAvailable }
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Vytvořit nové kódy
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Přidat
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Pokud nemůžete použít mobilní zařízení nebo ověřovací aplikaci, je to nejbezpečnější způsob obnovy.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefon pro obnovení
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nebylo přidáno žádné telefonní číslo
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Změnit
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Přidat
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Odebrat
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Odebrat telefon pro obnovení
tfa-row-backup-phone-delete-restriction-v2 = Pokud chcete odebrat telefon pro obnovení, přidejte nejprve záložní ověřovací kódy nebo vypněte dvoufázové ověřování, abyste se vyhnuli zablokování účtu.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Jedná se o nejjednodušší způsob obnovení, pokud nemůžete použít ověřovací aplikaci.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Další informace o riziku při výměně karty SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Vytvořeno: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Naposledy použito: { $lastUsedDate }
passkey-sub-row-delete-title = Smazat přístupový klíč
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Smazat { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Odebrat
passkey-delete-modal-heading = Smazat přístupový klíč?
passkey-delete-modal-content-v3 = Tento přístupový klíč bude z vašeho účtu odebrán. Poté se budete muset přihlásit pomocí hesla, jiného přístupového klíče nebo propojeného účtu.
passkey-delete-modal-cancel-button = Zrušit
passkey-delete-modal-confirm-button = Smazat přístupový klíč
passkey-delete-success = Přístupový klíč byl smazán
passkey-delete-error = Váš přístupový kód se nepodařilo smazat. Zkuste to znovu za několik minut.
passkey-sub-row-rename-title = Přejmenovat přístupový klíč
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Přejmenovat { $nickname }
passkey-rename-modal-heading = Přejmenovat přístupový klíč
passkey-rename-modal-description = Zadejte nový název pro tento přístupový klíč.
passkey-rename-input-label = Název přístupového klíče
passkey-rename-save-button = Uložit
passkey-rename-cancel-button = Zrušit
passkey-rename-error-empty = Zadejte název pro tento přístupový klíč
passkey-rename-error-too-long = Název musí obsahovat méně než 256 znaků.
passkey-rename-error-invalid = Jsou povolena pouze písmena, čísla, interpunkční znaménka a symboly.
passkey-rename-error-duplicate = Přístupový klíč s tímto názvem už existuje
passkey-rename-success = Přístupový klíč byl přejmenován
passkey-rename-error = Při přejmenování vašeho přístupového klíče došlo k problému. Zkuste to znovu za pár minut.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Vypnout
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Zapnout
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Odesílá se…
switch-is-on = zapnuto
switch-is-off = vypnuto

## Sub-section row Defaults

row-defaults-action-add = Přidat
row-defaults-action-change = Změnit
row-defaults-action-disable = Zakázat
row-defaults-status = Žádné

## UnitRowPasskey

passkey-row-header = Přístupové klíče
passkey-row-enabled = Povolený
passkey-row-not-set = Nenastavený
passkey-row-action-create = Vytvořit
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Vytvořit přístupový klíč
passkey-row-description = Usnadněte si přihlašování a přihlaste se do svého účtu pomocí svého telefonu nebo jiného podporovaného zařízení.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Zjistit více
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Už jste použili { $count } přístupový klíč. Smažte přístupový klíč, pokud chcete vytvořit nový.
        [few] Už jste použili všech { $count } přístupových klíčů. Smažte přístupový klíč, pokud chcete vytvořit nový.
       *[other] Už jste použili všech { $count } přístupových klíčů. Smažte přístupový klíč, pokud chcete vytvořit nový.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Dosáhli jste maximálního počtu přístupových klíčů.

## Account recovery key sub-section on main Settings page

rk-header-1 = Obnovovací klíč k účtu
rk-enabled = Povoleno
rk-not-set = Není nastaven
rk-action-create = Vytvořit
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Změnit
rk-action-remove = Odebrat
rk-key-removed-2 = Obnovovací klíč k účtu byl odstraněn
rk-cannot-remove-key = Obnovovací klíč k vašemu účtu se nepodařilo odebrat.
rk-refresh-key-1 = Aktualizovat obnovovací klíč k účtu
rk-content-explain = Získejte přístup ke svým datům, pokud zapomenete své heslo.
rk-cannot-verify-session-4 = Omlouváme se, nastal problém s potvrzením vaší relace
rk-remove-modal-heading-1 = Odebrat obnovovací klíč k účtu?
rk-remove-modal-content-1 = Pokud obnovíte své heslo, nebudete už moci pro přístup ke svým datům použít svůj obnovovací klíč k účtu. Tuto akci nelze vzít zpět.
rk-remove-error-2 = Obnovovací klíč k vašemu účtu se nepodařilo odebrat
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Smazat obnovovací klíč k účtu

## Secondary email sub-section on main Settings page

se-heading = Záložní e-mailová adresa
    .header = Záložní e-mailová adresa
se-cannot-refresh-email = Obnovení tohoto e-mailu se nezdařilo.
se-cannot-resend-code-3 = Potvrzovací kód se nepodařilo znovu odeslat
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = Adresa je { $email } nyní nastavena jako vaše hlavní
se-set-primary-error-2 = Nepodařilo se změnit vaši hlavní e-mailovou adresu
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = Adresa { $email } byla odebrána
se-delete-email-error-2 = Tuto e-mailovou adresu se nepodařilo odebrat
se-verify-session-3 = Pro provedení této akce je potřeba potvrdit vaši stávající relaci
se-verify-session-error-3 = Omlouváme se, nastal problém s potvrzením vaší relace
# Button to remove the secondary email
se-remove-email =
    .title = Odebrat e-mail
# Button to refresh secondary email status
se-refresh-email =
    .title = Obnovit e-mail
se-unverified-2 = nepotvrzeno
se-resend-code-2 =
    Je nutné potvrzení. Pokud jste potvrzovací kód nenašli v doručené ani nevyžádané
    poště, můžete ho nechat <button>znovu odeslat</button>.
# Button to make secondary email the primary
se-make-primary = Nastavit jako hlavní
se-default-content = Získejte přístup do svého účtu, pokud se vám nepodaří přihlásit svým hlavním e-mailem.
se-content-note-1 = Poznámka: záložní e-mailová adresa neumožní obnovit vaše informace — na to budete potřebovat <a>obnovovací klíč k účtu</a>.
# Default value for the secondary email
se-secondary-email-none = Žádná

## Two Step Auth sub-section on Settings main page

tfa-row-header = Dvoufázové ověřování
tfa-row-enabled = Povoleno
tfa-row-disabled-status = Zakázáno
tfa-row-action-add = Přidat
tfa-row-action-disable = Vypnout
tfa-row-action-change = Změnit
tfa-row-button-refresh =
    .title = Obnovit nastavení dvoufázového ověřování
tfa-row-cannot-refresh = Nepodařilo se obnovit nastavení dvoufázového ověřování.
tfa-row-enabled-description = Váš účet je chráněn dvoufázovým ověřováním. Při přihlašování se do účtu { -product-mozilla-account } musíte zadat jednorázový přístupový kód z ověřovací aplikace.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Jak to chrání váš účet
tfa-row-disabled-description-v2 = Pomozte zabezpečit svůj účet pomocí ověřovací aplikace třetí strany jakožto druhého kroku přihlášení.
tfa-row-cannot-verify-session-4 = Omlouváme se, nastal problém s potvrzením vaší relace
tfa-row-disable-modal-heading = Vypnout dvoufázové ověřování?
tfa-row-disable-modal-confirm = Vypnout
tfa-row-disable-modal-explain-1 =
    Tuto akci nelze vzít zpět. Máte také možnost
    <linkExternal>své záložní ověřovací kódy vyměnit</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Dvoufázové ověřování je vypnuto
tfa-row-cannot-disable-2 = Dvoufázové ověřování se nepodařilo vypnout
tfa-row-verify-session-info = Pro nastavení dvoufázového ověřování je potřeba potvrdit svou aktuální relaci

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Pokračováním souhlasíte s následujícím:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Podmínky poskytování služby</termsLink> a <privacyLink>Oznámení o ochraně osobních údajů</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Podmínky poskytování služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Oznámení o ochraně osobních údajů</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Pokračováním vyjadřujete souhlas s <mozillaAccountsTos>Podmínkami poskytování služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Oznámením o ochraně osobních údajů</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Nebo
continue-with-google-button = Pokračovat pomocí { -brand-google }
continue-with-apple-button = Pokračovat pomocí { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Neznámý účet
auth-error-103 = Nesprávné heslo
auth-error-105-2 = Špatný potvrzovací kód
auth-error-110 = Neplatný token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Vyčerpali jste příliš mnoho pokusů. Prosím zkuste to znovu později.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Vyčerpali jste příliš mnoho pokusů. Zkuste to znovu { $retryAfter }.
auth-error-125 = Z bezpečnostních důvodů byl požadavek zablokován
auth-error-129-2 = Vložili jste neplatné telefonní číslo. Zkontrolujte ho a zkuste to znovu.
auth-error-138-2 = Nepotvrzená relace
auth-error-139 = Záložní e-mailová adresa musí být jiná než adresa účtu
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Tento e-mail je rezervován jiným účtem. Zkuste to znovu později nebo použijte jinou e-mailovou adresu.
auth-error-155 = TOTP token nenalezen
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Záložní ověřovací kód nebyl nalezen
auth-error-159 = Neplatný obnovovací klíč k účtu
auth-error-183-2 = Neplatný nebo starý potvrzovací kód
auth-error-202 = Funkce není povolena
auth-error-203 = Systém je nedostupný, zkuste to znovu později
auth-error-206 = Nepodařilo se vytvořit heslo, heslo je již nastaveno
auth-error-214 = Telefonní číslo pro obnovení už existuje
auth-error-215 = Telefonní číslo pro obnovení neexistuje
auth-error-216 = Dosažen limit textových zpráv
auth-error-218 = Telefon pro obnovení nelze odebrat. Chybí záložní ověřovací kódy.
auth-error-219 = K tomuto telefonnímu číslu je již zaregistrováno příliš mnoho účtů. Zkuste prosím jiné číslo.
auth-error-224 = Přístupový klíč nebyl nalezen
auth-error-225 = Přístupový klíč je již zaregistrován
auth-error-226 = Dosažen limit přístupových klíčů
auth-error-227 = Ověření přístupovým klíčem selhalo
auth-error-228 = Registrace přístupového klíče selhala
auth-error-233 = Chcete-li vytvořit přístupový klíč, nastavte na svém zařízení nebo bezpečnostním klíči zámek obrazovky, PIN, otisk prstu nebo rozpoznávání obličeje. Poté to zkuste znovu.
auth-error-238 = Ověření pomocí přístupového klíče se nezdařilo
auth-error-239 = Je nám líto, ale váš účet se nepodařilo smazat. Zkuste to znovu nebo kontaktujte podporu, pokud problém přetrvává.
auth-error-240 = Tento účet byl deaktivován
auth-error-999 = Neočekávaná chyba
auth-error-1001 = Pokus o přihlášení zrušen
auth-error-1002 = Relace vypršela. Pro pokračování se přihlaste.
auth-error-1003 = Místní úložiště nebo cookies jsou stále zakázány
auth-error-1008 = Vaše staré a nové heslo nesmí být stejné
auth-error-1010 = Je požadováno platné heslo
auth-error-1011 = Je požadován platný e-mail
auth-error-1018 = Váš potvrzovací e-mail byl právě vrácen. Nesprávně zadaný e-mail?
auth-error-1020 = Chybně zadaný e-mail? firefox.com není platná e-mailová služba
auth-error-1031 = Pro registraci musíte zadat svůj věk
auth-error-1032 = Pro registraci musíte zadat platný věk
auth-error-1054 = Neplatný kód pro dvoufázové ověření
auth-error-1056 = Neplatný záložní ověřovací kód
auth-error-1062 = Neplatné přesměrování
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Chybně zadaný e-mail? { $domain } není platná e-mailová služba
auth-error-1066 = E-mailové masky nelze použít k vytvoření účtu.
auth-error-1067 = Chybně zadaný e-mail?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Číslo končící na { $lastFourPhoneNumber }
oauth-error-1000 = Nastala nespecifikovaná chyba. Zavřete prosím tento panel a zkuste to znovu.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Nastavení přístupového klíče selhalo nebo je nedostupné. Zkuste to znovu nebo zvolte jiný způsob.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Nastavení přístupového klíče není u tohoto zařízení k dispozici. Zařízení je buď již zaregistrováno, nebo byl proces nastavení zrušen.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Nastavení přístupového klíče bylo zrušeno. Zkuste to znovu.
passkey-registration-canceled-v2 = Nastavení přístupového klíče vypršelo nebo bylo zrušeno.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Zjistit více
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Váš prohlížeč nebo zařízení nepodporuje přístupové klíče.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Zjistit více
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Nastavení přístupového klíče se nepodařilo dokončit. Zkuste jinou metodu nebo jiné zařízení.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Zjistit více
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Přístupové klíče na této stránce nelze nastavit. Použijte zabezpečený server a zkuste to znovu.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Tento přístupový klíč je již zaregistrován. Použijte jej k přihlášení nebo přidejte jiný přístupový klíč.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nepodařilo se nám přistoupit k ověřovacímu modulu. Zkuste to znovu nebo zvolte jiný způsob.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Nastavení přístupového klíče není na tomto zařízení dostupné. Zkuste jinou metodu nebo zařízení.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Nastavení přístupového klíče selhalo. Zkuste to znovu nebo zvolte jiný způsob.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Přihlášení pomocí přístupového klíče se nezdařilo
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Zkuste to znovu nebo použijte jinou možnost přihlášení.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Jak používat přístupové klíče
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Přihlášení pomocí přístupového klíče selhalo nebo je nedostupné. Zkuste to znovu nebo zvolte jiný způsob.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Nastavení přístupového klíče není u tohoto zařízení k dispozici. Zkuste to prosím znovu nebo zvolte jinou metodu.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Vypršel časový limit požadavku na přístupový klíč. Zkuste to prosím znovu.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Vypršela časová lhůta pro přihlášení pomocí přístupového klíče. Zkuste to znovu.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Váš prohlížeč nebo zařízení nepodporuje přístupové klíče.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Na této stránce nelze použít přístupové klíče. Zkontrolujte, zda jste na správné zabezpečené stránce, a zkuste to znovu.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = S vaším přístupovým klíčem se něco pokazilo. Zkuste to znovu nebo použijte jinou metodu přihlášení.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nepodařilo se nám přistoupit k ověřovacímu modulu. Zkuste to znovu nebo použijte jinou metodu přihlášení.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Něco se pokazilo. Zkuste to znovu nebo zvolte jiný způsob přihlášení.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Přístupový klíč nebyl rozpoznán. Použije jinou metodu přihlášení.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Jste přihlášen(a) do { -brand-firefox(case: "gen") }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-mail potvrzen
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Přihlášení potvrzeno
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Pro dokončení nastavení se přihlaste do { -brand-firefox(case: "gen") }
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Přihlásit se
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Potřebujete přidat zařízení? Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } na jiném zařízení
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } na jiném zařízení
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Chcete mít své panely, záložky a hesla na dalším zařízení?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Připojte další zařízení
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Teď ne
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } pro Android
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } pro iOS
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Připojení dalšího zařízení

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Je vyžadováno místní úložiště a cookies
cookies-disabled-enable-prompt-2 = Abyste mohli používat { -product-mozilla-account(capitalization: "lower", case: "acc") }, povolte prosím cookies a local storage. Díky tomu si vás budeme moci zapamatovat mezi jednotlivými relacemi.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Zkusit znovu
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Zjistit více
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Jsou vyžadovány cookies a místní úložiště

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Přihlášení nebo vytvoření účtu
index-header = Zadejte svoji e-mailovou adresu
index-sync-header = Pokračovat do svého { -product-mozilla-account(capitalization: "lower", case: "gen") }
index-sync-subheader = Synchronizujte svá hesla, panely a záložky všude, kde používáte { -brand-firefox }.
index-relay-header = Vytvoření e-mailové masky
index-relay-subheader = Uveďte e-mailovou adresu, na kterou chcete přeposílat e-maily z maskovaného e-mailu.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Pokračovat do služby { $serviceName }
index-subheader-default = Pokračujte do nastavení účtu
index-cta = Přihlásit nebo registrovat
index-account-info = { -product-mozilla-account } odemyká přístup k dalším produktům { -brand-mozilla(case: "gen") }, které chrání soukromí.
index-email-input =
    .label = Zadejte svoji e-mailovou adresu
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Účet byl úspěšně smazán
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Data se budou zpětně synchronizovat všude, kde jste ještě přihlášeni.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Odeslaná potvrzující e-mailová zpráva se právě vrátila zpět. Nemáte překlep v e-mailové adrese?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Chcete příště přeskočit zadávání hesla?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Přihlášení proběhlo úspěšně a synchronizace je aktivní
inline-passwordless-sync-setup-heading = Chcete příště přeskočit zadávání hesla?
inline-passwordless-sync-setup-description = Tento přístupový kód vám umožní rychlejší přihlášení.
inline-passwordless-sync-setup-enable-button = Povolit přístupový klíč
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Zapínání…
inline-passwordless-sync-setup-not-now-button = Teď ne
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Tento přístupový klíč umožňuje přihlášení a synchronizaci bez hesla
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Potvrzení přístupového klíče nebylo dokončeno
inline-passwordless-sync-setup-error-cancelled-description = Potvrďte svou totožnost přístupovým klíčem, abyste příště nemuseli zadávat heslo.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Tento přístupový klíč se nepodařilo nastavit pro přihlášení se synchronizací. Příště budete potřebovat heslo.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Jejda! Obnovovací klíč se pro váš účet nepodařilo vytvořit. Zkuste to prosím znovu později.
inline-recovery-key-setup-recovery-created = Obnovovací klíč k účtu byl vytvořen
inline-recovery-key-setup-download-header = Zabezpečte svůj účet
inline-recovery-key-setup-download-subheader = Stáhněte a uložte jej
inline-recovery-key-setup-download-info = Uložte si tento klíč na místo, které si budete pamatovat — později se na tuto stránku nebudete moci vrátit.
inline-recovery-key-setup-hint-header = Bezpečnostní doporučení
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Vytvoření obnovovacího klíče k účtu
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Stažení obnovovacího klíče k účtu
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Přidání nápovědy k obnovovacímu klíči
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Výběr způsobu obnovení
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Uložení záložních kódů
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Potvrzení záložních kódů
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Přidání telefonního čísla pro obnovení
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Potvrzení telefonního čísla pro obnovení
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Dvoufázové ověřování je zapnuto

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Zrušit nastavení
inline-totp-setup-continue-button = Pokračovat
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Přidejte do svého účtu další úroveň zabezpečení tím, že budete vyžadovat ověřovací kódy z jedné z <authenticationAppsLink>těchto ověřovacích aplikací</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Povolte dvoufázové ověření <span>a pokračujte do nastavení účtu</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Povolte dvoufázové ověření <span>a pokračujte do služby { $serviceName }</span>
inline-totp-setup-ready-button = Připraveno
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Naskenujte ověřovací kód <span>a pokračujte do služby { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Ručně zadejte kód <span>a pokračujte do služby { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Naskenujte ověřovací kód a <span>pokračujte do nastavení účtu</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Ručně zadejte kód a <span>pokračujte do nastavení účtu</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Zadejte tento tajný klíč do aplikace pro ověřování. <toggleToQRButton>Naskenovat místo toho QR kód?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Naskenujte QR kód ve své ověřovací aplikaci, a poté zadejte ověřovací kód, který poskytuje. <toggleToManualModeButton>Nemůžete naskenovat kód?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Po dokončení začne generovat ověřovací kódy, které můžete zadat.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Ověřovací kód
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Je vyžadován ověřovací kód
tfa-qr-code-alt = Pro nastavení dvoufázového ověřování v podporovaných aplikacích použijte kód { $code }.
inline-totp-setup-page-title = Dvoufázové ověřování
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Nastavení dvoufázového ověřování
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Připojení ověřovací aplikace

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Stránka nebyla nalezena
page-not-found-description = Požadovaná stránka nebyla nalezena. Byli jsme o tom informováni a opravíme všechny nefunkční odkazy.
page-not-found-home-button = Domů
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Stránka nebyla nalezena

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Přihlásili jste se právě do { -brand-firefox(case: "gen") }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ano, schválit zařízení
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Pokud jste to nebyli vy, <a>změňte si heslo</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Schválení přihlášení aplikace { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Zařízení připojeno
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Nyní synchronizujete: { $deviceFamily } ({ $deviceOS })
pair-auth-complete-sync-benefits-text = Nyní máte přístup k otevřeným panelům, heslům a záložkám na všech svých zařízeních.
pair-auth-complete-see-tabs-button = Zobrazit panely ze synchronizovaných zařízení
pair-auth-complete-manage-devices-link = Správa zařízení

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Jste připraveni odeslat několik panelů
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } pro { $deviceOS } je připojený.
pair-auth-complete-send-tab-benefits = Můžete si mezi zařízeními okamžitě sdílet otevřené panely, hesla a záložky.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Zařízení připojeno
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Panely můžete odeslat

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Zadejte ověřovací kód <span>pro pokračování do nastavení účtu</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Zadejte ověřovací kód <span>a pokračujte do služby { $serviceName }</span>
auth-totp-instruction = Otevřete svoji ověřovací aplikaci a zadejte ověřovací kód, který vám poskytne.
auth-totp-input-label = Zadejte šestimístný kód
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Potvrdit
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Je vyžadován ověřovací kód
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Spárováno s dvoufázovým ověřováním

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Je požadováno schválení <span>z vašeho dalšího zařízení</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Schválit na dalším zařízení

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Párování zařízení se nezdařilo
pair-failure-message-v2 = Nastavení se nepodařilo dokončit. Přihlaste se prosím pomocí své e-mailové adresy.
pair-failure-try-again-link = Zkusit znovu
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Párování se zařízením selhalo

## Pair index page

pair-sync-header = Synchronizujte { -brand-firefox(case: "acc") }  se svým telefonem či tabletem
pair-cad-header-v2 = Připojit další zařízení
pair-already-have-firefox-paragraph = Už máte { -brand-firefox } na telefonu nebo tabletu?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synchronizovat zařízení
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Nebo stáhnout
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Naskenujte a stáhněte si { -brand-firefox } pro mobil, nebo si pošlete <linkExternal>odkaz ke stažení</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Teď ne
pair-take-your-data-message = Vezměte si své panely, záložky a hesla všude tam, kde používáte { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Začít
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR kód

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchronizujte si svůj { -brand-firefox(case: "acc") }
# Description shown on the choice screen
pair-choice-description = Prohlížejte si uložená hesla, otevřené panely, historii prohlížení a další údaje — na všech svých zařízeních.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Stáhněte si nebo otevřete { -brand-firefox(case: "acc") } na zařízení, na které chcete panely odeslat
# Legend for the radio button fieldset
pair-choice-legend = Pro pokračování zvolte:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Už mám { -brand-firefox } pro mobilní zařízení
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Pokud už máte aplikaci { -brand-firefox } na svém mobilním zařízení, spusťte synchronizaci.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nemám { -brand-firefox } pro mobilní zařízení
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Stáhněte si aplikaci { -brand-firefox } do svého mobilního zařízení, a poté spusťte synchronizaci.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Pokračovat
# Success banner shown after signing in
pair-signed-in-successfully = Přihlášení bylo úspěšné!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Účet byl vytvořen. Nyní probíhá synchronizace.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Heslo vytvořeno. Nyní probíhá synchronizace.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Stáhněte si { -brand-firefox(case: "acc") } pro mobilní zařízení
# Description for the download screen
pair-download-description = Pro synchronizaci aplikace { -brand-firefox } do svého telefonu nebo tabletu si nejdříve stáhněte aplikaci { -brand-firefox } pro mobilní zařízení. Jak na to:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Krok { $stepNumber }</b>: Stáhněte si aplikaci { -brand-firefox } naskenováním tohoto QR kódu pomocí fotoaparátu svého mobilního zařízení:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Krok { $stepNumber }</b>: Zvolte „Pokračovat“ pro synchronizaci aplikace { -brand-firefox } s vaším mobilním zařízením.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Pokračovat se synchronizací
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Připojení dalšího zařízení
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Posílání panelů do jiného zařízení
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Stáhněte si { -brand-firefox(case: "acc") } pro mobilní zařízení

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Zařízení připojeno
pair-success-message-2 = Párování dokončeno.
pair-success-tab-close-message = Tento panel { -brand-firefox } automaticky zavře.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Zařízení připojeno

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Potvrdit párování <span>pro { $email }</span>
pair-supp-allow-confirm-button = Potvrdit párování
pair-supp-allow-cancel-link = Zrušit
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Potvrzení párování

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Je požadováno schválení <span>z vašeho dalšího zařízení</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Schválení na dalším zařízení

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Spárovat pomocí aplikace
pair-unsupported-message = Použili jste systémový fotoaparát? Párování je potřeba zahájit z { -brand-firefox(case: "gen") }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Jejda! Zdá se, že nepoužíváte { -brand-firefox(case: "acc") }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Přepněte na { -brand-firefox } a otevřete tuto stránku, abyste připojili další zařízení.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Jejda! Zdá se, že nepoužíváte { -brand-firefox(case: "acc") }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Propojení mobilního zařízení s vaším { -product-mozilla-account(capitalization: "lower", case: "ins") }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Otevřete { -brand-firefox } na svém počítači, navštivte <b>firefox.com/pair</b> a postupujte podle pokynů na obrazovce pro připojení svého mobilního zařízení.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Zjistit více
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Jejda! Něco se pokazilo.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zavřete prosím tento panel a zkuste to znovu.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Vyžadován { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Párování pomocí aplikace
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Připojení vašeho mobilního zařízení
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Něco se pokazilo

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Schválit přihlášení?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ano, schválit přihlášení
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Nejste to vy? <changePassword>Změňte si své heslo</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Potvrzení přihlášení

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Pokračujte na svém mobilním zařízení
pair2-authority-continue-on-mobile-description = Postupujte podle pokynů na telefonu či tabletu.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Zrušit
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Pokračujte na svém mobilním zařízení

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Otevřete { -brand-firefox(case: "acc") } pro synchronizaci
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Chcete-li nastavit synchronizaci mezi zařízeními, spusťte na tomto zařízení { -brand-firefox(case: "acc") } a přejděte na <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Stáhnout { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Otevřete { -brand-firefox(case: "acc") } a synchronizujte

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Naskenujte a připojte své mobilní zařízení
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Naskenujte QR kód svým telefonem nebo tabletem a synchronizujte své záložky, panely a další data ve { -brand-firefox(case: "loc") }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR kód pro připojení vašeho mobilního zařízení
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Jiné možnosti přihlášení
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Nyní přeskočit
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Naskenováním připojte mobilní zařízení

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Vaše zařízení je připojeno
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Probíhá synchronizace. Zobrazení synchronizovaných dat může chvíli trvat. Mezitím můžete klidně pokračovat v prohlížení.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Spravovat nastavení synchronizace
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Zařízení připojeno

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Stále chcete připojit zařízení?
pair2-authority-timeout-and-cancel-timeout-description = Zdá se, že vypršel časový limit. Zkuste to znovu, pokud stále chcete připojit své mobilní zařízení a synchronizovat svá data { -brand-firefox(case: "gen") }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Zrušeno
pair2-authority-timeout-and-cancel-canceled-description = Pokud změníte názor nebo chcete připojit jiné zařízení, zkuste to znovu.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Zkusit znovu
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Nastavení synchronizace
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Čas pro spojení vypršel
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Párování bylo zrušeno

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Poslední krok k synchronizaci
pair2-supplicant-approve-sign-in-instruction = Schvalte přihlášení na svém počítači.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Zrušit
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Poslední krok k synchronizaci

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Připojit toto zařízení k vašemu účtu?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Připojit
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Zrušit
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Připojení tohoto zařízení

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Otevřít { -brand-firefox } na tomto zařízení
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Stáhněte si { -brand-firefox(case: "acc") } a synchronizujte záložky, historii a další data mezi zařízeními.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Pokračujte za { -brand-firefox(case: "gen") }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Spouští se { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Stáhnout { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Již mám { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Zjistit více
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Spustíte { -brand-firefox(case: "acc") } v tomto zařízení

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Dokončení párování v aplikaci

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Pro připojení zařízení
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Na počítači otevřete { -brand-firefox(case: "acc") }, přejděte na <b>firefox.com/pair</b> a podle pokynů na obrazovce připojte toto mobilní zařízení.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Zjistit více
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Připraveno na skenování

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Vaše zařízení je připojeno
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Probíhá synchronizace. Zobrazení synchronizovaných dat může chvíli trvat. Mezitím můžete klidně pokračovat v prohlížení.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Zařízení připojeno

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Zdá se, že vypršel časový limit
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Chcete-li připojit své mobilní zařízení a synchronizovat data { -brand-firefox(case: "gen") }, přejděte na svém počítači na stránku <b>firefox.com/pair</b>.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Zrušeno
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Pro připojení svého zařízení prosím navštivte <b>firefox.com/pair</b> na svém počítači.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Na tomto zařízení už jste přihlášeni
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Chcete-li se připojit k účtu na počítači, odhlaste se na tomto zařízení z { -brand-firefox(case: "gen") } a poté na počítači přejděte na <b>firefox.com/pair</b> a dokončete přihlášení.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Čas pro spojení vypršel
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Párování bylo zrušeno
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Zařízení je již přihlášeno

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = Služba { $serviceName } požaduje přístup k:
permissions-label-email = E-mailová adresa
permissions-label-display-name = Zobrazované jméno
permissions-label-avatar = Profilový obrázek
permissions-continue-button = Pokračovat
permissions-cancel-button = Zrušit
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Kontrola oprávnění

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Změňte si prosím heslo
force-password-change-info = Na vašem { -product-mozilla-account(case: "gen") } jsme zaznamenali podezřelou aktivitu. Vytvořte si prosím nové heslo, abychom váš účet ochránili. Pomocí tohoto hesla se znovu přihlásíte ke všem službám svého { -product-mozilla-account(case: "gen") }.
force-password-change-data-info = O synchronizovanou historii, záložky, přihlašovací údaje ani další osobní data nepřijdete.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Změna hesla

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } potvrzen
service-welcome-signin-success-banner = Přihlášení bylo úspěšné!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Další: Zapněte VPN
service-welcome-vpn-description = Ještě jeden krok k posílení ochrany soukromí ve vašem prohlížeči. Přejděte do otevřeného panelu a zapněte jej.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Zapnout VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Pro potřeby synchronizace si vytvořte heslo
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Tím se vaše data zašifrují. Musí se lišit od hesla k účtu { -brand-google } nebo { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Toto heslo slouží k zašifrování vašich synchronizovaných dat a jejich bezpečí.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Vytvořit heslo pro synchronizaci

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Čekejte prosím, budete přesměrováni na autorizovanou aplikaci.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Zadejte váš obnovovací klíč k účtu
account-recovery-confirm-key-instruction = Tento klíč obnovuje vaše zašifrovaná data o prohlížení, jako jsou hesla a záložky, ze serverů { -brand-firefox(case: "gen") }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Zadejte 32místný obnovovací klíč
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Vaše nápověda k uložení je:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Pokračovat
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Nemůžete najít svůj obnovovací klíč k účtu?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Obnovit heslo pomocí obnovovacího klíče

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Vytvořte si nové heslo
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Heslo nastaveno
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Vaše heslo se nepodařilo nastavit
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Použít obnovovací klíč
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Vaše heslo bylo obnoveno.
reset-password-complete-banner-message = Abyste předešli budoucím problémům s přihlášením, nezapomeňte si v nastavení { -product-mozilla-account(capitalization: "lower", case: "gen") } vygenerovat nový obnovovací klíč k účtu.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Nastavit nové heslo
confirm-backup-code-reset-password-input-label = Zadejte 10místný kód
confirm-backup-code-reset-password-confirm-button = Potvrdit
confirm-backup-code-reset-password-subheader = Zadejte záložní ověřovací kód
confirm-backup-code-reset-password-instruction = Zadejte jeden z jednorázových kódů, které jste uložili při nastavení dvoufázového ověřování.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Ztratili jste přístup?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Obnova hesla pomocí záložního kódu

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Zkontrolujte svou e-mailovou schránku
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Potvrzovací kód jsme odeslali na adresu <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Zadejte 8místný kód do 10 minut
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Pokračovat
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Znovu odeslat kód
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Použít jiný účet
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Zkontrolujte e-mail a obnovte heslo

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Obnovit heslo
confirm-totp-reset-password-subheader-v2 = Zadejte kód pro dvoufázové ověření
confirm-totp-reset-password-instruction-v2 = Pro obnovení hesla se podívejte do své <strong>ověřovací aplikace</strong>.
confirm-totp-reset-password-trouble-code = Problém se zadáváním kódu?
confirm-totp-reset-password-confirm-button = Potvrdit
confirm-totp-reset-password-input-label-v2 = Zadejte šestimístný kód
confirm-totp-reset-password-use-different-account = Použít jiný účet
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Obnova hesla pomocí dvoufázového ověřování

## ResetPassword start page

password-reset-flow-heading = Obnovení hesla
password-reset-forgot-heading = Nepamatujete si heslo?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Zkuste se přihlásit přes { -brand-google }, { -brand-apple } nebo pomocí přístupového klíče.</signInLink> Případně zadejte svůj e-mail a my vám pošleme kód k obnovení hesla.
password-reset-email-input =
    .label = Zadejte svoji e-mailovou adresu
password-reset-submit-button-2 = Pokračovat
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Obnovení hesla může ovlivnit možnost obnovy synchronizovaných dat prohlížeče. <learnMoreLink>Další informace</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Obnova hesla

## ResetPasswordConfirmed

reset-password-complete-header = Vaše heslo bylo obnoveno
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Pokračovat do služby { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Obnova hesla dokončena

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Obnovit heslo
password-reset-recovery-method-subheader = Vyberte způsob obnovení
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Ujistěte se, že jste to vy, kdo používá vaše metody obnovy.
password-reset-recovery-method-phone = Telefon pro obnovení
password-reset-recovery-method-code = Záložní ověřovací kódy
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Zbývá { $numBackupCodes } kód
        [few] Zbývají { $numBackupCodes } kódy
       *[other] Zbývá { $numBackupCodes } kódů
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Došlo k problému s odesláním kódu do telefonu pro obnovení
password-reset-recovery-method-send-code-error-description = Zkuste to prosím později nebo použijte záložní ověřovací kódy.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Obnova hesla pomocí metody pro obnovení

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Obnovit heslo
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Zadejte obnovovací kód
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Na telefonní číslo končící číslicemi <span>{ $lastFourPhoneDigits }</span> byl odeslán šestimístný kód formou textové zprávy. Tento kód vyprší po 5 minutách. Tento kód s nikým nesdílejte.
reset-password-recovery-phone-input-label = Zadejte šestimístný kód
reset-password-recovery-phone-code-submit-button = Potvrdit
reset-password-recovery-phone-resend-code-button = Znovu odeslat kód
reset-password-recovery-phone-resend-success = Kód byl odeslán
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Ztratili jste přístup?
reset-password-recovery-phone-send-code-error-heading = Při odesílání kódu se vyskytl problém
reset-password-recovery-phone-code-verification-error-heading = Váš kód se nepodařilo ověřit
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Prosím zopakujte pokus později
reset-password-recovery-phone-invalid-code-error-description = Kód je neplatný nebo jeho platnost vypršela.
reset-password-recovery-phone-invalid-code-error-link = Chcete místo toho použít záložní ověřovací kódy?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Obnova hesla pomocí telefonního čísla pro obnovení
reset-password-with-recovery-key-verified-page-title = Heslo bylo úspěšně obnoveno
reset-password-complete-new-password-saved = Nové heslo uloženo!
reset-password-complete-recovery-key-created = Nový obnovovací klíč k účtu byl vytvořen. Stáhněte si ho a uložte.
reset-password-complete-recovery-key-download-info = Tento klíč je nezbytný pro obnovu dat v případě, že zapomenete své heslo. <b>Hned si ho stáhněte a bezpečně uložte, později už k němu nebudete moci přistupovat.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Přidání nápovědy k obnovovacímu klíči

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Chyba 500
server-error-description = Ach ne, něco se tam pokazilo. Byli jsme o tom informováni a začneme pracovat na opravě.
server-error-home-button = Domů
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Chyba serveru

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Chyba:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Ověřuje se přihlášení…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Chyba při potvrzení
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Platnost odkazu pro potvrzení vypršela
signin-link-expired-message-2 = Odkaz, na který jste klepli, vypršel nebo byl již použit.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Chyba při potvrzení přihlášení
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Potvrzení přihlášení

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Zadání hesla
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Přihlášení
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Výběr způsobu přihlášení
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Zadejte své heslo <span>k účtu { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Spustit synchronizaci
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Pokračovat do služby { $serviceName }
signin-subheader-without-logo-default = Pokračujte do nastavení účtu
signin-button = Přihlásit se
signin-header = Přihlásit se
signin-use-a-different-account-link = Použít jiný účet
signin-forgot-password-link = Zapomněli jste heslo?
signin-password-button-label = Heslo
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
signin-code-expired-error = Platnost kódu vypršela. Přihlaste se prosím znovu.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Něco se pokazilo. Přihlaste se prosím znovu.
signin-account-locked-banner-heading = Obnovit heslo
signin-account-locked-banner-description = Váš účet jsme uzamkli, abychom ho ochránili před podezřelou aktivitou.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Před přihlášením si obnovte heslo

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = V odkazu, na který jste klepli, chyběly znaky a váš e-mailový klient jej mohl poškodit. Pečlivě si adresu zkopírujte a zkuste to znovu.
report-signin-header = Nahlásit neoprávněné přihlášení?
report-signin-body = Obdrželi jste e-mail o pokusu o přihlášení do vašeho účtu. Chcete tuto aktivitu nahlásit jako podezřelou?
report-signin-submit-button = Nahlásit aktivitu
report-signin-support-link = Proč se to stalo?
report-signin-error = Omlouváme se, ale při odesílání hlášení nastal problém.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Nahlášení neoprávněného přihlášení
signin-bounced-header = Omlouváme se, váš účet byl uzamčen.
# $email (string) - The user's email.
signin-bounced-message = Potvrzovací e-mail, který jsme poslali na adresu { $email }, se vrátil zpět. Uzamkli jsme proto váš účet, abychom ochránili vaše data { -brand-firefox(case: "gen") }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Pokud se jedná o platnou e-mailovou adresu, <linkExternal>dejte nám vědět</linkExternal> a my vám pomůžeme odemknout váš účet.
signin-bounced-create-new-account = Už tento e-mail nevlastníte? Vytvořte si nový účet
back = Zpět
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Účet je uzamčen

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Dokončit přihlášení
signin-passkey-fallback-heading = Pro synchronizaci zadejte své heslo
signin-passkey-fallback-body = Aby byla vaše data v bezpečí, musíte při použití tohoto přístupového klíče zadat své heslo.
signin-passkey-fallback-password-label = Heslo
signin-passkey-fallback-continue = Pokračovat
signin-passkey-fallback-forgot-password-link = Zapomněli jste heslo?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Na tomto zařízení je vyžadováno heslo
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Tento prohlížeč nebo zařízení nedokáže k přihlášení k synchronizaci použít samotný přístupový klíč.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Váš přístupový kód nemohl odemknout synchronizaci
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Něco se nezdařilo, takže tentokrát budete muset zadat heslo.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Zjistit více
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Pro synchronizaci zadejte své heslo

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Zadejte potvrzovací kód
signin-passwordless-code-subheading = Při použití tohoto kódu stačí k registraci jediný krok.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Vložte kód, který vám byl během { $expirationMinutes } minuty zaslán na adresu <email>{ $email }</email>.
        [few] Vložte kód, který vám byl během { $expirationMinutes } minut zaslán na adresu <email>{ $email }</email>.
       *[other] Vložte kód, který vám byl během { $expirationMinutes } minut zaslán na adresu <email>{ $email }</email>.
    }
signin-passwordless-code-input-label-v2 = Zadejte šestimístný kód
signin-passwordless-code-confirm-button = Potvrdit
signin-passwordless-code-required-error = Je vyžadován potvrzovací kód
signin-passwordless-code-expired = Platnost kódu vypršela?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekundu
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
signin-passwordless-code-resend-link = Zaslat e-mailem nový kód.
signin-passwordless-code-resend-error = Něco se pokazilo. Nový kód se nepodařilo odeslat.
signin-passwordless-code-other-account-link = Použít jiný účet

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Při použití tohoto kódu stačí k registraci jediný krok.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = U vašeho účtu je zapnuto dvoufázové ověřování. Přihlaste se, prosím, pomocí svého hesla.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Přihlášení e-mailovým kódem
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registrace e-mailovým kódem

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Přihlásit se
signin-recovery-method-subheader = Vyberte způsob obnovení
signin-recovery-method-details = Ujistěte se, že jste to vy, kdo používá vaše metody obnovy.
signin-recovery-method-phone = Telefon pro obnovení
signin-recovery-method-code-v2 = Záložní ověřovací kódy
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Zbývá { $numBackupCodes } kód
        [few] Zbývá { $numBackupCodes } kódy
       *[other] Zbývá { $numBackupCodes } kódů
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Nepodařilo se odeslat kód na vaše telefonní číslo
signin-recovery-method-send-code-error-description = Zkuste to prosím později nebo použijte záložní ověřovací kódy.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Přihlášení pomocí obnovení přístupu

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Přihlásit se
signin-recovery-code-sub-heading = Zadejte záložní ověřovací kód
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Zadejte jeden z jednorázových kódů, které jste uložili při nastavení dvoufázového ověřování.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Zadejte 10místný kód
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Potvrdit
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Použít telefon pro obnovení
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Ztratili jste přístup?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Je vyžadován záložní ověřovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Došlo k problému s odesláním kódu do telefonu pro obnovení
signin-recovery-code-use-phone-failure-description = Zkuste to prosím později.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Přihlášení záložním kódem

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Přihlásit se
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Zadejte obnovovací kód
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Na telefonní číslo končící číslicemi <span>{ $lastFourPhoneDigits }</span> byl odeslán šestimístný kód formou textové zprávy. Tento kód vyprší po 5 minutách. Tento kód s nikým nesdílejte.
signin-recovery-phone-input-label = Zadejte šestimístný kód
signin-recovery-phone-code-submit-button = Potvrdit
signin-recovery-phone-resend-code-button = Znovu odeslat kód
signin-recovery-phone-resend-success = Kód byl odeslán
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Ztratili jste přístup?
signin-recovery-phone-send-code-error-heading = Při odesílání kódu se vyskytl problém
signin-recovery-phone-code-verification-error-heading = Váš kód se nepodařilo ověřit
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Prosím zopakujte pokus později
signin-recovery-phone-invalid-code-error-description = Kód je neplatný nebo jeho platnost vypršela.
signin-recovery-phone-invalid-code-error-link = Chcete místo toho použít záložní ověřovací kódy?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Přihlášení bylo úspěšné. Při opětovném použití svého telefonu pro obnovení mohou platit omezení.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Přihlášení přes telefon pro obnovení

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Děkujeme za vaši ostražitost
signin-reported-message = Náš tým byl upozorněn. Zprávy jako tato nám pomáhají odrážet útočníky.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Nahlášené přihlášení

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Zadejte potvrzovací kód<span> pro váš { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Vložte během 5 minut kód, který vám byl zaslán na <email>{ $email }</email>.
signin-token-code-input-label-v2 = Zadejte šestimístný kód
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Potvrdit
signin-token-code-code-expired = Platnost kódu vypršela?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Zaslat e-mailem nový kód.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekundu
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
        [many] Odeslat nový kód e-mailem za { $seconds } sekund
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Je vyžadován potvrzovací kód
signin-token-code-resend-error = Něco se pokazilo. Nový kód se nepodařilo odeslat.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Potvrzení přihlášení kódem z e-mailu

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Přihlásit se
signin-totp-code-subheader-v2 = Zadejte kód pro dvoufázové ověření
signin-totp-code-instruction-v4 = Podívejte se do své <strong>ověřovací aplikace</strong> a potvrďte přihlášení.
signin-totp-code-input-label-v4 = Zadejte šestimístný kód
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Proč jste požádáni o ověření?
signin-totp-code-aal-banner-content = Pro váš účet jste nastavili dvoufázové ověřování, ale zatím jste se na tomto zařízení nepřihlásili pomocí kódu.
signin-totp-code-aal-sign-out = Odhlásit se na tomto zařízení
signin-totp-code-aal-sign-out-error = Omlouváme se, došlo k problému s odhlášením.
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Potvrdit
signin-totp-code-other-account-link = Použít jiný účet
signin-totp-code-recovery-code-link = Problém se zadáváním kódu?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Je vyžadován ověřovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Přihlášení s dvoufázovým ověřováním

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorizovat toto přihlášení
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Zkontrolujte autorizační kód, který jsme poslali na adresu { $email }.
signin-unblock-code-input = Zadejte autorizační kód
signin-unblock-submit-button = Pokračovat
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Je vyžadován autorizační kód
signin-unblock-code-incorrect-length = Autorizační kód musí obsahovat 8 znaků
signin-unblock-code-incorrect-format-2 = Autorizační kód může obsahovat pouze písmena a/nebo čísla
signin-unblock-resend-code-button = Žádný email jste neobdrželi? Znovu odeslat
signin-unblock-support-link = Proč se to stalo?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Schválit přihlášení

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Potvrzení e-mailové adresy
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Zadejte potvrzovací kód<span>pro svůj { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Vložte během 5 minut kód, který vám byl zaslán na <email>{ $email }</email>.
confirm-signup-code-input-label = Zadejte šestimístný kód
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Potvrdit
confirm-signup-code-sync-button = Spusťte synchronizaci
confirm-signup-code-code-expired = Platnost kódu vypršela?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Zaslat e-mailem nový kód.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekund
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
        [many] Odeslat nový kód e-mailem za { $seconds } sekund
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
confirm-signup-code-success-alert = Účet byl úspěšně potvrzen
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Je vyžadován potvrzovací kód
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Vytvoření hesla
signup-relay-info = Heslo je potřeba pro bezpečnou správu e-mailových masek a pro přístup k bezpečnostním nástrojům { -brand-mozilla(case: "gen") }.
signup-sync-info = Synchronizujte svá hesla, záložky a další data všude, kde používáte { -brand-firefox }.
signup-sync-info-with-payment = Synchronizujte svá hesla, platební metody, záložky a další svá data všude, kde používáte { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Změna e-mailu
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Vytvoření účtu

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synchronizace je zapnuta
signup-confirmed-sync-success-banner = { -product-mozilla-account } potvrzen
signup-confirmed-sync-button = Začít prohlížet
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Vaše hesla, platební metody, adresy, záložky, historie a další data se mohou synchronizovat všude, kde používáte { -brand-firefox }.
signup-confirmed-sync-description-v2 = Vaše hesla, adresy, záložky, historie a další data se mohou synchronizovat všude, kde používáte { -brand-firefox }.
signup-confirmed-sync-add-device-link = Přidat další zařízení
signup-confirmed-sync-manage-sync-button = Správa synchronizace
signup-confirmed-sync-set-password-success-banner = Heslo pro synchronizaci vytvořeno
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synchronizace zapnuta

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Je potřeba aktualizovat { -brand-firefox(case: "acc") }
update-firefox-description = Váš { -product-mozilla-account(capitalization: "lower") } využívá funkce, které vaše verze prohlížeče { -brand-firefox } nepodporuje. Chcete-li pokračovat, stáhněte si a nainstalujte nejnovější verzi prohlížeče { -brand-firefox }.
update-firefox-download-button = Stáhnout nejnovější verzi
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Je potřeba aktualizovat { -brand-firefox(case: "acc") }
